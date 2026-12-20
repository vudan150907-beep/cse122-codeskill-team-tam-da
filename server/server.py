# -*- coding: utf-8 -*-
"""CodeSkill - static server + real C++ compile/run API.

Run:  python server/server.py [--port 8787]
Open: http://127.0.0.1:8787/practice.html

The API compiles and executes user code with the local g++ toolchain
(MSYS2 / MinGW) inside a temporary folder, with time, memory, process
and output limits.  It never returns pretend results: if the compiler
is missing, /api/run answers 503 and the UI reports the problem.

Performance features:
  * compiled executables are cached on disk (keyed by source + flags + compiler),
    so re-running with a different stdin does not recompile the same code;
  * POST /api/run?stream=1 returns NDJSON phase events (compiling -> running -> result);
  * POST /api/stop {"runId": ...} really terminates a running program.
"""
import ctypes
import ctypes.wintypes as wt
import hashlib
import json
import os
import shutil
import subprocess
import tempfile
import threading
import time
import urllib.parse
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

COMPILE_TIMEOUT = 15.0
RUN_TIMEOUT = 5.0
MAX_CODE_BYTES = 64 * 1024
MAX_STDIN_BYTES = 64 * 1024
MAX_STREAM_BYTES = 64 * 1024
MEMORY_LIMIT = 256 * 1024 * 1024
MAX_CONCURRENT = 2
COMPILE_FLAGS = ["-std=c++17", "-O0", "-pipe"]

CACHE_DIR = os.path.join(tempfile.gettempdir(), "codeskill-gpp-cache")
CACHE_MAX_ENTRIES = 120
CACHE_MAX_AGE = 14 * 24 * 3600

MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".txt": "text/plain; charset=utf-8",
    ".md": "text/plain; charset=utf-8",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
}

COMPILER_CANDIDATES = [
    os.environ.get("CS_GPP"),
    "g++",
    r"C:\msys64\ucrt64\bin\g++.exe",
    r"C:\msys64\mingw64\bin\g++.exe",
    r"C:\msys64\usr\bin\g++.exe",
    r"C:\MinGW\bin\g++.exe",
]


def find_compiler():
    seen = set()
    for cand in COMPILER_CANDIDATES:
        if not cand:
            continue
        path = shutil.which(cand) if os.path.sep not in cand else cand
        if not path or path in seen:
            continue
        seen.add(path)
        if not os.path.isfile(path):
            continue
        try:
            out = subprocess.run([path, "--version"], capture_output=True,
                                 text=True, timeout=8, creationflags=0x08000000)
            if out.returncode == 0:
                first = (out.stdout or "").splitlines()[0].strip()
                return path, first
        except Exception:
            continue
    return None, ""


def compiler_env(compiler):
    env = {
        "PATH": os.path.dirname(compiler) + os.pathsep + os.environ.get("PATH", ""),
        "SystemRoot": os.environ.get("SystemRoot", r"C:\Windows"),
        "TEMP": os.environ.get("TEMP", tempfile.gettempdir()),
        "TMP": os.environ.get("TMP", tempfile.gettempdir()),
        "NUMBER_OF_PROCESSORS": os.environ.get("NUMBER_OF_PROCESSORS", "1"),
    }
    return env


# ---------- Windows Job Object: memory cap, child cap, kill-on-close ----------
JOB_OBJECT_LIMIT_PROCESS_MEMORY = 0x00000100
JOB_OBJECT_LIMIT_JOB_MEMORY = 0x00000200
JOB_OBJECT_LIMIT_ACTIVE_PROCESS = 0x00000008
JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE = 0x00002000
JOB_OBJECT_EXTENDED_LIMIT_INFORMATION = 9


class _IO_COUNTERS(ctypes.Structure):
    _fields_ = [
        ("ReadOperationCount", ctypes.c_ulonglong),
        ("WriteOperationCount", ctypes.c_ulonglong),
        ("OtherOperationCount", ctypes.c_ulonglong),
        ("ReadTransferCount", ctypes.c_ulonglong),
        ("WriteTransferCount", ctypes.c_ulonglong),
        ("OtherTransferCount", ctypes.c_ulonglong),
    ]


class _BASIC_LIMIT(ctypes.Structure):
    _fields_ = [
        ("PerProcessUserTimeLimit", ctypes.c_longlong),
        ("PerJobUserTimeLimit", ctypes.c_longlong),
        ("LimitFlags", wt.DWORD),
        ("MinimumWorkingSetSize", ctypes.c_size_t),
        ("MaximumWorkingSetSize", ctypes.c_size_t),
        ("ActiveProcessLimit", wt.DWORD),
        ("Affinity", ctypes.c_size_t),
        ("PriorityClass", wt.DWORD),
        ("SchedulingClass", wt.DWORD),
    ]


class _EXTENDED_LIMIT(ctypes.Structure):
    _fields_ = [
        ("BasicLimitInformation", _BASIC_LIMIT),
        ("IoInfo", _IO_COUNTERS),
        ("ProcessMemoryLimit", ctypes.c_size_t),
        ("JobMemoryLimit", ctypes.c_size_t),
        ("PeakProcessMemoryUsed", ctypes.c_size_t),
        ("PeakJobMemoryUsed", ctypes.c_size_t),
    ]


def create_job():
    if os.name != "nt":
        return None
    try:
        kernel32 = ctypes.windll.kernel32
        kernel32.CreateJobObjectW.restype = wt.HANDLE
        job = kernel32.CreateJobObjectW(None, None)
        if not job:
            return None
        info = _EXTENDED_LIMIT()
        info.BasicLimitInformation.LimitFlags = (
            JOB_OBJECT_LIMIT_PROCESS_MEMORY
            | JOB_OBJECT_LIMIT_JOB_MEMORY
            | JOB_OBJECT_LIMIT_ACTIVE_PROCESS
            | JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
        )
        info.BasicLimitInformation.ActiveProcessLimit = 1
        info.ProcessMemoryLimit = MEMORY_LIMIT
        info.JobMemoryLimit = MEMORY_LIMIT
        ok = kernel32.SetInformationJobObject(
            job, JOB_OBJECT_EXTENDED_LIMIT_INFORMATION,
            ctypes.byref(info), ctypes.sizeof(info))
        if not ok:
            kernel32.CloseHandle(job)
            return None
        return job
    except Exception:
        return None


def assign_job(job, proc):
    if not job:
        return
    try:
        ctypes.windll.kernel32.AssignProcessToJobObject(job, wt.HANDLE(int(proc._handle)))
    except Exception:
        pass


def close_job(job):
    if not job:
        return
    try:
        ctypes.windll.kernel32.TerminateJobObject(job, 1)
        ctypes.windll.kernel32.CloseHandle(job)
    except Exception:
        pass


def _reader(stream, sink, counter):
    try:
        while True:
            chunk = stream.read(4096)
            if not chunk:
                break
            with counter["lock"]:
                room = MAX_STREAM_BYTES - counter["bytes"]
                if room > 0:
                    sink.append(chunk[:room])
                    counter["bytes"] += min(len(chunk), room)
                if counter["bytes"] >= MAX_STREAM_BYTES:
                    counter["overflow"] = True
    except Exception:
        pass


COMPILER, COMPILER_VERSION = find_compiler()
RUN_LOCK = threading.BoundedSemaphore(MAX_CONCURRENT)
ACTIVE_RUNS = {}
ACTIVE_LOCK = threading.Lock()


def stop_run(run_id):
    """Terminate a registered running program. Returns True if it was active."""
    with ACTIVE_LOCK:
        info = ACTIVE_RUNS.get(run_id)
    if not info:
        return False
    with info["lock"]:
        info["stopped"] = True
        close_job(info["job"])
        info["job"] = None
        try:
            info["proc"].kill()
        except Exception:
            pass
    return True


def run_program(exe, workdir, stdin_text, env, run_id=None, on_started=None):
    proc = subprocess.Popen(
        [exe], cwd=workdir, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
        stderr=subprocess.PIPE, env=env, creationflags=0x08000000)
    job = create_job()
    assign_job(job, proc)
    info = {"proc": proc, "job": job, "stopped": False, "lock": threading.Lock()}
    if run_id:
        with ACTIVE_LOCK:
            ACTIVE_RUNS[run_id] = info
    out, err = [], []
    counter = {"bytes": 0, "overflow": False, "lock": threading.Lock()}
    t_out = threading.Thread(target=_reader, args=(proc.stdout, out, counter), daemon=True)
    t_err = threading.Thread(target=_reader, args=(proc.stderr, err, counter), daemon=True)
    t_out.start()
    t_err.start()
    if on_started:
        try:
            on_started()
        except Exception:
            pass
    try:
        proc.stdin.write(stdin_text.encode("utf-8", "replace"))
        proc.stdin.close()
    except Exception:
        pass
    deadline = time.time() + RUN_TIMEOUT
    timed_out = False
    try:
        proc.wait(timeout=RUN_TIMEOUT)
    except subprocess.TimeoutExpired:
        timed_out = True
    if not timed_out and counter["overflow"]:
        timed_out = True
    with info["lock"]:
        stopped = info["stopped"]
        if timed_out or stopped or proc.poll() is None:
            close_job(info["job"])
            info["job"] = None
            if not stopped:
                timed_out = True
            try:
                proc.kill()
            except Exception:
                pass
    if run_id:
        with ACTIVE_LOCK:
            ACTIVE_RUNS.pop(run_id, None)
    try:
        proc.wait(timeout=2)
    except Exception:
        pass
    t_out.join(timeout=1)
    t_err.join(timeout=1)
    stdout = b"".join(out).decode("utf-8", "replace")
    stderr = b"".join(err).decode("utf-8", "replace")
    return proc.returncode, stdout, stderr, timed_out, counter["overflow"], stopped


# ---------- Compiled-artifact cache ----------
def cache_key(code):
    h = hashlib.sha256()
    h.update(("v2|" + (COMPILER_VERSION or "") + "|" + " ".join(COMPILE_FLAGS) + "\n").encode("utf-8"))
    h.update(code.encode("utf-8", "replace"))
    return h.hexdigest()[:40]


def _cache_paths(key):
    return (os.path.join(CACHE_DIR, key + ".exe"), os.path.join(CACHE_DIR, key + ".json"))


def cache_lookup(key):
    exe, meta_path = _cache_paths(key)
    try:
        if not os.path.isfile(meta_path):
            return None
        if time.time() - os.path.getmtime(meta_path) > CACHE_MAX_AGE:
            return None
        with open(meta_path, "r", encoding="utf-8") as fh:
            meta = json.load(fh)
        if meta.get("ok") and not os.path.isfile(exe):
            return None
        return meta
    except Exception:
        return None


def cache_store(key, meta, tmp_exe=None):
    exe, meta_path = _cache_paths(key)
    try:
        os.makedirs(CACHE_DIR, exist_ok=True)
        if meta.get("ok") and tmp_exe:
            staging = "%s.%d.tmp" % (exe, os.getpid())
            shutil.copy2(tmp_exe, staging)
            os.replace(staging, exe)
        staging_meta = "%s.%d.tmp" % (meta_path, os.getpid())
        with open(staging_meta, "w", encoding="utf-8") as fh:
            json.dump(meta, fh, ensure_ascii=False)
        os.replace(staging_meta, meta_path)
        _cache_prune()
    except Exception:
        pass


def _cache_prune():
    try:
        names = [n for n in os.listdir(CACHE_DIR) if n.endswith(".json")]
        entries = []
        for n in names:
            p = os.path.join(CACHE_DIR, n)
            try:
                entries.append((os.path.getmtime(p), p[:-5]))
            except Exception:
                pass
        entries.sort(reverse=True)
        now = time.time()
        for idx, (mtime, stem) in enumerate(entries):
            if idx >= CACHE_MAX_ENTRIES or now - mtime > CACHE_MAX_AGE:
                for ext in (".exe", ".json"):
                    try:
                        os.remove(os.path.join(CACHE_DIR, stem + ext))
                    except Exception:
                        pass
    except Exception:
        pass


def _normalize_diagnostics(text, tmp):
    msg = text or ""
    msg = msg.replace(tmp + os.sep, "").replace(tmp + "/", "").replace(tmp, "")
    if len(msg) > MAX_STREAM_BYTES:
        msg = msg[:MAX_STREAM_BYTES] + "\n… (đã rút gọn)"
    return msg.strip()


def compile_and_run(code, stdin_text, stream=None, run_id=None):
    """Compile (or reuse cached exe) and run. `stream` receives phase events."""
    started = time.time()

    def emit(event):
        if stream:
            try:
                stream(event)
            except Exception:
                pass

    def result_event(result):
        if stream:
            emit({"type": "result", "result": result})
        return result

    if not COMPILER:
        return result_event({"status": "unavailable",
                             "message": "Máy chủ chưa có trình biên dịch g++. "
                                        "Cài MSYS2/MinGW hoặc đặt biến CS_GPP."})

    key = cache_key(code)
    meta = cache_lookup(key)
    tmp = tempfile.mkdtemp(prefix="codeskill-run-")
    try:
        env = compiler_env(COMPILER)
        cached = False
        compile_ms = 0
        compile_output = ""
        exe_to_run = None

        if meta and meta.get("ok"):
            exe_to_run = _cache_paths(key)[0]
            cached = True
            compile_output = meta.get("warnings", "") or ""
        elif meta and not meta.get("ok"):
            # Same source already failed to compile: return the same diagnostics.
            return result_event({
                "status": "compile_error",
                "message": meta.get("message") or "Biên dịch thất bại.",
                "compileMs": 0,
                "cached": True,
                "durationMs": int((time.time() - started) * 1000),
            })
        else:
            emit({"type": "phase", "phase": "compiling"})
            src = os.path.join(tmp, "main.cpp")
            exe = os.path.join(tmp, "main.exe")
            with open(src, "w", encoding="utf-8", newline="\n") as fh:
                fh.write(code)
            cmd = [COMPILER] + COMPILE_FLAGS + ["-o", exe, src]
            t0 = time.time()
            try:
                proc = subprocess.run(
                    cmd, cwd=tmp, env=env, capture_output=True, timeout=COMPILE_TIMEOUT,
                    creationflags=0x08000000)
            except subprocess.TimeoutExpired:
                return result_event({
                    "status": "compile_timeout",
                    "message": "Biên dịch quá thời gian cho phép (%ds)." % int(COMPILE_TIMEOUT),
                    "durationMs": int((time.time() - started) * 1000),
                })
            compile_ms = int((time.time() - t0) * 1000)
            if proc.returncode != 0 or not os.path.isfile(exe):
                msg = _normalize_diagnostics(
                    (proc.stderr or proc.stdout or b"").decode("utf-8", "replace"), tmp)
                msg = msg or "Biên dịch thất bại."
                cache_store(key, {"ok": False, "message": msg, "compileMs": compile_ms,
                                  "createdAt": time.time()})
                return result_event({
                    "status": "compile_error", "message": msg,
                    "compileMs": compile_ms, "cached": False,
                    "durationMs": int((time.time() - started) * 1000),
                })
            compile_output = _normalize_diagnostics(
                (proc.stderr or b"").decode("utf-8", "replace"), tmp)
            meta = {"ok": True, "compileMs": compile_ms, "warnings": compile_output,
                    "createdAt": time.time()}
            cache_store(key, meta, exe)
            exe_to_run = _cache_paths(key)[0]
            if not os.path.isfile(exe_to_run):
                exe_to_run = exe
                cached = False

        run_id = run_id or uuid.uuid4().hex
        emitted_running = {"done": False}

        def on_started():
            emitted_running["done"] = True
            emit({"type": "phase", "phase": "running", "runId": run_id,
                  "compileMs": compile_ms, "cached": cached})

        t1 = time.time()
        code_rc, stdout, stderr, timed_out, overflow, stopped = run_program(
            exe_to_run, tmp, stdin_text, env, run_id=run_id, on_started=on_started)
        if not emitted_running["done"]:
            on_started()
        run_ms = int((time.time() - t1) * 1000)
        base = {"compileMs": compile_ms, "runMs": run_ms, "cached": cached,
                "durationMs": int((time.time() - started) * 1000)}
        if compile_output:
            base["compileOutput"] = compile_output
        if stopped:
            base.update({"status": "stopped", "message": "Đã dừng chương trình.",
                         "exitCode": code_rc, "stdout": stdout, "stderr": stderr})
            return result_event(base)
        if timed_out:
            if overflow:
                message = "Chương trình bị dừng vì in quá 64KB kết quả."
            else:
                message = "Chương trình bị dừng vì vượt quá %d giây." % int(RUN_TIMEOUT)
            base.update({"status": "timeout", "message": message,
                         "stdout": stdout, "stderr": stderr})
            return result_event(base)
        if code_rc != 0:
            base.update({"status": "runtime_error", "exitCode": code_rc,
                         "stdout": stdout, "stderr": stderr})
            return result_event(base)
        base.update({"status": "success", "exitCode": 0,
                     "stdout": stdout, "stderr": stderr})
        return result_event(base)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


class Handler(BaseHTTPRequestHandler):
    server_version = "CodeSkillServer/2.0"

    def log_message(self, fmt, *args):
        print("[%s] %s" % (time.strftime("%H:%M:%S"), fmt % args))

    def _send(self, status, body, content_type="application/json; charset=utf-8"):
        data = body if isinstance(body, bytes) else body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def _json(self, status, obj):
        self._send(status, json.dumps(obj, ensure_ascii=False))

    def _start_stream(self):
        self.send_response(200)
        self.send_header("Content-Type", "application/x-ndjson; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Connection", "close")
        self.end_headers()
        self.close_connection = True
        lock = threading.Lock()

        def emit(event):
            line = (json.dumps(event, ensure_ascii=False) + "\n").encode("utf-8")
            with lock:
                self.wfile.write(line)
                self.wfile.flush()
        return emit

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = urllib.parse.unquote(parsed.path)
        if path == "/api/health":
            ok = bool(COMPILER)
            self._json(200, {
                "ok": ok,
                "compiler": COMPILER_VERSION if ok else "",
                "compilerPath": COMPILER or "",
                "timeoutMs": int(RUN_TIMEOUT * 1000),
                "compileTimeoutMs": int(COMPILE_TIMEOUT * 1000),
                "maxOutputBytes": MAX_STREAM_BYTES,
                "memoryLimitMb": MEMORY_LIMIT // (1024 * 1024),
                "stream": True,
                "stop": True,
                "cache": True,
                "version": 2,
                "message": "" if ok else "Không tìm thấy trình biên dịch g++ trên máy chủ.",
            })
            return
        if path == "/api/run":
            self._json(405, {"status": "error", "message": "Dùng POST cho /api/run."})
            return
        if path == "/api/stop":
            self._json(405, {"status": "error", "message": "Dùng POST cho /api/stop."})
            return
        if path in ("", "/"):
            path = "/index.html"
        rel = path.lstrip("/").replace("/", os.sep)
        full = os.path.abspath(os.path.join(ROOT, rel))
        if not full.startswith(ROOT + os.sep) or not os.path.isfile(full):
            self._send(404, "<h1>404</h1><p>Không tìm thấy tài nguyên.</p>",
                       "text/html; charset=utf-8")
            return
        ext = os.path.splitext(full)[1].lower()
        with open(full, "rb") as fh:
            data = fh.read()
        self._send(200, data, MIME.get(ext, "application/octet-stream"))

    def do_HEAD(self):
        self.do_GET()

    def _read_json_body(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = 0
        if length <= 0 or length > 200 * 1024:
            self._json(413, {"status": "error", "message": "Yêu cầu quá lớn hoặc rỗng."})
            return None
        try:
            body = json.loads(self.rfile.read(length).decode("utf-8"))
        except Exception:
            self._json(400, {"status": "error", "message": "JSON không hợp lệ."})
            return None
        if not isinstance(body, dict):
            self._json(400, {"status": "error", "message": "JSON không hợp lệ."})
            return None
        return body

    def do_POST(self):
        parsed = urllib.parse.urlsplit(self.path)
        if parsed.path == "/api/stop":
            body = self._read_json_body()
            if body is None:
                return
            run_id = body.get("runId")
            if not isinstance(run_id, str) or not run_id or len(run_id) > 80:
                self._json(400, {"status": "error", "message": "Thiếu runId."})
                return
            self._json(200, {"stopped": stop_run(run_id)})
            return
        if parsed.path != "/api/run":
            self._json(404, {"status": "error", "message": "Not found"})
            return
        if not COMPILER:
            self._json(503, {"status": "unavailable",
                             "message": "Máy chủ chưa có trình biên dịch g++. "
                                        "Cài MSYS2/MinGW hoặc đặt biến CS_GPP."})
            return
        body = self._read_json_body()
        if body is None:
            return
        code = body.get("code")
        stdin_text = body.get("stdin", "")
        if not isinstance(code, str) or not isinstance(stdin_text, str):
            self._json(400, {"status": "error", "message": "Thiếu trường code/stdin."})
            return
        if not code.strip():
            self._json(400, {"status": "error", "message": "Nội dung code đang trống."})
            return
        if len(code.encode("utf-8")) > MAX_CODE_BYTES:
            self._json(413, {"status": "error", "message": "Code vượt quá 64KB."})
            return
        if len(stdin_text.encode("utf-8")) > MAX_STDIN_BYTES:
            self._json(413, {"status": "error", "message": "Dữ liệu nhập vượt quá 64KB."})
            return
        if not RUN_LOCK.acquire(blocking=False):
            self._json(429, {"status": "error",
                             "message": "Đang có chương trình khác chạy, thử lại sau."})
            return
        stream_mode = "1" in urllib.parse.parse_qs(parsed.query).get("stream", [])
        try:
            if stream_mode:
                emit = self._start_stream()
                try:
                    compile_and_run(code, stdin_text, stream=emit)
                except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                    pass
                except Exception as exc:
                    try:
                        emit({"type": "result", "result": {
                            "status": "server_error",
                            "message": "Lỗi máy chủ biên dịch: %s" % exc}})
                    except Exception:
                        pass
            else:
                result = compile_and_run(code, stdin_text)
                self._json(200, result)
        finally:
            RUN_LOCK.release()


def main():
    import argparse
    ap = argparse.ArgumentParser(description="CodeSkill static server + C++ runner")
    ap.add_argument("--host", default="127.0.0.1")
    ap.add_argument("--port", type=int, default=8787)
    args = ap.parse_args()
    try:
        os.makedirs(CACHE_DIR, exist_ok=True)
    except Exception:
        pass
    srv = ThreadingHTTPServer((args.host, args.port), Handler)
    print("CodeSkill server: http://%s:%d/" % (args.host, args.port))
    print("Compiler: %s" % (COMPILER_VERSION or "KHONG TIM THAY g++"))
    print("Practice page: http://%s:%d/practice.html" % (args.host, args.port))
    print("Compile cache: %s" % CACHE_DIR)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()


if __name__ == "__main__":
    main()

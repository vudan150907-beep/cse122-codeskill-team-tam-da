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
import re
import shutil
import subprocess
import tempfile
import threading
import time
import urllib.parse
import uuid
import base64
import struct
import socket
import select
import queue
import sys

SERVER_DIR = os.path.dirname(os.path.abspath(__file__))
if SERVER_DIR not in sys.path:
    sys.path.insert(0, SERVER_DIR)
import auth_db
import community_api
import urllib.request
import urllib.error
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
JUDGE_PROXY_ENABLED = False
HISTORY_LOCK = threading.Lock()


def save_submission_history(record):
    path = os.path.join(ROOT, "server", "arena_history.json")
    with HISTORY_LOCK:
        try:
            with open(path, "r", encoding="utf-8") as fh: rows = json.load(fh)
            if not isinstance(rows, list): rows = []
        except (OSError, ValueError): rows = []
        rows.append(record)
        rows = rows[-10000:]
        temp = path + ".tmp"
        with open(temp, "w", encoding="utf-8") as fh: json.dump(rows, fh, ensure_ascii=False)
        os.replace(temp, path)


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


# ---------------------------------------------------------------------------
# Arena / Bài tập C++: chấm một bài với nhiều bộ test bằng g++ thật.
# Trả về kết luận Accepted / Wrong Answer / Compilation Error / Runtime Error /
# Time Limit Exceeded và chi tiết từng test. Không so sánh mã nguồn.
# ---------------------------------------------------------------------------
JUDGE_MAX_TESTS = 12
JUDGE_TOTAL_SECONDS = 24.0
JUDGE_MAX_TEST_BYTES = 16 * 1024


def normalize_output(text):
    text = (text or "").replace("\r\n", "\n").replace("\r", "\n")
    lines = [line.rstrip(" \t") for line in text.split("\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return "\n".join(lines)


def judge_code(code, tests, match_mode="token_trim"):
    started = time.time()
    results = []
    passed = 0
    verdict = None
    compile_output = ""
    compile_ms = 0
    total = len(tests)
    skipped = 0

    for index, tc in enumerate(tests):
        if verdict in ("compilation_error", "time_limit_exceeded", "memory_limit_exceeded", "runtime_error", "unavailable"):
            skipped += 1
            continue
        if time.time() - started > JUDGE_TOTAL_SECONDS:
            if verdict is None:
                verdict = "time_limit_exceeded"
            skipped += 1
            continue
        stdin_text = tc.get("input", "")
        normalize = normalize_output if match_mode == "token_trim" else lambda value: (value or "").replace("\r\n", "\n").replace("\r", "\n")
        expected = normalize(tc.get("output", ""))
        res = compile_and_run(code, stdin_text)
        status = res.get("status")
        if status in ("compile_error", "compile_timeout"):
            compile_output = res.get("message") or res.get("compileOutput") or "Biên dịch thất bại."
            compile_ms = res.get("compileMs", 0)
            verdict = "compilation_error"
            skipped += 1
            results.append({
                "index": index, "passed": False, "status": "compile_error",
                "stdout": "", "stderr": "", "message": compile_output,
                "runMs": 0, "skipped": True,
            })
            continue
        compile_ms = max(compile_ms, res.get("compileMs", 0) or 0)
        if res.get("compileOutput"):
            compile_output = res.get("compileOutput")
        stdout = res.get("stdout") or ""
        stderr = res.get("stderr") or ""
        run_ms = res.get("runMs", 0) or 0

        if status == "success":
            ok = normalize(stdout) == expected
            test_verdict = "accepted" if ok else "wrong_answer"
        elif status == "timeout":
            ok = False
            test_verdict = "time_limit_exceeded"
        elif status == "runtime_error" and res.get("exitCode") in (0xC0000017, 0xC000012D, -1073741801, -1073741523):
            ok = False
            test_verdict = "memory_limit_exceeded"
        elif status == "runtime_error":
            ok = False
            test_verdict = "runtime_error"
        elif status == "stopped":
            ok = False
            test_verdict = "runtime_error"
        else:
            ok = False
            test_verdict = "unavailable"

        results.append({
            "index": index, "passed": ok, "status": test_verdict,
            "stdout": stdout[:JUDGE_MAX_TEST_BYTES], "stderr": stderr[:JUDGE_MAX_TEST_BYTES],
            "runMs": run_ms, "exitCode": res.get("exitCode"),
            "message": res.get("message", ""),
        })
        if ok:
            passed += 1
        elif verdict is None:
            verdict = test_verdict

    if total == 0:
        verdict = "wrong_answer"
    if verdict is None:
        verdict = "accepted"

    return {
        "verdict": verdict,
        "total": total,
        "passed": passed,
        "failed": total - passed,
        "skipped": max(0, skipped),
        "compileMs": compile_ms,
        "compileOutput": compile_output,
        "tests": results,
        "durationMs": int((time.time() - started) * 1000),
    }


def judge0_run(code, stdin_text="", language="cpp"):
    """Server-side Judge0 proxy. Credentials are read only from server environment."""
    lang_id = {"cpp": 54, "python": 71}.get(language)
    if not lang_id:
        raise ValueError("Ngôn ngữ chỉ hỗ trợ cpp/python.")
    base = os.environ.get("JUDGE0_URL", "https://ce.judge0.com").rstrip("/")
    payload = {"source_code": base64.b64encode(code.encode("utf-8")).decode("ascii"),
               "stdin": base64.b64encode(stdin_text.encode("utf-8")).decode("ascii"),
               "language_id": lang_id, "cpu_time_limit": 5, "wall_time_limit": 10, "memory_limit": 262144}
    headers = {"Content-Type": "application/json"}
    if os.environ.get("JUDGE0_KEY"): headers["X-RapidAPI-Key"] = os.environ["JUDGE0_KEY"]
    if os.environ.get("JUDGE0_HOST"): headers["X-RapidAPI-Host"] = os.environ["JUDGE0_HOST"]
    req = urllib.request.Request(base + "/submissions?base64_encoded=true&wait=false", data=json.dumps(payload).encode(), headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=12) as response: created = json.loads(response.read().decode("utf-8"))
    token = created.get("token")
    if not token: raise RuntimeError(created.get("message") or created.get("error") or "Judge0 không cấp token.")
    deadline = time.monotonic() + 45
    while time.monotonic() < deadline:
        poll_req = urllib.request.Request(base + "/submissions/" + urllib.parse.quote(token) + "?base64_encoded=true&fields=status,stdout,stderr,compile_output,time,memory,exit_code", headers=headers)
        with urllib.request.urlopen(poll_req, timeout=12) as response: data = json.loads(response.read().decode("utf-8"))
        status_id = (data.get("status") or {}).get("id")
        if status_id not in (1, 2):
            def dec(v):
                try: return base64.b64decode(v or "").decode("utf-8", "replace").replace("\r\n", "\n")
                except Exception: return ""
            return {"judgeStatusId": status_id, "status": (data.get("status") or {}).get("description", "Error"),
                    "stdout": dec(data.get("stdout")), "stderr": dec(data.get("stderr")),
                    "compileOutput": dec(data.get("compile_output")), "time": float(data.get("time") or 0), "memory": int(data.get("memory") or 0), "exitCode": data.get("exit_code")}
        time.sleep(0.45)
    raise TimeoutError("Judge0 polling timeout.")


def run_local_python(code, stdin_text=""):
    workdir = tempfile.mkdtemp(prefix="codeskill-python-")
    source = os.path.join(workdir, "main.py")
    with open(source, "w", encoding="utf-8", newline="") as fh: fh.write(code)
    started = time.monotonic()
    flags = subprocess.CREATE_NEW_PROCESS_GROUP if os.name == "nt" else 0
    py_env = os.environ.copy(); py_env["PYTHONIOENCODING"] = "utf-8"; py_env["PYTHONUTF8"] = "1"
    proc = subprocess.Popen([sys.executable, "-I", "-S", "-u", source], cwd=workdir, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, env=py_env, creationflags=flags)
    job = create_job(); assign_job(job, proc)
    try:
        try:
            out, err = proc.communicate(stdin_text.encode("utf-8"), timeout=RUN_TIMEOUT)
            status = "success" if proc.returncode == 0 else "runtime_error"
            if status == "runtime_error" and b"SyntaxError" in err: status = "compile_error"
        except subprocess.TimeoutExpired:
            if os.name == "nt": subprocess.run(["taskkill", "/PID", str(proc.pid), "/T", "/F"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            else: proc.kill()
            out, err = proc.communicate(); status = "timeout"
        total = len(out) + len(err)
        if total > MAX_STREAM_BYTES:
            out = out[:MAX_STREAM_BYTES]; err = b""; status = "timeout"
        return {"status": status, "stdout": out.decode("utf-8", "replace").replace("\r\n", "\n").replace("\r", "\n"), "stderr": err.decode("utf-8", "replace").replace("\r\n", "\n").replace("\r", "\n"), "exitCode": proc.returncode, "runMs": int((time.monotonic() - started) * 1000), "compileOutput": ""}
    finally:
        close_job(job)
        shutil.rmtree(workdir, ignore_errors=True)


class Handler(BaseHTTPRequestHandler):
    server_version = "CodeSkillServer/2.0"

    def log_message(self, fmt, *args):
        print("[%s] %s" % (time.strftime("%H:%M:%S"), fmt % args))

    def _allowed_origin(self):
        origin = (self.headers.get("Origin") or "").strip()
        if not origin:
            return ""
        extra = [o.strip() for o in (os.environ.get("CODESKILL_ALLOWED_ORIGINS") or "").split(",") if o.strip()]
        if origin in extra:
            return origin
        if re.match(r"^https?://(?:127\.0\.0\.1|localhost)(?::\d+)?$", origin, re.IGNORECASE):
            return origin
        if re.match(r"^https://[a-zA-Z0-9-]+\.github\.io$", origin, re.IGNORECASE):
            return origin
        if re.match(r"^https://[a-zA-Z0-9-]+\.trycloudflare\.com$", origin, re.IGNORECASE):
            return origin
        return ""

    def _send_cors_headers(self):
        origin = self._allowed_origin()
        if origin:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Credentials", "true")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, X-CSRF-Token, X-File-Name, Accept")
            self.send_header("Vary", "Origin")

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors_headers()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def _send(self, status, body, content_type="application/json; charset=utf-8"):
        data = body if isinstance(body, bytes) else body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self._send_cors_headers()
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def _json(self, status, obj, extra_cookies=None):
        data = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self._send_cors_headers()
        if extra_cookies:
            for c_val in extra_cookies:
                self.send_header("Set-Cookie", c_val)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def _cookie_attrs(self, max_age):
        origin = self._allowed_origin()
        is_https = (self.headers.get("X-Forwarded-Proto", "").lower() == "https") or origin.startswith("https://")
        if is_https and origin and not re.match(r"^https?://(?:127\.0\.0\.1|localhost)(?::\d+)?$", origin, re.IGNORECASE):
            return f"Path=/; SameSite=None; Secure; Max-Age={max_age}"
        sec = "; Secure" if is_https else ""
        return f"Path=/; SameSite=Lax; Max-Age={max_age}{sec}"

    def _auth_cookie_headers(self, token_info):
        attrs = self._cookie_attrs(token_info["maxAge"])
        return [
            f"{auth_db.SESSION_COOKIE}={token_info['token']}; HttpOnly; {attrs}",
            f"{auth_db.CSRF_COOKIE}={token_info['csrf']}; {attrs}",
        ]

    def _clear_auth_cookies(self):
        attrs = self._cookie_attrs(0)
        return [
            f"{auth_db.SESSION_COOKIE}=; HttpOnly; {attrs}",
            f"{auth_db.CSRF_COOKIE}=; {attrs}",
        ]

    def _require_csrf_if_authed(self, session_user):
        if session_user and not auth_db.verify_csrf(self.headers, session_user):
            self._json(403, {"ok": False, "message": "Token bảo mật CSRF không hợp lệ."})
            return False
        return True

    def _serve_community_file(self, att_id, query):
        info = community_api.get_file_info(att_id)
        if not info or not os.path.isfile(info["path"]):
            self._send(404, "<h1>404</h1><p>Không tìm thấy tệp đính kèm.</p>", "text/html; charset=utf-8")
            return
        file_path = info["path"]
        total = os.path.getsize(file_path)
        mime = info.get("mimeType") or "application/octet-stream"
        filename = info.get("filename") or "file"
        encoded_name = urllib.parse.quote(filename, safe="")
        ascii_name = filename.encode("ascii", "ignore").decode("ascii").replace('"', "_") or "attachment"
        force_dl = "1" in query.get("download", []) or info.get("kind") not in ("image", "video")
        disp = "attachment" if force_dl else "inline"
        range_hdr = self.headers.get("Range")
        start = 0
        end = total - 1
        status = 200
        if range_hdr and range_hdr.startswith("bytes=") and total > 0:
            spec = range_hdr[6:].split(",")[0].strip()
            parts = spec.split("-", 1)
            try:
                if parts[0] == "":
                    suffix = int(parts[1])
                    start = max(0, total - suffix)
                else:
                    start = int(parts[0])
                    end = int(parts[1]) if parts[1] else total - 1
                if start < 0 or start >= total or end < start:
                    self.send_response(416)
                    self.send_header("Content-Range", f"bytes */{total}")
                    self.end_headers()
                    return
                end = min(end, total - 1)
                status = 206
            except ValueError:
                start, end, status = 0, total - 1, 200
        length = max(0, (end - start + 1) if total > 0 else 0)
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(length))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("X-Content-Type-Options", "nosniff")
        self._send_cors_headers()
        self.send_header("Content-Disposition", f'{disp}; filename="{ascii_name}"; filename*=UTF-8\'\'{encoded_name}')
        self.send_header("Cache-Control", "public, max-age=86400")
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{total}")
        self.end_headers()
        if self.command == "HEAD" or length == 0:
            return
        with open(file_path, "rb") as fh:
            fh.seek(start)
            remaining = length
            while remaining > 0:
                chunk = fh.read(min(65536, remaining))
                if not chunk:
                    break
                self.wfile.write(chunk)
                remaining -= len(chunk)

    def _ws_send(self, payload):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        n = len(raw)
        head = bytes([0x81, n]) if n < 126 else (bytes([0x81, 126]) + struct.pack("!H", n) if n < 65536 else bytes([0x81, 127]) + struct.pack("!Q", n))
        self.connection.sendall(head + raw)

    def _ws_read(self):
        head = self.rfile.read(2)
        if len(head) != 2 or head[0] & 0x0f == 8:
            return None
        length = head[1] & 127
        if length == 126: length = struct.unpack("!H", self.rfile.read(2))[0]
        elif length == 127: length = struct.unpack("!Q", self.rfile.read(8))[0]
        mask = self.rfile.read(4) if head[1] & 128 else b""
        data = self.rfile.read(length)
        if mask: data = bytes(b ^ mask[i % 4] for i, b in enumerate(data))
        return data.decode("utf-8", "replace")

    def _terminal_websocket(self):
        key = self.headers.get("Sec-WebSocket-Key")
        if not key: return
        import hashlib
        import socket as socket_mod
        accept = base64.b64encode(hashlib.sha1((key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").encode()).digest()).decode()
        self.send_response(101, "Switching Protocols")
        self.send_header("Upgrade", "websocket"); self.send_header("Connection", "Upgrade")
        self.send_header("Sec-WebSocket-Accept", accept); self.end_headers(); self.wfile.flush()
        container = "cs-term-" + uuid.uuid4().hex[:12]
        proc = None
        workdir = None
        use_docker = False
        job_handle = None
        run_lock_acquired = False
        try:
            start = json.loads(self._ws_read() or "{}")
            code, lang = start.get("code", ""), start.get("language", "cpp")
            if lang not in ("cpp", "python") or not isinstance(code, str) or len(code.encode("utf-8")) > MAX_CODE_BYTES:
                self._ws_send({"type": "error", "message": "Code hoặc ngôn ngữ không hợp lệ."}); return
            run_lock_acquired = RUN_LOCK.acquire(blocking=False)
            if not run_lock_acquired:
                self._ws_send({"type": "error", "message": "Máy chạy đang bận, hãy thử lại."}); return
            docker = shutil.which("docker")
            if docker:
                try: use_docker = subprocess.run([docker, "image", "inspect", "codeskill-terminal:latest"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=2).returncode == 0
                except Exception: use_docker = False
            if lang == "cpp" and not COMPILER and not use_docker:
                self._ws_send({"type": "error", "message": "Thiếu g++ local và Docker image codeskill-terminal:latest."}); return
            self._ws_send({"type": "phase", "phase": "compiling", "message": "Đang biên dịch…"})
            if use_docker:
                encoded = base64.b64encode(code.encode("utf-8")).decode("ascii")
                if lang == "cpp": cmd = "echo " + encoded + " | base64 -d > /tmp/main.cpp && g++ -std=c++17 -O0 -pipe /tmp/main.cpp -o /tmp/main && exec /tmp/main"
                else: cmd = "echo " + encoded + " | base64 -d > /tmp/main.py && exec python3 -u /tmp/main.py"
                proc = subprocess.Popen([docker, "run", "--rm", "-i", "-t", "--name", container, "--network=none", "--memory=256m", "--cpus=1", "--pids-limit=64", "--stop-timeout=0", "--user=65534:65534", "--cap-drop=ALL", "--security-opt=no-new-privileges", "--read-only", "--tmpfs", "/tmp:rw,nosuid,nodev,size=64m,mode=1777", "codeskill-terminal:latest", "sh", "-lc", cmd], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, bufsize=0)
            else:
                workdir = tempfile.mkdtemp(prefix="codeskill-terminal-")
                if lang == "cpp":
                    source = os.path.join(workdir, "main.cpp"); executable = os.path.join(workdir, "main.exe" if os.name == "nt" else "main")
                    unbuf_hdr = os.path.join(workdir, "_cs_unbuf.h")
                    with open(unbuf_hdr, "w", encoding="utf-8", newline="") as hf:
                        hf.write("#include <stdio.h>\n#ifdef __cplusplus\nextern \"C\" {\n#endif\n__attribute__((constructor)) static void _cs_unbuf_io(void) { setvbuf(stdout, NULL, _IONBF, 0); setvbuf(stderr, NULL, _IONBF, 0); }\n#ifdef __cplusplus\n}\n#endif\n")
                    with open(source, "w", encoding="utf-8", newline="") as f: f.write(code)
                    compiled = subprocess.run([COMPILER, *COMPILE_FLAGS, "-include", unbuf_hdr, source, "-o", executable], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=COMPILE_TIMEOUT, creationflags=0x08000000 if os.name == "nt" else 0)
                    if compiled.stdout or compiled.stderr:
                        self._ws_send({"type": "output", "data": (compiled.stdout or "") + (compiled.stderr or "")})
                    if compiled.returncode:
                        self._ws_send({"type": "exit", "code": compiled.returncode}); return
                    run_args = [executable]
                else:
                    source = os.path.join(workdir, "main.py")
                    with open(source, "w", encoding="utf-8", newline="") as f: f.write(code)
                    run_args = [sys.executable, "-u", source]
                py_env = os.environ.copy(); py_env["PYTHONIOENCODING"] = "utf-8"; py_env["PYTHONUTF8"] = "1"
                proc = subprocess.Popen(run_args, cwd=workdir, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, bufsize=0, env=py_env if lang == "python" else None, creationflags=subprocess.CREATE_NEW_PROCESS_GROUP if os.name == "nt" else 0)
                job_handle = create_job()
                assign_job(job_handle, proc)
            self._ws_send({"type": "phase", "phase": "running", "message": "Terminal đã sẵn sàng — nhập dữ liệu bên dưới."})
            output_queue = queue.Queue()
            def drain_output():
                try:
                    while True:
                        chunk = proc.stdout.read(1024)
                        if not chunk: break
                        output_queue.put(chunk)
                except Exception: pass
            threading.Thread(target=drain_output, daemon=True).start()
            deadline = time.monotonic() + 60.0
            sent_bytes = 0
            while proc.poll() is None:
                if time.monotonic() >= deadline:
                    self._ws_send({"type": "exit", "code": -1, "status": "timeout"})
                    break
                try:
                    readable, _, _ = select.select([self.connection], [], [], 0.04)
                    if readable:
                        msg = self._ws_read()
                        if msg is None: break
                        item = json.loads(msg)
                        if item.get("type") == "stop": break
                        if item.get("type") in ("input", "stdin"):
                            raw_in = item.get("data", "").replace("\r\n", "\n").replace("\r", "\n")
                            proc.stdin.write(raw_in.encode("utf-8")); proc.stdin.flush()
                except (ConnectionError, OSError, ValueError): break
                while not output_queue.empty():
                    chunk = output_queue.get_nowait()
                    room = MAX_STREAM_BYTES - sent_bytes
                    if room <= 0:
                        self._ws_send({"type": "exit", "code": -2, "status": "output_limit"})
                        break
                    self._ws_send({"type": "output", "data": chunk[:room].decode("utf-8", "replace")})
                    sent_bytes += min(room, len(chunk))
                if sent_bytes >= MAX_STREAM_BYTES: break
            while not output_queue.empty() and sent_bytes < MAX_STREAM_BYTES:
                chunk = output_queue.get_nowait(); room = MAX_STREAM_BYTES - sent_bytes
                self._ws_send({"type": "output", "data": chunk[:room].decode("utf-8", "replace")}); sent_bytes += min(room, len(chunk))
            if proc.poll() is None:
                if use_docker:
                    proc.kill()
                    subprocess.run([docker, "rm", "-f", container], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=3)
                else:
                    if os.name == "nt": subprocess.run(["taskkill", "/PID", str(proc.pid), "/T", "/F"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                    else: proc.kill()
            else:
                self._ws_send({"type": "exit", "code": proc.returncode})
        except Exception as exc:
            try: self._ws_send({"type": "error", "message": "Terminal error: " + str(exc)})
            except Exception: pass
        finally:
            if proc and proc.poll() is None:
                if use_docker:
                    proc.kill()
                    try: subprocess.run([docker, "rm", "-f", container], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=3)
                    except Exception: pass
                elif os.name == "nt": subprocess.run(["taskkill", "/PID", str(proc.pid), "/T", "/F"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                else: proc.kill()
            if workdir:
                shutil.rmtree(workdir, ignore_errors=True)
            close_job(job_handle)
            if run_lock_acquired: RUN_LOCK.release()

    def _start_stream(self):
        self.send_response(200)
        self.send_header("Content-Type", "application/x-ndjson; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self._send_cors_headers()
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
        if path == "/api/terminal" and self.headers.get("Upgrade", "").lower() == "websocket":
            self._terminal_websocket()
            return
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
                "judge": True,
                "matchmaking": False,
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
        if path == "/api/judge":
            self._json(405, {"status": "error", "message": "Dùng POST cho /api/judge."})
            return
        if path == "/api/arena/matchmaking":
            self._json(501, {
                "status": "unavailable",
                "available": False,
                "message": "Multiplayer thời gian thực chưa khả dụng: máy chủ cục bộ chưa có WebSocket, hàng đợi ghép trận và đồng bộ trận đấu.",
                "required": ["WebSocket server", "matchmaking queue", "synced match state", "server-side judging"],
            })
            return
        if path == "/api/auth/me":
            su = auth_db.get_session_user(self.headers)
            if not su:
                self._json(401, {"ok": False, "message": "Chưa đăng nhập."})
                return
            self._json(200, {
                "ok": True,
                "user": {k: su[k] for k in ("user_id", "email", "student_id", "full_name", "role", "created_at", "is_active", "avatar_url")},
            })
            return
        if path == "/api/progress/me":
            su = auth_db.get_session_user(self.headers)
            if not su:
                self._json(401, {"ok": False, "message": "Vui lòng đăng nhập để xem tiến độ cá nhân."})
                return
            status, data = auth_db.get_user_progress(su["user_id"])
            self._json(status, data)
            return
        if path == "/api/admin/users":
            su = auth_db.get_session_user(self.headers)
            status, data = auth_db.admin_list_users(su)
            self._json(status, data)
            return
        if path == "/api/lecturer/overview":
            su = auth_db.get_session_user(self.headers)
            status, data = auth_db.lecturer_overview(su)
            self._json(status, data)
            return
        if path == "/api/community/files/" or path.startswith("/api/community/files/"):
            att_id = path[len("/api/community/files/"):].split("/")[0]
            self._serve_community_file(att_id, urllib.parse.parse_qs(parsed.query))
            return
        if path.startswith("/api/community/"):
            try:
                su = auth_db.get_session_user(self.headers)
                status, data = community_api.handle_get(path, urllib.parse.parse_qs(parsed.query), su)
                self._json(status, data)
            except Exception as exc:
                self._json(500, {"status": "error", "message": "Lỗi hệ thống cộng đồng: %s" % exc})
            return
        if path in ("", "/"):
            self.send_response(302)
            self.send_header("Location", "/practice.html")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            return
        rel = path.lstrip("/").replace("/", os.sep)
        full = os.path.abspath(os.path.join(ROOT, rel))
        private_dir = os.path.abspath(os.path.join(ROOT, "server")) + os.sep
        if full.startswith(private_dir):
            self._send(404, "<h1>404</h1>", "text/html; charset=utf-8")
            return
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
        if parsed.path == "/api/arena/matchmaking":
            self._json(501, {
                "status": "unavailable",
                "available": False,
                "message": "Multiplayer thời gian thực chưa khả dụng: cần backend WebSocket (ghép trận, đồng bộ trạng thái trận, chấm bài phía máy chủ).",
                "required": ["WebSocket server", "matchmaking queue", "synced match state", "server-side judging"],
            })
            return
        if parsed.path in ("/api/judge/run", "/api/judge/submit"):
            body = self._read_json_body()
            if body is None: return
            code = body.get("code", "")
            language = body.get("language", "cpp")
            if not isinstance(code, str) or not code.strip() or len(code.encode("utf-8")) > MAX_CODE_BYTES:
                self._json(400, {"status": "error", "message": "Code trống hoặc vượt quá 64 KB."}); return
            mock = os.environ.get("MOCK_JUDGE", "").lower() == "true"
            if parsed.path.endswith("/run"):
                try:
                    if mock: d = {"status": "Accepted", "stdout": body.get("stdin", ""), "stderr": "", "compileOutput": "", "time": 0, "memory": 0, "exitCode": 0}
                    elif COMPILER and not JUDGE_PROXY_ENABLED and language == "cpp":
                        if not RUN_LOCK.acquire(blocking=False):
                            self._json(429, {"status": "busy", "message": "Máy chấm đang bận, hãy thử lại."}); return
                        try: local = compile_and_run(code, body.get("stdin", ""))
                        finally: RUN_LOCK.release()
                        d = {"status": local.get("status"), "overallStatus": local.get("status"), "stdout": local.get("stdout", ""), "stderr": local.get("stderr", ""), "compileOutput": local.get("compileOutput", local.get("message", "")), "time": (local.get("runMs", 0) or 0) / 1000, "memory": 0, "exitCode": local.get("exitCode")}
                    elif not JUDGE_PROXY_ENABLED and language == "python":
                        local = run_local_python(code, body.get("stdin", "")); d = {"status": local["status"], "overallStatus": local["status"], "stdout": local["stdout"], "stderr": local["stderr"], "compileOutput": "", "time": local["runMs"] / 1000, "memory": 0, "exitCode": local["exitCode"]}
                    else: d = judge0_run(code, body.get("stdin", ""), language)
                    d["overallStatus"] = d["status"]
                    self._json(200, d)
                except Exception as exc: self._json(502, {"status": "unavailable", "message": str(exc)})
                return
            tests = body.get("tests")
            problem_id = body.get("problemId")
            include_hidden = bool(body.get("includeHidden"))
            if problem_id and include_hidden:
                try:
                    with open(os.path.join(ROOT, "server", "judge_cases.json"), "r", encoding="utf-8") as fh:
                        private_cases = json.load(fh)
                    registered = private_cases.get(str(problem_id))
                except Exception:
                    registered = None
                if registered is not None:
                    tests = registered if str(problem_id).startswith("arena:") else list(tests or []) + registered
            if not isinstance(tests, list) or not tests or len(tests) > JUDGE_MAX_TESTS:
                self._json(400, {"status": "error", "message": "Test cases không hợp lệ."}); return
            mode = body.get("matchMode", "strict")
            if mode not in ("strict", "token_trim"):
                self._json(400, {"status": "error", "message": "matchMode phải là strict hoặc token_trim."}); return
            results = []; max_time = 0.0; max_memory = 0; overall = "AC"
            local_report_cache = None
            for index, tc in enumerate(tests):
                if not isinstance(tc, dict):
                    self._json(400, {"status": "error", "message": "Test case không hợp lệ."}); return
                hidden = bool(tc.get("isHidden") or tc.get("hidden") or tc.get("sample") is False)
                try:
                    if mock: run = {"status": "Accepted", "stdout": tc.get("expectedOutput", tc.get("output", "")), "stderr": "", "compileOutput": "", "time": 0.001, "memory": 1024, "exitCode": 0}
                    elif COMPILER and not JUDGE_PROXY_ENABLED and language == "cpp":
                        if local_report_cache is None:
                            if not RUN_LOCK.acquire(blocking=False):
                                self._json(429, {"status": "busy", "message": "Máy chấm đang bận, hãy thử lại."}); return
                            try: local_report_cache = judge_code(code, [{"input": item.get("input", ""), "output": item.get("expectedOutput", item.get("output", ""))} for item in tests], mode)
                            finally: RUN_LOCK.release()
                        local_test = local_report_cache.get("tests", [])[index] if index < len(local_report_cache.get("tests", [])) else {}
                        local_status = local_test.get("status", "unavailable")
                        run = {"status": {"accepted": "Accepted", "wrong_answer": "Wrong Answer", "compile_error": "Compilation Error", "time_limit_exceeded": "Time Limit Exceeded", "memory_limit_exceeded": "Memory Limit Exceeded", "runtime_error": "Runtime Error", "unavailable": "Judge Error"}.get(local_status, "Judge Error"), "judgeStatusId": {"compile_error": 6, "time_limit_exceeded": 5, "runtime_error": 7, "accepted": 3, "wrong_answer": 4}.get(local_status), "stdout": local_test.get("stdout", ""), "stderr": local_test.get("stderr", ""), "compileOutput": local_report_cache.get("compileOutput", ""), "time": (local_test.get("runMs", 0) or 0) / 1000, "memory": 0, "exitCode": local_test.get("exitCode")}
                    elif not JUDGE_PROXY_ENABLED and language == "python":
                        local = run_local_python(code, tc.get("input", ""))
                        run = {"status": {"success": "Accepted", "compile_error": "Compilation Error", "runtime_error": "Runtime Error", "timeout": "Time Limit Exceeded"}.get(local["status"], "Judge Error"), "judgeStatusId": 6 if local["status"] == "compile_error" else None, "stdout": local["stdout"], "stderr": local["stderr"], "compileOutput": local["stderr"] if local["status"] == "compile_error" else "", "time": local["runMs"] / 1000, "memory": 0, "exitCode": local["exitCode"]}
                    else: run = judge0_run(code, tc.get("input", ""), language)
                except Exception as exc:
                    run = {"status": "Judge Error", "stdout": "", "stderr": str(exc), "compileOutput": "", "time": 0, "memory": 0, "exitCode": None}
                sid = run.get("judgeStatusId")
                description = str(run.get("status", "")).lower()
                if sid == 6: status = "CE"
                elif sid == 5: status = "TLE"
                elif "memory limit" in description or "memory exceeded" in description: status = "MLE"
                elif sid and 7 <= sid <= 12: status = "RE"
                elif run.get("status") == "Runtime Error": status = "RE"
                elif run.get("status") == "Time Limit Exceeded": status = "TLE"
                elif run["status"] == "Judge Error": status = "UNAVAILABLE"
                else:
                    actual = run.get("stdout", "")
                    expected = tc.get("expectedOutput", tc.get("output", ""))
                    if mode == "token_trim":
                        def norm(s):
                            lines = s.replace("\r\n", "\n").split("\n")
                            while lines and not lines[-1].strip(): lines.pop()
                            return "\n".join(line.rstrip() for line in lines)
                    else: norm = lambda s: s.replace("\r\n", "\n")
                    status = "AC" if norm(actual) == norm(expected) and run.get("exitCode") == 0 else "WA"
                elapsed = float(run.get("time", 0) or 0); memory = int(run.get("memory", 0) or 0)
                max_time = max(max_time, elapsed); max_memory = max(max_memory, memory)
                passed = status == "AC"
                row = {"id": str(tc.get("id", index + 1)), "isHidden": hidden, "passed": passed, "status": status, "time": elapsed, "memory": memory, "exitCode": run.get("exitCode")}
                if not hidden:
                    row.update({"input": tc.get("input", ""), "expectedOutput": tc.get("expectedOutput", tc.get("output", "")), "actualOutput": run.get("stdout", ""), "stderr": run.get("stderr", "")})
                if status == "CE": row["compileOutput"] = run.get("compileOutput", "")
                results.append(row)
                if status != "AC" and overall == "AC": overall = status
                if status in ("CE", "UNAVAILABLE"): break
            passed_count = sum(1 for r in results if r["passed"])
            compile_output = next((r.get("compileOutput", "") for r in results if r.get("compileOutput")), "")
            submission_id = uuid.uuid4().hex
            created_at = time.time()
            score = round(100 * passed_count / max(1, len(tests)), 2)
            su = auth_db.get_session_user(self.headers)
            xp_awarded = 0
            saved_to_account = False
            if su:
                if not self._require_csrf_if_authed(su):
                    return
                res_xp = auth_db.record_submission_and_xp(
                    su["user_id"],
                    submission_id,
                    str(body.get("scope", "assignment"))[:40],
                    str(problem_id or "")[:100],
                    language,
                    code,
                    overall,
                    score,
                    passed_count,
                    len(tests),
                    max_time,
                    max_memory,
                    created_at,
                    problem_xp=body.get("problemXp", 20),
                )
                xp_awarded = res_xp.get("xpAwarded", 0)
                saved_to_account = True
            self._json(200, {
                "status": overall,
                "overallStatus": overall,
                "passedCount": passed_count,
                "totalCount": len(tests),
                "score": score,
                "maxTime": max_time,
                "maxMemory": max_memory,
                "compileOutput": compile_output,
                "results": results,
                "submission_id": submission_id,
                "createdAt": created_at,
                "xpAwarded": xp_awarded,
                "savedToAccount": saved_to_account,
            })
            return
        if parsed.path == "/api/judge":
            if not COMPILER:
                self._json(503, {"verdict": "unavailable",
                                 "message": "Máy chủ chưa có trình biên dịch g++. Cài MSYS2/MinGW hoặc đặt biến CS_GPP."})
                return
            body = self._read_json_body()
            if body is None:
                return
            code = body.get("code")
            tests = body.get("tests")
            if not isinstance(code, str) or not isinstance(tests, list) or not tests:
                self._json(400, {"verdict": "error", "message": "Thiếu trường code hoặc tests."})
                return
            if not code.strip():
                self._json(400, {"verdict": "error", "message": "Nội dung code đang trống."})
                return
            if len(code.encode("utf-8")) > MAX_CODE_BYTES:
                self._json(413, {"verdict": "error", "message": "Code vượt quá 64KB."})
                return
            if len(tests) > JUDGE_MAX_TESTS:
                self._json(413, {"verdict": "error", "message": "Quá nhiều bộ test (tối đa %d)." % JUDGE_MAX_TESTS})
                return
            clean = []
            for tc in tests:
                if not isinstance(tc, dict):
                    self._json(400, {"verdict": "error", "message": "Test không hợp lệ."})
                    return
                inp = tc.get("input", "")
                out = tc.get("output", "")
                if not isinstance(inp, str) or not isinstance(out, str):
                    self._json(400, {"verdict": "error", "message": "Dữ liệu test không hợp lệ."})
                    return
                if len(inp.encode("utf-8")) > JUDGE_MAX_TEST_BYTES or len(out.encode("utf-8")) > JUDGE_MAX_TEST_BYTES:
                    self._json(413, {"verdict": "error", "message": "Một bộ test vượt quá 16KB."})
                    return
                clean.append({"input": inp, "output": out})
            if not RUN_LOCK.acquire(blocking=False):
                self._json(429, {"verdict": "error",
                                 "message": "Đang có chương trình khác chạy, thử lại sau ít giây."})
                return
            try:
                report = judge_code(code, clean)
                self._json(200, report)
            except Exception as exc:
                self._json(500, {"verdict": "error", "message": "Lỗi máy chấm: %s" % exc})
            finally:
                RUN_LOCK.release()
            return
        if parsed.path == "/api/auth/register":
            body = self._read_json_body()
            if body is None:
                return
            try:
                status, data, tok = auth_db.register_user(body, self.client_address[0])
                cookies = self._auth_cookie_headers(tok) if tok else None
                self._json(status, data, extra_cookies=cookies)
            except Exception as exc:
                self._json(500, {"ok": False, "message": "Không thể đăng ký lúc này."})
            return
        if parsed.path == "/api/auth/login":
            body = self._read_json_body()
            if body is None:
                return
            try:
                status, data, tok = auth_db.login_user(body, self.client_address[0])
                cookies = self._auth_cookie_headers(tok) if tok else None
                self._json(status, data, extra_cookies=cookies)
            except Exception:
                self._json(500, {"ok": False, "message": "Không thể đăng nhập lúc này."})
            return
        if parsed.path == "/api/auth/logout":
            su = auth_db.get_session_user(self.headers)
            if not self._require_csrf_if_authed(su):
                return
            status, data = auth_db.logout_session(self.headers)
            self._json(status, data, extra_cookies=self._clear_auth_cookies())
            return
        if parsed.path == "/api/arena/record":
            su = auth_db.get_session_user(self.headers)
            if not su:
                self._json(401, {"ok": False, "message": "Vui lòng đăng nhập để lưu kết quả Đấu trường."})
                return
            if not self._require_csrf_if_authed(su):
                return
            body = self._read_json_body()
            if body is None:
                return
            try:
                status, data = auth_db.record_arena_run(su["user_id"], body)
                self._json(status, data)
            except Exception:
                self._json(500, {"ok": False, "message": "Không thể lưu kết quả Đấu trường."})
            return
        if parsed.path in ("/api/community/avatar/upload", "/api/community/cover/upload"):
            su = auth_db.get_session_user(self.headers)
            if not su:
                self._json(401, {"ok": False, "message": "Vui lòng đăng nhập để cập nhật ảnh."})
                return
            if not self._require_csrf_if_authed(su):
                return
            try:
                length = int(self.headers.get("Content-Length") or 0)
            except ValueError:
                length = 0
            if length <= 0 or length > 9 * 1024 * 1024:
                self._json(413, {"status": "error", "message": "Ảnh rỗng hoặc vượt quá giới hạn."})
                return
            raw_bytes = self.rfile.read(length)
            filename = urllib.parse.unquote(self.headers.get("X-File-Name", "avatar.png"))
            kind = "cover" if parsed.path.endswith("/cover/upload") else "avatar"
            try:
                status, data = community_api.handle_profile_media_upload(filename, raw_bytes, kind, su)
                self._json(status, data)
            except Exception as exc:
                self._json(500, {"status": "error", "message": "Lỗi tải ảnh đại diện."})
            return
        if parsed.path == "/api/community/upload":
            su = auth_db.get_session_user(self.headers)
            if not su:
                self._json(401, {"ok": False, "message": "Vui lòng đăng nhập để tải tệp lên."})
                return
            if not self._require_csrf_if_authed(su):
                return
            try:
                length = int(self.headers.get("Content-Length") or 0)
            except ValueError:
                length = 0
            if length <= 0 or length > 35 * 1024 * 1024:
                self._json(413, {"status": "error", "message": "Tệp rỗng hoặc vượt quá giới hạn tối đa."})
                return
            raw_bytes = self.rfile.read(length)
            filename = urllib.parse.unquote(self.headers.get("X-File-Name", "file.bin"))
            try:
                status, data = community_api.handle_upload(filename, raw_bytes, su)
                self._json(status, data)
            except Exception as exc:
                self._json(500, {"status": "error", "message": "Lỗi tải tệp lên."})
            return
        if parsed.path.startswith("/api/community/"):
            su = auth_db.get_session_user(self.headers)
            if not su and parsed.path != "/api/community/posts/share":
                self._json(401, {"ok": False, "message": "Vui lòng đăng nhập để thực hiện thao tác này."})
                return
            if not self._require_csrf_if_authed(su):
                return
            body = self._read_json_body()
            if body is None:
                return
            try:
                status, data = community_api.handle_post(parsed.path, body, su)
                self._json(status, data)
            except Exception as exc:
                self._json(500, {"status": "error", "message": "Lỗi xử lý cộng đồng."})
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
    global JUDGE_PROXY_ENABLED
    import argparse
    ap = argparse.ArgumentParser(description="CodeSkill static server + C++ runner")
    ap.add_argument("--host", default="127.0.0.1")
    ap.add_argument("--port", type=int, default=None)
    ap.add_argument("--judge-proxy", action="store_true", help="Enable the Judge0 run/submit proxy endpoints")
    ap.add_argument("--terminal-only", action="store_true", help="Run the optional FastAPI WebSocket terminal on this port")
    args = ap.parse_args()
    JUDGE_PROXY_ENABLED = bool(args.judge_proxy)
    if args.port is None: args.port = 8788 if args.terminal_only else 8787
    if args.terminal_only:
        try:
            import uvicorn
        except ImportError as exc:
            raise SystemExit("Install server/requirements-terminal.txt to enable FastAPI terminal") from exc
        uvicorn.run(create_terminal_app(), host=args.host, port=args.port)
        return
    try:
        os.makedirs(CACHE_DIR, exist_ok=True)
    except Exception:
        pass
    srv = ThreadingHTTPServer((args.host, args.port), Handler)
    ipv6_srv = None
    if args.host in ("127.0.0.1", "localhost"):
        class IPv6LoopbackServer(ThreadingHTTPServer):
            address_family = socket.AF_INET6
            def server_bind(self):
                self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 1)
                super().server_bind()
        try:
            ipv6_srv = IPv6LoopbackServer(("::1", args.port), Handler)
            threading.Thread(target=ipv6_srv.serve_forever, daemon=True).start()
        except OSError as exc:
            print("IPv6 localhost listener unavailable: %s" % exc)
    print("CodeSkill server: http://%s:%d/" % (args.host, args.port))
    print("Compiler: %s" % (COMPILER_VERSION or "KHONG TIM THAY g++"))
    print("Docker: %s" % (shutil.which("docker") or "not found"))
    print("Local Python: %s" % sys.executable)
    print("Terminal runner: Docker image when available, otherwise local subprocess")
    print("Judge0 proxy: %s" % ("enabled" if args.judge_proxy else "available (set --judge-proxy to advertise explicitly)"))
    print("Practice page: http://%s:%d/practice.html" % (args.host, args.port))
    print("Compile cache: %s" % CACHE_DIR)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()
        if ipv6_srv: ipv6_srv.server_close()


def create_terminal_app():
    """Optional FastAPI WebSocket runner; existing stdlib API remains the default."""
    from fastapi import FastAPI, WebSocket, WebSocketDisconnect
    app = FastAPI()

    @app.websocket("/api/terminal")
    async def terminal(ws: WebSocket):
        await ws.accept()
        proc = None
        container = "cs-term-" + uuid.uuid4().hex[:12]
        workdir = None
        docker_run = False
        run_lock_acquired = False
        try:
            start = json.loads(await ws.receive_text())
            code, lang = start.get("code", ""), start.get("language", "cpp")
            if lang not in ("cpp", "python") or not isinstance(code, str) or not code.strip() or len(code.encode("utf-8")) > MAX_CODE_BYTES:
                await ws.send_json({"type": "error", "message": "Code/ngôn ngữ không hợp lệ hoặc vượt quá 64 KB."})
                return
            run_lock_acquired = RUN_LOCK.acquire(blocking=False)
            if not run_lock_acquired:
                await ws.send_json({"type": "error", "message": "Máy chạy đang bận, hãy thử lại."})
                return
            await ws.send_json({"type": "phase", "phase": "compiling", "message": "Đang biên dịch trong Docker…"})
            docker = shutil.which("docker")
            if docker:
                try: docker_run = subprocess.run([docker, "image", "inspect", "codeskill-terminal:latest"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=2).returncode == 0
                except Exception: docker_run = False
            if docker_run:
                source = base64.b64encode(code.encode("utf-8")).decode("ascii")
                command = ("echo " + source + " | base64 -d > /tmp/main.cpp && g++ -std=c++17 -O0 /tmp/main.cpp -o /tmp/main && exec /tmp/main") if lang == "cpp" else ("echo " + source + " | base64 -d > /tmp/main.py && exec python3 -u /tmp/main.py")
                args = [docker, "run", "--rm", "-i", "-t", "--name", container, "--network=none", "--memory=256m", "--cpus=1", "--pids-limit=64", "--user=65534:65534", "--cap-drop=ALL", "--security-opt=no-new-privileges", "--read-only", "--tmpfs", "/tmp:rw,nosuid,nodev,size=64m,mode=1777", "codeskill-terminal:latest", "sh", "-lc", command]
                proc = subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, bufsize=0)
            else:
                workdir = tempfile.mkdtemp(prefix="codeskill-terminal-")
                if lang == "cpp":
                    if not COMPILER:
                        await ws.send_json({"type": "error", "message": "Thiếu g++ local và Docker image."}); return
                    source_path = os.path.join(workdir, "main.cpp"); executable = os.path.join(workdir, "main.exe" if os.name == "nt" else "main")
                    with open(source_path, "w", encoding="utf-8") as f: f.write(code)
                    compiled = await asyncio.to_thread(subprocess.run, [COMPILER, *COMPILE_FLAGS, source_path, "-o", executable], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=COMPILE_TIMEOUT)
                    diagnostics = (compiled.stdout or "") + (compiled.stderr or "")
                    if diagnostics: await ws.send_json({"type": "output", "data": diagnostics})
                    if compiled.returncode:
                        await ws.send_json({"type": "exit", "code": compiled.returncode}); return
                    run_args = [executable]
                else:
                    source_path = os.path.join(workdir, "main.py")
                    with open(source_path, "w", encoding="utf-8") as f: f.write(code)
                    run_args = [sys.executable, "-u", source_path]
                proc = subprocess.Popen(run_args, cwd=workdir, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, bufsize=0)
            await ws.send_json({"type": "phase", "phase": "running", "message": "Terminal đã khởi động."})

            async def read_client():
                while proc.poll() is None:
                    message = json.loads(await ws.receive_text())
                    if message.get("type") == "input":
                        proc.stdin.write(message.get("data", "").encode("utf-8")); proc.stdin.flush()

            async def read_process():
                while proc.poll() is None:
                    chunk = await asyncio.to_thread(proc.stdout.read, 1024)
                    if chunk:
                        await ws.send_json({"type": "output", "data": chunk.decode("utf-8", "replace")})
                    else:
                        await asyncio.sleep(0.02)

            import asyncio
            client_task = asyncio.create_task(read_client())
            output_task = asyncio.create_task(read_process())
            exit_task = asyncio.create_task(asyncio.to_thread(proc.wait))
            try:
                done, _ = await asyncio.wait([client_task, exit_task], timeout=60, return_when=asyncio.FIRST_COMPLETED)
                if not done:
                    await ws.send_json({"type": "exit", "code": -1, "status": "timeout"})
                    proc.kill()
                elif client_task in done:
                    client_task.result()
            except asyncio.TimeoutError:
                await ws.send_json({"type": "error", "message": "Đã hết thời gian chạy tối đa 60 giây."})
                proc.kill()
            finally:
                client_task.cancel(); output_task.cancel(); exit_task.cancel()
            await ws.send_json({"type": "exit", "code": proc.returncode})
        except (WebSocketDisconnect, ConnectionError):
            pass
        except Exception as exc:
            try: await ws.send_json({"type": "error", "message": "Terminal error: " + str(exc)})
            except Exception: pass
        finally:
            if proc and proc.poll() is None:
                if docker_run: proc.kill()
                elif os.name == "nt": subprocess.run(["taskkill", "/PID", str(proc.pid), "/T", "/F"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                else: proc.kill()
            if docker_run:
                try: subprocess.run([docker, "rm", "-f", container], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=4)
                except Exception: pass
            if workdir: shutil.rmtree(workdir, ignore_errors=True)
            if run_lock_acquired: RUN_LOCK.release()
    return app


if __name__ == "__main__":
    main()

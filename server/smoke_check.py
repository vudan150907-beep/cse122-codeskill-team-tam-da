"""Local smoke checks for Judge API contracts; no external Judge0 or Docker needed."""
import json
import os
import base64
import socket
import struct
import subprocess
import sys
import threading
import urllib.error
import urllib.request

sys.path.insert(0, os.path.dirname(__file__))
import server

os.environ["MOCK_JUDGE"] = "true"
httpd = server.ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
threading.Thread(target=httpd.serve_forever, daemon=True).start()
base = "http://127.0.0.1:%d" % httpd.server_address[1]

def post(path, body):
    req = urllib.request.Request(base + path, data=json.dumps(body).encode("utf-8"), headers={"Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(req, timeout=5) as response:
        return json.loads(response.read().decode("utf-8"))

def send_ws(sock, payload):
    data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    mask = os.urandom(4)
    size = len(data)
    head = bytes([0x81, 0x80 | size]) if size < 126 else bytes([0x81, 0x80 | 126]) + struct.pack("!H", size)
    sock.sendall(head + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))

def read_exact(sock, size):
    buf = b""
    while len(buf) < size:
        part = sock.recv(size - len(buf))
        if not part: raise ConnectionError("WebSocket closed")
        buf += part
    return buf

def read_ws(sock):
    a, b = read_exact(sock, 2)
    size = b & 127
    if size == 126: size = struct.unpack("!H", read_exact(sock, 2))[0]
    elif size == 127: size = struct.unpack("!Q", read_exact(sock, 8))[0]
    return json.loads(read_exact(sock, size).decode("utf-8"))

try:
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl): return None
    try:
        urllib.request.build_opener(NoRedirect).open(base + "/", timeout=5)
        raise AssertionError("Root should redirect to practice.html")
    except urllib.error.HTTPError as error:
        assert error.code == 302 and error.headers.get("Location") == "/practice.html"
    if server.COMPILER:
        interactive = server.compile_and_run('#include <iostream>\n#include <string>\nint main(){std::string s; std::getline(std::cin,s); std::cout << s;}', "Xin chào C++\n")
        assert interactive["status"] == "success" and interactive["stdout"] == "Xin chào C++"
        compile_error = server.compile_and_run("int main( {", "")
        assert compile_error["status"] == "compile_error"
        timeout = server.compile_and_run("int main(){while(true){};}", "")
        assert timeout["status"] == "timeout"
        whitespace_code = '#include <iostream>\nint main(){std::cout << "x  \\n\\n";}'
        assert server.judge_code(whitespace_code, [{"input": "", "output": "x\n"}], "strict")["verdict"] == "wrong_answer"
        assert server.judge_code(whitespace_code, [{"input": "", "output": "x\n"}], "token_trim")["verdict"] == "accepted"
        sock = socket.create_connection(httpd.server_address, timeout=10)
        sock.settimeout(10)
        key = base64.b64encode(os.urandom(16)).decode("ascii")
        sock.sendall(("GET /api/terminal HTTP/1.1\r\nHost: 127.0.0.1\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: " + key + "\r\nSec-WebSocket-Version: 13\r\n\r\n").encode("ascii"))
        handshake = b""
        while b"\r\n\r\n" not in handshake: handshake += sock.recv(1024)
        assert b"101 Switching Protocols" in handshake
        send_ws(sock, {"type": "start", "language": "cpp", "code": '#include <iostream>\n#include <string>\nint main(){std::string s; std::getline(std::cin,s); std::cout << "Xin chào " << s;}'})
        terminal_text = ""
        terminal_exit = None
        while terminal_exit is None:
            event = read_ws(sock)
            if event.get("type") == "phase" and event.get("phase") == "running":
                send_ws(sock, {"type": "stdin", "data": "C++\n"})
            elif event.get("type") == "output": terminal_text += event.get("data", "")
            elif event.get("type") == "exit": terminal_exit = event.get("code")
            elif event.get("type") == "error": raise AssertionError(event.get("message"))
        assert terminal_exit == 0 and "Xin chào C++" in terminal_text
        sock.close()
    python_run = server.run_local_python("print(input())", "Xin chào Python\n")
    assert python_run["status"] == "success" and python_run["stdout"] == "Xin chào Python\n"
    run = post("/api/judge/run", {"code": "print(input())", "language": "python", "stdin": "Xin chào"})
    assert run["overallStatus"] == "Accepted"
    submit = post("/api/judge/submit", {"code": "int main(){return 0;}", "language": "cpp", "problemId": "bt01", "includeHidden": True, "matchMode": "token_trim", "tests": [{"id": "sample-1", "input": "2 3\n", "expectedOutput": "5 -1 6\n"}]})
    assert submit["totalCount"] == 3
    assert submit["overallStatus"] == "AC"
    hidden = [r for r in submit["results"] if r["isHidden"]]
    assert hidden and all(not ({"input", "expectedOutput", "actualOutput"} & set(r)) for r in hidden)
    if server.COMPILER:
        os.environ.pop("MOCK_JUDGE", None)
        solution = "#include <iostream>\nusing namespace std; int main(){long long a,b;if(!(cin>>a>>b))return 1;cout<<a+b<<' '<<a-b<<' '<<a*b<<'\\n';}"
        real_submit = post("/api/judge/submit", {"code": solution, "language": "cpp", "problemId": "bt01", "includeHidden": True, "matchMode": "token_trim", "tests": [{"input": "2 3\n", "expectedOutput": "5 -1 6\n"}, {"input": "-4 7\n", "expectedOutput": "3 -11 -28\n"}]})
        assert real_submit["overallStatus"] == "AC" and real_submit["passedCount"] == real_submit["totalCount"]
        partial = post("/api/judge/submit", {"code": "#include <iostream>\nint main(){std::cout<<7;}", "language": "cpp", "matchMode": "strict", "tests": [{"input": "", "expectedOutput": "7"}, {"input": "", "expectedOutput": "8"}]})
        assert partial["overallStatus"] == "WA" and partial["passedCount"] == 1 and partial["score"] == 50
        ce_submit = post("/api/judge/submit", {"code": "int main( {", "language": "cpp", "problemId": "bt01", "includeHidden": True, "tests": [{"input": "2 3", "expectedOutput": "5 -1 6"}]})
        assert ce_submit["overallStatus"] == "CE" and len(ce_submit["results"]) == 1
        os.environ["MOCK_JUDGE"] = "true"
    try:
        urllib.request.urlopen(base + "/server/judge_cases.json", timeout=5)
        raise AssertionError("Private tests should not be served as static files")
    except urllib.error.HTTPError as error:
        assert error.code == 404
    subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), "check_problem_data.py")], check=True)
    print("PASS: UTF-8/getline, terminal stdin, AC/partial-WA/CE/TLE, hidden redaction and data audit")
finally:
    httpd.shutdown()
    httpd.server_close()

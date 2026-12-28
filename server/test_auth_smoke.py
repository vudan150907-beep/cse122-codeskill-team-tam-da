# -*- coding: utf-8 -*-
"""Comprehensive smoke test for CodeSkill Auth, RBAC, Cookies, CSRF,
Per-User Submission/Arena/XP Isolation, and Legacy Data Preservation.

Run: python server/test_auth_smoke.py
"""
import http.cookiejar
import json
import os
import sqlite3
import subprocess
import sys
import time
import urllib.error
import urllib.request

SERVER_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(SERVER_DIR)
DB_PATH = os.path.join(SERVER_DIR, "codeskill.db")


class Client:
    def __init__(self, base_url):
        self.base = base_url
        self.jar = http.cookiejar.CookieJar()
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar))

    def csrf(self):
        for c in self.jar:
            if c.name == "codeskill_csrf":
                return c.value
        return ""

    def session_cookie(self):
        for c in self.jar:
            if c.name == "codeskill_session":
                return c
        return None

    def req(self, method, path, body=None, headers=None, attach_csrf=True):
        hdrs = dict(headers or {})
        data = None
        if isinstance(body, dict):
            data = json.dumps(body).encode("utf-8")
            hdrs.setdefault("Content-Type", "application/json")
        elif isinstance(body, (bytes, bytearray)):
            data = bytes(body)
        if attach_csrf and method.upper() != "GET" and self.csrf():
            hdrs.setdefault("X-CSRF-Token", self.csrf())
        r = urllib.request.Request(self.base + path, data=data, headers=hdrs, method=method)
        try:
            with self.opener.open(r, timeout=15) as resp:
                return resp.status, dict(resp.headers), resp.read()
        except urllib.error.HTTPError as e:
            return e.code, dict(e.headers), e.read()

    def jreq(self, method, path, body=None, headers=None, attach_csrf=True):
        st, hdrs, raw = self.req(method, path, body=body, headers=headers, attach_csrf=attach_csrf)
        return st, hdrs, json.loads(raw.decode("utf-8"))


def run_tests():
    port = 8796
    base = f"http://127.0.0.1:{port}"
    srv = subprocess.Popen(
        [sys.executable, os.path.join(SERVER_DIR, "server.py"), "--host", "127.0.0.1", "--port", str(port)],
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    try:
        guest = Client(base)
        for _ in range(40):
            try:
                st, _, _ = guest.jreq("GET", "/api/health")
                if st == 200:
                    break
            except Exception:
                time.sleep(0.15)
        else:
            raise RuntimeError("Server failed to start")

        # 0. Database & legacy migration verification
        assert os.path.isfile(DB_PATH), "codeskill.db was not created"
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        try:
            legacy_cnt = conn.execute("SELECT COUNT(*) FROM submission_history WHERE user_id IS NULL").fetchone()[0]
            assert legacy_cnt >= 1, "Legacy arena_history.json records must be preserved with user_id IS NULL"
            # Verify no plaintext passwords in users table
            for row in conn.execute("SELECT email, password_hash FROM users").fetchall():
                assert row["password_hash"].startswith("scrypt$"), f"Non-scrypt hash for {row['email']}"
                assert "123456" not in row["password_hash"] and "Admin@12345" not in row["password_hash"]
        finally:
            conn.close()

        # 1. Guest restrictions
        st, _, _ = guest.jreq("GET", "/api/auth/me")
        assert st == 401
        st, _, _ = guest.jreq("GET", "/api/progress/me")
        assert st == 401
        st, _, _ = guest.jreq("POST", "/api/arena/record", {"mode": "survival", "score": 999, "xpDelta": 999})
        assert st == 401
        st, _, _ = guest.jreq("POST", "/api/community/posts", {"userId": "usr-sv-dung", "title": "Spoof", "content": "No"})
        assert st == 401

        # 2. Registration validations & security
        cli_a = Client(base)
        # Attempt self-register admin -> 403
        st, _, _ = cli_a.jreq("POST", "/api/auth/register", {
            "fullName": "Hacker", "email": "hack@edu.vn", "studentId": "22599999",
            "password": "Password1", "confirmPassword": "Password1", "role": "admin"
        })
        assert st == 403
        # Weak password -> 400
        st, _, _ = cli_a.jreq("POST", "/api/auth/register", {
            "fullName": "Test A", "email": "sv_test_a@edu.vn", "studentId": "22590001",
            "password": "123", "confirmPassword": "123"
        })
        assert st == 400
        # Valid student A registration -> 201 + HttpOnly cookie
        st, hdrs, reg_a = cli_a.jreq("POST", "/api/auth/register", {
            "fullName": "Sinh Vien A", "email": "sv_test_a@edu.vn", "studentId": "22590001",
            "password": "PassA123", "confirmPassword": "PassA123"
        })
        assert st == 201 and reg_a["user"]["role"] == "student" and "password_hash" not in reg_a["user"]
        uid_a = reg_a["user"]["user_id"]
        ck_a = cli_a.session_cookie()
        assert ck_a is not None and ck_a.has_nonstandard_attr("HttpOnly")

        # Duplicate email / student_id rejected
        cli_dup = Client(base)
        st, _, _ = cli_dup.jreq("POST", "/api/auth/register", {
            "fullName": "Dup", "email": "sv_test_a@edu.vn", "studentId": "22590088",
            "password": "PassA123", "confirmPassword": "PassA123"
        })
        assert st == 409
        st, _, _ = cli_dup.jreq("POST", "/api/auth/register", {
            "fullName": "Dup2", "email": "sv_other@edu.vn", "studentId": "22590001",
            "password": "PassA123", "confirmPassword": "PassA123"
        })
        assert st == 409

        # Register Student B
        cli_b = Client(base)
        st, _, reg_b = cli_b.jreq("POST", "/api/auth/register", {
            "fullName": "Sinh Vien B", "email": "sv_test_b@edu.vn", "studentId": "22590002",
            "password": "PassB123", "confirmPassword": "PassB123"
        })
        assert st == 201
        uid_b = reg_b["user"]["user_id"]

        # 3. Logout revokes session & old token cannot access /api/auth/me
        old_token = cli_a.session_cookie().value
        st, _, me_a = cli_a.jreq("GET", "/api/auth/me")
        assert st == 200 and me_a["user"]["user_id"] == uid_a
        # CSRF check on logout without X-CSRF-Token -> 403
        st, _, _ = cli_a.jreq("POST", "/api/auth/logout", {}, attach_csrf=False)
        assert st == 403
        # Proper logout -> 200
        st, _, _ = cli_a.jreq("POST", "/api/auth/logout", {})
        assert st == 200
        st, _, _ = cli_a.jreq("GET", "/api/auth/me")
        assert st == 401
        # Replaying revoked cookie -> 401
        st, _, _ = guest.jreq("GET", "/api/auth/me", headers={"Cookie": f"codeskill_session={old_token}"})
        assert st == 401

        # 4. Login with student_id & email & wrong password
        st, _, _ = cli_a.jreq("POST", "/api/auth/login", {"identity": "22590001", "password": "wrong"})
        assert st == 401
        st, _, l_sid = cli_a.jreq("POST", "/api/auth/login", {"identity": "22590001", "password": "PassA123"})
        assert st == 200 and l_sid["user"]["user_id"] == uid_a
        st, _, me_after = cli_a.jreq("GET", "/api/auth/me")
        assert st == 200 and me_after["user"]["student_id"] == "22590001"

        # 5. Disabled account cannot login
        conn = sqlite3.connect(DB_PATH)
        conn.execute("UPDATE users SET is_active = 0 WHERE user_id = ?", (uid_b,))
        conn.commit()
        conn.close()
        cli_b_tmp = Client(base)
        st, _, _ = cli_b_tmp.jreq("POST", "/api/auth/login", {"identity": "sv_test_b@edu.vn", "password": "PassB123"})
        assert st == 403
        conn = sqlite3.connect(DB_PATH)
        conn.execute("UPDATE users SET is_active = 1 WHERE user_id = ?", (uid_b,))
        conn.commit()
        conn.close()

        # 6. RBAC checks (Student vs Lecturer vs Admin)
        st, _, _ = cli_a.jreq("GET", "/api/admin/users")
        assert st == 403
        st, _, _ = cli_a.jreq("GET", "/api/lecturer/overview")
        assert st == 403

        cli_lec = Client(base)
        st, _, l_lec = cli_lec.jreq("POST", "/api/auth/login", {"role": "lecturer", "identity": "binh.tran@codeskill.vn", "password": "123456"})
        assert st == 200 and l_lec["user"]["role"] == "lecturer"
        st, _, _ = cli_lec.jreq("GET", "/api/lecturer/overview")
        assert st == 200
        st, _, _ = cli_lec.jreq("GET", "/api/admin/users")
        assert st == 403

        cli_adm = Client(base)
        st, _, l_adm = cli_adm.jreq("POST", "/api/auth/login", {"role": "admin", "identity": "admin@codeskill.vn", "password": os.environ.get("CODESKILL_ADMIN_PASSWORD") or "Admin@12345"})
        assert st == 200 and l_adm["user"]["role"] == "admin"
        st, _, adm_list = cli_adm.jreq("GET", "/api/admin/users")
        assert st == 200 and len(adm_list["users"]) >= 4

        # 7. Per-user Assignment Submission, Arena, XP Isolation & Impersonation Prevention
        ac_code = '#include <iostream>\nusing namespace std;\nint main(){ long long a,b; if(cin>>a>>b) cout<<a+b; return 0; }'
        wa_code = '#include <iostream>\nusing namespace std;\nint main(){ cout << 999999; return 0; }'
        tests = [{"id": "1", "input": "2 3", "output": "5"}]

        # Account A submits AC (even if spoofing userId=uid_b, server MUST attach uid_a!)
        st, _, sub_a1 = cli_a.jreq("POST", "/api/judge/submit", {
            "userId": uid_b, "scope": "assignment", "problemId": "bt_smoke_1", "problemXp": 30,
            "code": ac_code, "language": "cpp", "tests": tests
        })
        assert st == 200 and sub_a1["overallStatus"] == "AC" and sub_a1["xpAwarded"] == 30 and sub_a1["savedToAccount"] is True
        # Duplicate AC on same assignment must NOT double-award XP
        st, _, sub_a2 = cli_a.jreq("POST", "/api/judge/submit", {
            "scope": "assignment", "problemId": "bt_smoke_1", "problemXp": 30,
            "code": ac_code, "language": "cpp", "tests": tests
        })
        assert st == 200 and sub_a2["xpAwarded"] == 0

        # Account B submits WA
        st, _, sub_b1 = cli_b.jreq("POST", "/api/judge/submit", {
            "scope": "assignment", "problemId": "bt_smoke_1", "problemXp": 30,
            "code": wa_code, "language": "cpp", "tests": tests
        })
        assert st == 200 and sub_b1["overallStatus"] == "WA" and sub_b1["xpAwarded"] == 0

        # Arena run idempotency & isolation
        st, _, ar_a1 = cli_a.jreq("POST", "/api/arena/record", {
            "clientRunId": "smoke-run-a-1", "mode": "survival", "score": 250, "xpDelta": 50, "arenaPointsDelta": 250, "won": True
        })
        assert st == 200 and ar_a1["xpAwarded"] == 50
        st, _, ar_a_dup = cli_a.jreq("POST", "/api/arena/record", {
            "clientRunId": "smoke-run-a-1", "mode": "survival", "score": 250, "xpDelta": 50, "arenaPointsDelta": 250, "won": True
        })
        assert st == 200 and ar_a_dup.get("duplicate") is True

        st, _, ar_b1 = cli_b.jreq("POST", "/api/arena/record", {
            "clientRunId": "smoke-run-b-1", "mode": "challenge", "score": 100, "xpDelta": 20, "arenaPointsDelta": 100, "won": False
        })
        assert st == 200 and ar_b1["xpAwarded"] == 20

        # Verify A sees ONLY A's records and XP (30 + 50 = 80), B sees ONLY B's (20), legacy NULL rows excluded!
        st, _, prog_a = cli_a.jreq("GET", f"/api/progress/me?userId={uid_b}")
        assert st == 200 and prog_a["user_id"] == uid_a and prog_a["progress"]["xp"] == 80
        assert all(s["problem_id"] == "bt_smoke_1" for s in prog_a["submissions"]) and len(prog_a["submissions"]) == 2
        st, _, prog_b = cli_b.jreq("GET", f"/api/progress/me?userId={uid_a}")
        assert st == 200 and prog_b["user_id"] == uid_b and prog_b["progress"]["xp"] == 20
        assert len(prog_b["submissions"]) == 1 and prog_b["submissions"][0]["status"] == "WA"

        # 8. Community & Profile author identity enforced by cookie session
        st, _, p_a = cli_a.jreq("POST", "/api/community/posts", {
            "userId": uid_b, "userRole": "admin", "title": "Bai A", "content": "Noi dung A", "category": "C++"
        })
        assert st == 200 and p_a["post"]["authorId"] == uid_a and p_a["post"]["authorRole"] == "student"
        pid = p_a["post"]["id"]
        # B cannot delete A's post -> 403
        st, _, _ = cli_b.jreq("POST", "/api/community/posts/delete", {"postId": pid})
        assert st == 403
        # A deletes own post cleanly
        st, _, _ = cli_a.jreq("POST", "/api/community/posts/delete", {"postId": pid})
        assert st == 200

        # 9. Clean synthetic test users (cascades sessions, arena_runs, xp_ledger, user_progress)
        conn = sqlite3.connect(DB_PATH)
        try:
            conn.execute("DELETE FROM submission_history WHERE user_id IN (?, ?)", (uid_a, uid_b))
            conn.execute("DELETE FROM community_profiles WHERE user_id IN (?, ?)", (uid_a, uid_b))
            conn.execute("DELETE FROM users WHERE user_id IN (?, ?)", (uid_a, uid_b))
            conn.commit()
        finally:
            conn.close()

        print("ALL_AUTH_RBAC_AND_USER_ISOLATION_TESTS_PASSED")
    finally:
        srv.terminate()
        try:
            srv.wait(timeout=5)
        except subprocess.TimeoutExpired:
            srv.kill()


if __name__ == "__main__":
    run_tests()

# -*- coding: utf-8 -*-
"""CodeSkill Authentication, Authorization, Scrypt Hashing, Cookie Sessions,
Rate Limiting, and Per-User Learning/Arena/XP Persistence in server/codeskill.db.
"""
import base64
import hashlib
import hmac
import http.cookies
import json
import os
import re
import secrets
import shutil
import sqlite3
import threading
import time
import urllib.parse
import uuid

SERVER_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(SERVER_DIR, "codeskill.db")
LEGACY_COMMUNITY_DB = os.path.join(SERVER_DIR, "community.db")
LEGACY_ARENA_HISTORY = os.path.join(SERVER_DIR, "arena_history.json")
BACKUP_DIR = os.path.join(SERVER_DIR, "backups")

DB_LOCK = threading.Lock()
RATE_LOCK = threading.Lock()

VALID_ROLES = ("student", "lecturer", "admin")
SESSION_COOKIE = "codeskill_session"
CSRF_COOKIE = "codeskill_csrf"
SESSION_TTL_SEC = 7 * 24 * 3600

# scrypt parameters (RFC 7914): memory-hard KDF with unique per-password 16B salt
SCRYPT_N = 16384
SCRYPT_R = 8
SCRYPT_P = 1
SCRYPT_DKLEN = 32

# Rate limiting: max 8 attempts per 60s window per IP+endpoint
RATE_WINDOW_SEC = 60
RATE_MAX_ATTEMPTS = 8
_RATE_BUCKETS = {}


def _now_ms():
    return int(time.time() * 1000)


def _conn():
    c = sqlite3.connect(DB_PATH, check_same_thread=False)
    c.row_factory = sqlite3.Row
    c.execute("PRAGMA foreign_keys = ON")
    return c


def hash_password(password):
    if not isinstance(password, str) or not password:
        raise ValueError("Mật khẩu không hợp lệ.")
    salt = secrets.token_bytes(16)
    dk = hashlib.scrypt(
        password.encode("utf-8"),
        salt=salt,
        n=SCRYPT_N,
        r=SCRYPT_R,
        p=SCRYPT_P,
        dklen=SCRYPT_DKLEN,
    )
    return "scrypt$%d$%d$%d$%s$%s" % (
        SCRYPT_N,
        SCRYPT_R,
        SCRYPT_P,
        base64.b64encode(salt).decode("ascii"),
        base64.b64encode(dk).decode("ascii"),
    )


def verify_password(password, stored_hash):
    if not isinstance(password, str) or not isinstance(stored_hash, str):
        return False
    parts = stored_hash.split("$")
    if len(parts) != 6 or parts[0] != "scrypt":
        return False
    try:
        n = int(parts[1])
        r = int(parts[2])
        p = int(parts[3])
        salt = base64.b64decode(parts[4].encode("ascii"))
        expected = base64.b64decode(parts[5].encode("ascii"))
        dk = hashlib.scrypt(
            password.encode("utf-8"),
            salt=salt,
            n=n,
            r=r,
            p=p,
            dklen=len(expected),
        )
        return hmac.compare_digest(dk, expected)
    except Exception:
        return False


def _hash_token(raw_token):
    return hashlib.sha256(str(raw_token or "").encode("utf-8")).hexdigest()


def check_rate_limit(key, record_failure=False, reset=False):
    now = time.monotonic()
    with RATE_LOCK:
        if reset:
            _RATE_BUCKETS.pop(key, None)
            return True, 0
        arr = [t for t in _RATE_BUCKETS.get(key, []) if now - t < RATE_WINDOW_SEC]
        if len(arr) >= RATE_MAX_ATTEMPTS:
            _RATE_BUCKETS[key] = arr
            retry = max(1, int(RATE_WINDOW_SEC - (now - arr[0])))
            return False, retry
        if record_failure:
            arr.append(now)
            _RATE_BUCKETS[key] = arr
        else:
            _RATE_BUCKETS[key] = arr
        return True, 0


def _backup_before_migration():
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts = time.strftime("%Y%m%d-%H%M%S")
    for src in (DB_PATH, LEGACY_COMMUNITY_DB, LEGACY_ARENA_HISTORY):
        if os.path.isfile(src):
            base = os.path.basename(src)
            existing = [f for f in os.listdir(BACKUP_DIR) if f.startswith(base + ".bak-")]
            if not existing or src == DB_PATH:
                # Avoid spamming identical backups on every restart, keep initial + latest
                dst = os.path.join(BACKUP_DIR, f"{base}.bak-{ts}")
                if not existing:
                    shutil.copy2(src, dst)


def _migrate_legacy_community_into(c):
    if not os.path.isfile(LEGACY_COMMUNITY_DB):
        return
    if c.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='community_posts'").fetchone():
        # Already has community tables; only import if empty
        if c.execute("SELECT COUNT(*) FROM community_groups").fetchone()[0] > 0:
            return
    src = sqlite3.connect(LEGACY_COMMUNITY_DB)
    src.row_factory = sqlite3.Row
    try:
        tables = [
            "community_profiles", "community_posts", "community_comments",
            "community_comment_likes", "community_likes", "community_bookmarks",
            "community_attachments", "community_tags", "community_post_tags",
            "community_groups", "community_group_members", "community_notifications",
            "community_reports"
        ]
        for t in tables:
            has_src = src.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?", (t,)).fetchone()
            has_dst = c.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?", (t,)).fetchone()
            if not has_src or not has_dst:
                continue
            dst_cols = [r[1] for r in c.execute(f"PRAGMA table_info({t})").fetchall()]
            src_cols = [r[1] for r in src.execute(f"PRAGMA table_info({t})").fetchall()]
            common = [col for col in dst_cols if col in src_cols]
            if not common:
                continue
            rows = src.execute(f"SELECT {','.join(common)} FROM {t}").fetchall()
            if rows:
                placeholders = ",".join("?" for _ in common)
                c.executemany(
                    f"INSERT OR IGNORE INTO {t} ({','.join(common)}) VALUES ({placeholders})",
                    [tuple(r[col] for col in common) for r in rows]
                )
    finally:
        src.close()


def _migrate_legacy_arena_history(c):
    if not os.path.isfile(LEGACY_ARENA_HISTORY):
        return
    already = c.execute("SELECT COUNT(*) FROM submission_history").fetchone()[0]
    if already > 0:
        return
    try:
        with open(LEGACY_ARENA_HISTORY, "r", encoding="utf-8") as fh:
            rows = json.load(fh)
        if not isinstance(rows, list):
            return
    except Exception:
        return
    for r in rows:
        if not isinstance(r, dict):
            continue
        sid = str(r.get("submission_id") or uuid.uuid4().hex)
        # Preserve legacy records safely with user_id = NULL so unverified legacy data is never mixed into new accounts
        c.execute(
            """INSERT OR IGNORE INTO submission_history
               (submission_id, user_id, legacy_identity, scope, problem_id, language, code, status, score, passed_count, total_count, max_time, max_memory, xp_awarded, created_at)
               VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)""",
            (
                sid,
                str(r.get("userId") or "")[:160],
                str(r.get("scope") or "assignment")[:40],
                str(r.get("problemId") or "")[:100],
                str(r.get("language") or "cpp")[:20],
                str(r.get("code") or ""),
                str(r.get("status") or "error")[:32],
                float(r.get("score") or 0.0),
                int(r.get("passedCount") or 0),
                int(r.get("totalCount") or 0),
                float(r.get("maxTime") or 0.0),
                int(r.get("maxMemory") or 0),
                float(r.get("createdAt") or time.time()),
            ),
        )


def _seed_initial_users(c):
    # Seed initial accounts once using scrypt password hashes (never plaintext).
    # Admin bootstrap password reads CODESKILL_ADMIN_PASSWORD env if set, else a local bootstrap password.
    admin_pw = os.environ.get("CODESKILL_ADMIN_PASSWORD") or "Admin@12345"
    seeds = [
        ("usr-sv-dung", "dung.pham@student.codeskill.vn", "22520002", "123456", "Phạm Thị Dung", "student"),
        ("usr-sv-demo", "22520001@student.edu.vn", "22520001", "123456", "Sinh viên Demo", "student"),
        ("usr-gv-binh", "binh.tran@codeskill.vn", None, "123456", "Trần Thanh Bình", "lecturer"),
        ("usr-admin-root", "admin@codeskill.vn", None, admin_pw, "Quản trị viên CodeSkill", "admin"),
    ]
    now = _now_ms()
    for uid, email, sid, raw_pw, full_name, role in seeds:
        exists = c.execute(
            "SELECT user_id FROM users WHERE user_id = ? OR LOWER(email) = LOWER(?)",
            (uid, email),
        ).fetchone()
        if exists:
            continue
        pw_hash = hash_password(raw_pw)
        c.execute(
            """INSERT INTO users
               (user_id, email, student_id, password_hash, full_name, role, created_at, updated_at, is_active)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)""",
            (uid, email.lower(), sid, pw_hash, full_name, role, now, now),
        )
        c.execute(
            """INSERT OR IGNORE INTO user_progress
               (user_id, xp, arena_points, solved_assignments, arena_runs, arena_wins, stats_json, badges_json, updated_at)
               VALUES (?, 0, 0, 0, 0, 0, '{}', '[]', ?)""",
            (uid, now),
        )


def init_db():
    _backup_before_migration()
    with DB_LOCK:
        c = _conn()
        try:
            c.executescript("""
                PRAGMA journal_mode=WAL;
                PRAGMA foreign_keys=ON;

                CREATE TABLE IF NOT EXISTS users (
                    user_id TEXT PRIMARY KEY,
                    email TEXT NOT NULL UNIQUE,
                    student_id TEXT UNIQUE,
                    password_hash TEXT NOT NULL,
                    full_name TEXT NOT NULL,
                    role TEXT NOT NULL CHECK (role IN ('student', 'lecturer', 'admin')),
                    created_at INTEGER NOT NULL,
                    updated_at INTEGER NOT NULL,
                    is_active INTEGER NOT NULL DEFAULT 1
                );
                CREATE INDEX IF NOT EXISTS idx_users_email ON users(LOWER(email));
                CREATE INDEX IF NOT EXISTS idx_users_student_id ON users(LOWER(student_id));

                CREATE TABLE IF NOT EXISTS sessions (
                    session_id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                    token_hash TEXT NOT NULL UNIQUE,
                    csrf_token TEXT NOT NULL,
                    created_at INTEGER NOT NULL,
                    expires_at INTEGER NOT NULL,
                    revoked_at INTEGER DEFAULT NULL
                );
                CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash);
                CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

                CREATE TABLE IF NOT EXISTS submission_history (
                    submission_id TEXT PRIMARY KEY,
                    user_id TEXT REFERENCES users(user_id) ON DELETE SET NULL,
                    legacy_identity TEXT DEFAULT '',
                    scope TEXT NOT NULL,
                    problem_id TEXT NOT NULL,
                    language TEXT NOT NULL,
                    code TEXT NOT NULL,
                    status TEXT NOT NULL,
                    score REAL NOT NULL,
                    passed_count INTEGER NOT NULL,
                    total_count INTEGER NOT NULL,
                    max_time REAL DEFAULT 0,
                    max_memory INTEGER DEFAULT 0,
                    xp_awarded INTEGER NOT NULL DEFAULT 0,
                    created_at REAL NOT NULL
                );
                CREATE INDEX IF NOT EXISTS idx_sub_user_created ON submission_history(user_id, created_at DESC);
                CREATE INDEX IF NOT EXISTS idx_sub_user_problem ON submission_history(user_id, scope, problem_id);

                CREATE TABLE IF NOT EXISTS user_progress (
                    user_id TEXT PRIMARY KEY REFERENCES users(user_id) ON DELETE CASCADE,
                    xp INTEGER NOT NULL DEFAULT 0,
                    arena_points INTEGER NOT NULL DEFAULT 0,
                    solved_assignments INTEGER NOT NULL DEFAULT 0,
                    arena_runs INTEGER NOT NULL DEFAULT 0,
                    arena_wins INTEGER NOT NULL DEFAULT 0,
                    stats_json TEXT NOT NULL DEFAULT '{}',
                    badges_json TEXT NOT NULL DEFAULT '[]',
                    updated_at INTEGER NOT NULL
                );

                CREATE TABLE IF NOT EXISTS arena_runs (
                    run_id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                    client_run_id TEXT DEFAULT NULL,
                    mode TEXT NOT NULL,
                    score INTEGER NOT NULL DEFAULT 0,
                    xp_awarded INTEGER NOT NULL DEFAULT 0,
                    arena_points_awarded INTEGER NOT NULL DEFAULT 0,
                    detail_json TEXT NOT NULL DEFAULT '{}',
                    created_at INTEGER NOT NULL,
                    UNIQUE(user_id, client_run_id)
                );
                CREATE INDEX IF NOT EXISTS idx_arena_runs_user ON arena_runs(user_id, created_at DESC);

                CREATE TABLE IF NOT EXISTS xp_ledger (
                    id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                    source_type TEXT NOT NULL,
                    source_key TEXT NOT NULL,
                    xp_delta INTEGER NOT NULL,
                    created_at INTEGER NOT NULL,
                    UNIQUE(user_id, source_type, source_key)
                );
                CREATE INDEX IF NOT EXISTS idx_xp_user ON xp_ledger(user_id);

                CREATE TABLE IF NOT EXISTS community_profiles (
                    user_id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    role TEXT NOT NULL,
                    bio TEXT DEFAULT '',
                    interests_json TEXT DEFAULT '[]',
                    joined_at INTEGER NOT NULL,
                    avatar_url TEXT DEFAULT '',
                    cover_url TEXT DEFAULT '',
                    student_id TEXT DEFAULT '',
                    class_name TEXT DEFAULT '',
                    school_name TEXT DEFAULT '',
                    email TEXT DEFAULT '',
                    github_url TEXT DEFAULT '',
                    privacy_json TEXT DEFAULT '{}'
                );
                CREATE TABLE IF NOT EXISTS community_posts (
                    id TEXT PRIMARY KEY,
                    author_id TEXT NOT NULL,
                    author_name TEXT NOT NULL,
                    author_role TEXT NOT NULL,
                    title TEXT NOT NULL,
                    content TEXT NOT NULL,
                    post_type TEXT NOT NULL,
                    category TEXT NOT NULL,
                    code_snippet TEXT DEFAULT '',
                    code_lang TEXT DEFAULT 'cpp',
                    group_id TEXT DEFAULT '',
                    is_hidden INTEGER DEFAULT 0,
                    shares_count INTEGER DEFAULT 0,
                    created_at INTEGER NOT NULL,
                    updated_at INTEGER NOT NULL
                );
                CREATE TABLE IF NOT EXISTS community_comments (
                    id TEXT PRIMARY KEY,
                    post_id TEXT NOT NULL,
                    parent_id TEXT DEFAULT '',
                    author_id TEXT NOT NULL,
                    author_name TEXT NOT NULL,
                    author_role TEXT NOT NULL,
                    content TEXT NOT NULL,
                    created_at INTEGER NOT NULL,
                    updated_at INTEGER NOT NULL
                );
                CREATE TABLE IF NOT EXISTS community_comment_likes (
                    comment_id TEXT NOT NULL,
                    user_id TEXT NOT NULL,
                    created_at INTEGER NOT NULL,
                    PRIMARY KEY (comment_id, user_id)
                );
                CREATE TABLE IF NOT EXISTS community_likes (
                    post_id TEXT NOT NULL,
                    user_id TEXT NOT NULL,
                    created_at INTEGER NOT NULL,
                    PRIMARY KEY (post_id, user_id)
                );
                CREATE TABLE IF NOT EXISTS community_bookmarks (
                    post_id TEXT NOT NULL,
                    user_id TEXT NOT NULL,
                    created_at INTEGER NOT NULL,
                    PRIMARY KEY (post_id, user_id)
                );
                CREATE TABLE IF NOT EXISTS community_attachments (
                    id TEXT PRIMARY KEY,
                    post_id TEXT DEFAULT '',
                    uploader_id TEXT NOT NULL,
                    filename TEXT NOT NULL,
                    stored_name TEXT NOT NULL,
                    kind TEXT NOT NULL,
                    mime_type TEXT NOT NULL,
                    size_bytes INTEGER NOT NULL,
                    created_at INTEGER NOT NULL
                );
                CREATE TABLE IF NOT EXISTS community_tags (
                    name TEXT PRIMARY KEY
                );
                CREATE TABLE IF NOT EXISTS community_post_tags (
                    post_id TEXT NOT NULL,
                    tag_name TEXT NOT NULL,
                    PRIMARY KEY (post_id, tag_name)
                );
                CREATE TABLE IF NOT EXISTS community_groups (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    description TEXT NOT NULL,
                    topic TEXT NOT NULL,
                    creator_id TEXT NOT NULL,
                    created_at INTEGER NOT NULL
                );
                CREATE TABLE IF NOT EXISTS community_group_members (
                    group_id TEXT NOT NULL,
                    user_id TEXT NOT NULL,
                    user_name TEXT NOT NULL,
                    role TEXT DEFAULT 'member',
                    joined_at INTEGER NOT NULL,
                    PRIMARY KEY (group_id, user_id)
                );
                CREATE TABLE IF NOT EXISTS community_notifications (
                    id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL,
                    actor_id TEXT NOT NULL,
                    actor_name TEXT NOT NULL,
                    kind TEXT NOT NULL,
                    post_id TEXT DEFAULT '',
                    comment_id TEXT DEFAULT '',
                    message TEXT NOT NULL,
                    is_read INTEGER DEFAULT 0,
                    created_at INTEGER NOT NULL
                );
                CREATE TABLE IF NOT EXISTS community_reports (
                    id TEXT PRIMARY KEY,
                    target_type TEXT NOT NULL,
                    target_id TEXT NOT NULL,
                    reporter_id TEXT NOT NULL,
                    reporter_name TEXT NOT NULL,
                    reason TEXT NOT NULL,
                    detail TEXT DEFAULT '',
                    status TEXT DEFAULT 'open',
                    resolved_by TEXT DEFAULT '',
                    created_at INTEGER NOT NULL
                );
            """)
            _migrate_legacy_community_into(c)
            _migrate_legacy_arena_history(c)
            _seed_initial_users(c)
            c.commit()
        finally:
            c.close()


init_db()


def safe_user_dict(row, avatar_url=""):
    return {
        "user_id": row["user_id"],
        "email": row["email"],
        "student_id": row["student_id"] or "",
        "full_name": row["full_name"],
        "role": row["role"],
        "created_at": row["created_at"],
        "is_active": bool(row["is_active"]),
        "avatar_url": avatar_url or "",
    }


def _parse_cookies(headers):
    raw = headers.get("Cookie") or ""
    if not raw:
        return {}
    c = http.cookies.SimpleCookie()
    try:
        c.load(raw)
        return {k: v.value for k, v in c.items()}
    except Exception:
        return {}


def _issue_session(c, user_id):
    raw_token = secrets.token_urlsafe(32)
    csrf_token = secrets.token_urlsafe(24)
    now = _now_ms()
    expires_at = now + SESSION_TTL_SEC * 1000
    sid = "sess-" + uuid.uuid4().hex
    c.execute(
        """INSERT INTO sessions (session_id, user_id, token_hash, csrf_token, created_at, expires_at, revoked_at)
           VALUES (?, ?, ?, ?, ?, ?, NULL)""",
        (sid, user_id, _hash_token(raw_token), csrf_token, now, expires_at),
    )
    return raw_token, csrf_token, expires_at


def _sync_user_profile(c, user_row):
    uid = user_row["user_id"]
    # Also ensure community_profiles row exists keyed by canonical user_id (or migrate old email key if matching)
    prof = c.execute("SELECT user_id, avatar_url, name FROM community_profiles WHERE user_id = ?", (uid,)).fetchone()
    if prof:
        return prof["avatar_url"] or ""
    email = (user_row["email"] or "").lower()
    old_prof = c.execute("SELECT * FROM community_profiles WHERE LOWER(user_id) = ?", (email,)).fetchone() if email else None
    if old_prof:
        c.execute(
            """INSERT OR IGNORE INTO community_profiles
               (user_id, name, role, bio, interests_json, joined_at, avatar_url, cover_url, student_id, class_name, school_name, email, github_url, privacy_json)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                uid,
                old_prof["name"] or user_row["full_name"],
                user_row["role"],
                old_prof["bio"] or "",
                old_prof["interests_json"] or "[]",
                old_prof["joined_at"] or user_row["created_at"],
                old_prof["avatar_url"] or "",
                old_prof["cover_url"] or "",
                old_prof["student_id"] or (user_row["student_id"] or ""),
                old_prof["class_name"] or "",
                old_prof["school_name"] or "",
                old_prof["email"] or email,
                old_prof["github_url"] or "",
                old_prof["privacy_json"] or "{}",
            ),
        )
        return old_prof["avatar_url"] or ""
    c.execute(
        """INSERT OR IGNORE INTO community_profiles
           (user_id, name, role, bio, interests_json, joined_at, avatar_url, cover_url, student_id, class_name, school_name, email, github_url, privacy_json)
           VALUES (?, ?, ?, '', '[]', ?, '', '', ?, '', '', ?, '', '{"profilePublic":true,"showEmail":false,"showStudentId":true,"showClassSchool":true,"showGithub":true}')""",
        (uid, user_row["full_name"], user_row["role"], user_row["created_at"], user_row["student_id"] or "", email),
    )
    return ""


def get_session_user(headers):
    cookies = _parse_cookies(headers)
    raw_token = cookies.get(SESSION_COOKIE, "")
    if not raw_token:
        return None
    th = _hash_token(raw_token)
    now = _now_ms()
    with DB_LOCK:
        c = _conn()
        try:
            row = c.execute(
                """SELECT s.session_id, s.csrf_token, s.expires_at, s.revoked_at,
                          u.user_id, u.email, u.student_id, u.full_name, u.role, u.created_at, u.is_active
                   FROM sessions s
                   JOIN users u ON u.user_id = s.user_id
                   WHERE s.token_hash = ?""",
                (th,),
            ).fetchone()
            if not row:
                return None
            if row["revoked_at"] is not None or row["expires_at"] <= now or not row["is_active"]:
                return None
            avatar_url = _sync_user_profile(c, row)
            c.commit()
            u = safe_user_dict(row, avatar_url)
            u["session_id"] = row["session_id"]
            u["csrf_token"] = row["csrf_token"]
            return u
        finally:
            c.close()


def verify_csrf(headers, session_user):
    if not session_user:
        return True
    cookies = _parse_cookies(headers)
    hdr = headers.get("X-CSRF-Token") or ""
    ck = cookies.get(CSRF_COOKIE) or ""
    expected = session_user.get("csrf_token") or ""
    return bool(expected and hdr and ck and hmac.compare_digest(hdr, expected) and hmac.compare_digest(ck, expected))


def _is_valid_email(email):
    return bool(re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$", email))


def _is_valid_student_id(sid):
    return bool(re.match(r"^[A-Za-z0-9._-]{4,30}$", sid))


def _validate_password_strength(pw):
    if not isinstance(pw, str) or len(pw) < 6 or len(pw) > 128:
        return "Mật khẩu phải từ 6 đến 128 ký tự."
    if pw.strip() != pw:
        return "Mật khẩu không được chứa khoảng trắng ở đầu hoặc cuối."
    return ""


def register_user(body, client_ip):
    allowed, retry = check_rate_limit("reg:" + str(client_ip), record_failure=True)
    if not allowed:
        return 429, {"ok": False, "message": f"Quá nhiều yêu cầu đăng ký. Thử lại sau {retry} giây."}, None

    full_name = str(body.get("fullName") or body.get("full_name") or "").strip()
    email = str(body.get("email") or "").strip().lower()
    student_id = str(body.get("studentId") or body.get("student_id") or "").strip()
    password = body.get("password") or ""
    confirm = body.get("confirmPassword") or body.get("confirm_password") or ""
    requested_role = str(body.get("role") or "student").strip().lower()

    if requested_role != "student":
        return 403, {"ok": False, "message": "Không được phép tự đăng ký vai trò quản trị hoặc giảng viên."}, None
    if len(full_name) < 2 or len(full_name) > 100:
        return 400, {"ok": False, "message": "Họ và tên phải từ 2 đến 100 ký tự."}, None
    if not _is_valid_email(email) or len(email) > 120:
        return 400, {"ok": False, "message": "Email không hợp lệ."}, None
    if student_id and not _is_valid_student_id(student_id):
        return 400, {"ok": False, "message": "Mã sinh viên chỉ gồm chữ, số, dấu chấm hoặc gạch ngang (4-30 ký tự)."}, None
    if not student_id:
        return 400, {"ok": False, "message": "Vui lòng nhập mã sinh viên."}, None
    pw_err = _validate_password_strength(password)
    if pw_err:
        return 400, {"ok": False, "message": pw_err}, None
    if password != confirm:
        return 400, {"ok": False, "message": "Mật khẩu xác nhận không khớp."}, None

    pw_hash = hash_password(password)
    uid = "usr-" + uuid.uuid4().hex[:16]
    now = _now_ms()

    with DB_LOCK:
        c = _conn()
        try:
            if c.execute("SELECT 1 FROM users WHERE LOWER(email) = ?", (email,)).fetchone():
                return 409, {"ok": False, "message": "Email này đã được đăng ký."}, None
            if c.execute("SELECT 1 FROM users WHERE LOWER(student_id) = LOWER(?)", (student_id,)).fetchone():
                return 409, {"ok": False, "message": "Mã sinh viên này đã được đăng ký."}, None

            c.execute(
                """INSERT INTO users
                   (user_id, email, student_id, password_hash, full_name, role, created_at, updated_at, is_active)
                   VALUES (?, ?, ?, ?, ?, 'student', ?, ?, 1)""",
                (uid, email, student_id, pw_hash, full_name, now, now),
            )
            c.execute(
                """INSERT INTO user_progress
                   (user_id, xp, arena_points, solved_assignments, arena_runs, arena_wins, stats_json, badges_json, updated_at)
                   VALUES (?, 0, 0, 0, 0, 0, '{}', '[]', ?)""",
                (uid, now),
            )
            row = c.execute("SELECT * FROM users WHERE user_id = ?", (uid,)).fetchone()
            _sync_user_profile(c, row)
            raw_token, csrf_token, expires_at = _issue_session(c, uid)
            c.commit()
            return 201, {"ok": True, "user": safe_user_dict(row, "")}, {
                "token": raw_token, "csrf": csrf_token, "maxAge": SESSION_TTL_SEC
            }
        finally:
            c.close()


def login_user(body, client_ip):
    identity = str(body.get("identity") or "").strip()
    password = body.get("password") or ""
    requested_role = str(body.get("role") or "").strip().lower()
    if requested_role == "teacher":
        requested_role = "lecturer"

    rate_key = f"login:{client_ip}:{identity.lower()[:40]}"
    allowed, retry = check_rate_limit(rate_key, record_failure=False)
    if not allowed:
        return 429, {"ok": False, "message": f"Đăng nhập sai quá nhiều lần. Vui lòng thử lại sau {retry} giây."}, None

    if not identity or not isinstance(password, str) or not password:
        return 400, {"ok": False, "message": "Vui lòng nhập đầy đủ tài khoản và mật khẩu."}, None

    with DB_LOCK:
        c = _conn()
        try:
            row = c.execute(
                "SELECT * FROM users WHERE LOWER(email) = LOWER(?) OR LOWER(student_id) = LOWER(?)",
                (identity, identity),
            ).fetchone()
            if not row or not verify_password(password, row["password_hash"]):
                check_rate_limit(rate_key, record_failure=True)
                return 401, {"ok": False, "message": "Email/mã sinh viên hoặc mật khẩu không đúng."}, None
            if not row["is_active"]:
                return 403, {"ok": False, "message": "Tài khoản này đang bị tạm khóa."}, None
            if requested_role and requested_role in VALID_ROLES and row["role"] != requested_role:
                return 403, {"ok": False, "message": "Tài khoản không thuộc vai trò đã chọn."}, None

            check_rate_limit(rate_key, reset=True)
            avatar_url = _sync_user_profile(c, row)
            raw_token, csrf_token, expires_at = _issue_session(c, row["user_id"])
            c.commit()
            return 200, {"ok": True, "user": safe_user_dict(row, avatar_url)}, {
                "token": raw_token, "csrf": csrf_token, "maxAge": SESSION_TTL_SEC
            }
        finally:
            c.close()


def logout_session(headers):
    cookies = _parse_cookies(headers)
    raw_token = cookies.get(SESSION_COOKIE, "")
    if raw_token:
        th = _hash_token(raw_token)
        with DB_LOCK:
            c = _conn()
            try:
                c.execute("UPDATE sessions SET revoked_at = ? WHERE token_hash = ? AND revoked_at IS NULL", (_now_ms(), th))
                c.commit()
            finally:
                c.close()
    return 200, {"ok": True}


def record_submission_and_xp(user_id, submission_id, scope, problem_id, language, code, overall_status, score, passed_count, total_count, max_time, max_memory, created_at, problem_xp=20):
    if not user_id:
        return {"xpAwarded": 0}
    xp_awarded = 0
    now = _now_ms()
    with DB_LOCK:
        c = _conn()
        try:
            c.execute("BEGIN IMMEDIATE")
            if scope == "assignment" and overall_status == "AC" and problem_id:
                existing_xp = c.execute(
                    "SELECT 1 FROM xp_ledger WHERE user_id = ? AND source_type = 'assignment' AND source_key = ?",
                    (user_id, str(problem_id)),
                ).fetchone()
                if not existing_xp:
                    xp_awarded = max(0, min(500, int(problem_xp or 20)))
                    c.execute(
                        "INSERT INTO xp_ledger (id, user_id, source_type, source_key, xp_delta, created_at) VALUES (?, ?, 'assignment', ?, ?, ?)",
                        ("xp-" + uuid.uuid4().hex[:14], user_id, str(problem_id), xp_awarded, now),
                    )
                    c.execute(
                        """INSERT INTO user_progress (user_id, xp, arena_points, solved_assignments, arena_runs, arena_wins, stats_json, badges_json, updated_at)
                           VALUES (?, ?, 0, 1, 0, 0, '{}', '[]', ?)
                           ON CONFLICT(user_id) DO UPDATE SET
                             xp = xp + excluded.xp,
                             solved_assignments = solved_assignments + 1,
                             updated_at = excluded.updated_at""",
                        (user_id, xp_awarded, now),
                    )

            c.execute(
                """INSERT INTO submission_history
                   (submission_id, user_id, legacy_identity, scope, problem_id, language, code, status, score, passed_count, total_count, max_time, max_memory, xp_awarded, created_at)
                   VALUES (?, ?, '', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (
                    submission_id,
                    user_id,
                    str(scope or "assignment")[:40],
                    str(problem_id or "")[:100],
                    str(language or "cpp")[:20],
                    str(code or ""),
                    str(overall_status or "error")[:32],
                    float(score or 0.0),
                    int(passed_count or 0),
                    int(total_count or 0),
                    float(max_time or 0.0),
                    int(max_memory or 0),
                    xp_awarded,
                    float(created_at or time.time()),
                ),
            )
            c.commit()
            return {"xpAwarded": xp_awarded}
        except Exception:
            c.rollback()
            raise
        finally:
            c.close()


def record_arena_run(user_id, body):
    if not user_id:
        return 401, {"ok": False, "message": "Vui lòng đăng nhập để lưu kết quả Đấu trường."}
    mode = str(body.get("mode") or "survival").strip()[:40]
    client_run_id = str(body.get("clientRunId") or "").strip()[:80] or None
    score = max(0, min(100000, int(body.get("score") or 0)))
    xp_delta = max(0, min(2000, int(body.get("xpDelta") or 0)))
    ap_delta = max(0, min(1000, int(body.get("arenaPointsDelta") or 0)))
    won = bool(body.get("won"))
    detail = body.get("detail") if isinstance(body.get("detail"), dict) else {}
    now = _now_ms()

    with DB_LOCK:
        c = _conn()
        try:
            c.execute("BEGIN IMMEDIATE")
            if client_run_id:
                dup = c.execute(
                    "SELECT run_id, xp_awarded, arena_points_awarded FROM arena_runs WHERE user_id = ? AND client_run_id = ?",
                    (user_id, client_run_id),
                ).fetchone()
                if dup:
                    prog = c.execute("SELECT xp, arena_points, arena_runs, arena_wins FROM user_progress WHERE user_id = ?", (user_id,)).fetchone()
                    c.commit()
                    return 200, {
                        "ok": True,
                        "duplicate": True,
                        "xpAwarded": dup["xp_awarded"],
                        "arenaPointsAwarded": dup["arena_points_awarded"],
                        "progress": dict(prog) if prog else {},
                    }

            rid = "ar-" + uuid.uuid4().hex[:14]
            c.execute(
                """INSERT INTO arena_runs (run_id, user_id, client_run_id, mode, score, xp_awarded, arena_points_awarded, detail_json, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (rid, user_id, client_run_id, mode, score, xp_delta, ap_delta, json.dumps(detail, ensure_ascii=False), now),
            )
            if xp_delta > 0 and client_run_id:
                c.execute(
                    "INSERT OR IGNORE INTO xp_ledger (id, user_id, source_type, source_key, xp_delta, created_at) VALUES (?, ?, 'arena', ?, ?, ?)",
                    ("xp-" + uuid.uuid4().hex[:14], user_id, client_run_id, xp_delta, now),
                )
            c.execute(
                """INSERT INTO user_progress (user_id, xp, arena_points, solved_assignments, arena_runs, arena_wins, stats_json, badges_json, updated_at)
                   VALUES (?, ?, ?, 0, 1, ?, '{}', '[]', ?)
                   ON CONFLICT(user_id) DO UPDATE SET
                     xp = xp + excluded.xp,
                     arena_points = arena_points + excluded.arena_points,
                     arena_runs = arena_runs + 1,
                     arena_wins = arena_wins + excluded.arena_wins,
                     updated_at = excluded.updated_at""",
                (user_id, xp_delta, ap_delta, 1 if won else 0, now),
            )
            prog = c.execute("SELECT xp, arena_points, solved_assignments, arena_runs, arena_wins FROM user_progress WHERE user_id = ?", (user_id,)).fetchone()
            c.commit()
            return 200, {
                "ok": True,
                "runId": rid,
                "xpAwarded": xp_delta,
                "arenaPointsAwarded": ap_delta,
                "progress": dict(prog) if prog else {},
            }
        except Exception:
            c.rollback()
            raise
        finally:
            c.close()


def get_user_progress(user_id):
    if not user_id:
        return 401, {"ok": False, "message": "Chưa đăng nhập."}
    with DB_LOCK:
        c = _conn()
        try:
            prog = c.execute("SELECT * FROM user_progress WHERE user_id = ?", (user_id,)).fetchone()
            subs = c.execute(
                """SELECT submission_id, scope, problem_id, language, status, score, passed_count, total_count, max_time, xp_awarded, created_at
                   FROM submission_history
                   WHERE user_id = ?
                   ORDER BY created_at DESC LIMIT 100""",
                (user_id,),
            ).fetchall()
            runs = c.execute(
                "SELECT run_id, mode, score, xp_awarded, arena_points_awarded, created_at FROM arena_runs WHERE user_id = ? ORDER BY created_at DESC LIMIT 30",
                (user_id,),
            ).fetchall()
            solved_ids = [
                r[0]
                for r in c.execute(
                    "SELECT DISTINCT problem_id FROM submission_history WHERE user_id = ? AND scope = 'assignment' AND status = 'AC'",
                    (user_id,),
                ).fetchall()
            ]
            return 200, {
                "ok": True,
                "user_id": user_id,
                "progress": {
                    "xp": prog["xp"] if prog else 0,
                    "arenaPoints": prog["arena_points"] if prog else 0,
                    "solvedAssignments": len(solved_ids),
                    "solvedIds": solved_ids,
                    "arenaRuns": prog["arena_runs"] if prog else 0,
                    "arenaWins": prog["arena_wins"] if prog else 0,
                },
                "submissions": [dict(r) for r in subs],
                "arenaHistory": [dict(r) for r in runs],
            }
        finally:
            c.close()


def admin_list_users(session_user):
    if not session_user:
        return 401, {"ok": False, "message": "Chưa đăng nhập."}
    if session_user.get("role") != "admin":
        return 403, {"ok": False, "message": "Chỉ quản trị viên mới có quyền truy cập."}
    with DB_LOCK:
        c = _conn()
        try:
            rows = c.execute("SELECT user_id, email, student_id, full_name, role, created_at, is_active FROM users ORDER BY created_at DESC").fetchall()
            return 200, {"ok": True, "users": [dict(r) for r in rows]}
        finally:
            c.close()


def lecturer_overview(session_user):
    if not session_user:
        return 401, {"ok": False, "message": "Chưa đăng nhập."}
    if session_user.get("role") not in ("lecturer", "admin"):
        return 403, {"ok": False, "message": "Chỉ giảng viên hoặc quản trị viên mới được phép."}
    with DB_LOCK:
        c = _conn()
        try:
            students = c.execute("SELECT COUNT(*) FROM users WHERE role = 'student'").fetchone()[0]
            subs = c.execute("SELECT COUNT(*) FROM submission_history").fetchone()[0]
            return 200, {"ok": True, "studentsCount": students, "submissionsCount": subs}
        finally:
            c.close()

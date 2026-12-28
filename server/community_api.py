# -*- coding: utf-8 -*-
"""CodeSkill Community Backend — SQLite persistence, safe file upload/streaming,
interactions, groups, notifications, profiles, and moderation.
"""
import json
import os
import re
import time
import uuid

import auth_db

SERVER_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = auth_db.DB_PATH
UPLOAD_DIR = os.path.join(SERVER_DIR, "uploads")

DB_LOCK = auth_db.DB_LOCK
_conn = auth_db._conn

MAX_IMAGE_BYTES = 10 * 1024 * 1024
MAX_VIDEO_BYTES = 30 * 1024 * 1024
MAX_FILE_BYTES = 15 * 1024 * 1024

IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".gif", ".webp"}
VIDEO_EXTS = {".mp4", ".webm", ".ogg", ".mov"}
DOC_EXTS = {
    ".pdf", ".doc", ".docx", ".ppt", ".pptx", ".xls", ".xlsx",
    ".txt", ".zip", ".md", ".cpp", ".c", ".h", ".hpp", ".py",
    ".js", ".html", ".css", ".java"
}
ALLOWED_EXTS = IMAGE_EXTS | VIDEO_EXTS | DOC_EXTS

UPLOAD_MIME = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".ogg": "video/ogg",
    ".mov": "video/quicktime",
    ".pdf": "application/pdf",
    ".txt": "text/plain; charset=utf-8",
    ".md": "text/plain; charset=utf-8",
    ".cpp": "text/plain; charset=utf-8",
    ".c": "text/plain; charset=utf-8",
    ".h": "text/plain; charset=utf-8",
    ".hpp": "text/plain; charset=utf-8",
    ".py": "text/plain; charset=utf-8",
    ".js": "text/plain; charset=utf-8",
    ".html": "text/plain; charset=utf-8",
    ".css": "text/plain; charset=utf-8",
    ".java": "text/plain; charset=utf-8",
    ".zip": "application/zip",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ".ppt": "application/vnd.ms-powerpoint",
    ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ".xls": "application/vnd.ms-excel",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
}

DEFAULT_GROUPS = [
    ("grp-cpp", "C++ Cơ bản", "Trao đổi cú pháp C++, con trỏ, mảng, vector và bài tập CSE122.", "C++"),
    ("grp-python", "Python & AI", "Chia sẻ script Python, xử lý dữ liệu và nhập môn AI.", "Python"),
    ("grp-web", "Web Development", "HTML, CSS, JavaScript, Responsive UI và các dự án Web.", "Web"),
    ("grp-dsa", "Cấu trúc dữ liệu & Giải thuật", "Thảo luận sắp xếp, tìm kiếm, đệ quy, đồ thị và tối ưu code.", "DSA"),
    ("grp-baitap", "Chia sẻ bài tập CSE122", "Hỏi đáp bài tập từ Chương 1 đến Chương 6 và cách test code.", "Bài tập"),
    ("grp-hoctap", "Học tập & Trao đổi", "Kinh nghiệm học CNTT, tài liệu ôn thi và chia sẻ dự án cá nhân.", "Tổng hợp"),
]


DEFAULT_PRIVACY = {
    "profilePublic": True,
    "showEmail": False,
    "showStudentId": True,
    "showClassSchool": True,
    "showGithub": True,
}

AVATAR_EXTS = {".png", ".jpg", ".jpeg", ".webp"}
MAX_AVATAR_BYTES = 5 * 1024 * 1024
MAX_COVER_BYTES = 8 * 1024 * 1024


def init_db():
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    auth_db.init_db()
    with DB_LOCK:
        c = _conn()
        try:
            now_ms = int(time.time() * 1000)
            for gid, name, desc, topic in DEFAULT_GROUPS:
                c.execute(
                    "INSERT OR IGNORE INTO community_groups (id, name, description, topic, creator_id, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                    (gid, name, desc, topic, "system", now_ms)
                )
            c.commit()
        finally:
            c.close()


init_db()


def _now():
    return int(time.time() * 1000)


def _norm_user(user_id):
    return str(user_id or "").strip().lower()


def _is_mod(role):
    return str(role or "").strip().lower() in ("admin", "lecturer", "teacher")


def _can_write(user_id, role):
    uid = _norm_user(user_id)
    r = str(role or "").strip().lower()
    return bool(uid) and r in ("student", "lecturer", "teacher", "admin")


def _resolve_target_id(c, target):
    t = _norm_user(target)
    if not t:
        return ""
    u = c.execute(
        "SELECT user_id FROM users WHERE LOWER(user_id) = ? OR LOWER(email) = ? OR LOWER(student_id) = ?",
        (t, t, t),
    ).fetchone()
    if u:
        return u["user_id"]
    return t


def _parse_privacy(raw_json):
    out = dict(DEFAULT_PRIVACY)
    try:
        parsed = json.loads(raw_json or "{}")
        if isinstance(parsed, dict):
            for k in DEFAULT_PRIVACY:
                if k in parsed:
                    out[k] = bool(parsed[k])
    except Exception:
        pass
    return out


def _default_student_id(uid):
    local = uid.split("@", 1)[0] if "@" in uid else uid
    if re.match(r"^\d{6,15}$", local):
        return local.upper()
    return ""


def _ensure_profile(c, user_id, name, role):
    uid = _norm_user(user_id)
    if not uid:
        return
    row = c.execute("SELECT user_id, name FROM community_profiles WHERE user_id = ?", (uid,)).fetchone()
    if not row:
        email = uid if "@" in uid else ""
        sid = _default_student_id(uid)
        c.execute(
            """INSERT INTO community_profiles
               (user_id, name, role, bio, interests_json, joined_at, avatar_url, cover_url, student_id, class_name, school_name, email, github_url, privacy_json)
               VALUES (?, ?, ?, '', '[]', ?, '', '', ?, '', '', ?, '', ?)""",
            (uid, name or uid, role or "student", _now(), sid, email, json.dumps(DEFAULT_PRIVACY))
        )
    elif role:
        c.execute(
            "UPDATE community_profiles SET role = ? WHERE user_id = ?",
            (role or "student", uid)
        )


def _profile_lookup(c, uid):
    if not uid:
        return None
    return c.execute("SELECT * FROM community_profiles WHERE user_id = ?", (_norm_user(uid),)).fetchone()


def _compute_badges(prof, posts_cnt, comments_cnt, likes_recv):
    badges = []
    has_sid = bool(prof and (prof["student_id"] or "").strip())
    has_extra = bool(prof and ((prof["bio"] or "").strip() or (prof["avatar_url"] or "").strip()))
    if has_sid and has_extra:
        badges.append({"id": "profile_complete", "title": "Hồ sơ hoàn chỉnh", "desc": "Đã cập nhật đầy đủ mã sinh viên và giới thiệu hoặc ảnh đại diện."})
    if posts_cnt >= 1:
        badges.append({"id": "first_post", "title": "Người chia sẻ kiến thức", "desc": "Đã đăng ít nhất 1 bài viết trong Cộng đồng."})
    if posts_cnt >= 5:
        badges.append({"id": "active_writer", "title": "Cây bút tích cực", "desc": "Đã đóng góp từ 5 bài viết trở lên."})
    if comments_cnt >= 3:
        badges.append({"id": "helper", "title": "Người hỗ trợ cộng đồng", "desc": "Đã tham gia thảo luận với ít nhất 3 bình luận."})
    if likes_recv >= 5:
        badges.append({"id": "popular_author", "title": "Thành viên nổi bật", "desc": "Nhận được từ 5 lượt thích trở lên từ cộng đồng."})
    return badges


def _delete_file_by_url(c, url, owner_id):
    if not url or not url.startswith("/api/community/files/"):
        return
    att_id = url[len("/api/community/files/"):].split("?")[0].strip()
    if not att_id:
        return
    row = c.execute("SELECT stored_name FROM community_attachments WHERE id = ? AND uploader_id = ?", (att_id, owner_id)).fetchone()
    if row:
        fp = os.path.join(UPLOAD_DIR, row["stored_name"])
        if os.path.isfile(fp):
            try:
                os.remove(fp)
            except OSError:
                pass
        c.execute("DELETE FROM community_attachments WHERE id = ?", (att_id,))


def _normalize_github(url):
    u = str(url or "").strip()
    if not u:
        return ""
    if re.match(r"^(?:www\.)?github\.com/", u, re.IGNORECASE):
        u = "https://" + u.lstrip("/")
    if not re.match(r"^https?://(?:www\.)?github\.com/[A-Za-z0-9._-]+(?:/[A-Za-z0-9._-]+)*/?$", u, re.IGNORECASE):
        return None
    return u


def _valid_email(val):
    return bool(re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$", val))


def _add_notif(c, target_user_id, actor_id, actor_name, kind, post_id, comment_id, message):
    tuid = _norm_user(target_user_id)
    auid = _norm_user(actor_id)
    if not tuid or tuid == auid or tuid == "system":
        return
    c.execute(
        "INSERT INTO community_notifications (id, user_id, actor_id, actor_name, kind, post_id, comment_id, message, is_read, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?)",
        ("ntf-" + uuid.uuid4().hex[:12], tuid, auid, actor_name or auid, kind, post_id or "", comment_id or "", message, _now())
    )


def _detect_image_magic(raw_bytes):
    if not raw_bytes or len(raw_bytes) < 12:
        return None
    if raw_bytes.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if raw_bytes.startswith(b"\xff\xd8\xff"):
        return "jpeg"
    if raw_bytes.startswith(b"GIF87a") or raw_bytes.startswith(b"GIF89a"):
        return "gif"
    if raw_bytes[:4] == b"RIFF" and raw_bytes[8:12] == b"WEBP":
        return "webp"
    return None


def _clean_tags(tags):
    if not isinstance(tags, list):
        return []
    out = []
    seen = set()
    for t in tags[:10]:
        s = re.sub(r"[^0-9a-zA-ZÀ-ỹ_+-]", "", str(t or "").strip().lstrip("#")).lower()
        if s and s not in seen:
            seen.add(s)
            out.append(s[:30])
    return out


def _hydrate_posts(c, rows, viewer_id):
    vid = _norm_user(viewer_id)
    posts = []
    for r in rows:
        pid = r["id"]
        likes_count = c.execute("SELECT COUNT(*) FROM community_likes WHERE post_id = ?", (pid,)).fetchone()[0]
        comments_count = c.execute("SELECT COUNT(*) FROM community_comments WHERE post_id = ?", (pid,)).fetchone()[0]
        liked = bool(vid and c.execute("SELECT 1 FROM community_likes WHERE post_id = ? AND user_id = ?", (pid, vid)).fetchone())
        bookmarked = bool(vid and c.execute("SELECT 1 FROM community_bookmarks WHERE post_id = ? AND user_id = ?", (pid, vid)).fetchone())
        tags = [t[0] for t in c.execute("SELECT tag_name FROM community_post_tags WHERE post_id = ?", (pid,)).fetchall()]
        atts = [
            {
                "id": a["id"],
                "filename": a["filename"],
                "kind": a["kind"],
                "mimeType": a["mime_type"],
                "sizeBytes": a["size_bytes"],
                "url": "/api/community/files/" + a["id"],
            }
            for a in c.execute("SELECT id, filename, kind, mime_type, size_bytes FROM community_attachments WHERE post_id = ? ORDER BY created_at ASC", (pid,)).fetchall()
        ]
        group_name = ""
        if r["group_id"]:
            gr = c.execute("SELECT name FROM community_groups WHERE id = ?", (r["group_id"],)).fetchone()
            if gr:
                group_name = gr["name"]
        prof = c.execute("SELECT name, avatar_url FROM community_profiles WHERE user_id = ?", (r["author_id"],)).fetchone()
        author_name = prof["name"] if (prof and prof["name"]) else r["author_name"]
        author_avatar = prof["avatar_url"] if (prof and prof["avatar_url"]) else ""
        posts.append({
            "id": pid,
            "authorId": r["author_id"],
            "authorName": author_name,
            "authorAvatar": author_avatar,
            "authorRole": r["author_role"],
            "title": r["title"],
            "content": r["content"],
            "postType": r["post_type"],
            "category": r["category"],
            "codeSnippet": r["code_snippet"] or "",
            "codeLang": r["code_lang"] or "cpp",
            "groupId": r["group_id"] or "",
            "groupName": group_name,
            "isHidden": bool(r["is_hidden"]),
            "sharesCount": r["shares_count"] or 0,
            "likesCount": likes_count,
            "commentsCount": comments_count,
            "liked": liked,
            "bookmarked": bookmarked,
            "tags": tags,
            "attachments": atts,
            "createdAt": r["created_at"],
            "updatedAt": r["updated_at"],
        })
    return posts


def handle_upload(filename, raw_bytes, session_user=None):
    user_id = session_user["user_id"] if session_user else ""
    user_role = session_user["role"] if session_user else ""
    if not _can_write(user_id, user_role):
        return 401, {"ok": False, "message": "Vui lòng đăng nhập tài khoản học viên/giảng viên để tải tệp lên."}
    base = os.path.basename(str(filename or "file").strip())
    ext = os.path.splitext(base)[1].lower()
    if ext not in ALLOWED_EXTS:
        return 400, {"ok": False, "message": f"Định dạng tệp '{ext or '?'}' không được phép tải lên."}
    if not raw_bytes:
        return 400, {"ok": False, "message": "Tệp trống."}
    if ext in IMAGE_EXTS:
        magic = _detect_image_magic(raw_bytes)
        if not magic:
            return 400, {"ok": False, "message": "Nội dung tệp ảnh không hợp lệ hoặc không đúng định dạng ảnh thực tế."}
        kind, limit = "image", MAX_IMAGE_BYTES
    elif ext in VIDEO_EXTS:
        kind, limit = "video", MAX_VIDEO_BYTES
    else:
        kind, limit = "file", MAX_FILE_BYTES
    if len(raw_bytes) > limit:
        return 413, {"ok": False, "message": f"Tệp vượt quá giới hạn {limit // (1024 * 1024)} MB."}

    att_id = "att-" + uuid.uuid4().hex[:14]
    safe_base = re.sub(r"[^0-9a-zA-ZÀ-ỹ._-]", "_", base)[:100] or ("upload" + ext)
    stored = att_id + "_" + safe_base
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    with open(os.path.join(UPLOAD_DIR, stored), "wb") as fh:
        fh.write(raw_bytes)
    mime = UPLOAD_MIME.get(ext, "application/octet-stream")
    with DB_LOCK:
        c = _conn()
        try:
            c.execute(
                "INSERT INTO community_attachments (id, post_id, uploader_id, filename, stored_name, kind, mime_type, size_bytes, created_at) VALUES (?, '', ?, ?, ?, ?, ?, ?, ?)",
                (att_id, _norm_user(user_id), base, stored, kind, mime, len(raw_bytes), _now())
            )
            c.commit()
        finally:
            c.close()
    return 200, {
        "ok": True,
        "attachment": {
            "id": att_id,
            "filename": base,
            "kind": kind,
            "mimeType": mime,
            "sizeBytes": len(raw_bytes),
            "url": "/api/community/files/" + att_id,
        }
    }


def handle_profile_media_upload(filename, raw_bytes, media_kind="avatar", session_user=None):
    user_id = session_user["user_id"] if session_user else ""
    user_role = session_user["role"] if session_user else ""
    user_name = session_user.get("full_name", "") if session_user else ""
    if not _can_write(user_id, user_role):
        return 401, {"ok": False, "message": "Vui lòng đăng nhập tài khoản hợp lệ để cập nhật ảnh."}
    uid = _norm_user(user_id)
    base = os.path.basename(str(filename or "avatar.png").strip())
    ext = os.path.splitext(base)[1].lower()
    if ext not in AVATAR_EXTS:
        return 400, {"ok": False, "message": "Chỉ hỗ trợ ảnh định dạng JPG, JPEG, PNG hoặc WEBP."}
    magic = _detect_image_magic(raw_bytes)
    if magic not in ("png", "jpeg", "webp"):
        return 400, {"ok": False, "message": "Tệp không phải ảnh JPG/PNG/WEBP hợp lệ."}
    limit = MAX_COVER_BYTES if media_kind == "cover" else MAX_AVATAR_BYTES
    if not raw_bytes or len(raw_bytes) > limit:
        return 413, {"ok": False, "message": f"Ảnh rỗng hoặc vượt quá {limit // (1024 * 1024)} MB."}

    att_id = ("cov-" if media_kind == "cover" else "avt-") + uuid.uuid4().hex[:12]
    stored = att_id + "_" + (re.sub(r"[^0-9a-zA-Z._-]", "_", base)[:60] or ("img." + magic))
    os.makedirs(UPLOAD_DIR, exist_ok=True)
    with open(os.path.join(UPLOAD_DIR, stored), "wb") as fh:
        fh.write(raw_bytes)
    mime = "image/" + magic
    new_url = "/api/community/files/" + att_id
    col = "cover_url" if media_kind == "cover" else "avatar_url"
    tag = "profile-cover" if media_kind == "cover" else "profile-avatar"

    with DB_LOCK:
        c = _conn()
        try:
            _ensure_profile(c, uid, user_name or uid, user_role)
            old_row = c.execute(f"SELECT {col} FROM community_profiles WHERE user_id = ?", (uid,)).fetchone()
            old_url = old_row[0] if old_row else ""
            c.execute(
                "INSERT INTO community_attachments (id, post_id, uploader_id, filename, stored_name, kind, mime_type, size_bytes, created_at) VALUES (?, ?, ?, ?, ?, 'image', ?, ?, ?)",
                (att_id, tag, uid, base, stored, mime, len(raw_bytes), _now())
            )
            c.execute(f"UPDATE community_profiles SET {col} = ? WHERE user_id = ?", (new_url, uid))
            if old_url and old_url != new_url:
                _delete_file_by_url(c, old_url, uid)
            c.commit()
        finally:
            c.close()

    return 200, {"ok": True, "url": new_url, "avatarUrl": new_url if media_kind != "cover" else "", "coverUrl": new_url if media_kind == "cover" else ""}


def get_file_info(att_id):
    with DB_LOCK:
        c = _conn()
        try:
            row = c.execute(
                "SELECT filename, stored_name, kind, mime_type, size_bytes FROM community_attachments WHERE id = ?",
                (att_id,)
            ).fetchone()
            if not row:
                return None
            path = os.path.join(UPLOAD_DIR, row["stored_name"])
            if not os.path.isfile(path):
                return None
            return {
                "path": path,
                "filename": row["filename"],
                "kind": row["kind"],
                "mimeType": row["mime_type"],
                "sizeBytes": row["size_bytes"],
            }
        finally:
            c.close()


def handle_get(path, query, session_user=None):
    qs = {k: v[0] for k, v in query.items() if v}
    viewer = _norm_user(session_user["user_id"]) if session_user else ""
    viewer_role = str(session_user["role"]).lower() if session_user else ""
    viewer_name = session_user.get("full_name", "") if session_user else ""

    with DB_LOCK:
        c = _conn()
        try:
            if path == "/api/community/posts":
                post_id = qs.get("postId", "")
                if post_id:
                    row = c.execute("SELECT * FROM community_posts WHERE id = ?", (post_id,)).fetchone()
                    if not row or (row["is_hidden"] and not _is_mod(viewer_role) and row["author_id"] != viewer):
                        return 404, {"ok": False, "message": "Không tìm thấy bài viết."}
                    return 200, {"ok": True, "posts": _hydrate_posts(c, [row], viewer), "hasMore": False}

                tab = qs.get("tab", "feed")
                sort = qs.get("sort", "newest")
                cat = qs.get("category", "")
                tag = qs.get("tag", "").lstrip("#").lower()
                q = qs.get("q", "").strip().lower()
                group_id = qs.get("groupId", "")
                author_id = _norm_user(qs.get("authorId", ""))
                media_only = qs.get("media", "") == "1"
                files_only = qs.get("files", "") == "1"
                limit = max(1, min(30, int(qs.get("limit", "10") or 10)))
                offset = max(0, int(qs.get("offset", "0") or 0))

                sql = "SELECT p.* FROM community_posts p WHERE p.is_hidden = 0"
                params = []
                if _is_mod(viewer_role) and tab == "moderation":
                    sql = "SELECT p.* FROM community_posts p WHERE 1=1"
                if tab == "mine" and viewer:
                    sql = "SELECT p.* FROM community_posts p WHERE p.author_id = ?"
                    params.append(viewer)
                elif tab == "liked" and viewer:
                    sql += " AND EXISTS (SELECT 1 FROM community_likes l WHERE l.post_id = p.id AND l.user_id = ?)"
                    params.append(viewer)
                elif tab == "saved" and viewer:
                    sql += " AND EXISTS (SELECT 1 FROM community_bookmarks b WHERE b.post_id = p.id AND b.user_id = ?)"
                    params.append(viewer)

                if cat and cat != "Tất cả":
                    sql += " AND p.category = ?"
                    params.append(cat)
                if group_id:
                    sql += " AND p.group_id = ?"
                    params.append(group_id)
                if author_id:
                    sql += " AND p.author_id = ?"
                    params.append(author_id)
                if tag:
                    sql += " AND EXISTS (SELECT 1 FROM community_post_tags pt WHERE pt.post_id = p.id AND pt.tag_name = ?)"
                    params.append(tag)
                if media_only:
                    sql += " AND EXISTS (SELECT 1 FROM community_attachments a WHERE a.post_id = p.id AND a.kind IN ('image', 'video'))"
                if files_only:
                    sql += " AND EXISTS (SELECT 1 FROM community_attachments a WHERE a.post_id = p.id AND a.kind = 'file')"
                if q:
                    like_q = "%" + q + "%"
                    sql += " AND (LOWER(p.title) LIKE ? OR LOWER(p.content) LIKE ? OR LOWER(p.author_name) LIKE ? OR LOWER(p.category) LIKE ? OR EXISTS (SELECT 1 FROM community_post_tags pt WHERE pt.post_id = p.id AND pt.tag_name LIKE ?))"
                    params.extend([like_q, like_q, like_q, like_q, like_q])

                if sort == "likes":
                    sql += " ORDER BY (SELECT COUNT(*) FROM community_likes l WHERE l.post_id = p.id) DESC, p.created_at DESC"
                elif sort == "comments":
                    sql += " ORDER BY (SELECT COUNT(*) FROM community_comments cm WHERE cm.post_id = p.id) DESC, p.created_at DESC"
                elif sort == "popular":
                    sql += " ORDER BY ((SELECT COUNT(*) FROM community_likes l WHERE l.post_id = p.id) * 2 + (SELECT COUNT(*) FROM community_comments cm WHERE cm.post_id = p.id) * 3 + p.shares_count) DESC, p.created_at DESC"
                else:
                    sql += " ORDER BY p.created_at DESC"

                rows = c.execute(sql + " LIMIT ? OFFSET ?", params + [limit + 1, offset]).fetchall()
                has_more = len(rows) > limit
                rows = rows[:limit]
                return 200, {"ok": True, "posts": _hydrate_posts(c, rows, viewer), "hasMore": has_more}

            if path == "/api/community/comments":
                post_id = qs.get("postId", "")
                if not post_id:
                    return 400, {"ok": False, "message": "Thiếu postId."}
                rows = c.execute(
                    "SELECT * FROM community_comments WHERE post_id = ? ORDER BY created_at ASC",
                    (post_id,)
                ).fetchall()
                out = []
                for r in rows:
                    cid = r["id"]
                    likes = c.execute("SELECT COUNT(*) FROM community_comment_likes WHERE comment_id = ?", (cid,)).fetchone()[0]
                    liked = bool(viewer and c.execute("SELECT 1 FROM community_comment_likes WHERE comment_id = ? AND user_id = ?", (cid, viewer)).fetchone())
                    prof = c.execute("SELECT name, avatar_url FROM community_profiles WHERE user_id = ?", (r["author_id"],)).fetchone()
                    out.append({
                        "id": cid,
                        "postId": r["post_id"],
                        "parentId": r["parent_id"] or "",
                        "authorId": r["author_id"],
                        "authorName": prof["name"] if (prof and prof["name"]) else r["author_name"],
                        "authorAvatar": prof["avatar_url"] if (prof and prof["avatar_url"]) else "",
                        "authorRole": r["author_role"],
                        "content": r["content"],
                        "likesCount": likes,
                        "liked": liked,
                        "createdAt": r["created_at"],
                        "updatedAt": r["updated_at"],
                    })
                return 200, {"ok": True, "comments": out}

            if path == "/api/community/explore":
                tags = [
                    {"tag": r["tag_name"], "count": r["cnt"]}
                    for r in c.execute("SELECT tag_name, COUNT(*) AS cnt FROM community_post_tags GROUP BY tag_name ORDER BY cnt DESC LIMIT 10").fetchall()
                ]
                top_posts = _hydrate_posts(c, c.execute(
                    "SELECT p.* FROM community_posts p WHERE p.is_hidden = 0 ORDER BY ((SELECT COUNT(*) FROM community_likes l WHERE l.post_id = p.id) * 2 + (SELECT COUNT(*) FROM community_comments cm WHERE cm.post_id = p.id) * 3) DESC, p.created_at DESC LIMIT 4"
                ).fetchall(), viewer)
                members = []
                for r in c.execute("SELECT author_id, MAX(author_name) AS author_name, MAX(author_role) AS author_role, COUNT(*) AS cnt FROM community_posts WHERE is_hidden = 0 GROUP BY author_id ORDER BY cnt DESC LIMIT 5").fetchall():
                    prof = c.execute("SELECT name, avatar_url FROM community_profiles WHERE user_id = ?", (r["author_id"],)).fetchone()
                    members.append({
                        "userId": r["author_id"],
                        "name": prof["name"] if (prof and prof["name"]) else r["author_name"],
                        "avatarUrl": prof["avatar_url"] if (prof and prof["avatar_url"]) else "",
                        "role": r["author_role"],
                        "posts": r["cnt"],
                    })
                return 200, {"ok": True, "trendingTags": tags, "topPosts": top_posts, "activeMembers": members}

            if path == "/api/community/user-chip":
                if not viewer:
                    return 200, {"ok": True, "userId": "", "name": "", "role": "", "avatarUrl": ""}
                if _can_write(viewer, viewer_role):
                    _ensure_profile(c, viewer, viewer_name or viewer, viewer_role)
                    c.commit()
                prof = _profile_lookup(c, viewer)
                return 200, {
                    "ok": True,
                    "userId": viewer,
                    "name": prof["name"] if prof else (viewer_name or viewer),
                    "role": prof["role"] if prof else viewer_role,
                    "avatarUrl": (prof["avatar_url"] or "") if prof else "",
                }

            if path == "/api/community/profile":
                raw_target = qs.get("targetId", "") or viewer
                target = _resolve_target_id(c, raw_target)
                if not target:
                    return 400, {"ok": False, "message": "Thiếu targetId."}
                is_owner = bool(viewer and target == viewer and _can_write(viewer, viewer_role))
                if is_owner:
                    _ensure_profile(c, viewer, viewer_name or viewer, viewer_role)
                    c.commit()
                prof = _profile_lookup(c, target)
                if not prof and target != _norm_user(raw_target):
                    # Try fallback lookup if posts exist under legacy identifier
                    prof = _profile_lookup(c, _norm_user(raw_target))
                post_rows = c.execute("SELECT * FROM community_posts WHERE author_id = ? AND is_hidden = 0 ORDER BY created_at DESC LIMIT 20", (target,)).fetchall()
                if not prof and not post_rows:
                    return 404, {"ok": False, "message": "Chưa có hồ sơ thành viên này."}
                posts_cnt = c.execute("SELECT COUNT(*) FROM community_posts WHERE author_id = ? AND is_hidden = 0", (target,)).fetchone()[0]
                likes_recv = c.execute("SELECT COUNT(*) FROM community_likes l JOIN community_posts p ON p.id = l.post_id WHERE p.author_id = ?", (target,)).fetchone()[0]
                comments_cnt = c.execute("SELECT COUNT(*) FROM community_comments WHERE author_id = ?", (target,)).fetchone()[0]
                saved_cnt = c.execute("SELECT COUNT(*) FROM community_bookmarks WHERE user_id = ?", (target,)).fetchone()[0] if is_owner else 0

                name = prof["name"] if prof else post_rows[0]["author_name"]
                role = prof["role"] if prof else post_rows[0]["author_role"]
                avatar_url = (prof["avatar_url"] or "") if prof else ""
                cover_url = (prof["cover_url"] or "") if prof else ""
                joined_at = prof["joined_at"] if prof else post_rows[0]["created_at"]
                privacy = _parse_privacy(prof["privacy_json"] if prof else "{}")
                try:
                    interests = json.loads(prof["interests_json"]) if prof else []
                except Exception:
                    interests = []

                if not is_owner and not privacy["profilePublic"]:
                    return 200, {
                        "ok": True,
                        "isOwner": False,
                        "restricted": True,
                        "profile": {
                            "userId": target,
                            "name": name,
                            "role": role,
                            "avatarUrl": avatar_url,
                            "coverUrl": "",
                            "joinedAt": joined_at,
                            "studentId": "",
                            "className": "",
                            "schoolName": "",
                            "email": "",
                            "githubUrl": "",
                            "bio": "",
                            "interests": [],
                            "postsCount": 0,
                            "likesReceived": 0,
                            "commentsCount": 0,
                        },
                        "badges": [],
                        "posts": [],
                    }

                badges = _compute_badges(prof, posts_cnt, comments_cnt, likes_recv)
                p_obj = {
                    "userId": target,
                    "name": name,
                    "role": role,
                    "avatarUrl": avatar_url,
                    "coverUrl": cover_url,
                    "bio": (prof["bio"] or "") if prof else "",
                    "interests": interests if isinstance(interests, list) else [],
                    "joinedAt": joined_at,
                    "postsCount": posts_cnt,
                    "likesReceived": likes_recv,
                    "commentsCount": comments_cnt,
                    "studentId": ((prof["student_id"] or "") if prof else "") if (is_owner or privacy["showStudentId"]) else "",
                    "className": ((prof["class_name"] or "") if prof else "") if (is_owner or privacy["showClassSchool"]) else "",
                    "schoolName": ((prof["school_name"] or "") if prof else "") if (is_owner or privacy["showClassSchool"]) else "",
                    "email": ((prof["email"] or "") if prof else "") if (is_owner or privacy["showEmail"]) else "",
                    "githubUrl": ((prof["github_url"] or "") if prof else "") if (is_owner or privacy["showGithub"]) else "",
                }
                if is_owner:
                    p_obj["savedCount"] = saved_cnt
                    p_obj["privacy"] = privacy
                return 200, {
                    "ok": True,
                    "isOwner": is_owner,
                    "restricted": False,
                    "profile": p_obj,
                    "badges": badges,
                    "posts": _hydrate_posts(c, post_rows, viewer),
                }

            if path == "/api/community/groups":
                rows = c.execute("SELECT * FROM community_groups ORDER BY created_at ASC").fetchall()
                groups = []
                for g in rows:
                    gid = g["id"]
                    cnt = c.execute("SELECT COUNT(*) FROM community_group_members WHERE group_id = ?", (gid,)).fetchone()[0]
                    post_cnt = c.execute("SELECT COUNT(*) FROM community_posts WHERE group_id = ? AND is_hidden = 0", (gid,)).fetchone()[0]
                    joined = bool(viewer and c.execute("SELECT 1 FROM community_group_members WHERE group_id = ? AND user_id = ?", (gid, viewer)).fetchone())
                    groups.append({
                        "id": gid,
                        "name": g["name"],
                        "description": g["description"],
                        "topic": g["topic"],
                        "membersCount": cnt,
                        "postsCount": post_cnt,
                        "joined": joined,
                    })
                return 200, {"ok": True, "groups": groups}

            if path == "/api/community/notifications":
                if not viewer:
                    return 200, {"ok": True, "notifications": [], "unread": 0}
                rows = c.execute(
                    "SELECT * FROM community_notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 30",
                    (viewer,)
                ).fetchall()
                unread = c.execute("SELECT COUNT(*) FROM community_notifications WHERE user_id = ? AND is_read = 0", (viewer,)).fetchone()[0]
                return 200, {
                    "ok": True,
                    "unread": unread,
                    "notifications": [
                        {
                            "id": r["id"],
                            "actorName": r["actor_name"],
                            "kind": r["kind"],
                            "postId": r["post_id"],
                            "commentId": r["comment_id"],
                            "message": r["message"],
                            "isRead": bool(r["is_read"]),
                            "createdAt": r["created_at"],
                        }
                        for r in rows
                    ],
                }

            if path == "/api/community/reports":
                if not _is_mod(viewer_role):
                    return 403, {"ok": False, "message": "Chỉ quản trị viên hoặc giảng viên mới xem được báo cáo kiểm duyệt."}
                rows = c.execute("SELECT * FROM community_reports ORDER BY CASE WHEN status='open' THEN 0 ELSE 1 END, created_at DESC LIMIT 50").fetchall()
                return 200, {
                    "ok": True,
                    "reports": [
                        {
                            "id": r["id"],
                            "targetType": r["target_type"],
                            "targetId": r["target_id"],
                            "reporterName": r["reporter_name"],
                            "reason": r["reason"],
                            "detail": r["detail"],
                            "status": r["status"],
                            "resolvedBy": r["resolved_by"],
                            "createdAt": r["created_at"],
                        }
                        for r in rows
                    ],
                }

            return 404, {"ok": False, "message": "Endpoint cộng đồng không tồn tại."}
        finally:
            c.close()


def handle_post(path, body, session_user=None):
    uid = _norm_user(session_user["user_id"]) if session_user else ""
    urole = str(session_user["role"]).lower() if session_user else ""
    uname = (session_user.get("full_name") or uid) if session_user else ""

    with DB_LOCK:
        c = _conn()
        try:
            if uid:
                prof_name_row = c.execute("SELECT name FROM community_profiles WHERE user_id = ?", (uid,)).fetchone()
                if prof_name_row and prof_name_row["name"]:
                    uname = prof_name_row["name"]
            if path == "/api/community/posts":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Bạn cần đăng nhập tài khoản hợp lệ để đăng bài."}
                title = str(body.get("title", "")).strip()
                content = str(body.get("content", "")).strip()
                post_type = str(body.get("postType", "Chia sẻ kiến thức lập trình")).strip()
                category = str(body.get("category", "C++")).strip()
                code_snippet = str(body.get("codeSnippet", "") or "")
                code_lang = str(body.get("codeLang", "cpp") or "cpp")
                group_id = str(body.get("groupId", "") or "").strip()
                att_ids = body.get("attachmentIds") or []
                tags = _clean_tags(body.get("tags") or [])
                if not title or not content:
                    return 400, {"ok": False, "message": "Vui lòng nhập đầy đủ tiêu đề và nội dung bài viết."}

                _ensure_profile(c, uid, uname, urole)
                pid = "post-" + uuid.uuid4().hex[:12]
                ts = _now()
                c.execute(
                    "INSERT INTO community_posts (id, author_id, author_name, author_role, title, content, post_type, category, code_snippet, code_lang, group_id, is_hidden, shares_count, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?)",
                    (pid, uid, uname, urole, title[:180], content[:20000], post_type, category, code_snippet[:20000], code_lang[:20], group_id, ts, ts)
                )
                for tg in tags:
                    c.execute("INSERT OR IGNORE INTO community_tags (name) VALUES (?)", (tg,))
                    c.execute("INSERT OR IGNORE INTO community_post_tags (post_id, tag_name) VALUES (?, ?)", (pid, tg))
                if isinstance(att_ids, list):
                    for aid in att_ids[:10]:
                        c.execute("UPDATE community_attachments SET post_id = ? WHERE id = ? AND uploader_id = ?", (pid, str(aid), uid))
                if group_id:
                    members = c.execute("SELECT user_id FROM community_group_members WHERE group_id = ?", (group_id,)).fetchall()
                    gr = c.execute("SELECT name FROM community_groups WHERE id = ?", (group_id,)).fetchone()
                    gname = gr["name"] if gr else "nhóm"
                    for m in members:
                        _add_notif(c, m["user_id"], uid, uname, "group_post", pid, "", f"{uname} đã đăng bài mới trong {gname}: {title[:60]}")
                c.commit()
                row = c.execute("SELECT * FROM community_posts WHERE id = ?", (pid,)).fetchone()
                return 200, {"ok": True, "post": _hydrate_posts(c, [row], uid)[0]}

            if path == "/api/community/posts/update":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Chưa đăng nhập."}
                pid = str(body.get("postId", "")).strip()
                row = c.execute("SELECT * FROM community_posts WHERE id = ?", (pid,)).fetchone()
                if not row:
                    return 404, {"ok": False, "message": "Không tìm thấy bài viết."}
                if row["author_id"] != uid and not _is_mod(urole):
                    return 403, {"ok": False, "message": "Bạn không có quyền sửa bài viết của người khác."}
                title = str(body.get("title", row["title"])).strip()
                content = str(body.get("content", row["content"])).strip()
                category = str(body.get("category", row["category"])).strip()
                post_type = str(body.get("postType", row["post_type"])).strip()
                code_snippet = str(body.get("codeSnippet", row["code_snippet"]) or "")
                code_lang = str(body.get("codeLang", row["code_lang"]) or "cpp")
                if not title or not content:
                    return 400, {"ok": False, "message": "Tiêu đề và nội dung không được để trống."}
                c.execute(
                    "UPDATE community_posts SET title=?, content=?, category=?, post_type=?, code_snippet=?, code_lang=?, updated_at=? WHERE id=?",
                    (title[:180], content[:20000], category, post_type, code_snippet[:20000], code_lang[:20], _now(), pid)
                )
                if isinstance(body.get("tags"), list):
                    c.execute("DELETE FROM community_post_tags WHERE post_id = ?", (pid,))
                    for tg in _clean_tags(body.get("tags")):
                        c.execute("INSERT OR IGNORE INTO community_tags (name) VALUES (?)", (tg,))
                        c.execute("INSERT OR IGNORE INTO community_post_tags (post_id, tag_name) VALUES (?, ?)", (pid, tg))
                c.commit()
                updated = c.execute("SELECT * FROM community_posts WHERE id = ?", (pid,)).fetchone()
                return 200, {"ok": True, "post": _hydrate_posts(c, [updated], uid)[0]}

            if path == "/api/community/posts/delete":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Chưa đăng nhập."}
                pid = str(body.get("postId", "")).strip()
                row = c.execute("SELECT * FROM community_posts WHERE id = ?", (pid,)).fetchone()
                if not row:
                    return 404, {"ok": False, "message": "Không tìm thấy bài viết."}
                if row["author_id"] != uid and not _is_mod(urole):
                    return 403, {"ok": False, "message": "Bạn không có quyền xóa bài viết này."}
                for table in ("community_likes", "community_bookmarks", "community_comments", "community_post_tags"):
                    c.execute(f"DELETE FROM {table} WHERE post_id = ?", (pid,))
                atts = c.execute("SELECT stored_name FROM community_attachments WHERE post_id = ?", (pid,)).fetchall()
                for a in atts:
                    fp = os.path.join(UPLOAD_DIR, a["stored_name"])
                    if os.path.isfile(fp):
                        try:
                            os.remove(fp)
                        except OSError:
                            pass
                c.execute("DELETE FROM community_attachments WHERE post_id = ?", (pid,))
                c.execute("DELETE FROM community_posts WHERE id = ?", (pid,))
                c.commit()
                return 200, {"ok": True}

            if path == "/api/community/posts/like":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Vui lòng đăng nhập để thả tim."}
                pid = str(body.get("postId", "")).strip()
                post = c.execute("SELECT author_id, title FROM community_posts WHERE id = ?", (pid,)).fetchone()
                if not post:
                    return 404, {"ok": False, "message": "Không tìm thấy bài viết."}
                _ensure_profile(c, uid, uname, urole)
                exists = c.execute("SELECT 1 FROM community_likes WHERE post_id = ? AND user_id = ?", (pid, uid)).fetchone()
                if exists:
                    c.execute("DELETE FROM community_likes WHERE post_id = ? AND user_id = ?", (pid, uid))
                    liked = False
                else:
                    c.execute("INSERT INTO community_likes (post_id, user_id, created_at) VALUES (?, ?, ?)", (pid, uid, _now()))
                    liked = True
                    _add_notif(c, post["author_id"], uid, uname, "like", pid, "", f"{uname} đã thích bài viết \"{post['title'][:50]}\"")
                c.commit()
                cnt = c.execute("SELECT COUNT(*) FROM community_likes WHERE post_id = ?", (pid,)).fetchone()[0]
                return 200, {"ok": True, "liked": liked, "likesCount": cnt}

            if path == "/api/community/posts/bookmark":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Vui lòng đăng nhập để lưu bài viết."}
                pid = str(body.get("postId", "")).strip()
                if not c.execute("SELECT 1 FROM community_posts WHERE id = ?", (pid,)).fetchone():
                    return 404, {"ok": False, "message": "Không tìm thấy bài viết."}
                exists = c.execute("SELECT 1 FROM community_bookmarks WHERE post_id = ? AND user_id = ?", (pid, uid)).fetchone()
                if exists:
                    c.execute("DELETE FROM community_bookmarks WHERE post_id = ? AND user_id = ?", (pid, uid))
                    saved = False
                else:
                    c.execute("INSERT INTO community_bookmarks (post_id, user_id, created_at) VALUES (?, ?, ?)", (pid, uid, _now()))
                    saved = True
                c.commit()
                return 200, {"ok": True, "bookmarked": saved}

            if path == "/api/community/posts/share":
                pid = str(body.get("postId", "")).strip()
                post = c.execute("SELECT author_id, title FROM community_posts WHERE id = ?", (pid,)).fetchone()
                if not post:
                    return 404, {"ok": False, "message": "Không tìm thấy bài viết."}
                c.execute("UPDATE community_posts SET shares_count = shares_count + 1 WHERE id = ?", (pid,))
                if _can_write(uid, urole):
                    _add_notif(c, post["author_id"], uid, uname, "share", pid, "", f"{uname} đã chia sẻ bài viết \"{post['title'][:50]}\"")
                c.commit()
                cnt = c.execute("SELECT shares_count FROM community_posts WHERE id = ?", (pid,)).fetchone()[0]
                return 200, {"ok": True, "sharesCount": cnt}

            if path == "/api/community/comments":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Vui lòng đăng nhập để bình luận."}
                pid = str(body.get("postId", "")).strip()
                parent_id = str(body.get("parentId", "") or "").strip()
                content = str(body.get("content", "")).strip()
                post = c.execute("SELECT author_id, title FROM community_posts WHERE id = ?", (pid,)).fetchone()
                if not post:
                    return 404, {"ok": False, "message": "Không tìm thấy bài viết."}
                if not content:
                    return 400, {"ok": False, "message": "Nội dung bình luận trống."}
                _ensure_profile(c, uid, uname, urole)
                cid = "cmt-" + uuid.uuid4().hex[:12]
                ts = _now()
                c.execute(
                    "INSERT INTO community_comments (id, post_id, parent_id, author_id, author_name, author_role, content, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    (cid, pid, parent_id, uid, uname, urole, content[:4000], ts, ts)
                )
                if parent_id:
                    par = c.execute("SELECT author_id FROM community_comments WHERE id = ?", (parent_id,)).fetchone()
                    if par:
                        _add_notif(c, par["author_id"], uid, uname, "reply", pid, cid, f"{uname} đã trả lời bình luận của bạn")
                _add_notif(c, post["author_id"], uid, uname, "comment", pid, cid, f"{uname} đã bình luận bài viết \"{post['title'][:50]}\"")
                c.commit()
                return 200, {
                    "ok": True,
                    "comment": {
                        "id": cid, "postId": pid, "parentId": parent_id,
                        "authorId": uid, "authorName": uname, "authorRole": urole,
                        "content": content[:4000], "likesCount": 0, "liked": False,
                        "createdAt": ts, "updatedAt": ts,
                    }
                }

            if path == "/api/community/comments/update":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Chưa đăng nhập."}
                cid = str(body.get("commentId", "")).strip()
                content = str(body.get("content", "")).strip()
                row = c.execute("SELECT * FROM community_comments WHERE id = ?", (cid,)).fetchone()
                if not row:
                    return 404, {"ok": False, "message": "Không tìm thấy bình luận."}
                if row["author_id"] != uid and not _is_mod(urole):
                    return 403, {"ok": False, "message": "Bạn không có quyền sửa bình luận này."}
                if not content:
                    return 400, {"ok": False, "message": "Nội dung trống."}
                c.execute("UPDATE community_comments SET content = ?, updated_at = ? WHERE id = ?", (content[:4000], _now(), cid))
                c.commit()
                return 200, {"ok": True}

            if path == "/api/community/comments/delete":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Chưa đăng nhập."}
                cid = str(body.get("commentId", "")).strip()
                row = c.execute("SELECT * FROM community_comments WHERE id = ?", (cid,)).fetchone()
                if not row:
                    return 404, {"ok": False, "message": "Không tìm thấy bình luận."}
                if row["author_id"] != uid and not _is_mod(urole):
                    return 403, {"ok": False, "message": "Bạn không có quyền xóa bình luận này."}
                c.execute("DELETE FROM community_comment_likes WHERE comment_id = ? OR comment_id IN (SELECT id FROM community_comments WHERE parent_id = ?)", (cid, cid))
                c.execute("DELETE FROM community_comments WHERE id = ? OR parent_id = ?", (cid, cid))
                c.commit()
                return 200, {"ok": True}

            if path == "/api/community/comments/like":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Vui lòng đăng nhập để thích bình luận."}
                cid = str(body.get("commentId", "")).strip()
                if not c.execute("SELECT 1 FROM community_comments WHERE id = ?", (cid,)).fetchone():
                    return 404, {"ok": False, "message": "Không tìm thấy bình luận."}
                exists = c.execute("SELECT 1 FROM community_comment_likes WHERE comment_id = ? AND user_id = ?", (cid, uid)).fetchone()
                if exists:
                    c.execute("DELETE FROM community_comment_likes WHERE comment_id = ? AND user_id = ?", (cid, uid))
                    liked = False
                else:
                    c.execute("INSERT INTO community_comment_likes (comment_id, user_id, created_at) VALUES (?, ?, ?)", (cid, uid, _now()))
                    liked = True
                c.commit()
                cnt = c.execute("SELECT COUNT(*) FROM community_comment_likes WHERE comment_id = ?", (cid,)).fetchone()[0]
                return 200, {"ok": True, "liked": liked, "likesCount": cnt}

            if path == "/api/community/profile":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Chưa đăng nhập."}
                target = _norm_user(body.get("targetId", uid))
                if target != uid:
                    return 403, {"ok": False, "message": "Chỉ được chỉnh sửa hồ sơ của chính mình."}
                _ensure_profile(c, uid, uname, urole)
                cur = _profile_lookup(c, uid)

                full_name = str(body.get("name", cur["name"])).strip() if "name" in body else cur["name"]
                if not full_name:
                    return 400, {"ok": False, "message": "Họ và tên không được để trống."}
                full_name = full_name[:100]

                if "studentId" in body:
                    student_id = str(body.get("studentId") or "").strip()[:30]
                    if not student_id:
                        return 400, {"ok": False, "message": "Mã sinh viên không được để trống."}
                    dup = c.execute(
                        "SELECT user_id FROM community_profiles WHERE LOWER(student_id) = LOWER(?) AND user_id != ?",
                        (student_id, uid)
                    ).fetchone()
                    if dup:
                        return 409, {"ok": False, "message": "Mã sinh viên này đã thuộc về tài khoản khác."}
                else:
                    student_id = cur["student_id"] or ""

                class_name = str(body.get("className") or "").strip()[:60] if "className" in body else (cur["class_name"] or "")
                school_name = str(body.get("schoolName") or "").strip()[:120] if "schoolName" in body else (cur["school_name"] or "")
                bio = str(body.get("bio") or "").strip()[:400] if "bio" in body else (cur["bio"] or "")

                if "email" in body:
                    email = str(body.get("email") or "").strip()[:120]
                    if email and not _valid_email(email):
                        return 400, {"ok": False, "message": "Địa chỉ email không đúng định dạng."}
                else:
                    email = cur["email"] or ""

                if "githubUrl" in body:
                    raw_gh = str(body.get("githubUrl") or "").strip()[:200]
                    if raw_gh:
                        norm_gh = _normalize_github(raw_gh)
                        if norm_gh is None:
                            return 400, {"ok": False, "message": "Liên kết GitHub phải có dạng https://github.com/ten-nguoi-dung."}
                        github_url = norm_gh
                    else:
                        github_url = ""
                else:
                    github_url = cur["github_url"] or ""

                interests = _clean_tags(body.get("interests")) if "interests" in body else json.loads(cur["interests_json"] or "[]")

                c.execute(
                    """UPDATE community_profiles
                       SET name = ?, student_id = ?, class_name = ?, school_name = ?, email = ?, github_url = ?, bio = ?, interests_json = ?
                       WHERE user_id = ?""",
                    (full_name, student_id, class_name, school_name, email, github_url, bio, json.dumps(interests, ensure_ascii=False), uid)
                )
                c.execute("UPDATE users SET full_name = ?, updated_at = ? WHERE user_id = ?", (full_name, _now(), uid))
                c.execute("UPDATE community_posts SET author_name = ? WHERE author_id = ?", (full_name, uid))
                c.execute("UPDATE community_comments SET author_name = ? WHERE author_id = ?", (full_name, uid))
                c.execute("UPDATE community_group_members SET user_name = ? WHERE user_id = ?", (full_name, uid))
                c.commit()
                return 200, {"ok": True, "name": full_name}

            if path == "/api/community/profile/privacy":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Chưa đăng nhập."}
                target = _norm_user(body.get("targetId", uid))
                if target != uid:
                    return 403, {"ok": False, "message": "Không được phép thay đổi quyền riêng tư của người khác."}
                _ensure_profile(c, uid, uname, urole)
                cur = _profile_lookup(c, uid)
                priv = _parse_privacy(cur["privacy_json"] if cur else "{}")
                for k in DEFAULT_PRIVACY:
                    if k in body:
                        priv[k] = bool(body[k])
                c.execute("UPDATE community_profiles SET privacy_json = ? WHERE user_id = ?", (json.dumps(priv), uid))
                c.commit()
                return 200, {"ok": True, "privacy": priv}

            if path in ("/api/community/avatar/delete", "/api/community/cover/delete"):
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Chưa đăng nhập."}
                target = _norm_user(body.get("targetId", uid))
                if target != uid:
                    return 403, {"ok": False, "message": "Không được phép xóa ảnh của người khác."}
                col = "cover_url" if path.endswith("/cover/delete") else "avatar_url"
                cur = _profile_lookup(c, uid)
                if cur and cur[col]:
                    _delete_file_by_url(c, cur[col], uid)
                    c.execute(f"UPDATE community_profiles SET {col} = '' WHERE user_id = ?", (uid,))
                    c.commit()
                return 200, {"ok": True}

            if path == "/api/community/groups/toggle":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Vui lòng đăng nhập để tham gia nhóm."}
                gid = str(body.get("groupId", "")).strip()
                if not c.execute("SELECT 1 FROM community_groups WHERE id = ?", (gid,)).fetchone():
                    return 404, {"ok": False, "message": "Không tìm thấy nhóm."}
                exists = c.execute("SELECT 1 FROM community_group_members WHERE group_id = ? AND user_id = ?", (gid, uid)).fetchone()
                if exists:
                    c.execute("DELETE FROM community_group_members WHERE group_id = ? AND user_id = ?", (gid, uid))
                    joined = False
                else:
                    c.execute("INSERT INTO community_group_members (group_id, user_id, user_name, role, joined_at) VALUES (?, ?, ?, 'member', ?)", (gid, uid, uname, _now()))
                    joined = True
                c.commit()
                cnt = c.execute("SELECT COUNT(*) FROM community_group_members WHERE group_id = ?", (gid,)).fetchone()[0]
                return 200, {"ok": True, "joined": joined, "membersCount": cnt}

            if path == "/api/community/groups/create":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Vui lòng đăng nhập để tạo nhóm."}
                name = str(body.get("name", "")).strip()[:80]
                desc = str(body.get("description", "")).strip()[:240]
                topic = str(body.get("topic", "C++")).strip()[:40]
                if not name or not desc:
                    return 400, {"ok": False, "message": "Vui lòng nhập tên và mô tả nhóm."}
                gid = "grp-" + uuid.uuid4().hex[:10]
                ts = _now()
                c.execute("INSERT INTO community_groups (id, name, description, topic, creator_id, created_at) VALUES (?, ?, ?, ?, ?, ?)", (gid, name, desc, topic, uid, ts))
                c.execute("INSERT INTO community_group_members (group_id, user_id, user_name, role, joined_at) VALUES (?, ?, ?, 'admin', ?)", (gid, uid, uname, ts))
                c.commit()
                return 200, {"ok": True, "group": {"id": gid, "name": name, "description": desc, "topic": topic, "membersCount": 1, "postsCount": 0, "joined": True}}

            if path == "/api/community/notifications/read":
                if not uid:
                    return 200, {"ok": True}
                nid = str(body.get("notificationId", "")).strip()
                if nid:
                    c.execute("UPDATE community_notifications SET is_read = 1 WHERE id = ? AND user_id = ?", (nid, uid))
                else:
                    c.execute("UPDATE community_notifications SET is_read = 1 WHERE user_id = ?", (uid,))
                c.commit()
                return 200, {"ok": True}

            if path == "/api/community/reports":
                if not _can_write(uid, urole):
                    return 403, {"ok": False, "message": "Vui lòng đăng nhập để báo cáo."}
                ttype = str(body.get("targetType", "post")).strip()
                tid = str(body.get("targetId", "")).strip()
                reason = str(body.get("reason", "Spam")).strip()
                detail = str(body.get("detail", "")).strip()[:500]
                if not tid:
                    return 400, {"ok": False, "message": "Thiếu đối tượng báo cáo."}
                rid = "rpt-" + uuid.uuid4().hex[:10]
                c.execute(
                    "INSERT INTO community_reports (id, target_type, target_id, reporter_id, reporter_name, reason, detail, status, resolved_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'open', '', ?)",
                    (rid, ttype, tid, uid, uname, reason, detail, _now())
                )
                c.commit()
                return 200, {"ok": True, "reportId": rid}

            if path == "/api/community/reports/resolve":
                if not _is_mod(urole):
                    return 403, {"ok": False, "message": "Chỉ quản trị viên hoặc giảng viên mới được kiểm duyệt."}
                rid = str(body.get("reportId", "")).strip()
                action = str(body.get("action", "dismiss")).strip()  # dismiss | hide_post | restore_post | delete_target
                rpt = c.execute("SELECT * FROM community_reports WHERE id = ?", (rid,)).fetchone()
                if not rpt:
                    return 404, {"ok": False, "message": "Không tìm thấy báo cáo."}
                if action == "hide_post" and rpt["target_type"] == "post":
                    c.execute("UPDATE community_posts SET is_hidden = 1 WHERE id = ?", (rpt["target_id"],))
                elif action == "restore_post" and rpt["target_type"] == "post":
                    c.execute("UPDATE community_posts SET is_hidden = 0 WHERE id = ?", (rpt["target_id"],))
                elif action == "delete_target":
                    if rpt["target_type"] == "post":
                        c.execute("DELETE FROM community_posts WHERE id = ?", (rpt["target_id"],))
                    elif rpt["target_type"] == "comment":
                        c.execute("DELETE FROM community_comments WHERE id = ?", (rpt["target_id"],))
                c.execute("UPDATE community_reports SET status = 'resolved', resolved_by = ? WHERE id = ?", (uname, rid))
                c.commit()
                return 200, {"ok": True}

            return 404, {"ok": False, "message": "Endpoint cộng đồng không tồn tại."}
        finally:
            c.close()

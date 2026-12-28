# CodeSkill (CSE122) — Nền tảng học & chấm code C++17 thực tế

CodeSkill hỗ trợ trọn vẹn quy trình học lập trình C++: **Lộ trình 6 chương (30 bài)**, **Tra cứu nhanh (18 ví dụ)**, **Luyện code (Editor + Terminal tương tác)**, **Đấu trường C++ (3 chế độ)**, **Ngân hàng 60 bài tập (`CPP-01`–`CPP-60`)**, **Cộng đồng** và **Hồ sơ cá nhân + Xác thực SQLite (`scrypt` + Cookie `HttpOnly`)**.

---

## 1. Chạy Local miễn phí (giữ nguyên trình biên dịch `g++` thật)

1. Cài Python 3.10+ và trình biên dịch `g++` (MSYS2 / MinGW trên Windows).
2. Chuẩn bị test ẩn cục bộ (nếu chưa có `server/judge_cases.json`):
   ```bash
   python server/extract_private_tests.py
   # hoặc sao chép server/judge_cases.example.json -> server/judge_cases.json
   ```
3. Khởi động máy chủ CodeSkill (cổng `8787`):
   - **Cách nhanh (Windows):** Nhấp đúp `start_codeskill.bat`
   - **Hoặc dòng lệnh:**
     ```bash
     python server/server.py --host 127.0.0.1 --port 8787
     ```
4. Truy cập trình duyệt tại:
   - Trang chủ: `http://127.0.0.1:8787/home.html`
   - Luyện code: `http://127.0.0.1:8787/practice.html`
   - Bài tập C++: `http://127.0.0.1:8787/bai-tap.html`
   - Đấu trường: `http://127.0.0.1:8787/quiz.html`

> Dừng máy chủ nhanh bằng `stop_codeskill.bat` (hoặc `Ctrl + C` trong terminal).

---

## 2. Gửi link Demo Online miễn phí (GitHub Pages + Cloudflare Tunnel)

Giao diện tĩnh, lộ trình lý thuyết, 60 đề bài `CPP-01`–`CPP-60` và bản nháp `localStorage` chạy trực tiếp trên **GitHub Pages** mà không cần thuê VPS.

Khi muốn demo **biên dịch `g++` thật & Terminal tương tác** qua link GitHub Pages:

1. Chạy máy chủ local trên máy cá nhân:
   ```bash
   python server/server.py --host 127.0.0.1 --port 8787
   ```
2. Mở một cửa sổ terminal khác, tạo đường hầm HTTPS miễn phí bằng Cloudflare Quick Tunnel:
   ```bash
   cloudflared tunnel --url http://127.0.0.1:8787
   ```
3. Lấy URL dạng `https://<ten-ngau-nhien>.trycloudflare.com` và gắn vào tham số `?api=` của link GitHub Pages:
   ```text
   https://vudan150907-beep.github.io/cse122-codeskill-team-tam-da/?api=https://<ten-ngau-nhien>.trycloudflare.com
   ```
   Cấu hình tập trung tại `assets/js/config.js` sẽ tự nhận diện `API_BASE` và chuyển sang `wss://.../api/terminal` cho Terminal tương tác.

---

## 3. Tài khoản & Dữ liệu kiểm thử

- Dữ liệu người dùng, phiên đăng nhập (`sessions` lưu hash SHA-256), lịch sử nộp bài, XP, bài viết cộng đồng và hồ sơ được lưu trong `server/codeskill.db` (tự động tạo khi khởi động).
- Kiểm thử hệ thống cục bộ:
  ```bash
  python -m py_compile server/server.py server/auth_db.py server/community_api.py server/smoke_check.py
  python server/smoke_check.py
  python server/test_auth_smoke.py
  ```

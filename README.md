# CodeSkill – Nền tảng học tập và rèn luyện kỹ năng lập trình

Bài tập lớn môn học **CSE122** – Đề tài **CodeSkill: Hệ thống hỗ trợ giảng dạy và học tập môn Lập trình cơ bản**.

## 1. Mô tả bài toán

### 1.1. Bối cảnh và vấn đề

Lập trình là môn học nền tảng của nhiều ngành, đòi hỏi sinh viên thực hành viết code thường xuyên. Trong thực tế dạy – học môn Lập trình cơ bản đang tồn tại các vấn đề:

- **P1.** Sinh viên mới viết code thường gặp nhiều lỗi cú pháp và lỗi logic nhưng không biết lỗi nằm ở đâu để sửa.
- **P2.** Giảng viên thu và chấm bài tập code thủ công tốn nhiều thời gian, khó phản hồi kịp thời cho từng sinh viên.
- **P3.** Sinh viên thiếu môi trường luyện tập có cấu trúc (trình soạn thảo code, bộ test, phản hồi kết quả) ngay trên trình duyệt.
- **P4.** Sinh viên chưa có kênh gợi ý thuật toán và nhận giải thích cách cải thiện code.

### 1.2. Mục tiêu xây dựng hệ thống

Xây dựng **CodeSkill** – sản phẩm frontend nhiều trang, nhiều vai trò, hướng tới các mục tiêu:

- Hình thành hành trình học – dạy lập trình rõ ràng cho từng vai trò người dùng.
- Thiết kế đầy đủ giao diện cho 4 vai trò: Khách, Sinh viên, Giảng viên, Quản trị viên.
- Thể hiện các nghiệp vụ và trạng thái trên dữ liệu: bài tập, bộ test, bài nộp, kết quả chấm, chủ đề, ngôn ngữ.
- Trực quan hóa việc học bằng ít nhất 3 cách truyền đạt kiến thức: trình soạn thảo tô màu cú pháp, chạy test từng ca đạt/không đạt, giải thích từng dòng code (kèm mô phỏng luồng chạy).
- Sử dụng dữ liệu giả lập qua mock API / JSON / LocalStorage (không bắt buộc backend thật).
- Tổ chức làm việc nhóm theo quy trình Git/GitHub (nhánh, commit, pull request) và Trello.

### 1.3. Đối tượng sử dụng và nhu cầu chính

| Vai trò | Nhu cầu chính |
|---|---|
| **Khách** | Xem công khai giới thiệu khóa học, thư viện bài tập mẫu và đề xuất chủ đề. |
| **Sinh viên** | Viết và nộp code, chạy test, xem kết quả, học giải thích từng dòng, theo dõi tiến độ. |
| **Giảng viên** | Xây dựng bài tập và bộ test, chấm bài, quản lý lớp, theo dõi tiến độ sinh viên. |
| **Quản trị viên** | Quản lý tài khoản, ngôn ngữ/chủ đề, cấu hình hệ thống và duyệt nội dung. |

### 1.4. Giải pháp tổng quát

CodeSkill hướng tới một hệ thống hỗ trợ giảng dạy và học tập Lập trình cơ bản trên trình duyệt:

- **Với sinh viên:** môi trường luyện tập có cấu trúc gồm trình soạn thảo code có tô màu cú pháp, nộp bài và chạy test tự động, xem kết quả từng ca test, đọc giải thích từng dòng code và làm trắc nghiệm thuật toán.
- **Với giảng viên:** công cụ dựng bài giảng, bài tập, bộ test, đáp án mẫu; chấm bài và theo dõi năng lực lớp.
- **Với quản trị viên:** quản lý tài khoản, ngôn ngữ, chủ đề và cấu hình hệ thống.
- **Về kỹ thuật:** phát triển frontend nhiều trang theo vai trò bằng HTML/CSS/JavaScript; dữ liệu mô phỏng qua mock API/JSON/LocalStorage; tổ chức mã nguồn trên GitHub theo nhánh và pull request.

## 2. Công nghệ sử dụng

Các công nghệ đang được sử dụng thực tế trong mã nguồn hiện có:

| Công nghệ | Vai trò trong dự án |
|---|---|
| **HTML5** | Cấu trúc 7 trang của website, thẻ ngữ nghĩa, thuộc tính hỗ trợ tiếp cận (ARIA). |
| **CSS3** | Biến CSS (design tokens) dùng chung, Flexbox, Grid, media query responsive, hiệu ứng `@keyframes`, `prefers-reduced-motion`. |
| **JavaScript (thuần, không framework)** | Xử lý sự kiện DOM, kiểm tra dữ liệu biểu mẫu, hiệu ứng gõ code, engine Quiz, chấm bài tập JavaScript, điều khiển trình soạn thảo và trạng thái UI. |
| **Web Storage (`sessionStorage`, `localStorage`)** | Lưu phiên đăng nhập demo (`sessionStorage`) và dữ liệu theo tài khoản như ghi nhớ đăng nhập, code nháp, kết quả quiz/bài tập (`localStorage`); không lưu mật khẩu. |
| **Monaco Editor + CodeMirror 5** | Trình soạn thảo code C++ trong trang Luyện code, đóng gói offline trong `assets/vendor/` (Monaco có fallback CodeMirror 5). |
| **Python (`server/server.py`)** | Server tĩnh kèm API biên dịch/thực thi C++ thật bằng `g++` cục bộ (`/api/health`, `/api/run`) cho trang Luyện code. Khi chạy trên host tĩnh không có server, trang tự chuyển sang Judge0 CE công khai. |
| **Google Fonts** | Font Be Vietnam Pro, Inter, JetBrains Mono. |
| **SVG nội tuyến (inline SVG)** | Biểu tượng thương hiệu, icon điều hướng, cảnh báo; favicon dạng data URI. |
| **Figma** | Nguồn thiết kế giao diện tham chiếu (xem thư mục `design/`). |
| **Git / GitHub** | Quản lý mã nguồn theo nhánh, commit theo Conventional Commits và pull request. |

> Ghi chú: phần xác thực đăng nhập là mô phỏng phía client (demo), chưa có backend hay cơ sở dữ liệu thật. Quiz và Bài tập chấm ngay trên trình duyệt; Bài tập chỉ chấm JavaScript, phần Python là lời giải tham khảo.

## 3. Cấu trúc dự án

```text
cse122-codeskill-team-tam-da/
├── README.md                     # Mô tả đề tài, công nghệ, cấu trúc, tiến độ
├── index.html                    # Điều hướng theo phiên: có phiên → home.html, chưa có → login.html
├── login.html                    # Đăng nhập (4 vai trò demo)
├── home.html                     # Trang chủ + Tra cứu nhanh (18 ví dụ C++)
├── theory.html                   # Lộ trình lý thuyết (6 chương, 30 bài đọc)
├── practice.html                 # Luyện code C++ (Monaco/CodeMirror, biên dịch thật)
├── quiz.html                     # Quiz Arena (18 câu hỏi, 3 chế độ)
├── bai-tap.html                  # Ngân hàng Bài tập (8 bài, live judge JavaScript)
├── assets/
│   ├── css/                      # base, home, login, theory, quick-ref, practice, quiz-baitap
│   ├── js/                       # auth-service, login, home, theory/(app + ch1..ch6), practice, quiz, baitap, ...
│   ├── vendor/                   # Monaco + CodeMirror 5 offline
│   └── data, icons, images       # Tệp placeholder tài nguyên dùng chung
├── server/
│   └── server.py                 # Server tĩnh + API /api/health, /api/run (g++ thật)
├── design/                       # Tài liệu và hình ảnh thiết kế Figma
│   ├── figma-link.txt            # Link file Figma và node thiết kế
│   ├── login-design.png          # Mockup trang đăng nhập (1440×900)
│   └── system-states-design.png  # Bộ 8 trạng thái giao diện hệ thống
├── docs/                         # Khung tài liệu dự án (project-proposal, screen-list, team-assignment)
└── pages/                        # Tệp khung cho màn hình vai trò khác (chưa có nội dung)
    ├── guest-home.html
    ├── student-roadmap.html
    ├── lecturer-dashboard.html
    └── admin-dashboard.html
```

Hướng dẫn chạy:

```bash
# Cách 1 — server đầy đủ (trang Luyện code biên dịch C++ thật bằng g++ cục bộ)
python server/server.py --port 8787
# Truy cập: http://127.0.0.1:8787/  (index.html tự chuyển về login.html khi chưa đăng nhập)

# Cách 2 — chỉ host tĩnh (không có API biên dịch cục bộ)
python -m http.server 5500
# Truy cập: http://localhost:5500/login.html
# Trang Luyện code tự chuyển sang Judge0 CE công khai; Quiz và Bài tập vẫn chấm phía trình duyệt.
```

Tài khoản demo được khai báo trong `assets/js/auth-service.js` (mật khẩu demo: `123456`).

## 4. Giao diện thiết kế

Giao diện CodeSkill được thiết kế trên **Figma** (`cse122-CodeSkill-teamTamDa`) và xuất thành hình ảnh lưu trong thư mục [`design/`](design/):

| Hình ảnh | Nội dung |
|---|---|
| [`design/login-design.png`](design/login-design.png) | Mockup desktop 1440×900 của trang đăng nhập (node 4:4). |
| [`design/system-states-design.png`](design/system-states-design.png) | Bộ 8 trạng thái giao diện bắt buộc: Đang tải, Rỗng, Thành công, Lỗi, Đang chờ, Bị từ chối, Hoàn thành, Lưu trữ/Vô hiệu hóa (node 3:293). |

Thông tin link Figma và node tham chiếu: [`design/figma-link.txt`](design/figma-link.txt).

![Thiết kế trang đăng nhập CodeSkill](design/login-design.png)

![Bộ 8 trạng thái giao diện hệ thống](design/system-states-design.png)

## 5. Tiến độ dự án

### Đã triển khai

- **Khung website thống nhất (dùng chung cho cả 7 trang):** kiểm soát phiên đăng nhập (chưa đăng nhập tự chuyển về `login.html`), header với menu 5 mục (Lộ trình, Tra cứu nhanh, Luyện code, Quiz, Bài tập), chip người dùng theo phiên thật, đăng xuất, menu burger trên mobile, nền Matrix, footer, toast; design tokens chung trong `assets/css/base.css`.
- **Giao diện đăng nhập** (`login.html`, `assets/js/validation.js`, `assets/js/auth-service.js`, `assets/js/terminal-type.js`, `assets/js/login.js`, `assets/css/login.css`):
  - Bố cục hai cột theo thiết kế Figma: panel giới thiệu bên trái (tiêu đề, khẩu hiệu, khung terminal gõ code tự động) và thẻ đăng nhập bên phải.
  - Chọn vai trò đăng nhập: Sinh viên, Giảng viên, Khách, Quản trị (hỗ trợ bàn phím và ARIA).
  - Biểu mẫu đăng nhập gồm email/mã sinh viên, mật khẩu, hiện/ẩn mật khẩu, "Ghi nhớ đăng nhập".
  - Kiểm tra dữ liệu phía client: bắt buộc nhập, định dạng email, độ dài tài khoản/mật khẩu.
  - Trạng thái giao diện: đang tải (spinner, khóa điều khiển), thông báo lỗi theo trường, cảnh báo lỗi/thành công, toast.
  - Xác thực demo phía client với 4 vai trò; lưu phiên trong `sessionStorage`, ghi nhớ danh tính trong `localStorage` (không lưu mật khẩu).
  - Responsive cho tablet/mobile và tôn trọng `prefers-reduced-motion`.
  - Các liên kết "Quên mật khẩu?" và "Đăng ký ngay" hiện chỉ hiển thị thông báo, chưa có chức năng nghiệp vụ.
- **Trang chủ & Tra cứu nhanh** (`home.html`, `assets/js/home.js`, `assets/js/quick-ref.js`, `assets/js/quick-ref-data.js`): hero với hiệu ứng gõ code, 18 ví dụ C++ chia 6 nhóm kiến thức, tìm kiếm/lọc theo nhóm, đánh dấu ví dụ yêu thích.
- **Lộ trình lý thuyết** (`theory.html`, `assets/js/theory/app.js`, `assets/js/theory/ch1.js` … `ch6.js`): 6 chương, 30 bài đọc gồm lý thuyết, ví dụ, lỗi thường gặp và thực hành.
- **Luyện code** (`practice.html`, `assets/js/practice.js`, `assets/vendor/`, `server/server.py`): trình soạn thảo C++ (Monaco, fallback CodeMirror 5), ô nhập Input riêng, biên dịch và thực thi thật (server `g++` cục bộ hoặc Judge0 CE công khai khi host tĩnh), trạng thái Thành công / Lỗi biên dịch / Lỗi thực thi / Quá thời gian / Đã dừng.
- **Quiz Arena** (`quiz.html`, `assets/js/quiz.js`, `assets/js/quiz-data.js`): 18 câu hỏi trộn Python, JavaScript, C/C++, SQL & Web; 3 chế độ (Full Run 18 câu, Speed Blitz 10 câu, Focus theo ngôn ngữ); đồng hồ 25 giây/câu, gợi ý, trợ giúp 50:50, phím tắt 1–4 / A–D / Enter, màn kết quả, xem lại lời giải, đấu lại câu sai; kỷ lục/XP lưu riêng theo tài khoản trong `localStorage`.
- **Ngân hàng Bài tập** (`bai-tap.html`, `assets/js/baitap.js`, `assets/js/baitap-data.js`): 8 bài, lọc độ khó/chủ đề/tìm kiếm; đề bài, ràng buộc, bộ test mẫu, gợi ý từng bước, lời giải tham khảo JavaScript/Python; chạy test mẫu và nộp bài chấm 5 test (3 mẫu + 2 ẩn) bằng cách thực thi trực tiếp hàm JavaScript trong trình duyệt; lưu code nháp và trạng thái từng bài theo tài khoản.
- **Tài liệu và thiết kế:** README mô tả đề tài; thư mục `design/` chứa ảnh mockup trang đăng nhập, bộ trạng thái giao diện và link Figma; thư mục `docs/` là khung tài liệu dự án.

### Chưa có trong repository

- Các màn hình theo vai trò Khách / Giảng viên / Quản trị viên (`pages/guest-home.html`, `pages/student-roadmap.html`, `pages/lecturer-dashboard.html`, `pages/admin-dashboard.html` hiện là tệp khung chưa có nội dung), hồ sơ cá nhân.
- Chức năng đăng ký, quên mật khẩu và đăng nhập bằng API thật; backend, cơ sở dữ liệu và mock API / `db.json`.
- Giới hạn hiện tại của Quiz và Bài tập: chấm hoàn toàn phía client (đáp án và bộ test nằm trong mã JavaScript phía client, không phải sandbox máy chủ); Bài tập chỉ chấm JavaScript, phần Python là lời giải tham khảo; kết quả học tập lưu trong `localStorage` theo tài khoản, không đồng bộ giữa các thiết bị.

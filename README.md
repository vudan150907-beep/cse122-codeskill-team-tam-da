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
| **HTML5** | Cấu trúc trang đăng nhập, thẻ ngữ nghĩa, thuộc tính hỗ trợ tiếp cận (ARIA). |
| **CSS3** | Biến CSS (design tokens), Flexbox, Grid, media query responsive, hiệu ứng `@keyframes`, `prefers-reduced-motion`. |
| **JavaScript (thuần, không framework)** | Xử lý sự kiện DOM, kiểm tra dữ liệu biểu mẫu, hiệu ứng gõ code, điều khiển trạng thái UI. |
| **Web Storage (`sessionStorage`, `localStorage`)** | Lưu phiên đăng nhập demo và thông tin "Ghi nhớ đăng nhập" (không lưu mật khẩu). |
| **Google Fonts** | Font Be Vietnam Pro, Inter, JetBrains Mono. |
| **SVG nội tuyến (inline SVG)** | Biểu tượng thương hiệu, con mắt mật khẩu, cảnh báo; favicon dạng data URI. |
| **Figma** | Nguồn thiết kế giao diện tham chiếu (xem thư mục `design/`). |
| **Git / GitHub** | Quản lý mã nguồn theo nhánh, commit theo Conventional Commits và pull request. |

> Ghi chú: phiên bản hiện tại là frontend tĩnh; phần xác thực đăng nhập là mô phỏng phía client (demo), chưa có backend, cơ sở dữ liệu hay API thật.

## 3. Cấu trúc dự án

```text
cse122-codeskill-team-tam-da/
├── README.md                     # Mô tả đề tài, công nghệ, cấu trúc, tiến độ
├── docs/                         # Khung tài liệu dự án (project-proposal, screen-list, team-assignment)
├── design/                       # Tài liệu và hình ảnh thiết kế Figma
│   ├── figma-link.txt            # Link file Figma và node thiết kế
│   ├── login-design.png          # Mockup trang đăng nhập (1440×900)
│   └── system-states-design.png  # Bộ 8 trạng thái giao diện hệ thống
├── pages/
│   ├── login.html                # Trang đăng nhập (đã triển khai)
│   ├── guest-home.html           # Tệp khung (chưa có nội dung)
│   ├── student-roadmap.html      # Tệp khung (chưa có nội dung)
│   ├── lecturer-dashboard.html   # Tệp khung (chưa có nội dung)
│   └── admin-dashboard.html      # Tệp khung (chưa có nội dung)
├── css/
│   ├── base.css                  # Token, reset, header, toast dùng chung
│   ├── login.css                 # Bố cục, thành phần và responsive trang đăng nhập
│   ├── style.css                 # Tệp khung
│   └── responsive.css            # Tệp khung
├── js/
│   ├── validation.js             # Kiểm tra dữ liệu đăng nhập (thuần logic)
│   ├── auth-service.js           # Tầng xác thực demo + lưu phiên
│   ├── terminal-type.js          # Hiệu ứng gõ code ở panel giới thiệu
│   ├── login.js                  # Điều khiển UI và luồng đăng nhập
│   ├── main.js                   # Tệp khung
│   └── api.js                    # Tệp khung
└── assets/                       # Nơi quy ước lưu tài nguyên dùng chung (images, icons, data)
```

Hướng dẫn chạy thử nhanh giao diện đăng nhập: mở trực tiếp `pages/login.html` bằng trình duyệt hoặc chạy server tĩnh tại thư mục gốc dự án:

```bash
python -m http.server 5500
# Truy cập: http://localhost:5500/pages/login.html
```

Tài khoản demo được khai báo trong `js/auth-service.js` (mật khẩu demo: `123456`).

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

### Đã triển khai (phạm vi Mốc 2)

- **Giao diện đăng nhập** (`pages/login.html`, `css/base.css`, `css/login.css`, `js/validation.js`, `js/auth-service.js`, `js/terminal-type.js`, `js/login.js`):
  - Bố cục hai cột theo thiết kế Figma: panel giới thiệu bên trái (tiêu đề, khẩu hiệu, khung terminal gõ code tự động) và thẻ đăng nhập bên phải.
  - Chọn vai trò đăng nhập: Sinh viên, Giảng viên, Khách, Quản trị (hỗ trợ bàn phím và ARIA).
  - Biểu mẫu đăng nhập gồm email/mã sinh viên, mật khẩu, hiện/ẩn mật khẩu, "Ghi nhớ đăng nhập".
  - Kiểm tra dữ liệu phía client: bắt buộc nhập, định dạng email, độ dài tài khoản/mật khẩu.
  - Trạng thái giao diện: đang tải (spinner, khóa điều khiển), thông báo lỗi theo trường, cảnh báo lỗi/thành công, toast.
  - Xác thực demo phía client với 4 vai trò; lưu phiên trong `sessionStorage`, ghi nhớ danh tính trong `localStorage` (không lưu mật khẩu).
  - Responsive cho tablet/mobile và tôn trọng `prefers-reduced-motion`.
  - Các liên kết "Quên mật khẩu?" và "Đăng ký ngay" hiện chỉ hiển thị thông báo, chưa có chức năng nghiệp vụ.
- **Tài liệu và thiết kế:** README mô tả đề tài; thư mục `design/` chứa ảnh mockup trang đăng nhập, bộ trạng thái giao diện và link Figma.

### Chưa có trong repository (ngoài phạm vi đồng bộ Mốc 2)

- Các màn hình còn lại theo bảng kiểm kê của đề tài: trang chủ, lộ trình học, bài đọc/bài giảng, bài tập thực hành, hồ sơ cá nhân, cùng các màn hình theo vai trò Khách/Sinh viên/Giảng viên/Quản trị viên.
- Lưu ý: sau khi xác thực thành công, `js/login.js` điều hướng tới `home.html`; tệp này chưa được đưa vào repository trong phạm vi Mốc 2.
- Chức năng đăng ký, quên mật khẩu và đăng nhập bằng API thật.
- Backend, cơ sở dữ liệu và mock API / `db.json`.

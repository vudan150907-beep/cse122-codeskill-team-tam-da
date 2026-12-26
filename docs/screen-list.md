# CodeSkill – Kiểm kê màn hình

**Nhóm Tam Đa · CSE122 · 20/12/2026 · main · 5358e83**  
[GitHub nhóm Tam Đa](https://github.com/vudan150907-beep/cse122-codeskill-team-tam-da) · [Đề xuất dự án](./project-proposal.md) · [Phân công nhóm](./team-assignment.md)

## 1. Danh sách trang

Nhóm có 6 trang nội dung, 1 tệp điều hướng và dự kiến bổ sung 1 màn hình tiến độ. “Có mã” ghi nhận phần đã triển khai trong kho. Nhóm cần chạy thử trước khi xác nhận nghiệm thu.

| Mã | Màn hình | Tệp | Nhiệm vụ của người học | Thao tác và trạng thái | Phụ trách | Tiến độ |
|---|---|---|---|---|---|---|
| NAV | Điều hướng | `index.html` | Mở website | Đọc phiên, chuyển đến đăng nhập hoặc trang chủ | Đan | Có mã |
| S01 | Đăng nhập | `login.html` | Chọn tài khoản demo và đăng nhập | Kiểm tra biểu mẫu, tạo phiên, báo lỗi | Đan | Có mã |
| S02 | Trang chủ | `home.html` | Chọn nội dung học và tra cứu ví dụ | Đọc, tìm kiếm, lọc, hiển thị khi không có kết quả | Đan | Có mã |
| S03 | Lý thuyết | `theory.html` | Chọn chương, đọc bài và ví dụ | Đọc, chuyển bài | Đan | Có mã |
| S04 | Luyện code | `practice.html` | Viết C++, nhập dữ liệu, chạy chương trình | Tạo và sửa nháp, chờ, xem kết quả hoặc lỗi | Đan | Có mã gọi API, cần thử trên máy demo |
| S05 | Quiz | `quiz.html` | Chọn chế độ, trả lời và xem lại | Đọc câu hỏi, ghi kết quả, hết giờ, hoàn thành | Đan | Có mã |
| S06 | Bài tập | `pages/bai-tap.html` | Lọc đề, làm bài, xem gợi ý và nộp | Đọc đề, tạo và sửa nháp, lưu trạng thái | Đức | Cần hoàn thiện đường dẫn và tích hợp |
| S07 | Tiến độ sinh viên | Chưa chốt tên tệp | Xem số bài đã nộp và kết quả Quiz | Đọc dữ liệu đúng tài khoản, xử lý khi chưa có dữ liệu | Cương | Dự kiến |

## 2. Các vùng nằm trong trang

| Trang | Vùng chức năng | Cách sử dụng |
|---|---|---|
| S02, S04 | Tra cứu nhanh | Tìm ví dụ theo từ khóa hoặc nhóm kiến thức, đọc giải thích và sao chép mã |
| S06 | `#view-list` | Tìm kiếm và lọc 16 bài theo ngôn ngữ, độ khó, chủ đề |
| S06 | `#view-workspace` | Đọc đề, mở gợi ý, xem lời giải, đổi ngôn ngữ và sửa mã mẫu |
| S06 | `#bt-results` | Xem lỗi cấu trúc hoặc đối chiếu đầu vào và đầu ra mong đợi |
| S06 | `#account-modal` | Chuyển tài khoản demo để kiểm tra nháp và trạng thái riêng |

Các vùng trên được tính trong trang chứa chúng. Danh sách giao diện quay OBS sẽ căn cứ vào phạm vi được duyệt.

## 3. Kịch bản kiểm tra trước khi bàn giao

| Màn hình | Thao tác | Kết quả cần đạt |
|---|---|---|
| NAV, S01 | Mở khi chưa có phiên, nhập sai, đăng nhập đúng rồi đăng xuất | Chuyển trang đúng và hiển thị lỗi ở trường tương ứng |
| S02, S03 | Tìm từ không có kết quả rồi chọn một chương | Hiện trạng thái rỗng và chuyển đúng nội dung |
| S04 | Chạy chương trình in 5, sau đó thử mã thiếu dấu ngoặc | Hiển thị đầu ra hoặc lỗi tương ứng |
| S05 | Làm quiz, xem lại câu sai rồi làm lại | Điểm khớp đáp án, lưu đúng tài khoản |
| S06 | Mở từ menu, lọc lần lượt C++, Java và Python | Tải đủ CSS, JS và hiển thị lần lượt 10, 3, 3 bài |
| S06 | Nộp mã rỗng, sau đó thử bài cộng 2 và 3 nhưng luôn in 0 | Báo mã rỗng. Không ghi nhận lời giải sai là giải đúng |
| S06, S07 | A nộp cùng bài hai lần, tải lại trang rồi chuyển sang B | A được tính một bài đã nộp, B không thấy dữ liệu của A |
| Toàn bộ | Thử trên điện thoại và máy tính | Menu, biểu mẫu, vùng mã và bảng kết quả dùng được |

## 4. Phạm vi cần xác nhận thêm theo đề gốc

- **Khách** cần trang tổng quan công khai, đề mẫu và góp ý chủ đề.
- **Giảng viên** cần tổng quan lớp, quản lý bài tập, bộ test, chấm bài và phân tích năng lực.
- **Quản trị viên** cần tổng quan, quản lý tài khoản và cấu hình bài tập.
- **Màn hình dùng chung** cần đối chiếu đăng ký, quên mật khẩu, hồ sơ, cài đặt, thông báo, lỗi 403 và 404.

Nhóm chưa tính các tệp khung trong `pages/` là giao diện hoàn thành. Việc tạo, đọc, sửa và lưu trữ dữ liệu nghiệp vụ theo vai trò cần được đối chiếu với phạm vi giảng viên duyệt.

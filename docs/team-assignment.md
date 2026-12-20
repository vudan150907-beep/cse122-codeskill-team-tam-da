# CodeSkill – Phân công nhóm Tam Đa

**CSE122 · 20/12/2026 · main · 5358e83**  
[GitHub nhóm Tam Đa](https://github.com/vudan150907-beep/cse122-codeskill-team-tam-da) · [Đề xuất dự án](./project-proposal.md) · [Kiểm kê màn hình](./screen-list.md)

## 1. Phân công theo chức năng

Nhóm phân công theo 6 trang nội dung, 1 tệp điều hướng và 1 màn hình tiến độ dự kiến. Mỗi thành viên thực hiện giao diện, xử lý JavaScript, kiểm tra dữ liệu và cập nhật tài liệu liên quan đến phần mình phụ trách.

| Thành viên | Phần việc | Sản phẩm bàn giao |
|---|---|---|
| **Cương** | Tiến độ sinh viên (S07), báo cáo tiến trình nhóm, tài liệu và minh chứng | Giao diện thống kê, báo cáo tiến độ, bộ tài liệu dự án và danh sách minh chứng |
| **Đức** | Toàn bộ phần Bài tập (S06) | Ngân hàng đề, giao diện làm bài, bộ lọc, gợi ý, lời giải, kiểm tra và lưu bài nộp |
| **Đan** | Điều hướng (NAV), đăng nhập, trang chủ, tra cứu, lý thuyết, luyện code, Quiz (S01–S05) và tích hợp | Các trang chính, giao diện dùng chung, kết nối chức năng chạy C++ và bản website tích hợp |

## 2. Nhiệm vụ từng thành viên

### Cương – Tiến độ sinh viên và báo cáo nhóm

- Thiết kế giao diện hiển thị số bài đã nộp, tổng số đề và kết quả Quiz theo tài khoản. Hiển thị hướng dẫn bắt đầu khi sinh viên chưa có dữ liệu.
- Viết hàm tổng hợp theo mã bài. Một bài nộp nhiều lần chỉ tính một lần. Bản nháp chưa nộp được theo dõi riêng. Khi chưa có đề, giao diện không thực hiện phép chia cho 0.
- Đối chiếu số liệu trước và sau khi tải lại trang, chuyển tài khoản và nộp lại bài.
- Cập nhật đề xuất dự án, kiểm kê màn hình, phân công và báo cáo tiến trình nhóm. Tổng hợp công việc đã thực hiện, phần đang làm, khó khăn và minh chứng của từng thành viên.

### Đức – Ngân hàng bài tập

- Quản lý nội dung 16 bài, gồm đề bài, dữ liệu mẫu, gợi ý và lời giải tham khảo trong `assets/js/baitap-data.js`.
- Hoàn thiện `pages/bai-tap.html`, bố cục danh sách, vùng làm bài, bảng kết quả và các đường dẫn tài nguyên.
- Xử lý tìm kiếm, lọc, sửa mã mẫu, lưu nháp và trạng thái nộp trong `assets/js/baitap.js`.
- Phân biệt bài đã nộp với bài giải đúng. Phối hợp với Đan khi tích hợp chạy C++ để so sánh đầu ra và với Cương khi cung cấp dữ liệu thống kê.

### Đan – Các trang còn lại và tích hợp website

- Phụ trách `index.html`, `login.html`, `home.html`, `theory.html`, `practice.html` và `quiz.html`.
- Xử lý phiên đăng nhập demo, menu, tra cứu ví dụ, lộ trình lý thuyết, câu hỏi và kết quả Quiz.
- Tích hợp trình soạn thảo C++, ô nhập dữ liệu, chức năng chạy chương trình và thông báo lỗi.
- Kiểm tra bố cục dùng chung, điều hướng giữa các trang và hiển thị trên điện thoại. Phối hợp kết nối trang Bài tập và màn hình Tiến độ vào website.

## 3. Phối hợp và nghiệm thu

| Công việc | Người phối hợp | Điều kiện hoàn thành |
|---|---|---|
| Điều hướng | Đức và Đan | Từ trang chủ mở được bài tập, quay lại và chuyển sang Quiz, tải đủ tài nguyên |
| Dữ liệu học tập | Cả nhóm | Thống nhất cách nhận diện tài khoản, mã bài và ý nghĩa các trạng thái |
| Thống kê | Cương và Đức | Nộp lại cùng đề không tăng số bài duy nhất, dữ liệu hai người dùng tách biệt |
| Kết quả Quiz | Cương và Đan | Số liệu tổng hợp khớp dữ liệu của tài khoản đang đăng nhập |
| Bàn giao | Cả nhóm | Đối chiếu giao diện với phạm vi được duyệt, cập nhật tài liệu và minh chứng |

Mỗi thành viên cập nhật thẻ Trello, nhánh làm việc, commit và yêu cầu hợp nhất trên GitHub. Một thành viên khác xem lại thay đổi trước khi nhóm tích hợp và kiểm thử. Cương tổng hợp đường dẫn minh chứng vào báo cáo tiến trình.

Mỗi giao diện thực tế đã duyệt có một video OBS. Người phụ trách trình bày bản thiết kế, giải thích mã nguồn, thực hiện thay đổi nhỏ và chạy lại. Nhóm khai báo việc dùng AI trong `docs/ai-usage-report.md` theo yêu cầu học phần, gồm nội dung được hỗ trợ, phần tự chỉnh sửa và cách kiểm chứng.

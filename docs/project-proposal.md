# CodeSkill – Đề xuất dự án

**Nhóm Tam Đa · CSE122 – Phát triển ứng dụng web cơ bản**  
[GitHub nhóm Tam Đa](https://github.com/vudan150907-beep/cse122-codeskill-team-tam-da) · [Kiểm kê màn hình](./screen-list.md) · [Phân công nhóm](./team-assignment.md)

## 1. Bài toán

Khi học lập trình cơ bản, sinh viên thường phải chuyển giữa tài liệu lý thuyết, ví dụ và trình soạn thảo. Khi chương trình cho kết quả sai, người học cần xem lại dữ liệu đầu vào, dự đoán đầu ra và tìm bước xử lý chưa đúng. Việc theo dõi các bài đã luyện cũng khó hơn nếu kết quả nằm rải rác ở nhiều nơi.

Nhóm Tam Đa xây dựng CodeSkill để sinh viên có thể đọc lý thuyết, tra cứu ví dụ, luyện viết C++, làm bài tập và ôn kiến thức bằng trắc nghiệm trên cùng một website.

## 2. Mục tiêu và phạm vi

- Giúp sinh viên tra cứu cú pháp và thực hành ngay sau khi đọc một chủ đề.
- Cho phép người học nhập dữ liệu, xem đầu ra và đọc thông báo lỗi khi luyện C++.
- Tổ chức bài tập theo chủ đề, độ khó và ngôn ngữ. Lưu bản nháp để sinh viên có thể tiếp tục làm bài.
- Tổng hợp tiến độ theo từng tài khoản, tách số bài đã nộp khỏi kết quả trắc nghiệm.

Bản triển khai tập trung vào sinh viên. Nhóm có 6 trang nội dung, 1 tệp điều hướng và dự kiến bổ sung 1 màn hình tiến độ. Mốc mã nguồn dùng để lập tài liệu là [main tại 5358e83](https://github.com/vudan150907-beep/cse122-codeskill-team-tam-da/tree/5358e83a3dda87960ed202ecebc8f9d07b7bf7b3), ngày 20/12/2026.

## 3. Cách sử dụng

Sinh viên đăng nhập bằng tài khoản demo và chọn nội dung trên trang chủ. Ví dụ, khi học vòng lặp, sinh viên có thể đọc bài lý thuyết, tra cứu một đoạn mã C++, thay đổi dữ liệu đầu vào ở trang Luyện code, sau đó chọn bài tập cùng chủ đề. Khi gặp khó khăn, sinh viên mở gợi ý hoặc xem lời giải tham khảo. Phần Quiz giúp người học ôn lại kiến thức và xem các câu trả lời sai.

| Chức năng | Nội dung hiện có trong mã nguồn | Phần cần hoàn thiện |
|---|---|---|
| Đăng nhập và trang chủ | Phiên demo, điều hướng, tra cứu ví dụ | Kiểm tra chuyển trang và đăng xuất |
| Lý thuyết | Nội dung theo chương và bài học | Kiểm tra liên kết giữa bài đọc và phần thực hành |
| Luyện code | Trình soạn thảo C++, ô nhập dữ liệu, vùng kết quả và xử lý lỗi | Chạy thử trên máy trình bày, kiểm tra khi mất kết nối |
| Quiz | Chọn chế độ, trả lời câu hỏi và xem kết quả | Đối chiếu điểm sau khi làm lại và đổi tài khoản |
| Bài tập | Dữ liệu gồm 10 bài C++, 3 bài Java và 3 bài Python. Có bộ lọc, gợi ý, lời giải, lưu nháp và kiểm tra cấu trúc | Sửa liên kết tài nguyên, đồng bộ tài khoản và bổ sung so sánh đầu ra từng ca |
| Tiến độ | Trang Bài tập có thống kê riêng | Xây dựng màn hình tổng hợp bài đã nộp và kết quả Quiz |

## 4. Công nghệ và dữ liệu

HTML tạo cấu trúc trang, CSS xử lý bố cục và giao diện theo kích thước màn hình. JavaScript xử lý biểu mẫu, bộ lọc, sự kiện, hiển thị nội dung và lưu trạng thái. Dữ liệu ví dụ, bài tập và câu hỏi nằm trong các tệp JavaScript thuộc `assets/js/`.

Phiên đăng nhập demo sử dụng `sessionStorage`. Bản nháp và một số kết quả học tập được lưu bằng `localStorage` trên trình duyệt. Nhóm cần thống nhất mã tài khoản giữa các trang trước khi tổng hợp tiến độ. Dữ liệu chưa đồng bộ giữa các thiết bị.

Trang Luyện code sử dụng Monaco Editor, có CodeMirror 5 dự phòng. Mã phía trình duyệt hỗ trợ gọi máy chủ Python dùng g++ hoặc dịch vụ Judge0 CE khi máy chủ cục bộ không khả dụng. Khả năng chạy C++ phụ thuộc môi trường và kết nối. Trang Bài tập hiện kiểm tra cấu trúc cơ bản và hiển thị đầu ra mong đợi để người học tự đối chiếu. Trạng thái đã nộp chưa chứng minh thuật toán đúng.

## 5. Cách giúp sinh viên hiểu bài

| Cách học | Nơi áp dụng | Lợi ích |
|---|---|---|
| Tô màu cú pháp và đánh số dòng | Luyện code | Dễ nhận biết từ khóa, chuỗi, chú thích và tìm dòng báo lỗi |
| Đối chiếu đầu vào với đầu ra mẫu | Bài tập | Người học dự đoán kết quả rồi so với ví dụ để phát hiện sai lệch |
| Đọc ví dụ, gợi ý và lời giải | Tra cứu nhanh, Lý thuyết, Bài tập | Có thể thử từng gợi ý trước khi xem toàn bộ lời giải |

Nhóm dự kiến bổ sung kết quả đạt hoặc chưa đạt cho từng ca sau khi chạy chương trình, cùng chú thích từng dòng và độ phức tạp cho các lời giải mẫu.

## 6. Điều kiện hoàn thiện

Nhóm sẽ kiểm tra điều hướng, biểu mẫu, dữ liệu trống, lỗi kết nối, khả năng sử dụng bằng bàn phím và hiển thị trên máy tính, điện thoại. Mỗi thành viên phụ trách một luồng có giao diện, JavaScript và dữ liệu. Nhóm cập nhật nhiệm vụ trên Trello, gửi yêu cầu hợp nhất trên GitHub và quay video OBS cho từng giao diện được duyệt.

Đề gốc còn yêu cầu các luồng dành cho khách, giảng viên và quản trị viên, các thao tác quản lý dữ liệu và màn hình dùng chung. Nhóm cần thống nhất với giảng viên trước khi thu hẹp phạm vi. Các nội dung còn thiếu được ghi trong bảng kiểm kê.

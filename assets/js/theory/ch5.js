/* ============================================================
   Chương 5 — Kiểu mảng
   Nội dung biên soạn từ tài liệu học phần Nhập môn lập trình (K67), Chương 5
   ============================================================ */
window.THEORY_CHAPTERS = (window.THEORY_CHAPTERS || []).concat([
  {
    id: 'c5',
    num: 5,
    title: 'Kiểu mảng',
    short: 'Kiểu mảng',
    desc: 'Mảng một chiều và mảng hai chiều, truyền mảng vào hàm, các bài toán đếm – tìm kiếm – chèn – xóa – sắp xếp và tìm kiếm tuần tự, tìm kiếm nhị phân.',
    objectives: [
      'Hiểu khái niệm mảng, cách khai báo, cấp phát bộ nhớ, truy cập theo chỉ số và nhập/xuất mảng.',
      'Khai báo và xử lý được mảng hai chiều, ma trận: nhập, xuất, cộng, nhân, tam giác trên/dưới.',
      'Truyền mảng vào hàm và giải quyết bài toán đếm, tìm max/min, tìm kiếm phần tử trong mảng.',
      'Thực hiện chèn, xóa phần tử và sắp xếp mảng bằng thuật toán lựa chọn, nổi bọt; nắm ý tưởng các thuật toán sắp xếp khác.',
      'Cài đặt và phân biệt tìm kiếm tuần tự, tìm kiếm nhị phân; vận dụng vào bài tập tổng hợp.'
    ],
    readings: [
      /* ===================== BÀI 1 ===================== */
      {
        id: 'c5-r1',
        num: 1,
        title: 'Mảng một chiều: khái niệm, khai báo, truy cập và nhập xuất',
        desc: 'Khái niệm kiểu mảng, khai báo mảng một chiều, cách bộ nhớ được cấp phát, chỉ số từ 0, khởi tạo giá trị và các khuôn mẫu nhập xuất dữ liệu cho mảng.',
        minutes: 35,
        keywords: ['mảng một chiều', 'chỉ số', 'khai báo mảng', 'khởi tạo mảng', 'nhập xuất mảng'],
        objectives: [
          'Nêu được khái niệm kiểu mảng và ý nghĩa tên mảng, chỉ số phần tử.',
          'Khai báo và tính được kích thước bộ nhớ của mảng một chiều.',
          'Truy cập, khởi tạo giá trị và nhập/xuất các phần tử của mảng bằng vòng lặp for.',
          'Nhận biết nguy hiểm của việc truy cập vượt quá giới hạn mảng.'
        ],
        theory: [
          { t: 'h3', x: 'Khái niệm mảng' },
          { t: 'p', x: '<b class="rd-key">Kiểu mảng</b> là một kiểu dữ liệu gồm:' },
          { t: 'ul', items: [
            'Một số <b>hữu hạn</b> thành phần.',
            'Các thành phần có <b>cùng một kiểu</b> — gọi là kiểu cơ sở hay kiểu thành phần.'
          ] },
          { t: 'p', x: 'Mỗi phần tử của mảng được tham khảo thông qua <b>tên mảng</b> và <b>chỉ số</b> của phần tử trong mảng: <code>Tên_mảng[Chỉ_số_phần_tử]</code>.' },
          { t: 'h3', x: 'Khai báo mảng' },
          { t: 'code', lang: 'cpp', code: 'Kiểu_dữ_liệu Tên_mảng [Kích_thước];' },
          { t: 'ul', items: [
            '<b>Kiểu_dữ_liệu</b>: kiểu của các phần tử trong mảng (nguyên, thực, ký tự, chuỗi, …).',
            '<b>Tên_mảng</b>: tên của mảng.',
            '<b>Kích_thước</b>: số phần tử trong mảng.'
          ] },
          { t: 'code', lang: 'cpp', code: 'int diemThi[50];   // Khai bao mang 50 phan tu kieu so nguyen\ndouble A[100];      // Mang 100 phan tu kieu so thuc' },
          { t: 'h3', x: 'Cấp phát bộ nhớ và truy cập' },
          { t: 'p', x: 'Các phần tử trong mảng được cấp phát các <b>ô nhớ kế tiếp nhau</b> trong bộ nhớ; kích thước của mảng bằng kích thước một phần tử nhân với số phần tử. Ví dụ <code>int A[10];</code> gồm A[0], A[1], …, A[9], kích thước 10 × 4 = 40 bytes.' },
          { t: 'p', x: 'Biến mảng lưu trữ địa chỉ ô nhớ đầu tiên trong vùng nhớ được cấp phát. C++ đánh chỉ số các phần tử <b class="rd-key">bắt đầu từ 0</b>, nên mảng <code>int A[10]</code> có các phần tử hợp lệ từ <code>A[0]</code> đến <code>A[9]</code>.' },
          { t: 'code', lang: 'cpp', code: 'int A[10];\nA[0] = 10;\nA[1] = 15;\nA[4] = 7;\nint N = A[1] + A[4];          // N = 15 + 7 = 22\nfor (int i = 0; i < 10; i++)\n    A[i] = 2 * i;             // A = 0, 2, 4, ..., 18' },
          {
            t: 'callout',
            title: 'C++ không kiểm tra vượt giới hạn mảng',
            x: 'Khi truy cập chỉ số ngoài phạm vi (ví dụ <code>A[5]</code> với <code>int A[3]</code>), trình biên dịch <b>không báo lỗi</b> nhưng chương trình đọc/ghi sang vùng nhớ khác, gây kết quả sai hoặc treo. Luôn kiểm soát chỉ số trong khoảng <code>0 … số_phần_tử − 1</code>.'
          },
          { t: 'h3', x: 'Khởi tạo giá trị cho mảng' },
          { t: 'p', x: 'Các phần tử có thể được khởi tạo ngay khi khai báo bằng danh sách trong cặp ngoặc nhọn:' },
          { t: 'code', lang: 'cpp', code: 'int a[4] = {1, 4, 6, 2};\nint b[2][3] = { {1, 2, 3}, {4, 5, 6} };\nint t[3][4] = {\n    {1, 2, 3, 4},\n    {5, 6, 7, 8},\n    {9, 10, 11, 12},\n};' },
          { t: 'ul', items: [
            'Số lượng giá trị khởi tạo <b>không được lớn hơn</b> số phần tử của mảng.',
            'Nếu số lượng giá trị khởi tạo nhỏ hơn, các phần tử còn lại được khởi tạo giá trị <b>0</b>. Ví dụ <code>int A[3][4] = { {1}, {4,5} };</code> → A[0][0] = 1, A[1][0] = 4, A[1][1] = 5, còn lại bằng 0.',
            '<code>int B[3][4] = { };</code> → tất cả phần tử đều mang giá trị 0.',
            'Có thể xác định kích thước mảng thông qua số giá trị khởi tạo nếu để trống kích thước mảng: <code>int A[] = {2, 4, 6, 8, 10, 12, 14, 16};</code> (8 phần tử); <code>int B[][3] = {2, 4, 6, 8, 10, 12};</code> (2 hàng, 3 cột).'
          ] },
          { t: 'h3', x: 'Nhập/xuất dữ liệu cho mảng' },
          { t: 'p', x: 'Nhập một phần tử: <code>cin &gt;&gt; Table[2];</code> (phần tử thứ 3). Nhập cả mảng dùng vòng lặp for, nên in kèm chỉ số để dễ theo dõi:' },
          { t: 'code', lang: 'cpp', code: 'for (int i = 0; i < 10; i++) {\n    cout << "Table[" << i << "] = ";\n    cin >> Table[i];\n}' },
          { t: 'p', x: 'Nếu số phần tử của mảng chỉ được biết tại thời điểm chạy chương trình (nhưng biết số phần tử tối đa): khai báo mảng với <b>kích thước tối đa</b> và dùng một biến nguyên lưu <b>số phần tử thực sự</b> của mảng. Ví dụ nhập mảng không quá 100 số thực:' },
          { t: 'code', lang: 'cpp', code: 'double A[1000];\nint n;\ndo {\n    cout << "Cho biet so phan tu cua mang: ";\n    cin >> n;\n} while (n > 100 || n <= 0);\nfor (int i = 0; i < n; i++) {\n    cout << "A[" << i << "] = ";\n    cin >> A[i];\n}' },
          { t: 'p', x: 'Xuất dữ liệu tương tự: duyệt <code>for (int i = 0; i &lt; n; i++) cout &lt;&lt; A[i] &lt;&lt; " ";</code>. Có thể hiển thị theo dòng/cột, hoặc từng k phần tử trên một dòng bằng cách kết hợp điều kiện <code>if</code> với chỉ số.' }
        ],
        examples: [
          {
            title: 'Nhập và xuất mảng không quá 100 số thực',
            problem: 'Nhập số phần tử n (0 < n ≤ 100) và n số thực, sau đó xuất dãy vừa nhập ra màn hình.',
            approach: [
              'Khai báo mảng A tối đa 100 phần tử và biến n.',
              'Dùng do…while để buộc nhập n trong khoảng (0, 100].',
              'Dùng for nhập từng A[i], in kèm chỉ số.',
              'Dùng for xuất các A[i] ra màn hình.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    double A[100];\n    int n;\n    do {\n        cout << "So phan tu n = "; cin >> n;\n    } while (n > 100 || n <= 0);\n    for (int i = 0; i < n; i++) {\n        cout << "A[" << i << "] = "; cin >> A[i];\n    }\n    cout << "Day vua nhap: ";\n    for (int i = 0; i < n; i++)\n        cout << A[i] << " ";\n    return 0;\n}',
            output: 'So phan tu n = 4\nA[0] = 1.5\nA[1] = 2\nA[2] = 3.25\nA[3] = 4\nDay vua nhap: 1.5 2 3.25 4',
            explain: [
              'Mảng A được khai báo dư 100 ô nhớ; chỉ n ô đầu tiên được nhập và sử dụng.',
              'Chỉ số hợp lệ của các phần tử đang dùng là 0 đến n − 1.',
              'Vòng do…while kiểm tra dữ liệu n ngay sau khi nhập (nhập lại nếu n ≤ 0 hoặc n > 100).'
            ]
          },
          {
            title: 'Xuất mảng A[8] thành hai dòng, mỗi dòng 4 phần tử',
            problem: 'Cho mảng A[8] = {2, 4, 6, 8, 10, 12, 14, 16}. Thứ nhất in cả mảng trên một dòng; thứ hai in mỗi số trên một dòng có thụt đầu dòng, xuống dòng sau phần tử chỉ số 3.',
            approach: [
              'Dòng 1: for i = 0…7 in A[i] cách nhau dấu cách.',
              'Dòng 2: for i = 0…7 in "\\t" rồi A[i]; nếu i == 3 thì cout << endl.',
              'Kết quả dòng 2 gồm 4 phần tử đầu trên một dòng và 4 phần tử sau trên dòng kế tiếp.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    int A[8] = {2, 4, 6, 8, 10, 12, 14, 16};\n    for (int i = 0; i < 8; i++)\n        cout << A[i] << " ";\n    cout << endl;\n    for (int i = 0; i < 8; i++) {\n        cout << "\\t" << A[i];\n        if (i == 3)\n            cout << endl;\n    }\n    return 0;\n}',
            output: '2 4 6 8 10 12 14 16 \n        2       4       6       8\n        10      12      14      16',
            explain: [
              'Mảng được khởi tạo tại thời điểm khai báo nên không cần nhập.',
              'Điều kiện if (i == 3) chèn lần xuống dòng sau khi in phần tử thứ tư (chỉ số 3).',
              'Ký tự \\t tạo khoảng thụt đầu dòng trước mỗi giá trị.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Truy cập vượt quá giới hạn chỉ số',
            symptom: 'Chương trình chạy sai kết quả hoặc dừng bất thường nhưng không có lỗi biên dịch.',
            cause: 'Mảng n phần tử chỉ có chỉ số 0…n−1; C++ không kiểm tra vượt giới hạn khi truy cập.',
            fix: 'Luôn duyệt i từ 0 đến n − 1 (i < n); không truy cập A[n] hay chỉ số âm.',
            wrong: 'int A[5];\nfor (int i = 1; i <= 5; i++)\n    cin >> A[i];   // A[5] vuot gioi han',
            right: 'int A[5];\nfor (int i = 0; i < 5; i++)\n    cin >> A[i];'
          },
          {
            name: 'Nghĩ chỉ số mảng bắt đầu từ 1',
            symptom: 'Phần tử A[0] không bao giờ được nhập, còn A[n] bị ghi ra ngoài vùng hợp lệ.',
            cause: 'Quán tính từ toán học (đánh số từ 1) trong khi C++ đánh chỉ số từ 0.',
            fix: 'Vòng duyệt chuẩn: for (int i = 0; i < n; i++); phần tử cuối cùng là A[n-1].',
            wrong: 'int A[10];\nfor (int i = 1; i <= 10; i++) cin >> A[i];',
            right: 'int A[10];\nfor (int i = 0; i < 10; i++) cin >> A[i];'
          },
          {
            name: 'Khởi tạo nhiều giá trị hơn số phần tử',
            symptom: 'Trình biên dịch báo lỗi “too many initializers for ‘int [3]’”.',
            cause: 'Số lượng giá trị trong danh sách khởi tạo lớn hơn kích thước mảng đã khai báo.',
            fix: 'Đảm bảo số giá trị khởi tạo ≤ kích thước mảng; nếu không muốn đếm, để trống kích thước: int a[] = {1, 2, 3, 4};',
            wrong: 'int a[3] = {1, 2, 3, 4};',
            right: 'int a[4] = {1, 2, 3, 4};\n// hoac int a[] = {1, 2, 3, 4};'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Nhập và xuất mảng số nguyên',
            prompt: 'Nhập số nguyên dương n và n số nguyên. In lại các số vừa nhập theo thứ tự, cách nhau dấu cách, và in phần tử đầu tiên, phần tử cuối cùng.',
            input: 'Số nguyên dương n và n số nguyên.',
            output: 'Dãy vừa nhập, phần tử đầu, phần tử cuối.',
            hint: 'Khai báo int A[100]; duyệt i từ 0 đến n - 1 để nhập và xuất. Phần tử cuối là A[n-1].',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[100], n;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> A[i];\n    for (int i = 0; i < n; i++) cout << A[i] << " ";\n    cout << "\\nDau = " << A[0] << ", Cuoi = " << A[n - 1];\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Tính tổng và trung bình cộng các phần tử',
            prompt: 'Nhập số phần tử n (0 < n ≤ 100) và n số thực. Tính và in tổng, trung bình cộng các phần tử trong mảng.',
            input: 'Số nguyên n và n số thực.',
            output: 'Tổng và trung bình cộng.',
            hint: 'Khai báo mảng double A[100]; dùng do…while kiểm tra 0 < n <= 100; cộng dồn trong vòng for.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double A[100], tong = 0;\n    int n;\n    do { cin >> n; } while (n <= 0 || n > 100);\n    for (int i = 0; i < n; i++) { cin >> A[i]; tong += A[i]; }\n    cout << "Tong = " << tong << ", TBC = " << tong / n;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Thống kê số dương, số âm và số 0 trong mảng',
            prompt: 'Nhập n (0 < n ≤ 100) và n số nguyên. Đếm và in số lượng các số dương, số âm và số bằng 0 có trong mảng.',
            input: 'Số nguyên n và n số nguyên.',
            output: 'Số lượng số dương, số âm, số 0.',
            hint: 'Khai báo mảng tối đa 100 phần tử, ba biến đếm dương/âm/không; duyệt mảng và tăng biến đếm tương ứng.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[100], n, duong = 0, am = 0, khong = 0;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> A[i];\n        if (A[i] > 0) duong++;\n        else if (A[i] < 0) am++;\n        else khong++;\n    }\n    cout << "Duong: " << duong << ", Am: " << am << ", Khong: " << khong;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 2 ===================== */
      {
        id: 'c5-r2',
        num: 2,
        title: 'Mảng hai chiều và các bài toán ma trận',
        desc: 'Khai báo, khởi tạo mảng nhiều chiều; nhập xuất ma trận, cộng hai ma trận, nhân hai ma trận và tách ma trận tam giác trên, tam giác dưới.',
        minutes: 40,
        keywords: ['mảng hai chiều', 'ma trận', 'cộng ma trận', 'nhân ma trận', 'tam giác trên', 'tam giác dưới'],
        objectives: [
          'Khai báo và khởi tạo đúng mảng hai chiều, mảng nhiều chiều; hiểu mảng giả đa chiều.',
          'Nhập và xuất ma trận m hàng n cột bằng hai vòng for lồng nhau, căn cột bằng \\t hoặc setw.',
          'Cài đặt cộng hai ma trận cùng kích thước và nhân hai ma trận với điều kiện hợp lệ.',
          'Sinh ma trận tam giác trên và tam giác dưới từ một ma trận vuông.'
        ],
        theory: [
          { t: 'h3', x: 'Mảng nhiều chiều' },
          { t: 'code', lang: 'cpp', code: 'Kiểu_dữ_liệu Tên_mảng[Chiều_1][Chiều_2]...[Chiều_N];' },
          { t: 'ul', items: [
            '<b>Kiểu_dữ_liệu</b>: kiểu của mỗi phần tử trong mảng.',
            '<b>Chiều_1, Chiều_2, …</b>: các hằng số nguyên cho biết kích thước (số phần tử) của mỗi chiều.',
            'Mảng gồm Chiều_1 × Chiều_2 × … × Chiều_N phần tử được lưu trữ trong vùng nhớ liên tục.'
          ] },
          { t: 'p', x: 'Ví dụ <code>int t[3][4];</code> là ma trận 3 hàng, 4 cột với các phần tử t[0][0] … t[2][3]. Mỗi phần tử của mảng còn có thể là một mảng nhiều chiều: <code>int b[3][4][5];</code> gồm 3 phần tử b[0], b[1], b[2]; mỗi phần tử là mảng hai chiều 4 hàng (0…3) và 5 cột (0…4), mỗi phần tử là một số nguyên 4 byte.' },
          { t: 'p', x: '<b>Mảng giả đa chiều:</b> <code>int A[3][5];</code> tương đương <code>int A[15];</code> (3 × 5 = 15) về bộ nhớ. Có thể truy cập bằng một chỉ số thông qua công thức <code>A[i * WIDTH + j]</code> (chỉ số = chỉ số hàng × số cột + chỉ số cột). Trong thực hành nên dùng mảng hai chiều <code>A[i][j]</code> để code rõ ràng hơn.' },
          { t: 'h3', x: 'Khởi tạo mảng hai chiều' },
          { t: 'code', lang: 'cpp', code: 'int b[2][3] = { {1, 2, 3}, {4, 5, 6} };\nint t[3][4] = {\n    {1, 2, 3, 4},\n    {5, 6, 7, 8},\n    {9, 10, 11, 12}\n};\nint A[3][4] = { {1}, {4, 5} };   // phan tu con lai bang 0\nint B[3][4] = { };               // tat ca bang 0\nint C[][3] = {2, 4, 6, 8, 10, 12}; // 2 hang, 3 cot' },
          { t: 'h3', x: 'Nhập và xuất ma trận' },
          { t: 'p', x: 'Dùng hai vòng for lồng nhau: vòng ngoài duyệt hàng i = 0…m−1, vòng trong duyệt cột j = 0…n−1. Khi xuất, dùng <code>"\\t"</code> hoặc <code>setw(4)</code> (thư viện <code>iomanip</code>) để căn các cột thẳng hàng; sau mỗi hàng in <code>endl</code>:' },
          { t: 'code', lang: 'cpp', code: 'int A[20][20], m, n;\n// Nhap\nfor (int i = 0; i < m; i++)\n    for (int j = 0; j < n; j++) {\n        cout << "A[" << i << "][" << j << "] = ";\n        cin >> A[i][j];\n    }\n// Xuat\nfor (int i = 0; i < m; i++) {\n    for (int j = 0; j < n; j++)\n        cout << setw(4) << A[i][j];\n    cout << endl;\n}' },
          { t: 'h3', x: 'Cộng và nhân hai ma trận' },
          { t: 'p', x: '<b>Cộng hai ma trận cùng kích thước</b> m × n: C[i][j] = A[i][j] + B[i][j] với mọi i, j — cũng chỉ cần hai vòng for lồng nhau.' },
          { t: 'p', x: '<b>Nhân hai ma trận:</b> ma trận A gồm m hàng, l cột nhân với ma trận B gồm l hàng, n cột cho ma trận C gồm m hàng, n cột (điều kiện: số cột của A bằng số hàng của B):' },
          { t: 'code', lang: 'cpp', code: 'C(m x n) = A(m x l) * B(l x n)\nc[i][j] = sum_{k=0}^{l-1} a[i][k] * b[k][j]\n// i = 0..m-1, j = 0..n-1' },
          { t: 'p', x: 'Cài đặt bằng ba vòng for: hai vòng ngoài duyệt i, j của ma trận tích; vòng trong duyệt k để cộng tích a[i][k] * b[k][j] (phần tử hàng i của A nhân với phần tử cột j của B). Nhớ khởi tạo C[i][j] = 0 trước khi cộng dồn.' },
          { t: 'h3', x: 'Ma trận tam giác trên và tam giác dưới' },
          { t: 'p', x: 'Cho ma trận vuông A kích thước n × n (chỉ số hàng i, cột j):' },
          { t: 'ul', items: [
            '<b>Ma trận tam giác trên B:</b> B[i][j] = A[i][j] nếu i ≤ j, ngược lại (i > j) bằng 0.',
            '<b>Ma trận tam giác dưới C:</b> C[i][j] = A[i][j] nếu i ≥ j, ngược lại (i < j) bằng 0.'
          ] }
        ],
        examples: [
          {
            title: 'Nhập và xuất ma trận m hàng n cột',
            problem: 'Nhập số hàng m, số cột n và các phần tử của ma trận A m×n. In ma trận vừa nhập căn cột bằng setw(4).',
            approach: [
              'Khai báo int A[20][20], m, n; và #include <iomanip>.',
              'Nhập m, n.',
              'Hai vòng for lồng: i từ 0 đến m−1, j từ 0 đến n−1 để nhập A[i][j].',
              'Hai vòng for lồng để xuất: mỗi hàng in setw(4) << A[i][j] rồi endl.'
            ],
            code: '#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n    int A[20][20], m, n;\n    cout << "Nhap so hang m = "; cin >> m;\n    cout << "Nhap so cot n = "; cin >> n;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) {\n            cout << "A[" << i << "][" << j << "] = ";\n            cin >> A[i][j];\n        }\n    cout << "Ma tran da nhap:\\n";\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++)\n            cout << setw(4) << A[i][j];\n        cout << endl;\n    }\n    return 0;\n}',
            output: 'Nhap so hang m = 2\nNhap so cot n = 3\nA[0][0] = 1\nA[0][1] = 2\nA[0][2] = 3\nA[1][0] = 4\nA[1][1] = 5\nA[1][2] = 6\nMa tran da nhap:\n   1   2   3\n   4   5   6',
            explain: [
              'Vòng ngoài i điều khiển hàng, vòng trong j điều khiển cột.',
              'setw(4) dành 4 vị trí cho mỗi giá trị giúp các cột thẳng hàng.',
              'endl sau vòng trong j đưa con trỏ xuống đầu hàng kế tiếp.'
            ]
          },
          {
            title: 'Cộng hai ma trận cùng kích thước C = A + B',
            problem: 'Nhập hai ma trận A và B cùng m hàng n cột gồm số nguyên. In ma trận tổng C = A + B với C[i][j] = A[i][j] + B[i][j].',
            approach: [
              'Khai báo A, B, C tối đa 100×100 và m, n.',
              'Nhập A và B bằng hai vòng for lồng nhau.',
              'Tính và in C: với mỗi i, j in setw(4) << A[i][j] + B[i][j] (hoặc gán C[i][j] trước rồi in).',
              'Thử A = [[1,2],[3,4]], B = [[5,6],[7,8]] → C = [[6,8],[10,12]].'
            ],
            code: '#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n    int A[100][100], B[100][100], C[100][100], m, n;\n    cout << "Nhap m, n: "; cin >> m >> n;\n    cout << "Nhap ma tran A:\\n";\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) cin >> A[i][j];\n    cout << "Nhap ma tran B:\\n";\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) cin >> B[i][j];\n    cout << "Ma tran tong C = A + B:\\n";\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            C[i][j] = A[i][j] + B[i][j];\n            cout << setw(4) << C[i][j];\n        }\n        cout << endl;\n    }\n    return 0;\n}',
            output: 'Nhap m, n: 2 2\nNhap ma tran A:\n1 2 3 4\nNhap ma tran B:\n5 6 7 8\nMa tran tong C = A + B:\n   6   8\n  10  12',
            explain: [
              'Hai ma trận phải cùng kích thước m × n mới cộng được.',
              'C[i][j] = A[i][j] + B[i][j] thực hiện cho từng vị trí ô của ma trận.',
              'C[0][0] = 1 + 5 = 6; C[0][1] = 2 + 6 = 8; C[1][0] = 3 + 7 = 10; C[1][1] = 4 + 8 = 12.'
            ]
          },
          {
            title: 'Tách ma trận vuông thành tam giác trên và tam giác dưới',
            problem: 'Nhập ma trận vuông A kích thước n×n gồm số nguyên. In ma trận tam giác trên (các phần tử i > j thay bằng 0) và ma trận tam giác dưới (các phần tử i < j thay bằng 0).',
            approach: [
              'Nhập A bằng hai vòng for lồng nhau.',
              'In tam giác trên: duyệt i, j; nếu i > j in 0, ngược lại in A[i][j].',
              'In tam giác dưới: nếu i < j in 0, ngược lại in A[i][j].',
              'Mỗi hàng căn bằng setw(2) và kết thúc bằng endl.'
            ],
            code: '#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n    int A[100][100], n;\n    cout << "Nhap kich thuoc n = "; cin >> n;\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < n; j++) cin >> A[i][j];\n    cout << "Ma tran tam giac tren B:\\n";\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++)\n            if (i > j) cout << setw(2) << 0;\n            else cout << setw(2) << A[i][j];\n        cout << endl;\n    }\n    cout << "Ma tran tam giac duoi C:\\n";\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++)\n            if (i < j) cout << setw(2) << 0;\n            else cout << setw(2) << A[i][j];\n        cout << endl;\n    }\n    return 0;\n}',
            output: 'Nhap kich thuoc n = 3\n1 2 3 4 5 6 7 8 9\nMa tran tam giac tren B:\n 1 2 3\n 0 5 6\n 0 0 9\nMa tran tam giac duoi C:\n 1 0 0\n 4 5 0\n 7 8 9',
            explain: [
              'Chỉ số i là hàng, j là cột; i > j nằm dưới đường chéo chính, i < j nằm trên đường chéo chính.',
              'Tam giác trên giữ nguyên các phần tử có i ≤ j (kể cả đường chéo chính), phần dưới thay bằng 0.',
              'Tam giác dưới làm ngược lại: giữ i ≥ j, thay phần trên bằng 0.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Nhầm thứ tự hàng và cột khi duyệt ma trận',
            symptom: 'Ma trận m hàng n cột bị in sai số cột mỗi hàng hoặc đọc nhầm vùng nhớ.',
            cause: 'Vòng ngoài duyệt i theo số hàng m nhưng vòng trong lại duyệt j theo m thay vì n (hoặc ngược lại).',
            fix: 'Nhớ: i là hàng (chạy 0…m−1), j là cột (chạy 0…n−1). Khai báo cột tối đa đủ lớn: int A[20][20].',
            wrong: 'for (int i = 0; i < m; i++)\n    for (int j = 0; j < m; j++)   // sai: dung m thay vi n\n        cout << A[i][j];',
            right: 'for (int i = 0; i < m; i++)\n    for (int j = 0; j < n; j++)\n        cout << A[i][j];'
          },
          {
            name: 'Nhân ma trận bằng cách nhân các phần tử cùng vị trí',
            symptom: 'Ma trận tích C sai hoàn toàn, không phải phép nhân ma trận.',
            cause: 'C[i][j] = A[i][j] * B[i][j] chỉ là nhân tương ứng từng ô, không phải tổ hợp hàng – cột; thiếu vòng lặp k và phép cộng dồn.',
            fix: 'C[i][j] = tổng theo k của A[i][k] * B[k][j]; khởi tạo C[i][j] = 0; kiểm tra số cột A bằng số hàng B.',
            wrong: 'C[i][j] = A[i][j] * B[i][j];',
            right: 'C[i][j] = 0;\nfor (int k = 0; k < l; k++)\n    C[i][j] += A[i][k] * B[k][j];'
          },
          {
            name: 'Ngược điều kiện tam giác trên và tam giác dưới',
            symptom: 'Ma trận tách ra bị đảo: “tam giác trên” lại có số ở nửa dưới.',
            cause: 'Nhầm i > j (dưới đường chéo) với i < j (trên đường chéo).',
            fix: 'Tam giác trên: thay 0 khi i > j; tam giác dưới: thay 0 khi i < j.',
            wrong: '// Tam giac tren\nif (i < j) cout << 0;\nelse cout << A[i][j];',
            right: '// Tam giac tren\nif (i > j) cout << 0;\nelse cout << A[i][j];'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Nhập và xuất ma trận m×n',
            prompt: 'Nhập m, n và ma trận A gồm m hàng n cột số nguyên. In ma trận ra màn hình theo hàng, các phần tử cách nhau dấu cách.',
            input: 'm, n và m×n số nguyên.',
            output: 'Ma trận m hàng.',
            hint: 'Khai báo int A[50][50]; hai vòng for nhập, hai vòng for xuất (endl sau mỗi hàng).',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[50][50], m, n;\n    cin >> m >> n;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) cin >> A[i][j];\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) cout << A[i][j] << " ";\n        cout << endl;\n    }\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Cộng hai ma trận cùng kích thước',
            prompt: 'Nhập m, n và hai ma trận A, B cùng m hàng n cột số nguyên. Tính và in ma trận tổng C = A + B.',
            input: 'm, n; ma trận A; ma trận B.',
            output: 'Ma trận tổng C.',
            hint: 'C[i][j] = A[i][j] + B[i][j]; in C theo từng hàng.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[50][50], B[50][50], m, n;\n    cin >> m >> n;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) cin >> A[i][j];\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) cin >> B[i][j];\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) cout << A[i][j] + B[i][j] << " ";\n        cout << endl;\n    }\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Nhân hai ma trận C = A × B',
            prompt: 'Nhập ma trận A gồm m hàng q cột và ma trận B gồm q hàng n cột. Kiểm tra điều kiện số cột của A bằng số hàng của B; nếu thỏa, tính và in ma trận tích C = A × B.',
            input: 'm, q, n; ma trận A (m×q); ma trận B (q×n).',
            output: 'Ma trận C (m×n).',
            hint: 'Ba vòng for: i (0…m−1), j (0…n−1), k (0…q−1): C[i][j] += A[i][k] * B[k][j] sau khi gán C[i][j] = 0.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[50][50], B[50][50], C[50][50] = {};\n    int m, q, n;\n    cin >> m >> q >> n;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < q; j++) cin >> A[i][j];\n    for (int i = 0; i < q; i++)\n        for (int j = 0; j < n; j++) cin >> B[i][j];\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) {\n            C[i][j] = 0;\n            for (int k = 0; k < q; k++)\n                C[i][j] += A[i][k] * B[k][j];\n        }\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) cout << C[i][j] << " ";\n        cout << endl;\n    }\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 3 ===================== */
      {
        id: 'c5-r3',
        num: 3,
        title: 'Truyền mảng vào hàm, bài toán đếm và tìm kiếm trong mảng',
        desc: 'Truyền mảng một chiều, mảng hai chiều vào hàm (tham chiếu, const), các khuôn mẫu đếm phần tử thỏa điều kiện, tìm max/min và tìm phần tử đầu tiên trong mảng.',
        minutes: 40,
        keywords: ['truyền mảng vào hàm', 'const', 'đếm phần tử', 'tìm max min', 'tìm kiếm'],
        objectives: [
          'Truyền mảng một chiều vào hàm kèm kích thước và hiểu bản chất truyền tham chiếu của mảng.',
          'Dùng từ khóa const để bảo vệ mảng không bị thay đổi trong hàm chỉ đọc.',
          'Cài đặt các thao tác đếm phần tử thỏa điều kiện, tính tổng/trung bình cộng có kiểm tra mẫu số.',
          'Cài đặt tìm giá trị lớn nhất/nhỏ nhất và tìm phần tử đầu tiên bằng k.'
        ],
        theory: [
          { t: 'h3', x: 'Truyền mảng vào hàm' },
          { t: 'p', x: 'Khi truyền mảng vào hàm, ta truyền tên mảng (đại diện địa chỉ phần tử đầu) và kích thước thực sự của mảng. Bản chất truyền kiểu <b class="rd-key">tham chiếu</b> cho biến mảng: hàm có thể thay đổi giá trị các phần tử của mảng gốc — đó là lý do hàm nhập có thể ghi dữ liệu vào mảng truyền từ main.' },
          { t: 'code', lang: 'cpp', code: 'void nhap(int a[], int n) {\n    for (int i = 0; i < n; i++) {\n        cout << "a[" << i << "]=";\n        cin >> a[i];\n    }\n}\nvoid hienThi(const int a[], int n) {\n    for (int i = 0; i < n; i++)\n        cout << "a[" << i << "]=" << a[i] << endl;\n}\nint main() {\n    int A[100], N;\n    cin >> N;\n    nhap(A, N);\n    hienThi(A, N);\n    return 0;\n}' },
          { t: 'p', x: 'Từ khóa <b>const</b> đặt trước tham số mảng (ví dụ <code>const int a[]</code>) ngăn ngừa việc hàm thay đổi giá trị các phần tử của mảng. Nên đặt const cho mọi hàm chỉ đọc mảng (hiển thị, tìm kiếm, tính tổng…). Với mảng hai chiều, khi truyền phải chỉ rõ kích thước cột, ví dụ <code>void xuat(const int a[][100], int m, int n)</code>.' },
          { t: 'h3', x: 'Bài toán đếm phần tử thỏa mãn điều kiện' },
          { t: 'ul', items: [
            'Duyệt từng phần tử của dãy bằng vòng for.',
            'Nếu phần tử đang xét thỏa mãn điều kiện thì <b>ghi nhận</b> (tăng biến đếm, cộng vào tổng…).',
            'Chuyển sang xem xét phần tử tiếp theo.'
          ] },
          { t: 'code', lang: 'cpp', code: 'int dem = 0;\nfor (int i = 0; i < MONTHS; i++)\n    if (rainfall[i] > 50)\n        dem++;\ncout << "Thang mua nhieu hon 50mm: " << dem;' },
          { t: 'p', x: 'Khi tính trung bình cộng các phần tử thỏa điều kiện (ví dụ các số chia hết cho 7), cần <b>đếm d</b>, <b>tổng S</b>; chỉ chia khi d &gt; 0 và phải tránh phép chia nguyên bằng cách nhân 1.0: <code>S * 1.0 / d</code>.' },
          { t: 'h3', x: 'Tìm giá trị lớn nhất/nhỏ nhất' },
          { t: 'p', x: 'Giả sử phần tử đầu tiên là lớn nhất, lần lượt so sánh với các phần tử còn lại: nếu phần tử mới lớn hơn thì coi đây là phần tử lớn nhất và tiếp tục so sánh với phần tử kế tiếp.' },
          { t: 'code', lang: 'cpp', code: 'int max = rainfall[0];\nfor (int i = 1; i < MONTHS; i++)\n    if (rainfall[i] > max)\n        max = rainfall[i];\ncout << "Luong mua lon nhat la: " << max;' },
          { t: 'h3', x: 'Tìm kiếm phần tử trong mảng' },
          { t: 'ul', items: [
            'Tìm tất cả phần tử thỏa điều kiện: dùng for duyệt toàn bộ và in/đếm mỗi khi thỏa (có thể dùng thêm mảng ghi lại chỉ số).',
            'Tìm phần tử <b>đầu tiên</b> bằng k: dùng for kết hợp break, hoặc while với biến cờ found f.'
          ] },
          { t: 'code', lang: 'cpp', code: '// Dung for + break\nfor (i = 0; i < N; i++)\n    if (Table[i] == k) break;\nif (i < N) cout << "Tim thay tai vi tri " << i;\n\n// Dung while voi bien co f\ni = 0; f = 0;   // f = 1 <=> da tim thay k\nwhile (i < N && f == 0) {\n    if (Table[i] == k) f = 1;\n    else i++;\n}\nif (f == 1) cout << "Tim thay tai vi tri " << i;' }
        ],
        examples: [
          {
            title: 'Hàm nhập và hiển thị dãy số (có const)',
            problem: 'Viết hàm nhập dãy n số nguyên từ bàn phím và hàm hiển thị dãy vừa nhập (không được thay đổi dãy).',
            approach: [
              'Hàm nhap(int a[], int n): nhận mảng và số phần tử, đọc lần lượt vào a[i].',
              'Hàm hienThi(const int a[], int n): duyệt và in từng phần tử; const bảo đảm hàm chỉ đọc.',
              'Trong main: nhập N, gọi nhap(A, N) rồi hienThi(A, N).'
            ],
            code: '#include <iostream>\nusing namespace std;\nvoid nhap(int a[], int n) {\n    for (int i = 0; i < n; i++) {\n        cout << "a[" << i << "]=";\n        cin >> a[i];\n    }\n}\nvoid hienThi(const int a[], int n) {\n    for (int i = 0; i < n; i++)\n        cout << "a[" << i << "]=" << a[i] << endl;\n}\nint main() {\n    int A[100], N;\n    cout << "Nhap so phan tu cua day (<100) =";\n    cin >> N;\n    nhap(A, N);\n    cout << "Day so vua nhap:" << endl;\n    hienThi(A, N);\n    return 0;\n}',
            output: 'Nhap so phan tu cua day (<100) =3\na[0]=5\na[1]=-2\na[2]=9\nDay so vua nhap:\na[0]=5\na[1]=-2\na[2]=9',
            explain: [
              'Mảng truyền vào hàm theo cơ chế tham chiếu nên hàm nhap ghi trực tiếp vào mảng A trong main.',
              'Hàm hienThi dùng const int a[] — nếu vô tình gán a[i] = … trình biên dịch sẽ báo lỗi, giúp bảo vệ dữ liệu.',
              'Tham số n cho biết hàm cần duyệt bao nhiêu phần tử thực sự.'
            ]
          },
          {
            title: 'Trung bình cộng các số chia hết cho 7 trong mảng',
            problem: 'Nhập mảng gồm n số nguyên (0 < n < 100), đưa ra trung bình cộng các số chia hết cho 7 có trong mảng; nếu không có số nào thì thông báo.',
            approach: [
              'Nhập n bằng do…while kiểm tra điều kiện 0 < n < 100.',
              'Nhập các phần tử A[i].',
              'Duyệt mảng: nếu A[i] % 7 == 0 thì d++, S += A[i].',
              'Nếu d > 0 in S * 1.0 / d; ngược lại in thông báo không có số chia hết cho 7.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    int A[100], n, d = 0, S = 0;\n    do {\n        cout << "So phan tu cua mang (<100) n = "; cin >> n;\n    } while (n <= 0 || n >= 100);\n    for (int i = 0; i < n; i++) {\n        cout << "A[" << i << "] = "; cin >> A[i];\n    }\n    for (int i = 0; i < n; i++)\n        if (A[i] % 7 == 0) {\n            d++;\n            S += A[i];\n        }\n    if (d > 0)\n        cout << "TBC so chia het cho 7: " << S * 1.0 / d;\n    else\n        cout << "Trong day khong co so chia het cho 7.";\n    return 0;\n}',
            output: 'So phan tu cua mang (<100) n = 5\nA[0] = 7\nA[1] = 14\nA[2] = 5\nA[3] = 21\nA[4] = 8\nTBC so chia het cho 7: 14',
            explain: [
              'Các số thỏa điều kiện: 7, 14, 21 → d = 3; S = 7 + 14 + 21 = 42.',
              'S * 1.0 / d = 42.0 / 3 = 14 (nếu viết S / d sẽ là chia nguyên).',
              'Nhánh else xử lý trường hợp d = 0, tránh chia cho 0.'
            ]
          },
          {
            title: 'Tìm vị trí đầu tiên của k bằng for + break',
            problem: 'Cho mảng Table gồm N số nguyên và giá trị k. Tìm vị trí đầu tiên có giá trị bằng k; nếu không có thông báo không tìm thấy.',
            approach: [
              'Duyệt i từ 0 đến N−1; nếu Table[i] == k thì break.',
              'Sau vòng lặp kiểm tra: nếu i < N thì đã tìm thấy tại vị trí i (vòng lặp dừng sớm bằng break).',
              'Ngược lại i == N nghĩa là duyệt hết mà không gặp k.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    int Table[100] = {4, 9, 7, 9, 2};\n    int N = 5, k, i;\n    cout << "Nhap k = "; cin >> k;\n    for (i = 0; i < N; i++)\n        if (Table[i] == k) break;\n    if (i < N) cout << "Tim thay tai vi tri " << i;\n    else cout << "Khong tim thay " << k;\n    return 0;\n}',
            output: 'Nhap k = 7\nTim thay tai vi tri 2\n\nNhap k = 5\nKhong tim thay 5',
            explain: [
              'k = 7: i = 0 (4), i = 1 (9), i = 2 (7) → break, i = 2 < 5 → in vị trí 2.',
              'k = 5: không gặp → vòng lặp kết thúc với i = 5 → i < 5 sai → in không tìm thấy.',
              'break dừng ngay ở kết quả đầu tiên nên đây là vị trí xuất hiện đầu tiên.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Không truyền kích thước mảng cho hàm',
            symptom: 'Hàm hiển thị chỉ in một phần tử hoặc số lượng sai.',
            cause: 'Trong hàm, tham số mảng chỉ là địa chỉ phần tử đầu; sizeof(a) không cho kích thước mảng gốc.',
            fix: 'Truyền thêm tham số kích thước n và dùng for (int i = 0; i < n; i++).',
            wrong: 'void hienThi(int a[]) {\n    int n = sizeof(a) / sizeof(a[0]);   // sai trong ham\n    for (int i = 0; i < n; i++) cout << a[i] << " ";\n}',
            right: 'void hienThi(const int a[], int n) {\n    for (int i = 0; i < n; i++) cout << a[i] << " ";\n}'
          },
          {
            name: 'Chia nguyên và quên kiểm tra số phần tử khi tính trung bình',
            symptom: 'TBC ra số nguyên bị cắt (ví dụ 7/2 = 3) hoặc chương trình chia cho 0 khi không có phần tử thỏa điều kiện.',
            cause: 'S và d đều là int nên S / d là phép chia nguyên; không xét d == 0.',
            fix: 'Ép kiểu S * 1.0 / d (hoặc (double)S / d) và chỉ in khi d > 0.',
            wrong: 'if (d > 0) cout << "TBC = " << S / d;',
            right: 'if (d > 0) cout << "TBC = " << S * 1.0 / d;'
          },
          {
            name: 'Khởi tạo giá trị lớn nhất bằng 0 hoặc số dương',
            symptom: 'Mảng toàn số âm (ví dụ −5 −2 −9) lại cho max = 0 — không phải phần tử nào của mảng.',
            cause: 'Giả sử ban đầu max = 0 không phải phần tử hợp lệ khi mảng chỉ chứa số âm.',
            fix: 'Khởi tạo max = A[0] (phần tử đầu tiên) rồi duyệt từ i = 1.',
            wrong: 'int max = 0;\nfor (int i = 0; i < n; i++)\n    if (A[i] > max) max = A[i];',
            right: 'int max = A[0];\nfor (int i = 1; i < n; i++)\n    if (A[i] > max) max = A[i];'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Hàm nhập và xuất dãy',
            prompt: 'Viết hàm nhap(int a[], int n) và hàm xuat(const int a[], int n). Trong main nhập n và dãy n số nguyên, sau đó dùng hai hàm trên để nhập và in dãy.',
            input: 'Số nguyên dương n và n số nguyên.',
            output: 'Dãy n số nguyên.',
            hint: 'Đặt const ở tham số mảng của hàm xuất; truyền A và n từ main.',
            solution: '#include <iostream>\nusing namespace std;\nvoid nhap(int a[], int n) {\n    for (int i = 0; i < n; i++) cin >> a[i];\n}\nvoid xuat(const int a[], int n) {\n    for (int i = 0; i < n; i++) cout << a[i] << " ";\n}\nint main() {\n    int A[100], n;\n    cin >> n;\n    nhap(A, n);\n    xuat(A, n);\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Tổng và trung bình cộng các số chia hết cho 5',
            prompt: 'Nhập số nguyên n (10 < n < 100), nhập dãy n số nguyên. Tính tổng và trung bình cộng các số chia hết cho 5 có trong dãy; nếu không có số nào thì in thông báo.',
            input: 'n và n số nguyên.',
            output: 'Tổng và TBC các số chia hết cho 5 (hoặc thông báo).',
            hint: 'Đếm d và cộng S với các A[i] % 5 == 0; kiểm tra d > 0 trước khi chia S * 1.0 / d.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[100], n, d = 0, S = 0;\n    do { cin >> n; } while (n <= 10 || n >= 100);\n    for (int i = 0; i < n; i++) cin >> A[i];\n    for (int i = 0; i < n; i++)\n        if (A[i] % 5 == 0) { d++; S += A[i]; }\n    if (d > 0) cout << "Tong = " << S << ", TBC = " << S * 1.0 / d;\n    else cout << "Khong co so chia het cho 5";\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Hàm nguyên tố và tổng số chính phương trong dãy',
            prompt: 'Viết chương trình có các hàm: nhập dãy n số nguyên, xuất dãy, in các số nguyên tố trong dãy, tính tổng các số chính phương trong dãy. Dùng tham số mảng và const phù hợp.',
            input: 'n và n số nguyên.',
            output: 'Dãy đã nhập; các số nguyên tố; tổng các số chính phương.',
            hint: 'bool nguyento(int n) kiểm tra ước từ 2 đến sqrt(n); bool chinhphuong(int n) kiểm tra (int)sqrt(n) bình phương lại bằng n; các hàm trên dãy nhận const int b[], int n.',
            solution: '#include <iostream>\n#include <cmath>\nusing namespace std;\nbool nguyento(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++)\n        if (n % i == 0) return false;\n    return true;\n}\nbool chinhphuong(int n) {\n    if (n < 0) return false;\n    int r = (int)sqrt((double)n);\n    return r * r == n;\n}\nvoid nhap(int b[], int &n) {\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> b[i];\n}\nvoid xuat(const int b[], int n) {\n    for (int i = 0; i < n; i++) cout << b[i] << " ";\n    cout << endl;\n}\nvoid inNguyenTo(const int b[], int n) {\n    for (int i = 0; i < n; i++)\n        if (nguyento(b[i])) cout << b[i] << " ";\n}\nint tongChinhPhuong(const int b[], int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        if (chinhphuong(b[i])) s += b[i];\n    return s;\n}\nint main() {\n    int n, a[100];\n    nhap(a, n);\n    xuat(a, n);\n    inNguyenTo(a, n);\n    cout << "\\nTong so chinh phuong: " << tongChinhPhuong(a, n);\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 4 ===================== */
      {
        id: 'c5-r4',
        num: 4,
        title: 'Chèn, xóa phần tử và sắp xếp mảng',
        desc: 'Thuật toán chèn x vào vị trí k, xóa phần tử ở vị trí k, các thuật toán sắp xếp (lựa chọn, nổi bọt, chèn, nhanh và các thuật toán khác) và cách theo dõi từng lượt sắp xếp.',
        minutes: 45,
        keywords: ['chèn phần tử', 'xóa phần tử', 'sắp xếp lựa chọn', 'nổi bọt', 'sắp xếp chèn', 'quick sort'],
        objectives: [
          'Cài đặt chèn phần tử x vào vị trí k trong mảng một chiều.',
          'Cài đặt xóa phần tử ở vị trí k trong mảng một chiều.',
          'Hiểu nguyên tắc thuật toán sắp xếp lựa chọn và cài đặt sắp xếp tăng/giảm.',
          'Trình bày được ý tưởng thuật toán nổi bọt, sắp xếp chèn, quick sort và kể tên các thuật toán sắp xếp thông dụng.'
        ],
        theory: [
          { t: 'h3', x: 'Bài toán chèn phần tử x vào vị trí k' },
          { t: 'p', x: 'Để chèn x vào vị trí k (0 ≤ k ≤ N) trong mảng A có N phần tử: dời các phần tử từ vị trí k đến N−1 sang phải một vị trí, sau đó gán A[k] = x và tăng N lên 1:' },
          { t: 'code', lang: 'cpp', code: 'for (int i = N; i > k; i--)\n    A[i] = A[i - 1];\nA[k] = x;\nN = N + 1;' },
          { t: 'ul', items: [
            'Chú ý: phải dời <b>từ cuối mảng về vị trí k</b> (i giảm dần) để không ghi đè dữ liệu chưa dời.',
            'Nếu N = MAX (mảng đã đầy kích thước tối đa): không chèn được.',
            'Nếu k &gt; N: chèn vào vị trí N (cuối dãy). Nếu k &lt; 0: chèn vào vị trí 0.'
          ] },
          { t: 'h3', x: 'Bài toán xóa phần tử ở vị trí k (0 ≤ k < N)' },
          { t: 'p', x: 'Để xóa phần tử thứ k: dời các phần tử phía sau sang trái một vị trí rồi giảm N:' },
          { t: 'code', lang: 'cpp', code: 'for (int i = k + 1; i < N; i++)\n    A[i - 1] = A[i];\nN = N - 1;' },
          { t: 'p', x: 'Cần kiểm tra k nằm trong khoảng [0, N−1] trước khi xóa; sau khi giảm N, phần tử cuối không còn thuộc dãy nữa dù bộ nhớ vẫn còn giá trị cũ.' },
          { t: 'h3', x: 'Các thuật toán sắp xếp' },
          { t: 'p', x: 'Cho mảng các phần tử, bài toán sắp xếp theo thứ tự tăng/giảm có nhiều thuật toán: <b>Selection sort</b> (lựa chọn), <b>Insertion sort</b> (thêm dần/chèn), <b>Bubble sort</b> (nổi bọt), <b>Heap sort</b> (vun đống), <b>Quick sort</b> (nhanh), <b>Merge sort</b> (trộn).' },
          { t: 'p', x: '<b>Sắp xếp lựa chọn (Selection sort):</b> tại lượt sắp thứ k, tìm phần tử nhỏ nhất trong số các phần tử chưa được sắp xếp (đoạn [k..last]) và đổi chỗ cho phần tử thứ k (chỉ số k−1). Khi k = 1, phần tử thứ nhất (chỉ số 0) đúng vị trí; k = 2, phần tử thứ hai (chỉ số 1) đúng vị trí… Đoạn code sắp xếp tăng:' },
          { t: 'code', lang: 'cpp', code: 'for (int i = 0; i < N - 1; i++)\n    for (int j = i + 1; j < N; j++)\n        if (A[i] > A[j]) {\n            int tmp = A[i];\n            A[i] = A[j];\n            A[j] = tmp;\n        }' },
          { t: 'p', x: 'Muốn sắp giảm dần chỉ cần đổi dấu so sánh thành <code>if (A[i] &lt; A[j])</code>. Với dãy 3 5 2 6 1, các lượt sắp diễn ra như sau:' },
          {
            t: 'table',
            head: ['Lượt', 'Dãy sau lượt'],
            rows: [
              ['Ban đầu', '3 5 2 6 1'],
              ['Lượt 1 (i = 0)', '1 5 2 6 3 — đổi chỗ 3 và 1'],
              ['Lượt 2 (i = 1)', '1 2 5 6 3 — đổi chỗ 5 và 2'],
              ['Lượt 3 (i = 2)', '1 2 3 6 5 — đổi chỗ 5 và 3'],
              ['Lượt 4 (i = 3)', '1 2 3 5 6 — đổi chỗ 6 và 5']
            ]
          },
          { t: 'h3', x: 'Sắp xếp nổi bọt (Bubble Sort)' },
          { t: 'p', x: 'Thuật toán: sau mỗi lượt, phần tử lớn nhất trong đoạn chưa sắp xếp “nổi” dần về cuối dãy nhờ đổi chỗ các cặp kề nhau:' },
          { t: 'ol', items: [
            'Gán i = 0.',
            'Gán j = 0.',
            'Nếu A[j] &gt; A[j + 1] thì đối chỗ A[j] và A[j + 1].',
            'Nếu j &lt; n − i − 1: đúng thì j = j + 1 và quay lại bước 3; sai thì sang bước 5.',
            'Nếu i &lt; n − 1: đúng thì i = i + 1 và quay lại bước 2; sai thì dừng.'
          ] },
          { t: 'code', lang: 'cpp', code: 'void BubbleSort(int A[], int n) {\n    for (int i = 0; i < n - 1; i++)\n        for (int j = 0; j < n - i - 1; j++)\n            if (A[j] > A[j + 1])\n                swap(A[j], A[j + 1]);\n}' },
          { t: 'p', x: '<b>Sắp xếp chèn (Insertion sort):</b> tại bước k = 1, 2, …, n đưa phần tử thứ k trong mảng đã cho vào đúng vị trí trong dãy gồm k phần tử đầu tiên. Kết quả là sau bước k, k phần tử đầu tiên đã được sắp theo thứ tự.' },
          { t: 'p', x: '<b>Sắp xếp nhanh (Quick sort)</b> hay sắp xếp phân đoạn (Partition) là thuật toán dựa trên kỹ thuật chia để trị: chọn một điểm làm chốt (pivot), sắp xếp mọi phần tử bên trái chốt nhỏ hơn chốt và mọi phần tử bên phải lớn hơn chốt; sau đó áp dụng tương tự cho hai dãy con bên trái và bên phải cho đến khi dãy con chỉ còn 1 phần tử. Việc chọn chốt rất quan trọng (chốt tối ưu là trung vị nhưng tìm tốn kém, nên thường chọn phần tử chính giữa).' }
        ],
        examples: [
          {
            title: 'Chèn x vào vị trí k trong mảng',
            problem: 'Cho mảng A = {2, 5, 8, 4, 9, …} gồm N = 5 phần tử. Chèn x = 7 vào vị trí k = 2 và in dãy sau khi chèn.',
            approach: [
              'Dời từ cuối: i = 5 → A[5] = A[4] = 9; i = 4 → A[4] = A[3] = 4; i = 3 → A[3] = A[2] = 8.',
              'Dừng khi i = 2 (không còn i > k): gán A[2] = 7.',
              'Tăng N = 6.',
              'Dãy mới: 2 5 7 8 4 9.'
            ],
            code: 'int A[100] = {2, 5, 8, 4, 9}, N = 5;\nint k = 2, x = 7;\nfor (int i = N; i > k; i--)\n    A[i] = A[i - 1];\nA[k] = x;\nN = N + 1;\nfor (int i = 0; i < N; i++)\n    cout << A[i] << " ";',
            output: '2 5 7 8 4 9',
            explain: [
              'Các phần tử từ vị trí 2 trở đi (8, 4, 9) được dời sang phải đúng một ô.',
              'Ghi 7 tại A[2]; N tăng từ 5 lên 6.',
              'Nếu dời theo chiều tăng i từ k đến N−1 thì giá trị 8 sẽ bị ghi đè trước khi kịp dời.'
            ]
          },
          {
            title: 'Xóa phần tử ở vị trí k trong mảng',
            problem: 'Cho mảng A = {2, 7, 5, 9, 4} gồm N = 5 phần tử. Xóa phần tử ở vị trí k = 2 (giá trị 5) và in dãy sau khi xóa.',
            approach: [
              'Dời từ vị trí k+1 = 3 sang trái một ô: A[2] = A[3] = 9.',
              'i = 4: A[3] = A[4] = 4.',
              'Giảm N = 4.',
              'Dãy mới: 2 7 9 4.'
            ],
            code: 'int A[100] = {2, 7, 5, 9, 4}, N = 5;\nint k = 2;\nfor (int i = k + 1; i < N; i++)\n    A[i - 1] = A[i];\nN = N - 1;\nfor (int i = 0; i < N; i++)\n    cout << A[i] << " ";',
            output: '2 7 9 4',
            explain: [
              'Phần tử tại vị trí 2 (giá trị 5) bị ghi đè bởi phần tử kế tiếp.',
              'Các phần tử phía sau lần lượt dịch sang trái một vị trí.',
              'N giảm còn 4 nên A[4] (giá trị cũ 4) không còn được in ra.'
            ]
          },
          {
            title: 'Sắp xếp tăng dần bằng thuật toán lựa chọn',
            problem: 'Cho dãy A = {3, 5, 2, 6, 1} gồm N = 5 phần tử. Sắp xếp tăng dần bằng thuật toán lựa chọn và in dãy sau mỗi lượt.',
            approach: [
              'Lượt i = 0: tìm min trong A[0..4] là 1 (A[4]), đổi chỗ với A[0] → 1 5 2 6 3.',
              'Lượt i = 1: tìm min trong A[1..4] là 2 (A[2]), đổi chỗ với A[1] → 1 2 5 6 3.',
              'Lượt i = 2: tìm min trong A[2..4] là 3 (A[4]), đổi chỗ với A[2] → 1 2 3 6 5.',
              'Lượt i = 3: tìm min trong A[3..4] là 5 (A[4]), đổi chỗ với A[3] → 1 2 3 5 6.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    int A[100] = {3, 5, 2, 6, 1}, N = 5;\n    for (int i = 0; i < N - 1; i++) {\n        for (int j = i + 1; j < N; j++)\n            if (A[i] > A[j]) {\n                int tmp = A[i];\n                A[i] = A[j];\n                A[j] = tmp;\n            }\n        cout << "Luot " << i + 1 << ":";\n        for (int j = 0; j < N; j++) cout << " " << A[j];\n        cout << endl;\n    }\n    return 0;\n}',
            output: 'Luot 1: 1 5 2 6 3\nLuot 2: 1 2 5 6 3\nLuot 3: 1 2 3 6 5\nLuot 4: 1 2 3 5 6',
            explain: [
              'Vòng ngoài i xác định vị trí cần đặt giá trị nhỏ nhất của đoạn còn lại.',
              'Vòng trong j quét các phần tử sau i; hễ gặp giá trị nhỏ hơn A[i] thì đổi chỗ ngay, nhờ vậy sau vòng trong A[i] là nhỏ nhất đoạn [i..N−1].',
              'Sau N−1 lượt, dãy đã tăng dần hoàn toàn.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Chèn phần tử bằng cách dời xuôi từ k',
            symptom: 'Sau khi chèn, nhiều phần tử bị trùng giá trị với A[k] cũ và mất dữ liệu phía sau.',
            cause: 'Dời theo chiều tăng i sẽ ghi đè phần tử chưa kịp sao chép lên vị trí kế tiếp.',
            fix: 'Dời ngược từ cuối mảng: for (int i = N; i > k; i--) A[i] = A[i - 1]; rồi mới A[k] = x.',
            wrong: 'for (int i = k; i < N; i++)\n    A[i + 1] = A[i];\nA[k] = x;\nN++;',
            right: 'for (int i = N; i > k; i--)\n    A[i] = A[i - 1];\nA[k] = x;\nN++;'
          },
          {
            name: 'Xóa phần tử nhưng dời sai chiều',
            symptom: 'Các phần tử từ vị trí k trở đi đều bị thay bằng một giá trị giống nhau.',
            cause: 'Dùng A[i] = A[i - 1] khi duyệt i tăng làm lan giá trị A[k] thay vì kéo các phần tử sau sang trái.',
            fix: 'Dời sang trái: for (int i = k + 1; i < N; i++) A[i - 1] = A[i]; rồi N--;',
            wrong: 'for (int i = k + 1; i < N; i++)\n    A[i] = A[i - 1];\nN--;',
            right: 'for (int i = k + 1; i < N; i++)\n    A[i - 1] = A[i];\nN--;'
          },
          {
            name: 'Đổi chỗ hai phần tử nhưng thiếu biến trung gian',
            symptom: 'Sau khi sắp xếp, mảng bị mất nhiều giá trị (các phần tử bị nhân đôi thành cùng một số).',
            cause: 'Viết A[i] = A[j]; A[j] = A[i]; — sau lệnh đầu A[i] đã mất giá trị cũ nên không thể gán lại cho A[j].',
            fix: 'Dùng biến tạm tmp (hoặc hàm swap): tmp = A[i]; A[i] = A[j]; A[j] = tmp;',
            wrong: 'if (A[i] > A[j]) {\n    A[i] = A[j];\n    A[j] = A[i];\n}',
            right: 'if (A[i] > A[j]) {\n    int tmp = A[i];\n    A[i] = A[j];\n    A[j] = tmp;\n}'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Chèn x vào vị trí k',
            prompt: 'Đọc vào dãy số có n phần tử (n < 100), đọc số x và vị trí k nguyên. Chèn x vào vị trí k của dãy (nếu k > n thì chèn vào cuối dãy) và in dãy sau khi chèn.',
            input: 'n, dãy n số nguyên, x, k.',
            output: 'Dãy sau khi chèn.',
            hint: 'Nếu k > n thì k = n; dời ngược for (i = n; i > k; i--) A[i] = A[i-1]; A[k] = x; n++;',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[100], n, x, k;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> A[i];\n    cin >> x >> k;\n    if (k > n) k = n;\n    if (k < 0) k = 0;\n    for (int i = n; i > k; i--) A[i] = A[i - 1];\n    A[k] = x;\n    n++;\n    for (int i = 0; i < n; i++) cout << A[i] << " ";\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Xóa phần tử tại vị trí k',
            prompt: 'Nhập dãy n số nguyên (n < 100) và vị trí k (0 ≤ k < n). Xóa phần tử tại vị trí k và in dãy kết quả.',
            input: 'n, dãy n số nguyên, k.',
            output: 'Dãy sau khi xóa.',
            hint: 'for (i = k + 1; i < n; i++) A[i-1] = A[i]; n--;',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[100], n, k;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> A[i];\n    cin >> k;\n    for (int i = k + 1; i < n; i++) A[i - 1] = A[i];\n    n--;\n    for (int i = 0; i < n; i++) cout << A[i] << " ";\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Sắp xếp tăng dần bằng thuật toán lựa chọn',
            prompt: 'Nhập mảng n số nguyên (n < 100). Hiển thị dãy vừa nhập. Sắp xếp dãy theo thứ tự tăng dần bằng thuật toán lựa chọn và hiển thị dãy sau khi sắp xếp.',
            input: 'n và n số nguyên.',
            output: 'Dãy ban đầu và dãy đã sắp xếp.',
            hint: 'Hai vòng for: i từ 0 đến n-2, j từ i+1 đến n-1; nếu A[i] > A[j] thì đổi chỗ bằng biến tạm.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[100], n;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> A[i];\n    cout << "Day ban dau: ";\n    for (int i = 0; i < n; i++) cout << A[i] << " ";\n    for (int i = 0; i < n - 1; i++)\n        for (int j = i + 1; j < n; j++)\n            if (A[i] > A[j]) {\n                int tmp = A[i]; A[i] = A[j]; A[j] = tmp;\n            }\n    cout << "\\nDay sap xep: ";\n    for (int i = 0; i < n; i++) cout << A[i] << " ";\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 5 ===================== */
      {
        id: 'c5-r5',
        num: 5,
        title: 'Tìm kiếm tuần tự, tìm kiếm nhị phân và bài tập tổng hợp',
        desc: 'Thuật toán tìm kiếm tuần tự (Linear Search), tìm kiếm nhị phân (Binary Search) trên dãy đã sắp xếp và các bài tập tổng hợp trên mảng, ma trận.',
        minutes: 40,
        keywords: ['tìm kiếm tuần tự', 'tìm kiếm nhị phân', 'linear search', 'binary search', 'bài tập tổng hợp'],
        objectives: [
          'Trình bày ý tưởng và cài đặt tìm kiếm tuần tự, trả về vị trí đầu tiên hoặc −1.',
          'Trình bày ý tưởng và cài đặt tìm kiếm nhị phân, nắm điều kiện áp dụng (dãy đã sắp xếp).',
          'Theo dõi được các bước thu hẹp khoảng tìm kiếm của Binary Search.',
          'Vận dụng tổng hợp đếm, tìm kiếm, chèn, xóa, sắp xếp để giải bài tập trên mảng.'
        ],
        theory: [
          { t: 'h3', x: 'Tìm kiếm tuần tự (Linear Search)' },
          { t: 'p', x: 'Tìm kiếm tuần tự thực hiện theo ý tưởng trực tiếp: <b>bắt đầu từ phần tử đầu tiên, duyệt qua từng phần tử</b> cho đến khi tìm được đích hoặc kết luận không tìm được.' },
          { t: 'code', lang: 'cpp', code: 'int LinearSearch(int A[], int n, int x)\n{\n    for (int i = 0; i < n; i++)\n        if (A[i] == x)\n            return i;\n    return -1;\n}' },
          { t: 'p', x: 'Hàm trả về chỉ số i của phần tử đầu tiên bằng x; nếu duyệt hết mảng mà không gặp thì trả về −1. Tìm kiếm tuần tự không đòi hỏi mảng phải được sắp xếp.' },
          { t: 'h3', x: 'Tìm kiếm nhị phân (Binary Search)' },
          { t: 'p', x: 'Tìm kiếm nhị phân (còn gọi là tìm kiếm nửa khoảng, tìm kiếm logarit) dựa trên việc <b>chia đôi khoảng đang xét sau mỗi lần lặp</b>, sau đó xét tiếp trong nửa khoảng có khả năng chứa giá trị cần tìm, cho đến khi không chia đôi khoảng được nữa. Thuật toán <b class="rd-key">chỉ áp dụng được cho danh sách đã có thứ tự (đã sắp xếp)</b>.' },
          { t: 'code', lang: 'cpp', code: 'int BinarySearch(int A[], int n, int x)\n{\n    int left = 0, right = n - 1, mid;\n    while (left <= right)\n    {\n        mid = (left + right) / 2;\n        if (A[mid] == x)\n            return mid;\n        if (A[mid] > x)\n            right = mid - 1;\n        else if (A[mid] < x)\n            left = mid + 1;\n    }\n    return -1;\n}' },
          { t: 'p', x: 'Cách hoạt động: mỗi bước xét phần tử giữa <code>mid</code> của đoạn [left, right]. Nếu A[mid] bằng x → trả về mid. Nếu A[mid] &gt; x thì đáp án (nếu có) chỉ nằm bên trái → right = mid − 1. Nếu A[mid] &lt; x thì đích nằm bên phải → left = mid + 1. Khi left vượt quá right mà chưa tìm thấy thì trả về −1.' },
          {
            t: 'table',
            head: ['Tiêu chí', 'Tìm kiếm tuần tự', 'Tìm kiếm nhị phân'],
            rows: [
              ['Điều kiện dữ liệu', 'Không cần sắp xếp', 'Dãy phải được sắp xếp tăng (hoặc giảm)'],
              ['Ý tưởng', 'Duyệt lần lượt từ đầu đến cuối', 'So sánh với phần tử giữa, loại bỏ một nửa mỗi bước'],
              ['Kết quả', 'Chỉ số đầu tiên tìm thấy hoặc −1', 'Chỉ số tìm thấy hoặc −1'],
              ['Tình huống phù hợp', 'Dãy nhỏ, chưa sắp xếp', 'Dãy lớn đã sắp xếp, cần tìm nhanh']
            ]
          },
          { t: 'h3', x: 'Bài tập tổng hợp trên mảng, ma trận' },
          { t: 'ul', items: [
            'Nhập n (10 &lt; n &lt; 100) và dãy số nguyên; hiển thị các số nguyên tố, tính tổng và TBC các số chia hết cho 5, tìm các số chính phương, tìm min/max.',
            'Chèn số x vào vị trí k; xóa số nguyên ở vị trí k; xóa các số chính phương có trong dãy.',
            'Với dãy đã sắp xếp tăng dần: nhập thêm một số mới và chèn vào đúng vị trí để dãy vẫn tăng dần.',
            'Với ma trận vuông: đưa ra ma trận tam giác dưới và tam giác trên; tìm hàng/cột có tổng lớn nhất; tìm số lớn nhất/nhỏ nhất và vị trí; lập ma trận dấu s[i][j] = 1 nếu u[i][j] &gt; 0, 0 nếu bằng 0, −1 nếu âm.'
          ] },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Quy trình tìm kiếm nhị phân đầy đủ',
            x: 'Bước 1: sắp xếp dãy tăng dần (Selection sort hoặc Bubble sort). Bước 2: gọi BinarySearch(A, n, x). Nếu kết quả là −1 thì thông báo không tìm thấy, ngược lại in vị trí tìm được.'
          }
        ],
        examples: [
          {
            title: 'Tìm kiếm tuần tự trong mảng',
            problem: 'Cho dãy A = {4, 9, 7, 9, 2} gồm 5 phần tử và số nguyên x. Tìm vị trí đầu tiên của x bằng tìm kiếm tuần tự (trả về vị trí đầu tiên thấy x, nếu không thấy trả về −1).',
            approach: [
              'Viết hàm LinearSearch duyệt i = 0…n−1, gặp A[i] == x thì return i.',
              'Nếu duyệt hết không gặp, return −1.',
              'Thử x = 9: gặp tại i = 1 (dù còn 9 ở i = 3) → trả về 1.',
              'Thử x = 5: không có → trả về −1.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint LinearSearch(int A[], int n, int x) {\n    for (int i = 0; i < n; i++)\n        if (A[i] == x)\n            return i;\n    return -1;\n}\nint main(){\n    int A[] = {4, 9, 7, 9, 2}, n = 5, x;\n    cout << "Nhap x = "; cin >> x;\n    int kq = LinearSearch(A, n, x);\n    if (kq != -1) cout << "Tim thay tai vi tri " << kq;\n    else cout << "Khong tim thay";\n    return 0;\n}',
            output: 'Nhap x = 9\nTim thay tai vi tri 1\n\nNhap x = 5\nKhong tim thay',
            explain: [
              'x = 9: i = 0 (4), i = 1 (9) → return 1 ngay, không duyệt tiếp.',
              'x = 5: duyệt hết 5 phần tử rồi return −1.',
              'Kết quả −1 được dùng làm giá trị báo hiệu "không tìm thấy" (khác với vị trí 0 hợp lệ).'
            ]
          },
          {
            title: 'Tìm kiếm nhị phân trên dãy đã sắp xếp',
            problem: 'Cho dãy tăng dần A = {1, 3, 5, 7, 9, 11, 13} gồm 7 phần tử. Tìm vị trí của x = 9 bằng tìm kiếm nhị phân; thử thêm x = 6 (không có trong dãy).',
            approach: [
              'Ban đầu left = 0, right = 6.',
              'mid = 3, A[3] = 7 < 9 → left = 4.',
              'mid = (4 + 6)/2 = 5, A[5] = 11 > 9 → right = 4.',
              'mid = (4 + 4)/2 = 4, A[4] = 9 == x → trả về 4.',
              'Với x = 6: các bước loại dần, cuối cùng left > right → trả về −1.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint BinarySearch(int A[], int n, int x) {\n    int left = 0, right = n - 1, mid;\n    while (left <= right) {\n        mid = (left + right) / 2;\n        if (A[mid] == x) return mid;\n        if (A[mid] > x) right = mid - 1;\n        else if (A[mid] < x) left = mid + 1;\n    }\n    return -1;\n}\nint main(){\n    int A[] = {1, 3, 5, 7, 9, 11, 13}, n = 7, x;\n    cout << "Nhap x = "; cin >> x;\n    int kq = BinarySearch(A, n, x);\n    if (kq != -1) cout << "Tim thay tai vi tri " << kq;\n    else cout << "Khong tim thay";\n    return 0;\n}',
            output: 'Nhap x = 9\nTim thay tai vi tri 4\n\nNhap x = 6\nKhong tim thay',
            explain: [
              'x = 9: chỉ mất 3 bước so sánh (mid = 3, 5, 4) để tìm ra trong dãy 7 phần tử.',
              'Sau mỗi bước, khoảng [left, right] co lại một nửa.',
              'Với x = 6: left cuối cùng vượt right (left = 3, right = 2) nên vòng lặp dừng, trả về −1.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Dùng tìm kiếm nhị phân trên dãy chưa sắp xếp',
            symptom: 'Hàm trả về −1 dù giá trị x chắc chắn có trong dãy.',
            cause: 'Binary Search dựa vào tính có thứ tự để loại bỏ một nửa khoảng; dãy lộn xộn làm loại nhầm nửa chứa kết quả.',
            fix: 'Sắp xếp dãy tăng dần trước rồi mới gọi BinarySearch (hoặc dùng LinearSearch nếu không muốn sắp xếp).',
            wrong: 'int A[] = {9, 1, 7, 3, 5};\nint kq = BinarySearch(A, 5, 7);   // chua sap xep',
            right: '// sap xep A tang dan truoc\nint kq = BinarySearch(A, 5, 7);'
          },
          {
            name: 'Cập nhật left = mid hoặc right = mid gây vòng lặp vô hạn',
            symptom: 'Chương trình treo khi tìm giá trị không có trong dãy.',
            cause: 'Khi left == right (hoặc left + 1 == right), mid trùng left; gán left = mid không thu hẹp khoảng nên điều kiện left <= right luôn đúng.',
            fix: 'Luôn thu hẹp qua mid: right = mid - 1; hoặc left = mid + 1;.',
            wrong: 'if (A[mid] > x)\n    right = mid;\nelse if (A[mid] < x)\n    left = mid;',
            right: 'if (A[mid] > x)\n    right = mid - 1;\nelse if (A[mid] < x)\n    left = mid + 1;'
          },
          {
            name: 'Không phân biệt "không tìm thấy" với vị trí 0',
            symptom: 'Khi không tìm thấy, chương trình báo “Tim thay tai vi tri 0” hoặc kiểm tra kq >= 0 luôn đúng.',
            cause: 'Trả về 0 để báo không tìm thấy, nhưng 0 là vị trí hợp lệ của phần tử đầu mảng.',
            fix: 'Quy ước trả về −1 khi không tìm thấy và kiểm tra if (kq != -1).',
            wrong: 'int LinearSearch(int A[], int n, int x) {\n    for (int i = 0; i < n; i++)\n        if (A[i] == x) return i;\n    return 0;   // trung voi vi tri hop le\n}',
            right: 'int LinearSearch(int A[], int n, int x) {\n    for (int i = 0; i < n; i++)\n        if (A[i] == x) return i;\n    return -1;\n}'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Hàm tìm kiếm tuần tự',
            prompt: 'Viết hàm LinearSearch(int A[], int n, int x) trả về vị trí đầu tiên của x trong mảng A gồm n phần tử, nếu không có trả về -1. Nhập mảng và x trong main, in kết quả.',
            input: 'n, dãy n số nguyên, x.',
            output: 'Vị trí tìm thấy hoặc thông báo không tìm thấy.',
            hint: 'Duyệt i = 0…n-1, nếu A[i] == x return i; cuối hàm return -1.',
            solution: '#include <iostream>\nusing namespace std;\nint LinearSearch(int A[], int n, int x) {\n    for (int i = 0; i < n; i++)\n        if (A[i] == x) return i;\n    return -1;\n}\nint main() {\n    int A[100], n, x;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> A[i];\n    cin >> x;\n    int kq = LinearSearch(A, n, x);\n    if (kq != -1) cout << "Tim thay tai vi tri " << kq;\n    else cout << "Khong tim thay";\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Sắp xếp rồi tìm kiếm nhị phân',
            prompt: 'Nhập dãy n số nguyên (n < 100) và số nguyên x. Sắp xếp dãy theo thứ tự tăng dần, sau đó dùng tìm kiếm nhị phân cho biết x có trong dãy hay không và ở vị trí nào.',
            input: 'n, dãy n số nguyên, x.',
            output: 'Dãy đã sắp xếp và kết quả tìm kiếm.',
            hint: 'Dùng Selection sort (hai vòng for đổi chỗ) rồi gọi BinarySearch; in kết quả hoặc thông báo không tìm thấy.',
            solution: '#include <iostream>\nusing namespace std;\nint BinarySearch(int A[], int n, int x) {\n    int left = 0, right = n - 1, mid;\n    while (left <= right) {\n        mid = (left + right) / 2;\n        if (A[mid] == x) return mid;\n        if (A[mid] > x) right = mid - 1;\n        else left = mid + 1;\n    }\n    return -1;\n}\nint main() {\n    int A[100], n, x;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> A[i];\n    for (int i = 0; i < n - 1; i++)\n        for (int j = i + 1; j < n; j++)\n            if (A[i] > A[j]) { int t = A[i]; A[i] = A[j]; A[j] = t; }\n    cout << "Day sap xep: ";\n    for (int i = 0; i < n; i++) cout << A[i] << " ";\n    cin >> x;\n    int kq = BinarySearch(A, n, x);\n    if (kq != -1) cout << "\\nTim thay tai vi tri " << kq;\n    else cout << "\\nKhong tim thay";\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Chèn số mới vào dãy đã sắp xếp tăng dần',
            prompt: 'Nhập dãy n số nguyên (n < 100) và sắp xếp theo thứ tự tăng dần. Nhập thêm một số nguyên x và chèn x vào đúng vị trí để dãy vẫn tăng dần, in dãy kết quả.',
            input: 'n, dãy n số nguyên, x.',
            output: 'Dãy sau khi chèn x, vẫn tăng dần.',
            hint: 'Sắp xếp tăng dần; tìm vị trí k đầu tiên mà A[k] > x (nếu không có k = n); dời ngược từ n về k rồi A[k] = x.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int A[100], n, x;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> A[i];\n    for (int i = 0; i < n - 1; i++)\n        for (int j = i + 1; j < n; j++)\n            if (A[i] > A[j]) { int t = A[i]; A[i] = A[j]; A[j] = t; }\n    cin >> x;\n    int k = 0;\n    while (k < n && A[k] <= x) k++;\n    for (int i = n; i > k; i--) A[i] = A[i - 1];\n    A[k] = x;\n    n++;\n    for (int i = 0; i < n; i++) cout << A[i] << " ";\n    return 0;\n}'
          }
        ]
      }
    ]
  }
]);

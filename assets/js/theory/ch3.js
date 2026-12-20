/* ============================================================
   Chương 3 — Các cấu trúc điều khiển
   Nội dung biên soạn từ tài liệu học phần Nhập môn lập trình (K67), Chương 3
   ============================================================ */
window.THEORY_CHAPTERS = (window.THEORY_CHAPTERS || []).concat([
  {
    id: 'c3',
    num: 3,
    title: 'Các cấu trúc điều khiển',
    short: 'Cấu trúc điều khiển',
    desc: 'Câu lệnh lựa chọn if, if…else, if nhiều lựa chọn, if lồng nhau, switch…case và các bài toán rẽ nhánh tiêu biểu: phương trình, xếp loại, tam giác, ngày tháng.',
    objectives: [
      'Viết đúng cú pháp và ý nghĩa của câu lệnh if, if…else, if nhiều lựa chọn và if lồng nhau.',
      'Xây dựng được biểu thức điều kiện đơn và điều kiện kết hợp với toán tử quan hệ, logic.',
      'Sử dụng thành thạo switch…case, phân biệt điểm khác với if…else và tránh lỗi quên break.',
      'Giải quyết được các bài toán rẽ nhánh thực tế: giải phương trình, xếp loại điểm, kiểm tra tam giác, kiểm tra ngày tháng.',
      'Biết kết hợp kiểm tra dữ liệu đầu vào trước khi tính toán trong chương trình.'
    ],
    readings: [
      /* ===================== BÀI 1 ===================== */
      {
        id: 'c3-r1',
        num: 1,
        title: 'Câu lệnh if và điều kiện trong C++',
        desc: 'Cú pháp câu lệnh if, biểu thức điều kiện đơn và kết hợp, cách kiểm tra dữ liệu bằng điều kiện logic.',
        minutes: 30,
        keywords: ['if', 'điều kiện', 'toán tử quan hệ', 'toán tử logic', 'rẽ nhánh'],
        objectives: [
          'Hiểu được câu lệnh lựa chọn và cú pháp câu lệnh if.',
          'Viết được biểu thức điều kiện đơn với toán tử quan hệ và điều kiện kết hợp với toán tử logic.',
          'Giải thích được quy ước đúng/sai theo giá trị 0 và khác 0 trong C++.',
          'Áp dụng if để kiểm tra một điều kiện và thực hiện câu lệnh hoặc khối lệnh tương ứng.'
        ],
        theory: [
          { t: 'h3', x: 'Câu lệnh lựa chọn' },
          { t: 'p', x: 'Trong cuộc sống cũng như lập trình, nhiều công việc phải tùy theo điều kiện mà thực hiện cách này hay cách khác. Các cấu trúc điều khiển giúp điều hướng luồng thực hiện chương trình. Hai câu lệnh lựa chọn cơ bản trong C++ là <code>if</code> và <code>switch</code>.' },
          { t: 'p', x: '<b class="rd-key">Câu lệnh if</b> có cú pháp:' },
          { t: 'code', lang: 'cpp', code: 'if (bieu_thuc_dieu_kien)\n    cau_lenh;' },
          { t: 'ul', items: [
            '<b>bieu_thuc_dieu_kien</b>: biểu thức logic trả về <code>true</code> hoặc <code>false</code>.',
            '<b>cau_lenh</b>: có thể là một câu lệnh đơn kết thúc bằng dấu <code>;</code>, hoặc một khối lệnh đặt trong cặp <code>{ }</code>.'
          ] },
          { t: 'p', x: 'Cách thực hiện: kiểm tra biểu thức điều kiện; nếu <b>đúng</b> thì thực hiện câu lệnh rồi đi tiếp; nếu <b>sai</b> thì bỏ qua câu lệnh và đi thẳng tới câu lệnh kế tiếp.' },

          { t: 'h3', x: 'Biểu thức điều kiện' },
          { t: 'p', x: 'Tài liệu nhấn mạnh: biểu thức điều kiện trả về giá trị logic đúng/sai; trong C++, <b class="rd-key">giá trị khác 0 là đúng (true)</b> và <b class="rd-key">giá trị bằng 0 là sai (false)</b>. Vì vậy <code>if (2 + 5)</code> là hợp lệ (luôn đúng), còn <code>if (0)</code> luôn sai. Tuy nhiên nên viết điều kiện rõ nghĩa bằng các phép so sánh.' },
          { t: 'p', x: '<b>Điều kiện đơn</b> sử dụng các phép toán so sánh <code>&gt;</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;=</code>, <code>==</code>, <code>!=</code>:' },
          { t: 'code', lang: 'cpp', code: 'if (a > 0) ...\nif (a + b > 0) ...\nif (a == 0) ...\nif (ch == \'Y\') ...\nif (a != b) ...\nif (a % 2 == 0) ...' },
          { t: 'p', x: '<b>Điều kiện kết hợp</b> dùng toán tử quan hệ kết hợp với toán tử logic <code>&amp;&amp;</code> (và), <code>||</code> (hoặc), <code>!</code> (phủ định). Ví dụ điều kiện 0 &lt; x ≤ 12 phải viết là <code>x &gt; 0 &amp;&amp; x &lt;= 12</code>; điều kiện a, b, c là ba cạnh tam giác: <code>((a + b &gt; c) &amp;&amp; (a + c &gt; b) &amp;&amp; (b + c &gt; a) &amp;&amp; (a &gt; 0) &amp;&amp; (b &gt; 0) &amp;&amp; (c &gt; 0))</code>.' },
          { t: 'p', x: 'Ví dụ câu lệnh if với khối lệnh: chỉ thực hiện phép chia khi mẫu khác 0:' },
          { t: 'code', lang: 'cpp', code: 'if (b != 0) {\n    s = a / b;\n    cout << s;\n}' },
          {
            t: 'callout',
            x: 'Điều kiện khoảng <b>không viết được</b> dạng <code>0 &lt; x &lt;= 12</code> trong C++ (vì được hiểu theo thứ tự ưu tiên và luôn cho kết quả sai logic). Luôn tách thành hai so sánh nối với <code>&amp;&amp;</code>: <code>x &gt; 0 &amp;&amp; x &lt;= 12</code>.'
          }
        ],
        examples: [
          {
            title: 'Kiểm tra số chẵn bằng câu lệnh if',
            problem: 'Nhập vào một số nguyên a, in ra thông báo “a la so chan” nếu a là số chẵn.',
            approach: [
              'Nhập số nguyên a.',
              'Kiểm tra điều kiện a % 2 == 0 (phần dư khi chia 2 bằng 0).',
              'Nếu đúng thì in thông báo; sai thì không in gì.',
              'Thử với a = 6 (chẵn) và a = 7 (lẻ).'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    int a;\n    cout << "Nhap vao mot so: "; cin >> a;\n    if (a % 2 == 0)\n        cout << a << " la so chan";\n    return 0;\n}',
            output: 'Lan 1:\nNhap vao mot so: 6\n6 la so chan\n\nLan 2:\nNhap vao mot so: 7\n(khong in gi them)',
            explain: [
              'a % 2 == 0 là điều kiện đơn dùng toán tử quan hệ ==.',
              'Với a = 6: 6 % 2 = 0 nên điều kiện đúng, câu lệnh cout được thực hiện.',
              'Với a = 7: 7 % 2 = 1 nên điều kiện sai, câu lệnh bị bỏ qua; chương trình in ra dòng “Nhap vao mot so: 7” rồi kết thúc.'
            ]
          },
          {
            title: 'Tìm giá trị lớn nhất trong hai số chỉ với if',
            problem: 'Nhập hai số nguyên a, b và tìm giá trị lớn nhất mà chưa dùng else.',
            approach: [
              'Giả sử giá trị lớn nhất max = a.',
              'Dùng if: nếu b > max thì cập nhật max = b.',
              'In max ra màn hình.',
              'Thử với a = 3, b = 8: b > 3 nên max = 8.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a, b, max;\n    cout << "Nhap vao 2 so a va b: ";\n    cin >> a >> b;\n    max = a;\n    if (b > max)\n        max = b;\n    cout << "Gia tri lon nhat la: " << max;\n    return 0;\n}',
            output: 'Nhap vao 2 so a va b: 3 8\nGia tri lon nhat la: 8',
            explain: [
              'max được gán giá trị ban đầu là a (ứng viên lớn nhất).',
              'Điều kiện b > max kiểm tra xem b có lớn hơn ứng viên hiện tại không; nếu có thì thay max bằng b.',
              'Nếu b ≤ a, max giữ nguyên là a; kết quả luôn đúng nhờ cách chọn ứng viên ban đầu.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Dùng dấu = thay vì == trong điều kiện',
            symptom: 'if (a = 5) luôn được coi là đúng với mọi a, chương trình chạy sai logic.',
            cause: 'Dấu = là phép gán (gán 5 cho a và biểu thức có giá trị 5 khác 0 nên luôn đúng); so sánh bằng phải dùng ==.',
            fix: 'Dùng == để so sánh: if (a == 5).',
            wrong: 'if (a = 5)\n    cout << "a bang 5";',
            right: 'if (a == 5)\n    cout << "a bang 5";'
          },
          {
            name: 'Viết điều kiện khoảng theo kiểu toán học',
            symptom: 'if (0 < x <= 12) luôn cho kết quả đúng kể cả khi x = 20, khiến chương trình nhận mọi số.',
            cause: 'C++ tính 0 < x được 0 hoặc 1, rồi so sánh tiếp 1 <= 12 luôn đúng.',
            fix: 'Viết tách thành hai điều kiện kết hợp bằng &&: x > 0 && x <= 12.',
            wrong: 'if (0 < x <= 12)\n    cout << "Hop le";',
            right: 'if (x > 0 && x <= 12)\n    cout << "Hop le";'
          },
          {
            name: 'Đặt dấu chấm phẩy ngay sau điều kiện if',
            symptom: 'if (a % 2 == 0); cout << "Chan"; — thông báo luôn in ra với mọi số.',
            cause: 'Dấu ; tạo thành câu lệnh rỗng làm thân của if; cout không còn thuộc if nữa.',
            fix: 'Không đặt dấu ; sau dòng if; đặt câu lệnh hoặc khối { } ngay bên dưới.',
            wrong: 'if (a % 2 == 0);\n    cout << "Chan";',
            right: 'if (a % 2 == 0)\n    cout << "Chan";'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Kiểm tra số không âm',
            prompt: 'Nhập số nguyên n. Dùng câu lệnh if in ra thông báo “n la so khong am” nếu n ≥ 0.',
            input: 'Số nguyên n.',
            output: 'Thông báo nếu điều kiện đúng.',
            hint: 'Điều kiện đơn n >= 0.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    if (n >= 0)\n        cout << n << " la so khong am";\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Tìm số lớn nhất trong hai số dùng if',
            prompt: 'Nhập hai số thực a, b. Dùng câu lệnh if (không dùng else) để in ra giá trị lớn nhất.',
            input: 'Hai số thực a, b.',
            output: 'Giá trị lớn nhất.',
            hint: 'Gán max = a; if (b > max) max = b;',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double a, b, max;\n    cin >> a >> b;\n    max = a;\n    if (b > max) max = b;\n    cout << "Max = " << max;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Kiểm tra ba cạnh tam giác bằng điều kiện kết hợp',
            prompt: 'Nhập ba số thực a, b, c. Dùng một câu lệnh if với điều kiện kết hợp để kiểm tra ba số có phải ba cạnh của một tam giác không (các cạnh dương và tổng hai cạnh bất kỳ lớn hơn cạnh còn lại).',
            input: 'Ba số thực a, b, c.',
            output: 'Thông báo “La ba canh tam giac” hoặc “Khong phai ba canh tam giac”.',
            hint: 'Kết hợp && của các điều kiện a > 0, b > 0, c > 0, a + b > c, a + c > b, b + c > a.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double a, b, c;\n    cin >> a >> b >> c;\n    if (a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a)\n        cout << "La ba canh tam giac";\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 2 ===================== */
      {
        id: 'c3-r2',
        num: 2,
        title: 'if…else, if nhiều lựa chọn và if lồng nhau',
        desc: 'Câu lệnh if…else và toán tử điều kiện, cấu trúc if nhiều lựa chọn, if lồng nhau và các lỗi thường gặp khi lồng nhánh.',
        minutes: 35,
        keywords: ['if else', 'else if', 'if lồng nhau', 'toán tử điều kiện', 'năm nhuận'],
        objectives: [
          'Viết đúng cấu trúc if…else và diễn đạt tương đương bằng toán tử điều kiện ?:.',
          'Sử dụng if nhiều lựa chọn (if – else if – else) cho các trường hợp loại trừ nhau.',
          'Sử dụng if lồng nhau để giải các bài toán có điều kiện phụ thuộc.',
          'Nhận biết và tránh các lỗi: thiếu khối lệnh, else treo, gán nhầm trong điều kiện.'
        ],
        theory: [
          { t: 'h3', x: 'Cấu trúc if…else' },
          { t: 'code', lang: 'cpp', code: 'if (bieu_thuc_dieu_kien)\n    cau_lenh_1;\nelse\n    cau_lenh_2;\ncau_lenh_ke_tiep;' },
          { t: 'p', x: 'Nếu điều kiện <b>đúng</b> thì thực hiện <code>cau_lenh_1</code>, ngược lại (điều kiện <b>sai</b>) thực hiện <code>cau_lenh_2</code>; sau đó cả hai nhánh đều đi tới <code>cau_lenh_ke_tiep</code>. Câu lệnh ở mỗi nhánh có thể là một khối lệnh đặt trong <code>{ }</code>. Ví dụ:' },
          { t: 'code', lang: 'cpp', code: 'if (a > b)\n    max = a;\nelse\n    max = b;' },
          { t: 'p', x: 'Cấu trúc if…else có thể viết gọn bằng <b class="rd-key">toán tử điều kiện (ba ngôi)</b> <code>? :</code>: <code>max = (a &gt; b) ? a : b;</code> — nếu điều kiện đúng nhận <code>a</code>, ngược lại nhận <code>b</code>.' },
          { t: 'p', x: 'Nhắc lại quy ước: biểu thức điều kiện trả về giá trị logic; giá trị khác 0 là đúng, bằng 0 là sai. Ví dụ <code>if (2 + 5)</code> được chấp nhận vì 7 khác 0 (luôn đúng).' },

          { t: 'h3', x: 'Cấu trúc if với nhiều lựa chọn' },
          { t: 'p', x: 'Khi cần chọn một trong nhiều phương án, dùng <code>if … else if … else</code>:' },
          { t: 'code', lang: 'cpp', code: 'if (dieu_kien_1)\n    cau_lenh_1;\nelse if (dieu_kien_2)\n    cau_lenh_2;\nelse\n    cau_lenh_3;' },
          { t: 'p', x: 'Chương trình kiểm tra lần lượt: điều kiện 1 đúng thì làm câu lệnh 1 và bỏ qua phần còn lại; nếu sai thì xét điều kiện 2; … nếu tất cả điều kiện đều sai thì thực hiện nhánh <code>else</code>. Nhánh <code>else</code> là tùy chọn. Ví dụ đọc số 1 đến 10 và in tên tiếng Anh (One, Two, …, Ten), nếu số khác thì in “Nhap sai!”.' },
          { t: 'ol', items: [
            'Nhánh <code>if</code>: điều kiện 1 đúng → thực hiện câu lệnh 1 và bỏ qua toàn bộ các nhánh còn lại.',
            'Nhánh <code>else if</code>: chỉ được xét khi các điều kiện đứng trước đều sai.',
            'Nhánh <code>else</code>: chỉ thực hiện khi mọi điều kiện đều sai (có thể bỏ qua).',
            'Tại mỗi lần chạy, chương trình thực hiện <b>tối đa một</b> nhánh trong chuỗi lựa chọn.'
          ] },

          { t: 'h3', x: 'Cấu trúc if lồng nhau' },
          { t: 'p', x: 'Có thể đặt một câu lệnh <code>if</code> bên trong thân của <code>if</code> hoặc <code>else</code> khác — gọi là <b class="rd-key">if lồng nhau</b>. Cấu trúc này dùng khi điều kiện phụ chỉ cần xét sau khi một điều kiện chính đã đúng (hoặc sai).' },
          { t: 'code', lang: 'cpp', code: 'if (dieu_kien_1) {\n    if (dieu_kien_2)\n        cau_lenh_1;\n    else\n        cau_lenh_2;\n}\nelse\n    cau_lenh_3;' },
          { t: 'p', x: 'Ví dụ giải phương trình bậc nhất ax + b = 0: xét <code>a == 0</code> trước; nếu a khác 0 thì có nghiệm duy nhất <code>-b/a</code>; nếu a == 0 thì lồng thêm kiểm tra <code>b == 0</code> để biết phương trình vô số nghiệm hay vô nghiệm.' },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Mẹo viết if lồng nhau',
            x: 'Nên dùng khối lệnh <code>{ }</code> cho mọi nhánh if/else để ý định rõ ràng và tránh lỗi “else treo”. Công cụ biên dịch sẽ báo lỗi dễ hiểu hơn khi khối lệnh đầy đủ.'
          }
        ],
        examples: [
          {
            title: 'Giải phương trình bậc nhất ax + b = 0 bằng if lồng nhau',
            problem: 'Nhập hai hệ số thực a, b và giải phương trình ax + b = 0 (xét đủ các trường hợp a = 0 và a ≠ 0).',
            approach: [
              'Nhập a, b.',
              'Nếu a == 0: xét b == 0 → vô số nghiệm, ngược lại vô nghiệm (if lồng nhau).',
              'Ngược lại (a ≠ 0): in nghiệm duy nhất −b/a.',
              'Thử các trường hợp: (2, −4), (0, 0), (0, 5).'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    double a, b;\n    cout << "Nhap he so a: "; cin >> a;\n    cout << "Nhap he so b: "; cin >> b;\n    if (a == 0) {\n        if (b == 0)\n            cout << "Phuong trinh vo so nghiem";\n        else\n            cout << "Phuong trinh vo nghiem";\n    } else\n        cout << "Nghiem cua phuong trinh la: " << -b / a;\n    return 0;\n}',
            output: 'Truong hop a = 2, b = -4:\nNghiem cua phuong trinh la: 2\n\nTruong hop a = 0, b = 0:\nPhuong trinh vo so nghiem\n\nTruong hop a = 0, b = 5:\nPhuong trinh vo nghiem',
            explain: [
              'Nhánh a == 0 chứa if lồng nhau kiểm tra b.',
              'Với a = 2, b = −4: a ≠ 0 nên đi vào else, nghiệm x = −(−4)/2 = 2.',
              'a = 0, b = 0: 0·x + 0 = 0 đúng với mọi x nên vô số nghiệm.',
              'a = 0, b = 5: 0·x + 5 = 0 vô lý nên vô nghiệm.'
            ]
          },
          {
            title: 'Kiểm tra năm nhuận bằng if…else và điều kiện kết hợp',
            problem: 'Nhập năm dương lịch n, kiểm tra n có phải năm nhuận không. Biết năm nhuận nếu chia hết cho 4 và không chia hết cho 100, hoặc chia hết cho 400.',
            approach: [
              'Viết điều kiện: ((n % 4 == 0 && n % 100 != 0) || n % 400 == 0).',
              'Dùng if…else in thông báo tương ứng.',
              'Thử với 2024 (nhuận), 1900 (không nhuận), 2000 (nhuận).'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cout << "Nhap nam: "; cin >> n;\n    if ((n % 4 == 0 && n % 100 != 0) || n % 400 == 0)\n        cout << n << " la nam nhuan";\n    else\n        cout << n << " khong la nam nhuan";\n    return 0;\n}',
            output: 'Nhap nam: 2024\n2024 la nam nhuan\n\nNhap nam: 1900\n1900 khong la nam nhuan\n\nNhap nam: 2000\n2000 la nam nhuan',
            explain: [
              '2024 chia hết cho 4 và không chia hết cho 100 → nhuận.',
              '1900 chia hết cho 100 nhưng không chia hết cho 400 → không nhuận.',
              '2000 chia hết cho 400 → nhuận; dấu ngoặc đơn đảm bảo || được xét sau cùng.'
            ]
          },
          {
            title: 'Đoạn lệnh đúng hay sai — kiểm tra nhánh if và khối lệnh',
            problem: 'Xét đoạn lệnh: if (ch == \'a\' || ch == \'b\') cout << "Hello!"; else cout << "Goodbye!"; Cho biết in gì với ch = \'a\', ch = \'A\', ch = \'b\'.',
            approach: [
              'Điều kiện kết hợp bằng ||: đúng khi ch là \'a\' hoặc \'b\'.',
              'ch = \'a\': điều kiện đúng → in Hello!.',
              'ch = \'A\': khác \'a\' và \'b\' (phân biệt hoa/thường) → in Goodbye!.',
              'ch = \'b\': điều kiện đúng → in Hello!.'
            ],
            code: 'char ch = \'a\';\nif (ch == \'a\' || ch == \'b\')\n    cout << "Hello!";\nelse\n    cout << "Goodbye!";',
            output: 'ch = \'a\'  -> Hello!\nch = \'A\'  -> Goodbye!\nch = \'b\'  -> Hello!',
            explain: [
              'Biểu thức || cần ít nhất một vế đúng.',
              'Ký tự char so sánh theo mã ASCII nên \'A\' (65) khác \'a\' (97).',
              'Không có lỗi cú pháp; đây là đoạn lệnh hợp lệ.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Khai báo biến trong if mà quên khối lệnh',
            symptom: 'Biên dịch báo lỗi ‘else’ without a previous ‘if’ và biến s không tồn tại ngoài if.',
            cause: 'if chỉ điều khiển một câu lệnh duy nhất; dòng khai báo int s; và cout << s; tách rời khiến else không ghép được.',
            fix: 'Bọc toàn bộ các câu lệnh của nhánh trong cặp ngoặc nhọn { }.',
            wrong: 'if (b > 0)\n    int s = pow(a, 3) / b;\n    cout << s;\nelse\n    cout << "Khong thuc hien duoc!";',
            right: 'if (b > 0) {\n    int s = pow(a, 3) / b;\n    cout << s;\n} else {\n    cout << "Khong thuc hien duoc!";\n}'
          },
          {
            name: 'Else treo trong if lồng nhau',
            symptom: 'Nhánh else lại thuộc về if bên trong thay vì if bên ngoài như mong muốn.',
            cause: 'Trong C++, else luôn ghép với if gần nhất chưa có else nếu không có khối lệnh rõ ràng.',
            fix: 'Dùng ngoặc nhọn { } để xác định rõ phạm vi từng nhánh if/else.',
            wrong: 'if (a > 0)\n    if (b > 0)\n        cout << "Duong";\nelse\n    cout << "Khong";   // else nay thuoc if (b > 0)',
            right: 'if (a > 0) {\n    if (b > 0)\n        cout << "Duong";\n} else {\n    cout << "Khong";\n}'
          },
          {
            name: 'Gán nhầm trong điều kiện if…else',
            symptom: 'if (a = 0) lại luôn đi vào nhánh else dù a âm hay dương.',
            cause: 'Dùng = (gán 0 cho a) thay cho == (so sánh).',
            fix: 'Luôn dùng == cho phép so sánh bằng trong điều kiện.',
            wrong: 'if (a = 0)\n    cout << "Bang 0";\nelse\n    cout << "Khac 0";',
            right: 'if (a == 0)\n    cout << "Bang 0";\nelse\n    cout << "Khac 0";'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Tìm giá trị lớn nhất trong ba số',
            prompt: 'Nhập ba số thực a, b, c. Dùng if…else (hoặc if nhiều lựa chọn) in ra giá trị lớn nhất.',
            input: 'Ba số thực a, b, c.',
            output: 'Giá trị lớn nhất.',
            hint: 'Gán max = a; nếu b > max thì max = b; nếu c > max thì max = c.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double a, b, c, max;\n    cin >> a >> b >> c;\n    max = a;\n    if (b > max) max = b;\n    if (c > max) max = c;\n    cout << "Max = " << max;\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Kiểm tra năm nhuận',
            prompt: 'Nhập một năm dương lịch n, kiểm tra và in thông báo năm nhuận hoặc không nhuận theo quy tắc chia hết cho 4 (trừ chia hết cho 100) hoặc chia hết cho 400.',
            input: 'Số nguyên n (năm).',
            output: 'Thông báo năm nhuận / không nhuận.',
            hint: 'Điều kiện ((n % 4 == 0 && n % 100 != 0) || n % 400 == 0).',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    if ((n % 4 == 0 && n % 100 != 0) || n % 400 == 0)\n        cout << n << " la nam nhuan";\n    else\n        cout << n << " khong la nam nhuan";\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Giải phương trình bậc nhất đầy đủ',
            prompt: 'Nhập hai số thực a, b. Giải và biện luận phương trình ax + b = 0, in nghiệm hoặc thông báo “Vo so nghiem” / “Vo nghiem”.',
            input: 'Hai số thực a, b.',
            output: 'Nghiệm hoặc kết luận.',
            hint: 'Xét a == 0 trước; trong nhánh đó xét tiếp b == 0 (if lồng nhau).',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double a, b;\n    cin >> a >> b;\n    if (a == 0) {\n        if (b == 0) cout << "Vo so nghiem";\n        else cout << "Vo nghiem";\n    } else {\n        cout << "Nghiem x = " << -b / a;\n    }\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 3 ===================== */
      {
        id: 'c3-r3',
        num: 3,
        title: 'Câu lệnh switch…case',
        desc: 'Cấu trúc switch…case để chọn một trong nhiều phương án theo giá trị của biểu thức nguyên, ký tự hoặc bool; vai trò của break, default và lỗi fall-through.',
        minutes: 35,
        keywords: ['switch', 'case', 'break', 'default', 'toupper', 'fall-through'],
        objectives: [
          'Viết đúng cú pháp câu lệnh switch…case với các nhãn case, break và default.',
          'Xác định được kiểu dữ liệu hợp lệ của biểu thức trong switch và giá trị của các nhãn case.',
          'Giải thích được tác dụng của break và điều gì xảy ra khi quên break.',
          'Chọn switch hay if…else phù hợp cho từng bài toán cụ thể.'
        ],
        theory: [
          { t: 'h3', x: 'Khái niệm và cú pháp' },
          { t: 'p', x: 'Câu lệnh <b class="rd-key">switch</b> dùng để chọn một trong nhiều phương án: thực hiện một (hoặc một khối) câu lệnh dựa trên giá trị dữ liệu tại một thời điểm. Cú pháp:' },
          { t: 'code', lang: 'cpp', code: 'switch (bieuthuc)\n{\n    case HANG_1: cau_lenh_1; [break;]\n    case HANG_2: cau_lenh_2; [break;]\n    ...\n    case HANG_N: cau_lenh_N; [break;]\n    default: cau_lenh_mac_dinh;\n}' },
          { t: 'ul', items: [
            '<b>bieuthuc</b>: biểu thức trả về kiểu nguyên, kiểu ký tự (char) hoặc bool.',
            '<b>HANG_1, HANG_2, …</b>: các giá trị hằng của biểu thức để so khớp.',
            '<b>cau_lenh_i</b>: câu lệnh hoặc khối lệnh thực hiện khi biểu thức bằng hằng tương ứng.',
            '<b>default</b>: nhánh mặc định thực hiện khi không có case nào thỏa mãn; đây là phần tùy chọn.'
          ] },
          { t: 'p', x: 'Chương trình tính giá trị biểu thức, so sánh lần lượt với các hằng trong <code>case</code>; khi gặp hằng phù hợp sẽ bắt đầu thực hiện từ vị trí đó cho đến khi gặp <code>break</code> hoặc hết <code>switch</code>. Vì vậy cần chú ý <b class="rd-key">break</b>: nếu quên break, chương trình sẽ tiếp tục chạy xuống các case phía dưới (hiện tượng fall-through).' },
          {
            t: 'callout',
            x: 'Khi so sánh cùng một biểu thức với nhiều giá trị hằng rời rạc (giá trị 1, 2, 3…; ký tự \'A\', \'B\'…) thì <code>switch</code> gọn và dễ đọc hơn chuỗi <code>else if</code>. Ngược lại, điều kiện dạng khoảng (ví dụ 4 &lt; q &lt; 10) hay điều kiện logic phức tạp nên dùng <code>if…else</code>.'
          },

          { t: 'h3', x: 'Một số ứng dụng' },
          { t: 'ul', items: [
            'Đổi số ngày trong tuần sang tên thứ (case 2 → “Thu hai”, …, case 7 → “Thu bay”, default → “Chu nhat”).',
            'Nhập điểm chữ A, B, C, D, F và in điểm số theo thang 4; dùng <code>toupper</code> để chuyển chữ thường thành chữ hoa trước khi switch.',
            'Nhập một chữ cái in thường, kiểm tra nguyên âm hay phụ âm: gộp nhiều giá trị vào cùng nhánh bằng cách viết liên tiếp các nhãn case \'a\', \'e\', \'i\', \'o\', \'u\'.',
            'Nhập tháng, in số ngày của tháng (tháng 2 đưa thông báo có 28 hoặc 29 ngày).'
          ] },
          { t: 'code', lang: 'cpp', code: 'char diem;\ncin >> diem;\ndiem = toupper(diem);\nswitch (diem)\n{\n    case \'A\': cout << "Diem A! Ban duoc 4 diem."; break;\n    case \'B\': cout << "Diem B! Ban duoc 3 diem."; break;\n    case \'C\': cout << "Diem C! Ban duoc 2 diem."; break;\n    case \'D\': cout << "Diem D! Ban duoc 1 diem."; break;\n    case \'F\': cout << "Diem F! Ban duoc 0 diem."; break;\n    default: cout << "Khong phai la diem trong thang diem 4.";\n}' }
        ],
        examples: [
          {
            title: 'Đổi thứ trong tuần bằng switch…case',
            problem: 'Nhập số nguyên day từ 2 đến 7 (2 là thứ Hai, …, 7 là Chủ nhật) và in tên thứ tương ứng; các giá trị khác in “Chu nhat” (nhánh default).',
            approach: [
              'Nhập day.',
              'Với mỗi giá trị 2…7, một case in tên thứ tương ứng kèm break.',
              'default xử lý trường hợp còn lại.',
              'Thử day = 2 → Thu hai; day = 9 → Chu nhat.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    int day;\n    cout << "Nhap thu (2..7): "; cin >> day;\n    switch (day) {\n        case 2: cout << "Thu hai"; break;\n        case 3: cout << "Thu ba"; break;\n        case 4: cout << "Thu tu"; break;\n        case 5: cout << "Thu nam"; break;\n        case 6: cout << "Thu sau"; break;\n        case 7: cout << "Thu bay"; break;\n        default: cout << "Chu nhat";\n    }\n    return 0;\n}',
            output: 'Nhap thu (2..7): 2\nThu hai\n\nNhap thu (2..7): 7\nThu bay\n\nNhap thu (2..7): 9\nChu nhat',
            explain: [
              'Biểu thức day kiểu int nên hợp lệ trong switch.',
              'Mỗi case kết thúc bằng break để không chạy sang case kế tiếp.',
              'Giá trị 7 khớp case 7; giá trị 9 không khớp case nào nên vào default.'
            ]
          },
          {
            title: 'Nhập điểm chữ và đổi sang điểm thang 4 (dùng toupper)',
            problem: 'Nhập điểm chữ (A, B, C, D, F — có thể nhập chữ thường) và in điểm số theo thang 4. Nếu không phải một trong các điểm trên, in thông báo không hợp lệ.',
            approach: [
              'Đọc ký tự diem; chuyển về chữ hoa bằng diem = toupper(diem) (cần <cctype>).',
              'Dùng switch theo diem với các case \'A\' → 4, \'B\' → 3, \'C\' → 2, \'D\' → 1, \'F\' → 0.',
              'default in thông báo không thuộc thang điểm 4.',
              'Thử diem = \'b\' và diem = \'X\'.'
            ],
            code: '#include <iostream>\n#include <cctype>\nusing namespace std;\nint main() {\n    char diem;\n    cout << "Nhap diem chu: "; cin >> diem;\n    diem = toupper(diem);\n    switch (diem) {\n        case \'A\': cout << "Diem A! Ban duoc 4 diem."; break;\n        case \'B\': cout << "Diem B! Ban duoc 3 diem."; break;\n        case \'C\': cout << "Diem C! Ban duoc 2 diem."; break;\n        case \'D\': cout << "Diem D! Ban duoc 1 diem."; break;\n        case \'F\': cout << "Diem F! Ban duoc 0 diem."; break;\n        default: cout << "Khong phai la diem trong thang diem 4.";\n    }\n    return 0;\n}',
            output: 'Nhap diem chu: b\nDiem B! Ban duoc 3 diem.\n\nNhap diem chu: X\nKhong phai la diem trong thang diem 4.',
            explain: [
              'toupper(\'b\') trả về \'B\' nên vào đúng case \'B\'.',
              'Bỏ toupper thì \'b\' không khớp \'B\' và rơi vào default — là lỗi rất thường gặp.',
              'Mỗi case có break nên chỉ in đúng một thông báo.'
            ]
          },
          {
            title: 'In số ngày của một tháng bằng switch',
            problem: 'Nhập tháng (1–12), in số ngày của tháng đó; riêng tháng 2 in thông báo có 28 hoặc 29 ngày; tháng không hợp lệ in thông báo lỗi.',
            approach: [
              'Gom các tháng có cùng số ngày vào chung một case bằng cách viết liên tiếp nhãn case.',
              'Tháng 2 xử lý riêng.',
              'default cho tháng ngoài 1..12.',
              'Thử tháng 4 (30), tháng 2, tháng 13.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    int thang;\n    cout << "Nhap thang: "; cin >> thang;\n    switch (thang) {\n        case 1: case 3: case 5: case 7: case 8: case 10: case 12:\n            cout << "Thang " << thang << " co 31 ngay"; break;\n        case 4: case 6: case 9: case 11:\n            cout << "Thang " << thang << " co 30 ngay"; break;\n        case 2:\n            cout << "Thang 2 co 28 hoac 29 ngay"; break;\n        default:\n            cout << "Thang khong hop le";\n    }\n    return 0;\n}',
            output: 'Nhap thang: 4\nThang 4 co 30 ngay\n\nNhap thang: 2\nThang 2 co 28 hoac 29 ngay\n\nNhap thang: 13\nThang khong hop le',
            explain: [
              'Các nhãn case liên tiếp không có break sẽ cùng chảy vào một khối xử lý — đây là cách gom nhóm chủ đích.',
              'Tháng 4 thuộc nhóm 30 ngày.',
              'Tháng 13 không khớp case nào nên vào default.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Quên break gây chạy lan (fall-through)',
            symptom: 'Nhập điểm C nhưng chương trình in cả thông báo của C, D và F.',
            cause: 'Không có break nên sau khi khớp case, chương trình tiếp tục thực hiện các câu lệnh của case bên dưới.',
            fix: 'Thêm break cuối mỗi nhánh case (trừ khi cố ý gom nhóm các nhãn liên tiếp).',
            wrong: 'case \'C\': cout << "Diem C";\ncase \'D\': cout << "Diem D";\ncase \'F\': cout << "Diem F"; break;',
            right: 'case \'C\': cout << "Diem C"; break;\ncase \'D\': cout << "Diem D"; break;\ncase \'F\': cout << "Diem F"; break;'
          },
          {
            name: 'Dùng giá trị không phải hằng hoặc sai kiểu trong switch',
            symptom: 'Biên dịch báo lỗi “case label does not reduce to an integer constant” hoặc “switch quantity not an integer”.',
            cause: 'Nhãn case phải là hằng số nguyên/ký tự; biểu thức switch phải thuộc kiểu nguyên, ký tự hoặc bool (không dùng double, xâu…).',
            fix: 'Dùng hằng số hoặc ký tự trong case; nếu cần so sánh chuỗi/khoảng số thực hãy dùng if…else.',
            wrong: 'double x;\nswitch (x) {\n    case 1.5: ...\n}',
            right: 'int chon;\nswitch (chon) {\n    case 1: ... break;\n    case 2: ... break;\n}'
          },
          {
            name: 'Nhập chữ thường nhưng case chỉ có chữ hoa',
            symptom: 'Nhập \'a\' không ra kết quả của case \'A\' mà rơi vào default.',
            cause: 'Ký tự hoa và thường có mã ASCII khác nhau.',
            fix: 'Dùng diem = toupper(diem) (hoặc tolower) trước switch nếu muốn chấp nhận cả hai.',
            wrong: 'switch (diem) {\n    case \'A\': ... break;\n    default: cout << "Khong hop le";\n}',
            right: 'diem = toupper(diem);\nswitch (diem) {\n    case \'A\': ... break;\n    default: cout << "Khong hop le";\n}'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Nguyên âm hay phụ âm',
            prompt: 'Nhập một chữ cái in thường. Dùng switch…case kiểm tra và in “Nguyen am” nếu là a, e, i, o, u; ngược lại in “Phu am”.',
            input: 'Một ký tự chữ thường.',
            output: 'Thông báo nguyên âm hoặc phụ âm.',
            hint: 'Gom các nhãn case \'a\': case \'e\': case \'i\': case \'o\': case \'u\': vào cùng một nhánh.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    char c;\n    cin >> c;\n    switch (c) {\n        case \'a\': case \'e\': case \'i\': case \'o\': case \'u\':\n            cout << "Nguyen am"; break;\n        default:\n            cout << "Phu am";\n    }\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Điểm chữ thang 4 chấp nhận cả chữ hoa và thường',
            prompt: 'Nhập điểm chữ (A/B/C/D/F) có thể là chữ thường. Dùng toupper và switch in điểm số thang 4 tương ứng; ký tự khác in “Khong hop le”.',
            input: 'Một ký tự điểm chữ.',
            output: 'Điểm thang 4 hoặc thông báo không hợp lệ.',
            hint: 'Thêm #include <cctype>; gọi toupper trước switch.',
            solution: '#include <iostream>\n#include <cctype>\nusing namespace std;\nint main() {\n    char d;\n    cin >> d;\n    d = toupper(d);\n    switch (d) {\n        case \'A\': cout << 4; break;\n        case \'B\': cout << 3; break;\n        case \'C\': cout << 2; break;\n        case \'D\': cout << 1; break;\n        case \'F\': cout << 0; break;\n        default: cout << "Khong hop le";\n    }\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Số ngày trong tháng',
            prompt: 'Nhập tháng từ bàn phím, in số ngày của tháng đó bằng switch; tháng 2 thông báo có 28 hoặc 29 ngày; tháng ngoài 1..12 thông báo không hợp lệ.',
            input: 'Số nguyên tháng.',
            output: 'Số ngày của tháng hoặc thông báo.',
            hint: 'Gom các tháng 31 ngày và 30 ngày vào hai nhóm case liên tiếp; tháng 2 tách riêng; dùng default.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int t;\n    cin >> t;\n    switch (t) {\n        case 1: case 3: case 5: case 7: case 8: case 10: case 12:\n            cout << "31 ngay"; break;\n        case 4: case 6: case 9: case 11:\n            cout << "30 ngay"; break;\n        case 2:\n            cout << "28 hoac 29 ngay"; break;\n        default:\n            cout << "Thang khong hop le";\n    }\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 4 ===================== */
      {
        id: 'c3-r4',
        num: 4,
        title: 'Ứng dụng rẽ nhánh: phương trình, xếp loại, tam giác, ngày tháng',
        desc: 'Vận dụng if…else và if lồng nhau để xếp loại điểm tín chỉ, giải phương trình bậc hai, kiểm tra và tính toán tam giác, kiểm tra ngày tháng năm hợp lệ.',
        minutes: 40,
        keywords: ['xếp loại điểm', 'phương trình bậc hai', 'tam giác', 'ngày tháng năm', 'làm tròn điểm'],
        objectives: [
          'Chuyển đổi điểm số thang 10 (đã làm tròn 1 chữ số) sang điểm chữ theo đúng các ngưỡng tín chỉ.',
          'Giải và biện luận phương trình bậc hai ax² + bx + c = 0 với mọi trường hợp hệ số.',
          'Kiểm tra ba số có phải ba cạnh tam giác, nhận biết tam giác đều và tính chu vi, diện tích.',
          'Kiểm tra bộ ba ngày/tháng/năm hợp lệ, kể cả trường hợp năm nhuận.'
        ],
        theory: [
          { t: 'h3', x: 'Xếp loại điểm tín chỉ' },
          { t: 'p', x: 'Điểm nhập vào thang 10 trước khi quy đổi cần được <b class="rd-key">làm tròn về 1 chữ số sau dấu chấm thập phân</b>. Có thể dùng <code>round(diem * 10) / 10.0</code> (thư viện <code>cmath</code>). Sau đó phân loại bằng if nhiều lựa chọn theo các ngưỡng:' },
          {
            t: 'table',
            head: ['Khoảng điểm', 'Điểm chữ'],
            rows: [
              ['≥ 8.5', 'A'],
              ['7.0 → &lt; 8.5', 'B'],
              ['5.5 → &lt; 7.0', 'C'],
              ['4.0 → &lt; 5.5', 'D'],
              ['&lt; 4.0', 'F']
            ]
          },
          { t: 'p', x: 'Do các điều kiện loại trừ nhau và xét từ cao xuống thấp nên khi viết <code>else if</code> chỉ cần kiểm tra cận dưới (ví dụ sau khi đã loại ≥ 8.5, nhánh kế tiếp chỉ cần <code>diem &gt;= 7</code> là B).' },

          { t: 'h3', x: 'Phương trình bậc hai' },
          { t: 'p', x: 'Phương trình <b>ax² + bx + c = 0</b> được giải theo các bước:' },
          { t: 'ol', items: [
            'Nếu a == 0: phương trình trở thành bậc nhất bx + c = 0 → giải như bài trước.',
            'Nếu a ≠ 0: tính biệt số <b>delta = b² − 4ac</b>.',
            'delta &gt; 0: hai nghiệm phân biệt x₁ = (−b + √delta)/(2a), x₂ = (−b − √delta)/(2a).',
            'delta == 0: nghiệm kép x = −b/(2a).',
            'delta &lt; 0: phương trình vô nghiệm (trên tập số thực).'
          ] },

          { t: 'h3', x: 'Kiểm tra và tính toán tam giác' },
          { t: 'p', x: 'Ba số a, b, c là độ dài ba cạnh tam giác khi a, b, c &gt; 0 và tổng hai cạnh bất kỳ lớn hơn cạnh còn lại: <code>a + b &gt; c &amp;&amp; a + c &gt; b &amp;&amp; b + c &gt; a</code>.' },
          { t: 'ul', items: [
            'Tam giác đều khi <code>a == b &amp;&amp; b == c</code>.',
            'Chu vi: <b>CV = a + b + c</b>.',
            'Diện tích theo công thức Heron: <b>p = (a + b + c)/2</b>; <b>S = √(p(p − a)(p − b)(p − c))</b>.'
          ] },

          { t: 'h3', x: 'Kiểm tra ngày/tháng/năm' },
          { t: 'p', x: 'Bộ ba day, month, year theo thứ tự là ngày/tháng/năm hợp lệ khi:' },
          { t: 'ul', items: [
            'Năm dương (year &gt; 0) và tháng nằm trong 1..12.',
            'Ngày nằm trong 1..số ngày tối đa của tháng đó.',
            'Số ngày của tháng: tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày; tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 ngày hoặc 29 ngày nếu năm nhuận — có thể dùng switch kết hợp if kiểm tra năm nhuận.'
          ] },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Thứ tự kiểm tra',
            x: 'Với bài toán nhiều điều kiện, hãy xét từ điều kiện dữ liệu chung (tháng hợp lệ, các cạnh dương) tới điều kiện chi tiết (ngày theo tháng, tam giác đều). Dữ liệu không hợp lệ phải được thông báo rõ ràng, không tính toán tiếp.'
          }
        ],
        examples: [
          {
            title: 'Quy đổi điểm thang 10 sang điểm chữ (có làm tròn 1 chữ số)',
            problem: 'Nhập điểm thang 10, làm tròn về 1 chữ số sau dấu chấm thập phân rồi in điểm chữ theo thang A, B, C, D, F.',
            approach: [
              'Nhập diem kiểu double.',
              'Làm tròn: diem = round(diem * 10) / 10.0;',
              'Xét if nhiều lựa chọn: ≥ 8.5 → A; ≥ 7 → B; ≥ 5.5 → C; ≥ 4.0 → D; còn lại F.',
              'Thử với 8.46 → 8.5 → A; 6.74 → 6.7 → C; 3.95 → 4.0 → D.'
            ],
            code: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double diem;\n    cout << "Nhap diem (thang 10): "; cin >> diem;\n    diem = round(diem * 10) / 10.0;\n    if (diem >= 8.5)\n        cout << "Diem chu: A";\n    else if (diem >= 7.0)\n        cout << "Diem chu: B";\n    else if (diem >= 5.5)\n        cout << "Diem chu: C";\n    else if (diem >= 4.0)\n        cout << "Diem chu: D";\n    else\n        cout << "Diem chu: F";\n    return 0;\n}',
            output: 'Nhap diem (thang 10): 8.46\nDiem chu: A\n\nNhap diem (thang 10): 6.74\nDiem chu: C\n\nNhap diem (thang 10): 3.95\nDiem chu: D',
            explain: [
              'round(84.6) = 85 → 8.5; 8.5 ≥ 8.5 nên loại A.',
              'round(67.4) = 67 → 6.7; 6.7 ≥ 5.5 và < 7 nên loại C.',
              'round(39.5) = 40 → 4.0; đúng ngưỡng D nhờ xét điều kiện ≥ 4.0.',
              'Các else if chỉ cần kiểm tra cận dưới vì các điều kiện trên đã loại trừ.'
            ]
          },
          {
            title: 'Kiểm tra ba cạnh tam giác, nhận biết tam giác đều, tính chu vi và diện tích',
            problem: 'Nhập ba số thực a, b, c. Kiểm tra có phải ba cạnh tam giác; nếu phải, cho biết tam giác có đều không và tính chu vi, diện tích.',
            approach: [
              'Kiểm tra điều kiện hợp lệ: a, b, c > 0 và tổng hai cạnh bất kỳ lớn hơn cạnh còn lại.',
              'Nếu hợp lệ: kiểm tra tam giác đều a == b && b == c.',
              'Tính chu vi a + b + c; tính nửa chu vi p; tính diện tích sqrt(p*(p−a)*(p−b)*(p−c)).',
              'Thử với (3, 4, 5) và (5, 5, 5).'
            ],
            code: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double a, b, c;\n    cout << "Nhap a, b, c: "; cin >> a >> b >> c;\n    if (a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a) {\n        if (a == b && b == c)\n            cout << "La tam giac deu. ";\n        else\n            cout << "La tam giac, khong deu. ";\n        double p = (a + b + c) / 2;\n        double s = sqrt(p * (p - a) * (p - b) * (p - c));\n        cout << "Chu vi = " << a + b + c << ", Dien tich = " << s;\n    } else {\n        cout << "Khong phai ba canh tam giac";\n    }\n    return 0;\n}',
            output: 'Nhap a, b, c: 3 4 5\nLa tam giac, khong deu. Chu vi = 12, Dien tich = 6\n\nNhap a, b, c: 5 5 5\nLa tam giac deu. Chu vi = 15, Dien tich = 10.8253\n\nNhap a, b, c: 1 2 5\nKhong phai ba canh tam giac',
            explain: [
              '3 + 4 > 5, 3 + 5 > 4, 4 + 5 > 3 nên hợp lệ; không đều; p = 6; S = √(6·3·2·1) = 6.',
              '5, 5, 5 thỏa điều kiện và đều; p = 7.5; S = √(7.5·2.5·2.5·2.5) ≈ 10.8253.',
              '1, 2, 5 vi phạm 1 + 2 > 5 nên bị loại ngay ở nhánh else.'
            ]
          },
          {
            title: 'Giải phương trình bậc hai ax² + bx + c = 0',
            problem: 'Nhập ba hệ số thực a, b, c và giải phương trình bậc hai, xét cả trường hợp a = 0.',
            approach: [
              'Nếu a == 0: chuyển sang giải phương trình bậc nhất bx + c = 0.',
              'Ngược lại tính delta = b*b − 4*a*c.',
              'delta > 0 in hai nghiệm; delta == 0 in nghiệm kép; delta < 0 in “Vo nghiem”.',
              'Thử x² − 5x + 6 = 0 (a = 1, b = −5, c = 6) → x = 3 và x = 2.'
            ],
            code: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double a, b, c;\n    cout << "Nhap a, b, c: "; cin >> a >> b >> c;\n    if (a == 0) {\n        if (b == 0) {\n            if (c == 0) cout << "Vo so nghiem";\n            else cout << "Vo nghiem";\n        } else cout << "Nghiem x = " << -c / b;\n    } else {\n        double delta = b * b - 4 * a * c;\n        if (delta > 0)\n            cout << "x1 = " << (-b + sqrt(delta)) / (2 * a)\n                 << ", x2 = " << (-b - sqrt(delta)) / (2 * a);\n        else if (delta == 0)\n            cout << "Nghiem kep x = " << -b / (2 * a);\n        else\n            cout << "Phuong trinh vo nghiem";\n    }\n    return 0;\n}',
            output: 'Nhap a, b, c: 1 -5 6\nx1 = 3, x2 = 2\n\nNhap a, b, c: 1 2 1\nNghiem kep x = -1\n\nNhap a, b, c: 1 0 1\nPhuong trinh vo nghiem',
            explain: [
              'Với x² − 5x + 6: delta = 25 − 24 = 1; x₁ = (5 + 1)/2 = 3; x₂ = (5 − 1)/2 = 2.',
              'Với x² + 2x + 1: delta = 0; nghiệm kép x = −2/2 = −1.',
              'Với x² + 1: delta = −4 < 0 nên vô nghiệm thực.',
              'Nhánh a == 0 xử lý trước để tránh chia cho 0 khi tính nghiệm.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Sai điều kiện biên khi xếp loại',
            symptom: 'Điểm 8.5 bị xếp loại B hoặc điểm 4.0 bị xếp F.',
            cause: 'Dùng dấu > thay vì >= hoặc đổi thứ tự if sai.',
            fix: 'Dùng đúng các ngưỡng ≥ 8.5, ≥ 7.0, ≥ 5.5, ≥ 4.0 và xét từ cao xuống thấp với else if.',
            wrong: 'if (diem > 8.5) ...\nelse if (diem > 7.0) ...   // 8.5 roi vao B, 7.0 roi vao C',
            right: 'if (diem >= 8.5) ...\nelse if (diem >= 7.0) ...\nelse if (diem >= 5.5) ...\nelse if (diem >= 4.0) ...'
          },
          {
            name: 'Không xét trường hợp a = 0 khi giải phương trình bậc hai',
            symptom: 'Nhập a = 0 chương trình tính delta = b² rồi chia cho 2a → chia cho 0, kết quả vô nghĩa.',
            cause: 'Công thức nghiệm bậc hai chỉ đúng khi a ≠ 0.',
            fix: 'Luôn kiểm tra a == 0 trước và chuyển sang giải phương trình bậc nhất.',
            wrong: 'double delta = b*b - 4*a*c;\nif (delta > 0) ...   // sai khi a = 0',
            right: 'if (a == 0) {\n    // giai phuong trinh bac nhat bx + c = 0\n} else {\n    double delta = b*b - 4*a*c;\n    ...\n}'
          },
          {
            name: 'Kiểm tra tam giác hoặc ngày tháng thiếu điều kiện',
            symptom: 'Ba số (1, 2, 6) được nhận là tam giác; ngày 31/4 được coi là hợp lệ; 29/2/2023 được coi là hợp lệ.',
            cause: 'Chỉ kiểm tra tổng hai cạnh đầu tiên hoặc quên số ngày theo tháng và năm nhuận.',
            fix: 'Kiểm tra đủ ba bất đẳng thức tam giác và các cạnh dương; với ngày tháng dùng switch số ngày theo tháng và if năm nhuận cho tháng 2.',
            wrong: 'if (a + b > c)\n    cout << "La tam giac";',
            right: 'if (a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a)\n    cout << "La tam giac";'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Kiểm tra và tính toán tam giác',
            prompt: 'Nhập ba số a, b, c. Cho biết ba số có là độ dài ba cạnh tam giác không; nếu phải, cho biết có đều không, tính chu vi và diện tích.',
            input: 'Ba số thực a, b, c.',
            output: 'Kết luận và chu vi, diện tích (nếu hợp lệ).',
            hint: 'Kiểm tra đủ điều kiện dương và ba bất đẳng thức; dùng công thức Heron cho diện tích.',
            solution: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double a, b, c;\n    cin >> a >> b >> c;\n    if (a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a) {\n        if (a == b && b == c) cout << "Tam giac deu. ";\n        else cout << "Tam giac thuong. ";\n        double p = (a + b + c) / 2;\n        double s = sqrt(p * (p - a) * (p - b) * (p - c));\n        cout << "CV = " << a + b + c << ", S = " << s;\n    } else cout << "Khong phai ba canh tam giac";\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Giải phương trình bậc hai',
            prompt: 'Nhập ba số thực a, b, c và giải phương trình ax² + bx + c = 0, in hai nghiệm, nghiệm kép hoặc thông báo vô nghiệm; riêng a = 0 thì giải phương trình bậc nhất.',
            input: 'Ba hệ số thực a, b, c.',
            output: 'Nghiệm hoặc kết luận.',
            hint: 'Tính delta = b*b − 4*a*c; xét a == 0 trước tiên.',
            solution: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double a, b, c;\n    cin >> a >> b >> c;\n    if (a == 0) {\n        if (b == 0) cout << (c == 0 ? "Vo so nghiem" : "Vo nghiem");\n        else cout << "Nghiem x = " << -c / b;\n    } else {\n        double d = b * b - 4 * a * c;\n        if (d > 0) cout << "x1 = " << (-b + sqrt(d)) / (2 * a) << ", x2 = " << (-b - sqrt(d)) / (2 * a);\n        else if (d == 0) cout << "Nghiem kep x = " << -b / (2 * a);\n        else cout << "Vo nghiem";\n    }\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Kiểm tra ngày/tháng/năm hợp lệ',
            prompt: 'Nhập ba số nguyên day, month, year theo thứ tự. Kiểm tra bộ ba có phải ngày/tháng/năm hợp lệ không; nếu không in “Khong phai ngay thang nam”. Lưu ý tháng 2 năm nhuận có 29 ngày.',
            input: 'Ba số nguyên day, month, year.',
            output: 'Thông báo hợp lệ hoặc không hợp lệ.',
            hint: 'Xác định số ngày tối đa của tháng bằng switch; tháng 2 xét thêm năm nhuận ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0). Sau đó kiểm tra 1 ≤ day ≤ soNgay.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int day, month, year;\n    cin >> day >> month >> year;\n    int soNgay = 0;\n    switch (month) {\n        case 1: case 3: case 5: case 7: case 8: case 10: case 12: soNgay = 31; break;\n        case 4: case 6: case 9: case 11: soNgay = 30; break;\n        case 2:\n            if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) soNgay = 29;\n            else soNgay = 28;\n            break;\n        default: soNgay = 0;\n    }\n    if (year > 0 && soNgay > 0 && day >= 1 && day <= soNgay)\n        cout << day << "/" << month << "/" << year << " la ngay hop le";\n    else\n        cout << "Khong phai ngay thang nam";\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 5 ===================== */
      {
        id: 'c3-r5',
        num: 5,
        title: 'Kết hợp rẽ nhánh, kiểm tra dữ liệu và bài toán thực tế',
        desc: 'Kiểm tra dữ liệu đầu vào trước khi tính toán, xử lý biểu thức không xác định, bài toán giảm giá theo số lượng và lựa chọn chức năng bằng rẽ nhánh.',
        minutes: 35,
        keywords: ['kiểm tra dữ liệu', 'dữ liệu không hợp lệ', 'biểu thức không xác định', 'giảm giá', 'rẽ nhánh'],
        objectives: [
          'Biết kiểm tra tính hợp lệ của dữ liệu vào trước khi thực hiện tính toán.',
          'Xử lý được trường hợp biểu thức không xác định (mẫu bằng 0) và in thông báo phù hợp.',
          'Giải bài toán thực tế nhiều mức ưu đãi bằng if nhiều lựa chọn với điều kiện loại trừ rõ ràng.',
          'Kết hợp nhiều cấu trúc rẽ nhánh và kiểm tra dữ liệu trong một chương trình hoàn chỉnh.'
        ],
        theory: [
          { t: 'h3', x: 'Nguyên tắc kiểm tra dữ liệu đầu vào' },
          { t: 'p', x: 'Trước khi tính toán theo công thức, chương trình cần <b class="rd-key">kiểm tra dữ liệu vào</b> có thuộc miền xác định hay không. Nếu dữ liệu không hợp lệ phải in thông báo và không thực hiện phép tính — tránh chia cho 0, căn số âm hoặc kết quả vô nghĩa.' },
          { t: 'ul', items: [
            'Kiểm tra miền giá trị: số lượng, đơn giá phải là số nguyên dương; tháng 1..12; điểm trong 0..10…',
            'Kiểm tra mẫu số khác 0 trước khi chia; biểu thức chứa log, căn, phân thức phải xét miền xác định.',
            'Thông báo lỗi rõ ràng, đúng yêu cầu đề bài (ví dụ “So lieu khong hop le.”, “Bieu thuc khong xac dinh!”).'
          ] },

          { t: 'h3', x: 'Thứ tự điều kiện và các khoảng loại trừ' },
          { t: 'p', x: 'Với các bài toán chia khoảng (ví dụ giảm giá theo số lượng), cần chọn mốc và viết điều kiện sao cho các khoảng <b>không chồng lấn</b>. Thường nên sắp xếp theo thứ tự từ miền giá trị cao xuống thấp hoặc thấp lên cao và dùng <code>if – else if – else</code> để các nhánh loại trừ nhau.' },
          {
            t: 'table',
            head: ['Số lượng q', 'Mức giảm'],
            rows: [
              ['q ≥ 10', 'Giảm 30% tổng tiền'],
              ['4 &lt; q &lt; 10', 'Giảm 15% tổng tiền'],
              ['q ≤ 4', 'Không giảm'],
              ['q hoặc đơn giá không nguyên dương', 'Thông báo “So lieu khong hop le.”']
            ]
          },
          { t: 'p', x: 'Với biểu thức dạng phân thức, cần xét điều kiện xác định trước. Ví dụ f(x) = (eˣ − 1)/(x + 1) xác định khi x + 1 ≠ 0; nếu x + 1 == 0 in “Bieu thuc khong xac dinh!”. Với biểu thức có điều kiện từng đoạn như f(x) = 2x² + 1 + x/(x − 3) khi x ≥ 0 và x ≠ 3, ngược lại bằng 0 — phải kết hợp đủ cả điều kiện miền và điều kiện mẫu khác 0.' },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Trình tự viết chương trình',
            x: '1) Nhập dữ liệu → 2) Kiểm tra dữ liệu hợp lệ (nếu sai thông báo và dừng) → 3) Tính toán → 4) In kết quả. Giữ đúng trình tự này giúp chương trình an toàn với mọi dữ liệu người dùng nhập.'
          }
        ],
        examples: [
          {
            title: 'Tính tổng tiền với giảm giá theo số lượng',
            problem: 'Nhập số lượng và đơn giá của một mặt hàng (nguyên dương). Tính tổng tiền khách phải trả: số lượng ≥ 10 giảm 30%; 4 < số lượng < 10 giảm 15%; số lượng ≤ 4 không giảm. Dữ liệu không hợp lệ in “So lieu khong hop le.”.',
            approach: [
              'Nhập soLuong, donGia (int).',
              'Kiểm tra dữ liệu: nếu soLuong <= 0 hoặc donGia <= 0 → in thông báo và kết thúc.',
              'Tính tong = soLuong * donGia (ép kiểu thực).',
              'Xét mức giảm: soLuong >= 10 → tong *= 0.7; else if soLuong > 4 → tong *= 0.85; còn lại giữ nguyên.',
              'In tong tiền; thử q = 12, đơn giá 100000 → 1 200 000 × 0,7 = 840 000.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    int soLuong, donGia;\n    cout << "Nhap so luong va don gia: ";\n    cin >> soLuong >> donGia;\n    if (soLuong <= 0 || donGia <= 0) {\n        cout << "So lieu khong hop le.";\n        return 0;\n    }\n    double tong = soLuong * 1.0 * donGia;\n    if (soLuong >= 10)\n        tong = tong * 0.70;\n    else if (soLuong > 4)\n        tong = tong * 0.85;\n    cout << "Tong tien phai tra: " << tong;\n    return 0;\n}',
            output: 'Nhap so luong va don gia: 12 100000\nTong tien phai tra: 840000\n\nNhap so luong va don gia: 6 50000\nTong tien phai tra: 255000\n\nNhap so luong va don gia: 0 10000\nSo lieu khong hop le.',
            explain: [
              'q = 12 ≥ 10 → giảm 30%: 1 200 000 × 0,70 = 840 000.',
              'q = 6 nằm trong 4 < q < 10 → giảm 15%: 300 000 × 0,85 = 255 000.',
              'Dữ liệu q = 0 không nguyên dương nên bị chặn ngay, không tính tiền.',
              'Nhánh else if (soLuong > 4) chỉ chạy khi soLuong < 10 vì nhánh trên đã loại ≥ 10.'
            ]
          },
          {
            title: 'Tính biểu thức có kiểm tra miền xác định',
            problem: 'Nhập số thực x, tính f(x) = (eˣ − 1)/(x + 1). Nếu biểu thức không xác định, in “Bieu thuc khong xac dinh!”.',
            approach: [
              'Nhập x.',
              'Kiểm tra x + 1 == 0 (tức x == −1): nếu đúng in thông báo không xác định.',
              'Ngược lại tính (exp(x) − 1)/(x + 1) và in kết quả.',
              'Thử x = 0 → 0; x = −1 → thông báo.'
            ],
            code: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double x;\n    cout << "Nhap x = "; cin >> x;\n    if (x + 1 == 0)\n        cout << "Bieu thuc khong xac dinh!";\n    else {\n        double f = (exp(x) - 1) / (x + 1);\n        cout << "f(x) = " << f;\n    }\n    return 0;\n}',
            output: 'Nhap x = 0\nf(x) = 0\n\nNhap x = -1\nBieu thuc khong xac dinh!',
            explain: [
              'Điều kiện xác định: mẫu x + 1 khác 0.',
              'Với x = 0: (e⁰ − 1)/(0 + 1) = (1 − 1)/1 = 0.',
              'Với x = −1: mẫu bằng 0 nên không thực hiện phép chia, in thông báo theo yêu cầu đề bài.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Tính toán trước rồi mới kiểm tra dữ liệu',
            symptom: 'Nhập đơn giá âm hoặc số lượng 0 chương trình vẫn in tổng tiền âm/0 thay vì báo lỗi.',
            cause: 'Không kiểm tra điều kiện hợp lệ ở đầu chương trình.',
            fix: 'Chặn dữ liệu sai ngay sau khi nhập: if (soLuong <= 0 || donGia <= 0) { thông báo; return 0; }',
            wrong: 'double tong = soLuong * donGia;\n// ... in tong truoc khi kiem tra',
            right: 'if (soLuong <= 0 || donGia <= 0) {\n    cout << "So lieu khong hop le.";\n    return 0;\n}\ndouble tong = soLuong * donGia;'
          },
          {
            name: 'Viết điều kiện khoảng kép kiểu toán học',
            symptom: 'if (4 < soLuong < 10) luôn đúng, mọi số lượng đều được giảm 15%.',
            cause: 'C++ không hỗ trợ so sánh chuỗi 4 < q < 10 như toán học.',
            fix: 'Viết soLuong > 4 && soLuong < 10; hoặc tận dụng thứ tự else if chỉ cần soLuong > 4 sau khi đã loại ≥ 10.',
            wrong: 'if (soLuong >= 10) ...\nelse if (4 < soLuong < 10) tong *= 0.85;',
            right: 'if (soLuong >= 10) ...\nelse if (soLuong > 4 && soLuong < 10) tong *= 0.85;'
          },
          {
            name: 'Quên điều kiện mẫu khác 0 hoặc điều kiện miền',
            symptom: 'Nhập x = −1 ở bài phân thức gây chia cho 0; nhập x = 3 ở bài f(x) = 2x² + 1 + x/(x − 3) ra kết quả vô nghĩa.',
            cause: 'Chỉ xét điều kiện x ≥ 0 mà bỏ qua x ≠ 3, hoặc không kiểm tra mẫu số.',
            fix: 'Kết hợp đủ điều kiện: x >= 0 && x != 3; riêng phân thức kiểm tra mẫu trước khi chia.',
            wrong: 'if (x >= 0)\n    f = 2*x*x + 1 + x/(x - 3);\nelse f = 0;',
            right: 'if (x >= 0 && x != 3)\n    f = 2*x*x + 1 + x/(x - 3);\nelse f = 0;'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Tính biểu thức hai nhánh',
            prompt: 'Nhập số thực x. Tính f(x) = 2x² + 1 + x/(x − 3) nếu x ≥ 0 và x ≠ 3; ngược lại f(x) = 0. In kết quả.',
            input: 'Số thực x.',
            output: 'Giá trị f(x).',
            hint: 'Điều kiện: x >= 0 && x != 3. Lưu ý khi x = 3 thì rơi vào nhánh 0 để tránh chia cho 0.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double x;\n    cin >> x;\n    double f;\n    if (x >= 0 && x != 3)\n        f = 2 * x * x + 1 + x / (x - 3);\n    else\n        f = 0;\n    cout << "f(x) = " << f;\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Biểu thức phân thức có kiểm tra xác định',
            prompt: 'Nhập số thực x, tính f(x) = (eˣ − 1)/(x + 1). Nếu biểu thức không xác định, in “Bieu thuc khong xac dinh!”.',
            input: 'Số thực x.',
            output: 'Giá trị f(x) hoặc thông báo.',
            hint: 'Kiểm tra x + 1 == 0 trước; cần #include <cmath> cho exp.',
            solution: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double x;\n    cin >> x;\n    if (x + 1 == 0)\n        cout << "Bieu thuc khong xac dinh!";\n    else\n        cout << "f(x) = " << (exp(x) - 1) / (x + 1);\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Chương trình chọn chức năng tính toán',
            prompt: 'Đọc hai số thực x, y và một lựa chọn chon (1, 2 hoặc 3). Nếu chon = 1 tính (x + y)/(x² + y² + 1); nếu chon = 2 tính eˣ + 5y; nếu chon = 3 tính (1 + x²)·y. Với lựa chọn khác in “Lua chon khong hop le”.',
            input: 'Hai số thực x, y và số nguyên chon.',
            output: 'Giá trị hàm tương ứng hoặc thông báo lỗi.',
            hint: 'Dùng if nhiều lựa chọn hoặc switch (chon); cần <cmath> cho exp.',
            solution: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double x, y;\n    int chon;\n    cout << "Nhap x, y, lua chon: ";\n    cin >> x >> y >> chon;\n    if (chon == 1)\n        cout << (x + y) / (x * x + y * y + 1);\n    else if (chon == 2)\n        cout << exp(x) + 5 * y;\n    else if (chon == 3)\n        cout << (1 + x * x) * y;\n    else\n        cout << "Lua chon khong hop le";\n    return 0;\n}'
          }
        ]
      }
    ]
  }
]);

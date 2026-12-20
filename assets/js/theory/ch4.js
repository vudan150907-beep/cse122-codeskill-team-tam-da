/* ============================================================
   Chương 4 — Các cấu trúc lặp
   Nội dung biên soạn từ tài liệu học phần Nhập môn lập trình (K67), Chương 4
   ============================================================ */
window.THEORY_CHAPTERS = (window.THEORY_CHAPTERS || []).concat([
  {
    id: 'c4',
    num: 4,
    title: 'Các cấu trúc lặp',
    short: 'Cấu trúc lặp',
    desc: 'Vòng lặp xác định for, for lồng nhau, while, do…while, lệnh break, continue và các bài toán lặp điển hình: tính tổng, USCLN, đảo chữ số, số nguyên tố.',
    objectives: [
      'Viết đúng cú pháp và mô tả được luồng thực hiện của vòng lặp for, while, do…while.',
      'Phân biệt vòng lặp xác định (for) và vòng lặp không xác định (while, do…while).',
      'Sử dụng for lồng nhau để xử lý bài toán nhiều hàng – nhiều cột.',
      'Dùng thành thạo break và continue để điều khiển vòng lặp.',
      'Giải được các bài toán lặp tiêu biểu: tính tổng, đảo chữ số, USCLN, kiểm tra số nguyên tố, đọc dãy đến điều kiện dừng.'
    ],
    readings: [
      /* ===================== BÀI 1 ===================== */
      {
        id: 'c4-r1',
        num: 1,
        title: 'Vòng lặp xác định for',
        desc: 'Cú pháp vòng lặp for với ba biểu thức, luồng thực hiện, cách viết các dạng lặp tăng/giảm và bài toán tích lũy tổng.',
        minutes: 35,
        keywords: ['for', 'vòng lặp xác định', 'biểu thức khởi tạo', 'điều kiện lặp', 'tích lũy'],
        objectives: [
          'Nắm được cú pháp for (biểu thức 1; biểu thức 2; biểu thức 3) và vai trò từng biểu thức.',
          'Mô tả đúng thứ tự thực hiện của vòng lặp for.',
          'Viết được vòng lặp for tăng, giảm, nhảy bước và duyệt ký tự.',
          'Áp dụng for vào bài toán tính tổng, tích, trung bình cộng.'
        ],
        theory: [
          { t: 'h3', x: 'Cú pháp vòng lặp for' },
          { t: 'p', x: 'Vòng lặp <b class="rd-key">for</b> là <b>vòng lặp xác định</b> — số lần lặp biết trước. Cú pháp:' },
          { t: 'code', lang: 'cpp', code: 'for (biểu_thức_1 ; biểu_thức_2 ; biểu_thức_3)\n    câu_lệnh_đơn;\n\nfor (biểu_thức_1 ; biểu_thức_2 ; biểu_thức_3)\n{\n    khối_lệnh;\n}' },
          { t: 'ul', items: [
            '<b>Biểu thức 1</b>: thường là biểu thức khởi tạo giá trị ban đầu (ví dụ int i = 0).',
            '<b>Biểu thức 2</b>: biểu thức logic, trả về true hoặc false — chính là <b>điều kiện lặp</b>.',
            '<b>Biểu thức 3</b>: thường là biểu thức tăng/giảm giá trị (ví dụ i++).',
            'Cả ba biểu thức có thể trống nhưng phải giữ đủ hai dấu chấm phẩy.'
          ] },
          { t: 'h3', x: 'Thứ tự thực hiện' },
          { t: 'ol', items: [
            'Tính giá trị biểu thức 1 (khởi tạo) — chỉ một lần.',
            'Kiểm tra biểu thức 2: nếu <b>sai</b> thì kết thúc vòng lặp.',
            'Nếu <b>đúng</b>: thực hiện câu lệnh/khối lệnh.',
            'Tính biểu thức 3 (tăng/giảm), rồi quay lại bước 2.'
          ] },
          { t: 'p', x: 'Ví dụ thay vì viết 10 câu lệnh <code>cout &lt;&lt; 0 &lt;&lt; endl; … cout &lt;&lt; 9 &lt;&lt; endl;</code>, chỉ cần:' },
          { t: 'code', lang: 'cpp', code: 'for (int i = 0; i <= 9; i++)\n    cout << i << endl;' },
          { t: 'p', x: 'Tương tự, một số dạng sử dụng thường gặp: <code>for (int i = 0; i &lt; 100; i++)</code>, <code>for (int i = 0; i &lt; 100; i += 2)</code> (bước nhảy 2), <code>for (int i = 100; i &gt; 0; i--)</code> (đếm giảm). Biến điều khiển cũng có thể là <code>char</code>: <code>for (ch = \'A\'; ch &lt;= \'Z\'; ch++)</code> duyệt các chữ cái in hoa.' },
          { t: 'h3', x: 'Bài toán tích lũy' },
          { t: 'p', x: 'Với bài toán tính tổng 10 số nguyên dương đầu tiên, thay vì viết <code>sum = sum + 1; … sum = sum + 10;</code>, dùng biến tích lũy và vòng lặp:' },
          { t: 'code', lang: 'cpp', code: 'int sum = 0;\nfor (int i = 1; i <= 10; i++)\n    sum = sum + i;' },
          { t: 'p', x: 'Cần khởi tạo biến tích lũy trước vòng lặp (tổng = 0, tích = 1) và mỗi vòng cập nhật dựa trên giá trị cũ. Hãy tự theo dõi một số đoạn lệnh:' },
          {
            t: 'table',
            head: ['Đoạn lệnh', 'Kết quả'],
            rows: [
              ['int s = 0; for (int i = 0; i &lt; 3; i++) s += 2;', 's = 2 + 2 + 2 = 6'],
              ['int t = 0; for (int i = 0; i &lt; 6; i += 2) t += i;', 't = 0 + 2 + 4 = 6'],
              ['for (i = 1; i &lt; 5; i++) { cout &lt;&lt; i &lt;&lt; " "; s += 2*i; } với s = 0', 'In 1 2 3 4; S = 2 + 4 + 6 + 8 = 20'],
              ['s = 0, a = 0; for (i = 0; i &lt; 4; i++) { a = a + 2; s += 2*a; }', 'a = 2, 4, 6, 8; s = 4 + 8 + 12 + 16 = 40']
            ]
          },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Chọn giá trị ban đầu và điều kiện',
            x: 'Để cộng 1 + 2 + … + 10: khởi tạo <code>i = 1</code> và điều kiện <code>i &lt;= 10</code>. Nếu viết nhầm <code>i &lt; 10</code> sẽ thiếu số hạng 10; nếu <code>i = 0</code> sẽ cộng thừa số 0 (không sai tổng nhưng sai ý nghĩa).'
          }
        ],
        examples: [
          {
            title: 'In các số từ 0 đến 9 bằng vòng lặp for',
            problem: 'In ra màn hình các số từ 0 đến 9, mỗi số một dòng.',
            approach: [
              'Khởi tạo i = 0.',
              'Điều kiện lặp: i <= 9.',
              'Sau mỗi lần in, tăng i lên 1 (i++).',
              'Khi i = 10, điều kiện sai → dừng.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    for (int i = 0; i <= 9; i++)\n        cout << i << endl;\n    return 0;\n}',
            output: '0\n1\n2\n3\n4\n5\n6\n7\n8\n9',
            explain: [
              'Biểu thức 1 (int i = 0) chạy một lần duy nhất.',
              'Với i từ 0 đến 9, điều kiện i <= 9 đúng nên cout thực hiện 10 lần.',
              'Khi i = 10, điều kiện sai nên vòng lặp kết thúc.'
            ]
          },
          {
            title: 'Tính tổng 10 số nguyên dương đầu tiên',
            problem: 'Tính tổng S = 1 + 2 + 3 + … + 10 bằng vòng lặp for.',
            approach: [
              'Khởi tạo biến tích lũy sum = 0.',
              'Cho i chạy từ 1 đến 10.',
              'Mỗi vòng cộng i vào sum.',
              'In sum ra màn hình.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    int sum = 0;\n    for (int i = 1; i <= 10; i++)\n        sum = sum + i;\n    cout << "Tong = " << sum;\n    return 0;\n}',
            output: 'Tong = 55',
            explain: [
              'sum = 0 → 1 → 3 → 6 → 10 → 15 → 21 → 28 → 36 → 45 → 55.',
              'sum = sum + i lấy giá trị cũ của sum cộng thêm i rồi gán lại cho sum.',
              'Điều kiện i <= 10 đảm bảo cộng đủ 10 số hạng.'
            ]
          },
          {
            title: 'In bảng chữ cái từ A đến Z rồi từ Z về A',
            problem: 'Cho biết chương trình sau in gì ra màn hình: duyệt ch từ \'A\' đến \'Z\' rồi từ \'Z\' về \'A\', mỗi ký tự cách nhau bởi dấu cách.',
            approach: [
              'Vòng for đầu: ch = \'A\', điều kiện ch <= \'Z\', mỗi lần ch++ (ký tự tăng theo mã ASCII).',
              'Vòng for sau: ch = \'Z\', điều kiện ch >= \'A\', mỗi lần ch--.',
              'Cả hai in ch kèm dấu cách; xuống dòng sau mỗi vòng.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    char ch;\n    for (ch = \'A\'; ch <= \'Z\'; ch++)\n        cout << ch << " ";\n    cout << endl;\n    for (ch = \'Z\'; ch >= \'A\'; ch--)\n        cout << ch << " ";\n    return 0;\n}',
            output: 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z\nZ Y X W V U T S R Q P O N M L K J I H G F E D C B A',
            explain: [
              'Ký tự char có mã số liên tiếp nên ch++ chuyển \'A\' (65) sang \'B\' (66)…',
              'Vòng thứ hai giảm dần với ch-- và điều kiện ch >= \'A\'.',
              'cout << ch << " " in ký tự và một dấu cách; endl xuống dòng.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Dùng dấu phẩy hoặc đặt dấu chấm phẩy thừa sau for',
            symptom: 'Biên dịch báo lỗi cú pháp tại dòng for; dòng cout sau đó báo lỗi biến i chưa khai báo.',
            cause: 'Ba thành phần của for phải ngăn bằng dấu ;, không dùng dấu , và không đặt ; ngay sau dấu ).',
            fix: 'Viết for (int i = 0; i < 100; i++) và đặt câu lệnh/khối lệnh bên dưới, không có dấu ; sau ).',
            wrong: 'for (int i = 0, i < 100, i++);\ncout << i;',
            right: 'for (int i = 0; i < 100; i++)\n    cout << i << " ";'
          },
          {
            name: 'Viết dính dấu trong điều kiện i<-10',
            symptom: 'Không có gì được in ra dù chương trình biên dịch thành công.',
            cause: 'Trình biên dịch hiểu i <- 10 là i < (-10), điều kiện luôn sai với i bắt đầu từ 0.',
            fix: 'Thêm khoảng trắng và đặt dấu đúng theo ý định: i < 10, i <= 10 hoặc i > -10.',
            wrong: 'for (int i = 0; i<-10; i++)\n    cout << "****" << endl;',
            right: 'for (int i = 0; i < 10; i++)\n    cout << "****" << endl;'
          },
          {
            name: 'Quên khai báo biến điều khiển trước khi dùng trong for',
            symptom: 'Biên dịch báo lỗi ‘i’ was not declared in this scope.',
            cause: 'Dùng biến i trong for mà chưa khai báo (không dùng int i = 1 trong phần khởi tạo và cũng không khai báo ngoài).',
            fix: 'Khai báo ngay trong biểu thức 1: for (int i = 1; i <= n; i++) hoặc khai báo int i; trước vòng lặp.',
            wrong: 'int n = 5;\nfor (i = 1; i <= n; i++)\n    cout << i << " ";',
            right: 'int n = 5;\nfor (int i = 1; i <= n; i++)\n    cout << i << " ";'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'In n số nguyên kể từ 100',
            prompt: 'Nhập số nguyên dương n, dùng vòng for in ra màn hình n số nguyên liên tiếp kể từ 100 trở đi (100, 101, …, 100 + n − 1).',
            input: 'Số nguyên dương n.',
            output: 'n số nguyên cách nhau dấu cách.',
            hint: 'Cho i chạy từ 0 đến n - 1 và in 100 + i.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cout << 100 + i << " ";\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Tổng và trung bình cộng các số chẵn từ 1 đến n',
            prompt: 'Nhập số nguyên dương n. Tính tổng và trung bình cộng các số chẵn trong khoảng từ 1 đến n, in kết quả ra màn hình.',
            input: 'Số nguyên dương n.',
            output: 'Tổng và trung bình cộng các số chẵn.',
            hint: 'Dùng biến tong = 0, dem = 0; với mỗi i từ 1 đến n nếu i % 2 == 0 thì cộng vào tong và tăng dem. Trung bình cộng = tong / (double)dem.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n, tong = 0, dem = 0;\n    cin >> n;\n    for (int i = 1; i <= n; i++) {\n        if (i % 2 == 0) {\n            tong += i;\n            dem++;\n        }\n    }\n    cout << "Tong = " << tong << endl;\n    if (dem > 0) cout << "Trung binh cong = " << (double)tong / dem;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Trung bình cộng của n số nhập từ bàn phím',
            prompt: 'Nhập số lượng n, sau đó nhập lần lượt n số thực. Tính và in trung bình cộng của n số vừa nhập.',
            input: 'Số nguyên dương n và n số thực.',
            output: 'Trung bình cộng của n số.',
            hint: 'Dùng biến x kiểu double và tong = 0; mỗi vòng for đọc một x và cộng vào tong; cuối cùng in tong / n.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    double x, tong = 0;\n    cout << "Bao nhieu so can nhap vao n = "; cin >> n;\n    for (int i = 0; i < n; i++) {\n        cout << "Nhap so thu " << i + 1 << " = "; cin >> x;\n        tong += x;\n    }\n    cout << endl << "Trung binh cong cua " << n << " so la: " << tong / n;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 2 ===================== */
      {
        id: 'c4-r2',
        num: 2,
        title: 'Vòng lặp for lồng nhau',
        desc: 'Cấu trúc for lồng nhau, cách vòng trong chạy lại cho mỗi lần lặp của vòng ngoài và ứng dụng in bảng, in dãy số có định dạng, tính tổng lũy thừa.',
        minutes: 35,
        keywords: ['for lồng nhau', 'vòng lặp trong', 'vòng lặp ngoài', 'bảng số', 'lũy thừa'],
        objectives: [
          'Viết đúng cú pháp vòng lặp for lồng nhau.',
          'Xác định được tổng số lần thực hiện của vòng lặp trong và thứ tự thực hiện.',
          'Sử dụng for lồng nhau để in các bảng số, dãy số theo hàng – cột.',
          'Vận dụng biến vòng lặp và phép tích lũy để tính tổng chứa x^i.'
        ],
        theory: [
          { t: 'h3', x: 'Cú pháp' },
          { t: 'p', x: 'Có thể đặt một vòng lặp <code>for</code> bên trong thân của vòng lặp <code>for</code> khác — gọi là <b class="rd-key">for lồng nhau</b>:' },
          { t: 'code', lang: 'cpp', code: 'for (khởi_tạo_biến_1 ; điều_kiện_1 ; thay_đổi_giá_trị)\n{\n    câu_lệnh_1;\n    for (khởi_tạo_biến_2 ; điều_kiện_2 ; thay_đổi_giá_trị)\n    {\n        câu_lệnh_2;\n    }\n}' },
          { t: 'p', x: 'Cách hoạt động: ứng với <b>mỗi lần lặp của vòng ngoài</b>, vòng trong được khởi tạo lại từ đầu và chạy hết toàn bộ các lần lặp của nó. Nếu vòng ngoài lặp m lần và vòng trong lặp n lần thì câu lệnh trong cùng được thực hiện m × n lần. Vòng lặp lồng nhau thường dùng để xử lý dữ liệu hai chiều (dòng – cột).' },
          { t: 'ul', items: [
            'Vòng ngoài lặp <b>m</b> lần; với mỗi lần của vòng ngoài, vòng trong được khởi tạo lại và lặp <b>n</b> lần.',
            'Câu lệnh trong cùng thực hiện <b>m × n</b> lần.',
            'Vòng ngoài thường điều khiển <b>dòng</b> (hàng), vòng trong điều khiển các phần tử trên <b>cột</b> (hàng đó).'
          ] },
          { t: 'p', x: 'Ví dụ chương trình sau in ra 5 dòng, mỗi dòng gồm các số 1 2 3 4 5: vòng ngoài i = 1…5 điều khiển số dòng; vòng trong j = 1…5 in 5 số trên dòng; <code>cout &lt;&lt; endl;</code> đặt trong vòng ngoài (sau vòng trong) nên chỉ xuống dòng khi hết một hàng:' },
          { t: 'code', lang: 'cpp', code: 'for (int i = 1; i <= 5; i++)\n{\n    for (int j = 1; j <= 5; j++)\n        cout << j << " ";\n    cout << endl;\n}' },
          { t: 'h3', x: 'Dạng bài tập in dãy số theo hàng' },
          { t: 'p', x: 'Với yêu cầu in các số từ 0 đến 99 theo mẫu trong tài liệu: các số 0…9 mỗi số một dòng; từ 10 trở đi, mỗi hàng bắt đầu bằng số tròn chục (10, 20, …, 90) rồi đến 9 số còn lại trên một dòng. Ta tách thành: một vòng for đơn in 0…9, sau đó vòng for ngoài duyệt hàng chục <code>hang = 1…9</code>, vòng for trong duyệt 9 số cuối của hàng:' },
          { t: 'code', lang: 'cpp', code: 'for (int i = 0; i <= 9; i++)\n    cout << i << endl;\nfor (int hang = 1; hang <= 9; hang++)\n{\n    cout << hang * 10 << endl;\n    for (int j = 1; j <= 9; j++)\n        cout << hang * 10 + j << " ";\n    cout << endl;\n}' },
          { t: 'p', x: 'Kiểu bài tính tổng dạng <b>S = 1 + x/2 + x²/3 + … + xⁿ/(n+1)</b> cũng rất phù hợp với vòng lặp: dùng biến <code>lt</code> để lần lượt tính lũy thừa x^i (lt = lt * x) thay vì gọi hàm pow nhiều lần, hoặc dùng <code>pow(x, i)</code>. Chú ý các phép chia phải có ít nhất một toán hạng thực (1.0, (double)…) để không bị chia nguyên.' },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Quy tắc vàng khi lồng vòng',
            x: 'Mỗi vòng lặp phải có <b>biến điều khiển riêng</b> (i cho vòng ngoài, j cho vòng trong), khởi tạo ngay trong for của nó, và mọi câu lệnh thuộc vòng ngoài (như xuống dòng) phải đặt trong cặp ngoặc nhọn của vòng ngoài.'
          }
        ],
        examples: [
          {
            title: 'In 5 dòng, mỗi dòng các số từ 1 đến 5',
            problem: 'Cho biết chương trình sau in gì ra màn hình và giải thích số lần thực hiện câu lệnh cout trong cùng.',
            approach: [
              'Vòng ngoài i chạy từ 1 đến 5: mỗi giá trị i ứng với một dòng.',
              'Vòng trong j chạy từ 1 đến 5: in 1 2 3 4 5 rồi kết thúc.',
              'Sau vòng trong, endl xuống dòng.',
              'Câu lệnh cout << j thực hiện 5 × 5 = 25 lần.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    for (int i = 1; i <= 5; i++)\n    {\n        for (int j = 1; j <= 5; j++)\n            cout << j << " ";\n        cout << endl;\n    }\n    return 0;\n}',
            output: '1 2 3 4 5\n1 2 3 4 5\n1 2 3 4 5\n1 2 3 4 5\n1 2 3 4 5',
            explain: [
              'Ứng với i = 1, vòng trong in 1 2 3 4 5 và xuống dòng.',
              'Sang i = 2, j được khởi tạo lại bằng 1 nên dòng thứ hai giống hệt dòng đầu.',
              'Có 5 giá trị của i, mỗi giá trị 5 giá trị của j → 25 lần thực hiện cout bên trong.'
            ]
          },
          {
            title: 'In bảng cửu chương từ 2 đến 9',
            problem: 'In bảng cửu chương từ 2 đến 9: với mỗi số a từ 2 đến 9, in các tích a × 1, a × 2, …, a × 10 theo từng dòng.',
            approach: [
              'Vòng ngoài duyệt a từ 2 đến 9 (mỗi a là một bảng).',
              'Vòng trong duyệt b từ 1 đến 10, in a * b.',
              'Sau mỗi bảng (vòng trong) in một dòng trống để tách bảng.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    for (int a = 2; a <= 9; a++)\n    {\n        for (int b = 1; b <= 10; b++)\n            cout << a << " x " << b << " = " << a * b << endl;\n        cout << endl;\n    }\n    return 0;\n}',
            output: '2 x 1 = 2\n2 x 2 = 4\n...\n2 x 10 = 20\n\n3 x 1 = 3\n3 x 2 = 6\n...\n9 x 10 = 90',
            explain: [
              'a là số của bảng (2…9), b là thừa số chạy 1…10.',
              'Mỗi lần a thay đổi, vòng trong chạy lại đủ 10 lần.',
              'Tổng cộng in 8 × 10 = 80 dòng tích.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Thiếu ngoặc nhọn khiến endl không thuộc vòng ngoài',
            symptom: 'Toàn bộ 25 số bị in trên cùng một dòng, không tách thành 5 hàng.',
            cause: 'Không có { } gom khối, câu lệnh cout << endl; nằm ngoài cả hai vòng lặp (chỉ chạy một lần sau khi kết thúc).',
            fix: 'Bọc thân vòng ngoài trong { } để chứa cả vòng trong và endl.',
            wrong: 'for (int i = 1; i <= 5; i++)\n    for (int j = 1; j <= 5; j++)\n        cout << j << " ";\n    cout << endl;',
            right: 'for (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= 5; j++)\n        cout << j << " ";\n    cout << endl;\n}'
          },
          {
            name: 'Khởi tạo biến vòng trong ở ngoài vòng ngoài',
            symptom: 'Chỉ hàng đầu tiên in đủ 5 số, các hàng sau trống.',
            cause: 'j chỉ được gán 1 một lần; sau hàng đầu j = 6 nên điều kiện j <= 5 của vòng trong sai ở mọi hàng tiếp theo.',
            fix: 'Khởi tạo j = 1 ngay trong phần khởi tạo của for vòng trong.',
            wrong: 'int j = 1;\nfor (int i = 1; i <= 3; i++) {\n    for (; j <= 5; j++) cout << j << " ";\n    cout << endl;\n}',
            right: 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 5; j++) cout << j << " ";\n    cout << endl;\n}'
          },
          {
            name: 'Dùng trùng tên biến điều khiển ở vòng trong',
            symptom: 'Chương trình chạy mãi không dừng.',
            cause: 'Khai báo int i ở vòng trong che khuất biến i của vòng ngoài; biến i ngoài không bao giờ được tăng nên điều kiện i <= 5 luôn đúng.',
            fix: 'Đặt tên khác nhau cho các vòng: i cho vòng ngoài, j cho vòng trong.',
            wrong: 'for (int i = 1; i <= 5; i++) {\n    for (int i = 1; i <= 5; i++)\n        cout << i << " ";\n    cout << endl;\n}',
            right: 'for (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= 5; j++)\n        cout << j << " ";\n    cout << endl;\n}'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'In hình chữ nhật dấu sao',
            prompt: 'Nhập số hàng m và số cột n. Dùng hai vòng for lồng nhau in ra hình chữ nhật m hàng, mỗi hàng n dấu *.',
            input: 'Hai số nguyên dương m, n.',
            output: 'Hình chữ nhật dấu *.',
            hint: 'Vòng ngoài chạy m lần (mỗi hàng), vòng trong chạy n lần in "*", sau vòng trong in endl.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int m, n;\n    cin >> m >> n;\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++)\n            cout << "*";\n        cout << endl;\n    }\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'In các số từ 0 đến 99 theo mẫu',
            prompt: 'Dùng vòng for viết các số từ 0 đến 99 theo mẫu: các số 0…9 mỗi số một dòng; từ 10 trở đi, mỗi hàng in số tròn chục (10, 20, …, 90) trên một dòng rồi in 9 số tiếp theo trên dòng kế tiếp, cách nhau dấu cách (hàng 10: 11 12 … 19; hàng 20: 21 22 … 29; …; hàng 90: 91 92 … 99).',
            input: 'Không có.',
            output: 'Các số 0…99 đúng định dạng mẫu.',
            hint: 'Vòng đơn in 0…9 mỗi số một dòng; vòng ngoài hang = 1…9 in hang*10 rồi vòng trong j = 1…9 in hang*10 + j.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 0; i <= 9; i++)\n        cout << i << endl;\n    for (int hang = 1; hang <= 9; hang++) {\n        cout << hang * 10 << endl;\n        for (int j = 1; j <= 9; j++)\n            cout << hang * 10 + j << " ";\n        cout << endl;\n    }\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Tính tổng S = 1 + x/2 + x²/3 + … + xⁿ/(n+1)',
            prompt: 'Lập trình đọc x và n từ bàn phím rồi tính S = 1 + x/2 + x²/3 + … + xⁿ/(n+1). In kết quả ra màn hình.',
            input: 'Số thực x và số nguyên dương n.',
            output: 'Giá trị của S.',
            hint: 'Dùng biến lũy thừa lt = 1.0; i chạy từ 0 đến n: cộng lt / (i + 1) vào S, sau đó lt *= x. Hoặc dùng pow(x, i) / (i + 1).',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double x, s = 0, lt = 1.0;\n    int n;\n    cout << "Nhap x, n: "; cin >> x >> n;\n    for (int i = 0; i <= n; i++) {\n        s = s + lt / (i + 1);\n        lt = lt * x;\n    }\n    cout << "S = " << s;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 3 ===================== */
      {
        id: 'c4-r3',
        num: 3,
        title: 'Vòng lặp không xác định while',
        desc: 'Cú pháp vòng lặp while, luồng kiểm tra điều kiện trước khi thực hiện, ví dụ tính tổng nhập dữ liệu đến ngưỡng, thuật toán Euclid và lỗi vòng lặp vô hạn.',
        minutes: 35,
        keywords: ['while', 'vòng lặp không xác định', 'điều kiện lặp', 'vòng lặp vô hạn', 'Euclid'],
        objectives: [
          'Phân biệt vòng lặp xác định và vòng lặp không xác định.',
          'Viết đúng cú pháp while (điều kiện) câu lệnh và mô tả thứ tự thực hiện.',
          'Xác định được điều kiện lặp phù hợp để vòng lặp dừng đúng lúc.',
          'Theo dõi (trace) được giá trị biến qua từng lần lặp của chương trình while.'
        ],
        theory: [
          { t: 'h3', x: 'Khái niệm' },
          { t: 'p', x: 'Có những bài toán mà số lần lặp không biết trước, chỉ biết điều kiện để dừng — ví dụ “tính tổng các số nhập vào cho đến khi tổng lớn hơn 20”. Khi đó vòng lặp <b class="rd-key">while</b> (vòng lặp không xác định) là lựa chọn thích hợp.' },
          { t: 'code', lang: 'cpp', code: 'while (điều_kiện)\n    câu_lệnh;\n\nwhile (điều_kiện)\n{\n    khối_lệnh;\n}' },
          { t: 'p', x: 'Trong đó <b>điều kiện</b> là biểu thức logic: vòng lặp sẽ thực hiện câu lệnh khi điều kiện còn <b>True (đúng)</b>. Luồng thực hiện:' },
          { t: 'ol', items: [
            'Kiểm tra điều kiện. Nếu <b>sai</b>: kết thúc vòng lặp, chuyển sang câu lệnh kế tiếp.',
            'Nếu <b>đúng</b>: thực hiện câu lệnh/khối lệnh (thân vòng lặp).',
            'Quay lại kiểm tra điều kiện.'
          ] },
          { t: 'p', x: 'Điểm khác biệt cốt lõi so với do…while: điều kiện được kiểm tra <b>trước khi thực hiện</b> thân vòng lặp, nên nếu điều kiện sai ngay từ đầu, thân vòng lặp không chạy lần nào. Trong thân vòng lặp phải có tác động làm thay đổi điều kiện (ví dụ cộng dồn vào tổng, tăng biến đếm, đọc dữ liệu mới), nếu không vòng lặp sẽ chạy mãi — <b>vòng lặp vô hạn</b>.' },
          { t: 'h3', x: 'Ví dụ minh họa từ tài liệu' },
          { t: 'p', x: 'Tính tổng các số nhập vào từ bàn phím khi tổng còn nhỏ hơn 100:' },
          { t: 'code', lang: 'cpp', code: 'int n, tong = 0;\nwhile (tong < 100) {\n    cout << "Nhap mot so n = "; cin >> n;\n    tong += n;\n}\ncout << "Tong cac so vua nhap la: " << tong;' },
          { t: 'p', x: 'Chương trình đọc lần lượt các số và cộng dồn vào tong; sau mỗi lần nhập, điều kiện tong &lt; 100 được kiểm tra lại. Khi tổng đạt 100 hoặc vượt 100, điều kiện sai và vòng lặp kết thúc. Lưu ý tình huống nhỏ nhất: nếu ngay số đầu tiên đã làm tổng ≥ 100 thì vòng lặp dừng sau một lần.' },
          {
            t: 'callout',
            title: 'Coi chừng vòng lặp vô hạn',
            x: 'Ba nguyên nhân thường gặp: quên cập nhật biến trong điều kiện (<code>while (i &lt; 100) { j -= 2; }</code>), biến điều kiện chưa được khởi tạo giá trị, hoặc dùng phép gán <code>=</code> thay cho so sánh <code>==</code> (<code>while (x = \'Y\')</code> luôn đúng).'
          }
        ],
        examples: [
          {
            title: 'Theo dõi thuật toán Euclid tìm USCLN',
            problem: 'Đoạn chương trình sau hiển thị gì trên màn hình? Cho a = 24, b = 9: while (b != 0) { t = b; b = a % b; a = t; } cout << a;',
            approach: [
              'Lần 1: a = 24, b = 9 ≠ 0 → t = 9; b = 24 % 9 = 6; a = 9.',
              'Lần 2: a = 9, b = 6 → t = 6; b = 9 % 6 = 3; a = 6.',
              'Lần 3: a = 6, b = 3 → t = 3; b = 6 % 3 = 0; a = 3.',
              'Lần 4: b = 0 → điều kiện sai, dừng. In a = 3.'
            ],
            code: 'int a = 24, b = 9, t;\nwhile (b != 0) {\n    t = b;\n    b = a % b;\n    a = t;\n}\ncout << a;',
            output: '3',
            explain: [
              'Mỗi lần lặp thay cặp (a, b) bằng (b, a % b) — chính là thuật toán Euclid.',
              'b giảm dần qua các giá trị 9 → 6 → 3 → 0 nên vòng lặp chắc chắn dừng.',
              'Khi b = 0, a = 3 là ước chung lớn nhất của 24 và 9 (đúng: ƯC(24, 9) = {1, 3}).'
            ]
          },
          {
            title: 'Theo dõi vòng while với biểu thức ++i',
            problem: 'Đoạn chương trình sau in ra màn hình mấy dòng “Hello!”: int i = 0; while (++i < 4) cout << "Hello!" << endl;',
            approach: [
              '++i tăng i lên 1 trước khi so sánh: i = 1 < 4 → in Hello!.',
              'i = 2 < 4 → in Hello!; i = 3 < 4 → in Hello!.',
              'i = 4: điều kiện 4 < 4 sai → dừng.',
              'Có 3 lần thực hiện cout.'
            ],
            code: 'int i = 0;\nwhile (++i < 4)\n    cout << "Hello!" << endl;',
            output: 'Hello!\nHello!\nHello!',
            explain: [
              'Tăng trước rồi mới kiểm tra nên lần đầu i đã bằng 1.',
              'Các giá trị i thỏa i < 4 là 1, 2, 3 → 3 lần in.',
              'Nếu viết i++ < 4 thì giá trị dùng để so sánh là 0, 1, 2, 3 → sẽ in 4 lần.'
            ]
          },
          {
            title: 'Tổng các số nhập vào khi tổng còn nhỏ hơn 100',
            problem: 'Nhập lần lượt các số nguyên, cộng dồn cho đến khi tổng không còn nhỏ hơn 100. In tổng các số vừa nhập.',
            approach: [
              'Khởi tạo tong = 0.',
              'Điều kiện while (tong < 100): đọc một số n và cộng vào tong.',
              'Khi tong >= 100, điều kiện sai → dừng.',
              'Thử nhập 30, 40, 50: tong = 30 → 70 → 120, in 120.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    int n, tong = 0;\n    while (tong < 100) {\n        cout << "Nhap mot so n = "; cin >> n;\n        tong += n;\n    }\n    cout << "Tong cac so vua nhap la: " << tong;\n    return 0;\n}',
            output: 'Nhap mot so n = 30\nNhap mot so n = 40\nNhap mot so n = 50\nTong cac so vua nhap la: 120',
            explain: [
              'Sau 30: tong = 30 < 100 → tiếp tục.',
              'Sau 40: tong = 70 < 100 → tiếp tục.',
              'Sau 50: tong = 120, kiểm tra 120 < 100 sai → dừng, in 120.',
              'Tổng có thể vượt quá 100 vì điều kiện chỉ được kiểm tra ở đầu mỗi lần lặp.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Quên cập nhật biến làm thay đổi điều kiện',
            symptom: 'Chương trình treo, không dừng (vòng lặp vô hạn).',
            cause: 'Trong while (i < 100) nhưng thân vòng lặp lại cập nhật nhầm biến j (j -= 2) khiến i không bao giờ thay đổi.',
            fix: 'Cập nhật đúng biến xuất hiện trong điều kiện: i++; hoặc điều kiện dùng biến được cập nhật trong thân.',
            wrong: 'int i = 0, j = 100;\nwhile (i < 100)\n{\n    j -= 2;\n}',
            right: 'int i = 0, j = 100;\nwhile (i < 100)\n{\n    j -= 2;\n    i += 2;\n}'
          },
          {
            name: 'Dùng biến điều kiện chưa khởi tạo',
            symptom: 'Vòng lặp chạy không đúng hoặc treo tùy giá trị rác trong bộ nhớ.',
            cause: 'int count; chưa được gán giá trị ban đầu đã đem so sánh trong while (count < 100).',
            fix: 'Khởi tạo biến trước khi dùng: int count = 0; và cập nhật count trong thân vòng lặp.',
            wrong: 'int count;\nwhile (count < 100)\n{\n    cout << count;\n}',
            right: 'int count = 0;\nwhile (count < 100)\n{\n    cout << count << " ";\n    count++;\n}'
          },
          {
            name: 'Dùng phép gán trong điều kiện while',
            symptom: 'Nhập \'N\' cho câu hỏi Continue? (Y/N) mà chương trình vẫn tiếp tục hỏi mãi.',
            cause: 'while (x = \'Y\') gán \'Y\' cho x và biểu thức có giá trị \'Y\' (khác 0 → luôn đúng).',
            fix: 'Dùng phép so sánh ==: while (x == \'Y\').',
            wrong: 'char x = \'Y\';\nwhile (x = \'Y\')\n{\n    cout << "Continue? (Y/N)";\n    cin >> x;\n}',
            right: 'char x = \'Y\';\nwhile (x == \'Y\')\n{\n    cout << "Continue? (Y/N)";\n    cin >> x;\n}'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'In các số từ 1 đến n bằng while',
            prompt: 'Nhập số nguyên dương n. Dùng vòng lặp while in ra các số từ 1 đến n, cách nhau dấu cách.',
            input: 'Số nguyên dương n.',
            output: 'Dãy số 1 2 … n.',
            hint: 'Khởi tạo i = 1; while (i <= n) { in i; i++; }.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n, i = 1;\n    cin >> n;\n    while (i <= n) {\n        cout << i << " ";\n        i++;\n    }\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Đảo ngược các chữ số của n',
            prompt: 'Nhập số nguyên dương n, in ra số tạo bởi các chữ số của n theo thứ tự ngược lại (ví dụ n = 23 → 32; n = 120 → 21).',
            input: 'Số nguyên dương n.',
            output: 'Số đảo ngược.',
            hint: 'Lặp khi n != 0: x = x * 10 + n % 10; n = n / 10; (x khởi tạo 0).',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n, x = 0;\n    cin >> n;\n    while (n != 0) {\n        x = x * 10 + n % 10;\n        n = n / 10;\n    }\n    cout << x;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Tìm ước số chung lớn nhất bằng thuật toán Euclid',
            prompt: 'Nhập hai số nguyên dương a, b. Dùng vòng lặp while và thuật toán Euclid tìm và in ước số chung lớn nhất của a và b.',
            input: 'Hai số nguyên dương a, b.',
            output: 'USCLN(a, b).',
            hint: 'Lặp khi b != 0: t = b; b = a % b; a = t; kết quả là a.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int a, b, t;\n    cin >> a >> b;\n    while (b != 0) {\n        t = b;\n        b = a % b;\n        a = t;\n    }\n    cout << "USCLN = " << a;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 4 ===================== */
      {
        id: 'c4-r4',
        num: 4,
        title: 'Vòng lặp do…while và so sánh while – do…while',
        desc: 'Cú pháp do…while, đặc điểm thực hiện ít nhất một lần, so sánh với while và các bài toán đọc dữ liệu đến khi gặp số 0 hoặc đạt ngưỡng.',
        minutes: 30,
        keywords: ['do while', 'vòng lặp không xác định', 'điều kiện sau', 'đọc đến khi gặp 0', 'nhập lại dữ liệu'],
        objectives: [
          'Viết đúng cú pháp do…while, kể cả dấu chấm phẩy sau điều kiện.',
          'Giải thích được sự khác nhau giữa while và do…while khi điều kiện sai ngay từ đầu.',
          'Theo dõi được chương trình do…while với biểu thức hậu tố i++.',
          'Áp dụng do…while cho bài toán đọc dữ liệu đến điều kiện dừng và kiểm tra dữ liệu nhập.'
        ],
        theory: [
          { t: 'h3', x: 'Cú pháp do…while' },
          { t: 'code', lang: 'cpp', code: 'do\n    câu_lệnh;\nwhile (điều_kiện) ;\n\ndo\n{\n    khối_lệnh;\n}\nwhile (điều_kiện) ;' },
          { t: 'p', x: 'Khác với while, vòng lặp <b class="rd-key">do…while</b> thực hiện thân vòng lặp <b>trước</b> rồi mới kiểm tra điều kiện. Do đó thân vòng lặp được thực hiện <b>ít nhất 1 lần</b>, ngay cả khi điều kiện sai ở lần kiểm tra đầu tiên. Lưu ý bắt buộc có dấu chấm phẩy <code>;</code> sau <code>while (điều_kiện)</code>.' },
          { t: 'ol', items: [
            'Thực hiện câu lệnh/khối lệnh.',
            'Kiểm tra điều kiện: nếu <b>đúng</b> quay lại bước 1; nếu <b>sai</b> thì kết thúc.',
          ] },
          {
            t: 'table',
            head: ['Tiêu chí', 'while', 'do…while'],
            rows: [
              ['Thời điểm kiểm tra điều kiện', 'Trước khi thực hiện thân', 'Sau khi thực hiện thân'],
              ['Số lần thực hiện tối thiểu', '0 (nếu điều kiện sai ngay đầu)', '1 (luôn thực hiện ít nhất một lần)'],
              ['Dùng khi nào', 'Có thể không cần thực hiện lần nào', 'Chắc chắn cần thực hiện ít nhất một lần, ví dụ phải nhập dữ liệu trước rồi mới kiểm tra'],
              ['Dấu ; sau while(điều kiện)', 'Không có', 'Bắt buộc có (kết thúc câu lệnh)']
            ]
          },
          { t: 'h3', x: 'Các dạng bài toán thường gặp' },
          { t: 'p', x: 'Ví dụ 1 — Đọc một số cho đến khi số đó bằng 0, tính tổng các số vừa nhập:' },
          { t: 'code', lang: 'cpp', code: 'int n, tong = 0;\ndo\n{\n    cout << "Nhap mot so n = "; cin >> n;\n    tong += n;\n} while (n != 0);\ncout << "Tong cac so vua nhap la:" << tong;' },
          { t: 'p', x: 'Ví dụ 2 — Đọc các số cho đến khi tổng lớn hơn 100, hiển thị tổng các số vừa nhập:' },
          { t: 'code', lang: 'cpp', code: 'int n, tong = 0;\ndo {\n    cout << "Nhap mot so n = "; cin >> n;\n    tong += n;\n} while (tong <= 100);\ncout << "Tong cac so vua nhap la: " << tong;' },
          { t: 'p', x: 'Cùng bài toán đọc số đến khi gặp 0 cũng có thể viết bằng while, nhưng phải đọc số lần đầu trước vòng lặp rồi đọc lặp lại bên trong thân — do…while gọn hơn vì gộp việc đọc vào một chỗ.' },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Chọn while hay do…while?',
            x: 'Nếu thân vòng lặp cần chạy ít nhất một lần (ví dụ phải hỏi người dùng nhập ít nhất một lần) hãy dùng <code>do…while</code>; nếu có khả năng không cần thực hiện lần nào (ví dụ kiểm tra trước điều kiện rồi mới xử lý) hãy dùng <code>while</code>.'
          }
        ],
        examples: [
          {
            title: 'Theo dõi do…while với biểu thức hậu tố i++',
            problem: 'Đoạn chương trình sau in ra màn hình mấy dòng “hello!”: int i = 0; do cout << "hello!" << endl; while (i++ < 4);',
            approach: [
              'Thân do thực hiện trước: in hello! lần 1.',
              'Kiểm tra i++ < 4: so sánh 0 < 4 (đúng), sau đó i = 1.',
              'Tiếp tục in ứng với các giá trị so sánh 1, 2, 3 (đều đúng) → i lên 4.',
              'Lần kiểm tra cuối: 4 < 4 sai (sau đó i = 5) → dừng. Có 5 lần in.'
            ],
            code: 'int i = 0;\ndo\n    cout << "hello!" << endl;\nwhile (i++ < 4);',
            output: 'hello!\nhello!\nhello!\nhello!\nhello!',
            explain: [
              'i++ trả về giá trị cũ rồi mới tăng; điều kiện được kiểm tra sau khi in.',
              'Do kiểm tra sau nên dù điều kiện sai ngay, thân vẫn chạy 1 lần.',
              'So sánh với while (++i < 4) ở bài while: chỉ in 3 lần — vị trí tăng và thời điểm kiểm tra quyết định số lần lặp.'
            ]
          },
          {
            title: 'Đọc dãy số đến khi gặp số 0 và tính tổng',
            problem: 'Viết chương trình đọc một số nguyên cho đến khi số đó bằng 0, tính tổng các số vừa nhập và in kết quả.',
            approach: [
              'Khởi tạo tong = 0.',
              'Trong do: đọc n, cộng n vào tong.',
              'Điều kiện while (n != 0): nếu n khác 0 thì đọc tiếp; khi n = 0 thì dừng.',
              'Thử nhập 4 6 0: tong = 4 → 10 → 10 (cộng thêm 0), in 10.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    int n, tong = 0;\n    do\n    {\n        cout << "Nhap mot so n = "; cin >> n;\n        tong += n;\n    } while (n != 0);\n    cout << "Tong cac so vua nhap la: " << tong;\n    return 0;\n}',
            output: 'Nhap mot so n = 4\nNhap mot so n = 6\nNhap mot so n = 0\nTong cac so vua nhap la: 10',
            explain: [
              'Lần 1: đọc 4, tong = 4; kiểm tra 4 != 0 đúng → tiếp tục.',
              'Lần 2: đọc 6, tong = 10; 6 != 0 đúng → tiếp tục.',
              'Lần 3: đọc 0, tong = 10 + 0 = 10; 0 != 0 sai → dừng.',
              'Số 0 vẫn được cộng vào tổng nhưng không làm thay đổi kết quả.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Thiếu dấu chấm phẩy sau while của do…while',
            symptom: 'Biên dịch báo lỗi cú pháp ngay sau dòng while (n != 0).',
            cause: 'do…while là một câu lệnh hoàn chỉnh nên phải kết thúc bằng dấu ;.',
            fix: 'Viết while (n != 0); có dấu ; ở cuối.',
            wrong: 'do {\n    cin >> n;\n    tong += n;\n} while (n != 0)\ncout << tong;',
            right: 'do {\n    cin >> n;\n    tong += n;\n} while (n != 0);\ncout << tong;'
          },
          {
            name: 'Cộng dữ liệu kết thúc vào tổng khi dùng do…while',
            symptom: 'Tổng các số dương bị trừ đi (hoặc cộng nhầm số âm) bởi giá trị dùng để kết thúc vòng lặp.',
            cause: 'Thân vòng lặp cộng x vào tổng trước khi biết x có valid hay không; do…while luôn chạy thân ít nhất một lần.',
            fix: 'Kiểm tra điều kiện hợp lệ của dữ liệu trong thân trước khi cộng; hoặc dùng while đọc trước rồi mới kiểm tra.',
            wrong: 'double x, s = 0;\ncin >> x;\ndo {\n    s += x;\n    cin >> x;\n} while (x != 0);   // so am ket thuc da bi cong vao s',
            right: 'double x, s = 0;\ndo {\n    cin >> x;\n    if (x > 0) s += x;\n} while (x != 0);'
          },
          {
            name: 'Quên thay đổi điều kiện trong thân do…while',
            symptom: 'Vòng lặp vô hạn dù điều kiện kiểu như x != 0.',
            cause: 'Biến x trong điều kiện không bao giờ được cập nhật trong thân vòng lặp.',
            fix: 'Đảm bảo thân vòng lặp có câu lệnh làm thay đổi biến điều kiện (đọc dữ liệu mới, tăng/giảm…).',
            wrong: 'int x = 5, s = 0;\ndo {\n    s += x;\n} while (x != 0);',
            right: 'int x, s = 0;\ndo {\n    cin >> x;\n    s += x;\n} while (x != 0);'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Nhập lại cho đến khi n dương',
            prompt: 'Yêu cầu người dùng nhập số nguyên dương n; nếu n ≤ 0 thì thông báo và yêu cầu nhập lại (dùng do…while). Khi n > 0 in ra n.',
            input: 'Các số nguyên được nhập (nhập lại nếu ≤ 0).',
            output: 'Giá trị n > 0 đầu tiên.',
            hint: 'do { nhập n; nếu n <= 0 in thông báo; } while (n <= 0);',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    do {\n        cout << "Nhap n duong: "; cin >> n;\n        if (n <= 0) cout << "Khong hop le, nhap lai!\\n";\n    } while (n <= 0);\n    cout << "n = " << n;\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Tổng các số nhập đến khi gặp số 0',
            prompt: 'Đọc các số nguyên nhập từ bàn phím cho đến khi gặp số 0, tính và in tổng các số vừa nhập (số 0 không làm thay đổi tổng). Dùng do…while.',
            input: 'Dãy số nguyên kết thúc bằng 0.',
            output: 'Tổng các số đã nhập.',
            hint: 'Thân vòng lặp đọc n rồi cộng vào tong; điều kiện while (n != 0).',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n, tong = 0;\n    do {\n        cin >> n;\n        tong += n;\n    } while (n != 0);\n    cout << "Tong = " << tong;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Đọc số đến khi tổng lớn hơn 100',
            prompt: 'Đọc các số nguyên dương cho đến khi tổng lớn hơn 100. Đưa ra tổng và số lượng các số đã cộng vào tổng.',
            input: 'Các số nguyên nhập liên tiếp.',
            output: 'Tổng và số lượng số đã cộng.',
            hint: 'Dùng do…while với điều kiện while (tong <= 100); mỗi lần đọc tăng biến dem.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n, tong = 0, dem = 0;\n    do {\n        cout << "Nhap n = "; cin >> n;\n        tong += n;\n        dem++;\n    } while (tong <= 100);\n    cout << "Tong = " << tong << ", so luong = " << dem;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 5 ===================== */
      {
        id: 'c4-r5',
        num: 5,
        title: 'break, continue và các bài toán lặp điển hình',
        desc: 'Lệnh break và continue trong vòng lặp, cách dừng sớm hoặc bỏ qua lần lặp, cùng các bài toán lặp tiêu biểu: tổng có quy luật, tìm min/max dãy đến số 0, đếm ký tự, liệt kê số nguyên tố.',
        minutes: 40,
        keywords: ['break', 'continue', 'vòng lặp', 'số nguyên tố', 'min max', 'tổng dãy'],
        objectives: [
          'Phân biệt tác dụng và phạm vi ảnh hưởng của break và continue.',
          'Sử dụng break để dừng vòng lặp sớm khi đã tìm thấy kết quả hoặc gặp điều kiện dừng.',
          'Sử dụng continue để bỏ qua phần còn lại của lần lặp hiện tại.',
          'Giải quyết các bài toán lặp tổng hợp: tìm min/max dãy số, đếm ký tự, in số nguyên tố, tính tổng theo công thức.'
        ],
        theory: [
          { t: 'h3', x: 'Lệnh break' },
          { t: 'p', x: '<b class="rd-key">break</b> là lệnh rẽ nhánh vô điều kiện dùng để:' },
          { t: 'ul', items: [
            'Kết thúc một <code>case</code> trong câu lệnh <code>switch</code>.',
            'Dừng vòng lặp ngay lập tức và chuyển sang thực hiện câu lệnh tiếp theo <b>ngoài vòng lặp</b>.'
          ] },
          { t: 'code', lang: 'cpp', code: 'for (int i = 0; i < 10; i++) {\n    if (i == 5)\n        break;\n    cout << i << " ";\n}\n// Ket qua: 0 1 2 3 4' },
          { t: 'h3', x: 'Lệnh continue' },
          { t: 'p', x: '<b class="rd-key">continue</b> kết thúc lần lặp hiện hành, chuyển sang lần lặp tiếp theo mà <b>không thực hiện phần còn lại</b> của thân vòng lặp tại lần đó. Chú ý: continue không thoát khỏi vòng lặp — với for, bước tăng (biểu thức 3) vẫn được thực hiện trước lần kiểm tra kế tiếp.' },
          { t: 'code', lang: 'cpp', code: '// In ra cac so chan tu 0 den 20\nfor (int i = 0; i <= 20; i++) {\n    if (i % 2 != 0)\n        continue;\n    cout << i << " ";\n}\n// Ket qua: 0 2 4 6 8 10 12 14 16 18 20' },
          { t: 'p', x: 'Cả break và continue đều chỉ ảnh hưởng tới vòng lặp gần nhất bao quanh nó. Khi đặt trong vòng lặp lồng nhau, break dừng vòng trong; muốn dừng cả vòng ngoài phải kết hợp thêm biến cờ (flag) và kiểm tra ở vòng ngoài.' },
          { t: 'h3', x: 'Các bài toán lặp điển hình' },
          { t: 'ul', items: [
            '<b>Tổng theo quy luật:</b> X = 1×2 + 2×3 + … + 99×100 — mỗi vòng lặp i = 1…99 cộng thêm i*(i+1).',
            '<b>Tổng xen kẽ dấu:</b> Z = 1 − 1/2 + 1/3 − 1/4 + … + 1/(2n−1) − 1/2n — thêm số hạng theo cặp. Vòng lặp khác dấu: cộng khi i lẻ, trừ khi i chẵn.',
            '<b>Tổng tổng quát dừng theo điều kiện:</b> S = 1 + 1/2 + 1/3 + … + 1/n dừng khi 1/n &lt; e — dùng vòng lặp không xác định, kiểm tra điều kiện dừng 1.0/n &lt; e.',
            '<b>Tìm min, max của dãy đến khi gặp số 0:</b> đặt giá trị đầu tiên làm min/max, sau mỗi số nhập cập nhật nếu nhỏ hơn/lớn hơn (bỏ qua số 0).',
            '<b>Đếm ký tự:</b> đọc ký tự đến khi gặp \'*\', mỗi ký tự thường (ch >= \'a\' &amp;&amp; ch <= \'z\') tăng biến đếm.',
            '<b>Kiểm tra/Kiểm kê số nguyên tố:</b> với mỗi số k, thử chia cho i từ 2 đến √k; nếu có i chia hết thì k không nguyên tố và có thể <code>break</code> sớm.'
          ] },
          {
            t: 'callout',
            title: 'break so với return',
            x: 'Trong hàm <code>main</code>, <code>return 0;</code> kết thúc toàn bộ chương trình ngay lập tức (việc này đã dùng ở bài kiểm tra dữ liệu chương 3), còn <code>break</code> chỉ dừng vòng lặp/switch gần nhất rồi thực hiện tiếp các câu lệnh phía sau. Hãy chọn đúng công cụ theo ý định.'
          }
        ],
        examples: [
          {
            title: 'Dừng vòng lặp khi gặp i = 5 bằng break',
            problem: 'Cho biết chương trình sau in gì ra màn hình: for (int i = 0; i < 10; i++) { if (i == 5) break; cout << i << " "; }',
            approach: [
              'i = 0, 1, 2, 3, 4: điều kiện i == 5 sai → in i kèm dấu cách.',
              'i = 5: điều kiện đúng → break, thoát khỏi vòng lặp ngay.',
              'Các giá trị i = 6…9 không được xử lý.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    for (int i = 0; i < 10; i++) {\n        if (i == 5)\n            break;\n        cout << i << " ";\n    }\n    cout << "\\nKet thuc vong lap";\n    return 0;\n}',
            output: '0 1 2 3 4\nKet thuc vong lap',
            explain: [
              'break dừng vòng lặp ngay tại i = 5 trước khi cout chạy.',
              'Sau break, chương trình tiếp tục với câu lệnh ngay sau vòng lặp (cout “Ket thuc vong lap”).',
              'Nếu không có break, chương trình sẽ in 0 1 2 3 4 5 6 7 8 9.'
            ]
          },
          {
            title: 'In các số chẵn từ 0 đến 20 bằng continue',
            problem: 'In ra màn hình các số chẵn trong khoảng 0 đến 20 dùng lệnh continue.',
            approach: [
              'Duyệt i từ 0 đến 20.',
              'Nếu i % 2 != 0 (số lẻ) thì continue — bỏ qua câu lệnh in.',
              'Nếu i chẵn thì in i.',
              'Kết quả 0 2 4 … 20.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    for (int i = 0; i <= 20; i++) {\n        if (i % 2 != 0)\n            continue;\n        cout << i << " ";\n    }\n    return 0;\n}',
            output: '0 2 4 6 8 10 12 14 16 18 20',
            explain: [
              'Với i lẻ, continue nhảy sang lần lặp kế tiếp (i++ vẫn thực hiện) nên cout bị bỏ qua.',
              'Vòng lặp không dừng giữa chừng mà chạy đủ 21 lần kiểm tra.',
              'Kết quả chỉ gồm các số chẵn.'
            ]
          },
          {
            title: 'Tính X = 1×2 + 2×3 + … + 99×100',
            problem: 'Lập trình tính giá trị X = 1×2 + 2×3 + … + 99×100 và in kết quả.',
            approach: [
              'Khởi tạo X = 0 (nên dùng kiểu long long vì kết quả khá lớn).',
              'Cho i chạy từ 1 đến 99.',
              'Mỗi vòng cộng thêm i * (i + 1).',
              'In X ra màn hình.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main(){\n    long long X = 0;\n    for (int i = 1; i <= 99; i++)\n        X += 1LL * i * (i + 1);\n    cout << "X = " << X;\n    return 0;\n}',
            output: 'X = 333300',
            explain: [
              'Số hạng thứ i là i × (i + 1): i = 1 → 2, i = 2 → 6, …, i = 99 → 9900.',
              'Vòng lặp cộng đủ 99 số hạng.',
              'Kết quả kiểm tra: Σk(k+1) = Σk² + Σk = 99·100·199/6 + 99·100/2 = 328350 + 4950 = 333300.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Đặt break ngoài câu lệnh if',
            symptom: 'Vòng lặp chỉ chạy một lần rồi dừng ngay.',
            cause: 'break không nằm trong điều kiện if nên lần lặp đầu tiên gặp break và thoát luôn.',
            fix: 'Chỉ dùng break khi thỏa điều kiện dừng: if (dieu_kien) break;.',
            wrong: 'for (int i = 0; i < 10; i++) {\n    break;\n    cout << i << " ";\n}',
            right: 'for (int i = 0; i < 10; i++) {\n    if (i == 5) break;\n    cout << i << " ";\n}'
          },
          {
            name: 'Nhầm continue với break',
            symptom: 'Cần bỏ qua số lẻ nhưng chương trình lại dừng hẳn ở số lẻ đầu tiên.',
            cause: 'Dùng break (thoát vòng lặp) thay vì continue (chỉ bỏ qua lần lặp hiện tại).',
            fix: 'Dùng continue khi muốn bỏ qua phần còn lại của lần lặp và tiếp tục vòng lặp; dùng break khi muốn thoát hẳn.',
            wrong: 'for (int i = 0; i <= 20; i++) {\n    if (i % 2 != 0) break;\n    cout << i << " ";\n}   // chi in ra 0',
            right: 'for (int i = 0; i <= 20; i++) {\n    if (i % 2 != 0) continue;\n    cout << i << " ";\n}'
          },
          {
            name: 'Nghĩ break/continue tác động cả vòng lặp ngoài',
            symptom: 'Trong hai vòng for lồng nhau, chỉ vòng trong dừng, vòng ngoài vẫn chạy tiếp.',
            cause: 'break/continue luôn gắn với vòng lặp gần nhất bao quanh nó.',
            fix: 'Nếu cần dừng cả vòng ngoài, dùng biến cờ (flag) đặt trong if rồi kiểm tra ở vòng ngoài; hoặc tách điều kiện vào chính điều kiện của vòng ngoài.',
            wrong: 'for (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= 5; j++) {\n        if (j == 3) break;   // chi dung vong j\n    }\n}',
            right: 'bool found = false;\nfor (int i = 1; i <= 5 && !found; i++) {\n    for (int j = 1; j <= 5; j++) {\n        if (j == 3) { found = true; break; }\n    }\n}'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'In các số từ 1 đến 20 trừ bội của 3',
            prompt: 'Dùng vòng lặp for và lệnh continue in ra các số từ 1 đến 20, bỏ qua các số chia hết cho 3.',
            input: 'Không có.',
            output: 'Các số từ 1 đến 20 không chia hết cho 3.',
            hint: 'if (i % 3 == 0) continue; trước câu lệnh in.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 1; i <= 20; i++) {\n        if (i % 3 == 0) continue;\n        cout << i << " ";\n    }\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Tìm giá trị bé nhất, lớn nhất của dãy đến khi gặp số 0',
            prompt: 'Đọc vào một dãy số nguyên cho đến khi gặp số 0. Tìm giá trị bé nhất, lớn nhất (không tính số 0) và in kết quả ra màn hình.',
            input: 'Dãy số nguyên kết thúc bằng 0 (có ít nhất một số khác 0).',
            output: 'Giá trị nhỏ nhất và lớn nhất.',
            hint: 'Đọc số đầu tiên (khác 0) gán min = max = số đó; dùng do…while đọc tiếp đến khi gặp 0, mỗi số khác 0 cập nhật min, max.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int x;\n    cin >> x;\n    int mn = x, mx = x;\n    while (x != 0) {\n        if (x < mn) mn = x;\n        if (x > mx) mx = x;\n        cin >> x;\n    }\n    cout << "Min = " << mn << ", Max = " << mx;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'In các số nguyên tố từ 1 đến n',
            prompt: 'Nhập vào số nguyên dương n (n > 100). In ra các số nguyên tố trong khoảng từ 1 đến n, cách nhau dấu cách.',
            input: 'Số nguyên dương n > 100.',
            output: 'Các số nguyên tố từ 1 đến n.',
            hint: 'Với mỗi k từ 2 đến n: đặt flag = true, thử i từ 2 đến sqrt(k) (i*i <= k), nếu k % i == 0 thì flag = false và break; nếu flag vẫn true thì in k.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    for (int k = 2; k <= n; k++) {\n        bool ngto = true;\n        for (int i = 2; i * i <= k; i++) {\n            if (k % i == 0) { ngto = false; break; }\n        }\n        if (ngto) cout << k << " ";\n    }\n    return 0;\n}'
          }
        ]
      }
    ]
  }
]);

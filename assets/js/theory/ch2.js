/* ============================================================
   Chương 2 — Các khái niệm cơ bản trong C++
   Nội dung biên soạn từ tài liệu học phần Nhập môn lập trình (K67), Chương 2
   ============================================================ */
window.THEORY_CHAPTERS = (window.THEORY_CHAPTERS || []).concat([
  {
    id: 'c2',
    num: 2,
    title: 'Các khái niệm cơ bản trong C++',
    short: 'Khái niệm cơ bản trong C++',
    desc: 'Ngôn ngữ C++, môi trường Dev-C++, cấu trúc chương trình, từ khóa – định danh – biến – hằng, biểu thức – toán tử, nhập xuất dữ liệu và hàm.',
    objectives: [
      'Nắm được lịch sử, đặc điểm ngôn ngữ C++ và quy trình biên dịch – chạy chương trình trên Dev-C++.',
      'Viết đúng cấu trúc cơ bản của một chương trình C++ và sử dụng thành thạo chú thích.',
      'Áp dụng đúng quy tắc đặt định danh, khai báo biến, hằng số với các kiểu dữ liệu cơ sở.',
      'Sử dụng thành thạo toán tử, biểu thức, các hàm toán học và các lệnh nhập xuất dữ liệu.',
      'Khai báo và gọi hàm (chương trình con), phân biệt tham số hình thức và tham số thực sự.'
    ],
    readings: [
      /* ===================== BÀI 1 ===================== */
      {
        id: 'c2-r1',
        num: 1,
        title: 'Ngôn ngữ C++, môi trường lập trình và cấu trúc chương trình',
        desc: 'Lịch sử và phiên bản C++, quy trình viết – biên dịch – chạy trên Dev-C++, cấu trúc một chương trình C++ và chú thích.',
        minutes: 30,
        keywords: ['C++', 'biên dịch', 'Dev-C++', 'cấu trúc chương trình', 'main'],
        objectives: [
          'Nêu được nguồn gốc, các phiên bản tiêu chuẩn của C++ và đặc điểm ngôn ngữ biên dịch.',
          'Trình bày được các bước viết, biên dịch, liên kết, chạy chương trình trên Dev-C++ và vai trò của các phím tắt.',
          'Viết đúng khung chương trình C++ tối thiểu và giải thích ý nghĩa từng dòng.',
          'Sử dụng được chú thích một dòng và nhiều dòng trong mã nguồn.'
        ],
        theory: [
          { t: 'h3', x: 'Ngôn ngữ lập trình C++' },
          { t: 'p', x: 'C++ được phát triển bởi <b class="rd-key">Bjarne Stroustrup</b> tại Bell Labs từ năm <b>1979</b> như một phần mở rộng của ngôn ngữ C, nhằm có được sự hiệu quả và linh hoạt như C nhưng bổ sung các tính năng cấp cao để tổ chức chương trình. C++ là ngôn ngữ lập trình <b class="rd-key">hướng đối tượng</b>.' },
          { t: 'p', x: 'C++ được Tổ chức Tiêu chuẩn hóa Quốc tế (ISO) chuẩn hóa. Phiên bản đầu tiên là ISO/IEC 14882:1998 (C++98), sau đó lần lượt được sửa đổi qua C++03, C++11, C++14; phiên bản được ISO phê chuẩn tháng 12/2017 là ISO/IEC 14882:2017 (C++17). Tiếp theo là C++20.' },
          {
            t: 'table',
            head: ['Năm', 'Tiêu chuẩn', 'Tên gọi'],
            rows: [
              ['1998', 'ISO/IEC 14882:1998', 'C++98'],
              ['2003', 'ISO/IEC 14882:2003', 'C++03'],
              ['2011', 'ISO/IEC 14882:2011', 'C++11'],
              ['2014', 'ISO/IEC 14882:2014', 'C++14'],
              ['2017', 'ISO/IEC 14882:2017', 'C++17'],
              ['2020', 'Đang lên kế hoạch', 'C++20']
            ]
          },
          { t: 'p', x: 'C và C++ là <b class="rd-key">ngôn ngữ lập trình biên dịch</b> (compiled language), không phải ngôn ngữ thông dịch, nhờ vậy có hiệu năng cao hơn hẳn Java hay Python. Nhiều ngôn ngữ khác được phát triển dựa trên nền tảng C++ như C#, D, Java.' },

          { t: 'h3', x: 'Môi trường lập trình và quy trình biên dịch' },
          { t: 'p', x: 'Tài liệu hướng dẫn cài đặt và sử dụng <b class="rd-key">Dev-C++</b>. Các bước cơ bản để viết chương trình:' },
          {
            t: 'table',
            head: ['Công việc', 'Trong Dev-C++', 'Phím tắt'],
            rows: [
              ['Tạo mới tệp mã nguồn', 'File → New → Source File', 'Ctrl + N'],
              ['Lưu tệp mã nguồn (đuôi .cpp)', 'File → Save', 'Ctrl + S'],
              ['Biên dịch chương trình', 'Execute → Compile', 'F9'],
              ['Chạy chương trình', 'Execute → Run', 'F10'],
              ['Biên dịch và chạy', 'Execute → Compile &amp; Run', 'F11']
            ]
          },
          { t: 'p', x: 'Quy trình xử lý một tệp mã nguồn <code>Hello.cpp</code>: chương trình soạn thảo (Editor) dùng để viết và sửa mã nguồn → chương trình biên dịch (Compiler) dịch mã nguồn thành tệp <code>.OBJ</code> → chương trình liên kết (Linker) liên kết các tệp <code>.OBJ</code> → tạo ra tệp thực thi <code>.exe</code>. Nếu biên dịch có lỗi cú pháp phải sửa rồi dịch lại; sau khi chạy thử nếu có lỗi thuật giải cũng phải quay lại sửa mã nguồn.' },
          {
            t: 'callout',
            x: 'Luôn lưu tệp với đuôi <b>.cpp</b> trước khi biên dịch. Nhấn F9 để biên dịch; nếu cửa sổ Compiler báo lỗi, đọc kỹ số dòng và nội dung lỗi để sửa. F11 vừa biên dịch vừa chạy tiện cho việc học.'
          },

          { t: 'h3', x: 'Khung chương trình C++' },
          { t: 'p', x: 'Một chương trình C++ thường có bố cục: các dòng khai báo tệp tiêu đề (<code>#include</code>); khai báo các đối tượng toàn cục (định nghĩa kiểu dữ liệu mới, biến, hằng, nguyên mẫu hàm); định nghĩa hàm <code>main()</code>; và định nghĩa các hàm đã khai báo nguyên mẫu.' },
          { t: 'code', lang: 'cpp', code: '// Day la dong chu thich\n#include <iostream>\nusing namespace std;\n\nint main()\n{\n    cout << "Day la chuong trinh C++";\n    return 0;\n}' },
          { t: 'ul', items: [
            'Dòng 1: dòng chú thích, bắt đầu bằng <code>//</code>.',
            'Dòng 2: khai báo sử dụng thư viện <code>#include &lt;tên_thư_viện&gt;</code>.',
            'Dòng 3: khai báo sử dụng không gian tên <code>using namespace tên;</code>.',
            'Dòng 5: khai báo hàm — <code>main</code> là hàm đặc biệt, được gọi đầu tiên khi chương trình chạy.',
            'Dòng 6 và 9: mở và đóng khối lệnh của hàm <code>main</code>.',
            'Dòng 7: xuất xâu ký tự ra màn hình bằng <code>cout</code>; dòng 8: <code>return 0;</code> thoát khỏi hàm main.'
          ] },
          { t: 'p', x: '<b>Câu lệnh</b> là một chỉ thị, kết thúc bằng dấu chấm phẩy <code>;</code>. <b>Khối lệnh</b> là tập hợp nhiều câu lệnh nhóm trong cặp ngoặc nhọn <code>{ }</code>, các câu lệnh thực hiện tuần tự từ trên xuống dưới.' },

          { t: 'h3', x: 'Chú thích trong chương trình' },
          { t: 'p', x: '<b class="rd-key">Chú thích</b> là lời giải thích cho câu lệnh hay đoạn chương trình, không ảnh hưởng tới kết quả thực thi. Có hai cách viết:' },
          { t: 'ul', items: [
            'Chú thích một dòng: bắt đầu bằng <code>//</code> và kéo dài đến hết dòng.',
            'Chú thích nhiều dòng: đặt giữa <code>/*</code> và <code>*/</code>.'
          ] },
          { t: 'code', lang: 'cpp', code: '/* Chuong trinh tinh dien tro tuong duong\n   Nhap ba gia tri cho ba dien tro,\n   tinh dien tro tuong duong va hien thi ket qua */\n#include <iostream>\nusing namespace std;\nint main()\n{\n    // Cac cau lenh bat dau tu day\n    return 0;\n}' }
        ],
        examples: [
          {
            title: 'Chương trình C++ đầu tiên và kết quả trên màn hình',
            problem: 'Viết chương trình in ra hai dòng thông báo bằng hai câu lệnh cout, sau đó giải thích luồng thực hiện.',
            approach: [
              'Khai báo thư viện iostream và không gian tên std.',
              'Định nghĩa hàm main với hai câu lệnh cout, mỗi câu in một dòng.',
              'Kết thúc hàm bằng return 0;.',
              'Lưu tệp .cpp, nhấn F11 để biên dịch và chạy, quan sát kết quả.'
            ],
            code: '#include <iostream>\nusing namespace std;\n\nint main()\n{\n    cout << "Day la chuong trinh C++";\n    cout << "Xin chao DHTL!";\n    return 0;\n}',
            output: 'Day la chuong trinh C++Xin chao DHTL!',
            explain: [
              'cout xuất xâu ký tự ra màn hình nhưng không tự xuống dòng.',
              'Hai câu lệnh được thực hiện tuần tự nên hai thông báo nối liền nhau.',
              'Muốn xuống dòng cần thêm endl hoặc "\\n" — nội dung này học kỹ ở bài Nhập xuất dữ liệu.',
              'return 0; kết thúc hàm main và trả mã 0 cho hệ điều hành.'
            ]
          },
          {
            title: 'Tìm và sửa lỗi cú pháp trong chương trình',
            problem: 'Chương trình sau mắc nhiều lỗi cú pháp (trích từ tài liệu): tìm các lỗi và viết lại cho đúng.',
            approach: [
              'Kiểm tra từng dòng: tên thư viện phải đặt trong cặp ngoặc nhọn và có dấu #.',
              'Kiểm tra dấu chấm phẩy cuối mỗi câu lệnh, cặp ngoặc của hàm main.',
              'Kiểm tra dấu nháy của xâu ký tự phải là dấu nháy kép thẳng "…" không phải “…” .',
              'Sau khi sửa, biên dịch lại bằng F9 để xác nhận hết lỗi.'
            ],
            codeLabel: 'Chương trình ban đầu (có lỗi)',
            code: 'include <iotream\nusingnamespace std\nint main\n{\ncout << “Bai 2";\ncout << “Cac khai niem co ban trong C++";\nreturn 0;',
            output: 'Compiler: nhieu dong bao loi:\n  - thieu dau # o dong 1, thieu dau > va viet sai ten thu vien <iostream>\n  - "usingnamespace" viet lien, thieu dau ;\n  - int main thieu () va thieu dau ; cuoi return 0',
            explain: [
              'Dòng 1 phải là #include <iostream> (đủ dấu #, đủ cặp ngoặc nhọn, đúng chính tả iostream).',
              'Dòng 2 phải tách từ: using namespace std; (có dấu cách và chấm phẩy).',
              'Dòng 3 phải là int main() và cần dấu } đóng hàm; dòng cuối cần dấu ; .',
              'Xâu ký tự phải dùng cặp nháy kép cùng loại: "Bai 2".'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Thiếu dấu chấm phẩy hoặc thiếu ngoặc đóng',
            symptom: 'Compiler báo lỗi ở dòng kế tiếp, thông báo kiểu “expected ‘;’ before…”.',
            cause: 'Mỗi câu lệnh C++ phải kết thúc bằng dấu ; và mỗi { phải có } tương ứng.',
            fix: 'Kiểm tra dấu ; cuối từng câu lệnh, đóng đủ ngoặc } cho hàm main và các khối lệnh.',
            wrong: 'int main()\n{\n    cout << "Xin chao"\n    return 0\n}',
            right: 'int main()\n{\n    cout << "Xin chao";\n    return 0;\n}'
          },
          {
            name: 'Viết sai chỉ thị tiền xử lý #include',
            symptom: 'Chương trình báo lỗi không tìm thấy cout hoặc iostream.',
            cause: 'Quên dấu #, viết thiếu cặp ngoặc nhọn hoặc sai tên thư viện.',
            fix: 'Viết đúng #include &lt;iostream&gt; ở đầu chương trình và dùng using namespace std; khi dùng cout, cin.'
          },
          {
            name: 'Dùng dấu nháy “cong” khi viết xâu ký tự',
            symptom: 'Lỗi biên dịch quanh dòng cout do ký tự lạ (thường gặp khi gõ tiếng Việt bằng bộ gõ).',
            cause: 'Xâu ký tự bị bao bởi dấu nháy cong “ ” thay vì dấu nháy kép thẳng ".',
            fix: 'Tắt bộ gõ tiếng Việt khi gõ dấu nháy trong code hoặc gõ lại bằng dấu nháy kép thẳng trên bàn phím.',
            wrong: 'cout << “Bai 2";',
            right: 'cout << "Bai 2";'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Chương trình in thông tin cá nhân',
            prompt: 'Viết chương trình C++ in ra hai dòng: dòng đầu là “Xin chao CodeSkill”, dòng sau là “Toi dang hoc lap trinh C++”.',
            output: 'Hai dòng thông báo trên màn hình.',
            hint: 'Dùng hai câu lệnh cout, mỗi câu thêm endl để xuống dòng.',
            solution: '#include <iostream>\nusing namespace std;\nint main()\n{\n    cout << "Xin chao CodeSkill" << endl;\n    cout << "Toi dang hoc lap trinh C++" << endl;\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Sửa lỗi chương trình mẫu',
            prompt: 'Tìm các lỗi trong đoạn chương trình sau và viết lại cho đúng: "include <iostream>; using namespace std; int main { cout << "Hello" return 0; }".',
            output: 'Danh sách lỗi và chương trình đã sửa.',
            hint: 'Chú ý dấu #, dấu ; sau include, cặp () của main, dấu ; sau cout và trước return 0.',
            solution: '#include <iostream>\nusing namespace std;\nint main()\n{\n    cout << "Hello";\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Mô tả quy trình biên dịch tệp main.cpp',
            prompt: 'Trình bày lần lượt các công cụ và tệp trung gian khi biên dịch – chạy tệp main.cpp trên Dev-C++. Cho biết phím tắt tương ứng và chỗ có thể phát sinh lỗi cần quay lại sửa mã nguồn.',
            output: 'Mô tả các bước Editor → Compiler → Linker → .exe và các nhánh lỗi.',
            hint: 'Tham khảo sơ đồ các bước cơ bản để viết chương trình trong tài liệu.',
            solutionText: 'Editor viết/sửa main.cpp (Ctrl+N, Ctrl+S) → Compiler dịch ra tệp .OBJ (F9); nếu có lỗi cú pháp thì sửa mã nguồn và dịch lại → Linker liên kết các tệp .OBJ thành main.exe → chạy thử (F10 hoặc F11 để dịch và chạy). Nếu khi chạy phát hiện lỗi thuật giải/kết quả sai thì quay lại sửa mã nguồn rồi lặp lại quy trình.'
          }
        ]
      },

      /* ===================== BÀI 2 ===================== */
      {
        id: 'c2-r2',
        num: 2,
        title: 'Từ khóa, định danh, kiểu dữ liệu, biến, hằng và chú thích',
        desc: 'Quy tắc đặt tên định danh, các kiểu dữ liệu cơ sở, cách khai báo và sử dụng biến, phạm vi biến, hằng số #define và const, toán tử gán.',
        minutes: 35,
        keywords: ['từ khóa', 'định danh', 'kiểu dữ liệu', 'biến', 'hằng số', 'phạm vi biến', 'phép gán'],
        objectives: [
          'Phân biệt từ khóa và định danh; đặt tên biến, hằng, hàm đúng quy tắc.',
          'Nắm được kích thước và miền giá trị của các kiểu dữ liệu cơ sở trong C++.',
          'Khai báo biến đúng cú pháp, hiểu phạm vi sử dụng và quy tắc gán giá trị hợp kiểu.',
          'Khai báo hằng số bằng #define hoặc const; sử dụng toán tử gán và gán mở rộng.'
        ],
        theory: [
          { t: 'h3', x: 'Từ khóa và định danh' },
          { t: 'p', x: '<b class="rd-key">Từ khóa</b> là những từ cơ bản đã được ngôn ngữ C++ quy định sẵn, không thể định nghĩa lại (như <code>int</code>, <code>double</code>, <code>char</code>, <code>bool</code>, <code>void</code>, <code>if</code>, <code>else</code>, <code>for</code>, <code>while</code>, <code>return</code>, <code>const</code>, <code>using</code>, <code>namespace</code>…).' },
          { t: 'p', x: '<b class="rd-key">Định danh</b> là tên do người lập trình đặt cho các đối tượng trong chương trình: biến, hằng số, hàm, kiểu dữ liệu. Quy tắc đặt tên định danh:' },
          { t: 'ul', items: [
            'Bắt đầu bằng chữ cái (a..z, A..Z) hoặc dấu gạch dưới <code>_</code>.',
            'Có thể chứa chữ số (0..9) hoặc dấu <code>_</code> ở các vị trí sau.',
            'C++ phân biệt chữ hoa và chữ thường (ví dụ <code>tuoi</code> khác <code>Tuoi</code>).',
            'Không trùng với từ khóa của C++.',
            'Không chứa khoảng trống ở giữa và không chứa ký tự đặc biệt.'
          ] },

          { t: 'h3', x: 'Các kiểu dữ liệu cơ sở' },
          {
            t: 'table',
            head: ['Tên kiểu', 'Ý nghĩa', 'Kích thước', 'Miền giá trị'],
            rows: [
              ['char', 'Ký tự / số nguyên có dấu', '1 byte', '−128 → 127'],
              ['short int', 'Số nguyên có dấu', '2 byte', '−32 768 → 32 767'],
              ['int', 'Số nguyên có dấu', '4 byte', '−2 147 483 648 → 2 147 483 647'],
              ['long int', 'Số nguyên có dấu', '4 byte', '−2 147 483 648 → 2 147 483 647'],
              ['float', 'Số thực dấu phẩy động, độ chính xác đơn', '4 byte', '±3.4E−38 → ±3.4E+38 (~7 chữ số)'],
              ['double', 'Số thực dấu phẩy động, độ chính xác kép', '8 byte', '±1.7E−308 → ±1.7E+308 (~15 chữ số)'],
              ['bool', 'Logic', '1 byte', 'true / false']
            ]
          },
          { t: 'p', x: 'Chọn kiểu dữ liệu theo bản chất dữ liệu: ngày, tháng, năm hay số sinh viên dùng <code>int</code> / <code>short int</code>; chiều dài, diện tích dùng <code>float</code> / <code>double</code>; chữ cái, chữ số dùng <code>char</code>.' },

          { t: 'h3', x: 'Biến và phạm vi sử dụng' },
          { t: 'p', x: '<b class="rd-key">Biến</b> là nơi chứa dữ liệu, mọi biến đều có tên và kiểu dữ liệu. Các cách khai báo:' },
          { t: 'code', lang: 'cpp', code: 'int tuoi;                  // Cach 1: KieuDulieu tenBien;\ndouble chieuCao, vanToc;   // Cach 2: nhieu bien cung kieu, cach nhau dau ,\ndouble giaToc = 9.8;       // Cach 3: khoi tao gia tri\ndouble banKinh(5.2);       // Cach 3 (kieu ham tao): KieuDulieu tenBien(giaTri);\nint i = 1, j = 2;          // nhieu bien co khoi tao' },
          { t: 'p', x: 'Hai lưu ý quan trọng: <b>mọi biến phải được khai báo trước khi sử dụng</b> và <b>giá trị truyền cho biến phải phù hợp với kiểu dữ liệu</b> đã khai báo. Ví dụ khai báo <code>int soLuong = 10.5;</code> thì biến chỉ nhận giá trị <code>10</code> (phần lẻ bị cắt), không báo lỗi.' },
          { t: 'p', x: '<b class="rd-key">Phạm vi sử dụng của biến:</b> biến khai báo trong một khối lệnh (giữa cặp <code>{ }</code>) chỉ được dùng trong khối đó và các khối con bên trong. Ra ngoài khối, biến không còn tồn tại — dùng sẽ bị báo lỗi chưa khai báo.' },

          { t: 'h3', x: 'Hằng số' },
          { t: 'p', x: '<b class="rd-key">Hằng số</b> chứa giá trị không đổi trong suốt chương trình, giá trị phải xác định ngay khi khai báo. Có hai cách:' },
          { t: 'ul', items: [
            'Dùng chỉ thị tiền xử lý <code>#define</code>: cú pháp <code>#define TEN_HANG_SO giatri</code> — chú ý <b>không có dấu = và không có dấu ;</b>.',
            'Dùng từ khóa <code>const</code>: cú pháp <code>const kieu_du_lieu TEN_HANG_SO = giatri;</code>.'
          ] },
          { t: 'code', lang: 'cpp', code: '#include <iostream>\nusing namespace std;\n#define GIA_TOC 9.81\n\nint main() {\n    const double V0 = 1.5;\n    double t;\n    cout << "Nhap thoi gian t = "; cin >> t;\n    cout << "Van toc tai thoi diem " << t << " la: " << V0 + GIA_TOC * t;\n    return 0;\n}' },

          { t: 'h3', x: 'Toán tử gán' },
          { t: 'p', x: 'Toán tử gán <code>=</code> dùng để gán giá trị, biểu thức, hằng số, hàm vào biến: <code>tenBien = Bieu_thuc;</code>. Có thể gán liên tiếp nhiều biến cùng một giá trị: <code>x = y = z = 200;</code>.' },
          {
            t: 'table',
            head: ['Phép gán mở rộng', 'Tương đương'],
            rows: [
              ['x += y', 'x = x + y'],
              ['x -= y', 'x = x − y'],
              ['x *= y', 'x = x * y'],
              ['x /= y', 'x = x / y'],
              ['x %= y', 'x = x % y']
            ]
          },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Phân biệt = và ==',
            x: 'Dấu <code>=</code> là phép gán (đưa giá trị vào biến). Dấu <code>==</code> là phép so sánh bằng, sẽ học ở chương cấu trúc điều khiển. Viết nhầm <code>=</code> thành <code>==</code> hoặc ngược lại là lỗi rất thường gặp.'
          }
        ],
        examples: [
          {
            title: 'Mô phỏng từng bước các phép gán',
            problem: 'Cho đoạn chương trình: a = 10; b = 4; a = b; b += a; a *= 7; Hãy tính giá trị cuối cùng của a, b và kết quả in ra.',
            approach: [
              'Ban đầu a = 10, b = 4.',
              'a = b: a nhận giá trị hiện tại của b là 4.',
              'b += a: b = b + a = 4 + 4 = 8.',
              'a *= 7: a = a × 7 = 4 × 7 = 28.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    a = 10;\n    b = 4;\n    a = b;\n    b += a;\n    a *= 7;\n    cout << "a: " << a;\n    cout << " b: " << b;\n    return 0;\n}',
            output: 'a: 28 b: 8',
            explain: [
              'Sau a = b, giá trị cũ 10 của a bị ghi đè bởi 4.',
              'b += a dùng giá trị a mới (4) nên b = 8.',
              'a *= 7 dùng a = 4 nên a = 28; b không đổi.',
              'Kết quả cuối cùng a = 28, b = 8.'
            ]
          },
          {
            title: 'Tính vận tốc với hằng số #define và const',
            problem: 'Viết chương trình nhập thời gian t, tính vận tốc v = V0 + g·t với vận tốc ban đầu V0 = 1.5 và gia tốc g = 9.81 khai báo là hằng số.',
            approach: [
              'Khai báo g bằng #define GIA_TOC 9.81 (không có = và ;).',
              'Khai báo V0 bằng const double V0 = 1.5;',
              'Nhập t từ bàn phím, tính v = V0 + GIA_TOC * t rồi in kết quả.',
              'Thử với t = 2: v = 1.5 + 9.81 × 2 = 21.12.'
            ],
            code: '#include <iostream>\nusing namespace std;\n#define GIA_TOC 9.81\nint main() {\n    const double V0 = 1.5;\n    double t;\n    cout << "Nhap thoi gian t = "; cin >> t;\n    cout << "Van toc tai thoi diem " << t << " la : " << V0 + GIA_TOC * t;\n    return 0;\n}',
            output: 'Nhap thoi gian t = 2\nVan toc tai thoi diem 2 la : 21.12',
            explain: [
              '#define thay thế mọi chỗ xuất hiện GIA_TOC bằng 9.81 ngay trước khi biên dịch.',
              'const double V0 = 1.5; tạo hằng có kiểu rõ ràng; nếu cố gán lại V0 chương trình sẽ báo lỗi.',
              'Ở t = 2, v = 1.5 + 9.81 × 2 = 21.12.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Đặt định danh sai quy tắc',
            symptom: 'Compiler báo lỗi cú pháp tại dòng khai báo biến.',
            cause: 'Tên bắt đầu bằng chữ số, chứa khoảng trắng, ký tự đặc biệt hoặc trùng từ khóa.',
            fix: 'Đặt tên bắt đầu bằng chữ cái hoặc _, chỉ gồm chữ, số, _, không trùng từ khóa.',
            wrong: 'int 2a;\nfloat diem trung binh;\nint for;',
            right: 'int a2;\nfloat diemTrungBinh;\nint forValue;'
          },
          {
            name: 'Sử dụng biến ngoài phạm vi khai báo',
            symptom: 'Lỗi “‘c’ was not declared in this scope” khi truy cập biến khai báo bên trong khối lệnh if.',
            cause: 'Biến c được khai báo trong cặp { } của if nên chỉ tồn tại trong khối đó.',
            fix: 'Khai báo biến ở phạm vi lớn hơn (ngoài if) nếu cần dùng sau khối lệnh.',
            wrong: 'if (a > 0) {\n    int c = b + a;\n}\ncout << c;   // c khong ton tai o day',
            right: 'int c = 0;\nif (a > 0) {\n    c = b + a;\n}\ncout << c;'
          },
          {
            name: 'Khai báo hằng số bằng #define sai cú pháp',
            symptom: 'Lỗi biên dịch khi viết #define PI = 3.14; hoặc giá trị hằng bị dính dấu ;.',
            cause: 'Nhầm cú pháp #define với phép gán biến (dùng = và ;).',
            fix: 'Viết #define PI 3.14 (không =, không ;). Với const thì có = và ;: const double PI = 3.14;'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Chọn kiểu dữ liệu phù hợp',
            prompt: 'Chọn kiểu dữ liệu C++ phù hợp cho các đại lượng: số sinh viên của lớp, chiều cao (mét), ký tự điểm chữ A/B/C, kết quả đậu/rớt.',
            output: 'Mỗi đại lượng một kiểu dữ liệu.',
            hint: 'Số lượng nhỏ dùng int; số thực dùng double; một ký tự dùng char; đúng/sai dùng bool.',
            solutionText: 'Số sinh viên: int (hoặc short int). Chiều cao: double (hoặc float). Điểm chữ: char. Đậu/rớt: bool.'
          },
          {
            level: 'apply',
            title: 'Tính giá trị biến sau phép gán',
            prompt: 'Cho int a = 6, b = 2; a += b; b *= a; a = b - a; Hỏi giá trị cuối cùng của a và b?',
            output: 'Giá trị a, b sau từng lệnh.',
            hint: 'Thực hiện lần lượt từng phép gán, dùng giá trị mới nhất của biến.',
            solutionText: 'Ban đầu a = 6, b = 2. a += b → a = 8. b *= a → b = 2 × 8 = 16. a = b − a → a = 16 − 8 = 8. Kết quả a = 8, b = 16.'
          },
          {
            level: 'advanced',
            title: 'Chương trình tính chu vi, diện tích với hằng số PI',
            prompt: 'Viết chương trình nhập bán kính r, khai báo hằng PI = 3.14159 bằng const, tính và in chu vi 2πr và diện tích πr².',
            input: 'Bán kính r (số thực).',
            output: 'Chu vi và diện tích.',
            hint: 'Dùng kiểu double cho r, chu vi, diện tích; khai báo const double PI = 3.14159;',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    const double PI = 3.14159;\n    double r;\n    cout << "Nhap ban kinh r = "; cin >> r;\n    cout << "Chu vi = " << 2 * PI * r << endl;\n    cout << "Dien tich = " << PI * r * r;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 3 ===================== */
      {
        id: 'c2-r3',
        num: 3,
        title: 'Biểu thức, toán tử và thư viện toán học',
        desc: 'Khái niệm biểu thức, các nhóm toán tử số học – quan hệ – logic – điều kiện – bit, độ ưu tiên toán tử và các hàm trong thư viện cmath.',
        minutes: 40,
        keywords: ['biểu thức', 'toán tử số học', 'chia nguyên', 'toán tử logic', 'độ ưu tiên', 'cmath'],
        objectives: [
          'Phân biệt toán tử và toán hạng, nhận biết các nhóm toán tử trong C++.',
          'Tính đúng giá trị biểu thức số học, đặc biệt phân biệt phép chia nguyên và phép chia thực.',
          'Sử dụng đúng toán tử tăng/giảm tiền tố, hậu tố và toán tử logic, quan hệ, điều kiện.',
          'Áp dụng bảng độ ưu tiên toán tử và các hàm toán học trong thư viện cmath.'
        ],
        theory: [
          { t: 'h3', x: 'Biểu thức và toán tử' },
          { t: 'p', x: '<b class="rd-key">Biểu thức</b> là tổ hợp các toán tử và toán hạng (biến, hằng số, hàm, giá trị cụ thể). Ví dụ: <code>7 + 2 * 5</code>, <code>2 * r * PI</code>, <code>a * (b + c / d)</code>. Các nhóm toán tử trong C++ gồm: toán tử gán, toán tử số học, toán tử logic, toán tử so sánh, toán tử điều kiện (và toán tử bit).' },

          { t: 'h3', x: 'Toán tử số học' },
          { t: 'p', x: 'Toán tử hai ngôi gồm <code>+</code> (cộng), <code>−</code> (trừ), <code>*</code> (nhân), <code>/</code> (chia), <code>%</code> (chia lấy dư).' },
          { t: 'ul', items: [
            '<b class="rd-key">Phép chia nguyên:</b> nếu cả hai toán hạng đều là số nguyên thì <code>/</code> lấy phần nguyên: <code>5 / 2 = 2</code>. Muốn có kết quả thực phải có ít nhất một toán hạng thực: <code>5 / 2.0 = 2.5</code>.',
            '<code>%</code> chỉ dùng cho số nguyên: <code>4 % 3 = 1</code>; viết <code>4 % 3.0</code> sẽ bị lỗi.',
            'Toán tử một ngôi: <code>−</code> lấy số đối (<code>y = -x;</code>); <code>++</code> tăng 1; <code>--</code> giảm 1.'
          ] },
          { t: 'p', x: '<b class="rd-key">Tăng/giảm tiền tố</b> (<code>++b</code>, <code>--b</code>): tăng hoặc giảm giá trị của biến <b>trước</b> khi dùng giá trị đó trong biểu thức. <b class="rd-key">Hậu tố</b> (<code>b++</code>, <code>b--</code>): dùng giá trị hiện tại của biến để tính biểu thức <b>sau đó mới</b> tăng hoặc giảm.' },
          { t: 'p', x: 'Ví dụ: với <code>a = 10, b = 5</code>: <code>c = a * ++b</code> cho b tăng lên 6 rồi mới nhân nên c = 10 × 6 = <b>60</b>; còn <code>c = a * b++</code> lấy b = 5 để nhân nên c = 10 × 5 = <b>50</b>, sau đó b mới thành 6.' },

          { t: 'h3', x: 'Toán tử logic, quan hệ, điều kiện và bit' },
          { t: 'p', x: '<b>Toán tử quan hệ:</b> <code>==</code> (bằng), <code>!=</code> (khác), <code>&lt;</code> (nhỏ hơn), <code>&gt;</code> (lớn hơn), <code>&lt;=</code> (nhỏ hơn hoặc bằng), <code>&gt;=</code> (lớn hơn hoặc bằng). Kết quả trả về đúng (true/1) hoặc sai (false/0).' },
          {
            t: 'table',
            head: ['Toán tử logic', 'Chức năng', 'Ví dụ'],
            rows: [
              ['&amp;&amp;', 'Đúng khi cả hai toán hạng đều đúng', '((5 == 5) &amp;&amp; (3 &gt; 6)) → false'],
              ['||', 'Đúng khi có ít nhất một toán hạng đúng', '((5 == 5) || (3 &gt; 6)) → true'],
              ['!', 'Phủ định: true thành false và ngược lại', '!(5 == 5) → false; !(6 &lt;= 4) → true']
            ]
          },
          { t: 'p', x: '<b>Toán tử điều kiện (ba ngôi):</b> <code>(dieu_kien) ? a : b</code> — nếu điều kiện đúng thì nhận giá trị <code>a</code>, ngược lại nhận <code>b</code>. Ví dụ: <code>(a &gt; b) ? a : b</code> cho giá trị lớn hơn trong hai số.' },
          { t: 'p', x: '<b>Toán tử bit:</b> <code>&amp;</code> (AND), <code>|</code> (OR), <code>^</code> (XOR), <code>~</code> (NOT), <code>&lt;&lt;</code> (dịch trái), <code>&gt;&gt;</code> (dịch phải). Ví dụ <code>0001 &lt;&lt; 1 = 0010</code>; <code>1000 &gt;&gt; 1 = 0100</code>.' },

          { t: 'h3', x: 'Độ ưu tiên của toán tử' },
          { t: 'p', x: 'Khi biểu thức có nhiều toán tử, thứ tự thực hiện theo độ ưu tiên (từ cao xuống thấp) và phép toán cùng mức thực hiện từ trái sang phải trừ phép gán:' },
          {
            t: 'table',
            head: ['Mức', 'Toán tử', 'Mô tả'],
            rows: [
              ['1', '++ -- ()', 'Tăng, giảm hậu tố, dấu ngoặc'],
              ['2', '++ -- ~ !', 'Tăng, giảm tiền tố, NOT bit, phủ định'],
              ['3', '* /', 'Nhân, chia'],
              ['4', '+ −', 'Cộng, trừ'],
              ['5', '&lt;&lt; &gt;&gt;', 'Dịch bit'],
              ['6', '&lt; &gt; &lt;= &gt;=', 'So sánh hơn kém'],
              ['7', '== !=', 'So sánh bằng, khác'],
              ['8', '&amp;', 'AND bit'],
              ['9', '^', 'XOR'],
              ['10', '|', 'OR bit'],
              ['11', '&amp;&amp;', 'Logic AND'],
              ['12', '||', 'Logic OR'],
              ['13', '= *= /= %= += -=', 'Toán tử gán']
            ]
          },

          { t: 'h3', x: 'Các hàm toán học trong thư viện cmath' },
          { t: 'p', x: 'Để dùng các hàm toán học cần thêm chỉ thị <code>#include &lt;cmath&gt;</code> ở phần tiền xử lý.' },
          {
            t: 'table',
            head: ['Hàm', 'Mô tả'],
            rows: [
              ['cos(x), sin(x), tan(x)', 'Cosin, sin, tang của góc x đo bằng radian'],
              ['acos(x), asin(x), atan(x)', 'Giá trị ngược của cos, sin, tan (trả về radian)'],
              ['exp(x)', 'Tính e<sup>x</sup>'],
              ['log(x), log10(x)', 'Logarit cơ số e và cơ số 10 của x'],
              ['pow(x, y)', 'Tính x<sup>y</sup>'],
              ['sqrt(x), cbrt(x)', 'Căn bậc hai, căn bậc ba của x'],
              ['abs(x)', 'Giá trị tuyệt đối của x'],
              ['ceil(x), floor(x)', 'Làm tròn lên (số nguyên nhỏ nhất không nhỏ hơn x), làm tròn xuống (số nguyên lớn nhất không lớn hơn x)']
            ]
          },
          {
            t: 'callout',
            x: 'Hàm lượng giác nhận góc đo bằng <b>radian</b>. Muốn tính sin của góc đo bằng độ phải đổi: <code>sin(PI * x / 180)</code>. Chú ý bẫy chia nguyên: trong <code>(9 / 5) * c</code> phép chia 9/5 cho 1, phải viết <code>9.0 / 5</code>.'
          }
        ],
        examples: [
          {
            title: 'Tính giá trị biểu thức và bẫy chia nguyên',
            problem: 'Cho int x = 3, y = 5; int z = 3*x + y; Hãy cho biết kết quả in ra của các biểu thức (x+y)/7, (x+y)/z, (x+y)/z*1.0 và của f = (9/5)*c + 32.0 với c = 37.',
            approach: [
              'Tính z = 3 × 3 + 5 = 14.',
              '(x + y) = 8; 8 / 7 là chia hai số nguyên nên bằng 1.',
              '8 / 14 chia nguyên bằng 0; 0 * 1.0 = 0.0 (nhân 1.0 sau phép chia không cứu được).',
              '9 / 5 = 1 (chia nguyên) → f = 1 × 37 + 32.0 = 69.0; muốn đúng phải viết 9.0 / 5.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    int x = 3, y = 5;\n    int z = 3 * x + y;\n    cout << "z=" << z << endl;\n    cout << "(x+y)/7=" << (x + y) / 7 << endl;\n    cout << "(x+y)/z=" << (x + y) / z << endl;\n    cout << "(x+y)/z.0=" << (x + y) / (double)z << endl;\n    int c = 37;\n    double f = (9 / 5) * c + 32.0;\n    cout << "f=" << f << endl;\n    f = (9.0 / 5) * c + 32.0;\n    cout << "f=" << f << endl;\n    return 0;\n}',
            output: 'z=14\n(x+y)/7=1\n(x+y)/z=0\n(x+y)/z.0=0.571429\nf=69\nf=98.6',
            explain: [
              'z = 3*3 + 5 = 14 do * ưu tiên hơn +.',
              '8/7 = 1 và 8/14 = 0 vì cả tử và mẫu đều nguyên; ép (double)z mới cho kết quả thực 0.571429.',
              '(9/5)*37 + 32 = 1*37 + 32 = 69.0 do 9/5 chia nguyên.',
              'Viết 9.0/5 mới ra 1.8 × 37 + 32 = 66.6 + 32 = 98.6.'
            ]
          },
          {
            title: 'Dùng thư viện cmath tính sin, sqrt, pow, ceil, floor',
            problem: 'Nhập số thực x, tính sin của góc x độ, căn bậc hai của x (với x ≥ 0), x lũy thừa 3 và các giá trị làm tròn lên/xuống của x.',
            approach: [
              'Khai báo #include <cmath> và hằng PI.',
              'Đổi x độ sang radian: PI * x / 180.',
              'Dùng sqrt, pow, ceil, floor; với x = 30 kiểm tra kết quả.',
              'Vì sqrt chỉ xác định với x không âm nên ví dụ chọn x = 30 > 0.'
            ],
            code: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    const double PI = 3.1415926;\n    double x = 30;\n    cout << "sin(" << x << " do) = " << sin(PI * x / 180) << endl;\n    cout << "sqrt(x) = " << sqrt(x) << endl;\n    cout << "pow(x,3) = " << pow(x, 3) << endl;\n    cout << "ceil(x) = " << ceil(x) << ", floor(x) = " << floor(x) << endl;\n    return 0;\n}',
            output: 'sin(30 do) = 0.5\nsqrt(x) = 5.47723\npow(x,3) = 27000\nceil(x) = 30, floor(x) = 30',
            explain: [
              'sin nhận radian nên phải nhân PI/180 trước khi truyền vào.',
              'sqrt(30) ≈ 5.477225575, pow(30, 3) = 27000.',
              'Vì 30 là số nguyên nên ceil(30) = floor(30) = 30; nếu x = 30.4 thì ceil = 31 và floor = 30.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Chia hai số nguyên làm mất phần thập phân',
            symptom: 'Tính trung bình cộng (a + b) / 2 với a = 3, b = 4 lại ra 3 thay vì 3.5.',
            cause: 'Cả hai toán hạng đều kiểu int nên phép / là chia nguyên.',
            fix: 'Dùng hằng số thực 2.0, ép kiểu (double), hoặc nhân tử với 1.0 trước khi chia.',
            wrong: 'int a = 3, b = 4;\ndouble tb = (a + b) / 2;        // 7 / 2 = 3',
            right: 'int a = 3, b = 4;\ndouble tb = (a + b) / 2.0;      // 3.5'
          },
          {
            name: 'Nhầm ++b và b++ trong biểu thức',
            symptom: 'c = a * ++b và c = a * b++ lại cho hai giá trị khác nhau ngoài ý muốn.',
            cause: 'Tiền tố tăng trước khi dùng giá trị; hậu tố dùng giá trị cũ rồi mới tăng.',
            fix: 'Viết rõ ràng bằng câu lệnh riêng: b = b + 1; c = a * b; để tránh nhầm lẫn.',
            wrong: 'b = 5;\nc = a * b++;   // c = 10 * 5 = 50, sau do b = 6',
            right: 'b = 5;\nb = b + 1;     // b = 6\nc = a * b;     // c = 10 * 6 = 60'
          },
          {
            name: 'Dùng % hoặc dữ liệu thực sai chỗ',
            symptom: 'Biên dịch báo lỗi tại dòng có 4 % 3.0 hoặc kết quả % âm gây nhầm lẫn.',
            cause: 'Toán tử % chỉ định nghĩa cho toán hạng kiểu số nguyên.',
            fix: 'Chỉ dùng % với int/long; nếu cần phần dư của số thực hãy dùng fmod trong cmath.'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Tính giá trị biểu thức',
            prompt: 'Cho int a = 7, b = 2. Tính giá trị các biểu thức: a / b, a % b, (double)a / b, a + b * 3, (a + b) * 3.',
            output: 'Năm giá trị.',
            hint: 'Áp dụng độ ưu tiên: nhân chia trước cộng trừ sau; dấu ngoặc làm thay đổi thứ tự.',
            solutionText: 'a / b = 3; a % b = 1; (double)a / b = 3.5; a + b*3 = 13; (a + b)*3 = 27.'
          },
          {
            level: 'apply',
            title: 'Đổi nhiệt độ từ độ C sang độ F',
            prompt: 'Nhập nhiệt độ c (độ C) là số thực, tính f = (9/5)·c + 32. Chạy thử với c = 37. Giải thích vì sao phải viết 9.0/5.',
            input: 'Nhiệt độ c (double).',
            output: 'Nhiệt độ f (độ F).',
            hint: 'Trong C++, 9/5 là chia nguyên bằng 1; viết 9.0/5 hoặc 1.8 mới đúng.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double c, f;\n    cout << "Nhap nhiet do C = "; cin >> c;\n    f = (9.0 / 5) * c + 32;\n    cout << "Nhiet do F = " << f;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Tính giá trị biểu thức toán học phức hợp',
            prompt: 'Viết chương trình nhập số thực x, tính và in giá trị f = (x² + eˣ) / (√(x² + 1) + 2x). Chạy thử với x = 1.5.',
            input: 'Số thực x.',
            output: 'Giá trị f.',
            hint: 'Dùng x*x, exp(x), sqrt(x*x + 1); chú ý mẫu số phải khác 0 (với x > 0 luôn dương).',
            solution: '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    double x;\n    cout << "Nhap x = "; cin >> x;\n    double f = (x * x + exp(x)) / (sqrt(x * x + 1) + 2 * x);\n    cout << "f(x) = " << f;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 4 ===================== */
      {
        id: 'c2-r4',
        num: 4,
        title: 'Nhập xuất dữ liệu với cin, cout, getline và iomanip',
        desc: 'Xuất dữ liệu bằng cout, nhập dữ liệu bằng cin, đọc chuỗi có khoảng trắng bằng getline và định dạng hiển thị với setw, setprecision, fixed.',
        minutes: 35,
        keywords: ['cout', 'cin', 'endl', 'getline', 'string', 'iomanip', 'setw', 'setprecision'],
        objectives: [
          'Sử dụng thành thạo cout, toán tử <<, endl, "\\n", "\\t" để xuất dữ liệu.',
          'Sử dụng cin, toán tử >> để nhập dữ liệu đúng kiểu; hiểu quy tắc phân cách dữ liệu nhập.',
          'Phân biệt cách nhập xâu bằng cin >> và getline; biết cần #include <string>.',
          'Định dạng hiển thị số với setw, setprecision, fixed trong thư viện iomanip.'
        ],
        theory: [
          { t: 'h3', x: 'Khái niệm luồng và thư viện nhập xuất' },
          { t: 'p', x: 'C++ sử dụng lớp trừu tượng <b class="rd-key">stream</b> (dòng) để vào/ra dữ liệu; dòng là chuỗi các byte dữ liệu. Thư viện chuẩn <code>iostream</code> định nghĩa các đối tượng <code>cin</code>, <code>cout</code>; thư viện <code>fstream</code> cung cấp các hàm điều khiển tệp tin. Khi dùng <code>cin</code>, <code>cout</code> phải có <code>#include &lt;iostream&gt;</code> và <code>using namespace std;</code>.' },

          { t: 'h3', x: 'Xuất dữ liệu ra màn hình với cout' },
          { t: 'p', x: 'Dùng <code>cout</code> và toán tử <code>&lt;&lt;</code>: <code>cout &lt;&lt; bieuThuc;</code> hoặc nối nhiều lần <code>cout &lt;&lt; bt1 &lt;&lt; bt2;</code>. Sau <code>&lt;&lt;</code> có thể là biến, biểu thức, xâu ký tự (đặt trong dấu nháy kép), hàm.' },
          { t: 'ul', items: [
            '<code>endl</code> đưa con trỏ xuống dòng mới.',
            'Trong xâu ký tự, <code>"\\n"</code> xuống dòng tại vị trí đặt; <code>"\\t"</code> chèn khoảng cách tab.',
            'Dùng nhiều toán tử <code>&lt;&lt;</code> trên một câu lệnh để ghép các thành phần cần in.'
          ] },
          { t: 'code', lang: 'cpp', code: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string str = "DAI HOC THUY LOI";\n    cout << "Chao mung ban den voi " << str << endl;\n    int n = 2025;\n    cout << "Day la nam hoc " << n << "-" << n + 1 << "\\nHoc ky I\\n";\n    return 0;\n}' },

          { t: 'h3', x: 'Nhập dữ liệu từ bàn phím với cin' },
          { t: 'p', x: 'Dùng <code>cin</code> và toán tử <code>&gt;&gt;</code>: <code>cin &gt;&gt; tenBien;</code> hoặc nhập nhiều biến <code>cin &gt;&gt; bien1 &gt;&gt; bien2;</code>. Toán tử <code>&gt;&gt;</code> đọc dữ liệu cho tới khi gặp phím xuống dòng, phím Tab hoặc dấu cách; khi nhập nhiều giá trị trên cùng một dòng, các giá trị cách nhau ít nhất một dấu cách.' },
          { t: 'ul', items: [
            'Nếu nhập nhiều giá trị hơn số biến, phần dư được lưu vào bộ đệm và tự gán cho lần nhập biến tiếp theo.',
            '<b>Chú ý kiểu dữ liệu:</b> nhập sai kiểu chương trình không báo lỗi nhưng cho giá trị không đúng. Ví dụ <code>int x; cin &gt;&gt; x;</code> khi gõ 3.14 thì x nhận 3.',
            'Với <code>string</code>, <code>cin &gt;&gt;</code> chỉ đọc được một từ (dừng ở khoảng trắng).'
          ] },

          { t: 'h3', x: 'Nhập xâu ký tự có khoảng trắng bằng getline' },
          { t: 'p', x: 'Để đọc cả dòng có khoảng trắng, cần thêm <code>#include &lt;string&gt;</code>, khai báo biến kiểu <code>string</code> và gọi <code>getline(cin, tenBien);</code>. Hàm <code>getline</code> đọc toàn bộ ký tự cho đến khi gặp phím Enter.' },
          { t: 'code', lang: 'cpp', code: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string diaChi;\n    cout << "Chao ban! Ban tu dau den?" << endl;\n    getline(cin, diaChi);\n    cout << "Minh cung den tu " << diaChi << endl;\n    return 0;\n}' },

          { t: 'h3', x: 'Định dạng hiển thị với thư viện iomanip' },
          { t: 'p', x: 'Thư viện <code>&lt;iomanip&gt;</code> định nghĩa các hàm giúp định dạng hiển thị dữ liệu ra màn hình:' },
          { t: 'ul', items: [
            '<code>setw(n)</code>: quy định độ rộng tối thiểu n ô cho giá trị được xuất ngay sau đó (ví dụ <code>setw(10)</code>).',
            '<code>setprecision(n)</code>: quy định số chữ số phần thập phân của số thực khi kết hợp với <code>fixed</code>. Ví dụ <code>cout &lt;&lt; fixed &lt;&lt; setprecision(4) &lt;&lt; M_PI;</code> in ra 3.1416 (có làm tròn).'
          ] },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Nhớ nhanh',
            x: 'Trước khi nhập chuỗi bằng <code>getline</code> mà trước đó đã dùng <code>cin &gt;&gt;</code>, cần bỏ ký tự xuống dòng còn sót lại (ví dụ <code>cin.ignore()</code>), nếu không <code>getline</code> sẽ đọc ngay ký tự xuống dòng và trả về chuỗi rỗng.'
          }
        ],
        examples: [
          {
            title: 'Nhập độ dài cạnh hình vuông và tính diện tích',
            problem: 'Nhập độ dài cạnh a (số thực), tính và in ra diện tích hình vuông.',
            approach: [
              'Xác định kiểu dữ liệu: cạnh a là double, diện tích s là double.',
              'Khai báo biến, dùng cin >> a để nhập.',
              'Tính s = a * a rồi in bằng cout.',
              'Chạy thử a = 2.5 → s = 6.25.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main() {\n    double a;\n    cin >> a;\n    double s;\n    s = a * a;\n    cout << "Dien tich hinh vuong la:" << s;\n    return 0;\n}',
            output: 'Nhap: 2.5\nIn ra: Dien tich hinh vuong la:6.25',
            explain: [
              'cin >> a đọc số thực người dùng gõ vào và lưu cho biến a.',
              'Biểu thức a * a tính diện tích, lưu vào s.',
              'cout in xâu thông báo rồi in giá trị s ngay sau đó.'
            ]
          },
          {
            title: 'Nhập họ tên bằng getline và định dạng số thực',
            problem: 'Nhập họ tên đầy đủ (có dấu cách) và số thực x; in họ tên, sau đó in giá trị f(x) = (x² + eˣ)/(√(x² + 1) + 2x) làm tròn 4 chữ số sau dấu chấm thập phân, căn độ rộng 12 cho giá trị.',
            approach: [
              'Khai báo #include <iostream>, <string>, <cmath>, <iomanip>.',
              'Khai báo string hoTen; đọc bằng getline(cin, hoTen).',
              'Đọc x, tính f theo công thức với x*x, exp(x), sqrt(x*x + 1).',
              'Bật fixed và setprecision(4); dùng setw(12) cho giá trị f khi in.',
              'Chạy thử với x = 1: f = (1 + e)/(√2 + 2) ≈ (1 + 2.718282)/(1.414214 + 2) = 3.718282/3.414214 ≈ 1.0891.'
            ],
            code: '#include <iostream>\n#include <string>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main() {\n    string hoTen;\n    double x;\n    cout << "Nhap ho ten: ";\n    getline(cin, hoTen);\n    cout << "Nhap x = ";\n    cin >> x;\n    double f = (x * x + exp(x)) / (sqrt(x * x + 1) + 2 * x);\n    cout << "Xin chao " << hoTen << endl;\n    cout << fixed << setprecision(4);\n    cout << "f(x) = " << setw(12) << f << endl;\n    return 0;\n}',
            output: 'Nhap ho ten: Nguyen Van An\nNhap x = 1\nXin chao Nguyen Van An\nf(x) =       1.0891',
            explain: [
              'getline đọc trọn dòng “Nguyen Van An” kể cả khoảng trắng.',
              'Vì getline là lệnh nhập đầu tiên nên không cần cin.ignore().',
              'fixed + setprecision(4) làm tròn tới 4 chữ số thập phân; setw(12) căn độ rộng 12 ô cho giá trị kế tiếp.',
              'Kết quả 1.0891 khớp với tính tay (3.718282 / 3.414214 ≈ 1.08905).'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Đảo chiều toán tử nhập và xuất',
            symptom: 'Biên dịch báo lỗi tại dòng cout >> … hoặc cin << … .',
            cause: 'Nhớ nhầm hướng mũi tên: xuất dùng <<, nhập dùng >>.',
            fix: 'cout luôn đi với <<; cin luôn đi với >>.',
            wrong: 'cout >> "Nhap x = ";\ncin << x;',
            right: 'cout << "Nhap x = ";\ncin >> x;'
          },
          {
            name: 'Nhập chuỗi có khoảng trắng bằng cin >>',
            symptom: 'Nhập “Nguyen Van An” nhưng chương trình chỉ lưu “Nguyen”.',
            cause: 'toán tử >> dừng đọc khi gặp dấu cách.',
            fix: 'Dùng getline(cin, hoTen) với biến string và #include <string>.',
            wrong: 'string hoTen;\ncin >> hoTen;      // chi doc duoc 1 tu',
            right: 'string hoTen;\ngetline(cin, hoTen);  // doc ca dong'
          },
          {
            name: 'Nhập sai kiểu dữ liệu hoặc nhầm getline sau cin >>',
            symptom: 'Nhập 3.14 cho biến int x thì x = 3; hoặc getline ngay sau cin >> trả về chuỗi rỗng.',
            cause: 'cin >> int chỉ đọc phần nguyên; ký tự Enter còn sót trong bộ đệm bị getline đọc trước.',
            fix: 'Chọn đúng kiểu biến (double cho số thực); sau cin >> gọi thêm cin.ignore() trước getline nếu cần.',
            wrong: 'int x, y;\ncin >> x;\ngetline(cin, hoTen);   // hoTen rong',
            right: 'int x;\ncin >> x;\ncin.ignore();\ngetline(cin, hoTen);'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Nhập và in thông tin cá nhân',
            prompt: 'Viết chương trình nhập họ tên đầy đủ (getline) và tuổi (int), sau đó in ra hai dòng: “Ten: …” và “Tuoi: …”.',
            input: 'Họ tên, tuổi.',
            output: 'Thông tin vừa nhập.',
            hint: 'Cần #include <string>; getline(cin, hoTen); cin >> tuoi;',
            solution: '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string hoTen;\n    int tuoi;\n    getline(cin, hoTen);\n    cin >> tuoi;\n    cout << "Ten: " << hoTen << endl;\n    cout << "Tuoi: " << tuoi;\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Điện trở tương đương mắc song song',
            prompt: 'Viết chương trình nhập ba điện trở r1, r2, r3 (số thực) và tính điện trở tương đương của chúng khi mắc song song: r = 1 / (1/r1 + 1/r2 + 1/r3). Chạy thử với r1 = r2 = r3 = 6.',
            input: 'Ba số thực r1, r2, r3 khác 0.',
            output: 'Điện trở tương đương r.',
            hint: 'Dùng double cho các điện trở; chú ý 1/r cho kết quả thực vì r là double.',
            solution: '#include <iostream>\nusing namespace std;\nint main() {\n    double r1, r2, r3;\n    cout << "Nhap 3 dien tro: "; cin >> r1 >> r2 >> r3;\n    double r = 1 / (1 / r1 + 1 / r2 + 1 / r3);\n    cout << "Dien tro tuong duong R = " << r;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'In bảng giá trị có định dạng',
            prompt: 'Nhập số thực x, tính f(x) = x² + eˣ và in ra màn hình giá trị f(x) làm tròn 3 chữ số sau dấu chấm thập phân, phần số chiếm độ rộng 10 ô.',
            input: 'Số thực x.',
            output: 'Giá trị f(x) đã định dạng.',
            hint: 'Dùng thư viện cmath (exp) và iomanip (fixed, setprecision(3), setw(10)).',
            solution: '#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\nint main() {\n    double x;\n    cout << "Nhap x = "; cin >> x;\n    double y = x * x + exp(x);\n    cout << "f(x) = " << fixed << setprecision(3) << setw(10) << y << endl;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 5 ===================== */
      {
        id: 'c2-r5',
        num: 5,
        title: 'Hàm – chương trình con trong C++',
        desc: 'Khái niệm và vai trò của chương trình con, cấu trúc định nghĩa hàm, nguyên mẫu hàm, tham số hình thức – tham số thực sự, kiểu trả về và lời gọi hàm.',
        minutes: 40,
        keywords: ['chương trình con', 'hàm', 'void', 'return', 'tham số hình thức', 'nguyên mẫu hàm'],
        objectives: [
          'Hiểu chương trình con là gì, vai trò của hàm trong C++ và khi nào dùng kiểu void.',
          'Viết đúng cấu trúc định nghĩa hàm: kiểu trả về, tên hàm, danh sách tham số hình thức, thân hàm.',
          'Phân biệt tham số hình thức và tham số thực sự; khai báo nguyên mẫu hàm khi cần.',
          'Thực hiện đúng lời gọi hàm và hiểu luồng thực hiện khi hàm được gọi (kể cả gọi lồng nhau).'
        ],
        theory: [
          { t: 'h3', x: 'Khái niệm chương trình con' },
          { t: 'p', x: '<b class="rd-key">Chương trình con</b> là đoạn chương trình thực hiện một nhiệm vụ cụ thể, được đóng gói theo cấu trúc xác định, định nghĩa một lần và sử dụng lại nhiều lần. Vai trò: tổ chức chương trình thành nhiều phần nhỏ tăng tính cấu trúc; tiết kiệm thời gian; mở rộng tính năng nhờ thư viện; gỡ lỗi và bảo trì dễ dàng hơn.' },
          { t: 'p', x: 'Các ngôn ngữ nói chung có hai loại chương trình con: <b>hàm</b> (thực hiện công việc và trả lại kết quả) và <b>thủ tục</b> (không trả lại kết quả). Riêng C++ chỉ có một loại là <b class="rd-key">hàm (function)</b>, tương đương cả hàm và thủ tục; khi hàm không trả về dữ liệu dùng kiểu <code>void</code>.' },

          { t: 'h3', x: 'Cấu trúc định nghĩa hàm' },
          { t: 'code', lang: 'cpp', code: 'Kieu_ham Ten_ham ( [DS khai bao tham so hinh thuc] )\n{\n    // [Cac khai bao cuc bo]\n    // [Cac cau lenh]\n}' },
          { t: 'ul', items: [
            '<b>Dòng đầu hàm (khai báo hàm):</b> cho biết tên hàm, các tham số đầu vào, giá trị trả về; dùng để phân biệt các hàm — không tồn tại hai hàm có dòng đầu hàm giống nhau.',
            '<b>Tên hàm:</b> do người lập trình đặt theo quy tắc đặt định danh, nên gợi ý chức năng (không trùng từ khóa, không có khoảng trắng, không bắt đầu bằng chữ số, phân biệt hoa/thường).',
            '<b>Tham số hình thức:</b> các tham số khai báo trong dòng đầu hàm, viết như khai báo biến: <code>kieu_du_lieu ten_tham_so</code>. Nhiều tham số phân cách bởi dấu phẩy; hàm không có tham số vẫn phải có cặp ngoặc đơn ( ).',
            '<b>Kiểu trả về:</b> kiểu dữ liệu của kết quả hàm trả lại, có thể là kiểu có sẵn hoặc kiểu do người dùng định nghĩa nhưng <b>không được là kiểu mảng</b>. Kiểu <code>void</code> nghĩa là hàm không trả về giá trị. Nếu không ghi kiểu trả về, C++ ngầm hiểu là <code>int</code> (nên luôn ghi rõ).',
            '<b>Thân hàm:</b> danh sách câu lệnh, thường có ít nhất một lệnh <code>return [bieu_thuc];</code>.'
          ] },
          { t: 'p', x: 'Khi gặp <code>return bieu_thuc;</code>: chương trình tính giá trị biểu thức, dùng kết quả đó làm giá trị trả về cho lời gọi hàm và kết thúc thực hiện hàm, quay trở về nơi gọi. Nếu <code>return;</code> không có biểu thức thì hàm kết thúc mà không trả về giá trị (dùng cho hàm kiểu <code>void</code>).' },

          { t: 'h3', x: 'Nguyên mẫu hàm và vị trí đặt hàm' },
          { t: 'p', x: 'Chương trình có thể đặt định nghĩa hàm trước <code>main()</code>, hoặc khai báo <b class="rd-key">nguyên mẫu hàm (prototype)</b> ở phía trên rồi định nghĩa hàm ở phía dưới. Nguyên mẫu là dòng đầu hàm kết thúc bằng dấu chấm phẩy, giúp chương trình dịch biết hàm tồn tại trước khi gặp lời gọi.' },
          { t: 'code', lang: 'cpp', code: '#include <iostream>\nusing namespace std;\n\n// Phan khai bao nguyen mau ham\nint binhPhuong(int x);\n\nint main() {\n    cout << binhPhuong(5);   // Loi goi ham\n    return 0;\n}\n\n// Phan dinh nghia ham\nint binhPhuong(int x) {\n    return x * x;\n}' },

          { t: 'h3', x: 'Gọi hàm và tham số thực sự' },
          { t: 'p', x: 'Gọi hàm thông qua tên hàm và các tham số cung cấp thực sự: <code>Ten_ham(Danh_sach_tham_so_thuc_su);</code>. Các tham số thực sự ngăn cách bởi dấu phẩy, kiểu dữ liệu của chúng phải phù hợp với kiểu của tham số hình thức tương ứng. Khi hàm được gọi, các tham số hình thức nhận giá trị từ tham số truyền vào; sau khi hàm kết thúc, chương trình quay về đúng điểm đã gọi.' },
          {
            t: 'callout',
            x: '<b>Phân biệt:</b> tham số hình thức là biến khai báo trong dòng đầu hàm (đóng vai trò “khe nhận dữ liệu”); tham số thực sự là giá trị/biến truyền vào khi gọi (ví dụ trong <code>bp(i)</code> thì <code>x</code> là tham số hình thức, còn <code>i</code> là tham số thực sự).'
          }
        ],
        examples: [
          {
            title: 'Hàm bình phương bp(x) và gọi hàm trong vòng lặp',
            problem: 'Viết hàm bp(x) trả về x². Dùng hàm in các bình phương của các số lẻ từ 1 đến 19. Sau đó tính kết quả của biểu thức fun(fun(fun(3))) với hàm fun(int x) { x++; return x; }.',
            approach: [
              'Định nghĩa hàm bp nhận tham số hình thức int x, trả về x*x.',
              'Trong main, vòng lặp cho i nhận các giá trị lẻ 1, 3, 5, …, 19 và in bp(i).',
              'Với fun(fun(fun(3))): gọi trong cùng trước — fun(3) = 4, fun(4) = 5, fun(5) = 6.',
              'In kết quả 6.'
            ],
            code: '#include <iostream>\nusing namespace std;\n\nint bp(int x) {\n    int y;\n    y = x * x;\n    return y;\n}\n\nint fun(int x) {\n    x++;\n    return x;\n}\n\nint main() {\n    int i;\n    for (i = 1; i < 20; i += 2)\n        cout << bp(i) << " ";\n    cout << endl;\n    cout << fun(fun(fun(3)));\n    return 0;\n}',
            output: '1 9 25 49 81 121 169 225 289 361\n6',
            explain: [
              'bp được định nghĩa một lần nhưng gọi 10 lần trong vòng lặp.',
              'Tham số thực sự i truyền giá trị cho tham số hình thức x ở mỗi lời gọi.',
              'fun(3) trả về 4; giá trị 4 lại là tham số thực sự cho lần gọi giữa → 5; lần ngoài cùng nhận 5 → trả về 6.',
              'Lệnh return kết thúc hàm ngay và trả kết quả về nơi gọi.'
            ]
          },
          {
            title: 'Hàm f(x) = x⁵ + x² và tính trung bình f(a), f(b), f(c)',
            problem: 'Viết hàm f(x) = x⁵ + x². Nhập ba số thực a, b, c và in trung bình cộng của f(a), f(b), f(c). Chạy thử với a = 1, b = 2, c = 3.',
            approach: [
              'Khai báo nguyên mẫu hàm double f(double x); đặt định nghĩa dưới main hoặc định nghĩa ngay trên main.',
              'Trong main nhập a, b, c và gọi f(a), f(b), f(c) để tính tổng.',
              'Chia cho 3 và in kết quả.',
              'Kiểm tra tay: f(1) = 1 + 1 = 2; f(2) = 32 + 4 = 36; f(3) = 243 + 9 = 252; trung bình = 290/3 ≈ 96.6667.'
            ],
            code: '#include <iostream>\n#include <cmath>\nusing namespace std;\n\ndouble f(double x);   // nguyen mau ham\n\nint main() {\n    double a, b, c;\n    cout << "Nhap a, b, c: ";\n    cin >> a >> b >> c;\n    double tbc = (f(a) + f(b) + f(c)) / 3;\n    cout << "Trung binh = " << tbc;\n    return 0;\n}\n\ndouble f(double x) {\n    return pow(x, 5) + pow(x, 2);\n}',
            output: 'Nhap a, b, c: 1 2 3\nTrung binh = 96.6667',
            explain: [
              'Nguyên mẫu double f(double x); báo trước cho chương trình dịch biết hàm f để gọi trong main.',
              'Tham số thực sự a truyền cho tham số hình thức x; hàm trả về x⁵ + x² kiểu double.',
              'f(1) = 2; f(2) = 36; f(3) = 252 → (2 + 36 + 252)/3 = 96.6667.',
              'Kiểu trả về double phù hợp vì kết quả là số thực.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Gọi hàm chưa được khai báo trước',
            symptom: 'Compiler báo lỗi “‘bp’ was not declared in this scope” khi main gọi hàm được định nghĩa ở phía dưới.',
            cause: 'Không khai báo nguyên mẫu hàm trước main và cũng không đặt định nghĩa hàm phía trên main.',
            fix: 'Khai báo nguyên mẫu int bp(int x); trước main, hoặc chuyển định nghĩa hàm lên trên main.',
            wrong: '#include <iostream>\nusing namespace std;\nint main() {\n    cout << bp(5);\n    return 0;\n}\nint bp(int x) { return x * x; }',
            right: '#include <iostream>\nusing namespace std;\nint bp(int x);\nint main() {\n    cout << bp(5);\n    return 0;\n}\nint bp(int x) { return x * x; }'
          },
          {
            name: 'Hàm có giá trị trả về nhưng thiếu lệnh return',
            symptom: 'Kết quả trả về không xác định hoặc trình biên dịch cảnh báo “control reaches end of non-void function”.',
            cause: 'Hàm khai báo kiểu int/double nhưng không có câu lệnh return phù hợp.',
            fix: 'Thêm return bieu_thuc; với kiểu phù hợp trước khi kết thúc hàm; chỉ hàm void mới không cần return có giá trị.',
            wrong: 'int bp(int x) {\n    int y = x * x;\n// thieu return y;\n}',
            right: 'int bp(int x) {\n    int y = x * x;\n    return y;\n}'
          },
          {
            name: 'Truyền tham số sai kiểu / sai số lượng và dùng hàm void trong biểu thức',
            symptom: 'Lỗi biên dịch khi gọi hàm thiếu tham số hoặc gán kết quả của hàm void cho biến.',
            cause: 'Tham số thực sự không khớp tham số hình thức; hàm void không trả về giá trị.',
            fix: 'Truyền đủ và đúng kiểu tham số; với hàm void chỉ gọi như một câu lệnh độc lập (inHello();), không dùng trong biểu thức.',
            wrong: 'void inThongBao() { cout << "Hi"; }\nint main() {\n    int x = inThongBao();   // sai\n    return 0;\n}',
            right: 'void inThongBao() { cout << "Hi"; }\nint main() {\n    inThongBao();           // goi doc lap\n    return 0;\n}'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Hàm tìm số lớn nhất',
            prompt: 'Viết hàm int max2(int a, int b) trả về số lớn hơn trong hai số. Nhập x, y từ bàn phím và in max2(x, y).',
            input: 'Hai số nguyên x, y.',
            output: 'Số lớn hơn.',
            hint: 'Trong hàm dùng if: nếu a > b trả về a, ngược lại trả về b (hoặc return (a > b) ? a : b;).',
            solution: '#include <iostream>\nusing namespace std;\nint max2(int a, int b) {\n    if (a > b) return a;\n    return b;\n}\nint main() {\n    int x, y;\n    cin >> x >> y;\n    cout << max2(x, y);\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Hàm tính tổng từ 1 đến n',
            prompt: 'Viết hàm int tong(int n) tính tổng 1 + 2 + … + n và chương trình nhập n, in tổng. Chạy thử với n = 10 (kết quả 55).',
            input: 'Số nguyên dương n.',
            output: 'Tổng từ 1 đến n.',
            hint: 'Khởi tạo s = 0; dùng vòng lặp cho i từ 1 đến n: s += i; return s;. Có thể thêm nguyên mẫu hàm để luyện cách khai báo.',
            solution: '#include <iostream>\nusing namespace std;\nint tong(int n);\nint main() {\n    int n;\n    cout << "Nhap n = "; cin >> n;\n    cout << "Tong = " << tong(n);\n    return 0;\n}\nint tong(int n) {\n    int s = 0;\n    for (int i = 1; i <= n; i++) s += i;\n    return s;\n}'
          },
          {
            level: 'advanced',
            title: 'Hàm tính trung bình của f(x) = x⁵ + x²',
            prompt: 'Viết hàm double f(double x) = x⁵ + x² và chương trình nhập ba số thực a, b, c, in trung bình cộng f(a), f(b), f(c) (in đầy đủ số thập phân).',
            input: 'Ba số thực a, b, c.',
            output: 'Giá trị trung bình.',
            hint: 'Cần #include <cmath> cho pow; dùng nguyên mẫu hàm double f(double x);',
            solution: '#include <iostream>\n#include <cmath>\nusing namespace std;\ndouble f(double x);\nint main() {\n    double a, b, c;\n    cin >> a >> b >> c;\n    double tbc = (f(a) + f(b) + f(c)) / 3;\n    cout << "Trung binh = " << tbc;\n    return 0;\n}\ndouble f(double x) {\n    return pow(x, 5) + pow(x, 2);\n}'
          }
        ]
      }
    ]
  }
]);

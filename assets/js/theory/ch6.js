/* ============================================================
   Chương 6 — Vector
   Nội dung biên soạn từ tài liệu học phần Nhập môn lập trình (K67), Chương 6
   ============================================================ */
window.THEORY_CHAPTERS = (window.THEORY_CHAPTERS || []).concat([
  {
    id: 'c6',
    num: 6,
    title: 'Vector',
    short: 'Vector',
    desc: 'Kiểu vector – mảng động trong C++: khái niệm, khai báo, các toán tử và phương thức, ứng dụng thêm/xóa phần tử, vector của vector và bài tập tổng hợp.',
    objectives: [
      'Hiểu khái niệm vector – mảng có thể thay đổi số phần tử và khác biệt so với mảng một chiều tĩnh.',
      'Khai báo vector đúng cú pháp, biết cách truy cập, nhập xuất và sử dụng các toán tử, phương thức cơ bản.',
      'Sử dụng push_back, pop_back, insert, erase để đọc dãy chưa biết số lượng và thêm/xóa phần tử.',
      'Khai báo và xử lý ma trận bằng vector của vector (vector hai chiều).',
      'Vận dụng tổng hợp vector vào các bài toán dãy số: nguyên tố, chính phương, tìm kiếm, thêm/xóa và sắp xếp.'
    ],
    readings: [
      /* ===================== BÀI 1 ===================== */
      {
        id: 'c6-r1',
        num: 1,
        title: 'Từ mảng đến vector: khái niệm và cách khai báo',
        desc: 'Nhược điểm của mảng tĩnh, khái niệm vector (mảng động), thư viện <vector>, các dạng khai báo vector và cách nhập/xuất dãy số bằng vector.',
        minutes: 30,
        keywords: ['vector', 'mảng động', 'khai báo vector', 'thư viện vector', 'nhập xuất vector'],
        objectives: [
          'Nêu được khái niệm vector và lý do sử dụng vector thay cho mảng một chiều tĩnh.',
          'Khai báo được vector theo các dạng: rỗng, có kích thước, có khởi gán giá trị, bản sao.',
          'Viết được chương trình nhập/xuất dãy số bằng vector với vòng lặp for và V.size().',
          'Phân biệt được cách khai báo, sử dụng mảng một chiều và vector.'
        ],
        theory: [
          { t: 'h3', x: 'Vì sao cần vector?' },
          { t: 'p', x: 'Trong chương 5, <b>mảng một chiều</b> được khai báo với kích thước cố định ngay khi viết chương trình, ví dụ <code>int a[100];</code>. Mọi thao tác như chèn thêm phần tử, xóa phần tử hay thay đổi số phần tử đều phải tự viết vòng lặp dịch chuyển từng ô nhớ. Khi số phần tử thực tế chưa biết trước hoặc thay đổi liên tục, mảng tĩnh bộc lộ nhiều bất tiện.' },
          { t: 'p', x: '<b class="rd-key">Vector</b> là mảng có thể thay đổi được số phần tử (<b>mảng động</b>). Vector khắc phục nhược điểm của mảng thường và có những đặc điểm sau:' },
          { t: 'ul', items: [
            'Các phần tử được lưu trữ ở các vị trí <b>kế tiếp nhau</b> trong bộ nhớ.',
            'Cung cấp sẵn <b>các phương thức</b> để thao tác với các phần tử (thêm, xóa, kích thước, …).',
            'Khi sử dụng vector cần khai báo thêm thư viện: <code>#include &lt;vector&gt;</code>.'
          ] },
          { t: 'code', lang: 'cpp', code: '#include <iostream>\n#include <vector>      // can khai bao thu vien vector\nusing namespace std;' },
          { t: 'h3', x: 'Khai báo vector' },
          { t: 'p', x: 'Cú pháp khai báo vector có dạng:' },
          { t: 'code', lang: 'cpp', code: 'vector <kieudulieu> tenvector;\nvector <kieudulieu> tenvector(số-phần-tử);\nvector <kieudulieu> tenvector(số-phần-tử, giá-trị);' },
          { t: 'p', x: 'Trong đó <code>kieudulieu</code> là kiểu của các phần tử (int, double, float, char, string, …). Một số ví dụ khai báo:' },
          { t: 'code', lang: 'cpp', code: 'vector <string> A;         // Khai bao vector A chua co phan tu nao\nvector <int> A(10);        // Khai bao vector co 10 phan tu\nvector <double> B(10, 2.5); // Khai bao co khoi gan gia tri\nvector <double> C(B);      // vector C la ban sao cua vector B' },
          {
            t: 'table',
            head: ['Cách khai báo', 'Ý nghĩa'],
            rows: [
              ['vector <string> A;', 'Vector A chưa có phần tử nào (rỗng)'],
              ['vector <int> A(10);', 'Vector A có 10 phần tử (mặc định mang giá trị 0)'],
              ['vector <double> B(10, 2.5);', 'Vector B có 10 phần tử, mỗi phần tử được khởi gán giá trị 2.5'],
              ['vector <double> C(B);', 'Vector C là bản sao của vector B']
            ]
          },
          { t: 'h3', x: 'Truy cập, nhập xuất vector' },
          { t: 'p', x: 'Phần tử của vector được truy cập qua chỉ số giống mảng: <code>V[0]</code> là phần tử đầu tiên, <code>V[1]</code> là phần tử thứ hai, … Chỉ số hợp lệ nằm trong khoảng <code>0 … V.size() − 1</code>, trong đó <code>V.size()</code> cho biết số phần tử hiện có của vector. Khi cần nhập dãy gồm <code>n</code> phần tử, khai báo vector với kích thước <code>n</code> ngay sau khi nhập <code>n</code>:' },
          { t: 'code', lang: 'cpp', code: 'int n;\ncin >> n;\nvector<float> V(n);\nfor (int i = 0; i < V.size(); i++) {\n    cout << "V[" << i << "]=";\n    cin >> V[i];\n}\nfor (int i = 0; i < V.size(); i++)\n    cout << V[i] << " ";' },
          { t: 'h3', x: 'So sánh mảng một chiều và vector' },
          {
            t: 'table',
            head: ['Tiêu chí', 'Mảng một chiều', 'Vector'],
            rows: [
              ['Cách khai báo', 'Khai báo kích thước cố định (tối đa) ngay trong chương trình, ví dụ int a[100];', 'Khai báo kích thước theo số phần tử cần dùng, ví dụ vector<float> V(n);'],
              ['Số phần tử', 'Cố định sau khi khai báo', 'Có thể thay đổi được (mảng động)'],
              ['Thêm / xóa phần tử', 'Phải tự viết vòng lặp dịch chuyển các phần tử', 'Dùng sẵn các phương thức như push_back, insert, erase'],
              ['Số phần tử hiện có', 'Do người lập trình tự quản lý bằng biến riêng', 'Lấy bằng V.size()'],
              ['Thư viện', 'Không cần thêm thư viện', 'Cần #include <vector>'],
              ['Truy cập phần tử', 'a[i]', 'V[i] (hoặc V.at(i))']
            ]
          },
          {
            t: 'callout',
            title: 'Ghi nhớ nhanh',
            x: 'Vector vẫn truy cập phần tử bằng chỉ số <code>V[i]</code> như mảng và chỉ số bắt đầu từ 0, nhưng <b>kích thước linh hoạt</b> và có sẵn các phương thức thao tác. Mọi vòng lặp duyệt vector nên dùng <code>V.size()</code> làm giới hạn thay vì một con số cố định.'
          }
        ],
        examples: [
          {
            title: 'Khai báo và khởi gán vector ba phần tử',
            problem: 'Khai báo vector V kiểu số nguyên gồm 3 phần tử, gán giá trị 5, 10, 15 cho các phần tử rồi in các phần tử ra màn hình.',
            approach: [
              'Khai báo thư viện <vector> để dùng được kiểu vector.',
              'Khai báo vector<int> V(3); – vector có đúng 3 phần tử.',
              'Gán giá trị theo chỉ số V[0], V[1], V[2].',
              'Duyệt vòng lặp for từ 0 đến V.size() − 1 để in các phần tử.'
            ],
            code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    vector<int> V(3); // khai bao vector V kieu so nguyen\n    V[0] = 5;         // Gan gia tri cho phan tu dau tien\n    V[1] = 10;\n    V[2] = 15;\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " "; // In cac phan tu ra man hinh\n    return 0;\n}',
            output: '5 10 15 ',
            explain: [
              'vector<int> V(3); tạo vector gồm 3 phần tử kiểu int, chỉ số hợp lệ là 0, 1, 2.',
              'V[0] = 5; V[1] = 10; V[2] = 15; lần lượt gán giá trị cho ba phần tử.',
              'V.size() trả về 3 nên vòng for chạy với i = 0, 1, 2 và in ra: 5 10 15.'
            ]
          },
          {
            title: 'Mảng một chiều – nạp và in dãy số',
            problem: 'Viết chương trình nhập n số nguyên vào mảng tĩnh a[100] và in dãy số vừa nhập.',
            approach: [
              'Khai báo mảng tối đa int a[100]; cùng biến n là số phần tử thực sự được dùng.',
              'Nhập n, sau đó dùng vòng for nhập từng a[i] theo chỉ số i từ 0 đến n − 1.',
              'Dùng vòng for thứ hai in các a[i] cách nhau bởi dấu cách.'
            ],
            code: '#include <iostream>\nusing namespace std;\nint main()\n{\n    int n, a[100];\n    cout << "nhap so phan tu cua day n="; cin >> n;\n    for (int i = 0; i < n; i++)\n    {\n        cout << "a[" << i << "]=";\n        cin >> a[i];\n    }\n    cout << "Day so vua nhap" << endl;\n    for (int i = 0; i < n; i++)\n        cout << a[i] << " ";\n    return 0;\n}',
            output: 'nhap so phan tu cua day n=4\na[0]=3\na[1]=8\na[2]=1\na[3]=6\nDay so vua nhap\n3 8 1 6 ',
            explain: [
              'Mảng a[100] được khai báo cố định tối đa 100 phần tử, dù chỉ dùng 4 phần tử.',
              'Biến n cho biết thực tế dùng bao nhiêu phần tử; các vòng for chỉ chạy đến n − 1.',
              'Mọi thao tác nhập, in đều phải tự viết vòng lặp và tự quản lý biến n.'
            ]
          },
          {
            title: 'Dùng vector để nhập và in dãy số thực',
            problem: 'Nhập n rồi nhập n số thực vào vector, sau đó in dãy vừa nhập ra màn hình.',
            approach: [
              'Khai báo thư viện <vector>.',
              'Nhập n trước, sau đó khai báo vector<float> V(n); với đúng n phần tử.',
              'Dùng for với i < V.size() để nhập và in các phần tử.'
            ],
            code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    int n;\n    cout << "Nhap n=";\n    cin >> n;\n    vector<float> V(n);\n    for (int i = 0; i < V.size(); i++)\n    {\n        cout << "V[" << i << "]=";\n        cin >> V[i];\n    }\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " ";\n    return 0;\n}',
            output: 'Nhap n=4\nV[0]=1.5\nV[1]=2\nV[2]=3.25\nV[3]=4\n1.5 2 3.25 4 ',
            explain: [
              'Sau khi nhập n = 4, vector<float> V(n); tạo vector có đúng 4 phần tử kiểu float.',
              'Vòng for nhập dùng V.size() (= 4) làm giới hạn, ghi lần lượt vào V[0] … V[3].',
              'Vòng for thứ hai in các phần tử cách nhau bởi dấu cách. So với mảng tĩnh, không cần chọn kích thước tối đa trước và không cần biến n riêng cho các vòng lặp.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Quên khai báo thư viện vector',
            symptom: 'Trình biên dịch báo lỗi ngay tại dòng khai báo vector (không nhận ra tên vector).',
            cause: 'Sử dụng kiểu vector nhưng chưa có chỉ thị #include <vector>. Vector là kiểu dữ liệu do thư viện chuẩn cung cấp nên bắt buộc phải khai báo thư viện.',
            fix: 'Đặt #include <vector> ở đầu chương trình, cạnh #include <iostream>.',
            wrong: '#include <iostream>\nusing namespace std;\nint main()\n{\n    vector<int> V(3);\n    V[0] = 5;\n    return 0;\n}',
            right: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    vector<int> V(3);\n    V[0] = 5;\n    return 0;\n}'
          },
          {
            name: 'Dùng chỉ số trên vector chưa có phần tử',
            symptom: 'Chương trình lỗi khi chạy ở lệnh gán V[0] = 5;.',
            cause: 'vector<int> V; là vector rỗng – chưa có phần tử nào, nên không có V[0] để ghi giá trị.',
            fix: 'Khai báo vector có kích thước (vector<int> V(3);) hoặc thêm phần tử bằng V.push_back(5); trước khi truy cập.',
            wrong: 'vector<int> V;\nV[0] = 5;',
            right: 'vector<int> V(3);\nV[0] = 5;'
          },
          {
            name: 'Khai báo kích thước vector từ biến chưa nhập',
            symptom: 'Vector có kích thước không như mong đợi, quá trình nhập/in cho kết quả sai.',
            cause: 'Dùng biến n chưa được nhập giá trị để khai báo kích thước vector.',
            fix: 'Nhập n trước rồi mới khai báo vector<float> V(n);.',
            wrong: 'int n;\nvector<float> V(n);\ncout << "Nhap n=";\ncin >> n;',
            right: 'int n;\ncout << "Nhap n=";\ncin >> n;\nvector<float> V(n);'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Khai báo vector 4 phần tử',
            prompt: 'Khai báo vector V kiểu số nguyên gồm 4 phần tử. Gán lần lượt các giá trị 2, 4, 6, 8 cho V[0], V[1], V[2], V[3] rồi in các phần tử trên một dòng, cách nhau bởi dấu cách.',
            input: 'Không có.',
            output: '2 4 6 8 ',
            hint: 'Khai báo vector<int> V(4); gán theo chỉ số, sau đó dùng for (int i = 0; i < V.size(); i++) để in.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    vector<int> V(4);\n    V[0] = 2;\n    V[1] = 4;\n    V[2] = 6;\n    V[3] = 8;\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " ";\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Nhập n số nguyên vào vector',
            prompt: 'Nhập n (0 < n ≤ 100), khai báo vector<int> V(n); nhập n số nguyên từ bàn phím và in dãy vừa nhập trên một dòng, cách nhau bởi dấu cách.',
            input: '5\n4 9 2 7 1',
            output: '4 9 2 7 1 ',
            hint: 'Dùng hai vòng for, cả hai đều duyệt i từ 0 đến V.size() − 1.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    int n;\n    cout << "Nhap n=";\n    cin >> n;\n    vector<int> V(n);\n    for (int i = 0; i < V.size(); i++)\n        cin >> V[i];\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " ";\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Dãy số thực và tổng các phần tử',
            prompt: 'Nhập n (0 < n ≤ 100), nhập n số thực vào vector<double> V(n). In dãy vừa nhập và tổng các phần tử của dãy.',
            input: '3\n1.5 2.5 3',
            output: '1.5 2.5 3 \nTong = 7',
            hint: 'Khai báo thêm biến double tong = 0; cộng dồn tong += V[i] trong vòng for in dãy.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    int n;\n    cin >> n;\n    vector<double> V(n);\n    for (int i = 0; i < V.size(); i++)\n        cin >> V[i];\n    double tong = 0;\n    for (int i = 0; i < V.size(); i++)\n    {\n        cout << V[i] << " ";\n        tong += V[i];\n    }\n    cout << "\\nTong = " << tong;\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 2 ===================== */
      {
        id: 'c6-r2',
        num: 2,
        title: 'Toán tử và phương thức của vector',
        desc: 'Các toán tử và phương thức thao tác trên vector: truy cập phần tử, kích thước, thay đổi kích thước, thêm và xóa phần tử; cách xác định vị trí trong insert và erase.',
        minutes: 40,
        keywords: ['phương thức vector', 'front', 'back', 'resize', 'push_back', 'insert', 'erase'],
        objectives: [
          'Nêu được công dụng của các toán tử và phương thức cơ bản của vector.',
          'Đọc hiểu và mô phỏng được trạng thái vector sau từng lệnh front, back, at, resize.',
          'Dùng được push_back, pop_back và insert để thêm phần tử vào cuối, vào giữa dãy.',
          'Hiểu cách xác định vị trí phần tử bằng v.begin(), v.end() và v.begin() + k.'
        ],
        theory: [
          { t: 'h3', x: 'Toán tử và phương thức truy cập' },
          { t: 'p', x: 'Vector cung cấp sẵn các toán tử và phương thức để thao tác với các phần tử. Bảng dưới tổng hợp các toán tử/phương thức cơ bản:' },
          {
            t: 'table',
            head: ['Toán tử / Phương thức', 'Mô tả'],
            rows: [
              ['=', 'Gán vector'],
              ['[chỉ-số]', 'Truy nhập tới phần tử của vector theo chỉ số'],
              ['.size()', 'Lấy số phần tử của vector'],
              ['.resize(n)', 'Thay đổi số phần tử của vector (có n phần tử)'],
              ['.at(chỉ-số)', 'Truy nhập tới phần tử của vector theo chỉ số'],
              ['.front()', 'Truy nhập vào phần tử đầu tiên của vector'],
              ['.back()', 'Truy nhập vào phần tử cuối cùng của vector']
            ]
          },
          { t: 'p', x: 'Ví dụ với vector đang có 6 phần tử <code>2 5 3 8 6 4</code> (chỉ số 0 … 5): <code>V.front()</code> là 2, <code>V.back()</code> là 4, <code>V.at(3)</code> và <code>V[3]</code> đều là 8 (phần tử thứ 4). Nếu gọi <code>V.resize(9)</code>, vector được mở rộng thành 9 phần tử, các vị trí mới được thêm vào sau phần tử cuối.' },
          { t: 'ul', items: [
            '<code>[chỉ-số]</code> và <code>.at(chỉ-số)</code> dùng để truy nhập phần tử theo chỉ số, chỉ số bắt đầu từ 0.',
            '<code>.front()</code> truy nhập phần tử đầu tiên, <code>.back()</code> truy nhập phần tử cuối cùng.',
            '<code>.size()</code> trả về số phần tử hiện có; <code>.resize(n)</code> thay đổi số phần tử của vector thành n.',
            'Toán tử <code>=</code> dùng để gán một vector cho vector khác (ví dụ tạo bản sao khi khai báo).'
          ] },
          { t: 'h3', x: 'Các phương thức thêm và xóa phần tử' },
          {
            t: 'table',
            head: ['Phương thức', 'Mô tả'],
            rows: [
              ['.push_back(pt)', 'Thêm phần tử pt vào cuối dãy. Số phần tử của dãy tăng lên 1.'],
              ['.pop_back()', 'Xóa phần tử khỏi dãy. Số phần tử của dãy giảm 1.'],
              ['.insert(pos, giatri)', 'Chèn 1 phần tử vào vị trí pos của dãy'],
              ['.insert(pos, n, giatri)', 'Chèn n phần tử vào vị trí pos của dãy'],
              ['.erase(pos)', 'Xóa phần tử ở vị trí pos của dãy'],
              ['.erase(vt1, vt2)', 'Xóa phần tử từ vị trí vt1 đến vị trí vt2 trong dãy'],
              ['.clear()', 'Xóa hết các phần tử của vector'],
              ['.swap(vector2)', 'Hoán đổi 2 vector']
            ]
          },
          { t: 'h3', x: 'Vị trí phần tử trong insert và erase' },
          { t: 'p', x: 'Với các phương thức thêm/xóa, vị trí được xác định nhờ các mốc <code>v.begin()</code> (vị trí phần tử đầu tiên), <code>v.end()</code> (vị trí ngay sau phần tử cuối cùng) và <code>v.begin() + k</code> (vị trí cách đầu dãy k phần tử, tương ứng chỉ số k). Xem cách dùng qua đoạn chương trình thêm phần tử vào dãy đã học trong tài liệu:' },
          { t: 'code', lang: 'cpp', code: 'vector<int> v;\nfor (int i = 1; i < 10; i++)\n    v.push_back(i);               // v = 1 2 3 4 5 6 7 8 9\nv.insert(v.begin() + 2, 10);      // Them 10 vao vi tri begin()+2\nv.insert(v.begin() + 5, 3, 20);   // Them 3 so 20 vao vi tri begin()+5\nv.insert(v.end(), 50);            // Them 50 vao cuoi day' },
          {
            t: 'callout',
            title: 'Vector tự cập nhật kích thước',
            x: 'Mỗi lệnh <code>push_back</code>, <code>insert</code> làm <code>.size()</code> tăng lên; mỗi lệnh <code>pop_back</code>, <code>erase</code> làm <code>.size()</code> giảm đi. Vì vậy hãy luôn dùng <code>v.size()</code> trong các vòng lặp thay vì ghi nhớ con số kích thước cũ.'
          }
        ],
        examples: [
          {
            title: 'Màn hình hiển thị gì? (front, back, at, resize)',
            problem: 'Cho đoạn chương trình sau. Hãy cho biết màn hình hiển thị gì và giải thích từng bước.',
            approach: [
              'Mô phỏng vector V sau từng lệnh, ghi lại giá trị các phần tử.',
              'V.front() là V[0], V.back() là phần tử cuối cùng, V.at(2) là V[2].',
              'Chú ý sau V.resize(4) thì V.size() bằng 4 nên vòng for in 4 phần tử.'
            ],
            code: 'vector<float> V(3);\nV[0] = 15;\nV[1] = 24;\nV[2] = 10;\nV.front() += V.back() * 2;\nV.at(2) = 50;\nV[1] = -V[2];\nV.resize(4);\nfor (int i = 0; i < V.size(); i++)\n    cout << V[i] << " ";',
            output: '35 -50 50 0 ',
            explain: [
              'Ban đầu V = [15, 24, 10].',
              'V.front() += V.back() * 2 nghĩa là V[0] = V[0] + V[2] * 2 = 15 + 10 * 2 = 35 → V = [35, 24, 10].',
              'V.at(2) = 50 gán lại phần tử chỉ số 2 → V = [35, 24, 50].',
              'V[1] = -V[2] = -50 → V = [35, -50, 50].',
              'V.resize(4) tăng số phần tử lên 4, phần tử mới thêm vào nhận giá trị 0 → V = [35, -50, 50, 0].',
              'Vòng for in 4 phần tử: 35 -50 50 0.'
            ]
          },
          {
            title: 'Thêm cuối và xóa cuối bằng push_back, pop_back',
            problem: 'Cho vector V gồm 6 phần tử 2 5 3 8 6 4. Thực hiện thêm 10 vào cuối dãy bằng push_back(10), sau đó xóa phần tử cuối bằng pop_back(). In dãy sau mỗi thao tác.',
            approach: [
              'Khởi tạo vector V có 6 phần tử và gán các giá trị 2, 5, 3, 8, 6, 4.',
              'In dãy ban đầu để đối chiếu.',
              'Gọi V.push_back(10): 10 được thêm vào sau phần tử cuối, size tăng từ 6 lên 7.',
              'Gọi V.pop_back(): phần tử cuối cùng (10) bị xóa, size giảm từ 7 về 6.'
            ],
            code: 'vector<int> V(6);\nV[0] = 2; V[1] = 5; V[2] = 3;\nV[3] = 8; V[4] = 6; V[5] = 4;\ncout << "Truoc: ";\nfor (int i = 0; i < V.size(); i++) cout << V[i] << " ";\nV.push_back(10);\ncout << "\\nSau push_back(10): ";\nfor (int i = 0; i < V.size(); i++) cout << V[i] << " ";\nV.pop_back();\ncout << "\\nSau pop_back(): ";\nfor (int i = 0; i < V.size(); i++) cout << V[i] << " ";',
            output: 'Truoc: 2 5 3 8 6 4 \nSau push_back(10): 2 5 3 8 6 4 10 \nSau pop_back(): 2 5 3 8 6 4 ',
            explain: [
              'Ban đầu V.front() = 2, V.back() = 4, V.size() = 6.',
              'push_back(10) thêm 10 vào cuối dãy: V = 2 5 3 8 6 4 10, V.back() bây giờ là 10, size = 7.',
              'pop_back() xóa phần tử cuối cùng khỏi dãy: V trở lại 2 5 3 8 6 4, size = 6.'
            ]
          },
          {
            title: 'Thêm phần tử vào dãy bằng insert',
            problem: 'Viết hàm in dãy. Tạo dãy 1 2 … 9 bằng push_back, sau đó chèn 10 tại vị trí begin() + 2, chèn 3 số 20 tại vị trí begin() + 5 và thêm 50 vào cuối dãy; in dãy ban đầu và dãy sau khi thêm.',
            approach: [
              'Viết hàm void Inday(vector<int> v) duyệt for i < v.size() để in các phần tử.',
              'Tạo vector rỗng v rồi push_back(i) với i từ 1 đến 9.',
              'insert(v.begin() + 2, 10) chèn 1 phần tử 10 tại vị trí begin() + 2.',
              'insert(v.begin() + 5, 3, 20) chèn 3 bản sao của 20 tại vị trí begin() + 5.',
              'insert(v.end(), 50) thêm 50 vào sau phần tử cuối.'
            ],
            code: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid Inday(vector<int> v)\n{\n    for (int i = 0; i < v.size(); i++)\n        cout << v[i] << " ";\n}\n\nint main()\n{\n    vector<int> v;\n    for (int i = 1; i < 10; i++)\n        v.push_back(i);\n    cout << "Day ban dau: " << endl;\n    Inday(v);\n    v.insert(v.begin() + 2, 10);     // Them vao vi tri thu 2\n    v.insert(v.begin() + 5, 3, 20);  // Them vao 3 so vao vi tri thu 5\n    v.insert(v.end(), 50);           // Them vao cuoi day\n    cout << "\\nDay sau khi them" << endl;\n    Inday(v);\n    return 0;\n}',
            output: 'Day ban dau: \n1 2 3 4 5 6 7 8 9 \nDay sau khi them\n1 2 10 3 4 20 20 20 5 6 7 8 9 50 ',
            explain: [
              'Dãy ban đầu: 1 2 3 4 5 6 7 8 9 (size = 9).',
              'insert(v.begin() + 2, 10): chèn 10 vào vị trí chỉ số 2 → 1 2 10 3 4 5 6 7 8 9 (size = 10).',
              'insert(v.begin() + 5, 3, 20): chèn 3 số 20 vào vị trí chỉ số 5 của dãy hiện tại → 1 2 10 3 4 20 20 20 5 6 7 8 9 (size = 13).',
              'insert(v.end(), 50): thêm 50 vào cuối dãy → 1 2 10 3 4 20 20 20 5 6 7 8 9 50 (size = 14).',
              'Hàm Inday nhận vector theo giá trị, duyệt theo v.size() nên luôn in đủ số phần tử hiện có.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Truyền số nguyên thay vì vị trí cho erase/insert',
            symptom: 'Trình biên dịch báo lỗi ở lệnh xóa/chèn (không có hàm erase/insert nhận số nguyên).',
            cause: 'erase và insert nhận vị trí dạng mốc như v.begin() + k, v.end(); không nhận chỉ số nguyên trực tiếp.',
            fix: 'Dùng v.erase(v.begin() + 2); thay cho v.erase(2);.',
            wrong: 'v.erase(2);',
            right: 'v.erase(v.begin() + 2);'
          },
          {
            name: 'Gọi front, back, pop_back trên vector rỗng',
            symptom: 'Chương trình lỗi khi chạy tại lệnh truy cập phần tử đầu/cuối hoặc xóa cuối.',
            cause: 'Vector chưa có phần tử nào (hoặc đã bị pop_back hết) nên không tồn tại phần tử đầu tiên hay phần tử cuối cùng.',
            fix: 'Kiểm tra v.size() > 0 trước khi gọi front(), back(), pop_back(); với vector rỗng phải thêm phần tử trước.',
            wrong: 'vector<int> v;\ncout << v.back();',
            right: 'vector<int> v;\nv.push_back(5);\ncout << v.back();'
          },
          {
            name: 'Nhầm insert(pos, n, giatri) với chèn hai giá trị',
            symptom: 'Vector xuất hiện nhiều phần tử giống nhau hơn dự kiến (ví dụ chèn 3 bản sao của 20 thay vì hai số 3 và 20).',
            cause: 'Dạng insert(pos, n, giatri) chèn n bản sao của giatri, không phải chèn hai giá trị liên tiếp.',
            fix: 'Nếu muốn chèn một giá trị, gọi insert(pos, giatri) với 2 đối số, mỗi lần một giá trị.',
            wrong: 'v.insert(v.begin() + 5, 3, 20); // tuong chen hai so 3 va 20',
            right: 'v.insert(v.begin() + 5, 3);\nv.insert(v.begin() + 5, 20);'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Thông tin cơ bản của vector',
            prompt: 'Khai báo vector<int> V(5); gán lần lượt các giá trị 4, 8, 12, 16, 20 cho các phần tử. Không dùng vòng lặp, in ra: kích thước vector, phần tử đầu tiên, phần tử cuối cùng và phần tử tại chỉ số 2.',
            input: 'Không có.',
            output: 'size = 5\nfront = 4\nback = 20\nat(2) = 12',
            hint: 'Dùng V.size(), V.front(), V.back(), V.at(2).',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    vector<int> V(5);\n    V[0] = 4; V[1] = 8; V[2] = 12; V[3] = 16; V[4] = 20;\n    cout << "size = " << V.size() << endl;\n    cout << "front = " << V.front() << endl;\n    cout << "back = " << V.back() << endl;\n    cout << "at(2) = " << V.at(2) << endl;\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Nhập dãy bằng push_back rồi pop_back',
            prompt: 'Nhập n số nguyên, dùng push_back thêm lần lượt vào vector rỗng V. In dãy vừa nhập. Sau đó dùng pop_back xóa phần tử cuối và in lại dãy.',
            input: '4\n5 1 9 7',
            output: '5 1 9 7 \n5 1 9 ',
            hint: 'Khai báo vector<int> V; (rỗng). Trong vòng for nhập mỗi số vào biến x rồi gọi V.push_back(x);.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    int n, x;\n    cin >> n;\n    vector<int> V;\n    for (int i = 0; i < n; i++)\n    {\n        cin >> x;\n        V.push_back(x);\n    }\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " ";\n    V.pop_back();\n    cout << endl;\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " ";\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Thêm và xóa theo vị trí',
            prompt: 'Nhập dãy n số nguyên vào vector bằng push_back. Thực hiện lần lượt: (1) chèn 0 vào đầu dãy; (2) chèn 2 số 99 vào cuối dãy; (3) xóa phần tử ở chỉ số 3. Sau mỗi thao tác in dãy trên một dòng.',
            input: '5\n1 2 3 4 5',
            output: 'Chen 0 dau: 0 1 2 3 4 5 \nChen 2 so 99 cuoi: 0 1 2 3 4 5 99 99 \nXoa vi tri 3: 0 1 2 4 5 99 99 ',
            hint: 'Chèn đầu dùng V.insert(V.begin(), 0);; chèn 2 số 99 vào cuối dùng V.insert(V.end(), 2, 99);; xóa chỉ số 3 dùng V.erase(V.begin() + 3);.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nvoid InDay(vector<int> V)\n{\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " ";\n    cout << endl;\n}\nint main()\n{\n    int n, x;\n    cin >> n;\n    vector<int> V;\n    for (int i = 0; i < n; i++)\n    {\n        cin >> x;\n        V.push_back(x);\n    }\n    V.insert(V.begin(), 0);\n    cout << "Chen 0 dau: ";\n    InDay(V);\n    V.insert(V.end(), 2, 99);\n    cout << "Chen 2 so 99 cuoi: ";\n    InDay(V);\n    V.erase(V.begin() + 3);\n    cout << "Xoa vi tri 3: ";\n    InDay(V);\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 3 ===================== */
      {
        id: 'c6-r3',
        num: 3,
        title: 'Ứng dụng vector: đọc dãy đến số 0, thêm và xóa phần tử',
        desc: 'Đọc dãy chưa biết số lượng vào vector đến khi gặp số 0, loại bỏ số 0 bằng pop_back, tính tổng dãy; thêm phần tử vào đầu/giữa/cuối dãy và xóa phần tử, xóa đoạn bằng erase.',
        minutes: 35,
        keywords: ['đọc đến số 0', 'pop_back', 'insert', 'erase', 'thêm phần tử', 'xóa phần tử'],
        objectives: [
          'Đọc được dãy số chưa biết trước số lượng vào vector rỗng bằng push_back và do…while.',
          'Giải thích được vai trò của V.pop_back() sau khi đọc dãy đến số 0.',
          'Thực hiện thêm phần tử vào đầu, giữa, cuối dãy bằng push_back và insert.',
          'Thực hiện xóa một phần tử, xóa đoạn phần tử bằng erase và hiểu chỉ số bị dịch chuyển sau khi xóa.'
        ],
        theory: [
          { t: 'h3', x: 'Đọc dãy đến khi gặp số 0' },
          { t: 'p', x: 'Khi chưa biết trước số lượng phần tử, ta bắt đầu với một vector rỗng, mỗi lần đọc một giá trị thì thêm vào cuối dãy bằng <code>V.push_back(x)</code>, lặp lại cho đến khi gặp số 0. Vì số 0 cũng đã được thêm vào vector trước khi kiểm tra điều kiện dừng, cần gọi <code>V.pop_back()</code> để loại bỏ số 0 ở cuối dãy:' },
          { t: 'code', lang: 'cpp', code: 'vector<double> V;\ndouble x, tong = 0;\ndo\n{\n    cout << "Nhap vao 1 so:";\n    cin >> x;\n    V.push_back(x);\n} while (x != 0);\nV.pop_back();\ncout << "Day vua nhap la:" << endl;\nfor (int i = 0; i < V.size(); i++)\n{\n    cout << V[i] << " ";\n    tong += V[i];\n}\ncout << "\\nTong cac so =" << tong;' },
          {
            t: 'callout',
            title: 'Vì sao có V.pop_back()?',
            x: 'Trong vòng <code>do…while</code>, số 0 được <code>push_back</code> vào vector trước khi điều kiện <code>x != 0</code> được kiểm tra. Kết thúc vòng lặp, số 0 nằm ở cuối dãy; <code>V.pop_back()</code> xóa phần tử cuối này để dãy chỉ còn các số thực đã nhập.'
          },
          { t: 'h3', x: 'Thêm phần tử vào dãy' },
          { t: 'ul', items: [
            '<code>v.push_back(x);</code> – thêm x vào cuối dãy.',
            '<code>v.insert(v.begin(), x);</code> – chèn x vào đầu dãy.',
            '<code>v.insert(v.begin() + k, x);</code> – chèn x vào vị trí chỉ số k (các phần tử từ k trở đi dồn sang phải).',
            '<code>v.insert(v.begin() + k, n, x);</code> – chèn n bản sao của x vào vị trí chỉ số k.',
            '<code>v.insert(v.end(), x);</code> – thêm x vào cuối dãy.'
          ] },
          { t: 'code', lang: 'cpp', code: 'v.insert(v.begin() + 2, 10);      // chen 10 vao vi tri chi so 2\nv.insert(v.begin() + 5, 3, 20);   // chen 3 so 20 vao vi tri chi so 5\nv.insert(v.end(), 50);            // them 50 vao cuoi day' },
          { t: 'h3', x: 'Xóa phần tử trong dãy' },
          { t: 'ul', items: [
            '<code>v.erase(v.begin());</code> – xóa phần tử đầu tiên.',
            '<code>v.erase(v.begin() + k);</code> – xóa phần tử ở vị trí chỉ số k; các phần tử phía sau dồn sang trái một vị trí.',
            '<code>v.erase(v.end() - 3, v.end());</code> – xóa 3 phần tử cuối dãy.',
            '<code>v.erase(vt1, vt2);</code> – xóa các phần tử từ vị trí vt1 đến vị trí vt2.',
            '<code>v.pop_back();</code> – xóa phần tử cuối cùng.'
          ] },
          { t: 'code', lang: 'cpp', code: 'v.erase(v.begin());            // xoa phan tu dau tien\nv.erase(v.end() - 3, v.end()); // xoa 3 phan tu cuoi' },
          {
            t: 'callout',
            title: 'Mẹo nhớ nhanh',
            x: '<b>Thêm cuối</b> dùng <code>push_back(x)</code>; muốn chèn đúng vị trí thì dùng <code>insert(vị_trí, x)</code>. <b>Xóa cuối</b> dùng <code>pop_back()</code>; xóa theo vị trí hoặc theo đoạn thì dùng <code>erase</code>. Sau mỗi lệnh thêm/xóa, kích thước dãy thay đổi nên luôn duyệt lại theo <code>v.size()</code>.'
          }
        ],
        examples: [
          {
            title: 'Đọc dãy số thực đến khi gặp số 0 và tính tổng',
            problem: 'Nhập vào một dãy số thực cho đến khi gặp số 0. In dãy vừa nhập và tính tổng dãy.',
            approach: [
              'Bắt đầu với vector<double> V; đang rỗng; khai báo biến x để đọc và tong = 0.',
              'Dùng vòng do…while: đọc x, push_back(x), lặp lại khi x != 0.',
              'Sau vòng lặp, pop_back() để bỏ số 0 vừa được thêm ở cuối dãy.',
              'Duyệt for i < V.size() để in dãy đồng thời cộng tong += V[i].'
            ],
            code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    vector<double> V;\n    double x, tong = 0;\n    do\n    {\n        cout << "Nhap vao 1 so:";\n        cin >> x;\n        V.push_back(x);\n    } while (x != 0);\n    V.pop_back();\n    cout << "Day vua nhap la:" << endl;\n    for (int i = 0; i < V.size(); i++)\n    {\n        cout << V[i] << " ";\n        tong += V[i];\n    }\n    cout << "\\nTong cac so =" << tong;\n    return 0;\n}',
            output: 'Nhap vao 1 so:1.5\nNhap vao 1 so:2.5\nNhap vao 1 so:3\nNhap vao 1 so:0\nDay vua nhap la:\n1.5 2.5 3 \nTong cac so =7',
            explain: [
              'Các lần đọc 1.5; 2.5; 3; 0: sau mỗi lần push_back, vector lần lượt là [1.5], [1.5, 2.5], [1.5, 2.5, 3], [1.5, 2.5, 3, 0].',
              'Lần đọc 0 làm điều kiện x != 0 sai nên vòng do…while kết thúc; V.pop_back() xóa số 0 → V = [1.5, 2.5, 3].',
              'Vòng for in ra 1.5 2.5 3 và cộng dồn tong = 1.5 + 2.5 + 3 = 7.',
              'In kết quả: Tong cac so =7.'
            ]
          },
          {
            title: 'Xóa phần tử đầu và ba phần tử cuối dãy',
            problem: 'Tạo dãy 1 2 3 4 5 6 7 8 9 trong vector bằng push_back. Xóa phần tử đầu tiên, sau đó xóa 3 phần tử cuối. In dãy sau mỗi thao tác.',
            approach: [
              'Viết hàm Inday(vector<int> A, string tbao) in thông báo và các phần tử của dãy.',
              'Xóa phần tử đầu bằng v.erase(v.begin()).',
              'Xóa 3 phần tử cuối bằng v.erase(v.end() - 3, v.end()): v.end() - 3 trỏ tới phần tử thứ ba tính từ cuối.',
              'Gọi Inday sau mỗi lần xóa để quan sát kết quả.'
            ],
            code: '#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\n\nvoid Inday(vector<int> A, string tbao)\n{\n    cout << tbao << endl;\n    for (int i = 0; i < A.size(); i++)\n        cout << A[i] << " ";\n}\n\nint main()\n{\n    vector<int> v;\n    for (int i = 1; i < 10; i++)\n        v.push_back(i);\n    Inday(v, "Day ban dau:");\n    v.erase(v.begin());            // Xoa phan tu dau tien\n    Inday(v, "\\nDay da xoa phan tu dau tien:");\n    v.erase(v.end() - 3, v.end()); // Xoa 3 phan tu cuoi\n    Inday(v, "\\nXoa 3 phan tu cuoi:");\n    return 0;\n}',
            output: 'Day ban dau:\n1 2 3 4 5 6 7 8 9 \nDay da xoa phan tu dau tien:\n2 3 4 5 6 7 8 9 \nXoa 3 phan tu cuoi:\n2 3 4 5 6 ',
            explain: [
              'Dãy ban đầu: 1 2 3 4 5 6 7 8 9.',
              'v.erase(v.begin()) xóa phần tử đầu tiên (1); các phần tử sau dồn sang trái → 2 3 4 5 6 7 8 9.',
              'Trên dãy hiện tại, v.end() - 3 trỏ tới phần tử 7 (phần tử thứ ba tính từ cuối). Lệnh erase(v.end() - 3, v.end()) xóa đoạn 7 8 9 → còn 2 3 4 5 6.',
              'Kích thước dãy giảm lần lượt từ 9 xuống 8 rồi 5; hàm Inday luôn duyệt theo A.size() nên in đúng dãy hiện tại.'
            ]
          },
          {
            title: 'Chèn vào đầu và cuối dãy bằng insert',
            problem: 'Tạo dãy 1 2 3 4 5 bằng push_back. Chèn 100 vào đầu dãy, thêm 200 vào cuối dãy bằng insert và in dãy kết quả.',
            approach: [
              'Tạo vector rỗng rồi push_back(i) với i từ 1 đến 5.',
              'v.insert(v.begin(), 100) chèn 100 vào trước phần tử đầu tiên.',
              'v.insert(v.end(), 200) thêm 200 vào sau phần tử cuối cùng.',
              'In dãy sau hai thao tác.'
            ],
            code: 'vector<int> v;\nfor (int i = 1; i <= 5; i++)\n    v.push_back(i);\nv.insert(v.begin(), 100);\nv.insert(v.end(), 200);\nfor (int i = 0; i < v.size(); i++)\n    cout << v[i] << " ";',
            output: '100 1 2 3 4 5 200 ',
            explain: [
              'Sau vòng for, v = 1 2 3 4 5.',
              'insert(v.begin(), 100) chèn 100 vào đầu dãy: 100 1 2 3 4 5.',
              'insert(v.end(), 200) thêm 200 vào cuối dãy: 100 1 2 3 4 5 200.',
              'Kích thước dãy tăng lần lượt 5 → 6 → 7 phần tử.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Quên pop_back sau khi đọc đến số 0',
            symptom: 'Dãy in ra có thêm số 0 ở cuối; số lượng phần tử và trung bình cộng bị sai.',
            cause: 'Trong vòng do…while, số 0 vẫn được push_back vào vector trước khi điều kiện x != 0 được kiểm tra.',
            fix: 'Gọi V.pop_back(); ngay sau vòng do…while để loại bỏ số 0 ở cuối dãy.',
            wrong: 'do\n{\n    cin >> x;\n    V.push_back(x);\n} while (x != 0);\n// thieu V.pop_back();',
            right: 'do\n{\n    cin >> x;\n    V.push_back(x);\n} while (x != 0);\nV.pop_back();'
          },
          {
            name: 'Xóa ba phần tử cuối chỉ bằng một vị trí',
            symptom: 'Chỉ có 1 phần tử bị xóa thay vì 3 phần tử cuối dãy.',
            cause: 'erase(pos) chỉ xóa một phần tử ở vị trí pos; muốn xóa cả đoạn phải dùng dạng erase(vt1, vt2).',
            fix: 'Dùng v.erase(v.end() - 3, v.end()); để xóa 3 phần tử cuối.',
            wrong: 'v.erase(v.end() - 3);',
            right: 'v.erase(v.end() - 3, v.end());'
          },
          {
            name: 'Thêm phần tử bằng cách gán chỉ số ngoài kích thước',
            symptom: 'Gán v[v.size()] = 10; không làm dãy tăng thêm phần tử, có thể ghi ra ngoài vùng hợp lệ của vector.',
            cause: 'Vector không tự mở rộng khi gán theo chỉ số; v[v.size()] không phải là một phần tử của vector.',
            fix: 'Thêm vào cuối bằng v.push_back(10); hoặc v.insert(v.end(), 10);.',
            wrong: 'v[v.size()] = 10; // tuong them vao cuoi day',
            right: 'v.push_back(10);'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Đọc dãy số nguyên đến khi gặp 0',
            prompt: 'Nhập các số nguyên cho đến khi gặp số 0 vào vector<int> V bằng push_back. Loại bỏ số 0 bằng pop_back rồi in dãy các số đã nhập trên một dòng và in số lượng phần tử.',
            input: '4 9 2 0',
            output: '4 9 2 \nSo phan tu: 3',
            hint: 'Lặp do…while đọc x và V.push_back(x) khi x khác 0 – hoặc dùng cách đọc rồi bỏ số 0 như trong bài học.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    vector<int> V;\n    int x;\n    do\n    {\n        cin >> x;\n        V.push_back(x);\n    } while (x != 0);\n    V.pop_back();\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " ";\n    cout << "\\nSo phan tu: " << V.size();\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Chèn đầu, xóa giữa',
            prompt: 'Nhập n số nguyên vào vector bằng push_back, sau đó nhập số nguyên x. Chèn x vào đầu dãy, rồi xóa phần tử ở chỉ số 2. In dãy cuối cùng trên một dòng.',
            input: '5\n1 2 3 4 5\n9',
            output: '9 1 3 4 5 ',
            hint: 'Sau khi chèn x vào đầu dãy, vị trí chỉ số 2 là phần tử thứ ba của dãy mới; dùng v.erase(v.begin() + 2);.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    int n, x, a;\n    cin >> n;\n    vector<int> V;\n    for (int i = 0; i < n; i++)\n    {\n        cin >> a;\n        V.push_back(a);\n    }\n    cin >> x;\n    V.insert(V.begin(), x);\n    V.erase(V.begin() + 2);\n    for (int i = 0; i < V.size(); i++)\n        cout << V[i] << " ";\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Tổng và trung bình cộng dãy đến số 0',
            prompt: 'Nhập các số thực cho đến khi gặp số 0 vào vector (không lưu số 0). In dãy vừa nhập, tổng và trung bình cộng các phần tử.',
            input: '2 4 6 0',
            output: '2 4 6 \nTong = 12\nTrung binh cong = 4',
            hint: 'Sau do…while gọi V.pop_back(). Tổng chia cho V.size() để được trung bình cộng; kiểm tra V.size() > 0 trước khi chia.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    vector<double> V;\n    double x, tong = 0;\n    do\n    {\n        cin >> x;\n        V.push_back(x);\n    } while (x != 0);\n    V.pop_back();\n    for (int i = 0; i < V.size(); i++)\n    {\n        cout << V[i] << " ";\n        tong += V[i];\n    }\n    cout << "\\nTong = " << tong;\n    if (V.size() > 0)\n        cout << "\\nTrung binh cong = " << tong / V.size();\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 4 ===================== */
      {
        id: 'c6-r4',
        num: 4,
        title: 'Vector của vector và ma trận động',
        desc: 'Biểu diễn mảng hai chiều bằng vector của vector, khai báo ma trận với số hàng số cột nhập từ bàn phím, nhập xuất và xử lý ma trận.',
        minutes: 35,
        keywords: ['vector của vector', 'ma trận', 'mảng hai chiều', 'vector hai chiều', 'vector<vector<int> >'],
        objectives: [
          'So sánh được mảng hai chiều tĩnh và vector của vector.',
          'Khai báo được ma trận bằng vector<vector<int> > với kích thước cho trước hoặc nhập từ bàn phím.',
          'Nhập, xuất và duyệt được ma trận bằng hai vòng for lồng nhau.',
          'Vận dụng vector của vector để tính tổng và cộng hai ma trận.'
        ],
        theory: [
          { t: 'h3', x: 'Từ mảng hai chiều đến vector của vector' },
          { t: 'p', x: 'Trong chương 5, mảng hai chiều được khai báo tĩnh với kích thước cố định, ví dụ <code>int a[3][4];</code> là ma trận 3 hàng, 4 cột. Với vector, ma trận được biểu diễn bằng <b class="rd-key">vector của vector</b>: vector ngoài cùng chứa các phần tử, mà mỗi phần tử lại là một vector (một hàng của ma trận).' },
          { t: 'code', lang: 'cpp', code: '// Mang 2 chieu tinh: 3 hang, 4 cot\nint a[3][4];\n\n// Vector cua vector: 3 hang, 4 cot\nvector<vector<int> > a(3, vector<int>(4));' },
          { t: 'p', x: 'Tài liệu trình bày dạng <code>vector&lt;vector&lt;int&gt; &gt;</code> (có dấu cách giữa hai dấu <code>&gt;</code>) và truyền hai thông tin khi khai báo: số hàng (<code>3</code>) và mẫu cho mỗi hàng (<code>vector&lt;int&gt;(4)</code> – hàng gồm 4 phần tử).' },
          { t: 'ul', items: [
            'Vector ngoài cùng lưu danh sách các <b>hàng</b> của ma trận.',
            'Mỗi phần tử <code>a[i]</code> là một vector lưu các phần tử của hàng thứ i, nên phần tử ở hàng i, cột j được viết là <code>a[i][j]</code>.',
            'Khai báo <code>vector&lt;vector&lt;int&gt; &gt; a(hang, vector&lt;int&gt;(cot));</code> tạo ma trận gồm <code>hang</code> hàng, mỗi hàng có <code>cot</code> phần tử.',
            'Vì kích thước là động, số hàng và số cột có thể nhập từ bàn phím trước khi khai báo ma trận.'
          ] },
          { t: 'h3', x: 'Khai báo ma trận với kích thước nhập từ bàn phím' },
          { t: 'p', x: 'Vì là mảng động, số hàng và số cột có thể được nhập trước rồi mới khai báo ma trận với đúng kích thước đó:' },
          { t: 'code', lang: 'cpp', code: 'int i, j, cot, hang;\ncout << "Nhap so hang, cot cua ma tran: ";\ncin >> hang >> cot;\nvector<vector<int> > a(hang, vector<int> (cot)); // Khai bao ma tran' },
          { t: 'h3', x: 'Nhập và xuất ma trận' },
          { t: 'p', x: 'Ma trận được nhập bởi hai vòng for lồng nhau: vòng ngoài duyệt hàng i từ 0 đến hang − 1, vòng trong duyệt cột j từ 0 đến cot − 1; phần tử được truy cập qua <code>a[i][j]</code>:' },
          { t: 'code', lang: 'cpp', code: 'for (i = 0; i < hang; i++)\n    for (j = 0; j < cot; j++)\n    {\n        cout << "a[" << i << "][" << j << "]=";\n        cin >> a[i][j];\n    }\ncout << "\\nMa tran vua nhap la:" << endl;\nfor (i = 0; i < hang; i++)\n{\n    for (j = 0; j < cot; j++)\n        cout << a[i][j] << " ";\n    cout << endl;\n}' },
          {
            t: 'table',
            head: ['Tiêu chí', 'Mảng hai chiều tĩnh', 'Vector của vector'],
            rows: [
              ['Cách khai báo', 'int a[20][30]; – kích thước tối đa cố định', 'vector<vector<int> > a(hang, vector<int>(cot)); – theo số hàng, cột thực tế'],
              ['Kích thước', 'Cố định sau khi khai báo', 'Thay đổi được (ma trận động)'],
              ['Thư viện', 'Không cần thêm thư viện', 'Cần #include <vector>'],
              ['Truy cập phần tử', 'a[i][j]', 'a[i][j]'],
              ['Số hàng / số cột', 'Do người lập trình quản lý bằng biến riêng', 'Lưu theo cấu trúc vector: a.size() là số hàng, a[i].size() là số cột của hàng i']
            ]
          },
          {
            t: 'callout',
            title: 'Mỗi hàng là một vector',
            x: 'Trong <code>vector&lt;vector&lt;int&gt; &gt; a(hang, vector&lt;int&gt;(cot));</code>, <code>a</code> gồm <code>hang</code> phần tử và mỗi phần tử <code>a[i]</code> là một vector gồm <code>cot</code> phần tử. Vì vậy phần tử ở hàng i, cột j được viết là <code>a[i][j]</code> – giống hệt cách truy cập mảng hai chiều thông thường.'
          }
        ],
        examples: [
          {
            title: 'Nhập và xuất ma trận bằng vector của vector',
            problem: 'Viết chương trình nhập số hàng, số cột và các phần tử của ma trận bằng vector của vector, sau đó in ma trận ra màn hình mỗi hàng một dòng.',
            approach: [
              'Nhập hang, cot từ bàn phím.',
              'Khai báo vector<vector<int> > a(hang, vector<int>(cot)); với kích thước vừa nhập.',
              'Dùng hai vòng for lồng nhau: vòng ngoài i < hang, vòng trong j < cot để nhập a[i][j].',
              'Dùng hai vòng for tương tự để in: hết mỗi hàng in xuống dòng bằng cout << endl;.'
            ],
            code: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    int i, j, cot, hang;\n    cout << "Nhap so hang, cot cua ma tran: ";\n    cin >> hang >> cot;\n    vector<vector<int> > a(hang, vector<int> (cot)); // Khai bao ma tran\n    for (i = 0; i < hang; i++)\n        for (j = 0; j < cot; j++)\n        {\n            cout << "a[" << i << "][" << j << "]=";\n            cin >> a[i][j];\n        }\n    cout << "\\nMa tran vua nhap la:" << endl;\n    for (i = 0; i < hang; i++)\n    {\n        for (j = 0; j < cot; j++)\n            cout << a[i][j] << " ";\n        cout << endl;\n    }\n    return 0;\n}',
            output: 'Nhap so hang, cot cua ma tran: 2 3\na[0][0]=1\na[0][1]=2\na[0][2]=3\na[1][0]=4\na[1][1]=5\na[1][2]=6\n\nMa tran vua nhap la:\n1 2 3 \n4 5 6 ',
            explain: [
              'Nhập hang = 2, cot = 3; vector<vector<int> > a(2, vector<int>(3)) tạo ma trận 2 hàng, mỗi hàng 3 phần tử.',
              'Hai vòng for lồng nhau nhập lần lượt a[0][0] … a[0][2] rồi a[1][0] … a[1][2].',
              'Khi in, vòng for trong in các phần tử của một hàng cách nhau bởi dấu cách; sau mỗi hàng, cout << endl; xuống dòng.',
              'Kết quả: hàng 0 là 1 2 3, hàng 1 là 4 5 6.'
            ]
          },
          {
            title: 'Khởi tạo và tính tổng ma trận 3×4',
            problem: 'Khai báo ma trận a gồm 3 hàng, 4 cột bằng vector của vector, gán a[i][j] = i * 4 + j + 1. In ma trận và tổng các phần tử.',
            approach: [
              'Khai báo vector<vector<int> > a(3, vector<int>(4)); – tất cả phần tử ban đầu bằng 0.',
              'Dùng hai vòng for (i < 3, j < 4) gán a[i][j] = i * 4 + j + 1.',
              'Duyệt lại hai vòng for để in ma trận và cộng dồn tong += a[i][j].'
            ],
            code: 'vector<vector<int> > a(3, vector<int>(4));\nint tong = 0;\nfor (int i = 0; i < 3; i++)\n    for (int j = 0; j < 4; j++)\n        a[i][j] = i * 4 + j + 1;\nfor (int i = 0; i < 3; i++)\n{\n    for (int j = 0; j < 4; j++)\n    {\n        cout << a[i][j] << " ";\n        tong += a[i][j];\n    }\n    cout << endl;\n}\ncout << "Tong = " << tong;',
            output: '1 2 3 4 \n5 6 7 8 \n9 10 11 12 \nTong = 78',
            explain: [
              'Hàng 0 (i = 0): 1 2 3 4; hàng 1 (i = 1): 5 6 7 8; hàng 2 (i = 2): 9 10 11 12.',
              'a.size() bằng 3 (số hàng), a[i].size() bằng 4 (số cột mỗi hàng).',
              'Tổng các phần tử là tổng 1 + 2 + … + 12 = 78.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Chỉ khai báo số hàng, chưa cấp số cột',
            symptom: 'Chương trình lỗi khi truy cập a[i][j] để nhập/gán phần tử.',
            cause: 'vector<vector<int> > a(hang); chỉ tạo hang vector rỗng, mỗi hàng chưa có phần tử nào nên a[i][j] không tồn tại.',
            fix: 'Khởi tạo mỗi hàng có cot phần tử: vector<vector<int> > a(hang, vector<int>(cot));.',
            wrong: 'vector<vector<int> > a(hang);\na[0][0] = 1;',
            right: 'vector<vector<int> > a(hang, vector<int>(cot));\na[0][0] = 1;'
          },
          {
            name: 'Dùng a.size() làm giới hạn cột',
            symptom: 'Nhập/xuất ma trận thiếu phần tử hoặc truy cập sai khi số hàng khác số cột.',
            cause: 'a.size() là số hàng (số vector con), không phải số cột; vòng duyệt cột phải dùng cot (hoặc a[i].size()).',
            fix: 'Vòng ngoài duyệt i < hang (hàng), vòng trong duyệt j < cot (cột).',
            wrong: 'for (int i = 0; i < a.size(); i++)\n    for (int j = 0; j < a.size(); j++)\n        cin >> a[i][j];',
            right: 'for (int i = 0; i < hang; i++)\n    for (int j = 0; j < cot; j++)\n        cin >> a[i][j];'
          },
          {
            name: 'Nhầm thứ tự chỉ số hàng và cột',
            symptom: 'Kết quả sai hoặc chương trình lỗi khi ma trận không vuông (hang khác cot).',
            cause: 'Viết a[j][i] thay vì a[i][j] – quy ước chỉ số thứ nhất là hàng, chỉ số thứ hai là cột.',
            fix: 'Luôn dùng a[i][j] cho phần tử ở hàng i, cột j; nhớ i chạy theo số hàng, j chạy theo số cột.',
            wrong: 'for (int i = 0; i < hang; i++)\n    for (int j = 0; j < cot; j++)\n        cin >> a[j][i];',
            right: 'for (int i = 0; i < hang; i++)\n    for (int j = 0; j < cot; j++)\n        cin >> a[i][j];'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Khai báo và nhập ma trận 3×4',
            prompt: 'Khai báo ma trận a gồm 3 hàng, 4 cột bằng vector của vector. Nhập 12 số nguyên theo thứ tự từng hàng rồi in ma trận, mỗi hàng một dòng.',
            input: '1 2 3 4 5 6 7 8 9 10 11 12',
            output: '1 2 3 4 \n5 6 7 8 \n9 10 11 12 ',
            hint: 'Dùng vector<vector<int> > a(3, vector<int>(4)); rồi hai vòng for lồng nhau với i < 3 và j < 4.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    vector<vector<int> > a(3, vector<int>(4));\n    for (int i = 0; i < 3; i++)\n        for (int j = 0; j < 4; j++)\n            cin >> a[i][j];\n    for (int i = 0; i < 3; i++)\n    {\n        for (int j = 0; j < 4; j++)\n            cout << a[i][j] << " ";\n        cout << endl;\n    }\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Tổng các phần tử của ma trận',
            prompt: 'Nhập m, n (0 < m, n ≤ 50) và ma trận m hàng, n cột bằng vector của vector. In tổng các phần tử của ma trận.',
            input: '2 2\n1 2\n3 4',
            output: 'Tong = 10',
            hint: 'Khai báo ma trận sau khi nhập m, n; cộng dồn mọi a[i][j] vào biến tong trong lúc nhập hoặc trong vòng for riêng.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    int m, n, x, tong = 0;\n    cin >> m >> n;\n    vector<vector<int> > a(m, vector<int>(n));\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++)\n        {\n            cin >> a[i][j];\n            tong += a[i][j];\n        }\n    cout << "Tong = " << tong;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Cộng hai ma trận',
            prompt: 'Nhập m, n và hai ma trận A, B (m hàng, n cột) bằng vector của vector. Tính ma trận tổng C = A + B (C[i][j] = A[i][j] + B[i][j]) và in ma trận C, mỗi hàng một dòng.',
            input: '2 3\n1 2 3\n4 5 6\n6 5 4\n3 2 1',
            output: '7 7 7 \n7 7 7 ',
            hint: 'Khai báo C giống A, B: vector<vector<int> > C(m, vector<int>(n)); rồi gán C[i][j] = A[i][j] + B[i][j]; trong hai vòng for lồng nhau.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nint main()\n{\n    int m, n;\n    cin >> m >> n;\n    vector<vector<int> > A(m, vector<int>(n));\n    vector<vector<int> > B(m, vector<int>(n));\n    vector<vector<int> > C(m, vector<int>(n));\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++)\n            cin >> A[i][j];\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++)\n            cin >> B[i][j];\n    for (int i = 0; i < m; i++)\n    {\n        for (int j = 0; j < n; j++)\n        {\n            C[i][j] = A[i][j] + B[i][j];\n            cout << C[i][j] << " ";\n        }\n        cout << endl;\n    }\n    return 0;\n}'
          }
        ]
      },

      /* ===================== BÀI 5 ===================== */
      {
        id: 'c6-r5',
        num: 5,
        title: 'Bài tập tổng hợp với vector',
        desc: 'Vận dụng tổng hợp vector vào các bài toán dãy số: hiển thị dãy, số nguyên tố, min/max, số chính phương lớn nhất, thêm x vào đầu và cuối dãy, xóa y khỏi dãy và sắp xếp tăng dần.',
        minutes: 40,
        keywords: ['bài tập vector', 'số nguyên tố', 'số chính phương', 'thêm xóa phần tử', 'sắp xếp tăng dần'],
        objectives: [
          'Kết hợp thành thạo khai báo, nhập/xuất, duyệt và các phương thức của vector.',
          'Cài đặt được các bài toán con: số nguyên tố, min/max, số chính phương lớn nhất trên vector.',
          'Thêm phần tử vào đầu/cuối dãy khi chưa xuất hiện và xóa phần tử khỏi dãy khi xuất hiện.',
          'Sắp xếp dãy tăng dần bằng thuật toán sắp xếp đã học và xử lý an toàn khi xóa trong lúc duyệt.'
        ],
        theory: [
          { t: 'h3', x: 'Các dạng bài tổng hợp trong tài liệu' },
          { t: 'p', x: 'Tài liệu đưa ra hai ví dụ tổng hợp sử dụng kiểu vector. <b>Ví dụ 1:</b> Nhập vào một dãy gồm n số nguyên từ bàn phím; hiển thị dãy vừa nhập; in ra các số nguyên tố có trong dãy; tìm min/max của dãy số.' },
          { t: 'p', x: '<b>Ví dụ 2:</b> Viết chương trình thực hiện các yêu cầu:' },
          { t: 'ol', items: [
            'Nhập vào một dãy gồm n số nguyên (với n thỏa mãn 0 &lt; n ≤ 100). In lại dãy số đã nhập.',
            'Tìm số chính phương lớn nhất trong dãy.',
            'Nhập số nguyên x. Tìm x xem có trong dãy không? Nếu không thì thêm vào đầu và cuối dãy. In lại dãy số sau khi đã thêm x.',
            'Nhập số nguyên y. Tìm y xem có trong dãy không? Nếu có thì xóa khỏi dãy. In lại dãy số sau khi xóa.',
            'Sắp xếp dãy số theo chiều tăng dần.'
          ] },
          { t: 'h3', x: 'Các thao tác cốt lõi cần nắm' },
          { t: 'ul', items: [
            'Nhập dãy: khai báo <code>vector&lt;int&gt; v(n);</code> rồi <code>cin &gt;&gt; v[i];</code>, hoặc bắt đầu với vector rỗng và <code>v.push_back(x);</code>.',
            'Duyệt dãy: <code>for (int i = 0; i &lt; v.size(); i++)</code>.',
            'Kiểm tra số nguyên tố: số nhỏ hơn 2 không phải nguyên tố; với x ≥ 2, thử chia x cho các số từ 2 đến căn bậc hai của x – nếu có ước thì không phải nguyên tố.',
            'Kiểm tra số chính phương: tồn tại số nguyên k sao cho k·k = x (ví dụ 0, 1, 4, 9, 16, …).',
            'Thêm vào đầu dãy: <code>v.insert(v.begin(), x);</code> – thêm vào cuối dãy: <code>v.push_back(x);</code>.',
            'Xóa phần tử tại chỉ số i: <code>v.erase(v.begin() + i);</code>.',
            'Sắp xếp tăng dần: dùng thuật toán sắp xếp đã học ở chương 5 (ví dụ đổi chỗ trực tiếp / Selection sort), thay giới hạn n bằng <code>v.size()</code> và đổi chỗ trực tiếp các phần tử <code>v[i]</code>, <code>v[j]</code>.'
          ] },
          { t: 'h3', x: 'Xóa mọi phần tử bằng y trong lúc duyệt' },
          { t: 'p', x: 'Khi gọi <code>erase</code>, các phần tử phía sau dồn sang trái và <code>v.size()</code> giảm đi 1. Nếu vẫn tăng i như bình thường sau khi xóa, phần tử vừa dồn vào vị trí i sẽ bị bỏ qua. Cách duyệt an toàn là <b>không tăng i</b> khi xóa:' },
          { t: 'code', lang: 'cpp', code: 'int i = 0;\nwhile (i < v.size())\n{\n    if (v[i] == y)\n        v.erase(v.begin() + i); // xoa xong khong tang i\n    else\n        i++;\n}' },
          {
            t: 'callout',
            title: 'Sau mỗi thao tác thêm/xóa hãy dùng v.size()',
            x: 'Khi thêm x vào đầu và cuối, dãy tăng thêm 2 phần tử; khi xóa y, dãy có thể giảm nhiều phần tử. Vì vậy các vòng lặp in dãy hoặc duyệt dãy sau đó phải dùng <code>v.size()</code>, không dùng lại biến <code>n</code> ban đầu.'
          }
        ],
        examples: [
          {
            title: 'Ví dụ 1 – Hiển thị dãy, số nguyên tố, min/max',
            problem: 'Nhập dãy n số nguyên vào vector. Hiển thị dãy vừa nhập, in các số nguyên tố có trong dãy, tìm giá trị nhỏ nhất và lớn nhất của dãy.',
            approach: [
              'Nhập n, khai báo vector<int> v(n); rồi nhập các phần tử.',
              'Viết hàm HienThi(vector<int> v) và hàm LaNguyenTo(int x) kiểm tra ước bằng vòng for i * i <= x.',
              'Duyệt dãy, in các phần tử thỏa LaNguyenTo(v[i]).',
              'Khởi tạo min = v[0], max = v[0] rồi duyệt từ i = 1 để cập nhật hai giá trị.'
            ],
            code: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid HienThi(vector<int> v)\n{\n    for (int i = 0; i < v.size(); i++)\n        cout << v[i] << " ";\n    cout << endl;\n}\n\nbool LaNguyenTo(int x)\n{\n    if (x < 2) return false;\n    for (int i = 2; i * i <= x; i++)\n        if (x % i == 0) return false;\n    return true;\n}\n\nint main()\n{\n    int n;\n    cout << "Nhap n=";\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < v.size(); i++)\n    {\n        cout << "v[" << i << "]=";\n        cin >> v[i];\n    }\n    cout << "Day vua nhap: ";\n    HienThi(v);\n    cout << "Cac so nguyen to: ";\n    for (int i = 0; i < v.size(); i++)\n        if (LaNguyenTo(v[i]))\n            cout << v[i] << " ";\n    cout << endl;\n    int min = v[0], max = v[0];\n    for (int i = 1; i < v.size(); i++)\n    {\n        if (v[i] < min) min = v[i];\n        if (v[i] > max) max = v[i];\n    }\n    cout << "Min = " << min << endl;\n    cout << "Max = " << max << endl;\n    return 0;\n}',
            output: 'Nhap n=6\nv[0]=12\nv[1]=7\nv[2]=9\nv[3]=2\nv[4]=15\nv[5]=5\nDay vua nhap: 12 7 9 2 15 5 \nCac so nguyen to: 7 2 5 \nMin = 2\nMax = 15',
            explain: [
              'Dãy nhập vào: 12 7 9 2 15 5; HienThi duyệt theo v.size() nên in đúng 6 phần tử.',
              'LaNguyenTo kiểm tra: 12 (chia hết 2), 9 (chia hết 3), 15 (chia hết 3) không phải nguyên tố; 7, 2, 5 là số nguyên tố nên được in ra.',
              'min và max khởi tạo bằng v[0] = 12, sau khi duyệt hết dãy: min = 2, max = 15.'
            ]
          },
          {
            title: 'Ví dụ 2 – Thêm x vào đầu và cuối nếu chưa có, xóa y nếu có',
            problem: 'Nhập dãy n số nguyên (0 < n <= 100) vào vector và in lại dãy. Nhập x: nếu x chưa có trong dãy thì thêm x vào đầu và cuối dãy. Nhập y: nếu y có trong dãy thì xóa y khỏi dãy. In dãy sau mỗi lần thay đổi.',
            approach: [
              'Viết hàm CoTrongDay(vector<int> v, int k) duyệt tìm k trong dãy, trả về true/false.',
              'Với x: nếu !CoTrongDay(v, x) thì gọi v.insert(v.begin(), x); và v.push_back(x);.',
              'Với y: nếu CoTrongDay(v, y) thì duyệt while (i < v.size()): gặp v[i] == y thì erase(v.begin() + i) và không tăng i, ngược lại tăng i.',
              'Dùng hàm InDay(vector<int> v) để in dãy theo v.size() sau mỗi bước.'
            ],
            code: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid InDay(vector<int> v)\n{\n    for (int i = 0; i < v.size(); i++)\n        cout << v[i] << " ";\n    cout << endl;\n}\n\nbool CoTrongDay(vector<int> v, int k)\n{\n    for (int i = 0; i < v.size(); i++)\n        if (v[i] == k)\n            return true;\n    return false;\n}\n\nint main()\n{\n    int n, x, y;\n    cout << "Nhap n=";\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++)\n        cin >> v[i];\n    cout << "Day da nhap: ";\n    InDay(v);\n\n    cout << "Nhap x=";\n    cin >> x;\n    if (!CoTrongDay(v, x))\n    {\n        v.insert(v.begin(), x);   // them vao dau day\n        v.push_back(x);           // them vao cuoi day\n        cout << "Them x vao dau va cuoi day: ";\n        InDay(v);\n    }\n    else\n        cout << "x da co trong day" << endl;\n\n    cout << "Nhap y=";\n    cin >> y;\n    if (CoTrongDay(v, y))\n    {\n        int i = 0;\n        while (i < v.size())\n        {\n            if (v[i] == y)\n                v.erase(v.begin() + i); // khong tang i khi xoa\n            else\n                i++;\n        }\n        cout << "Day sau khi xoa y: ";\n        InDay(v);\n    }\n    else\n        cout << "y khong co trong day" << endl;\n    return 0;\n}',
            output: 'Nhap n=5\n3 7 10 4 9\nDay da nhap: 3 7 10 4 9 \nNhap x=5\nThem x vao dau va cuoi day: 5 3 7 10 4 9 5 \nNhap y=7\nDay sau khi xoa y: 5 3 10 4 9 5 ',
            explain: [
              'Dãy ban đầu: 3 7 10 4 9; giá trị 5 chưa có trong dãy nên insert(v.begin(), 5) thêm 5 vào đầu và push_back(5) thêm 5 vào cuối → 5 3 7 10 4 9 5.',
              'Giá trị 7 có trong dãy; vòng while duyệt i từ 0: gặp v[1] == 7 thì erase(v.begin() + 1), các phần tử sau dồn trái và i giữ nguyên để kiểm tra phần tử vừa dồn vào.',
              'Sau khi xóa 7: 5 3 10 4 9 5. Nếu dãy có nhiều số y liền nhau hoặc rải rác, cách duyệt này xóa hết mà không bỏ sót.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Dùng phép gán để thêm phần tử vào đầu/cuối dãy',
            symptom: 'Mất phần tử, dãy không có thêm x ở đầu và cuối như yêu cầu.',
            cause: 'Gán v[0] = x; sẽ ghi đè phần tử đầu tiên chứ không chèn thêm; còn gán v[v.size()] = x; ghi ra ngoài kích thước vector.',
            fix: 'Thêm vào đầu dùng v.insert(v.begin(), x);, thêm vào cuối dùng v.push_back(x);.',
            wrong: 'v[0] = x;          // tuong them vao dau day\nv[v.size()] = x;   // tuong them vao cuoi day',
            right: 'v.insert(v.begin(), x); // them vao dau day\nv.push_back(x);         // them vao cuoi day'
          },
          {
            name: 'Xóa phần tử trong lúc duyệt for tăng i',
            symptom: 'Chỉ xóa được một phần các phần tử bằng y, bỏ sót phần tử nằm ngay sau phần tử vừa xóa.',
            cause: 'erase làm các phần tử phía sau dồn sang trái và v.size() giảm 1, nên i++ ở bước kế tiếp nhảy qua phần tử vừa dồn vào vị trí i.',
            fix: 'Khi xóa không tăng i (dùng while hoặc for không có phần tăng i, chỉ tăng i trong nhánh else).',
            wrong: 'for (int i = 0; i < v.size(); i++)\n    if (v[i] == y)\n        v.erase(v.begin() + i);',
            right: 'for (int i = 0; i < v.size(); )\n{\n    if (v[i] == y)\n        v.erase(v.begin() + i);\n    else\n        i++;\n}'
          },
          {
            name: 'Vẫn dùng biến n ban đầu sau khi dãy thay đổi kích thước',
            symptom: 'Dãy sau khi thêm x bị in thiếu phần tử, hoặc dãy sau khi xóa y bị in thừa/lỗi truy cập.',
            cause: 'n là số phần tử ban đầu, không thay đổi khi thêm hoặc xóa phần tử trong vector.',
            fix: 'Mọi vòng lặp duyệt/in sau khi thay đổi dãy đều dùng v.size() làm giới hạn.',
            wrong: 'for (int i = 0; i < n; i++)\n    cout << v[i] << " ";',
            right: 'for (int i = 0; i < v.size(); i++)\n    cout << v[i] << " ";'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Số chính phương lớn nhất trong dãy',
            prompt: 'Nhập n (0 < n ≤ 100) và dãy n số nguyên vào vector. Tìm và in số chính phương lớn nhất trong dãy (số chính phương là số bằng bình phương của một số nguyên, ví dụ 0, 1, 4, 9, 16). Nếu dãy không có số chính phương, in "Khong co so chinh phuong".',
            input: '5\n9 12 16 10 4',
            output: 'So chinh phuong lon nhat: 16',
            hint: 'Viết hàm kiểm tra chính phương: với x < 0 trả về false; duyệt k từ 0 sao cho k * k <= x, nếu k * k == x thì trả về true. Duyệt dãy, nếu v[i] là chính phương và lớn hơn kết quả hiện tại thì cập nhật.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nbool LaChinhPhuong(int x)\n{\n    if (x < 0) return false;\n    for (int k = 0; k * k <= x; k++)\n        if (k * k == x) return true;\n    return false;\n}\nint main()\n{\n    int n;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++)\n        cin >> v[i];\n    int kq = -1;\n    for (int i = 0; i < v.size(); i++)\n        if (LaChinhPhuong(v[i]) && v[i] > kq)\n            kq = v[i];\n    if (kq == -1)\n        cout << "Khong co so chinh phuong";\n    else\n        cout << "So chinh phuong lon nhat: " << kq;\n    return 0;\n}'
          },
          {
            level: 'apply',
            title: 'Thêm x vào đầu và cuối nếu chưa có, xóa y nếu có',
            prompt: 'Nhập dãy n số nguyên (0 < n ≤ 100). Nhập x: nếu x chưa có trong dãy thì thêm x vào đầu và cuối dãy, in dãy sau khi thêm. Nhập y: nếu y có trong dãy thì xóa tất cả y khỏi dãy, in dãy sau khi xóa. Nếu x đã có hoặc y không có thì in thông báo tương ứng (không in lại dãy).',
            input: '6\n6 11 8 15 3 9\n2\n8',
            output: 'Day sau khi them x: 2 6 11 8 15 3 9 2 \nDay sau khi xoa y: 2 6 11 15 3 9 2 ',
            hint: 'Dùng hàm kiểm tra k có trong dãy. Khi xóa y, duyệt while (i < v.size()) và chỉ tăng i khi không xóa.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nbool CoTrongDay(vector<int> v, int k)\n{\n    for (int i = 0; i < v.size(); i++)\n        if (v[i] == k)\n            return true;\n    return false;\n}\nvoid InDay(vector<int> v)\n{\n    for (int i = 0; i < v.size(); i++)\n        cout << v[i] << " ";\n    cout << endl;\n}\nint main()\n{\n    int n, x, y;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++)\n        cin >> v[i];\n    cin >> x;\n    if (!CoTrongDay(v, x))\n    {\n        v.insert(v.begin(), x);\n        v.push_back(x);\n        cout << "Day sau khi them x: ";\n        InDay(v);\n    }\n    else\n        cout << "x da co trong day" << endl;\n    cin >> y;\n    if (CoTrongDay(v, y))\n    {\n        int i = 0;\n        while (i < v.size())\n        {\n            if (v[i] == y)\n                v.erase(v.begin() + i);\n            else\n                i++;\n        }\n        cout << "Day sau khi xoa y: ";\n        InDay(v);\n    }\n    else\n        cout << "y khong co trong day" << endl;\n    return 0;\n}'
          },
          {
            level: 'advanced',
            title: 'Sắp xếp dãy tăng dần bằng vector',
            prompt: 'Nhập dãy n số nguyên vào vector. In dãy ban đầu. Sắp xếp dãy theo chiều tăng dần bằng thuật toán đổi chỗ trực tiếp (Selection sort) đã học ở chương 5, thay giới hạn n bằng v.size(). In dãy sau khi sắp xếp.',
            input: '6\n9 4 7 2 8 1',
            output: 'Day ban dau: 9 4 7 2 8 1 \nDay sau khi sap xep: 1 2 4 7 8 9 ',
            hint: 'Với i từ 0 đến v.size() − 2, tìm chỉ số m của phần tử nhỏ nhất trong đoạn [i + 1, v.size() − 1]; nếu v[m] < v[i] thì đổi chỗ v[i] và v[m] qua biến tạm.',
            solution: '#include <iostream>\n#include <vector>\nusing namespace std;\nvoid InDay(vector<int> v)\n{\n    for (int i = 0; i < v.size(); i++)\n        cout << v[i] << " ";\n    cout << endl;\n}\nint main()\n{\n    int n;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++)\n        cin >> v[i];\n    cout << "Day ban dau: ";\n    InDay(v);\n    for (int i = 0; i < v.size() - 1; i++)\n        for (int j = i + 1; j < v.size(); j++)\n            if (v[i] > v[j])\n            {\n                int tmp = v[i];\n                v[i] = v[j];\n                v[j] = tmp;\n            }\n    cout << "Day sau khi sap xep: ";\n    InDay(v);\n    return 0;\n}'
          }
        ]
      }
    ]
  }
]);

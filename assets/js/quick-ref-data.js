/* ============================================================
   CodeSkill - du lieu Tra cuu nhanh dung chung
   Dung cho trang chu (quick-ref.js) va trang Luyen code.
   ============================================================ */
(function (global) {
  'use strict';

  /* ---------- Nhom kien thuc ---------- */
  var GROUPS = [
    { id: 'all', chip: 'Tất cả', tag: 'Tất cả', heading: 'Tất cả ví dụ' },
    { id: 'data', chip: 'Biến và kiểu dữ liệu', tag: 'Biến & kiểu dữ liệu', heading: 'NHÓM 1 – BIẾN VÀ KIỂU DỮ LIỆU' },
    { id: 'ops', chip: 'Toán tử', tag: 'Toán tử & biểu thức', heading: 'NHÓM 2 – TOÁN TỬ VÀ BIỂU THỨC' },
    { id: 'branch', chip: 'Cấu trúc rẽ nhánh', tag: 'Cấu trúc rẽ nhánh', heading: 'NHÓM 3 – CẤU TRÚC RẼ NHÁNH' },
    { id: 'loops', chip: 'Vòng lặp', tag: 'Vòng lặp', heading: 'NHÓM 4 – VÒNG LẶP' },
    { id: 'funcs', chip: 'Hàm', tag: 'Hàm', heading: 'NHÓM 5 – HÀM' },
    { id: 'arrays', chip: 'Mảng và chuỗi', tag: 'Mảng & chuỗi', heading: 'NHÓM 6 – MẢNG VÀ CHUỖI' }
  ];

  var GROUP_BY_ID = {};
  GROUPS.forEach(function (g) { GROUP_BY_ID[g.id] = g; });

  /* ---------- 18 vi du C++ ----------
     demo: chuoi = dong ket qua; { prompt, input } = dong nhap mo phong. */
  var CARDS = [
    {
      id: 'data-int',
      group: 'data',
      title: 'Kiểu dữ liệu int',
      desc: 'Lưu trữ số nguyên không có phần thập phân. Ví dụ minh họa cách khai báo, gán giá trị và in biến ra màn hình.',
      keywords: ['int', 'integer', 'so nguyen', 'bien', 'khai bao', 'gan gia tri', 'cout', 'endl', 'kieu du lieu'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int tuoi = 19;          // khai báo và gán giá trị',
        '    int namSinh;',
        '    namSinh = 2026 - tuoi;  // gán giá trị cho biến',
        '',
        '    cout << "Tuoi: " << tuoi << endl;',
        '    cout << "Nam sinh: " << namSinh << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['Tuoi: 19', 'Nam sinh: 2007'],
      explain: 'Biến kiểu int chỉ lưu số nguyên. Biến được khai báo trước khi dùng và có thể gán giá trị ngay khi khai báo hoặc gán sau như namSinh.'
    },
    {
      id: 'data-float-double',
      group: 'data',
      title: 'Kiểu dữ liệu float và double',
      desc: 'Dùng để lưu số thực với độ chính xác khác nhau giữa float và double. Ví dụ in cùng một giá trị để thấy rõ khác biệt.',
      keywords: ['float', 'double', 'so thuc', 'floating point', 'do chinh xac', 'setprecision', 'fixed', 'iomanip', 'kieu du lieu'],
      code: [
        '#include <iostream>',
        '#include <iomanip>',
        'using namespace std;',
        '',
        'int main() {',
        '    float f = 3.14159265f;',
        '    double d = 3.14159265;',
        '',
        '    cout << fixed << setprecision(8);',
        '    cout << "float:  " << f << endl;',
        '    cout << "double: " << d << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['float:  3.14159274', 'double: 3.14159265'],
      explain: 'float có khoảng 6–7 chữ số có nghĩa nên bị làm tròn ở chữ số cuối, còn double có khoảng 15–16 chữ số nên giữ được giá trị chính xác hơn. Hậu tố f cho biết hằng số là float.'
    },
    {
      id: 'data-char-string',
      group: 'data',
      title: 'Kiểu dữ liệu char và string',
      desc: 'char lưu một ký tự còn string lưu cả chuỗi ký tự. Ví dụ khai báo, in nội dung và đếm số ký tự của chuỗi.',
      keywords: ['char', 'string', 'character', 'ky tu', 'chuoi', 'nhay don', 'nhay kep', 'length', 'kieu du lieu'],
      code: [
        '#include <iostream>',
        '#include <string>',
        'using namespace std;',
        '',
        'int main() {',
        '    char hang = \'A\';            // một ký tự, dùng nháy đơn',
        '    string ten = "CodeSkill";   // chuỗi ký tự, dùng nháy kép',
        '',
        '    cout << "Ky tu: " << hang << endl;',
        '    cout << "Chuoi: " << ten << endl;',
        '    cout << "Do dai chuoi: " << ten.length() << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['Ky tu: A', 'Chuoi: CodeSkill', 'Do dai chuoi: 9'],
      explain: 'char chỉ chứa đúng một ký tự đặt trong nháy đơn, còn string chứa nhiều ký tự đặt trong nháy kép. Hàm length() trả về số ký tự của chuỗi.'
    },
    {
      id: 'ops-arithmetic',
      group: 'ops',
      title: 'Toán tử số học',
      desc: 'Thực hiện cộng, trừ, nhân, chia và chia lấy dư trên hai số nguyên. Ví dụ tính đầy đủ các phép toán với hai số 17 và 5.',
      keywords: ['toan tu so hoc', 'cong', 'tru', 'nhan', 'chia', 'chia lay du', 'mod', '%', 'arithmetic', 'operator', '+', '-', '*', '/'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int a = 17, b = 5;',
        '',
        '    cout << "a + b = " << a + b << endl;',
        '    cout << "a - b = " << a - b << endl;',
        '    cout << "a * b = " << a * b << endl;',
        '    cout << "a / b = " << a / b << endl;',
        '    cout << "a % b = " << a % b << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['a + b = 22', 'a - b = 12', 'a * b = 85', 'a / b = 3', 'a % b = 2'],
      explain: 'Với hai số nguyên, phép chia / lấy phần nguyên nên 17 / 5 bằng 3, còn phép chia lấy dư % cho phần còn lại là 2.'
    },
    {
      id: 'ops-comparison',
      group: 'ops',
      title: 'Toán tử so sánh',
      desc: 'So sánh hai giá trị để trả về đúng hoặc sai. Ví dụ kiểm tra lớn hơn, nhỏ hơn, bằng và khác nhau giữa hai số.',
      keywords: ['so sanh', 'lon hon', 'nho hon', 'bang', 'khac', '==', '!=', '>', '<', 'comparison', 'boolean'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int a = 8, b = 5;',
        '',
        '    cout << "a > b:  " << (a > b) << endl;',
        '    cout << "a < b:  " << (a < b) << endl;',
        '    cout << "a == b: " << (a == b) << endl;',
        '    cout << "a != b: " << (a != b) << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['a > b:  1', 'a < b:  0', 'a == b: 0', 'a != b: 1'],
      explain: 'Kết quả so sánh là bool: 1 nghĩa là đúng, 0 nghĩa là sai. Cần phân biệt == (so sánh bằng) với = (gán giá trị).'
    },
    {
      id: 'ops-logic',
      group: 'ops',
      title: 'Toán tử logic',
      desc: 'Kết hợp nhiều điều kiện bằng AND, OR và NOT. Ví dụ kiểm tra tuổi kết hợp với điều kiện có giấy tờ tùy thân.',
      keywords: ['logic', 'and', 'or', 'not', '&&', '||', '!', 'bool', 'dieu kien', 'ket hop', 'nhieu dieu kien'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int tuoi = 20;',
        '    bool coCCCD = true;',
        '    bool duTuoi = (tuoi >= 18);',
        '',
        '    cout << "Du tuoi: " << duTuoi << endl;',
        '    cout << "Du dieu kien: " << (duTuoi && coCCCD) << endl;',
        '    cout << "Can kiem tra: " << (!coCCCD || tuoi < 18) << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['Du tuoi: 1', 'Du dieu kien: 1', 'Can kiem tra: 0'],
      explain: '&& đúng khi cả hai điều kiện đúng, || đúng khi có ít nhất một điều kiện đúng, còn ! đảo ngược đúng thành sai và ngược lại.'
    },
    {
      id: 'branch-if',
      group: 'branch',
      title: 'Câu lệnh if',
      desc: 'Chỉ thực hiện khối lệnh khi điều kiện đúng. Ví dụ nhập một số nguyên và kiểm tra xem số đó có phải số dương không.',
      keywords: ['if', 'cau lenh if', 'dieu kien', 'so duong', 're nhanh', 'branch', 'kiem tra'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int n;',
        '    cout << "Nhap n: ";',
        '    cin >> n;',
        '',
        '    if (n > 0) {',
        '        cout << n << " la so duong." << endl;',
        '    }',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: [{ prompt: 'Nhap n: ', input: '5' }, '5 la so duong.'],
      explain: 'Nếu biểu thức trong ngoặc của if đúng thì khối lệnh bên trong mới chạy; nếu sai thì chương trình bỏ qua toàn bộ khối lệnh.'
    },
    {
      id: 'branch-if-else',
      group: 'branch',
      title: 'Câu lệnh if else',
      desc: 'Chọn một trong hai nhánh tùy theo điều kiện đúng hay sai. Ví dụ nhập số nguyên và kiểm tra số chẵn hay số lẻ.',
      keywords: ['if else', 'else', 'chan', 'le', 'hai nhanh', 're nhanh', '% 2', 'kiem tra chan le'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int n;',
        '    cout << "Nhap n: ";',
        '    cin >> n;',
        '',
        '    if (n % 2 == 0) {',
        '        cout << n << " la so chan." << endl;',
        '    } else {',
        '        cout << n << " la so le." << endl;',
        '    }',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: [{ prompt: 'Nhap n: ', input: '7' }, '7 la so le.'],
      explain: 'if else luôn chọn đúng một trong hai nhánh: điều kiện đúng thì chạy nhánh if, điều kiện sai thì chạy nhánh else. n % 2 == 0 kiểm tra chia hết cho 2.'
    },
    {
      id: 'branch-switch-case',
      group: 'branch',
      title: 'Câu lệnh switch case',
      desc: 'Lựa chọn một trong nhiều trường hợp dựa trên giá trị của biến. Ví dụ mô phỏng menu tính tổng, hiệu hoặc tích của hai số.',
      keywords: ['switch', 'case', 'switch case', 'break', 'default', 'menu', 'phep tinh', 'lua chon', 'nhieu truong hop'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int a = 12, b = 4;',
        '    int chon = 3;',
        '',
        '    switch (chon) {',
        '        case 1:',
        '            cout << "Tong: " << a + b << endl;',
        '            break;',
        '        case 2:',
        '            cout << "Hieu: " << a - b << endl;',
        '            break;',
        '        case 3:',
        '            cout << "Tich: " << a * b << endl;',
        '            break;',
        '        default:',
        '            cout << "Lua chon khong hop le." << endl;',
        '    }',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['Tich: 48'],
      explain: 'switch so sánh giá trị chon với từng nhãn case. Lệnh break dừng nhánh đã chọn, còn default xử lý trường hợp không khớp case nào.'
    },
    {
      id: 'loops-for',
      group: 'loops',
      title: 'Vòng lặp for',
      desc: 'Lặp lại khối lệnh với số lần đã biết trước. Ví dụ dùng biến đếm in các số từ 1 đến 5 trên cùng một dòng.',
      keywords: ['for', 'vong lap', 'loop', 'i++', 'in 1 den 5', 'so lan xac dinh', 'bien dem'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    for (int i = 1; i <= 5; i++) {',
        '        cout << i << " ";',
        '    }',
        '    cout << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['1 2 3 4 5'],
      explain: 'Vòng lặp for gồm ba phần: khởi tạo i = 1, điều kiện lặp i <= 5 và bước cập nhật i++. Biến i nhận lần lượt các giá trị 1, 2, 3, 4, 5.'
    },
    {
      id: 'loops-while',
      group: 'loops',
      title: 'Vòng lặp while',
      desc: 'Kiểm tra điều kiện trước rồi mới thực hiện khối lệnh. Ví dụ đếm và in các số từ 1 đến 5 bằng vòng lặp while.',
      keywords: ['while', 'vong lap', 'loop', 'kiem tra dieu kien truoc', 'dem', 'dieu kien'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int i = 1;',
        '    while (i <= 5) {',
        '        cout << i << " ";',
        '        i++;',
        '    }',
        '    cout << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['1 2 3 4 5'],
      explain: 'while kiểm tra điều kiện trước mỗi lần lặp. Cần tự cập nhật biến điều khiển bằng i++ để vòng lặp kết thúc và không chạy vô hạn.'
    },
    {
      id: 'loops-do-while',
      group: 'loops',
      title: 'Vòng lặp do while',
      desc: 'Luôn thực hiện khối lệnh ít nhất một lần rồi mới kiểm tra điều kiện. Ví dụ yêu cầu nhập số dương cho đến khi người dùng nhập đúng.',
      keywords: ['do while', 'do...while', 'do', 'while', 'nhap so', 'it nhat mot lan', 'lap lai', 'so duong'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int n;',
        '    do {',
        '        cout << "Nhap so duong: ";',
        '        cin >> n;',
        '    } while (n <= 0);',
        '',
        '    cout << "Ban da nhap: " << n << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: [
        { prompt: 'Nhap so duong: ', input: '-3' },
        { prompt: 'Nhap so duong: ', input: '0' },
        { prompt: 'Nhap so duong: ', input: '8' },
        'Ban da nhap: 8'
      ],
      explain: 'do…while chạy khối lệnh ít nhất một lần rồi mới xét điều kiện ở cuối. Vì -3 và 0 không thỏa n > 0 nên chương trình yêu cầu nhập lại đến khi gặp 8.'
    },
    {
      id: 'funcs-call',
      group: 'funcs',
      title: 'Khai báo và gọi hàm',
      desc: 'Tạo một hàm không trả về giá trị và gọi lại nhiều lần. Ví dụ khai báo hàm chào rồi gọi hai lần trong main.',
      keywords: ['ham', 'function', 'void', 'khai bao ham', 'goi ham', 'chao', 'chuong trinh con', 'in loi chao'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void chao() {',
        '    cout << "Xin chao CodeSkill!" << endl;',
        '}',
        '',
        'int main() {',
        '    chao();',
        '    chao();',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['Xin chao CodeSkill!', 'Xin chao CodeSkill!'],
      explain: 'Hàm void chao() không nhận dữ liệu và không trả về giá trị; mỗi lần gọi chao() trong main sẽ chạy lại khối lệnh bên trong hàm.'
    },
    {
      id: 'funcs-params',
      group: 'funcs',
      title: 'Hàm có tham số',
      desc: 'Truyền dữ liệu vào hàm thông qua các tham số. Ví dụ viết hàm nhận hai số và in tổng của chúng với hai bộ giá trị khác nhau.',
      keywords: ['ham', 'tham so', 'parameter', 'truyen du lieu', 'void', 'tong hai so', 'inTong', 'tinh tong'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void inTong(int a, int b) {',
        '    cout << a << " + " << b << " = " << a + b << endl;',
        '}',
        '',
        'int main() {',
        '    inTong(7, 5);',
        '    inTong(20, 15);',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['7 + 5 = 12', '20 + 15 = 35'],
      explain: 'Hai tham số a và b nhận giá trị truyền vào mỗi lần gọi hàm. Nhờ tham số, cùng một hàm inTong có thể tính tổng cho nhiều cặp số khác nhau.'
    },
    {
      id: 'funcs-return',
      group: 'funcs',
      title: 'Hàm có giá trị trả về',
      desc: 'Dùng lệnh return để gửi kết quả từ hàm về nơi gọi. Ví dụ viết hàm trả về số lớn hơn trong hai số được truyền vào.',
      keywords: ['ham', 'gia tri tra ve', 'return', 'int', 'tim max', 'so lon hon', 'timMax', 'tra ve'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int timMax(int a, int b) {',
        '    if (a > b) {',
        '        return a;',
        '    }',
        '    return b;',
        '}',
        '',
        'int main() {',
        '    cout << "So lon hon: " << timMax(12, 25) << endl;',
        '    cout << "So lon hon: " << timMax(40, 18) << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['So lon hon: 25', 'So lon hon: 40'],
      explain: 'Hàm int timMax trả về một số nguyên thông qua return. Giá trị trả về được dùng ngay trong biểu thức cout, nên in ra 25 và 40.'
    },
    {
      id: 'arrays-declare',
      group: 'arrays',
      title: 'Mảng một chiều',
      desc: 'Lưu nhiều phần tử cùng kiểu dữ liệu trong một dãy liên tiếp. Ví dụ khai báo mảng 5 số nguyên và truy cập phần tử theo chỉ số.',
      keywords: ['mang', 'array', 'mang mot chieu', 'khai bao mang', 'phan tu', 'chi so', 'index', 'int a[5]'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int a[5] = {4, 8, 15, 16, 23};',
        '',
        '    cout << "a[0] = " << a[0] << endl;',
        '    cout << "a[2] = " << a[2] << endl;',
        '    cout << "a[4] = " << a[4] << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['a[0] = 4', 'a[2] = 15', 'a[4] = 23'],
      explain: 'Mảng một chiều lưu nhiều phần tử cùng kiểu. Chỉ số bắt đầu từ 0 nên mảng 5 phần tử có chỉ số từ 0 đến 4, tương ứng các giá trị 4, 8, 15, 16, 23.'
    },
    {
      id: 'arrays-loop',
      group: 'arrays',
      title: 'Duyệt mảng bằng vòng lặp',
      desc: 'Dùng vòng lặp for để đi qua từng phần tử của mảng. Ví dụ cộng dồn toàn bộ phần tử và in ra tổng của mảng.',
      keywords: ['mang', 'array', 'duyet mang', 'for', 'vong lap', 'tong phan tu', 'tinh tong', 'cong don'],
      code: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int a[5] = {3, 7, 2, 8, 5};',
        '    int tong = 0;',
        '',
        '    for (int i = 0; i < 5; i++) {',
        '        tong += a[i];',
        '    }',
        '',
        '    cout << "Tong = " << tong << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: ['Tong = 25'],
      explain: 'Vòng lặp for duyệt lần lượt a[0] đến a[4] và cộng dồn vào biến tong. Điều kiện i < 5 giúp không truy cập vượt ra ngoài mảng.'
    },
    {
      id: 'arrays-string',
      group: 'arrays',
      title: 'Chuỗi string',
      desc: 'Khai báo và xử lý chuỗi ký tự bằng kiểu string. Ví dụ đọc cả dòng họ tên gồm khoảng trắng, in lời chào và đếm ký tự.',
      keywords: ['string', 'chuoi', 'getline', 'nhap chuoi', 'length', 'ho ten', 'ky tu', 'nhap va hien thi'],
      code: [
        '#include <iostream>',
        '#include <string>',
        'using namespace std;',
        '',
        'int main() {',
        '    string hoTen;',
        '    cout << "Nhap ho ten: ";',
        '    getline(cin, hoTen);',
        '',
        '    cout << "Xin chao, " << hoTen << "!" << endl;',
        '    cout << "Chuoi co " << hoTen.length() << " ky tu." << endl;',
        '    return 0;',
        '}'
      ].join('\n'),
      demo: [
        { prompt: 'Nhap ho ten: ', input: 'Nguyen Van An' },
        'Xin chao, Nguyen Van An!',
        'Chuoi co 13 ky tu.'
      ],
      explain: 'getline đọc cả dòng kể cả khoảng trắng, khác với cin >> chỉ đọc đến khoảng trắng đầu tiên. length() đếm số ký tự trong chuỗi hoTen.'
    }
  ];


  global.CodeSkillQuickRefData = {
    groups: GROUPS,
    cards: CARDS,
    groupById: GROUP_BY_ID
  };
})(window);

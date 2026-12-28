window.CODESKILL_MCQ_BANK = (window.CODESKILL_MCQ_BANK || []).concat([
  {
    "id": "q6-01",
    "chapter": 6,
    "topic": "Khai báo vector",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Vector trong C++ là gì?",
    "options": [
      "Là mảng động, có thể thay đổi số phần tử trong quá trình chạy và cung cấp các phương thức thao tác với phần tử",
      "Là mảng tĩnh có kích thước cố định như mảng thông thường",
      "Là danh sách liên kết không truy cập được theo chỉ số",
      "Là kiểu dữ liệu chỉ dùng để lưu các chuỗi ký tự"
    ],
    "answer": 0,
    "hint": "Vector khắc phục nhược điểm về kích thước cố định của mảng.",
    "explain": "Vector là mảng động: các phần tử lưu ở vị trí kế tiếp nhau trong bộ nhớ, số phần tử thay đổi được và có sẵn nhiều phương thức thao tác."
  },
  {
    "id": "q6-02",
    "chapter": 6,
    "topic": "Khai báo vector",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Để sử dụng vector trong C++, cần khai báo thêm dòng nào?",
    "options": [
      "#include <array>",
      "#include <vector>",
      "#include <list>",
      "#include <cmath>"
    ],
    "answer": 1,
    "hint": "Vector được cung cấp bởi thư viện vector.",
    "explain": "Theo tài liệu, khi sử dụng vector cần khai báo thêm #include <vector>."
  },
  {
    "id": "q6-03",
    "chapter": 6,
    "topic": "Khai báo vector",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Khai báo vector<int> A(5); tạo ra vector A như thế nào?",
    "options": [
      "Vector rỗng, chưa có phần tử nào",
      "Vector có 1 phần tử mang giá trị 5",
      "Vector có 5 phần tử kiểu int",
      "Vector có 4 phần tử kiểu int"
    ],
    "answer": 2,
    "hint": "Số trong ngoặc tròn khi khai báo là số phần tử của vector.",
    "explain": "Cú pháp vector<kiểu> tên(số-phần-tử); nên vector<int> A(5); tạo vector gồm 5 phần tử kiểu int."
  },
  {
    "id": "q6-04",
    "chapter": 6,
    "topic": "Khai báo vector",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Khai báo vector<double> B(4, 2.5); tạo ra vector B như thế nào?",
    "options": [
      "Vector có 4 phần tử, phần tử đầu bằng 4 và các phần tử sau bằng 2.5",
      "Vector có 4 phần tử kiểu double, tất cả đều nhận giá trị 0",
      "Vector có 2 phần tử, mỗi phần tử bằng 4.5",
      "Vector có 4 phần tử kiểu double, tất cả đều nhận giá trị 2.5"
    ],
    "answer": 3,
    "hint": "Cú pháp vector<kiểu> tên(số-phần-tử, giá-trị);",
    "explain": "vector<double> B(4, 2.5); khai báo vector 4 phần tử kiểu double và khởi gán cả 4 phần tử bằng 2.5."
  },
  {
    "id": "q6-05",
    "chapter": 6,
    "topic": "Khai báo vector",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vector<double> B(3, 2.5); và vector<double> C(B);. Phát biểu nào đúng?",
    "options": [
      "C là tham chiếu tới B nên sửa C sẽ sửa luôn B",
      "C là bản sao của B: có 3 phần tử cùng giá trị 2.5 và thay đổi C không ảnh hưởng đến B",
      "C là vector rỗng vì không truyền số phần tử",
      "Chương trình báo lỗi vì không thể khởi tạo vector từ một vector khác"
    ],
    "answer": 1,
    "hint": "Cú pháp vector<kiểu> tên(vector_khác) tạo bản sao của vector khác.",
    "explain": "Theo tài liệu, vector C(B) tạo C là bản sao của vector B (sao chép các phần tử), nên C có 3 phần tử bằng 2.5 và độc lập với B."
  },
  {
    "id": "q6-06",
    "chapter": 6,
    "topic": "Khai báo vector",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Khai báo vector<string> A; tạo ra vector A như thế nào?",
    "options": [
      "Vector A có 1 phần tử kiểu string rỗng",
      "Vector A có 10 phần tử kiểu string",
      "Gây lỗi biên dịch vì thiếu số phần tử",
      "Vector A rỗng, chưa có phần tử nào"
    ],
    "answer": 3,
    "hint": "Khi không truyền số phần tử, vector được tạo rỗng.",
    "explain": "Cú pháp vector<kiểu> tên; khai báo vector chưa có phần tử nào; số phần tử sẽ tăng khi dùng push_back hoặc resize."
  },
  {
    "id": "q6-07",
    "chapter": 6,
    "topic": "Khai báo vector",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<int> v(5, 3);\nv.resize(7);\nv[5] = 4;\nv[6] = 9;\ncout << v.size() << \" \" << v.front() << \" \" << v.back();",
    "options": [
      "5 3 4",
      "7 3 4",
      "7 3 9",
      "7 9 3"
    ],
    "answer": 2,
    "hint": "resize(7) đổi số phần tử thành 7; front là phần tử đầu, back là phần tử cuối.",
    "explain": "v ban đầu gồm 5 phần tử bằng 3; resize(7) tăng thành 7 phần tử; gán v[5] = 4 và v[6] = 9. Vì vậy size = 7, front = 3, back = 9.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v(5, 3);\n    v.resize(7);\n    v[5] = 4;\n    v[6] = 9;\n    cout << v.size() << \" \" << v.front() << \" \" << v.back();\n    return 0;\n}",
      "stdin": "",
      "stdout": "7 3 9"
    }
  },
  {
    "id": "q6-08",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Phương thức size() của vector trả về gì?",
    "options": [
      "Số phần tử hiện có của vector",
      "Số byte mà vector chiếm trong bộ nhớ",
      "Giá trị của phần tử đầu tiên",
      "Giá trị lớn nhất trong vector"
    ],
    "answer": 0,
    "hint": "size nghĩa là kích thước về số lượng phần tử.",
    "explain": "Theo tài liệu, .size() cho biết số phần tử hiện có của vector."
  },
  {
    "id": "q6-09",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Hai phương thức front() và back() của vector lần lượt dùng để làm gì?",
    "options": [
      "Truy nhập phần tử cuối cùng và phần tử đầu tiên của vector",
      "Xóa phần tử đầu tiên và phần tử cuối cùng của vector",
      "Thêm phần tử vào đầu và thêm phần tử vào cuối vector",
      "Truy nhập phần tử đầu tiên và phần tử cuối cùng của vector"
    ],
    "answer": 3,
    "hint": "front là phía trước (đầu), back là phía sau (cuối).",
    "explain": "front() truy nhập phần tử đầu tiên, back() truy nhập phần tử cuối cùng của vector."
  },
  {
    "id": "q6-10",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<int> v;\nv.push_back(2);\nv.push_back(5);\nv.push_back(3);\nv.push_back(8);\nv.push_back(6);\ncout << v.size() << \" \" << v.back();",
    "options": [
      "4 6",
      "5 6",
      "5 8",
      "4 8"
    ],
    "answer": 1,
    "hint": "push_back thêm phần tử vào cuối và làm số phần tử tăng thêm 1.",
    "explain": "push_back(6) thêm 6 vào cuối dãy nên v = {2, 5, 3, 8, 6}; size = 5 và back = 6.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v;\n    v.push_back(2);\n    v.push_back(5);\n    v.push_back(3);\n    v.push_back(8);\n    v.push_back(6);\n    cout << v.size() << \" \" << v.back();\n    return 0;\n}",
      "stdin": "",
      "stdout": "5 6"
    }
  },
  {
    "id": "q6-11",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<int> v;\nv.push_back(2);\nv.push_back(5);\nv.push_back(3);\nv.push_back(8);\nv.push_back(6);\nv.pop_back();\nv.pop_back();\ncout << v.size() << \" \" << v.back();",
    "options": [
      "3 3",
      "5 6",
      "3 5",
      "2 3"
    ],
    "answer": 0,
    "hint": "Mỗi lần pop_back() xóa phần tử cuối cùng và giảm số phần tử đi 1.",
    "explain": "Hai lần pop_back() xóa hai phần tử cuối là 6 và 8, vector còn {2, 5, 3}: size = 3 và back = 3.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v;\n    v.push_back(2);\n    v.push_back(5);\n    v.push_back(3);\n    v.push_back(8);\n    v.push_back(6);\n    v.pop_back();\n    v.pop_back();\n    cout << v.size() << \" \" << v.back();\n    return 0;\n}",
      "stdin": "",
      "stdout": "3 3"
    }
  },
  {
    "id": "q6-12",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<int> v(6);\nv[0] = 2; v[1] = 5; v[2] = 3; v[3] = 8; v[4] = 6; v[5] = 4;\ncout << v.front() << \" \" << v.at(3) << \" \" << v.back();",
    "options": [
      "2 3 4",
      "2 8 6",
      "2 8 4",
      "4 8 2"
    ],
    "answer": 2,
    "hint": "front() là phần tử đầu, at(3) là phần tử ở chỉ số 3, back() là phần tử cuối.",
    "explain": "v = {2, 5, 3, 8, 6, 4}: front() = 2, at(3) = v[3] = 8, back() = 4. Kết quả: 2 8 4.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v(6);\n    v[0] = 2; v[1] = 5; v[2] = 3; v[3] = 8; v[4] = 6; v[5] = 4;\n    cout << v.front() << \" \" << v.at(3) << \" \" << v.back();\n    return 0;\n}",
      "stdin": "",
      "stdout": "2 8 4"
    }
  },
  {
    "id": "q6-13",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<int> v(7);\nv[0] = 2; v[1] = 5; v[2] = 3; v[3] = 8; v[4] = 6; v[5] = 4; v[6] = 10;\nv.resize(4);\ncout << v.size() << \" \" << v.back();",
    "options": [
      "4 10",
      "4 8",
      "7 10",
      "3 8"
    ],
    "answer": 1,
    "hint": "resize(4) làm vector chỉ còn 4 phần tử đầu tiên.",
    "explain": "Trước khi resize, v = {2, 5, 3, 8, 6, 4, 10}; resize(4) giữ lại 4 phần tử đầu: {2, 5, 3, 8}. Vậy size = 4 và back = 8.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v(7);\n    v[0] = 2; v[1] = 5; v[2] = 3; v[3] = 8; v[4] = 6; v[5] = 4; v[6] = 10;\n    v.resize(4);\n    cout << v.size() << \" \" << v.back();\n    return 0;\n}",
      "stdin": "",
      "stdout": "4 8"
    }
  },
  {
    "id": "q6-14",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vector v gồm các phần tử {2, 5, 3, 8}. Thực hiện chèn giá trị 7 vào vị trí pos = 2 (đếm từ 0) bằng phương thức insert. Vector v trở thành dãy nào?",
    "options": [
      "7 2 5 3 8",
      "2 5 3 7 8",
      "2 5 3 8 7",
      "2 5 7 3 8"
    ],
    "answer": 3,
    "hint": "insert(pos, giatri) chèn phần tử vào vị trí pos, các phần tử từ pos trở đi lùi về sau một ô.",
    "explain": "Chèn 7 vào vị trí 2 của dãy 2 5 3 8: hai phần tử đầu giữ nguyên, 7 đứng trước 3 và 8 nên v = {2, 5, 7, 3, 8}.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v(4);\n    v[0] = 2; v[1] = 5; v[2] = 3; v[3] = 8;\n    v.insert(v.begin() + 2, 7);\n    for (int i = 0; i < (int)v.size(); i++)\n        cout << v[i] << \" \";\n    return 0;\n}",
      "stdin": "",
      "stdout": "2 5 7 3 8"
    }
  },
  {
    "id": "q6-15",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vector v = {4, 9, 2, 7, 5}. Thực hiện erase phần tử ở vị trí 1, sau đó erase phần tử ở vị trí 2 của vector mới. Vector còn lại là dãy nào?",
    "options": [
      "4 2 5",
      "4 2 7",
      "4 7 5",
      "4 2 7 5"
    ],
    "answer": 0,
    "hint": "Sau lần erase thứ nhất, các phần tử phía sau dồn lên nên vị trí 2 sau đó là một phần tử khác.",
    "explain": "Xóa vị trí 1 (giá trị 9): v = {4, 2, 7, 5}; xóa tiếp vị trí 2 của vector mới (giá trị 7): v = {4, 2, 5}.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v(5);\n    v[0] = 4; v[1] = 9; v[2] = 2; v[3] = 7; v[4] = 5;\n    v.erase(v.begin() + 1);\n    v.erase(v.begin() + 2);\n    for (int i = 0; i < (int)v.size(); i++)\n        cout << v[i] << \" \";\n    return 0;\n}",
      "stdin": "",
      "stdout": "4 2 5"
    }
  },
  {
    "id": "q6-16",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<int> a, b;\na.push_back(1); a.push_back(2); a.push_back(3);\nb.push_back(7); b.push_back(8); b.push_back(9); b.push_back(10);\na.swap(b);\nb.clear();\ncout << a.size() << \" \" << a.back() << \" \" << b.size();",
    "options": [
      "3 3 0",
      "4 10 3",
      "4 10 0",
      "3 10 4"
    ],
    "answer": 2,
    "hint": "swap() hoán đổi toàn bộ nội dung của hai vector; clear() xóa hết các phần tử.",
    "explain": "a.swap(b) hoán đổi nội dung: a = {7, 8, 9, 10}, b = {1, 2, 3}; sau đó b.clear() xóa hết nên b.size() = 0. Kết quả: 4 10 0.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a, b;\n    a.push_back(1); a.push_back(2); a.push_back(3);\n    b.push_back(7); b.push_back(8); b.push_back(9); b.push_back(10);\n    a.swap(b);\n    b.clear();\n    cout << a.size() << \" \" << a.back() << \" \" << b.size();\n    return 0;\n}",
      "stdin": "",
      "stdout": "4 10 0"
    }
  },
  {
    "id": "q6-17",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Khó",
    "points": 200,
    "question": "Chương trình sau đọc các số nguyên từ bàn phím cho đến khi gặp số 0. Với dữ liệu nhập 4 7 2 5 0, chương trình in ra gì?",
    "code": "vector<int> v;\nint x;\ncin >> x;\nwhile (x != 0) {\n    v.push_back(x);\n    cin >> x;\n}\nint s = 0;\nfor (int i = 0; i < (int)v.size(); i++)\n    s += v[i];\ncout << v.size() << \" \" << s;",
    "options": [
      "5 18",
      "4 18",
      "4 13",
      "3 18"
    ],
    "answer": 1,
    "hint": "Số 0 không được thêm vào vector mà dùng để dừng vòng lặp.",
    "explain": "Các số 4, 7, 2, 5 được push_back vào vector, gặp 0 thì dừng nên vector có 4 phần tử, tổng bằng 18. In ra 4 18.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v;\n    int x;\n    cin >> x;\n    while (x != 0) {\n        v.push_back(x);\n        cin >> x;\n    }\n    int s = 0;\n    for (int i = 0; i < (int)v.size(); i++)\n        s += v[i];\n    cout << v.size() << \" \" << s;\n    return 0;\n}",
      "stdin": "4 7 2 5 0\n",
      "stdout": "4 18"
    }
  },
  {
    "id": "q6-18",
    "chapter": 6,
    "topic": "Phương thức vector",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau xóa mọi phần tử bằng 2 trong vector v rồi tính tổng. Chương trình in ra gì?",
    "code": "vector<int> v;\nv.push_back(5); v.push_back(2); v.push_back(2); v.push_back(8);\nv.push_back(2); v.push_back(9); v.push_back(4);\nfor (int i = 0; i < (int)v.size(); ) {\n    if (v[i] == 2)\n        v.erase(v.begin() + i);\n    else\n        i++;\n}\nint s = 0;\nfor (int i = 0; i < (int)v.size(); i++)\n    s += v[i];\ncout << v.size() << \" \" << s;",
    "options": [
      "5 28",
      "4 24",
      "7 32",
      "4 26"
    ],
    "answer": 3,
    "hint": "Sau khi erase tại vị trí i, phần tử kế tiếp dồn vào vị trí i nên không tăng i.",
    "explain": "v ban đầu {5, 2, 2, 8, 2, 9, 4}; ba phần tử bằng 2 bị xóa, còn {5, 8, 9, 4} gồm 4 phần tử có tổng 26. In ra 4 26.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v;\n    v.push_back(5); v.push_back(2); v.push_back(2); v.push_back(8);\n    v.push_back(2); v.push_back(9); v.push_back(4);\n    for (int i = 0; i < (int)v.size(); ) {\n        if (v[i] == 2)\n            v.erase(v.begin() + i);\n        else\n            i++;\n    }\n    int s = 0;\n    for (int i = 0; i < (int)v.size(); i++)\n        s += v[i];\n    cout << v.size() << \" \" << s;\n    return 0;\n}",
      "stdin": "",
      "stdout": "4 26"
    }
  },
  {
    "id": "q6-19",
    "chapter": 6,
    "topic": "Vector của vector",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Khai báo nào tạo ma trận 3 hàng, 4 cột bằng vector của vector?",
    "options": [
      "vector<vector<int> > a(4, vector<int>(3));",
      "vector<int> a(3, 4);",
      "vector<vector<int> > a[3][4];",
      "vector<vector<int> > a(3, vector<int>(4));"
    ],
    "answer": 3,
    "hint": "Mỗi hàng là một vector<int>; cần 3 hàng, mỗi hàng 4 phần tử.",
    "explain": "vector<vector<int> > a(3, vector<int>(4)); tạo vector gồm 3 phần tử, mỗi phần tử là vector<int> có 4 phần tử, tương đương mảng int a[3][4]."
  },
  {
    "id": "q6-20",
    "chapter": 6,
    "topic": "Vector của vector",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<vector<int> > a(2, vector<int>(3, 1));\na[1][2] = 5;\nint s = 0;\nfor (int i = 0; i < 2; i++)\n    for (int j = 0; j < 3; j++)\n        s += a[i][j];\ncout << s;",
    "options": [
      "10",
      "6",
      "15",
      "9"
    ],
    "answer": 0,
    "hint": "Tất cả 6 phần tử ban đầu bằng 1; một phần tử được đổi thành 5.",
    "explain": "a gồm 2 hàng, 3 cột, tất cả bằng 1 (tổng 6); gán a[1][2] = 5 thay cho giá trị 1 nên tổng tăng thêm 4 thành 10.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<vector<int> > a(2, vector<int>(3, 1));\n    a[1][2] = 5;\n    int s = 0;\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 3; j++)\n            s += a[i][j];\n    cout << s;\n    return 0;\n}",
      "stdin": "",
      "stdout": "10"
    }
  },
  {
    "id": "q6-21",
    "chapter": 6,
    "topic": "Vector của vector",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<vector<int> > a;\nfor (int i = 0; i < 3; i++) {\n    vector<int> row;\n    for (int j = 0; j < 3; j++)\n        row.push_back(i + j);\n    a.push_back(row);\n}\ncout << a.size() << \" \" << a[2].size() << \" \" << a[2][1] + a[1][2];",
    "options": [
      "3 6 3",
      "3 3 3",
      "3 3 6",
      "9 3 6"
    ],
    "answer": 2,
    "hint": "a.push_back(row) thêm mỗi vector hàng vào a; giá trị phần tử là i + j.",
    "explain": "a gồm 3 hàng, mỗi hàng 3 phần tử: a[2][1] = 2 + 1 = 3 và a[1][2] = 1 + 2 = 3 nên tổng bằng 6. Kết quả: 3 3 6.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<vector<int> > a;\n    for (int i = 0; i < 3; i++) {\n        vector<int> row;\n        for (int j = 0; j < 3; j++)\n            row.push_back(i + j);\n        a.push_back(row);\n    }\n    cout << a.size() << \" \" << a[2].size() << \" \" << a[2][1] + a[1][2];\n    return 0;\n}",
      "stdin": "",
      "stdout": "3 3 6"
    }
  },
  {
    "id": "q6-22",
    "chapter": 6,
    "topic": "Vector của vector",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "vector<vector<int> > a(3, vector<int>(3, 0));\nfor (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++)\n        a[i][j] = i * 3 + j + 1;\nint s = 0;\nfor (int i = 0; i < 3; i++)\n    s += a[i][i];\ncout << s;",
    "options": [
      "9",
      "15",
      "12",
      "45"
    ],
    "answer": 1,
    "hint": "Điền thử các hàng: 1 2 3 / 4 5 6 / 7 8 9 rồi lấy a[0][0], a[1][1], a[2][2].",
    "explain": "Ma trận 3×3 được điền lần lượt 1..9 theo hàng; đường chéo chính gồm a[0][0] = 1, a[1][1] = 5, a[2][2] = 9 nên tổng bằng 15.",
    "verify": {
      "code": "#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<vector<int> > a(3, vector<int>(3, 0));\n    for (int i = 0; i < 3; i++)\n        for (int j = 0; j < 3; j++)\n            a[i][j] = i * 3 + j + 1;\n    int s = 0;\n    for (int i = 0; i < 3; i++)\n        s += a[i][i];\n    cout << s;\n    return 0;\n}",
      "stdin": "",
      "stdout": "15"
    }
  }
]);

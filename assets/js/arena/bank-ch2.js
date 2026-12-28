window.CODESKILL_MCQ_BANK = (window.CODESKILL_MCQ_BANK || []).concat([
  {
    "id": "q2-01",
    "chapter": 2,
    "topic": "Tổng quan C++",
    "difficulty": "Dễ",
    "points": 100,
    "question": "C++ được phát triển bởi ai?",
    "options": [
      "Dennis Ritchie",
      "James Gosling",
      "Bjarne Stroustrup",
      "Guido van Rossum"
    ],
    "answer": 2,
    "hint": "Tác giả phát triển C++ tại Bell Labs từ năm 1979 như phần mở rộng của C.",
    "explain": "C++ do Bjarne Stroustrup phát triển tại Bell Labs từ năm 1979 như một phần mở rộng của ngôn ngữ C; đến năm 1998 C++ được ISO chuẩn hóa."
  },
  {
    "id": "q2-02",
    "chapter": 2,
    "topic": "Tổng quan C++",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Tên các tệp mã nguồn C++ thường có dạng nào?",
    "options": [
      "*.txt",
      "*.cpp",
      "*.exe",
      "*.obj"
    ],
    "answer": 1,
    "hint": "Đây là tệp được viết bằng trình soạn thảo (Editor) trước khi biên dịch.",
    "explain": "Editor dùng để viết mã nguồn, tên các tệp mã nguồn có dạng *.cpp; sau khi Compiler dịch ra tệp OBJ và Linker liên kết mới tạo ra tệp .exe."
  },
  {
    "id": "q2-03",
    "chapter": 2,
    "topic": "Tổng quan C++",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cách viết chú thích nhiều dòng trong C++ là?",
    "options": [
      "Đặt nội dung chú thích giữa /* và */",
      "Bắt đầu dòng bằng //",
      "Đặt nội dung chú thích giữa <!-- và -->",
      "Bắt đầu dòng bằng dấu #"
    ],
    "answer": 0,
    "hint": "// dùng cho chú thích một dòng; còn chú thích nhiều dòng có cặp ký hiệu mở và đóng.",
    "explain": "Chú thích một dòng dùng //, chú thích nhiều dòng dùng /* và */. Chú thích không ảnh hưởng đến kết quả thực thi của chương trình."
  },
  {
    "id": "q2-04",
    "chapter": 2,
    "topic": "Tổng quan C++",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Định danh nào sau đây là hợp lệ trong C++?",
    "options": [
      "2tong",
      "tong 2",
      "int",
      "_tong2"
    ],
    "answer": 3,
    "hint": "Định danh bắt đầu bằng chữ cái hoặc dấu gạch dưới, không chứa khoảng trống và không trùng từ khóa.",
    "explain": "Định danh phải bắt đầu bằng chữ cái (a..z, A..Z) hoặc dấu _, chỉ chứa chữ cái, chữ số, dấu _, không trùng từ khóa. Vì vậy _tong2 hợp lệ; 2tong bắt đầu bằng chữ số, tong 2 có khoảng trống, int là từ khóa."
  },
  {
    "id": "q2-05",
    "chapter": 2,
    "topic": "Tổng quan C++",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Quy trình tạo và chạy một chương trình C++ trên máy tính được mô tả đúng là?",
    "options": [
      "Editor (soạn mã nguồn .cpp) -> Compiler -> chạy trực tiếp mã nguồn .cpp, không cần tạo tệp .exe",
      "Editor (soạn mã nguồn .cpp) -> Linker (liên kết) -> Compiler (dịch ra tệp OBJ) -> chạy thử tệp .exe",
      "Compiler (dịch mã nguồn) -> Editor (soạn mã nguồn .cpp) -> Linker (liên kết tạo .exe) -> chạy thử tệp .exe",
      "Editor (soạn mã nguồn .cpp) -> Compiler (dịch ra tệp OBJ) -> Linker (liên kết tạo .exe) -> chạy thử tệp .exe"
    ],
    "answer": 3,
    "hint": "Mã nguồn phải được dịch ra tệp OBJ trước, rồi các tệp OBJ mới được liên kết thành tệp .exe.",
    "explain": "Editor viết và sửa mã nguồn .cpp; Compiler dịch mã nguồn ra tệp OBJ; Linker liên kết các tệp OBJ tạo ra tệp .exe; sau đó chạy thử chương trình vừa dịch xong."
  },
  {
    "id": "q2-06",
    "chapter": 2,
    "topic": "Tổng quan C++",
    "difficulty": "Khó",
    "points": 200,
    "question": "Phát biểu nào sau đây đúng về C/C++ so với Java, Python?",
    "options": [
      "C/C++ không cần biên dịch trước mà được dịch từng dòng lệnh khi đang chạy",
      "C/C++ là ngôn ngữ biên dịch (compiled) nên có hiệu suất hơn hẳn ngôn ngữ thông dịch (interpreted)",
      "C/C++ chỉ được hiểu và chạy trực tiếp bởi trình duyệt web",
      "C/C++ là ngôn ngữ thông dịch (interpreted) nên chậm hơn Java, Python"
    ],
    "answer": 1,
    "hint": "Mã nguồn được dịch toàn bộ thành tệp thực thi (.exe) trước khi chạy.",
    "explain": "Tài liệu nêu: C và C++ có hiệu suất hơn hẳn Java hay Python vì C/C++ là ngôn ngữ lập trình biên dịch (compiled programming language) chứ không phải ngôn ngữ thông dịch (interpreted programming language)."
  },
  {
    "id": "q2-07",
    "chapter": 2,
    "topic": "Tổng quan C++",
    "difficulty": "Khó",
    "points": 200,
    "question": "Phát biểu nào sau đây SAI về chương trình C++?",
    "options": [
      "Hàm main là hàm đặc biệt, được gọi đầu tiên khi chương trình chạy.",
      "Câu lệnh trong C++ kết thúc bằng dấu chấm phẩy.",
      "Chú thích không ảnh hưởng đến kết quả thực thi của chương trình.",
      "Chương trình bắt đầu thực hiện từ hàm đầu tiên được định nghĩa trong tệp mã nguồn."
    ],
    "answer": 3,
    "hint": "Hãy nhớ vai trò đặc biệt của hàm main() trong chương trình.",
    "explain": "Chương trình C++ luôn bắt đầu thực hiện từ hàm main() (hàm đặc biệt được gọi đầu tiên khi chương trình chạy), không phải từ hàm được định nghĩa đầu tiên trong tệp."
  },
  {
    "id": "q2-08",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Theo bảng các kiểu dữ liệu cơ sở, kiểu int có kích thước bao nhiêu byte?",
    "options": [
      "8 byte",
      "1 byte",
      "2 byte",
      "4 byte"
    ],
    "answer": 3,
    "hint": "Lớn hơn short int (2 byte) và nhỏ hơn double (8 byte).",
    "explain": "Trong bảng kiểu dữ liệu: char 1 byte, short int 2 byte, int (và long int) 4 byte, float 4 byte, double 8 byte, bool 1 byte."
  },
  {
    "id": "q2-09",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Theo bảng kiểu dữ liệu, kiểu char (1 byte, có dấu) có miền giá trị nào?",
    "options": [
      "0 đến 255",
      "-32768 đến 32767",
      "0 đến 127",
      "-128 đến 127"
    ],
    "answer": 3,
    "hint": "Kiểu char 1 byte có dấu, dùng 1 bit cho dấu nên chỉ có 128 giá trị âm và 127 giá trị dương.",
    "explain": "Bảng kiểu dữ liệu nêu char có kích thước 1 byte, miền giá trị -128 đến 127."
  },
  {
    "id": "q2-10",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Kiểu bool có kích thước và giá trị như thế nào?",
    "options": [
      "1 byte, chỉ nhận true hoặc false",
      "2 byte, nhận true, false hoặc số thực",
      "1 byte, nhận mọi số nguyên",
      "4 byte, chỉ nhận true hoặc false"
    ],
    "answer": 0,
    "hint": "Đây là kiểu dữ liệu logic.",
    "explain": "Kiểu bool dùng cho giá trị logic, kích thước 1 byte, chỉ nhận true hoặc false."
  },
  {
    "id": "q2-11",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Theo bảng kiểu dữ liệu, kiểu int (4 byte, có dấu) có miền giá trị nào?",
    "options": [
      "0 đến 4,294,967,295",
      "-2,147,483,648 đến 2,147,483,647",
      "-128 đến 127",
      "-32,768 đến 32,767"
    ],
    "answer": 1,
    "hint": "Kiểu int 4 byte có dấu có miền giá trị khoảng -2 tỉ đến +2 tỉ.",
    "explain": "Bảng kiểu dữ liệu nêu int (4 byte, số nguyên có dấu) có miền giá trị -2,147,483,648 đến 2,147,483,647."
  },
  {
    "id": "q2-12",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int soLuong = 10.5;\ncout << soLuong;",
    "options": [
      "10.5",
      "11",
      "10",
      "0"
    ],
    "answer": 2,
    "hint": "Biến kiểu int chỉ lưu được phần nguyên; giá trị gán phải phù hợp với kiểu dữ liệu khai báo.",
    "explain": "Gán 10.5 vào biến int thì phần thập phân bị cắt, biến soLuong chỉ nhận giá trị 10.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int soLuong = 10.5;\n    cout << soLuong;\n    return 0;\n}",
      "stdin": "",
      "stdout": "10"
    }
  },
  {
    "id": "q2-13",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau sai ở đâu?",
    "code": "int main(){\n    int a = 5;\n    if (a > 0)\n    {\n        int c = a + 1;\n    }\n    cout << c;\n    return 0;\n}",
    "options": [
      "Biến c phải có kiểu double mới in ra được.",
      "Biến c được khai báo bên trong khối lệnh if nên không thể sử dụng ở ngoài khối (lỗi phạm vi).",
      "Không được phép khai báo biến bên trong khối lệnh if.",
      "Biến a chưa được khởi tạo giá trị trước khi sử dụng."
    ],
    "answer": 1,
    "hint": "Mỗi biến chỉ sử dụng được trong phạm vi khối lệnh nơi nó được khai báo.",
    "explain": "Biến c được khai báo trong khối if nên chỉ có phạm vi bên trong khối đó; lệnh cout << c; ở ngoài khối không nhìn thấy c nên chương trình báo lỗi."
  },
  {
    "id": "q2-14",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra ký tự nào?",
    "code": "char c = 65;\ncout << c;",
    "options": [
      "B",
      "65",
      "A",
      "a"
    ],
    "answer": 2,
    "hint": "Biến char lưu mã ký tự; mã 65 trong bảng ASCII ứng với chữ cái hoa đầu tiên.",
    "explain": "Biến char lưu mã ký tự; mã ASCII 65 tương ứng với ký tự 'A', nên cout in ra A.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    char c = 65;\n    cout << c;\n    return 0;\n}",
      "stdin": "",
      "stdout": "A"
    }
  },
  {
    "id": "q2-15",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau (đã có #include <iomanip>) in ra màn hình gì?",
    "code": "double x = 7 / 2;\ncout << fixed << setprecision(1) << x;",
    "options": [
      "3.50",
      "3.0",
      "3.5",
      "3"
    ],
    "answer": 1,
    "hint": "7 và 2 đều là số nguyên nên phép chia 7 / 2 được thực hiện theo kiểu chia nguyên trước khi gán cho x.",
    "explain": "7 / 2 là chia nguyên (hai toán hạng int) nên được 3; sau đó 3 mới được gán vào double x thành 3.0, in với 1 chữ số thập phân là 3.0.",
    "verify": {
      "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\n    double x = 7 / 2;\n    cout << fixed << setprecision(1) << x;\n    return 0;\n}",
      "stdin": "",
      "stdout": "3.0"
    }
  },
  {
    "id": "q2-16",
    "chapter": 2,
    "topic": "Biến & kiểu dữ liệu",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra màn hình gì?",
    "code": "int a = 10;\ndouble b = 4;\ncout << a / b;",
    "options": [
      "2.50",
      "4",
      "2.5",
      "2"
    ],
    "answer": 2,
    "hint": "Trong phép chia có một toán hạng kiểu double, toán hạng còn lại cũng được chuyển sang double.",
    "explain": "Vì b có kiểu double nên a được chuyển thành số thực khi chia: 10 / 4.0 = 2.5.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10;\n    double b = 4;\n    cout << a / b;\n    return 0;\n}",
      "stdin": "",
      "stdout": "2.5"
    }
  },
  {
    "id": "q2-17",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cách khai báo hằng số bằng từ khóa tiền xử lý #define nào sau đây đúng cú pháp?",
    "options": [
      "#define PI; 3.14",
      "#define PI = 3.14;",
      "#define PI = 3.14",
      "#define PI 3.14"
    ],
    "answer": 3,
    "hint": "Với #define, giữa tên hằng và giá trị chỉ cách nhau khoảng trắng, không có dấu = và không có dấu ;.",
    "explain": "Cú pháp: #define TEN_HANG_SO giatri, không có dấu = và không có dấu ;."
  },
  {
    "id": "q2-18",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Câu lệnh nào khai báo hằng số bằng const đúng cú pháp?",
    "options": [
      "const double PI == 3.14;",
      "const double PI = 3.14",
      "const double PI = 3.14;",
      "const PI = 3.14;"
    ],
    "answer": 2,
    "hint": "Cú pháp: const kieu_du_lieu TEN_HANG_SO = giatri; và câu lệnh phải kết thúc bằng dấu ;.",
    "explain": "Cú pháp khai báo hằng bằng const là: const kieu_du_lieu TEN_HANG_SO = giatri;"
  },
  {
    "id": "q2-19",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Biểu thức nào sau đây KHÔNG hợp lệ trong C++?",
    "options": [
      "10 % 4",
      "7 % 2",
      "4 % 3.0",
      "4 % 3"
    ],
    "answer": 2,
    "hint": "Toán tử % lấy số dư của phép chia, chỉ áp dụng cho số nguyên.",
    "explain": "Toán tử % chỉ dùng cho số nguyên nên 4 % 3.0 bị lỗi (tài liệu ghi rõ: e = 4 % 3.0; //Lỗi)."
  },
  {
    "id": "q2-20",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "cout << ((5 == 5) && (3 > 6));",
    "options": [
      "0",
      "2",
      "-1",
      "1"
    ],
    "answer": 0,
    "hint": "Toán tử && chỉ trả về true khi cả hai toán hạng đều true.",
    "explain": "5 == 5 là true, 3 > 6 là false; true && false trả về false nên cout in ra 0.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << ((5 == 5) && (3 > 6));\n    return 0;\n}",
      "stdin": "",
      "stdout": "0"
    }
  },
  {
    "id": "q2-21",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong C++, toán tử nào dùng để so sánh bằng hai giá trị?",
    "options": [
      "==",
      "=",
      "!=",
      "=>"
    ],
    "answer": 0,
    "hint": "Dấu = là toán tử gán, không phải toán tử so sánh.",
    "explain": "Toán tử quan hệ == so sánh bằng hai giá trị; dấu = là toán tử gán; != là so sánh khác."
  },
  {
    "id": "q2-22",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int a = 10, b = 5;\nint c = a * ++b;\ncout << c;",
    "options": [
      "55",
      "56",
      "50",
      "60"
    ],
    "answer": 3,
    "hint": "++b là dạng tiền tố: giá trị của b được tăng trước khi dùng.",
    "explain": "++b tăng b từ 5 lên 6 trước khi nhân, nên c = 10 * 6 = 60.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10, b = 5;\n    int c = a * ++b;\n    cout << c;\n    return 0;\n}",
      "stdin": "",
      "stdout": "60"
    }
  },
  {
    "id": "q2-23",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int a = 10, b = 5;\nint c = a * b++;\ncout << c;",
    "options": [
      "55",
      "51",
      "50",
      "60"
    ],
    "answer": 2,
    "hint": "b++ là dạng hậu tố: giá trị cũ của b được dùng trước, sau đó b mới tăng.",
    "explain": "b++ dùng giá trị cũ b = 5 để nhân trước (c = 10 * 5 = 50), sau đó b mới tăng lên 6.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10, b = 5;\n    int c = a * b++;\n    cout << c;\n    return 0;\n}",
      "stdin": "",
      "stdout": "50"
    }
  },
  {
    "id": "q2-24",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra màn hình kết quả gì?",
    "code": "int a, b;\na = 10;\nb = 4;\na = b;\nb += a;\na *= 7;\ncout << a << \" \" << b;",
    "options": [
      "28 8",
      "70 14",
      "70 8",
      "28 12"
    ],
    "answer": 0,
    "hint": "Thực hiện lần lượt từng câu lệnh và cập nhật giá trị a, b sau mỗi bước.",
    "explain": "a = b nên a = 4; b += a nên b = 4 + 4 = 8; a *= 7 nên a = 4 * 7 = 28; in ra 28 8.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    a = 10;\n    b = 4;\n    a = b;\n    b += a;\n    a *= 7;\n    cout << a << \" \" << b;\n    return 0;\n}",
      "stdin": "",
      "stdout": "28 8"
    }
  },
  {
    "id": "q2-25",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int a = 5, b = 9;\ncout << ((a > b) ? a : b);",
    "options": [
      "9",
      "5",
      "1",
      "0"
    ],
    "answer": 0,
    "hint": "Toán tử ba ngôi trả về biểu thức 1 nếu điều kiện đúng, ngược lại trả về biểu thức 2.",
    "explain": "a > b (5 > 9) là false nên toán tử ba ngôi trả về biểu thức thứ hai là b = 9.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 5, b = 9;\n    cout << ((a > b) ? a : b);\n    return 0;\n}",
      "stdin": "",
      "stdout": "9"
    }
  },
  {
    "id": "q2-26",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra màn hình kết quả gì?",
    "code": "int x = 6 & 3;\nint y = 6 | 3;\nint z = 6 ^ 3;\ncout << x << \" \" << y << \" \" << z;",
    "options": [
      "2 7 3",
      "2 7 5",
      "3 7 5",
      "2 3 5"
    ],
    "answer": 1,
    "hint": "Đổi 6 và 3 sang nhị phân (110 và 011) rồi thực hiện AND, OR, XOR từng cặp bit.",
    "explain": "6 = 110(2), 3 = 011(2): 6 & 3 = 010(2) = 2; 6 | 3 = 111(2) = 7; 6 ^ 3 = 101(2) = 5.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x = 6 & 3;\n    int y = 6 | 3;\n    int z = 6 ^ 3;\n    cout << x << \" \" << y << \" \" << z;\n    return 0;\n}",
      "stdin": "",
      "stdout": "2 7 5"
    }
  },
  {
    "id": "q2-27",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int a = 3, b = 4, c = 5;\nint d = a + b * c % 4;\ncout << d;",
    "options": [
      "3",
      "23",
      "0",
      "15"
    ],
    "answer": 0,
    "hint": "Nhân và chia lấy dư cùng mức ưu tiên, tính từ trái sang phải, sau đó mới đến cộng.",
    "explain": "4 * 5 = 20; 20 % 4 = 0; sau đó 3 + 0 = 3.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 3, b = 4, c = 5;\n    int d = a + b * c % 4;\n    cout << d;\n    return 0;\n}",
      "stdin": "",
      "stdout": "3"
    }
  },
  {
    "id": "q2-28",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int x = 5 & 3 == 1;\ncout << x;",
    "options": [
      "5",
      "0",
      "3",
      "1"
    ],
    "answer": 1,
    "hint": "Trong bảng độ ưu tiên, toán tử so sánh == đứng trước toán tử & (AND bit).",
    "explain": "== có độ ưu tiên cao hơn &: 3 == 1 cho 0, sau đó 5 & 0 = 0.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x = 5 & 3 == 1;\n    cout << x;\n    return 0;\n}",
      "stdin": "",
      "stdout": "0"
    }
  },
  {
    "id": "q2-29",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int x = 17;\nx /= 4;\nx %= 3;\nx += 2;\ncout << x;",
    "options": [
      "1",
      "3",
      "5",
      "4"
    ],
    "answer": 1,
    "hint": "Thực hiện lần lượt các phép gán mở rộng, nhớ rằng x /= 4 là chia nguyên.",
    "explain": "x /= 4: 17 / 4 = 4; x %= 3: 4 % 3 = 1; x += 2: 1 + 2 = 3.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x = 17;\n    x /= 4;\n    x %= 3;\n    x += 2;\n    cout << x;\n    return 0;\n}",
      "stdin": "",
      "stdout": "3"
    }
  },
  {
    "id": "q2-30",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int a = 4, b = 2;\ncout << (a > b ? a + b : a - b) * 2;",
    "options": [
      "8",
      "12",
      "6",
      "4"
    ],
    "answer": 1,
    "hint": "Tính giá trị biểu thức ba ngôi trong ngoặc trước, rồi mới nhân với 2.",
    "explain": "a > b đúng (4 > 2) nên biểu thức ba ngôi trả về a + b = 6; sau đó 6 * 2 = 12.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 4, b = 2;\n    cout << (a > b ? a + b : a - b) * 2;\n    return 0;\n}",
      "stdin": "",
      "stdout": "12"
    }
  },
  {
    "id": "q2-31",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau có vấn đề gì?",
    "code": "const int MAX = 10;\nMAX = 20;",
    "options": [
      "Lỗi vì thiếu từ khóa static trước const.",
      "Lỗi vì MAX là hằng số, không thể gán giá trị mới sau khi đã khai báo.",
      "Chạy bình thường và MAX nhận giá trị 20.",
      "Lỗi vì hằng số chỉ được khai báo bằng #define, không được dùng const."
    ],
    "answer": 1,
    "hint": "Hằng số có giá trị không đổi trong suốt chương trình và phải xác định ngay khi khai báo.",
    "explain": "Hằng số có giá trị không đổi và phải xác định ngay khi khai báo; câu lệnh MAX = 20; cố thay đổi giá trị hằng nên không hợp lệ."
  },
  {
    "id": "q2-32",
    "chapter": 2,
    "topic": "Hằng & toán tử",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "int x = 3;\ncout << (x << 2) + (x >> 1);",
    "options": [
      "6",
      "14",
      "13",
      "7"
    ],
    "answer": 2,
    "hint": "<< dịch bit sang trái (nhân với lũy thừa của 2), >> dịch bit sang phải (chia cho lũy thừa của 2).",
    "explain": "3 << 2 = 3 * 4 = 12; 3 >> 1 = 1; tổng là 12 + 1 = 13.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x = 3;\n    cout << (x << 2) + (x >> 1);\n    return 0;\n}",
      "stdin": "",
      "stdout": "13"
    }
  },
  {
    "id": "q2-33",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Khi dùng cin >> để nhập dữ liệu, chương trình nhập cho đến khi gặp ký tự nào?",
    "options": [
      "Phím Space, phím Tab hoặc phím xuống dòng",
      "Chỉ khi gặp dấu chấm phẩy",
      "Chỉ khi gặp dấu ngoặc kép",
      "Chỉ khi gặp phím xuống dòng"
    ],
    "answer": 0,
    "hint": "Nhập nhiều biến trên một lệnh, các giá trị cách nhau bởi ít nhất một dấu cách.",
    "explain": "Tài liệu nêu: cin nhập cho đến khi phím xuống dòng, phím Tab hoặc phím Space được gõ."
  },
  {
    "id": "q2-34",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Dễ",
    "points": 100,
    "question": "endl trong câu lệnh cout dùng để làm gì?",
    "options": [
      "Xóa toàn bộ màn hình",
      "Kết thúc chương trình ngay lập tức",
      "Xuống dòng, thêm dòng mới",
      "Nhập dữ liệu từ bàn phím"
    ],
    "answer": 2,
    "hint": "endl được dùng khi muốn kết thúc dòng hiện tại và chuyển sang dòng mới.",
    "explain": "endl dùng để xuống dòng khi xuất dữ liệu; ngoài ra có thể dùng \"\\n\" trong xâu ký tự để xuống dòng."
  },
  {
    "id": "q2-35",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Để sử dụng cin và cout cần khai báo thư viện nào?",
    "options": [
      "#include <string>",
      "#include <cmath>",
      "#include <iostream>",
      "#include <iomanip>"
    ],
    "answer": 2,
    "hint": "Thư viện này định nghĩa các đối tượng cin, cout; sau đó cần using namespace std;",
    "explain": "Thư viện iostream định nghĩa các đối tượng cin, cout; khi dùng phải khai báo using namespace std; (hoặc ghi rõ std::cin, std::cout)."
  },
  {
    "id": "q2-36",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Muốn nhập họ tên đầy đủ có khoảng trắng (ví dụ 'Nguyen Van An') vào biến string, cách nào đúng?",
    "options": [
      "Dùng getline(cin, hoten); và khai báo #include <cmath>",
      "Dùng cout << hoten; và khai báo #include <string>",
      "Dùng getline(cin, hoten); và khai báo #include <string>",
      "Dùng cin >> hoten; và khai báo #include <iostream>"
    ],
    "answer": 2,
    "hint": "Toán tử >> dừng lại khi gặp khoảng trắng nên chỉ đọc được một từ.",
    "explain": "Toán tử >> nhập xâu cho đến khi gặp khoảng trống nên chỉ nhập được một từ; muốn nhập cả dòng phải dùng hàm getline(cin, tenbien) trong thư viện string."
  },
  {
    "id": "q2-37",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau in ra kết quả gì khi người dùng nhập 8 5 rồi nhấn Enter?",
    "code": "int x, y;\ncin >> x >> y;\ncout << x + y;",
    "options": [
      "13",
      "8 5",
      "40",
      "85"
    ],
    "answer": 0,
    "hint": "cin >> x >> y đọc lần lượt hai số nguyên cách nhau bởi dấu cách.",
    "explain": "cin >> x >> y đọc x = 8 và y = 5, sau đó in tổng x + y = 13.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x, y;\n    cin >> x >> y;\n    cout << x + y;\n    return 0;\n}",
      "stdin": "8 5\n",
      "stdout": "13"
    }
  },
  {
    "id": "q2-38",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Người dùng nhập 3.14 cho chương trình sau. Chương trình in ra giá trị nào?",
    "code": "int x;\ncin >> x;\ncout << x;",
    "options": [
      "3",
      "0",
      "4",
      "3.14"
    ],
    "answer": 0,
    "hint": "Biến x có kiểu int; nhập sai kiểu dữ liệu chương trình không báo lỗi nhưng cho giá trị không đúng.",
    "explain": "Biến x kiểu int nên khi nhập 3.14 chương trình chỉ nhận phần nguyên 3 (tài liệu ví dụ nhập 3.14 vào int x được x = 3).",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x;\n    cin >> x;\n    cout << x;\n    return 0;\n}",
      "stdin": "3.14\n",
      "stdout": "3"
    }
  },
  {
    "id": "q2-39",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Khó",
    "points": 200,
    "question": "Người dùng nhập dòng 2 8 rồi nhấn Enter. Chương trình sau in ra kết quả gì?",
    "code": "int x, y;\ncin >> x;\ncin >> y;\ncout << x << \" \" << y;",
    "options": [
      "2",
      "2 8",
      "0 0",
      "2 0"
    ],
    "answer": 1,
    "hint": "Giá trị nhập dư so với số biến của lệnh cin trước sẽ được lưu vào bộ đệm cho lần nhập sau.",
    "explain": "Lần nhập đầu đọc x = 2; giá trị 8 còn lại được lưu trong bộ đệm nên lần cin >> y; sau tự động gán y = 8.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x, y;\n    cin >> x;\n    cin >> y;\n    cout << x << \" \" << y;\n    return 0;\n}",
      "stdin": "2 8\n",
      "stdout": "2 8"
    }
  },
  {
    "id": "q2-40",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Khó",
    "points": 200,
    "question": "Với hai biến nguyên x, y đã khai báo, câu lệnh nào sau đây KHÔNG đúng cú pháp?",
    "code": "int x, y;",
    "options": [
      "cin >> x >> y;",
      "cin >> x;",
      "cout << x;",
      "cin >> x, y;"
    ],
    "answer": 3,
    "hint": "Muốn nhập nhiều biến phải nối tiếp các toán tử >>, không ngăn cách bằng dấu phẩy.",
    "explain": "Cú pháp đúng là cin >> x >> y; (hoặc dùng hai lệnh cin riêng). Viết cin >> x, y; là sai cú pháp, tương tự lỗi cin >> x,y; mà tài liệu đã nêu."
  },
  {
    "id": "q2-41",
    "chapter": 2,
    "topic": "Nhập xuất",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra màn hình kết quả gì?",
    "code": "cout << 1 << 2 << \" \" << 3 + 4;",
    "options": [
      "123 34",
      "123 7",
      "12 7",
      "3 7"
    ],
    "answer": 1,
    "hint": "Toán tử << nối lần lượt từng giá trị ra màn hình; với cout nó là phép xuất chứ không phải phép dịch bit.",
    "explain": "cout xuất lần lượt 1 rồi 2 liền nhau thành 123, sau đó dấu cách và giá trị 3 + 4 = 7.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << 1 << 2 << \" \" << 3 + 4;\n    return 0;\n}",
      "stdin": "",
      "stdout": "123 7"
    }
  },
  {
    "id": "q2-42",
    "chapter": 2,
    "topic": "Thư viện cmath & iomanip",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Để dùng các hàm sqrt, pow, ceil, floor cần khai báo thư viện nào?",
    "options": [
      "#include <iostream>",
      "#include <iomanip>",
      "#include <string>",
      "#include <cmath>"
    ],
    "answer": 3,
    "hint": "Đây là thư viện chứa các hàm toán học.",
    "explain": "Các hàm toán học như sqrt, pow, ceil, floor, exp, log... được khai báo trong thư viện <cmath>."
  },
  {
    "id": "q2-43",
    "chapter": 2,
    "topic": "Thư viện cmath & iomanip",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Đoạn code sau (đã có #include <cmath>) in ra màn hình giá trị nào?",
    "code": "cout << sqrt(16.0);",
    "options": [
      "2",
      "4",
      "8",
      "256"
    ],
    "answer": 1,
    "hint": "sqrt(x) tính căn bậc hai của x.",
    "explain": "sqrt(16.0) là căn bậc hai của 16, bằng 4.",
    "verify": {
      "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    cout << sqrt(16.0);\n    return 0;\n}",
      "stdin": "",
      "stdout": "4"
    }
  },
  {
    "id": "q2-44",
    "chapter": 2,
    "topic": "Thư viện cmath & iomanip",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau (đã có #include <cmath>) in ra màn hình kết quả gì?",
    "code": "cout << ceil(4.2) << \" \" << floor(4.8);",
    "options": [
      "4 4",
      "5 4",
      "5 5",
      "4 5"
    ],
    "answer": 1,
    "hint": "ceil làm tròn lên, floor làm tròn xuống.",
    "explain": "ceil(4.2) trả về số nguyên nhỏ nhất không nhỏ hơn 4.2 nên bằng 5; floor(4.8) trả về số nguyên lớn nhất không lớn hơn 4.8 nên bằng 4.",
    "verify": {
      "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    cout << ceil(4.2) << \" \" << floor(4.8);\n    return 0;\n}",
      "stdin": "",
      "stdout": "5 4"
    }
  },
  {
    "id": "q2-45",
    "chapter": 2,
    "topic": "Thư viện cmath & iomanip",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau (đã có #include <cmath>) in ra màn hình giá trị nào?",
    "code": "cout << pow(2, 3) + sqrt(9.0);",
    "options": [
      "10",
      "14",
      "8",
      "11"
    ],
    "answer": 3,
    "hint": "pow(x, y) tính x^y, còn sqrt(9.0) bằng 3.",
    "explain": "pow(2, 3) = 2^3 = 8; sqrt(9.0) = 3; tổng là 8 + 3 = 11.",
    "verify": {
      "code": "#include <iostream>\n#include <cmath>\nusing namespace std;\nint main() {\n    cout << pow(2, 3) + sqrt(9.0);\n    return 0;\n}",
      "stdin": "",
      "stdout": "11"
    }
  },
  {
    "id": "q2-46",
    "chapter": 2,
    "topic": "Thư viện cmath & iomanip",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau (đã có #include <iomanip>) in ra màn hình kết quả gì?",
    "code": "double x = 3.14159;\ncout << fixed << setprecision(2) << x;",
    "options": [
      "3.14",
      "3.1",
      "3.14159",
      "3.142"
    ],
    "answer": 0,
    "hint": "fixed kết hợp setprecision(n) in số thực với đúng n chữ số sau dấu chấm thập phân (có làm tròn).",
    "explain": "setprecision(2) cùng fixed in số thực với 2 chữ số sau dấu chấm thập phân: 3.14159 được làm tròn thành 3.14.",
    "verify": {
      "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\n    double x = 3.14159;\n    cout << fixed << setprecision(2) << x;\n    return 0;\n}",
      "stdin": "",
      "stdout": "3.14"
    }
  },
  {
    "id": "q2-47",
    "chapter": 2,
    "topic": "Thư viện cmath & iomanip",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau (đã có #include <iomanip>) in ra màn hình kết quả gì?",
    "code": "cout << fixed << setprecision(3) << 2.0 / 3;",
    "options": [
      "0.667",
      "0.666",
      "0.67",
      "0.6666"
    ],
    "answer": 0,
    "hint": "2.0 / 3 là phép chia số thực, kết quả được in với 3 chữ số sau dấu chấm và làm tròn.",
    "explain": "2.0 / 3 = 0.66666...; với setprecision(3), chữ số thứ tư là 6 nên làm tròn lên thành 0.667.",
    "verify": {
      "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\n    cout << fixed << setprecision(3) << 2.0 / 3;\n    return 0;\n}",
      "stdin": "",
      "stdout": "0.667"
    }
  },
  {
    "id": "q2-48",
    "chapter": 2,
    "topic": "Thư viện cmath & iomanip",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau (đã có #include <iomanip>) in ra màn hình kết quả gì?",
    "code": "cout << \"[\" << setw(5) << 42 << \"]\";",
    "options": [
      "[   42]",
      "[42]",
      "[42   ]",
      "[00042]"
    ],
    "answer": 0,
    "hint": "setw(n) quy định độ rộng n ký tự cho lần xuất ngay sau nó; mặc định dữ liệu được căn lề phải.",
    "explain": "setw(5) dành độ rộng 5 ký tự cho giá trị 42; mặc định căn lề phải nên có 3 dấu cách phía trước: [   42].",
    "verify": {
      "code": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main() {\n    cout << \"[\" << setw(5) << 42 << \"]\";\n    return 0;\n}",
      "stdin": "",
      "stdout": "[   42]"
    }
  },
  {
    "id": "q2-49",
    "chapter": 2,
    "topic": "Hàm",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong C++, kiểu trả về void của hàm có nghĩa là gì?",
    "options": [
      "Hàm trả về một số nguyên",
      "Hàm trả về một xâu ký tự rỗng",
      "Hàm không trả về giá trị nào",
      "Hàm không được phép nhận tham số"
    ],
    "answer": 2,
    "hint": "void là kiểu dữ liệu không định kiểu.",
    "explain": "Kiểu void là kiểu không định kiểu: hàm khai báo void không trả về dữ liệu; trong C++ hàm như vậy tương đương thủ tục ở ngôn ngữ khác."
  },
  {
    "id": "q2-50",
    "chapter": 2,
    "topic": "Hàm",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Dòng nào sau đây là nguyên mẫu (prototype) của hàm bp nhận một tham số int và trả về int?",
    "options": [
      "int bp(int x);",
      "bp(int x);",
      "int bp(int x) return;",
      "int bp(int x) { return x * x; }"
    ],
    "answer": 0,
    "hint": "Nguyên mẫu hàm chỉ gồm dòng đầu hàm và kết thúc bằng dấu chấm phẩy, không có thân hàm.",
    "explain": "Nguyên mẫu hàm khai báo kiểu trả về, tên hàm, danh sách tham số và kết thúc bằng dấu ; (không có thân hàm trong cặp ngoặc nhọn)."
  },
  {
    "id": "q2-51",
    "chapter": 2,
    "topic": "Hàm",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho hàm int tinh(int a, int b). Khi gọi tinh(x, 3), các tham số a, b và các giá trị x, 3 lần lượt được gọi là gì?",
    "options": [
      "Cả a, b, x, 3 đều là tham số hình thức",
      "a, b là biến toàn cục; x, 3 là biến cục bộ",
      "a, b là tham số thực sự; x, 3 là tham số hình thức",
      "a, b là tham số hình thức; x, 3 là tham số thực sự"
    ],
    "answer": 3,
    "hint": "Tham số khai báo trong dòng đầu hàm khác với giá trị được truyền vào khi gọi hàm.",
    "explain": "Các tham số khai báo trong dòng đầu hàm là tham số hình thức; các giá trị truyền vào khi gọi hàm là tham số thực sự và phải đúng kiểu với tham số hình thức tương ứng."
  },
  {
    "id": "q2-52",
    "chapter": 2,
    "topic": "Hàm",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau in ra màn hình giá trị nào?",
    "code": "int fun(int x){\n    x++;\n    return x;\n}\nint main(){\n    cout << fun(fun(fun(3)));\n    return 0;\n}",
    "options": [
      "3",
      "4",
      "6",
      "5"
    ],
    "answer": 2,
    "hint": "Tính từ trong ra ngoài: mỗi lần gọi fun(3) trả về 4, rồi lấy 4 gọi tiếp...",
    "explain": "fun(3) trả về 4; fun(4) trả về 5; fun(5) trả về 6, nên chương trình in ra 6.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint fun(int x) {\n    x++;\n    return x;\n}\nint main() {\n    cout << fun(fun(fun(3)));\n    return 0;\n}",
      "stdin": "",
      "stdout": "6"
    }
  },
  {
    "id": "q2-53",
    "chapter": 2,
    "topic": "Hàm",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau in ra màn hình giá trị nào?",
    "code": "void tang(int x){\n    x = x + 1;\n}\nint main(){\n    int a = 5;\n    tang(a);\n    cout << a;\n    return 0;\n}",
    "options": [
      "6",
      "0",
      "4",
      "5"
    ],
    "answer": 3,
    "hint": "Tham số hình thức x nhận bản sao giá trị của a; thay đổi x bên trong hàm không ảnh hưởng đến a.",
    "explain": "Truyền theo giá trị: x chỉ là bản sao của a, tăng x trong hàm không làm thay đổi a, nên a vẫn là 5.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nvoid tang(int x) {\n    x = x + 1;\n}\nint main() {\n    int a = 5;\n    tang(a);\n    cout << a;\n    return 0;\n}",
      "stdin": "",
      "stdout": "5"
    }
  },
  {
    "id": "q2-54",
    "chapter": 2,
    "topic": "Hàm",
    "difficulty": "Khó",
    "points": 200,
    "question": "Kiểu dữ liệu trả về của hàm trong C++ KHÔNG được là kiểu nào?",
    "options": [
      "Kiểu double",
      "Kiểu void",
      "Kiểu int",
      "Kiểu mảng"
    ],
    "answer": 3,
    "hint": "Tài liệu nêu kiểu trả về có thể là kiểu có sẵn hoặc kiểu do người dùng định nghĩa, trừ một loại kiểu.",
    "explain": "Tài liệu nêu kiểu trả về của hàm có thể là kiểu dữ liệu bất kì (có sẵn hoặc do người dùng định nghĩa) nhưng không được là kiểu dữ liệu mảng; nếu không khai báo, trình dịch ngầm hiểu là int."
  },
  {
    "id": "q2-55",
    "chapter": 2,
    "topic": "Hàm",
    "difficulty": "Khó",
    "points": 200,
    "question": "Chương trình sau in ra màn hình giá trị nào?",
    "code": "int bp(int x){\n    return x * x;\n}\nint main(){\n    cout << bp(3) + bp(2) * 2;\n    return 0;\n}",
    "options": [
      "25",
      "49",
      "17",
      "13"
    ],
    "answer": 2,
    "hint": "Tính giá trị các lời gọi hàm trước, sau đó áp dụng đúng thứ tự ưu tiên: nhân trước, cộng sau.",
    "explain": "bp(3) = 9, bp(2) = 4; phép nhân ưu tiên hơn phép cộng nên 9 + 4 * 2 = 17.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint bp(int x) {\n    return x * x;\n}\nint main() {\n    cout << bp(3) + bp(2) * 2;\n    return 0;\n}",
      "stdin": "",
      "stdout": "17"
    }
  }
]);

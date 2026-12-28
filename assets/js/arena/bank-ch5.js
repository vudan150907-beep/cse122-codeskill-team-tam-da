window.CODESKILL_MCQ_BANK = (window.CODESKILL_MCQ_BANK || []).concat([
  {
    "id": "q5-01",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cú pháp khai báo mảng một chiều gồm 50 phần tử kiểu số nguyên trong C++ là gì?",
    "options": [
      "int A(50);",
      "int A[50];",
      "int A{50};",
      "int[50] A;"
    ],
    "answer": 1,
    "hint": "Khai báo mảng dùng cặp ngoặc vuông đặt sau tên mảng.",
    "explain": "Cú pháp là Kiểu_dữ_liệu Tên_mảng[Kích_thước]; nên int A[50]; khai báo mảng 50 số nguyên."
  },
  {
    "id": "q5-02",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho khai báo int A[10];. Phần tử đầu tiên và phần tử cuối cùng của mảng được truy cập bằng chỉ số nào?",
    "options": [
      "A[1] và A[10]",
      "A[0] và A[10]",
      "A[0] và A[9]",
      "A[1] và A[9]"
    ],
    "answer": 2,
    "hint": "C++ đánh chỉ số các phần tử trong mảng bắt đầu từ 0.",
    "explain": "Mảng A[10] có 10 phần tử nên chỉ số hợp lệ từ 0 đến 9: phần tử đầu là A[0], phần tử cuối là A[9]."
  },
  {
    "id": "q5-03",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho khai báo int A[10]; (giả sử kiểu int chiếm 4 byte). Kích thước của mảng A trong bộ nhớ là bao nhiêu?",
    "options": [
      "40 byte",
      "10 byte",
      "14 byte",
      "80 byte"
    ],
    "answer": 0,
    "hint": "Kích thước mảng = kích thước một phần tử × số phần tử.",
    "explain": "Mảng có 10 phần tử, mỗi phần tử 4 byte nên kích thước là 10 × 4 = 40 byte."
  },
  {
    "id": "q5-04",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho khai báo int A[5] = {2, 4};. Các phần tử còn lại của mảng A nhận giá trị nào?",
    "options": [
      "A[2], A[3], A[4] nhận giá trị ngẫu nhiên",
      "A[2], A[3], A[4] đều nhận giá trị 1",
      "A[2], A[3], A[4] đều nhận giá trị 4 (giá trị khởi tạo cuối cùng)",
      "A[2], A[3], A[4] đều nhận giá trị 0"
    ],
    "answer": 3,
    "hint": "Khi số giá trị khởi tạo ít hơn số phần tử, các phần tử còn lại được khởi tạo bằng 0.",
    "explain": "Theo quy tắc khởi tạo mảng, nếu số giá trị khởi tạo nhỏ hơn kích thước mảng thì các phần tử còn lại được khởi tạo giá trị 0."
  },
  {
    "id": "q5-05",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong C++, nếu khai báo int A[3]; rồi truy cập A[5] thì điều gì xảy ra?",
    "options": [
      "Chương trình báo lỗi biên dịch vì A[5] nằm ngoài mảng",
      "Chương trình luôn in ra giá trị 0",
      "Chương trình không báo lỗi vì C++ không kiểm tra vượt quá giới hạn của mảng khi truy cập",
      "Chương trình dừng ngay khi chạy và báo lỗi truy cập bộ nhớ"
    ],
    "answer": 2,
    "hint": "C++ không kiểm tra giới hạn của mảng khi truy cập.",
    "explain": "C++ không kiểm tra vượt quá giới hạn mảng, nên A[5] không gây lỗi biên dịch nhưng truy cập vùng nhớ ngoài mảng (giá trị không xác định)."
  },
  {
    "id": "q5-06",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Đoạn code sau in ra gì?",
    "code": "int a[4] = {1, 4, 6, 2};\nint b[6] = {5};\ncout << a[1] << \" \" << b[0] << \" \" << b[4];",
    "options": [
      "4 5 5",
      "4 5 0",
      "1 5 0",
      "4 0 0"
    ],
    "answer": 1,
    "hint": "Mảng khởi tạo ít giá trị hơn kích thước thì các phần tử còn lại bằng 0.",
    "explain": "a[1] = 4; b[6] = {5} nên b[0] = 5 và b[1]..b[5] bằng 0, do đó b[4] = 0. Kết quả in ra: 4 5 0.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a[4] = {1, 4, 6, 2};\n    int b[6] = {5};\n    cout << a[1] << \" \" << b[0] << \" \" << b[4];\n    return 0;\n}",
      "stdin": "",
      "stdout": "4 5 0"
    }
  },
  {
    "id": "q5-07",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra gì?",
    "code": "int A[5] = {2, 4, 6, 8, 10};\nint s = 0;\nfor (int i = 0; i < 5; i += 2)\n    s += A[i];\ncout << s;",
    "options": [
      "18",
      "12",
      "20",
      "30"
    ],
    "answer": 0,
    "hint": "Chú ý biến i tăng thêm 2 sau mỗi lần lặp.",
    "explain": "i nhận các giá trị 0, 2, 4 nên s = A[0] + A[2] + A[4] = 2 + 6 + 10 = 18.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[5] = {2, 4, 6, 8, 10};\n    int s = 0;\n    for (int i = 0; i < 5; i += 2)\n        s += A[i];\n    cout << s;\n    return 0;\n}",
      "stdin": "",
      "stdout": "18"
    }
  },
  {
    "id": "q5-08",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra gì?",
    "code": "int A[6] = {4, 9, 2, 9, 7, 1};\nint maxVal = A[0], pos = 0;\nfor (int i = 1; i < 6; i++)\n    if (A[i] > maxVal) {\n        maxVal = A[i];\n        pos = i;\n    }\ncout << maxVal << \" \" << pos;",
    "options": [
      "9 3",
      "9 0",
      "7 4",
      "9 1"
    ],
    "answer": 3,
    "hint": "Chỉ cập nhật vị trí khi gặp giá trị lớn hơn hẳn giá trị đang giữ.",
    "explain": "Giá trị lớn nhất là 9. Vì điều kiện dùng dấu > (chặt) nên khi gặp A[3] = 9 bằng maxVal thì không cập nhật, vị trí được giữ là 1.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[6] = {4, 9, 2, 9, 7, 1};\n    int maxVal = A[0], pos = 0;\n    for (int i = 1; i < 6; i++)\n        if (A[i] > maxVal) {\n            maxVal = A[i];\n            pos = i;\n        }\n    cout << maxVal << \" \" << pos;\n    return 0;\n}",
      "stdin": "",
      "stdout": "9 1"
    }
  },
  {
    "id": "q5-09",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code nào nhập đúng giá trị cho toàn bộ 10 phần tử của mảng int Table[10];?",
    "options": [
      "for (int i = 0; i <= 10; i++) cin >> Table[i];",
      "for (int i = 0; i < 10; i++) cin >> Table[i];",
      "for (int i = 1; i < 10; i++) cin >> Table[i];",
      "cin >> Table;"
    ],
    "answer": 1,
    "hint": "Chỉ số hợp lệ của mảng 10 phần tử là từ 0 đến 9.",
    "explain": "Vòng lặp phải duyệt i từ 0 đến 9 (i < 10) để nhập đủ 10 phần tử; i <= 10 sẽ truy cập vượt biên, còn i từ 1 sẽ bỏ sót Table[0]."
  },
  {
    "id": "q5-10",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Khó",
    "points": 200,
    "question": "Chương trình sau in ra gì?",
    "code": "#include <iostream>\nusing namespace std;\n#define WIDTH 5\n#define HEIGHT 3\nint main() {\n    int A[HEIGHT * WIDTH];\n    for (int n = 0; n < HEIGHT; n++)\n        for (int m = 0; m < WIDTH; m++)\n            A[n * WIDTH + m] = (n + 1) * (m + 1);\n    int s = 0;\n    for (int m = 0; m < WIDTH; m++)\n        s += A[2 * WIDTH + m];\n    cout << s;\n    return 0;\n}",
    "options": [
      "30",
      "33",
      "45",
      "55"
    ],
    "answer": 2,
    "hint": "Tính A[n * WIDTH + m] = (n + 1) * (m + 1) rồi lấy riêng hàng n = 2.",
    "explain": "Các phần tử A[2 * 5 + m] ứng với n = 2 có giá trị (2 + 1) * (m + 1) = 3, 6, 9, 12, 15; tổng bằng 45.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n#define WIDTH 5\n#define HEIGHT 3\nint main() {\n    int A[HEIGHT * WIDTH];\n    for (int n = 0; n < HEIGHT; n++)\n        for (int m = 0; m < WIDTH; m++)\n            A[n * WIDTH + m] = (n + 1) * (m + 1);\n    int s = 0;\n    for (int m = 0; m < WIDTH; m++)\n        s += A[2 * WIDTH + m];\n    cout << s;\n    return 0;\n}",
      "stdin": "",
      "stdout": "45"
    }
  },
  {
    "id": "q5-11",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "int A[6] = {5, 2, 8, 2, 9, 4};\nint max1 = A[0], max2 = A[0];\nfor (int i = 1; i < 6; i++) {\n    if (A[i] > max1)\n        max1 = A[i];\n    else if (A[i] > max2)\n        max2 = A[i];\n}\ncout << max1 << \" \" << max2;",
    "options": [
      "9 5",
      "9 8",
      "9 2",
      "8 5"
    ],
    "answer": 0,
    "hint": "Nhánh else if chỉ chạy khi phần tử hiện tại không lớn hơn max1.",
    "explain": "max1 là giá trị lớn nhất (9). Nhánh else if chỉ xét các phần tử không vượt được max1 tại thời điểm đó, nên max2 dừng ở A[0] = 5.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[6] = {5, 2, 8, 2, 9, 4};\n    int max1 = A[0], max2 = A[0];\n    for (int i = 1; i < 6; i++) {\n        if (A[i] > max1)\n            max1 = A[i];\n        else if (A[i] > max2)\n            max2 = A[i];\n    }\n    cout << max1 << \" \" << max2;\n    return 0;\n}",
      "stdin": "",
      "stdout": "9 5"
    }
  },
  {
    "id": "q5-12",
    "chapter": 5,
    "topic": "Mảng một chiều",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "int A[5] = {1, 2, 3, 4, 5};\nint s = 0;\nfor (int i = 0; i < 5; i++)\n    for (int j = i; j < 5; j++)\n        s += A[j];\ncout << s;",
    "options": [
      "15",
      "45",
      "50",
      "55"
    ],
    "answer": 3,
    "hint": "Liệt kê tổng của vòng trong ứng với từng giá trị i = 0, 1, 2, 3, 4.",
    "explain": "Với mỗi i, vòng trong cộng A[i] + ... + A[4]: 15 + 14 + 12 + 9 + 5 = 55.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[5] = {1, 2, 3, 4, 5};\n    int s = 0;\n    for (int i = 0; i < 5; i++)\n        for (int j = i; j < 5; j++)\n            s += A[j];\n    cout << s;\n    return 0;\n}",
      "stdin": "",
      "stdout": "55"
    }
  },
  {
    "id": "q5-13",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Khai báo int t[3][4]; tạo ra mảng có bao nhiêu phần tử kiểu int?",
    "options": [
      "7 phần tử",
      "3 phần tử",
      "12 phần tử",
      "4 phần tử"
    ],
    "answer": 2,
    "hint": "Mảng hai chiều có Chiều_1 × Chiều_2 phần tử.",
    "explain": "int t[3][4] gồm 3 hàng và 4 cột nên có 3 × 4 = 12 phần tử."
  },
  {
    "id": "q5-14",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho int A[3][4];. Phần tử ở hàng có chỉ số 1, cột có chỉ số 2 được truy cập bằng cách viết nào?",
    "options": [
      "A[1][2]",
      "A[2][1]",
      "A[1][3]",
      "A[0][2]"
    ],
    "answer": 0,
    "hint": "Chỉ số hàng đứng trước, chỉ số cột đứng sau và đều bắt đầu từ 0.",
    "explain": "Cú pháp là Tên_mảng[hàng][cột] với chỉ số bắt đầu từ 0, nên hàng 1 cột 2 là A[1][2]."
  },
  {
    "id": "q5-15",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Đoạn code sau in ra gì?",
    "code": "int B[2][3] = { {1, 2, 3}, {4, 5, 6} };\ncout << B[1][2] << \" \" << B[0][1];",
    "options": [
      "5 2",
      "6 3",
      "3 6",
      "6 2"
    ],
    "answer": 3,
    "hint": "Hàng 0 là {1, 2, 3}, hàng 1 là {4, 5, 6}.",
    "explain": "B[1][2] là phần tử hàng 1 cột 2 bằng 6; B[0][1] là phần tử hàng 0 cột 1 bằng 2.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int B[2][3] = { {1, 2, 3}, {4, 5, 6} };\n    cout << B[1][2] << \" \" << B[0][1];\n    return 0;\n}",
      "stdin": "",
      "stdout": "6 2"
    }
  },
  {
    "id": "q5-16",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Đoạn code sau in ra gì?",
    "code": "int A[3][4] = { {1}, {4, 5} };\ncout << A[1][1] << \" \" << A[0][2] << \" \" << A[2][3];",
    "options": [
      "5 1 4",
      "5 0 0",
      "5 4 1",
      "4 5 0"
    ],
    "answer": 1,
    "hint": "Các phần tử không có giá trị khởi tạo được đặt bằng 0.",
    "explain": "Hàng 0 chỉ có A[0][0] = 1, hàng 1 có A[1][0] = 4 và A[1][1] = 5; các phần tử không được khởi tạo đều bằng 0.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[3][4] = { {1}, {4, 5} };\n    cout << A[1][1] << \" \" << A[0][2] << \" \" << A[2][3];\n    return 0;\n}",
      "stdin": "",
      "stdout": "5 0 0"
    }
  },
  {
    "id": "q5-17",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra gì?",
    "code": "int A[2][2] = {{1, 2}, {3, 4}};\nint B[2][2] = {{5, 6}, {7, 8}};\nint C[2][2];\nfor (int i = 0; i < 2; i++)\n    for (int j = 0; j < 2; j++)\n        C[i][j] = A[i][j] + B[i][j];\ncout << C[0][1] << \" \" << C[1][0];",
    "options": [
      "10 8",
      "6 12",
      "8 10",
      "8 12"
    ],
    "answer": 2,
    "hint": "Cộng theo từng vị trí: C[i][j] = A[i][j] + B[i][j].",
    "explain": "C = A + B = {{6, 8}, {10, 12}}, nên C[0][1] = 8 và C[1][0] = 10.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[2][2] = {{1, 2}, {3, 4}};\n    int B[2][2] = {{5, 6}, {7, 8}};\n    int C[2][2];\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 2; j++)\n            C[i][j] = A[i][j] + B[i][j];\n    cout << C[0][1] << \" \" << C[1][0];\n    return 0;\n}",
      "stdin": "",
      "stdout": "8 10"
    }
  },
  {
    "id": "q5-18",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Muốn cộng hai ma trận A và B theo từng phần tử tương ứng (C[i][j] = A[i][j] + B[i][j]) thì cần điều kiện gì?",
    "options": [
      "Chỉ cần A và B cùng số hàng",
      "A và B phải cùng kích thước (cùng số hàng và cùng số cột)",
      "Chỉ cần A và B cùng số cột",
      "Luôn cộng được với hai ma trận bất kỳ, không cần điều kiện"
    ],
    "answer": 1,
    "hint": "Mỗi ô của C cần một ô tương ứng ở cả A và B.",
    "explain": "Phép cộng ma trận C = A + B thực hiện theo từng vị trí nên hai ma trận phải cùng số hàng và cùng số cột."
  },
  {
    "id": "q5-19",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Nhân ma trận A gồm 2 hàng, 3 cột với ma trận B gồm 3 hàng, 2 cột thì ma trận tích C = A × B có kích thước bao nhiêu?",
    "options": [
      "3 hàng, 3 cột",
      "2 hàng, 3 cột",
      "3 hàng, 2 cột",
      "2 hàng, 2 cột"
    ],
    "answer": 3,
    "hint": "Số cột của A phải bằng số hàng của B; C có số hàng của A và số cột của B.",
    "explain": "A kích thước 2×3, B kích thước 3×2: số cột A = số hàng B = 3 nên nhân được và C có kích thước 2×2."
  },
  {
    "id": "q5-20",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "int A[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\nint s = 0;\nfor (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++)\n        if (i <= j)\n            s += A[i][j];\ncout << s;",
    "options": [
      "26",
      "19",
      "27",
      "34"
    ],
    "answer": 0,
    "hint": "i <= j tương ứng phần nằm phía trên và trên đường chéo chính (tam giác trên).",
    "explain": "Các phần tử có i <= j gồm 1, 2, 3, 5, 6, 9; tổng bằng 26 (phần i > j có tổng 19).",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n    int s = 0;\n    for (int i = 0; i < 3; i++)\n        for (int j = 0; j < 3; j++)\n            if (i <= j)\n                s += A[i][j];\n    cout << s;\n    return 0;\n}",
      "stdin": "",
      "stdout": "26"
    }
  },
  {
    "id": "q5-21",
    "chapter": 5,
    "topic": "Mảng hai chiều",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau in ra gì?",
    "code": "int A[2][3] = {{1, 2, 3}, {4, 5, 6}};\nint B[3][2] = {{1, 0}, {0, 1}, {1, 1}};\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 2; j++) {\n        int s = 0;\n        for (int k = 0; k < 3; k++)\n            s += A[i][k] * B[k][j];\n        cout << s << \" \";\n    }\n}",
    "options": [
      "4 5 10 12",
      "4 5 10 11",
      "4 6 9 11",
      "5 4 11 10"
    ],
    "answer": 1,
    "hint": "C[i][j] = tổng theo k của A[i][k] * B[k][j].",
    "explain": "C[0][0] = 1*1 + 2*0 + 3*1 = 4; C[0][1] = 1*0 + 2*1 + 3*1 = 5; C[1][0] = 4*1 + 5*0 + 6*1 = 10; C[1][1] = 4*0 + 5*1 + 6*1 = 11.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int B[3][2] = {{1, 0}, {0, 1}, {1, 1}};\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++) {\n            int s = 0;\n            for (int k = 0; k < 3; k++)\n                s += A[i][k] * B[k][j];\n            cout << s << \" \";\n        }\n    }\n    return 0;\n}",
      "stdin": "",
      "stdout": "4 5 10 11"
    }
  },
  {
    "id": "q5-22",
    "chapter": 5,
    "topic": "Truyền mảng vào hàm",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong khai báo hàm void hienThi(const int a[], int n), từ khóa const có tác dụng gì?",
    "options": [
      "Bắt buộc mảng phải được sắp xếp trước khi truyền vào hàm",
      "Ngăn ngừa việc thay đổi giá trị các phần tử của mảng bên trong hàm",
      "Cho phép hàm trả về giá trị kiểu int",
      "Tự động sao chép mảng ra một bản riêng để hàm làm việc"
    ],
    "answer": 1,
    "hint": "const đặt trước tham số mảng nhằm bảo vệ dữ liệu của mảng.",
    "explain": "Đặt const trước tham số mảng giúp hàm chỉ được đọc, không được phép thay đổi giá trị các phần tử của mảng truyền vào."
  },
  {
    "id": "q5-23",
    "chapter": 5,
    "topic": "Truyền mảng vào hàm",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Khi truyền một mảng vào hàm (ví dụ void nhap(int a[], int n)), bản chất của việc truyền là gì?",
    "options": [
      "Truyền theo kiểu tham chiếu: hàm thao tác trên chính mảng gốc nên thay đổi bên trong hàm ảnh hưởng đến mảng sau khi gọi",
      "Truyền theo giá trị: hàm nhận một bản sao nên mảng gốc không đổi",
      "Mảng không thể truyền vào hàm, chỉ truyền được từng phần tử",
      "Mảng được sao chép rồi trả về một mảng mới sau khi hàm kết thúc"
    ],
    "answer": 0,
    "hint": "Truyền mảng vào hàm có bản chất truyền tham chiếu cho biến mảng.",
    "explain": "Theo tài liệu, truyền mảng vào hàm có bản chất truyền tham chiếu, do đó hàm có thể nhập hoặc sửa trực tiếp trên mảng gốc."
  },
  {
    "id": "q5-24",
    "chapter": 5,
    "topic": "Truyền mảng vào hàm",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Chương trình sau in ra gì?",
    "code": "void tang(int a[], int n) {\n    for (int i = 0; i < n; i++)\n        a[i] += 2;\n}\nint main() {\n    int A[3] = {1, 2, 3};\n    tang(A, 3);\n    cout << A[0] << \" \" << A[2];\n    return 0;\n}",
    "options": [
      "1 3",
      "3 4",
      "3 5",
      "5 7"
    ],
    "answer": 2,
    "hint": "Hàm nhận mảng theo tham chiếu nên mảng A bị thay đổi sau khi gọi hàm.",
    "explain": "Hàm tang cộng thêm 2 vào từng phần tử của mảng gốc: A = {3, 4, 5}, nên A[0] = 3 và A[2] = 5.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nvoid tang(int a[], int n) {\n    for (int i = 0; i < n; i++)\n        a[i] += 2;\n}\nint main() {\n    int A[3] = {1, 2, 3};\n    tang(A, 3);\n    cout << A[0] << \" \" << A[2];\n    return 0;\n}",
      "stdin": "",
      "stdout": "3 5"
    }
  },
  {
    "id": "q5-25",
    "chapter": 5,
    "topic": "Truyền mảng vào hàm",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau in ra gì?",
    "code": "int tong(const int a[], int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[i];\n    return s;\n}\nint main() {\n    int A[5] = {1, 2, 3, 4, 5};\n    cout << tong(A, 3) + tong(A, 5);\n    return 0;\n}",
    "options": [
      "15",
      "21",
      "6",
      "45"
    ],
    "answer": 1,
    "hint": "Tham số n quyết định hàm chỉ cộng bao nhiêu phần tử đầu tiên.",
    "explain": "tong(A, 3) = 1 + 2 + 3 = 6; tong(A, 5) = 1 + 2 + 3 + 4 + 5 = 15; in ra 6 + 15 = 21.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint tong(const int a[], int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += a[i];\n    return s;\n}\nint main() {\n    int A[5] = {1, 2, 3, 4, 5};\n    cout << tong(A, 3) + tong(A, 5);\n    return 0;\n}",
      "stdin": "",
      "stdout": "21"
    }
  },
  {
    "id": "q5-26",
    "chapter": 5,
    "topic": "Truyền mảng vào hàm",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho hàm void sua(const int a[], int n) { for (int i = 0; i < n; i++) a[i] = 0; }. Khi biên dịch chương trình sẽ xảy ra điều gì?",
    "options": [
      "Lỗi biên dịch vì không được phép gán/thay đổi phần tử của mảng const",
      "Chương trình biên dịch và chạy đúng, đặt mọi phần tử của mảng bằng 0",
      "Chương trình chỉ cảnh báo rồi vẫn đặt mọi phần tử bằng 0",
      "Chương trình biên dịch được nhưng khi chạy mới báo lỗi"
    ],
    "answer": 0,
    "hint": "Mảng const chỉ được đọc, mọi phép gán vào phần tử của nó đều không hợp lệ.",
    "explain": "Tham số const int a[] chỉ cho phép đọc; phép gán a[i] = 0 làm thay đổi dữ liệu const nên trình biên dịch báo lỗi."
  },
  {
    "id": "q5-27",
    "chapter": 5,
    "topic": "Truyền mảng vào hàm",
    "difficulty": "Khó",
    "points": 200,
    "question": "Chương trình sau in ra gì?",
    "code": "void doiCho(int a[], int i, int j) {\n    int t = a[i];\n    a[i] = a[j];\n    a[j] = t;\n}\nint main() {\n    int A[5] = {2, 5, 1, 4, 3};\n    for (int i = 0; i < 5; i++)\n        if (A[i] % 2 == 0)\n            doiCho(A, i, 0);\n    for (int i = 0; i < 5; i++)\n        cout << A[i];\n    return 0;\n}",
    "options": [
      "25143",
      "45143",
      "45132",
      "45123"
    ],
    "answer": 3,
    "hint": "Theo dõi giá trị mảng A sau từng lần gọi doiCho.",
    "explain": "i = 0: A[0] = 2 chẵn, đổi A[0] với chính nó; i = 3: A[3] = 4 chẵn, đổi A[3] và A[0] được A = {4, 5, 1, 2, 3}; các phần tử còn lại là số lẻ nên không đổi. In ra 45123.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nvoid doiCho(int a[], int i, int j) {\n    int t = a[i];\n    a[i] = a[j];\n    a[j] = t;\n}\nint main() {\n    int A[5] = {2, 5, 1, 4, 3};\n    for (int i = 0; i < 5; i++)\n        if (A[i] % 2 == 0)\n            doiCho(A, i, 0);\n    for (int i = 0; i < 5; i++)\n        cout << A[i];\n    return 0;\n}",
      "stdin": "",
      "stdout": "45123"
    }
  },
  {
    "id": "q5-28",
    "chapter": 5,
    "topic": "Truyền mảng vào hàm",
    "difficulty": "Khó",
    "points": 200,
    "question": "Chương trình sau in ra gì?",
    "code": "int demLonHon(const int a[], int n, int x) {\n    int d = 0;\n    for (int i = 0; i < n; i++)\n        if (a[i] > x)\n            d++;\n    return d;\n}\nint main() {\n    int A[6] = {4, 9, 2, 7, 5, 8};\n    cout << demLonHon(A, 6, 5) << \" \" << demLonHon(A, 4, 4);\n    return 0;\n}",
    "options": [
      "3 3",
      "2 3",
      "3 2",
      "4 2"
    ],
    "answer": 2,
    "hint": "Lần gọi thứ hai chỉ xét 4 phần tử đầu và so sánh với 4.",
    "explain": "demLonHon(A, 6, 5) đếm các số lớn hơn 5 trong cả mảng: 9, 7, 8 được 3; demLonHon(A, 4, 4) chỉ xét A[0..3] = {4, 9, 2, 7}, các số lớn hơn 4 là 9, 7 được 2.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint demLonHon(const int a[], int n, int x) {\n    int d = 0;\n    for (int i = 0; i < n; i++)\n        if (a[i] > x)\n            d++;\n    return d;\n}\nint main() {\n    int A[6] = {4, 9, 2, 7, 5, 8};\n    cout << demLonHon(A, 6, 5) << \" \" << demLonHon(A, 4, 4);\n    return 0;\n}",
      "stdin": "",
      "stdout": "3 2"
    }
  },
  {
    "id": "q5-29",
    "chapter": 5,
    "topic": "Tìm kiếm",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Hàm tìm kiếm tuần tự (Linear Search) trong tài liệu trả về giá trị nào khi không tìm thấy x trong mảng?",
    "options": [
      "-1",
      "0",
      "n",
      "-2"
    ],
    "answer": 0,
    "hint": "Trả về vị trí đầu tiên tìm thấy, nếu không thấy trả về -1.",
    "explain": "LinearSearch trả về chỉ số đầu tiên mà A[i] == x; duyệt hết mảng mà không có thì trả về -1 (phân biệt với vị trí 0)."
  },
  {
    "id": "q5-30",
    "chapter": 5,
    "topic": "Tìm kiếm",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau in ra gì?",
    "code": "int LinearSearch(int A[], int n, int x) {\n    for (int i = 0; i < n; i++)\n        if (A[i] == x)\n            return i;\n    return -1;\n}\nint main() {\n    int A[6] = {7, 3, 9, 3, 5, 1};\n    cout << LinearSearch(A, 6, 3) << \" \" << LinearSearch(A, 6, 4);\n    return 0;\n}",
    "options": [
      "3 -1",
      "1 0",
      "3 0",
      "1 -1"
    ],
    "answer": 3,
    "hint": "Hàm dừng ngay tại lần gặp x đầu tiên.",
    "explain": "Tìm 3 gặp đầu tiên tại chỉ số 1 nên trả về 1 (không phải 3 vì A[3] cũng bằng 3); giá trị 4 không có trong mảng nên trả về -1.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint LinearSearch(int A[], int n, int x) {\n    for (int i = 0; i < n; i++)\n        if (A[i] == x)\n            return i;\n    return -1;\n}\nint main() {\n    int A[6] = {7, 3, 9, 3, 5, 1};\n    cout << LinearSearch(A, 6, 3) << \" \" << LinearSearch(A, 6, 4);\n    return 0;\n}",
      "stdin": "",
      "stdout": "1 -1"
    }
  },
  {
    "id": "q5-31",
    "chapter": 5,
    "topic": "Tìm kiếm",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Thuật toán tìm kiếm nhị phân (Binary Search) chỉ áp dụng được khi nào?",
    "options": [
      "Mảng chỉ gồm các số dương",
      "Danh sách (mảng) đã có thứ tự, tức đã được sắp xếp",
      "Mảng có ít nhất 10 phần tử",
      "Mảng không có hai phần tử trùng giá trị"
    ],
    "answer": 1,
    "hint": "Mỗi bước chia đôi khoảng đang xét và loại một nửa, điều này chỉ đúng khi mảng đã sắp xếp.",
    "explain": "Tìm kiếm nhị phân dựa trên việc so sánh với phần tử giữa để loại một nửa khoảng đang xét, nên chỉ dùng được cho mảng đã được sắp xếp."
  },
  {
    "id": "q5-32",
    "chapter": 5,
    "topic": "Tìm kiếm",
    "difficulty": "Khó",
    "points": 200,
    "question": "Chương trình sau in ra gì?",
    "code": "int BinarySearch(int A[], int n, int x) {\n    int left = 0, right = n - 1, mid, cnt = 0;\n    while (left <= right) {\n        mid = (left + right) / 2;\n        cnt++;\n        if (A[mid] == x)\n            return mid * 10 + cnt;\n        if (A[mid] > x)\n            right = mid - 1;\n        else\n            left = mid + 1;\n    }\n    return -1;\n}\nint main() {\n    int A[7] = {1, 3, 5, 7, 9, 11, 13};\n    cout << BinarySearch(A, 7, 11) << \" \" << BinarySearch(A, 7, 4);\n    return 0;\n}",
    "options": [
      "5 -1",
      "52 3",
      "52 -1",
      "51 -1"
    ],
    "answer": 2,
    "hint": "Ghi lại giá trị mid và số lần lặp cnt ở từng bước.",
    "explain": "Tìm 11: mid = 3 (A[3] = 7 < 11) nên left = 4; mid = 5 (A[5] = 11) ở lần 2 nên trả về 5*10 + 2 = 52. Tìm 4: mid = 3 → right = 2; mid = 1 → left = 2; mid = 2 → right = 1, vòng lặp dừng và trả về -1.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint BinarySearch(int A[], int n, int x) {\n    int left = 0, right = n - 1, mid, cnt = 0;\n    while (left <= right) {\n        mid = (left + right) / 2;\n        cnt++;\n        if (A[mid] == x)\n            return mid * 10 + cnt;\n        if (A[mid] > x)\n            right = mid - 1;\n        else\n            left = mid + 1;\n    }\n    return -1;\n}\nint main() {\n    int A[7] = {1, 3, 5, 7, 9, 11, 13};\n    cout << BinarySearch(A, 7, 11) << \" \" << BinarySearch(A, 7, 4);\n    return 0;\n}",
      "stdin": "",
      "stdout": "52 -1"
    }
  },
  {
    "id": "q5-33",
    "chapter": 5,
    "topic": "Tìm kiếm",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho mảng A = {5, 2, 9, 1, 7} chưa được sắp xếp. Nếu áp dụng hàm BinarySearch dưới đây để tìm x = 1 thì hàm trả về giá trị nào?",
    "code": "int BinarySearch(int A[], int n, int x) {\n    int left = 0, right = n - 1, mid;\n    while (left <= right) {\n        mid = (left + right) / 2;\n        if (A[mid] == x) return mid;\n        if (A[mid] > x) right = mid - 1;\n        else left = mid + 1;\n    }\n    return -1;\n}",
    "options": [
      "3",
      "0",
      "1",
      "-1"
    ],
    "answer": 3,
    "hint": "Mô phỏng từng bước left, right, mid; lưu ý BinarySearch chỉ đúng với mảng đã sắp xếp.",
    "explain": "mid = 2 (A[2] = 9 > 1) nên right = 1; mid = 0 (A[0] = 5 > 1) nên right = -1, vòng lặp dừng và trả về -1 dù 1 nằm ở vị trí 3. Vì mảng chưa sắp xếp nên thuật toán cho kết quả sai.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint BinarySearch(int A[], int n, int x) {\n    int left = 0, right = n - 1, mid;\n    while (left <= right) {\n        mid = (left + right) / 2;\n        if (A[mid] == x) return mid;\n        if (A[mid] > x) right = mid - 1;\n        else left = mid + 1;\n    }\n    return -1;\n}\nint main() {\n    int A[5] = {5, 2, 9, 1, 7};\n    cout << BinarySearch(A, 5, 1);\n    return 0;\n}",
      "stdin": "",
      "stdout": "-1"
    }
  },
  {
    "id": "q5-34",
    "chapter": 5,
    "topic": "Tìm kiếm",
    "difficulty": "Khó",
    "points": 200,
    "question": "Chương trình sau in ra gì?",
    "code": "int BinarySearch(int A[], int n, int x) {\n    int left = 0, right = n - 1, mid;\n    while (left <= right) {\n        mid = (left + right) / 2;\n        if (A[mid] == x) return mid;\n        if (A[mid] > x) right = mid - 1;\n        else left = mid + 1;\n    }\n    return -1;\n}\nint main() {\n    int A[8] = {2, 4, 6, 8, 10, 12, 14, 16};\n    cout << BinarySearch(A, 8, 16) << \" \" << BinarySearch(A, 8, 2) << \" \" << BinarySearch(A, 8, 9);\n    return 0;\n}",
    "options": [
      "7 0 -1",
      "7 0 4",
      "3 0 -1",
      "7 1 -1"
    ],
    "answer": 0,
    "hint": "Mô phỏng left/right/mid cho từng lần gọi, chú ý phép chia nguyên (left + right) / 2.",
    "explain": "Tìm 16: mid lần lượt là 3, 5, 6 nên trả về 7; tìm 2: mid là 3 rồi 1 nên trả về 0; tìm 9: mid = 3 (8 < 9) → left = 4; mid = 5 (12 > 9) → right = 4; mid = 4 (10 > 9) → right = 3, lúc này left > right nên trả về -1.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint BinarySearch(int A[], int n, int x) {\n    int left = 0, right = n - 1, mid;\n    while (left <= right) {\n        mid = (left + right) / 2;\n        if (A[mid] == x) return mid;\n        if (A[mid] > x) right = mid - 1;\n        else left = mid + 1;\n    }\n    return -1;\n}\nint main() {\n    int A[8] = {2, 4, 6, 8, 10, 12, 14, 16};\n    cout << BinarySearch(A, 8, 16) << \" \" << BinarySearch(A, 8, 2) << \" \" << BinarySearch(A, 8, 9);\n    return 0;\n}",
      "stdin": "",
      "stdout": "7 0 -1"
    }
  },
  {
    "id": "q5-35",
    "chapter": 5,
    "topic": "Sắp xếp",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Sau khi chạy đoạn code sau, mảng A được in ra theo thứ tự nào?",
    "code": "int A[4] = {4, 1, 3, 2};\nint n = 4;\nfor (int i = 0; i < n - 1; i++)\n    for (int j = i + 1; j < n; j++)\n        if (A[i] > A[j]) {\n            int t = A[i];\n            A[i] = A[j];\n            A[j] = t;\n        }\nfor (int i = 0; i < n; i++)\n    cout << A[i] << \" \";",
    "options": [
      "4 3 2 1",
      "1 2 3 4",
      "1 3 2 4",
      "2 1 3 4"
    ],
    "answer": 1,
    "hint": "Chú ý chiều của điều kiện A[i] > A[j].",
    "explain": "Đây là đoạn sắp xếp lựa chọn theo tài liệu; điều kiện A[i] > A[j] đưa phần tử nhỏ hơn ra phía trước nên mảng được sắp tăng dần: 1 2 3 4.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[4] = {4, 1, 3, 2};\n    int n = 4;\n    for (int i = 0; i < n - 1; i++)\n        for (int j = i + 1; j < n; j++)\n            if (A[i] > A[j]) {\n                int t = A[i];\n                A[i] = A[j];\n                A[j] = t;\n            }\n    for (int i = 0; i < n; i++)\n        cout << A[i] << \" \";\n    return 0;\n}",
      "stdin": "",
      "stdout": "1 2 3 4"
    }
  },
  {
    "id": "q5-36",
    "chapter": 5,
    "topic": "Sắp xếp",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Trong hàm BubbleSort tăng dần: for (int i = 0; i < n - 1; i++) for (int j = 0; j < n - i - 1; j++) ... Ở lượt i = 0, vòng lặp trong so sánh cặp A[j] và A[j + 1] với j lấy những giá trị nào?",
    "options": [
      "j = 0, 1, ..., n - 1",
      "j = 1, 2, ..., n - 1",
      "j = 0, 1, ..., n - 2",
      "j = 0, 1, ..., n - 3"
    ],
    "answer": 2,
    "hint": "Thay i = 0 vào điều kiện j < n - i - 1 rồi lấy các giá trị j lớn nhất có thể.",
    "explain": "Với i = 0, điều kiện là j < n - 1 nên j nhận 0, 1, ..., n - 2; lần cuối so sánh A[n - 2] với A[n - 1] và phần tử lớn nhất được đẩy về cuối dãy."
  },
  {
    "id": "q5-37",
    "chapter": 5,
    "topic": "Sắp xếp",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau thực hiện một lượt (i = 0) của sắp xếp nổi bọt. Sau lượt này, mảng A in ra là gì?",
    "code": "int A[5] = {5, 1, 4, 2, 8};\nint n = 5;\nfor (int j = 0; j < n - 1; j++)\n    if (A[j] > A[j + 1])\n        swap(A[j], A[j + 1]);\nfor (int j = 0; j < n; j++)\n    cout << A[j] << \" \";",
    "options": [
      "1 4 2 5 8",
      "1 2 4 5 8",
      "1 4 5 2 8",
      "1 4 2 8 5"
    ],
    "answer": 0,
    "hint": "Mỗi lần chỉ so sánh và đổi chỗ hai phần tử kề nhau A[j] và A[j + 1].",
    "explain": "Lần lượt: đổi 5 với 1 được 1 5 4 2 8; đổi 5 với 4 được 1 4 5 2 8; đổi 5 với 2 được 1 4 2 5 8; 5 < 8 nên không đổi. Phần tử lớn nhất 8 đã ở cuối dãy.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[5] = {5, 1, 4, 2, 8};\n    int n = 5;\n    for (int j = 0; j < n - 1; j++)\n        if (A[j] > A[j + 1])\n            swap(A[j], A[j + 1]);\n    for (int j = 0; j < n; j++)\n        cout << A[j] << \" \";\n    return 0;\n}",
      "stdin": "",
      "stdout": "1 4 2 5 8"
    }
  },
  {
    "id": "q5-38",
    "chapter": 5,
    "topic": "Sắp xếp",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho đoạn code sắp xếp lựa chọn (theo tài liệu) chỉ chạy 2 lượt ngoài (i = 0, 1). Mảng A in ra là gì?",
    "code": "int A[5] = {6, 2, 8, 1, 4};\nint n = 5;\nfor (int i = 0; i < 2; i++)\n    for (int j = i + 1; j < n; j++)\n        if (A[i] > A[j]) {\n            int t = A[i];\n            A[i] = A[j];\n            A[j] = t;\n        }\nfor (int i = 0; i < n; i++)\n    cout << A[i] << \" \";",
    "options": [
      "1 2 6 4 8",
      "2 1 4 6 8",
      "1 2 4 6 8",
      "2 1 8 4 6"
    ],
    "answer": 3,
    "hint": "Đổi chỗ ngay khi tìm thấy A[j] nhỏ hơn A[i], không chờ hết lượt.",
    "explain": "Lượt i = 0: 6 lần lượt đổi chỗ với 2, 1, 4 được 2 1 8 4 6 (A[0] = 2). Lượt i = 1: A[1] = 1 nhỏ hơn mọi phần tử phía sau nên không đổi chỗ; dãy dừng ở 2 1 8 4 6.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[5] = {6, 2, 8, 1, 4};\n    int n = 5;\n    for (int i = 0; i < 2; i++)\n        for (int j = i + 1; j < n; j++)\n            if (A[i] > A[j]) {\n                int t = A[i];\n                A[i] = A[j];\n                A[j] = t;\n            }\n    for (int i = 0; i < n; i++)\n        cout << A[i] << \" \";\n    return 0;\n}",
      "stdin": "",
      "stdout": "2 1 8 4 6"
    }
  },
  {
    "id": "q5-39",
    "chapter": 5,
    "topic": "Sắp xếp",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho mảng A = {4, 3, 2, 1}. Thực hiện sắp xếp tăng dần bằng Bubble Sort (đổi chỗ hai phần tử kề nhau khi A[j] > A[j + 1]). Tổng số lần đổi chỗ là bao nhiêu?",
    "options": [
      "4",
      "6",
      "5",
      "3"
    ],
    "answer": 1,
    "hint": "Đếm số lần swap qua từng lượt i = 0, 1, 2.",
    "explain": "Lượt i = 0: 4 lần lượt đổi chỗ với 3, 2, 1 (3 lần) được 3 2 1 4; lượt i = 1: 3 đổi chỗ với 2, 1 (2 lần) được 2 1 3 4; lượt i = 2: 2 đổi chỗ với 1 (1 lần). Tổng cộng 3 + 2 + 1 = 6.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[4] = {4, 3, 2, 1};\n    int n = 4, dem = 0;\n    for (int i = 0; i < n - 1; i++)\n        for (int j = 0; j < n - i - 1; j++)\n            if (A[j] > A[j + 1]) {\n                swap(A[j], A[j + 1]);\n                dem++;\n            }\n    cout << dem;\n    return 0;\n}",
      "stdin": "",
      "stdout": "6"
    }
  },
  {
    "id": "q5-40",
    "chapter": 5,
    "topic": "Sắp xếp",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho mảng A = {5, 2, 4, 1}. Thực hiện đoạn code sắp xếp lựa chọn dưới đây (đổi chỗ ngay khi A[i] > A[j]). Tổng số lần đổi chỗ là bao nhiêu?",
    "code": "for (int i = 0; i < N - 1; i++)\n    for (int j = i + 1; j < N; j++)\n        if (A[i] > A[j]) {\n            int tmp = A[i];\n            A[i] = A[j];\n            A[j] = tmp;\n        }",
    "options": [
      "3",
      "5",
      "4",
      "6"
    ],
    "answer": 2,
    "hint": "Mô phỏng từng lượt i và đếm số cặp A[i] > A[j] tại thời điểm xét.",
    "explain": "Lượt i = 0: 5 đổi chỗ với 2, 4, 1 (3 lần) được 2 4 1 5; lượt i = 1: 4 đổi chỗ với 1 (1 lần) được 2 1 4 5; lượt i = 2: không đổi. Tổng 4 lần.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[4] = {5, 2, 4, 1};\n    int N = 4, dem = 0;\n    for (int i = 0; i < N - 1; i++)\n        for (int j = i + 1; j < N; j++)\n            if (A[i] > A[j]) {\n                int tmp = A[i];\n                A[i] = A[j];\n                A[j] = tmp;\n                dem++;\n            }\n    cout << dem;\n    return 0;\n}",
      "stdin": "",
      "stdout": "4"
    }
  },
  {
    "id": "q5-41",
    "chapter": 5,
    "topic": "Sắp xếp",
    "difficulty": "Khó",
    "points": 200,
    "question": "Theo tài liệu, ý tưởng của thuật toán sắp xếp nhanh (Quick Sort) là gì?",
    "options": [
      "Chọn một phần tử làm chốt (pivot), sắp xếp sao cho mọi phần tử bên trái chốt nhỏ hơn chốt và mọi phần tử bên phải lớn hơn chốt, rồi áp dụng tương tự cho hai dãy con",
      "Lặp lại việc đổi chỗ hai phần tử kề nhau nếu chúng sai thứ tự cho đến khi hết lượt",
      "Tại mỗi bước k, đưa phần tử thứ k vào đúng vị trí trong dãy gồm k phần tử đầu tiên",
      "Tại mỗi lượt, tìm phần tử nhỏ nhất trong đoạn chưa sắp xếp rồi đổi chỗ nó với phần tử đầu đoạn"
    ],
    "answer": 0,
    "hint": "Quick Sort còn gọi là sắp xếp phân đoạn, dựa trên kỹ thuật chia để trị với một phần tử chốt.",
    "explain": "Quick Sort chọn một phần tử làm chốt, phân hoạch để bên trái nhỏ hơn chốt và bên phải lớn hơn chốt, sau đó lặp lại cho hai dãy con. Ba phương án còn lại lần lượt là ý tưởng của nổi bọt, sắp xếp chèn và sắp xếp lựa chọn."
  },
  {
    "id": "q5-42",
    "chapter": 5,
    "topic": "Chèn & xóa",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Để chèn giá trị x vào vị trí k của mảng A gồm N phần tử (0 ≤ k ≤ N), thao tác nào đúng?",
    "options": [
      "Gán A[k] = x rồi tăng N lên 1, không cần dời phần tử nào",
      "Dời các phần tử từ k về đầu mảng sang trái một vị trí rồi gán A[k] = x",
      "Đổi chỗ A[k] với A[N] rồi gán A[N] = x, không tăng N",
      "Dời các phần tử từ cuối mảng sang phải một vị trí (for (int i = N; i > k; i--) A[i] = A[i - 1];), gán A[k] = x rồi tăng N lên 1"
    ],
    "answer": 3,
    "hint": "Chèn vào giữa phải tạo chỗ trống tại vị trí k bằng cách dời các phần tử phía sau sang phải.",
    "explain": "Phải dời các phần tử A[k..N-1] sang phải một ô (duyệt từ cuối về k để không ghi đè), sau đó đặt A[k] = x và tăng số phần tử N thêm 1."
  },
  {
    "id": "q5-43",
    "chapter": 5,
    "topic": "Chèn & xóa",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau xóa phần tử tại vị trí k = 2 của mảng. Sau khi chạy, mảng A được in ra là gì?",
    "code": "int A[6] = {3, 7, 2, 9, 5, 8};\nint N = 6, k = 2;\nfor (int i = k + 1; i < N; i++)\n    A[i - 1] = A[i];\nN = N - 1;\nfor (int i = 0; i < N; i++)\n    cout << A[i] << \" \";",
    "options": [
      "3 7 2 5 8",
      "3 7 9 5 8",
      "3 7 2 9 5",
      "3 7 8 9 5"
    ],
    "answer": 1,
    "hint": "Các phần tử đứng sau vị trí k được dồn sang trái một ô.",
    "explain": "Xóa A[2] = 2 bằng cách dời A[3..5] sang trái một vị trí và giảm N còn 5: mảng mới là 3 7 9 5 8.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[6] = {3, 7, 2, 9, 5, 8};\n    int N = 6, k = 2;\n    for (int i = k + 1; i < N; i++)\n        A[i - 1] = A[i];\n    N = N - 1;\n    for (int i = 0; i < N; i++)\n        cout << A[i] << \" \";\n    return 0;\n}",
      "stdin": "",
      "stdout": "3 7 9 5 8"
    }
  },
  {
    "id": "q5-44",
    "chapter": 5,
    "topic": "Chèn & xóa",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau chèn x = 6 vào vị trí k = 1 của mảng A. Sau khi chạy, mảng A được in ra là gì?",
    "code": "int A[10] = {4, 8, 2, 9};\nint N = 4, k = 1, x = 6;\nfor (int i = N; i > k; i--)\n    A[i] = A[i - 1];\nA[k] = x;\nN = N + 1;\nfor (int i = 0; i < N; i++)\n    cout << A[i] << \" \";",
    "options": [
      "4 6 8 2 9",
      "4 8 2 9 6",
      "6 4 8 2 9",
      "4 6 2 8 9"
    ],
    "answer": 0,
    "hint": "Vòng lặp dời từ cuối về k để không ghi đè dữ liệu.",
    "explain": "Các phần tử từ vị trí 1 trở đi (8, 2, 9) được dời sang phải một ô, chỗ trống tại vị trí 1 nhận x = 6: 4 6 8 2 9.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[10] = {4, 8, 2, 9};\n    int N = 4, k = 1, x = 6;\n    for (int i = N; i > k; i--)\n        A[i] = A[i - 1];\n    A[k] = x;\n    N = N + 1;\n    for (int i = 0; i < N; i++)\n        cout << A[i] << \" \";\n    return 0;\n}",
      "stdin": "",
      "stdout": "4 6 8 2 9"
    }
  },
  {
    "id": "q5-45",
    "chapter": 5,
    "topic": "Chèn & xóa",
    "difficulty": "Khó",
    "points": 200,
    "question": "Theo quy tắc chèn phần tử vào mảng trong tài liệu, nếu vị trí chèn k lớn hơn số phần tử hiện có của mảng (k > N) thì xử lý thế nào?",
    "options": [
      "Không chèn được vì vị trí k không hợp lệ",
      "Chèn x vào đầu dãy (vị trí 0)",
      "Chèn x vào cuối dãy, ngay sau phần tử cuối cùng hiện có (vị trí N)",
      "Chèn x vào vị trí N + 1 và để trống một ô giữa mảng"
    ],
    "answer": 2,
    "hint": "Tài liệu quy định k > N thì chèn vào vị trí N, còn k < 0 thì chèn vào vị trí 0.",
    "explain": "Khi k > N, phần tử x được chèn vào vị trí N (cuối dãy); tương tự, nếu k < 0 thì chèn vào vị trí 0."
  },
  {
    "id": "q5-46",
    "chapter": 5,
    "topic": "Chèn & xóa",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn code sau xóa mọi phần tử chia hết cho 5 trong mảng A. Sau khi chạy, mảng A được in ra là gì?",
    "code": "int A[6] = {5, 3, 10, 7, 15, 2};\nint N = 6;\nfor (int i = 0; i < N; ) {\n    if (A[i] % 5 == 0) {\n        for (int j = i + 1; j < N; j++)\n            A[j - 1] = A[j];\n        N--;\n    } else {\n        i++;\n    }\n}\nfor (int i = 0; i < N; i++)\n    cout << A[i] << \" \";",
    "options": [
      "3 7 2 5",
      "3 10 7 2",
      "5 3 10 7 15 2",
      "3 7 2"
    ],
    "answer": 3,
    "hint": "Sau khi xóa tại vị trí i, phần tử mới dời tới phải được xét lại nên i không tăng.",
    "explain": "Các số 5, 10, 15 bị xóa lần lượt; sau mỗi lần xóa, phần tử dời tới vị trí i được xét tiếp. Kết quả còn lại: 3 7 2.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A[6] = {5, 3, 10, 7, 15, 2};\n    int N = 6;\n    for (int i = 0; i < N; ) {\n        if (A[i] % 5 == 0) {\n            for (int j = i + 1; j < N; j++)\n                A[j - 1] = A[j];\n            N--;\n        } else {\n            i++;\n        }\n    }\n    for (int i = 0; i < N; i++)\n        cout << A[i] << \" \";\n    return 0;\n}",
      "stdin": "",
      "stdout": "3 7 2"
    }
  }
]);

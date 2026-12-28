window.CODESKILL_MCQ_BANK = (window.CODESKILL_MCQ_BANK || []).concat([
  {
    "id": "q4-01",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong cú pháp for (biểu thức 1; biểu thức 2; biểu thức 3), vai trò của ba biểu thức là gì?",
    "options": [
      "biểu thức 1 là điều kiện lặp, biểu thức 2 khởi tạo, biểu thức 3 tăng/giảm giá trị",
      "biểu thức 1 khởi tạo, biểu thức 2 tăng/giảm giá trị, biểu thức 3 là điều kiện lặp",
      "biểu thức 1 khởi tạo giá trị ban đầu, biểu thức 2 là điều kiện lặp, biểu thức 3 tăng/giảm giá trị",
      "biểu thức 1 tăng/giảm giá trị, biểu thức 2 khởi tạo, biểu thức 3 là điều kiện lặp"
    ],
    "answer": 2,
    "hint": "Nhớ thứ tự: khởi tạo - điều kiện - cập nhật.",
    "explain": "Biểu thức 1 thường khởi tạo biến, biểu thức 2 là biểu thức logic (điều kiện lặp), biểu thức 3 thường tăng/giảm giá trị."
  },
  {
    "id": "q4-02",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Phát biểu nào đúng về ba biểu thức trong vòng lặp for?",
    "options": [
      "Cả ba biểu thức đều có thể để trống; nếu biểu thức 2 trống thì điều kiện lặp luôn đúng",
      "Bắt buộc phải có đủ cả ba biểu thức",
      "Chỉ được phép để trống biểu thức 1",
      "Chỉ được phép để trống biểu thức 3"
    ],
    "answer": 0,
    "hint": "Tài liệu ghi rõ: cả 3 biểu thức có thể trống.",
    "explain": "Cả ba biểu thức trong for đều có thể để trống; khi biểu thức 2 trống, điều kiện được coi là luôn đúng nên for (;;) lặp vô hạn."
  },
  {
    "id": "q4-03",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho vòng lặp for in các số từ 0 đến 9 dưới đây. Chương trình in ra màn hình gì?",
    "code": "for (int i = 0; i <= 9; i++)\n    cout << i;",
    "options": [
      "012345678",
      "0123456789",
      "123456789",
      "01234567890"
    ],
    "answer": 1,
    "hint": "Vòng lặp chạy với i = 0, 1, ..., 9.",
    "explain": "i nhận các giá trị từ 0 đến 9 (i <= 9 còn đúng) rồi dừng khi i = 10, nên in ra 0123456789.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 0; i <= 9; i++)\n        cout << i;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "0123456789"
    }
  },
  {
    "id": "q4-04",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho đoạn chương trình tính tổng các số chẵn từ 2 đến 10 dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int s = 0;\nfor (int i = 2; i <= 10; i += 2)\n    s += i;\ncout << s;",
    "options": [
      "20",
      "25",
      "55",
      "30"
    ],
    "answer": 3,
    "hint": "i nhận các giá trị chẵn 2, 4, 6, 8, 10.",
    "explain": "Vòng lặp cộng các số chẵn từ 2 đến 10: 2 + 4 + 6 + 8 + 10 = 30.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int s = 0;\n    for (int i = 2; i <= 10; i += 2)\n        s += i;\n    cout << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "30"
    }
  },
  {
    "id": "q4-05",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Thứ tự thực hiện của vòng lặp for ở lần lặp đầu tiên là gì?",
    "options": [
      "Thực hiện biểu thức 1 → thực hiện biểu thức 3 → kiểm tra biểu thức 2 → thân vòng lặp",
      "Kiểm tra biểu thức 2 → thực hiện biểu thức 1 → thân vòng lặp → biểu thức 3",
      "Thực hiện biểu thức 1 → thân vòng lặp → thực hiện biểu thức 3 → kiểm tra biểu thức 2",
      "Thực hiện biểu thức 1 → kiểm tra biểu thức 2 → nếu đúng thì thực hiện thân vòng lặp → thực hiện biểu thức 3 → quay lại kiểm tra biểu thức 2"
    ],
    "answer": 3,
    "hint": "Biểu thức 1 chỉ chạy một lần; điều kiện phải được kiểm tra trước khi vào thân vòng lặp.",
    "explain": "for thực hiện biểu thức 1 đúng một lần, sau đó kiểm tra biểu thức 2; nếu đúng mới vào thân, rồi thực hiện biểu thức 3 và quay lại kiểm tra biểu thức 2."
  },
  {
    "id": "q4-06",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho đoạn chương trình cập nhật hai biến s, a trong vòng for dưới đây. Chương trình in ra màn hình gì?",
    "code": "int s = 0, a = 0;\nfor (int i = 0; i < 4; i++) {\n    a = a + 2;\n    s += 2 * a;\n}\ncout << \"a = \" << a << \",s = \" << s;",
    "options": [
      "a = 8,s = 24",
      "a = 8,s = 40",
      "a = 6,s = 24",
      "a = 8,s = 36"
    ],
    "answer": 1,
    "hint": "Mỗi lần lặp a tăng thêm 2 rồi s cộng thêm 2*a.",
    "explain": "a lần lượt là 2, 4, 6, 8; s cộng thêm 4, 8, 12, 16 nên s = 40. Kết quả in ra: a = 8,s = 40.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int s = 0, a = 0;\n    for (int i = 0; i < 4; i++) {\n        a = a + 2;\n        s += 2 * a;\n    }\n    cout << \"a = \" << a << \",s = \" << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "a = 8,s = 40"
    }
  },
  {
    "id": "q4-07",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho vòng lặp for chạy ngược với bước giảm 3 dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int s = 0;\nfor (int i = 10; i > 0; i -= 3)\n    s += i;\ncout << s;",
    "options": [
      "22",
      "10",
      "19",
      "25"
    ],
    "answer": 0,
    "hint": "i giảm dần 10, 7, 4, 1 rồi dừng ở -2.",
    "explain": "i nhận 10, 7, 4, 1 (sau đó i = -2 không thỏa i > 0), nên s = 10 + 7 + 4 + 1 = 22.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int s = 0;\n    for (int i = 10; i > 0; i -= 3)\n        s += i;\n    cout << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "22"
    }
  },
  {
    "id": "q4-08",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho vòng lặp for có hai biến i, j thay đổi ngược chiều dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int s = 0;\nfor (int i = 1, j = 10; i < j; i++, j--)\n    s += i + j;\ncout << s;",
    "options": [
      "45",
      "66",
      "55",
      "50"
    ],
    "answer": 2,
    "hint": "Mỗi lần lặp i + j luôn bằng 11; đếm xem vòng lặp chạy bao nhiêu lần.",
    "explain": "Các cặp (i, j) là (1,10), (2,9), (3,8), (4,7), (5,6): 5 lần lặp, mỗi lần cộng 11 nên s = 55 (khi i = j = 6 thì dừng).",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int s = 0;\n    for (int i = 1, j = 10; i < j; i++, j--)\n        s += i + j;\n    cout << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "55"
    }
  },
  {
    "id": "q4-09",
    "chapter": 4,
    "topic": "Vòng lặp for",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho vòng lặp for chia đôi biến i sau mỗi lần lặp dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int s = 0;\nfor (int i = 100; i > 0; i /= 2)\n    s += i;\ncout << s;",
    "options": [
      "190",
      "197",
      "200",
      "100"
    ],
    "answer": 1,
    "hint": "i được chia đôi (chia nguyên) sau mỗi lần lặp: 100, 50, 25, 12, 6, 3, 1.",
    "explain": "i lần lượt là 100, 50, 25, 12, 6, 3, 1 (sau đó 1 / 2 = 0 nên dừng), tổng s = 197.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int s = 0;\n    for (int i = 100; i > 0; i /= 2)\n        s += i;\n    cout << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "197"
    }
  },
  {
    "id": "q4-10",
    "chapter": 4,
    "topic": "for lồng nhau",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho hai vòng lặp for lồng nhau in các chữ số j dưới đây. Chương trình in ra màn hình gì?",
    "code": "for (int i = 1; i <= 2; i++) {\n    for (int j = 1; j <= 3; j++)\n        cout << j;\n}",
    "options": [
      "123",
      "1233",
      "111222",
      "123123"
    ],
    "answer": 3,
    "hint": "Với mỗi giá trị của i, vòng lặp trong chạy đủ j = 1, 2, 3.",
    "explain": "i = 1 in ra 123, i = 2 in ra 123; vì không có xuống dòng nên kết quả liền nhau là 123123.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 2; i++) {\n        for (int j = 1; j <= 3; j++)\n            cout << j;\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "123123"
    }
  },
  {
    "id": "q4-11",
    "chapter": 4,
    "topic": "for lồng nhau",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho hai vòng lặp for lồng nhau tăng biến đếm d dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int d = 0;\nfor (int i = 0; i < 3; i++)\n    for (int j = 0; j < 4; j++)\n        d++;\ncout << d;",
    "options": [
      "7",
      "3",
      "12",
      "4"
    ],
    "answer": 2,
    "hint": "Vòng lặp trong chạy 4 lần cho mỗi lần của vòng lặp ngoài (3 lần).",
    "explain": "Vòng ngoài chạy 3 lần, mỗi lần vòng trong chạy 4 lần nên d được tăng 3 × 4 = 12 lần.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int d = 0;\n    for (int i = 0; i < 3; i++)\n        for (int j = 0; j < 4; j++)\n            d++;\n    cout << d;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "12"
    }
  },
  {
    "id": "q4-12",
    "chapter": 4,
    "topic": "for lồng nhau",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho hai vòng lặp for lồng nhau với điều kiện j <= i dưới đây. Chương trình in ra màn hình gì?",
    "code": "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++)\n        cout << j;\n}",
    "options": [
      "112123",
      "123",
      "123123",
      "111213"
    ],
    "answer": 0,
    "hint": "Vòng trong chạy j từ 1 đến i, nên số chữ số in ra tăng theo i.",
    "explain": "i = 1 in ra 1; i = 2 in ra 12; i = 3 in ra 123; ghép lại thành 112123.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= i; j++)\n            cout << j;\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "112123"
    }
  },
  {
    "id": "q4-13",
    "chapter": 4,
    "topic": "for lồng nhau",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho hai vòng lặp for lồng nhau với j bắt đầu từ i dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int dem = 0;\nfor (int i = 1; i <= 5; i++)\n    for (int j = i; j <= 5; j++)\n        dem++;\ncout << dem;",
    "options": [
      "15",
      "25",
      "10",
      "5"
    ],
    "answer": 0,
    "hint": "Với mỗi i, j chạy từ i đến 5 nên số lần lặp là 6 - i.",
    "explain": "Vòng trong chạy 5, 4, 3, 2, 1 lần tương ứng với i = 1..5, tổng dem = 15.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int dem = 0;\n    for (int i = 1; i <= 5; i++)\n        for (int j = i; j <= 5; j++)\n            dem++;\n    cout << dem;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "15"
    }
  },
  {
    "id": "q4-14",
    "chapter": 4,
    "topic": "for lồng nhau",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho hai vòng lặp for lồng nhau cộng dồn j vào s dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int s = 0;\nfor (int i = 1; i <= 3; i++)\n    for (int j = i; j <= 4; j++)\n        s += j;\ncout << s;",
    "options": [
      "30",
      "20",
      "26",
      "18"
    ],
    "answer": 2,
    "hint": "Tính riêng từng lần của i: i = 1 cộng 1+2+3+4, i = 2 cộng 2+3+4, i = 3 cộng 3+4.",
    "explain": "i = 1: 1+2+3+4 = 10; i = 2: 2+3+4 = 9; i = 3: 3+4 = 7; tổng s = 10 + 9 + 7 = 26.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int s = 0;\n    for (int i = 1; i <= 3; i++)\n        for (int j = i; j <= 4; j++)\n            s += j;\n    cout << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "26"
    }
  },
  {
    "id": "q4-15",
    "chapter": 4,
    "topic": "Vòng lặp while",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Phát biểu nào đúng về vòng lặp while?",
    "options": [
      "Thân vòng lặp luôn được thực hiện ít nhất một lần",
      "Kiểm tra điều kiện sau khi thực hiện thân vòng lặp",
      "Chỉ kiểm tra điều kiện một lần duy nhất trước khi vào vòng lặp",
      "Kiểm tra điều kiện trước; nếu điều kiện sai ngay từ đầu thì thân vòng lặp không được thực hiện lần nào"
    ],
    "answer": 3,
    "hint": "while là vòng lặp kiểm tra điều kiện trước (khác do...while).",
    "explain": "while kiểm tra điều kiện trước mỗi lần lặp; nếu điều kiện sai ngay lần đầu, thân vòng lặp không được thực hiện lần nào."
  },
  {
    "id": "q4-16",
    "chapter": 4,
    "topic": "Vòng lặp while",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho vòng lặp while tính tổng từ 1 đến 5 dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int i = 1, s = 0;\nwhile (i <= 5) {\n    s += i;\n    i++;\n}\ncout << s;",
    "options": [
      "14",
      "15",
      "10",
      "21"
    ],
    "answer": 1,
    "hint": "i chạy từ 1 đến 5 rồi dừng khi i = 6.",
    "explain": "s = 1 + 2 + 3 + 4 + 5 = 15.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 1, s = 0;\n    while (i <= 5) {\n        s += i;\n        i++;\n    }\n    cout << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "15"
    }
  },
  {
    "id": "q4-17",
    "chapter": 4,
    "topic": "Vòng lặp while",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho vòng lặp while chia đôi n cho đến khi n bằng 0 dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int n = 100, cnt = 0;\nwhile (n > 0) {\n    n /= 2;\n    cnt++;\n}\ncout << cnt;",
    "options": [
      "6",
      "8",
      "50",
      "7"
    ],
    "answer": 3,
    "hint": "Mỗi lần lặp n được chia đôi (chia nguyên); đếm số lần đến khi n = 0.",
    "explain": "n lần lượt là 50, 25, 12, 6, 3, 1, 0: có 7 lần chia nên cnt = 7.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 100, cnt = 0;\n    while (n > 0) {\n        n /= 2;\n        cnt++;\n    }\n    cout << cnt;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "7"
    }
  },
  {
    "id": "q4-18",
    "chapter": 4,
    "topic": "Vòng lặp while",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vòng lặp while tính USCLN theo thuật toán Euclid dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int a = 24, b = 9, t;\nwhile (b != 0) {\n    t = b;\n    b = a % b;\n    a = t;\n}\ncout << a;",
    "options": [
      "6",
      "3",
      "9",
      "24"
    ],
    "answer": 1,
    "hint": "Đây là thuật toán Euclid tìm ước số chung lớn nhất.",
    "explain": "a = 24, b = 9 → (9, 6) → (6, 3) → (3, 0) thì dừng, in ra a = 3 = USCLN(24, 9).",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 24, b = 9, t;\n    while (b != 0) {\n        t = b;\n        b = a % b;\n        a = t;\n    }\n    cout << a;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "3"
    }
  },
  {
    "id": "q4-19",
    "chapter": 4,
    "topic": "Vòng lặp while",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vòng lặp while xử lý các chữ số của n dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int n = 1234, s = 0;\nwhile (n > 0) {\n    s += n % 10;\n    n /= 10;\n}\ncout << s;",
    "options": [
      "10",
      "4321",
      "1234",
      "6"
    ],
    "answer": 0,
    "hint": "n % 10 lấy chữ số cuối, n /= 10 bỏ chữ số cuối.",
    "explain": "Các chữ số lần lượt được cộng vào s: 4 + 3 + 2 + 1 = 10.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 1234, s = 0;\n    while (n > 0) {\n        s += n % 10;\n        n /= 10;\n    }\n    cout << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "10"
    }
  },
  {
    "id": "q4-20",
    "chapter": 4,
    "topic": "Vòng lặp while",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau đọc các số nguyên cho đến khi tổng các số đã nhập không còn nhỏ hơn 100. Với dữ liệu nhập 30 40 50 (cách nhau bởi dấu cách), chương trình in ra gì?",
    "code": "int n, tong = 0;\nwhile (tong < 100) {\n    cin >> n;\n    tong += n;\n}\ncout << tong;",
    "options": [
      "70",
      "100",
      "120",
      "90"
    ],
    "answer": 2,
    "hint": "Vòng lặp chỉ dừng khi tổng đã lớn hơn hoặc bằng 100.",
    "explain": "Nhập 30 → tong = 30; nhập 40 → tong = 70 (vẫn < 100); nhập 50 → tong = 120 ≥ 100 nên dừng và in ra 120.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, tong = 0;\n    while (tong < 100) {\n        cin >> n;\n        tong += n;\n    }\n    cout << tong;\n    return 0;\n}\n",
      "stdin": "30 40 50\n",
      "stdout": "120"
    }
  },
  {
    "id": "q4-21",
    "chapter": 4,
    "topic": "Vòng lặp while",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho vòng lặp while có điều kiện ++i < 4 dưới đây. Chương trình in ra màn hình gì?",
    "code": "int i = 0;\nwhile (++i < 4)\n    cout << \"Hello!\";",
    "options": [
      "Hello!Hello!Hello!Hello!",
      "Hello!Hello!",
      "Hello!Hello!Hello!",
      "Không in gì cả"
    ],
    "answer": 2,
    "hint": "++i tăng i lên 1 trước khi so sánh với 4.",
    "explain": "i tăng lên 1, 2, 3 đều nhỏ hơn 4 nên câu lệnh được thực hiện 3 lần; đến khi ++i = 4 thì điều kiện sai và dừng.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 0;\n    while (++i < 4)\n        cout << \"Hello!\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "Hello!Hello!Hello!"
    }
  },
  {
    "id": "q4-22",
    "chapter": 4,
    "topic": "do...while",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Vòng lặp do...while có đặc điểm nào khác với vòng lặp while?",
    "options": [
      "Thân vòng lặp được thực hiện ít nhất một lần, ngay cả khi điều kiện sai ở lần đầu tiên",
      "Kiểm tra điều kiện trước khi thực hiện thân vòng lặp",
      "Không bao giờ thực hiện thân vòng lặp nếu điều kiện sai ngay từ đầu",
      "Điều kiện lặp không bao giờ được kiểm tra sau lần lặp đầu tiên"
    ],
    "answer": 0,
    "hint": "do...while kiểm tra điều kiện sau khi thực hiện thân vòng lặp.",
    "explain": "do...while thực hiện thân vòng lặp trước rồi mới kiểm tra điều kiện, nên thân vòng lặp luôn được thực hiện ít nhất 1 lần."
  },
  {
    "id": "q4-23",
    "chapter": 4,
    "topic": "do...while",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vòng lặp do...while với i = 10 và điều kiện i < 5 dưới đây. Chương trình in ra màn hình gì?",
    "code": "int i = 10;\ndo {\n    cout << i;\n    i++;\n} while (i < 5);",
    "options": [
      "Không in gì cả",
      "10",
      "10 11 12 13 14",
      "5"
    ],
    "answer": 1,
    "hint": "do...while luôn thực hiện thân vòng lặp một lần rồi mới kiểm tra điều kiện.",
    "explain": "Thân vòng lặp chạy một lần in ra 10 và tăng i = 11; kiểm tra 11 < 5 sai nên dừng.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 10;\n    do {\n        cout << i;\n        i++;\n    } while (i < 5);\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "10"
    }
  },
  {
    "id": "q4-24",
    "chapter": 4,
    "topic": "do...while",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vòng lặp do...while đảo các chữ số của số 23 dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int n = 23, x = 0;\ndo {\n    x = x * 10;\n    x = x + n % 10;\n    n = n / 10;\n} while (n != 0);\ncout << x;",
    "options": [
      "23",
      "320",
      "5",
      "32"
    ],
    "answer": 3,
    "hint": "Mỗi lần lặp lấy chữ số cuối của n gắn vào bên phải x.",
    "explain": "Lần 1: x = 3, n = 2; lần 2: x = 32, n = 0 nên dừng. Chương trình đảo các chữ số của 23 thành 32.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 23, x = 0;\n    do {\n        x = x * 10;\n        x = x + n % 10;\n        n = n / 10;\n    } while (n != 0);\n    cout << x;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "32"
    }
  },
  {
    "id": "q4-25",
    "chapter": 4,
    "topic": "do...while",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vòng lặp do...while cộng thêm 3 vào i dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int i = 0;\ndo {\n    i += 3;\n} while (i < 10);\ncout << i;",
    "options": [
      "12",
      "9",
      "10",
      "6"
    ],
    "answer": 0,
    "hint": "Thân vòng lặp chạy rồi mới kiểm tra điều kiện i < 10.",
    "explain": "i lần lượt là 3, 6, 9, 12; đến 12 thì 12 < 10 sai nên dừng, in ra 12.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 0;\n    do {\n        i += 3;\n    } while (i < 10);\n    cout << i;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "12"
    }
  },
  {
    "id": "q4-26",
    "chapter": 4,
    "topic": "do...while",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho vòng lặp do...while có điều kiện i++ < 4 dưới đây. Chương trình in ra màn hình gì?",
    "code": "int i = 0;\ndo\n    cout << \"h\";\nwhile (i++ < 4);",
    "options": [
      "hhhh",
      "hhhhhh",
      "hhhhh",
      "h"
    ],
    "answer": 2,
    "hint": "i++ trả về giá trị cũ của i rồi mới tăng; điều kiện được kiểm tra sau mỗi lần in.",
    "explain": "Điều kiện i++ < 4 lần lượt nhận i = 0, 1, 2, 3 (đúng) và 4 (sai), nên thân vòng lặp chạy 5 lần, in ra 5 chữ h.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 0;\n    do\n        cout << \"h\";\n    while (i++ < 4);\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "hhhhh"
    }
  },
  {
    "id": "q4-27",
    "chapter": 4,
    "topic": "do...while",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho vòng lặp do...while nhân n với 3 và đếm số lần dưới đây. Chương trình in ra màn hình gì?",
    "code": "int n = 1, dem = 0;\ndo {\n    n *= 3;\n    dem++;\n} while (n < 100);\ncout << n << \" \" << dem;",
    "options": [
      "243 4",
      "81 4",
      "729 6",
      "243 5"
    ],
    "answer": 3,
    "hint": "Mỗi lần lặp n gấp 3 lần và dem tăng 1; vòng lặp dừng khi n không còn nhỏ hơn 100.",
    "explain": "n lần lượt là 3, 9, 27, 81, 243 với dem = 1, 2, 3, 4, 5; khi n = 243 thì 243 < 100 sai nên dừng, in ra 243 5.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 1, dem = 0;\n    do {\n        n *= 3;\n        dem++;\n    } while (n < 100);\n    cout << n << \" \" << dem;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "243 5"
    }
  },
  {
    "id": "q4-28",
    "chapter": 4,
    "topic": "break & continue",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Lệnh break khi nằm trong một vòng lặp có tác dụng gì?",
    "options": [
      "Bỏ qua phần còn lại của lần lặp hiện tại và chuyển sang lần lặp kế tiếp",
      "Kết thúc ngay vòng lặp chứa nó và chuyển sang câu lệnh tiếp theo sau vòng lặp",
      "Kết thúc toàn bộ chương trình",
      "Quay về đầu vòng lặp mà không kiểm tra điều kiện"
    ],
    "answer": 1,
    "hint": "break thoát khỏi vòng lặp; còn bỏ qua lần lặp hiện tại là continue.",
    "explain": "break dừng vòng lặp chứa nó ngay lập tức và thực hiện câu lệnh tiếp theo sau vòng lặp; còn continue mới là bỏ qua phần còn lại của lần lặp hiện tại."
  },
  {
    "id": "q4-29",
    "chapter": 4,
    "topic": "break & continue",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho vòng lặp for dùng continue để bỏ qua các số chẵn dưới đây. Chương trình in ra màn hình gì?",
    "code": "for (int i = 0; i < 6; i++) {\n    if (i % 2 == 0)\n        continue;\n    cout << i;\n}",
    "options": [
      "024",
      "135",
      "012345",
      "012"
    ],
    "answer": 1,
    "hint": "continue bỏ qua phần còn lại của lần lặp khi i là số chẵn.",
    "explain": "Với i chẵn, continue bỏ qua cout; chỉ các giá trị lẻ 1, 3, 5 được in ra.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 0; i < 6; i++) {\n        if (i % 2 == 0)\n            continue;\n        cout << i;\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "135"
    }
  },
  {
    "id": "q4-30",
    "chapter": 4,
    "topic": "break & continue",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho vòng lặp for dùng break khi i bằng 5 dưới đây. Chương trình in ra màn hình gì?",
    "code": "for (int i = 0; i < 10; i++) {\n    if (i == 5)\n        break;\n    cout << i;\n}",
    "options": [
      "012345",
      "0123456789",
      "5",
      "01234"
    ],
    "answer": 3,
    "hint": "Khi i = 5, break kết thúc vòng lặp trước khi in i.",
    "explain": "i = 0, 1, 2, 3, 4 được in ra; đến i = 5 thì break dừng vòng lặp nên kết quả là 01234.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 0; i < 10; i++) {\n        if (i == 5)\n            break;\n        cout << i;\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "01234"
    }
  },
  {
    "id": "q4-31",
    "chapter": 4,
    "topic": "break & continue",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho vòng lặp while dùng continue khi i bằng 3 dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int i = 0, s = 0;\nwhile (i < 5) {\n    i++;\n    if (i == 3)\n        continue;\n    s += i;\n}\ncout << s;",
    "options": [
      "12",
      "15",
      "9",
      "10"
    ],
    "answer": 0,
    "hint": "i được tăng trước khi kiểm tra continue, nên lần có i = 3 bị bỏ qua nhưng vòng lặp không bị treo.",
    "explain": "i nhận 1, 2, 3, 4, 5; khi i = 3 thì continue bỏ qua s += 3, nên s = 1 + 2 + 4 + 5 = 12.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int i = 0, s = 0;\n    while (i < 5) {\n        i++;\n        if (i == 3)\n            continue;\n        s += i;\n    }\n    cout << s;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "12"
    }
  },
  {
    "id": "q4-32",
    "chapter": 4,
    "topic": "break & continue",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho hai vòng lặp for lồng nhau có break ở vòng trong dưới đây. Chương trình in ra màn hình gì?",
    "code": "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (j == 2)\n            break;\n        cout << i << j;\n    }\n}",
    "options": [
      "111213212223313233",
      "112113",
      "112131",
      "11"
    ],
    "answer": 2,
    "hint": "break chỉ thoát khỏi vòng lặp trong (theo j); vòng lặp ngoài vẫn tiếp tục.",
    "explain": "Mỗi lần của i, vòng trong in ra i1 rồi gặp j = 2 thì break; i = 1, 2, 3 cho ra 11, 21, 31 nên kết quả là 112131.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= 3; j++) {\n            if (j == 2)\n                break;\n            cout << i << j;\n        }\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "112131"
    }
  }
]);

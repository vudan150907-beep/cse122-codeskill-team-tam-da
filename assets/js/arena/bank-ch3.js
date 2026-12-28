window.CODESKILL_MCQ_BANK = (window.CODESKILL_MCQ_BANK || []).concat([
  {
    "id": "q3-01",
    "chapter": 3,
    "topic": "Câu lệnh if",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Câu lệnh if nào sau đây được viết đúng cú pháp trong C++ để in ra \"So chan\" khi a là số chẵn?",
    "options": [
      "if a % 2 == 0 then cout << \"So chan\";",
      "if (a % 2 == 0) cout << \"So chan\";",
      "if (a % 2 = 0) cout << \"So chan\";",
      "if (a % 2 == 0) { cout << \"So chan\" }"
    ],
    "answer": 1,
    "hint": "Điều kiện của if phải đặt trong ngoặc tròn và phép so sánh bằng dùng ==.",
    "explain": "Cú pháp là if (biểu thức điều kiện) câu lệnh;. Dùng == để so sánh (không dùng = vì đó là phép gán), C++ không có từ khóa then và câu lệnh phải kết thúc bằng dấu ;."
  },
  {
    "id": "q3-02",
    "chapter": 3,
    "topic": "Câu lệnh if",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho đoạn chương trình kiểm tra tính chẵn lẻ của a dưới đây. Chương trình in ra màn hình gì?",
    "code": "int a = 7;\nif (a % 2 == 0)\n    cout << \"Chan\";\ncout << \"OK\";",
    "options": [
      "OK",
      "Chan",
      "ChanOK",
      "OKChan"
    ],
    "answer": 0,
    "hint": "a = 7 là số lẻ nên điều kiện a % 2 == 0 là sai.",
    "explain": "7 % 2 = 1 khác 0 nên điều kiện sai, câu lệnh cout << \"Chan\" bị bỏ qua; câu lệnh cout << \"OK\" nằm ngoài if nên luôn được thực hiện.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 7;\n    if (a % 2 == 0)\n        cout << \"Chan\";\n    cout << \"OK\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "OK"
    }
  },
  {
    "id": "q3-03",
    "chapter": 3,
    "topic": "Câu lệnh if",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho đoạn chương trình có điều kiện if là biểu thức 2 + 5 dưới đây. Chương trình in ra màn hình gì?",
    "code": "if (2 + 5)\n    cout << \"Hello\";\nelse\n    cout << \"Bye\";",
    "options": [
      "Bye",
      "Không in gì cả",
      "Chương trình báo lỗi biên dịch",
      "Hello"
    ],
    "answer": 3,
    "hint": "Điều kiện trong if chỉ cần là biểu thức có giá trị khác 0 (đúng) hoặc bằng 0 (sai).",
    "explain": "2 + 5 = 7 khác 0 nên được coi là đúng, chương trình thực hiện nhánh if và in ra Hello.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    if (2 + 5)\n        cout << \"Hello\";\n    else\n        cout << \"Bye\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "Hello"
    }
  },
  {
    "id": "q3-04",
    "chapter": 3,
    "topic": "Câu lệnh if",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho đoạn chương trình có if không dùng ngoặc nhọn dưới đây. Chương trình in ra màn hình gì?",
    "code": "int x = 2;\nif (x > 3)\n    cout << \"A\";\n    cout << \"B\";\ncout << \"C\";",
    "options": [
      "ABC",
      "C",
      "BC",
      "A"
    ],
    "answer": 2,
    "hint": "Khi if không có ngoặc nhọn, chỉ có đúng một câu lệnh đầu tiên thuộc về if.",
    "explain": "x = 2 không lớn hơn 3 nên câu lệnh cout << \"A\" bị bỏ qua. Hai câu lệnh cout << \"B\" và cout << \"C\" nằm ngoài if nên vẫn được thực hiện, cho kết quả BC.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 2;\n    if (x > 3)\n        cout << \"A\";\n        cout << \"B\";\n    cout << \"C\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "BC"
    }
  },
  {
    "id": "q3-05",
    "chapter": 3,
    "topic": "Câu lệnh if",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho đoạn code sau. Phát biểu nào đúng về đoạn code này?",
    "code": "if (a > b);\n    cout << a;\nelse\n    cout << b;",
    "options": [
      "In ra số lớn hơn trong hai số a và b",
      "In ra a nếu a > b, ngược lại in ra b",
      "In ra số nhỏ hơn trong hai số a và b",
      "Lỗi biên dịch, vì dấu ; sau if (a > b) kết thúc câu lệnh if nên else không còn if để kết hợp"
    ],
    "answer": 3,
    "hint": "Chú ý dấu chấm phẩy ngay sau điều kiện if.",
    "explain": "Dấu ; sau if (a > b) tạo thành câu lệnh rỗng và kết thúc câu lệnh if; do đó else đứng tách rời, không có if đi trước nên trình biên dịch báo lỗi."
  },
  {
    "id": "q3-06",
    "chapter": 3,
    "topic": "Câu lệnh if",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho đoạn chương trình dùng phép gán trong điều kiện if dưới đây. Chương trình in ra màn hình gì?",
    "code": "int x = 0;\nif (x = 5)\n    cout << \"Dung\";\nelse\n    cout << \"Sai\";",
    "options": [
      "Sai",
      "Không in gì",
      "Dung",
      "Lỗi biên dịch vì điều kiện không phải phép so sánh"
    ],
    "answer": 2,
    "hint": "Trong điều kiện là phép gán =, giá trị của biểu thức là giá trị được gán.",
    "explain": "x = 5 là phép gán: nó gán 5 cho x và trả về giá trị 5. Vì 5 khác 0 nên điều kiện được coi là đúng, chương trình in ra Dung.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 0;\n    if (x = 5)\n        cout << \"Dung\";\n    else\n        cout << \"Sai\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "Dung"
    }
  },
  {
    "id": "q3-07",
    "chapter": 3,
    "topic": "Câu lệnh if",
    "difficulty": "Khó",
    "points": 200,
    "question": "Biểu thức điều kiện nào sau đây đúng khi kiểm tra x là số nguyên nằm trong đoạn từ 1 đến 100 và không chia hết cho 5?",
    "options": [
      "x >= 1 || x <= 100 && x % 5 != 0",
      "x >= 1 && x <= 100 && x % 5 != 0",
      "x > 1 && x < 100 && x % 5 != 0",
      "1 <= x <= 100 && x % 5 != 0"
    ],
    "answer": 1,
    "hint": "Cần kết hợp các điều kiện đơn bằng &&, mỗi so sánh phải viết thành một điều kiện riêng.",
    "explain": "Phải dùng && để cả ba điều kiện cùng đúng. C++ không cho viết dây chuyền 1 <= x <= 100 (được hiểu là (1 <= x) <= 100 và luôn đúng), còn dùng || ở điều kiện đầu sẽ nhận cả những số ngoài đoạn và số chia hết cho 5."
  },
  {
    "id": "q3-08",
    "chapter": 3,
    "topic": "Câu lệnh if",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho đoạn chương trình kiểm tra điều kiện a > 3 && b != 0 dưới đây. Chương trình in ra màn hình gì?",
    "code": "int a = 5, b = 0;\nif (a > 3 && b != 0)\n    cout << a / b;\nelse\n    cout << \"An toan\";",
    "options": [
      "An toan",
      "0",
      "5",
      "Chương trình bị lỗi chia cho 0"
    ],
    "answer": 0,
    "hint": "Điều kiện kết hợp bởi && chỉ đúng khi cả hai vế đều đúng.",
    "explain": "a > 3 đúng nhưng b != 0 sai (b = 0), nên điều kiện kết hợp sai; chương trình không thực hiện phép chia a / b mà in ra nhánh else.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 5, b = 0;\n    if (a > 3 && b != 0)\n        cout << a / b;\n    else\n        cout << \"An toan\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "An toan"
    }
  },
  {
    "id": "q3-09",
    "chapter": 3,
    "topic": "if...else & điều kiện",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong C++, khi một biểu thức được dùng làm điều kiện của if, giá trị nào được coi là sai (false)?",
    "options": [
      "Giá trị bằng 1",
      "Mọi giá trị khác 0",
      "Giá trị bằng 0",
      "Giá trị âm"
    ],
    "answer": 2,
    "hint": "Quy ước: 0 là sai, khác 0 là đúng.",
    "explain": "Trong C++, biểu thức điều kiện có giá trị bằng 0 được coi là sai, mọi giá trị khác 0 (kể cả số âm) được coi là đúng."
  },
  {
    "id": "q3-10",
    "chapter": 3,
    "topic": "if...else & điều kiện",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho đoạn chương trình tính b theo dấu của a dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int a = -5, b;\nif (a > 0)\n    b = 2 * a + 1;\nelse\n    b = -2 * a + 1;\ncout << b;",
    "options": [
      "-9",
      "11",
      "-11",
      "1"
    ],
    "answer": 1,
    "hint": "a = -5 không lớn hơn 0 nên chương trình thực hiện nhánh else.",
    "explain": "a = -5 < 0 nên b = -2 * (-5) + 1 = 10 + 1 = 11.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = -5, b;\n    if (a > 0)\n        b = 2 * a + 1;\n    else\n        b = -2 * a + 1;\n    cout << b;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "11"
    }
  },
  {
    "id": "q3-11",
    "chapter": 3,
    "topic": "if...else & điều kiện",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Câu lệnh nào tương đương với đoạn if...else sau?",
    "code": "if (a > b)\n    max = a;\nelse\n    max = b;",
    "options": [
      "max = (a > b) ? b : a;",
      "max = (a < b) ? a : b;",
      "max = (a >= b) ? b : a;",
      "max = (a > b) ? a : b;"
    ],
    "answer": 3,
    "hint": "Toán tử ba ngôi có dạng điều_kiện ? giá_trị_đúng : giá_trị_sai.",
    "explain": "(a > b) ? a : b trả về a khi a > b, ngược lại trả về b, rồi gán vào max — đúng bằng đoạn if...else đã cho."
  },
  {
    "id": "q3-12",
    "chapter": 3,
    "topic": "if...else & điều kiện",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho đoạn chương trình dùng toán tử ba ngôi dưới đây. Chương trình in ra màn hình số nào?",
    "code": "int a = 6, b = 9;\nint k = (a > b) ? a + b : a * b;\ncout << k;",
    "options": [
      "54",
      "15",
      "45",
      "9"
    ],
    "answer": 0,
    "hint": "a > b là sai nên giá trị của biểu thức ba ngôi là phần đứng sau dấu hai chấm.",
    "explain": "a = 6 không lớn hơn b = 9 nên k = a * b = 6 * 9 = 54.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 6, b = 9;\n    int k = (a > b) ? a + b : a * b;\n    cout << k;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "54"
    }
  },
  {
    "id": "q3-13",
    "chapter": 3,
    "topic": "if...else & điều kiện",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Biểu thức điều kiện nào kiểm tra đúng năm n (dương lịch) là năm nhuận?",
    "options": [
      "n % 4 == 0 || n % 100 == 0",
      "(n % 4 == 0 || n % 100 != 0) && n % 400 == 0",
      "(n % 4 == 0 && n % 100 != 0) || n % 400 == 0",
      "n % 4 == 0 && (n % 100 != 0 || n % 400 == 0)"
    ],
    "answer": 2,
    "hint": "Năm nhuận: chia hết cho 4 và không chia hết cho 100, hoặc chia hết cho 400.",
    "explain": "Điều kiện đúng là (n chia hết cho 4 và không chia hết cho 100) hoặc n chia hết cho 400: ví dụ 2000 là năm nhuận, 1900 không phải năm nhuận."
  },
  {
    "id": "q3-14",
    "chapter": 3,
    "topic": "if...else & điều kiện",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Biểu thức điều kiện nào kiểm tra ba số dương a, b, c là độ dài ba cạnh của một tam giác?",
    "options": [
      "(a + b > c) && (a + c > b) && (b + c > a) && (a > 0) && (b > 0) && (c > 0)",
      "(a + b > c) || (a + c > b) || (b + c > a)",
      "(a + b > c) && (a + c > b)",
      "(a + b >= c) && (a + c >= b) && (b + c >= a) && (a > 0) && (b > 0) && (c > 0)"
    ],
    "answer": 0,
    "hint": "Tổng hai cạnh bất kỳ phải lớn hơn cạnh còn lại và cả ba cạnh phải dương.",
    "explain": "Cần cả ba bất đẳng thức tam giác dùng && (không dùng ||), dùng dấu > nghiêm ngặt (không dùng >= vì ba điểm thẳng hàng không tạo thành tam giác) và kiểm tra a, b, c > 0."
  },
  {
    "id": "q3-15",
    "chapter": 3,
    "topic": "if...else & điều kiện",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho đoạn chương trình gán giá trị logic cho biến bool c dưới đây. Chương trình in ra màn hình gì?",
    "code": "int x = 0, y = 5;\nbool c = (x != 0 || y > 3) && !(x > y);\ncout << c;",
    "options": [
      "0",
      "true",
      "Lỗi biên dịch",
      "1"
    ],
    "answer": 3,
    "hint": "Tính giá trị trong ngoặc trước: x != 0 || y > 3 và !(x > y).",
    "explain": "x != 0 là sai nhưng y > 3 (5 > 3) đúng nên vế trái của && đúng; x > y là sai nên !(x > y) đúng; đúng && đúng = đúng. cout in giá trị bool đúng dưới dạng 1.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 0, y = 5;\n    bool c = (x != 0 || y > 3) && !(x > y);\n    cout << c;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "1"
    }
  },
  {
    "id": "q3-16",
    "chapter": 3,
    "topic": "if...else & điều kiện",
    "difficulty": "Khó",
    "points": 200,
    "question": "Biểu thức !((a > 0) && (b > 0)) tương đương với biểu thức nào sau đây?",
    "options": [
      "(a <= 0) && (b <= 0)",
      "(a <= 0) || (b <= 0)",
      "(a > 0) || (b > 0)",
      "(a < 0) || (b < 0)"
    ],
    "answer": 1,
    "hint": "Phủ định của phép && (luật De Morgan): !(P && Q) = !P || !Q.",
    "explain": "Theo luật De Morgan, phủ định của (a > 0) && (b > 0) là (a <= 0) || (b <= 0): chỉ cần ít nhất một số không dương là biểu thức đúng."
  },
  {
    "id": "q3-17",
    "chapter": 3,
    "topic": "If lồng & nhiều lựa chọn",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Xét chương trình giải phương trình bậc nhất ax + b = 0 (a, b là số thực đọc từ bàn phím) như sau. Khi a = 0 và b = 0, chương trình in ra gì?",
    "code": "double a, b;\ncin >> a >> b;\nif (a == 0) {\n    if (b == 0)\n        cout << \"Phuong trinh vo so nghiem\";\n    else\n        cout << \"Phuong trinh vo nghiem\";\n} else\n    cout << \"Nghiem cua phuong trinh la: \" << -b / a;",
    "options": [
      "Phuong trinh vo so nghiem",
      "Phuong trinh vo nghiem",
      "Nghiem cua phuong trinh la: 0",
      "Chuong trinh bao loi chia cho 0"
    ],
    "answer": 0,
    "hint": "a = 0 nên chương trình đi vào nhánh if bên trong và kiểm tra tiếp b.",
    "explain": "Với a = 0, chương trình kiểm tra if (b == 0); b = 0 nên điều kiện đúng và in ra Phuong trinh vo so nghiem."
  },
  {
    "id": "q3-18",
    "chapter": 3,
    "topic": "If lồng & nhiều lựa chọn",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho đoạn chương trình giải phương trình bậc nhất với a = 2, b = -6 dưới đây. Chương trình in ra màn hình gì?",
    "code": "double a = 2, b = -6;\nif (a == 0) {\n    if (b == 0)\n        cout << \"Vo so nghiem\";\n    else\n        cout << \"Vo nghiem\";\n} else\n    cout << -b / a;",
    "options": [
      "-3",
      "1.5",
      "0",
      "3"
    ],
    "answer": 3,
    "hint": "a = 2 khác 0 nên chương trình in nghiệm -b / a.",
    "explain": "a = 2 khác 0 nên phương trình có nghiệm duy nhất x = -b / a = -(-6) / 2 = 3.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 2, b = -6;\n    if (a == 0) {\n        if (b == 0)\n            cout << \"Vo so nghiem\";\n        else\n            cout << \"Vo nghiem\";\n    } else\n        cout << -b / a;\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "3"
    }
  },
  {
    "id": "q3-19",
    "chapter": 3,
    "topic": "If lồng & nhiều lựa chọn",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Quy tắc quy đổi điểm số sang điểm chữ: từ 8.5 trở lên là A; từ 7.0 đến dưới 8.5 là B; từ 5.5 đến dưới 7.0 là C; từ 4.0 đến dưới 5.5 là D; dưới 4.0 là F. Điểm 7.0 được quy đổi thành điểm chữ nào?",
    "options": [
      "A",
      "C",
      "B",
      "D"
    ],
    "answer": 2,
    "hint": "Chú ý ngưỡng 'từ 7.0' được tính vào điểm B.",
    "explain": "7.0 nằm trong khoảng từ 7.0 đến dưới 8.5 nên là điểm B (điểm A phải từ 8.5 trở lên)."
  },
  {
    "id": "q3-20",
    "chapter": 3,
    "topic": "If lồng & nhiều lựa chọn",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau đọc điểm d (thang 10) và quy đổi sang điểm chữ. Với d = 6.9, chương trình in ra gì?",
    "code": "double d;\ncin >> d;\nif (d >= 8.5) cout << \"A\";\nelse if (d >= 7.0) cout << \"B\";\nelse if (d >= 5.5) cout << \"C\";\nelse if (d >= 4.0) cout << \"D\";\nelse cout << \"F\";",
    "options": [
      "B",
      "C",
      "D",
      "F"
    ],
    "answer": 1,
    "hint": "Xét lần lượt từ điều kiện đầu: 6.9 không lớn hơn hoặc bằng 8.5, không lớn hơn hoặc bằng 7.0 nhưng lớn hơn hoặc bằng 5.5.",
    "explain": "d = 6.9 không thỏa d >= 8.5 và d >= 7.0, nhưng thỏa d >= 5.5 nên in ra C.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double d;\n    cin >> d;\n    if (d >= 8.5) cout << \"A\";\n    else if (d >= 7.0) cout << \"B\";\n    else if (d >= 5.5) cout << \"C\";\n    else if (d >= 4.0) cout << \"D\";\n    else cout << \"F\";\n    return 0;\n}\n",
      "stdin": "6.9\n",
      "stdout": "C"
    }
  },
  {
    "id": "q3-21",
    "chapter": 3,
    "topic": "If lồng & nhiều lựa chọn",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Một cửa hàng giảm giá theo số lượng sản phẩm khách mua: từ 10 sản phẩm trở lên giảm 30%; nhiều hơn 4 và ít hơn 10 sản phẩm giảm 15%; từ 4 sản phẩm trở xuống không giảm. Biểu thức điều kiện nào đúng cho trường hợp giảm 15% (với sl là số lượng)?",
    "options": [
      "sl > 4 && sl < 10",
      "sl >= 4 && sl < 10",
      "sl > 4 || sl < 10",
      "sl >= 4 && sl <= 10"
    ],
    "answer": 0,
    "hint": "Trường hợp này là 'lớn hơn 4' và đồng thời 'nhỏ hơn 10'.",
    "explain": "Giảm 15% khi số lượng lớn hơn 4 và nhỏ hơn 10, phải dùng && và dấu so sánh nghiêm ngặt: sl > 4 && sl < 10."
  },
  {
    "id": "q3-22",
    "chapter": 3,
    "topic": "If lồng & nhiều lựa chọn",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho đoạn chương trình có if lồng nhau không dùng ngoặc nhọn dưới đây. Chương trình in ra màn hình gì?",
    "code": "int a = -4, b = 10;\nif (a > 0)\n    if (b % a == 0)\n        cout << \"A\";\n    else\n        cout << \"B\";\ncout << \"C\";",
    "options": [
      "AC",
      "BC",
      "A",
      "C"
    ],
    "answer": 3,
    "hint": "Chú ý else thuộc về if nào và điều kiện của if ngoài cùng.",
    "explain": "else gắn với if (b % a == 0) bên trong, còn cả khối if lồng đó nằm trong if (a > 0). Vì a = -4 không dương nên bỏ qua toàn bộ, chỉ thực hiện cout << \"C\".",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = -4, b = 10;\n    if (a > 0)\n        if (b % a == 0)\n            cout << \"A\";\n        else\n            cout << \"B\";\n    cout << \"C\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "C"
    }
  },
  {
    "id": "q3-23",
    "chapter": 3,
    "topic": "If lồng & nhiều lựa chọn",
    "difficulty": "Khó",
    "points": 200,
    "question": "Đoạn chương trình sau dùng để quy đổi điểm chữ theo ngưỡng 8.5/7.0/5.5/4.0. Với d = 9, chương trình in ra gì?",
    "code": "int d = 9;\nif (d >= 4) cout << \"D\";\nelse if (d >= 5.5) cout << \"C\";\nelse if (d >= 7.0) cout << \"B\";\nelse if (d >= 8.5) cout << \"A\";\nelse cout << \"F\";",
    "options": [
      "A",
      "D",
      "B",
      "F"
    ],
    "answer": 1,
    "hint": "Trong cấu trúc if...else if, điều kiện được xét từ trên xuống và nhánh đầu tiên đúng sẽ được thực hiện.",
    "explain": "d = 9 thỏa mãn ngay điều kiện đầu tiên d >= 4 nên in ra D; các nhánh else if phía sau bị bỏ qua dù 9 cũng lớn hơn hoặc bằng 8.5. Muốn đúng phải xét từ ngưỡng cao xuống thấp.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int d = 9;\n    if (d >= 4) cout << \"D\";\n    else if (d >= 5.5) cout << \"C\";\n    else if (d >= 7.0) cout << \"B\";\n    else if (d >= 8.5) cout << \"A\";\n    else cout << \"F\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "D"
    }
  },
  {
    "id": "q3-24",
    "chapter": 3,
    "topic": "If lồng & nhiều lựa chọn",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Trong C++, khi các câu lệnh if lồng nhau mà không dùng ngoặc nhọn, mỗi từ khóa else sẽ được kết hợp với if nào?",
    "options": [
      "if ngoài cùng (if đầu tiên)",
      "if nằm ngay sau else trong chương trình",
      "if gần nhất phía trước chưa có else",
      "Tất cả các if đang mở ở cùng thời điểm"
    ],
    "answer": 2,
    "hint": "Quy tắc: else gắn với if gần nhất chưa có else.",
    "explain": "C++ quy định else luôn kết hợp với if chưa có else gần nhất ở phía trước; muốn else thuộc if ngoài cần dùng ngoặc nhọn cho rõ ràng."
  },
  {
    "id": "q3-25",
    "chapter": 3,
    "topic": "switch...case",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Biểu thức đặt trong switch (biểu thức) được phép có kiểu dữ liệu nào theo tài liệu môn học?",
    "options": [
      "Chỉ kiểu int",
      "Kiểu số thực double hoặc float",
      "Kiểu chuỗi string",
      "Kiểu nguyên, kiểu kí tự hoặc kiểu bool"
    ],
    "answer": 3,
    "hint": "Nhớ lại ví dụ switch với biến int và biến char.",
    "explain": "Biểu thức trong switch phải có kiểu nguyên, kí tự hoặc bool; không dùng số thực hay chuỗi làm biểu thức switch."
  },
  {
    "id": "q3-26",
    "chapter": 3,
    "topic": "switch...case",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho đoạn chương trình switch không dùng break sau các case dưới đây. Chương trình in ra màn hình gì?",
    "code": "int x = 2;\nswitch (x) {\n    case 1: cout << \"A\";\n    case 2: cout << \"B\";\n    case 3: cout << \"C\";\n    default: cout << \"D\";\n}",
    "options": [
      "B",
      "AB",
      "BCD",
      "D"
    ],
    "answer": 2,
    "hint": "Không có break sau các case nên sau khi vào case 2 chương trình chạy tiếp các case phía dưới.",
    "explain": "x = 2 khớp case 2 nên in B; do thiếu break, chương trình thực hiện tiếp case 3 (in C) và default (in D), nên kết quả là BCD.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 2;\n    switch (x) {\n        case 1: cout << \"A\";\n        case 2: cout << \"B\";\n        case 3: cout << \"C\";\n        default: cout << \"D\";\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "BCD"
    }
  },
  {
    "id": "q3-27",
    "chapter": 3,
    "topic": "switch...case",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho đoạn chương trình switch in tên thứ trong tuần với day = 8 dưới đây. Chương trình in ra màn hình gì?",
    "code": "int day = 8;\nswitch (day) {\n    case 2: cout << \"Thu hai\"; break;\n    case 3: cout << \"Thu ba\"; break;\n    case 4: cout << \"Thu tu\"; break;\n    case 5: cout << \"Thu nam\"; break;\n    case 6: cout << \"Thu sau\"; break;\n    case 7: cout << \"Thu bay\"; break;\n    default: cout << \"Chu nhat\";\n}",
    "options": [
      "Chu nhat",
      "Thu bay",
      "Khong in gi",
      "Thu sau"
    ],
    "answer": 0,
    "hint": "day = 8 không khớp case nào nên chương trình thực hiện nhánh default.",
    "explain": "Không có case nào có giá trị 8, vì vậy nhánh default được thực hiện và in ra Chu nhat.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int day = 8;\n    switch (day) {\n        case 2: cout << \"Thu hai\"; break;\n        case 3: cout << \"Thu ba\"; break;\n        case 4: cout << \"Thu tu\"; break;\n        case 5: cout << \"Thu nam\"; break;\n        case 6: cout << \"Thu sau\"; break;\n        case 7: cout << \"Thu bay\"; break;\n        default: cout << \"Chu nhat\";\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "Chu nhat"
    }
  },
  {
    "id": "q3-28",
    "chapter": 3,
    "topic": "switch...case",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình sau đọc một kí tự rồi quy đổi điểm chữ sang thang 4. Nếu người dùng nhập b (chữ thường) thì chương trình in ra gì?",
    "code": "char c;\ncin >> c;\nc = toupper(c);\nswitch (c) {\n    case 'A': cout << \"Diem A\"; break;\n    case 'B': cout << \"Diem B\"; break;\n    case 'C': cout << \"Diem C\"; break;\n    default: cout << \"Khong hop le\";\n}",
    "options": [
      "Diem A",
      "Diem B",
      "Khong hop le",
      "Diem C"
    ],
    "answer": 1,
    "hint": "Hàm toupper chuyển kí tự thường thành kí tự hoa trước khi switch.",
    "explain": "toupper('b') = 'B', sau đó switch('B') khớp case 'B' và in ra Diem B.",
    "verify": {
      "code": "#include <iostream>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    char c;\n    cin >> c;\n    c = toupper(c);\n    switch (c) {\n        case 'A': cout << \"Diem A\"; break;\n        case 'B': cout << \"Diem B\"; break;\n        case 'C': cout << \"Diem C\"; break;\n        default: cout << \"Khong hop le\";\n    }\n    return 0;\n}\n",
      "stdin": "b\n",
      "stdout": "Diem B"
    }
  },
  {
    "id": "q3-29",
    "chapter": 3,
    "topic": "switch...case",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho đoạn chương trình switch gộp nhiều case cho các nguyên âm dưới đây. Chương trình in ra màn hình gì?",
    "code": "char c = 'e';\nswitch (c) {\n    case 'a':\n    case 'e':\n    case 'i': cout << \"Nguyen am\"; break;\n    case 'b': cout << \"Phu am\"; break;\n    default: cout << \"Khac\";\n}",
    "options": [
      "Phu am",
      "Khac",
      "Nguyen am",
      "Khong in gi"
    ],
    "answer": 2,
    "hint": "Các case liên tiếp không có break sẽ cùng thực hiện chung một khối lệnh.",
    "explain": "c = 'e' khớp case 'e'; do case này không có lệnh riêng và không có break, chương trình chạy tiếp xuống case 'i' và in ra Nguyen am rồi gặp break.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    char c = 'e';\n    switch (c) {\n        case 'a':\n        case 'e':\n        case 'i': cout << \"Nguyen am\"; break;\n        case 'b': cout << \"Phu am\"; break;\n        default: cout << \"Khac\";\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "Nguyen am"
    }
  },
  {
    "id": "q3-30",
    "chapter": 3,
    "topic": "switch...case",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho đoạn code sau. Kết luận nào đúng?",
    "code": "int x = 2, y = 1;\nswitch (x) {\n    case y: cout << \"Mot\";\n    case 2: cout << \"Hai\";\n}",
    "options": [
      "In ra Mot",
      "Lỗi biên dịch, vì giá trị sau case phải là hằng số, không được là biến y",
      "In ra Hai",
      "In ra MotHai"
    ],
    "answer": 1,
    "hint": "Nhãn case chỉ chấp nhận hằng số (HANG_1, HANG_2, ...).",
    "explain": "Giá trị trong nhãn case phải là biểu thức hằng; dùng biến y làm nhãn case khiến trình biên dịch báo lỗi."
  },
  {
    "id": "q3-31",
    "chapter": 3,
    "topic": "switch...case",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho đoạn chương trình switch có case 1 thiếu break dưới đây. Chương trình in ra màn hình gì?",
    "code": "int k = 1;\nswitch (k) {\n    case 1: cout << \"Mot \";\n    case 2: cout << \"Hai \"; break;\n    case 3: cout << \"Ba \"; break;\n    default: cout << \"Khac\";\n}\ncout << \"!\";",
    "options": [
      "Mot !",
      "Mot Hai Ba !",
      "Hai !",
      "Mot Hai !"
    ],
    "answer": 3,
    "hint": "case 1 không có break nên chương trình chạy tiếp sang case 2 rồi mới dừng.",
    "explain": "k = 1 khớp case 1, in ra Mot ; do thiếu break nên thực hiện tiếp case 2 in ra Hai rồi gặp break; sau switch chương trình in ra !.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int k = 1;\n    switch (k) {\n        case 1: cout << \"Mot \";\n        case 2: cout << \"Hai \"; break;\n        case 3: cout << \"Ba \"; break;\n        default: cout << \"Khac\";\n    }\n    cout << \"!\";\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "Mot Hai !"
    }
  },
  {
    "id": "q3-32",
    "chapter": 3,
    "topic": "switch...case",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho đoạn chương trình switch đặt default ở đầu dưới đây. Chương trình in ra màn hình gì?",
    "code": "int n = 3;\nswitch (n) {\n    default: cout << \"D\";\n    case 3: cout << \"3\"; break;\n    case 4: cout << \"4\";\n}",
    "options": [
      "3",
      "D3",
      "D",
      "34"
    ],
    "answer": 0,
    "hint": "default chỉ được thực hiện khi không có case nào khớp, bất kể nó đặt ở đâu trong switch.",
    "explain": "n = 3 khớp case 3 nên chương trình nhảy tới case 3, in ra 3 rồi gặp break nên dừng; default bị bỏ qua dù được viết ở đầu.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n = 3;\n    switch (n) {\n        default: cout << \"D\";\n        case 3: cout << \"3\"; break;\n        case 4: cout << \"4\";\n    }\n    return 0;\n}\n",
      "stdin": "",
      "stdout": "3"
    }
  }
]);

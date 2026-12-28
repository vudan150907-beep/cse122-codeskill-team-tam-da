window.CODESKILL_MCQ_BANK = (window.CODESKILL_MCQ_BANK || []).concat([
  {
    "id": "q1-01",
    "chapter": 1,
    "topic": "Biểu diễn số nguyên",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Với n = 8 bit, số nguyên không dấu biểu diễn được dải giá trị nào?",
    "options": [
      "0 đến 256",
      "0 đến 255",
      "0 đến 127",
      "-128 đến 127"
    ],
    "answer": 1,
    "hint": "Số nguyên không dấu n bit có giá trị từ 0 đến 2^n - 1.",
    "explain": "Với n = 8 bit, dải biểu diễn của số nguyên không dấu là [0, 2^8 - 1] = [0, 255]."
  },
  {
    "id": "q1-02",
    "chapter": 1,
    "topic": "Biểu diễn số nguyên",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Biểu diễn nhị phân 8 bit của số nguyên không dấu 45 là?",
    "options": [
      "00101011",
      "01011010",
      "00110101",
      "00101101"
    ],
    "answer": 3,
    "hint": "Phân tích 45 thành tổng các lũy thừa của 2: 32 + 8 + 4 + 1.",
    "explain": "45 = 32 + 8 + 4 + 1 = 2^5 + 2^3 + 2^2 + 2^0 nên mã 8 bit là 00101101.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int n = 45;\n    int v = n;\n    for (int i = 7; i >= 0; i--) cout << ((v >> i) & 1);\n    return 0;\n}",
      "stdin": "",
      "stdout": "00101101"
    }
  },
  {
    "id": "q1-03",
    "chapter": 1,
    "topic": "Biểu diễn số nguyên",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Giá trị thập phân của số nguyên không dấu 8 bit có biểu diễn nhị phân 10010110 là bao nhiêu?",
    "options": [
      "150",
      "134",
      "148",
      "166"
    ],
    "answer": 0,
    "hint": "Cộng các lũy thừa của 2 tại những vị trí bit bằng 1.",
    "explain": "10010110 = 2^7 + 2^4 + 2^2 + 2^1 = 128 + 16 + 4 + 2 = 150.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    unsigned int v = 0b10010110;\n    cout << v;\n    return 0;\n}",
      "stdin": "",
      "stdout": "150"
    }
  },
  {
    "id": "q1-04",
    "chapter": 1,
    "topic": "Bù 1 & bù 2",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Với n = 4 bit, số bù một của A = 0110 là?",
    "options": [
      "1010",
      "1001",
      "1000",
      "1111"
    ],
    "answer": 1,
    "hint": "Số bù một nhận được bằng cách đảo ngược tất cả các bit của A.",
    "explain": "Số bù một của A = (2^n - 1) - A, tức đảo ngược tất cả các bit của 0110 thành 1001.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 0b0110;\n    int v = (~a) & 0xF;\n    for (int i = 3; i >= 0; i--) cout << ((v >> i) & 1);\n    return 0;\n}",
      "stdin": "",
      "stdout": "1001"
    }
  },
  {
    "id": "q1-05",
    "chapter": 1,
    "topic": "Bù 1 & bù 2",
    "difficulty": "Khó",
    "points": 200,
    "question": "Biểu diễn 8 bit dạng bù hai của số nguyên có dấu -70 là?",
    "options": [
      "10111001",
      "10111010",
      "01000110",
      "11000110"
    ],
    "answer": 1,
    "hint": "Viết 70 dưới dạng 8 bit, lấy bù một rồi cộng thêm 1.",
    "explain": "70 = 01000110; bù một là 10111001; cộng thêm 1 được số bù hai 10111010.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 70;\n    int v = ((~a) + 1) & 0xFF;\n    for (int i = 7; i >= 0; i--) cout << ((v >> i) & 1);\n    return 0;\n}",
      "stdin": "",
      "stdout": "10111010"
    }
  },
  {
    "id": "q1-06",
    "chapter": 1,
    "topic": "Bitwise",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cho A = 10101010 và B = 00001111 (8 bit). Kết quả phép toán A AND B là?",
    "options": [
      "11111111",
      "10101111",
      "00001010",
      "10100101"
    ],
    "answer": 2,
    "hint": "Phép AND cho kết quả 1 khi cả hai bit cùng bằng 1.",
    "explain": "AND từng cặp bit: 10101010 AND 00001111 = 00001010 (chỉ các bit 1 của B trùng với bit 1 của A mới giữ được).",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A = 0b10101010, B = 0b00001111;\n    int v = A & B;\n    for (int i = 7; i >= 0; i--) cout << ((v >> i) & 1);\n    return 0;\n}",
      "stdin": "",
      "stdout": "00001010"
    }
  },
  {
    "id": "q1-07",
    "chapter": 1,
    "topic": "Bitwise",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Cho A = 11001010 và B = 10101100 (8 bit). Kết quả phép toán A OR B là?",
    "options": [
      "01100110",
      "11101110",
      "00110001",
      "10001000"
    ],
    "answer": 1,
    "hint": "Phép OR cho kết quả 1 khi có ít nhất một trong hai bit bằng 1.",
    "explain": "OR từng cặp bit: 11001010 OR 10101100 = 11101110.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A = 0b11001010, B = 0b10101100;\n    int v = A | B;\n    for (int i = 7; i >= 0; i--) cout << ((v >> i) & 1);\n    return 0;\n}",
      "stdin": "",
      "stdout": "11101110"
    }
  },
  {
    "id": "q1-08",
    "chapter": 1,
    "topic": "Số thực IEEE 754",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong chuẩn IEEE 754 dạng 32 bit, độ lệch (bias) dùng để tính phần mũ E = e - bias bằng bao nhiêu?",
    "options": [
      "127",
      "255",
      "128",
      "1023"
    ],
    "answer": 0,
    "hint": "Độ lệch của dạng 32 bit nhỏ hơn của dạng 64 bit (1023).",
    "explain": "Dạng 32 bit có bias b = 127 (E = e - 127); dạng 64 bit có bias 1023, dạng 80 bit có bias 16383."
  },
  {
    "id": "q1-09",
    "chapter": 1,
    "topic": "Số thực IEEE 754",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Số thực 32 bit theo chuẩn IEEE 754 có dạng nhị phân 0011 1111 1000 0000 0000 0000 0000 0000 (hexa 3F800000) biểu diễn giá trị nào?",
    "options": [
      "127.0",
      "2.0",
      "1.0",
      "0.0"
    ],
    "answer": 2,
    "hint": "Tách bit dấu S, phần mũ e và phần lẻ m rồi áp dụng công thức (-1)^S x 1.m x 2^(e-127).",
    "explain": "S = 0 (dương), e = 127 nên E = 127 - 127 = 0, m = 0 nên M = 1.0; giá trị là 1.0 x 2^0 = 1.0.",
    "verify": {
      "code": "#include <iostream>\n#include <cstring>\n#include <cstdint>\n#include <iomanip>\nusing namespace std;\nint main() {\n    unsigned int bits = 0x3F800000u;\n    float f;\n    memcpy(&f, &bits, sizeof(f));\n    cout << fixed << setprecision(1) << f;\n    return 0;\n}",
      "stdin": "",
      "stdout": "1.0"
    }
  },
  {
    "id": "q1-10",
    "chapter": 1,
    "topic": "ASCII & Unicode",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong bảng mã ASCII, mã thập phân của ký tự 'A' là bao nhiêu?",
    "options": [
      "97",
      "48",
      "65",
      "66"
    ],
    "answer": 2,
    "hint": "Các chữ cái hoa 'A' đến 'Z' có mã từ 41h đến 5Ah.",
    "explain": "26 chữ hoa 'A' đến 'Z' có mã từ 41h đến 5Ah, tức 65 đến 90 ở hệ thập phân; ký tự 'a' có mã 97.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    cout << (int)'A';\n    return 0;\n}",
      "stdin": "",
      "stdout": "65"
    }
  },
  {
    "id": "q1-11",
    "chapter": 1,
    "topic": "Thuật toán & lưu đồ",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Trong lưu đồ thuật toán, khối hình thoi dùng để biểu diễn?",
    "options": [
      "Thao tác tính toán",
      "Nhập/xuất dữ liệu",
      "Kiểm tra điều kiện, rẽ nhánh",
      "Bắt đầu/kết thúc"
    ],
    "answer": 2,
    "hint": "Khối này có một luồng vào và hai luồng ra (Đúng/Sai).",
    "explain": "Khối điều kiện là hình thoi chứa điều kiện/biểu thức logic, có một luồng vào và hai luồng ra. Hình chữ nhật là thao tác tính toán, hình bình hành là vào/ra dữ liệu."
  },
  {
    "id": "q1-12",
    "chapter": 1,
    "topic": "Thuật toán & lưu đồ",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đặc trưng nào của thuật toán yêu cầu với mọi dữ liệu vào, thuật toán phải cho ra kết quả sau một thời gian hữu hạn?",
    "options": [
      "Tính hữu hạn",
      "Tính hiệu quả",
      "Tính xác định",
      "Tính tổng quát"
    ],
    "answer": 0,
    "hint": "Đây là đặc trưng nói về việc thuật toán phải kết thúc, không chạy mãi.",
    "explain": "Tính hữu hạn: trong mọi trường hợp dữ liệu vào, thuật toán phải kết thúc sau hữu hạn bước. Tính xác định đòi hỏi các bước rõ ràng, không nhập nhằng."
  },
  {
    "id": "q1-13",
    "chapter": 1,
    "topic": "Thuật toán & lưu đồ",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra màn hình kết quả gì?",
    "code": "int x = 3, y = 8, t;\nt = x;\nx = y;\ny = t;\ncout << x << \" \" << y;",
    "options": [
      "3 3",
      "3 8",
      "8 3",
      "8 8"
    ],
    "answer": 2,
    "hint": "Đây là thuật toán hoán đổi giá trị hai biến dùng biến trung gian t.",
    "explain": "Biến trung gian t giữ giá trị của x (3), sau đó x nhận y (8) và y nhận lại t (3), nên in ra 8 3.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int x = 3, y = 8, t;\n    t = x;\n    x = y;\n    y = t;\n    cout << x << \" \" << y;\n    return 0;\n}",
      "stdin": "",
      "stdout": "8 3"
    }
  },
  {
    "id": "q1-14",
    "chapter": 1,
    "topic": "Thuật toán & lưu đồ",
    "difficulty": "Khó",
    "points": 200,
    "question": "Với bài toán Tháp Hà Nội (N > 2 đĩa), để chuyển N đĩa từ cọc A sang cọc B dùng cọc C làm trung gian, cách làm tổng quát là?",
    "options": [
      "Chuyển N-1 đĩa từ A sang B (trung gian C), chuyển đĩa lớn nhất từ A sang C, rồi chuyển N-1 đĩa từ B sang C (trung gian A)",
      "Chuyển N-1 đĩa từ B sang C (trung gian A), chuyển đĩa lớn nhất từ A sang B, rồi chuyển N-1 đĩa từ C sang A (trung gian B)",
      "Chuyển lần lượt từng đĩa từ A sang B mà không cần dùng cọc trung gian C",
      "Chuyển N-1 đĩa từ A sang C (trung gian B), chuyển đĩa lớn nhất từ A sang B, rồi chuyển N-1 đĩa từ C sang B (trung gian A)"
    ],
    "answer": 3,
    "hint": "Đĩa lớn nhất chỉ được chuyển khi N-1 đĩa nhỏ đã được dời sang cọc C.",
    "explain": "Tháp Hà Nội là thuật toán đệ quy: ThapHanoi(N-1, A, C, B); Print(A->B); ThapHanoi(N-1, C, B, A)."
  },
  {
    "id": "q1-15",
    "chapter": 1,
    "topic": "Biểu diễn số nguyên",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Giá trị của số nguyên có dấu 8 bit có biểu diễn nhị phân 11010010 là bao nhiêu?",
    "options": [
      "210",
      "-46",
      "-42",
      "-48"
    ],
    "answer": 1,
    "hint": "Bit đầu bằng 1 nên số âm: giá trị = -2^7 + tổng các trọng số của các bit 1 còn lại.",
    "explain": "Bit dấu bằng 1 nên số âm: -2^7 + 2^6 + 2^4 + 2^1 = -128 + 64 + 16 + 2 = -46.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    signed char v = (signed char)0b11010010;\n    cout << (int)v;\n    return 0;\n}",
      "stdin": "",
      "stdout": "-46"
    }
  },
  {
    "id": "q1-16",
    "chapter": 1,
    "topic": "Bài toán & chương trình",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Theo tài liệu, công thức nào thể hiện quan hệ giữa chương trình, dữ liệu và thuật giải?",
    "options": [
      "Giải thuật + Chương trình = Cấu trúc dữ liệu",
      "Cấu trúc dữ liệu x Giải thuật = Chương trình",
      "Cấu trúc dữ liệu + Chương trình = Giải thuật",
      "Cấu trúc dữ liệu + Giải thuật = Chương trình"
    ],
    "answer": 3,
    "hint": "Giải quyết bài toán trên máy tính gắn với tổ chức dữ liệu và thiết kế giải thuật.",
    "explain": "Tài liệu nêu: Cấu trúc dữ liệu + Giải thuật = Chương trình."
  },
  {
    "id": "q1-17",
    "chapter": 1,
    "topic": "Bitwise",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho A = 11011011 (8 bit). Thực hiện phép AND để xóa 2 bit thấp nhất: A AND 11111100. Kết quả nhận được là?",
    "options": [
      "11011100",
      "11011111",
      "11011000",
      "00100100"
    ],
    "answer": 2,
    "hint": "Mặt nạ có bit 0 tại vị trí cần xóa nên AND sẽ đặt các bit đó thành 0.",
    "explain": "11011011 AND 11111100 = 11011000: hai bit thấp bị xóa thành 0, các bit còn lại giữ nguyên.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    int A = 0b11011011, mask = 0b11111100;\n    int v = A & mask;\n    for (int i = 7; i >= 0; i--) cout << ((v >> i) & 1);\n    return 0;\n}",
      "stdin": "",
      "stdout": "11011000"
    }
  },
  {
    "id": "q1-18",
    "chapter": 1,
    "topic": "Bài toán & chương trình",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Chương trình dịch không báo lỗi cú pháp, chương trình chạy được nhưng cho kết quả sai do người viết đã mã hóa sai giải thuật (hoặc giải thuật sai). Theo tài liệu, đây là loại lỗi nào?",
    "options": [
      "Lỗi cú pháp",
      "Lỗi tràn bộ nhớ",
      "Lỗi kết nối",
      "Lỗi ngữ nghĩa"
    ],
    "answer": 3,
    "hint": "Loại lỗi này chỉ phát hiện được khi chạy thử và đối chiếu kết quả với giải thuật.",
    "explain": "Tài liệu chia lỗi ở bước hiệu chỉnh chương trình thành lỗi cú pháp (viết sai cú pháp ngôn ngữ lập trình) và lỗi ngữ nghĩa (mã hóa sai giải thuật hoặc giải thuật sai)."
  },
  {
    "id": "q1-19",
    "chapter": 1,
    "topic": "Số thực IEEE 754",
    "difficulty": "Khó",
    "points": 200,
    "question": "Biểu diễn của số thực 9.6875 theo chuẩn IEEE 754 dạng 32 bit là số hexa nào?",
    "options": [
      "411B8000",
      "401B0000",
      "41190000",
      "411B0000"
    ],
    "answer": 3,
    "hint": "Đổi 9.6875 sang nhị phân, chuẩn hóa về 1.m x 2^E rồi tính e = E + 127.",
    "explain": "9.6875 = 1001.1011(2) = 1.0011011 x 2^3; S = 0, e = 127 + 3 = 130 = 10000010, m = 0011011...; ghép lại thành 0100 0001 0001 1011 0000... = 411B0000(16).",
    "verify": {
      "code": "#include <iostream>\n#include <cstring>\n#include <cstdint>\nusing namespace std;\nint main() {\n    float f = 9.6875f;\n    unsigned int bits;\n    memcpy(&bits, &f, sizeof(bits));\n    cout << uppercase << hex << bits;\n    return 0;\n}",
      "stdin": "",
      "stdout": "411B0000"
    }
  },
  {
    "id": "q1-20",
    "chapter": 1,
    "topic": "Thuật toán & lưu đồ",
    "difficulty": "Dễ",
    "points": 100,
    "question": "Cơ cấu thể hiện trình tự thực hiện các thao tác trong thuật toán được gọi là cấu trúc điều khiển. Có bao nhiêu loại cấu trúc điều khiển cơ bản?",
    "options": [
      "3 loại: tuần tự, lặp, rẽ nhánh",
      "3 loại: gán, lặp, nhảy",
      "2 loại: tuần tự và rẽ nhánh",
      "4 loại: tuần tự, lặp, rẽ nhánh, đệ quy"
    ],
    "answer": 0,
    "hint": "Tài liệu nêu các thao tác có thể thực hiện lần lượt, lặp lại hoặc chọn một trong hai hướng.",
    "explain": "Tài liệu nêu có 3 loại cấu trúc điều khiển cơ bản: Tuần tự, Lặp, Rẽ nhánh."
  },
  {
    "id": "q1-21",
    "chapter": 1,
    "topic": "ASCII & Unicode",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Đoạn code sau in ra màn hình giá trị nào?",
    "code": "char c = 'a';\ncout << (c - 'A');",
    "options": [
      "32",
      "97",
      "65",
      "0"
    ],
    "answer": 0,
    "hint": "Trong bảng mã ASCII, 'a' có mã 97 và 'A' có mã 65.",
    "explain": "Trong bảng mã ASCII, 'a' = 97 và 'A' = 65 nên hiệu 'a' - 'A' = 97 - 65 = 32.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    char c = 'a';\n    cout << (c - 'A');\n    return 0;\n}",
      "stdin": "",
      "stdout": "32"
    }
  },
  {
    "id": "q1-22",
    "chapter": 1,
    "topic": "Số thực IEEE 754",
    "difficulty": "Khó",
    "points": 200,
    "question": "Số thực 32 bit theo chuẩn IEEE 754 có dạng hexa C1560000 biểu diễn giá trị thập phân nào?",
    "options": [
      "-13.375",
      "-13.5",
      "-6.6875",
      "13.375"
    ],
    "answer": 0,
    "hint": "Đổi C1560000 sang nhị phân, xác định S, e, m rồi tính (-1)^S x 1.m x 2^(e-127).",
    "explain": "S = 1 (âm), e = 10000010 = 130 nên E = 3, m = 101011...0 nên M = 1.101011; giá trị = -1.101011 x 2^3 = -1101.011(2) = -13.375.",
    "verify": {
      "code": "#include <iostream>\n#include <cstring>\n#include <cstdint>\n#include <iomanip>\nusing namespace std;\nint main() {\n    unsigned int bits = 0xC1560000u;\n    float f;\n    memcpy(&f, &bits, sizeof(f));\n    cout << fixed << setprecision(3) << f;\n    return 0;\n}",
      "stdin": "",
      "stdout": "-13.375"
    }
  },
  {
    "id": "q1-23",
    "chapter": 1,
    "topic": "Bài toán & chương trình",
    "difficulty": "Trung bình",
    "points": 150,
    "question": "Thứ tự đúng của các bước giải quyết bài toán trên máy tính là?",
    "options": [
      "Xác định bài toán -> Lựa chọn phương pháp giải -> Xây dựng thuật toán/thuật giải -> Cài đặt chương trình -> Hiệu chỉnh chương trình -> Thực hiện chương trình",
      "Xác định bài toán -> Xây dựng thuật toán -> Lựa chọn phương pháp giải -> Cài đặt chương trình -> Hiệu chỉnh chương trình -> Thực hiện chương trình",
      "Xác định bài toán -> Lựa chọn phương pháp giải -> Cài đặt chương trình -> Xây dựng thuật toán -> Hiệu chỉnh chương trình -> Thực hiện chương trình",
      "Lựa chọn phương pháp giải -> Xác định bài toán -> Xây dựng thuật toán -> Cài đặt chương trình -> Thực hiện chương trình -> Hiệu chỉnh chương trình"
    ],
    "answer": 0,
    "hint": "Phải xác định bài toán trước, rồi mới chọn phương pháp và xây dựng thuật giải; hiệu chỉnh xong mới thực hiện chính thức.",
    "explain": "Tài liệu nêu 6 bước theo thứ tự: (1) Xác định bài toán, (2) Lựa chọn phương pháp giải, (3) Xây dựng thuật toán hoặc thuật giải, (4) Cài đặt chương trình, (5) Hiệu chỉnh chương trình, (6) Thực hiện chương trình."
  },
  {
    "id": "q1-24",
    "chapter": 1,
    "topic": "Bù 1 & bù 2",
    "difficulty": "Khó",
    "points": 200,
    "question": "Số nguyên có dấu 8 bit có biểu diễn nhị phân 10000000 có giá trị thập phân là bao nhiêu?",
    "options": [
      "0",
      "128",
      "-127",
      "-128"
    ],
    "answer": 3,
    "hint": "Bit đầu bằng 1 là bit dấu, trọng số -2^7; các bit còn lại đều bằng 0.",
    "explain": "Theo công thức giá trị số có dấu: -2^7 + 0 = -128. Đây là giá trị nhỏ nhất trong dải [-128, 127] của số có dấu 8 bit.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint main() {\n    signed char v = (signed char)0b10000000;\n    cout << (int)v;\n    return 0;\n}",
      "stdin": "",
      "stdout": "-128"
    }
  },
  {
    "id": "q1-25",
    "chapter": 1,
    "topic": "Thuật toán & lưu đồ",
    "difficulty": "Khó",
    "points": 200,
    "question": "Cho hàm đệ quy F(n): nếu n = 0 thì trả về 1, ngược lại trả về n * F(n - 1). Đoạn code sau in ra giá trị nào?",
    "code": "int F(int n){\n    if (n == 0) return 1;\n    return n * F(n - 1);\n}\ncout << F(5);",
    "options": [
      "720",
      "120",
      "24",
      "60"
    ],
    "answer": 1,
    "hint": "n = 0 là phần cơ sở (điều kiện dừng); F(5) = 5 x 4 x 3 x 2 x 1.",
    "explain": "F(0) = 1 là phần cơ sở; F(5) = 5 x 4 x 3 x 2 x 1 x F(0) = 120.",
    "verify": {
      "code": "#include <iostream>\nusing namespace std;\nint F(int n) {\n    if (n == 0) return 1;\n    return n * F(n - 1);\n}\nint main() {\n    cout << F(5);\n    return 0;\n}",
      "stdin": "",
      "stdout": "120"
    }
  }
]);

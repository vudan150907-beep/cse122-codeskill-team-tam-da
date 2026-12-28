window.ARENA_CODING_CHALLENGES = [
  {
    "id": "cc01",
    "title": "Đổi giây sang giờ, phút, giây",
    "topic": "Nhập xuất & Toán tử",
    "difficulty": "Dễ",
    "points": 100,
    "form": "Một dòng",
    "description": "Chương trình đọc vào số nguyên không âm n là tổng số giây và cần in ra ba số nguyên cách nhau bởi dấu cách: số giờ, số phút, số giây còn lại (1 phút = 60 giây, 1 giờ = 60 phút = 3600 giây). Hãy điền đúng 1 dòng còn thiếu vào vị trí // TODO.",
    "input": "Một dòng gồm số nguyên không âm n (tổng số giây).",
    "output": "Một dòng gồm ba số nguyên h, m, s cách nhau bởi dấu cách.",
    "constraints": [
      "0 <= n <= 10^9",
      "1 giờ = 60 phút = 3600 giây"
    ],
    "tests": [
      {
        "input": "3661\n",
        "output": "1 1 1\n",
        "sample": true
      },
      {
        "input": "59\n",
        "output": "0 0 59\n",
        "sample": true
      }
    ],
    "hints": [
      "1 giờ = 3600 giây nên số giờ là n / 3600.",
      "Phần dư sau khi lấy giờ là n % 3600; số phút là phần dư đó chia 60, số giây là phần dư đó chia lấy dư cho 60.",
      "In ba giá trị cách nhau bởi dấu cách bằng một câu lệnh cout duy nhất."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    // TODO: viết 1 dòng in ra giờ, phút, giây cách nhau bởi dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    cout << n / 3600 << \" \" << (n % 3600) / 60 << \" \" << n % 60;\n    return 0;\n}\n",
    "explanation": "Số giờ = n / 3600; số phút = (n % 3600) / 60; số giây = n % 60. Dùng long long để xử lý n tới 10^9 an toàn. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc02",
    "title": "Tổng các chữ số của số nguyên dương",
    "topic": "Vòng lặp while",
    "difficulty": "Dễ",
    "points": 100,
    "form": "Nhiều dòng",
    "description": "Chương trình đọc số nguyên không âm n và cần in ra tổng các chữ số của n. Khung chương trình đã có phần đọc dữ liệu, khởi tạo biến sum và in kết quả. Hãy viết thêm khối lệnh còn thiếu tại vị trí // TODO để tách từng chữ số của n và cộng vào sum.",
    "input": "Một dòng gồm số nguyên không âm n.",
    "output": "In ra tổng các chữ số của n.",
    "constraints": [
      "0 <= n <= 10^9",
      "Quy ước: tổng các chữ số của 0 là 0"
    ],
    "tests": [
      {
        "input": "1234\n",
        "output": "10\n",
        "sample": true
      },
      {
        "input": "0\n",
        "output": "0\n",
        "sample": true
      }
    ],
    "hints": [
      "Dùng vòng lặp while (n > 0) để xử lý lần lượt từng chữ số.",
      "Chữ số cuối cùng là n % 10; sau khi lấy xong thì bỏ chữ số cuối bằng n /= 10.",
      "Với n = 0, vòng lặp không chạy nên sum giữ nguyên 0, đúng với quy ước."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long sum = 0;\n    // TODO: viết khối lệnh (vòng lặp) tách từng chữ số của n và cộng vào sum\n    cout << sum;\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    cout << sum;\n    return 0;\n}\n",
    "explanation": "Mỗi lần lặp lấy chữ số hàng đơn vị (n % 10) cộng vào sum rồi bỏ chữ số đó (n /= 10). Vòng lặp dừng khi n = 0. Độ phức tạp O(số chữ số của n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc03",
    "title": "Kiểm tra số nguyên tố",
    "topic": "Hàm",
    "difficulty": "Dễ",
    "points": 100,
    "form": "Hoàn thiện hàm",
    "description": "Viết thân hàm laNguyenTo(int n) trả về true nếu n là số nguyên tố, ngược lại trả về false. Hàm main đã đọc n và in ra 1 nếu laNguyenTo(n) đúng, in ra 0 nếu sai. Lưu ý: 0 và 1 không phải số nguyên tố.",
    "input": "Một dòng gồm số nguyên dương n.",
    "output": "In ra 1 nếu n là số nguyên tố, in ra 0 nếu không phải.",
    "constraints": [
      "1 <= n <= 10^9"
    ],
    "tests": [
      {
        "input": "17\n",
        "output": "1\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "0\n",
        "sample": true
      }
    ],
    "hints": [
      "Nếu n < 2 thì n không phải số nguyên tố.",
      "Chỉ cần thử các ước i từ 2 đến sqrt(n), tức là lặp với điều kiện i * i <= n.",
      "Nếu tìm thấy ước thì trả về false; duyệt hết mà không có ước nào thì trả về true."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nbool laNguyenTo(int n) {\n    // TODO: viết thân hàm kiểm tra n có phải số nguyên tố\n    return false;\n}\n\nint main() {\n    int n;\n    cin >> n;\n    cout << (laNguyenTo(n) ? 1 : 0);\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nbool laNguyenTo(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    int n;\n    cin >> n;\n    cout << (laNguyenTo(n) ? 1 : 0);\n    return 0;\n}\n",
    "explanation": "Số nguyên tố là số lớn hơn 1 và chỉ có hai ước là 1 và chính nó. Thử chia n cho mọi i từ 2 đến i * i <= n; nếu có ước thì trả về false. Độ phức tạp O(sqrt(n)), với n <= 10^9 chỉ cần khoảng 31623 phép thử.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc04",
    "title": "Ước chung lớn nhất của hai số nguyên dương",
    "topic": "Vòng lặp while",
    "difficulty": "Dễ",
    "points": 100,
    "form": "Hoàn thiện chương trình",
    "description": "Viết chương trình đọc hai số nguyên dương a, b và in ra ước chung lớn nhất của chúng. Gợi ý dùng thuật toán Euclid: lặp thay (a, b) bằng (b, a % b) cho đến khi b = 0, khi đó a chính là ước chung lớn nhất.",
    "input": "Một dòng gồm hai số nguyên dương a, b.",
    "output": "In ra ước chung lớn nhất của a và b.",
    "constraints": [
      "1 <= a, b <= 10^9"
    ],
    "tests": [
      {
        "input": "12 18\n",
        "output": "6\n",
        "sample": true
      },
      {
        "input": "7 13\n",
        "output": "1\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc a, b bằng kiểu long long.",
      "Khi b khác 0: đặt r = a % b rồi gán a = b, b = r.",
      "Lặp đến khi b = 0 thì in ra a."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: đọc a, b và tính USCLN(a, b) bằng thuật toán Euclid, in kết quả\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    while (b != 0) {\n        long long r = a % b;\n        a = b;\n        b = r;\n    }\n    cout << a;\n    return 0;\n}\n",
    "explanation": "Thuật toán Euclid dựa trên tính chất USCLN(a, b) = USCLN(b, a % b). Lặp đến khi b = 0 thì a là USCLN. Số bước rất nhỏ, độ phức tạp O(log(max(a, b))).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc05",
    "title": "Trung bình cộng của ba số nguyên",
    "topic": "Nhập xuất",
    "difficulty": "Dễ",
    "points": 100,
    "form": "Một dòng",
    "description": "Chương trình đọc ba số nguyên a, b, c, tính trung bình cộng và cần in kết quả với đúng 2 chữ số sau dấu chấm (ví dụ 2.00). Hãy điền đúng 1 dòng còn thiếu tại vị trí // TODO để in giá trị tb theo đúng định dạng.",
    "input": "Một dòng gồm ba số nguyên a, b, c.",
    "output": "In ra trung bình cộng của a, b, c với đúng 2 chữ số sau dấu chấm.",
    "constraints": [
      "-10^9 <= a, b, c <= 10^9",
      "Kết quả in cố định 2 chữ số sau dấu chấm"
    ],
    "tests": [
      {
        "input": "1 2 3\n",
        "output": "2.00\n",
        "sample": true
      },
      {
        "input": "1 1 2\n",
        "output": "1.33\n",
        "sample": true
      }
    ],
    "hints": [
      "Dùng fixed và setprecision(2) của thư viện iomanip.",
      "Cú pháp: cout << fixed << setprecision(2) << tb;"
    ],
    "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    long long a, b, c;\n    cin >> a >> b >> c;\n    double tb = (a + b + c) / 3.0;\n    // TODO: viết 1 dòng in tb với đúng 2 chữ số sau dấu chấm\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    long long a, b, c;\n    cin >> a >> b >> c;\n    double tb = (a + b + c) / 3.0;\n    cout << fixed << setprecision(2) << tb;\n    return 0;\n}\n",
    "explanation": "Chia cho 3.0 để phép chia cho kết quả số thực thay vì chia nguyên. fixed kết hợp setprecision(2) giúp in cố định đúng 2 chữ số sau dấu chấm.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc06",
    "title": "Giá trị lớn nhất trong mảng",
    "topic": "Mảng một chiều",
    "difficulty": "Trung bình",
    "points": 100,
    "form": "Một dòng",
    "description": "Chương trình đọc mảng n số nguyên và khởi tạo mx = a[0]. Hãy điền đúng 1 dòng còn thiếu tại vị trí // TODO để duyệt các phần tử còn lại và cập nhật mx thành giá trị lớn nhất của mảng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra giá trị lớn nhất trong mảng.",
    "constraints": [
      "1 <= n <= 1000",
      "-10^9 <= a[i] <= 10^9"
    ],
    "tests": [
      {
        "input": "5\n4 9 2 9 -1\n",
        "output": "9\n",
        "sample": true
      },
      {
        "input": "1\n-5\n",
        "output": "-5\n",
        "sample": true
      }
    ],
    "hints": [
      "mx đã được khởi tạo bằng a[0], nên chỉ cần duyệt i từ 1 đến n - 1.",
      "Mỗi khi a[i] lớn hơn mx thì gán mx = a[i]."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int mx = a[0];\n    // TODO: viết 1 dòng duyệt các phần tử còn lại và cập nhật mx\n    cout << mx;\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int mx = a[0];\n    for (int i = 1; i < n; i++) if (a[i] > mx) mx = a[i];\n    cout << mx;\n    return 0;\n}\n",
    "explanation": "Khởi tạo mx = a[0] rồi so sánh lần lượt với a[1], ..., a[n-1], cập nhật khi gặp giá trị lớn hơn. Cách này đúng cả khi mảng toàn số âm. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc07",
    "title": "Máy tính bốn phép tính với switch",
    "topic": "switch...case",
    "difficulty": "Trung bình",
    "points": 100,
    "form": "Nhiều dòng",
    "description": "Chương trình đọc biểu thức gồm số nguyên a, phép toán op (một trong +, -, *, /) và số nguyên b; cần tính kết quả theo op (phép / là chia lấy phần nguyên, b khác 0 khi thực hiện /) và in ra kết quả. Hãy viết khối switch còn thiếu tại vị trí // TODO.",
    "input": "Một dòng gồm a, op, b (ví dụ: 6 + 7).",
    "output": "In ra kết quả của phép toán.",
    "constraints": [
      "-10^9 <= a, b <= 10^9",
      "b != 0 khi op là '/'",
      "op thuộc {+, -, *, /}"
    ],
    "tests": [
      {
        "input": "6 + 7\n",
        "output": "13\n",
        "sample": true
      },
      {
        "input": "45 / 6\n",
        "output": "7\n",
        "sample": true
      }
    ],
    "hints": [
      "Dùng switch (op) với các case '+', '-', '*', '/'.",
      "Mỗi case gán kết quả cho kq rồi break để không rơi xuống case bên dưới.",
      "Phép / trên long long là chia lấy phần nguyên."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    char op;\n    cin >> a >> op >> b;\n    long long kq = 0;\n    // TODO: viết khối switch(op) tính kq cho các phép +, -, *, / (chia nguyên)\n    cout << kq;\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    char op;\n    cin >> a >> op >> b;\n    long long kq = 0;\n    switch (op) {\n        case '+': kq = a + b; break;\n        case '-': kq = a - b; break;\n        case '*': kq = a * b; break;\n        case '/': kq = a / b; break;\n    }\n    cout << kq;\n    return 0;\n}\n",
    "explanation": "switch so sánh giá trị của op với từng hằng kí tự; mỗi nhánh tính kq và break để kết thúc switch. a, b dùng long long nên tích tới 10^18 vẫn không tràn.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc08",
    "title": "Lọc các số chẵn trong vector",
    "topic": "Vector",
    "difficulty": "Trung bình",
    "points": 100,
    "form": "Hoàn thiện hàm",
    "description": "Viết thân hàm locChan(const vector<int>& v) trả về một vector mới gồm các số chẵn trong v theo đúng thứ tự xuất hiện. Hàm main đã đọc n và n số nguyên vào vector, gọi locChan rồi in ra số lượng phần tử và các phần tử đó trên cùng một dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Dòng gồm k là số lượng số chẵn, tiếp theo là k số chẵn theo thứ tự trong dãy, cách nhau bởi dấu cách (nếu k = 0 chỉ in 0).",
    "constraints": [
      "1 <= n <= 1000",
      "-10^9 <= v[i] <= 10^9",
      "Số 0 được coi là số chẵn"
    ],
    "tests": [
      {
        "input": "6\n1 2 3 4 5 6\n",
        "output": "3 2 4 6\n",
        "sample": true
      },
      {
        "input": "5\n1 3 5 7 9\n",
        "output": "0\n",
        "sample": true
      }
    ],
    "hints": [
      "Tạo một vector<int> kq rỗng để chứa kết quả.",
      "Duyệt v từ đầu đến cuối, nếu v[i] % 2 == 0 thì kq.push_back(v[i]).",
      "Sau khi duyệt xong thì trả về kq."
    ],
    "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> locChan(const vector<int>& v) {\n    // TODO: viết thân hàm trả về vector các số chẵn trong v\n    return vector<int>();\n}\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++) cin >> v[i];\n    vector<int> kq = locChan(v);\n    cout << kq.size();\n    for (int i = 0; i < (int)kq.size(); i++) cout << \" \" << kq[i];\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> locChan(const vector<int>& v) {\n    vector<int> kq;\n    for (int i = 0; i < (int)v.size(); i++) {\n        if (v[i] % 2 == 0) kq.push_back(v[i]);\n    }\n    return kq;\n}\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++) cin >> v[i];\n    vector<int> kq = locChan(v);\n    cout << kq.size();\n    for (int i = 0; i < (int)kq.size(); i++) cout << \" \" << kq[i];\n    return 0;\n}\n",
    "explanation": "Hàm nhận vector qua tham chiếu const để không sao chép và không sửa dữ liệu gốc. Kết quả được đẩy dần vào vector kq bằng push_back nên giữ nguyên thứ tự xuất hiện. Trong C++, số âm chẵn vẫn có v[i] % 2 == 0. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc09",
    "title": "In tam giác số",
    "topic": "Vòng lặp for",
    "difficulty": "Trung bình",
    "points": 100,
    "form": "Hoàn thiện chương trình",
    "description": "Viết chương trình đọc số nguyên dương n (1 <= n <= 9) và in ra tam giác số gồm n dòng: dòng thứ i gồm các số 1, 2, ..., i cách nhau bởi dấu cách. Ví dụ với n = 3, kết quả gồm 3 dòng: '1', '1 2', '1 2 3'.",
    "input": "Một dòng gồm số nguyên dương n.",
    "output": "In ra n dòng, dòng thứ i chứa các số từ 1 đến i cách nhau bởi dấu cách, không có khoảng trắng thừa cuối dòng.",
    "constraints": [
      "1 <= n <= 9"
    ],
    "tests": [
      {
        "input": "3\n",
        "output": "1\n1 2\n1 2 3\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "1\n",
        "sample": true
      }
    ],
    "hints": [
      "Dùng vòng for ngoài với i từ 1 đến n để điều khiển số dòng.",
      "Vòng for trong với j từ 1 đến i in các số trên dòng thứ i.",
      "Chỉ in dấu cách trước các số từ j = 2 trở đi để không thừa khoảng trắng cuối dòng."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: đọc n và in tam giác số gồm n dòng\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= i; j++) {\n            if (j > 1) cout << \" \";\n            cout << j;\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Hai vòng for lồng nhau: vòng ngoài điều khiển số dòng i (1..n), vòng trong in i số đầu tiên của dòng. Điều kiện j > 1 chèn dấu cách giữa các số nên không có khoảng trắng thừa cuối dòng. Độ phức tạp O(n^2).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc10",
    "title": "Sắp xếp mảng tăng dần bằng nổi bọt",
    "topic": "Sắp xếp",
    "difficulty": "Trung bình",
    "points": 100,
    "form": "Nhiều dòng",
    "description": "Chương trình đọc mảng n số nguyên và cần in ra mảng sau khi sắp xếp tăng dần bằng thuật toán nổi bọt (bubble sort). Khung chương trình đã có phần đọc mảng và in kết quả; hãy viết khối lệnh sắp xếp còn thiếu tại vị trí // TODO.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra n số của mảng đã sắp xếp tăng dần, cách nhau bởi dấu cách trên một dòng.",
    "constraints": [
      "1 <= n <= 1000",
      "-10^9 <= a[i] <= 10^9"
    ],
    "tests": [
      {
        "input": "5\n5 1 4 2 8\n",
        "output": "1 2 4 5 8\n",
        "sample": true
      },
      {
        "input": "4\n4 3 2 1\n",
        "output": "1 2 3 4\n",
        "sample": true
      }
    ],
    "hints": [
      "Vòng ngoài i chạy n - 1 lượt (i từ 0 đến n - 2).",
      "Mỗi lượt, vòng trong j so sánh các cặp kề nhau a[j] và a[j + 1] trong đoạn chưa sắp xếp (j < n - 1 - i).",
      "Nếu a[j] > a[j + 1] thì đổi chỗ hai phần tử; sau mỗi lượt phần tử lớn nhất của đoạn trôi về cuối."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // TODO: viết khối lệnh sắp xếp nổi bọt đưa mảng a tăng dần\n    for (int i = 0; i < n; i++) {\n        if (i > 0) cout << \" \";\n        cout << a[i];\n    }\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int tmp = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = tmp;\n            }\n        }\n    }\n    for (int i = 0; i < n; i++) {\n        if (i > 0) cout << \" \";\n        cout << a[i];\n    }\n    return 0;\n}\n",
    "explanation": "Bubble sort lặp n - 1 lượt; mỗi lượt so sánh và đổi chỗ các cặp kề nhau trong đoạn chưa sắp xếp, đẩy phần tử lớn nhất về cuối đoạn. Độ phức tạp O(n^2), phù hợp với n <= 1000.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc11",
    "title": "Ma trận chuyển vị",
    "topic": "Mảng hai chiều",
    "difficulty": "Khó",
    "points": 100,
    "form": "Nhiều dòng",
    "description": "Chương trình đọc ma trận A gồm m hàng, n cột và cần in ra ma trận chuyển vị (n hàng, m cột) với phần tử ở hàng i, cột j của ma trận chuyển vị bằng A[j][i]. Khung chương trình đã có phần đọc ma trận; hãy viết khối lệnh in ma trận chuyển vị còn thiếu tại vị trí // TODO.",
    "input": "Dòng 1: hai số nguyên dương m, n. Tiếp theo là m dòng, mỗi dòng n số nguyên của ma trận.",
    "output": "In ra n dòng, mỗi dòng m số nguyên của ma trận chuyển vị, cách nhau bởi dấu cách, không có khoảng trắng thừa cuối dòng.",
    "constraints": [
      "1 <= m, n <= 100",
      "-10^4 <= A[i][j] <= 10^4"
    ],
    "tests": [
      {
        "input": "2 3\n1 2 3\n4 5 6\n",
        "output": "1 4\n2 5\n3 6\n",
        "sample": true
      },
      {
        "input": "3 3\n1 2 3\n4 5 6\n7 8 9\n",
        "output": "1 4 7\n2 5 8\n3 6 9\n",
        "sample": true
      }
    ],
    "hints": [
      "Ma trận chuyển vị có n hàng và m cột.",
      "Phần tử ở hàng i, cột j của ma trận chuyển vị là a[j][i].",
      "Dùng hai vòng for lồng nhau: i từ 0 đến n - 1, j từ 0 đến m - 1; sau mỗi hàng in xuống dòng."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, n;\n    cin >> m >> n;\n    int a[100][100];\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) cin >> a[i][j];\n    }\n    // TODO: viết khối lệnh in ma trận chuyển vị (n hàng, m cột)\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, n;\n    cin >> m >> n;\n    int a[100][100];\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) cin >> a[i][j];\n    }\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < m; j++) {\n            if (j > 0) cout << \" \";\n            cout << a[j][i];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Chuyển vị đổi vai trò hàng và cột: ma trận m x n trở thành n x m với B[i][j] = A[j][i]. Chỉ cần đảo chỉ số khi truy xuất, không phải tạo mảng mới. Độ phức tạp O(m*n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc12",
    "title": "Tìm kiếm nhị phân",
    "topic": "Tìm kiếm",
    "difficulty": "Khó",
    "points": 100,
    "form": "Hoàn thiện hàm",
    "description": "Viết thân hàm timNhiPhan(const int a[], int n, int x) trả về chỉ số (bắt đầu từ 0) của x trong mảng a đã sắp xếp tăng dần, nếu không tìm thấy trả về -1. Hàm main đã đọc mảng và x, sau đó in kết quả của timNhiPhan. Yêu cầu dùng thuật toán tìm kiếm nhị phân.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên đã sắp xếp tăng dần. Dòng 3: số nguyên x cần tìm.",
    "output": "In ra chỉ số của x trong mảng (bắt đầu từ 0), hoặc -1 nếu x không có trong mảng.",
    "constraints": [
      "1 <= n <= 100000",
      "a[0] < a[1] < ... < a[n-1]",
      "-10^9 <= a[i], x <= 10^9"
    ],
    "tests": [
      {
        "input": "7\n1 3 5 7 9 11 13\n9\n",
        "output": "4\n",
        "sample": true
      },
      {
        "input": "4\n1 3 5 7\n4\n",
        "output": "-1\n",
        "sample": true
      }
    ],
    "hints": [
      "Duy trì đoạn tìm kiếm [left, right], ban đầu left = 0, right = n - 1.",
      "Mỗi bước xét phần tử giữa mid = left + (right - left) / 2.",
      "Nếu a[mid] == x trả về mid; nếu a[mid] < x thì tìm nửa phải (left = mid + 1), ngược lại tìm nửa trái (right = mid - 1). Khi left > right thì trả về -1."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint timNhiPhan(const int a[], int n, int x) {\n    // TODO: viết thân hàm tìm kiếm nhị phân, trả về chỉ số của x hoặc -1\n    return -1;\n}\n\nint main() {\n    int n, x;\n    cin >> n;\n    int a[100000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    cin >> x;\n    cout << timNhiPhan(a, n, x);\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint timNhiPhan(const int a[], int n, int x) {\n    int left = 0, right = n - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (a[mid] == x) return mid;\n        if (a[mid] < x) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int n, x;\n    cin >> n;\n    int a[100000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    cin >> x;\n    cout << timNhiPhan(a, n, x);\n    return 0;\n}\n",
    "explanation": "Tìm kiếm nhị phân chỉ áp dụng cho mảng đã sắp xếp: mỗi bước so sánh với phần tử giữa và loại bỏ một nửa đoạn tìm kiếm nên chỉ cần O(log n) phép so sánh. Dùng left + (right - left) / 2 để tránh tràn số khi left + right lớn.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc13",
    "title": "Chèn x vào mảng đã sắp xếp tăng dần",
    "topic": "Chèn & xóa",
    "difficulty": "Khó",
    "points": 100,
    "form": "Hoàn thiện chương trình",
    "description": "Viết chương trình đọc mảng n số nguyên đã sắp xếp tăng dần và số nguyên x; chèn x vào mảng sao cho mảng vẫn tăng dần (nếu đã có phần tử bằng x thì chèn x ngay sau các phần tử bằng x đó) rồi in ra mảng mới gồm n + 1 phần tử.",
    "input": "Dòng 1: số nguyên dương n (n < 1000). Dòng 2: n số nguyên đã sắp xếp tăng dần. Dòng 3: số nguyên x.",
    "output": "In ra n + 1 số của mảng sau khi chèn, cách nhau bởi dấu cách trên một dòng.",
    "constraints": [
      "1 <= n < 1000",
      "-10^9 <= a[i], x <= 10^9",
      "Mảng ban đầu đã sắp xếp không giảm"
    ],
    "tests": [
      {
        "input": "5\n1 3 5 7 9\n4\n",
        "output": "1 3 4 5 7 9\n",
        "sample": true
      },
      {
        "input": "4\n1 2 2 5\n2\n",
        "output": "1 2 2 2 5\n",
        "sample": true
      }
    ],
    "hints": [
      "Tìm vị trí chèn pos: vị trí đầu tiên i mà a[i] > x; nếu không có thì pos = n.",
      "Dời các phần tử từ vị trí n - 1 đến pos sang phải một ô bằng cách duyệt i từ n về pos.",
      "Gán a[pos] = x rồi in ra n + 1 phần tử."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: đọc mảng đã sắp xếp tăng dần và x, chèn x vào đúng vị trí rồi in mảng mới\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    long long a[1000];\n    for (int i = 0; i < n; i++) cin >> a[i];\n    long long x;\n    cin >> x;\n    int pos = n;\n    for (int i = 0; i < n; i++) {\n        if (a[i] > x) {\n            pos = i;\n            break;\n        }\n    }\n    for (int i = n; i > pos; i--) a[i] = a[i - 1];\n    a[pos] = x;\n    for (int i = 0; i <= n; i++) {\n        if (i > 0) cout << \" \";\n        cout << a[i];\n    }\n    return 0;\n}\n",
    "explanation": "Vì mảng đã tăng dần, vị trí chèn là chỗ đầu tiên có a[i] > x (nhờ vậy x đứng sau mọi phần tử <= x). Dời mảng từ cuối về vị trí chèn để không ghi đè dữ liệu, sau đó gán a[pos] = x. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc14",
    "title": "Xóa mọi phần tử bằng x trong vector",
    "topic": "Phương thức vector",
    "difficulty": "Khó",
    "points": 100,
    "form": "Hoàn thiện hàm",
    "description": "Viết thân hàm xoaGiaTri(vector<int>& v, int x) để xóa tất cả các phần tử có giá trị bằng x khỏi vector v (giữ nguyên thứ tự các phần tử còn lại). Hàm main đã đọc vector và x, gọi xoaGiaTri rồi in ra số lượng và các phần tử còn lại trên cùng một dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: số nguyên x.",
    "output": "Dòng gồm k là số lượng phần tử còn lại, tiếp theo là k phần tử đó theo đúng thứ tự, cách nhau bởi dấu cách (nếu k = 0 chỉ in 0).",
    "constraints": [
      "1 <= n <= 1000",
      "-10^9 <= v[i], x <= 10^9"
    ],
    "tests": [
      {
        "input": "6\n1 2 3 2 4 2\n2\n",
        "output": "3 1 3 4\n",
        "sample": true
      },
      {
        "input": "4\n5 5 5 5\n5\n",
        "output": "0\n",
        "sample": true
      }
    ],
    "hints": [
      "Có thể duyệt từ cuối vector về đầu: khi v[i] == x thì gọi v.erase(v.begin() + i).",
      "Duyệt ngược giúp chỉ số các phần tử phía trước không bị lệch sau mỗi lần xóa.",
      "Cần ép kiểu (int)v.size() - 1 vì size() trả về số nguyên không dấu."
    ],
    "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid xoaGiaTri(vector<int>& v, int x) {\n    // TODO: viết thân hàm xóa mọi phần tử bằng x khỏi vector v\n}\n\nint main() {\n    int n, x;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++) cin >> v[i];\n    cin >> x;\n    xoaGiaTri(v, x);\n    cout << v.size();\n    for (int i = 0; i < (int)v.size(); i++) cout << \" \" << v[i];\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid xoaGiaTri(vector<int>& v, int x) {\n    for (int i = (int)v.size() - 1; i >= 0; i--) {\n        if (v[i] == x) v.erase(v.begin() + i);\n    }\n}\n\nint main() {\n    int n, x;\n    cin >> n;\n    vector<int> v(n);\n    for (int i = 0; i < n; i++) cin >> v[i];\n    cin >> x;\n    xoaGiaTri(v, x);\n    cout << v.size();\n    for (int i = 0; i < (int)v.size(); i++) cout << \" \" << v[i];\n    return 0;\n}\n",
    "explanation": "erase(v.begin() + i) xóa phần tử tại chỉ số i và dồn các phần tử phía sau lên, nên nếu duyệt xuôi sẽ bỏ sót phần tử liền sau bị xóa. Duyệt ngược từ chỉ số cuối về 0 xử lý đúng mọi trường hợp, kể cả các phần tử bằng nhau đứng liền nhau. Độ phức tạp O(n^2) trong trường hợp xấu nhất, đủ nhanh với n <= 1000.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "cc15",
    "title": "Tổng các số nguyên tố trong ma trận",
    "topic": "Mảng hai chiều",
    "difficulty": "Khó",
    "points": 100,
    "form": "Hoàn thiện chương trình",
    "description": "Viết chương trình đọc ma trận gồm m hàng, n cột các số nguyên không âm và in ra tổng của tất cả các phần tử là số nguyên tố trong ma trận. Lưu ý: 0 và 1 không phải số nguyên tố.",
    "input": "Dòng 1: hai số nguyên dương m, n. Tiếp theo là m dòng, mỗi dòng n số nguyên của ma trận.",
    "output": "In ra tổng các số nguyên tố có trong ma trận (in 0 nếu không có số nguyên tố nào).",
    "constraints": [
      "1 <= m, n <= 100",
      "0 <= A[i][j] <= 10^4"
    ],
    "tests": [
      {
        "input": "2 3\n1 2 3\n4 5 6\n",
        "output": "10\n",
        "sample": true
      },
      {
        "input": "3 3\n2 4 6\n7 9 11\n13 15 17\n",
        "output": "50\n",
        "sample": true
      }
    ],
    "hints": [
      "Kiểm tra một số v >= 2 có phải nguyên tố bằng cách thử chia cho d từ 2 đến d * d <= v.",
      "Dùng hai vòng for lồng nhau để đọc từng phần tử (hoặc lưu vào mảng hai chiều) và cộng vào biến tổng kiểu long long nếu là nguyên tố.",
      "0 và 1 không phải số nguyên tố nên phải kiểm tra v >= 2 trước khi thử chia."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: đọc ma trận m x n và in tổng các phần tử là số nguyên tố\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, n;\n    cin >> m >> n;\n    long long tong = 0;\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            int v;\n            cin >> v;\n            bool nt = (v >= 2);\n            for (int d = 2; d * d <= v; d++) {\n                if (v % d == 0) {\n                    nt = false;\n                    break;\n                }\n            }\n            if (nt) tong += v;\n        }\n    }\n    cout << tong;\n    return 0;\n}\n",
    "explanation": "Duyệt toàn bộ m*n phần tử; với mỗi giá trị v, thử chia cho d từ 2 đến sqrt(v) để kết luận nguyên tố rồi cộng vào tổng kiểu long long. Độ phức tạp O(m * n * sqrt(maxA)), với maxA <= 10^4 chạy rất nhanh.",
    "time_limit": 1,
    "memory_limit": 256
  }
];

window.ARENA_ORDERING_CHALLENGES = [
  {
    "id": "ord01",
    "title": "Tính chu vi và diện tích hình chữ nhật",
    "topic": "Nhập xuất",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc hai số nguyên dương a, b là chiều dài và chiều rộng hình chữ nhật, sau đó in ra chu vi 2*(a+b) và diện tích a*b trên cùng một dòng, cách nhau bởi một dấu cách. Chương trình không in lời nhắc nhập.",
    "input": "Một dòng gồm hai số nguyên dương a, b.",
    "output": "Một dòng gồm hai số nguyên: chu vi và diện tích, cách nhau bởi một dấu cách.",
    "constraints": [
      "1 <= a, b <= 1000"
    ],
    "tests": [
      {
        "input": "3 4\n",
        "output": "14 12\n",
        "sample": true
      },
      {
        "input": "10 5\n",
        "output": "30 50\n",
        "sample": true
      },
      {
        "input": "1 1\n",
        "output": "4 1\n",
        "sample": false
      },
      {
        "input": "1000 250\n",
        "output": "2500 250000\n",
        "sample": false
      }
    ],
    "hints": [
      "Dòng đầu tiên luôn là khai báo thư viện iostream, sau đó đến using namespace std; rồi mới mở hàm main.",
      "Khai báo biến và đọc dữ liệu phải đứng trước câu lệnh in kết quả; chỉ có đúng một câu cout tính cả chu vi lẫn diện tích."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int a, b;",
      "    cin >> a >> b;",
      "    cout << 2 * (a + b) << \" \" << a * b;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int a, b;",
      "    cout << a + b << \" \" << a * b;"
    ],
    "explanation": "Thứ tự đúng: #include <iostream> → using namespace std; → mở main → khai báo a, b → đọc a, b bằng cin → một câu cout in chu vi và diện tích → return 0; → đóng }. Dòng nhiễu `int a, b;` khai báo lại hai biến đã có trong cùng phạm vi main nên gây lỗi biên dịch (redeclaration). Dòng nhiễu `cout << a + b << \" \" << a * b;` in thêm tổng và tích ngay sau kết quả nên đầu ra bị dính (3 4 sẽ ra 14 127 12 thay vì 14 12)."
  },
  {
    "id": "ord02",
    "title": "Đổi giây sang giờ, phút, giây",
    "topic": "Nhập xuất",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên không âm n là số giây, rồi in ra số giờ, số phút, số giây tương ứng trên một dòng, cách nhau bởi dấu cách (1 giờ = 3600 giây, 1 phút = 60 giây).",
    "input": "Một số nguyên không âm n (số giây).",
    "output": "Một dòng gồm ba số nguyên: số giờ, số phút, số giây, cách nhau bởi dấu cách.",
    "constraints": [
      "0 <= n <= 86400"
    ],
    "tests": [
      {
        "input": "3661\n",
        "output": "1 1 1\n",
        "sample": true
      },
      {
        "input": "7322\n",
        "output": "2 2 2\n",
        "sample": true
      },
      {
        "input": "0\n",
        "output": "0 0 0\n",
        "sample": false
      },
      {
        "input": "86399\n",
        "output": "23 59 59\n",
        "sample": false
      }
    ],
    "hints": [
      "Số giờ là n / 3600; phần dư n % 3600 mới dùng để tính phút và giây.",
      "Chỉ có một câu cout duy nhất, đặt sau khi đã đọc n và trước return 0;."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n;",
      "    cin >> n;",
      "    cout << n / 3600 << \" \" << n % 3600 / 60 << \" \" << n % 60;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int n;",
      "    cout << n / 3600 << \" \" << n % 60 << \" \" << n % 3600 / 60;"
    ],
    "explanation": "Thứ tự đúng: khai báo thư viện → using namespace std; → mở main → khai báo n → đọc n → in giờ (n/3600), phút (n%3600/60), giây (n%60) → return 0; → đóng }. Dòng nhiễu `int n;` khai báo trùng biến n nên lỗi biên dịch. Dòng nhiễu `cout << n / 3600 << \" \" << n % 60 << \" \" << n % 3600 / 60;` lấy nhầm n % 60 cho phút và n % 3600 / 60 cho giây (lệch công thức), lại in thêm sau kết quả nên với 3661 đầu ra thành 1 1 11 1 1 thay vì 1 1 1."
  },
  {
    "id": "ord03",
    "title": "Số lớn hơn trong hai số nguyên",
    "topic": "Rẽ nhánh",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc hai số nguyên a, b và in ra giá trị lớn hơn trong hai số (nếu bằng nhau thì in ra một giá trị). Dùng câu lệnh if...else, mỗi nhánh chỉ gồm một câu lệnh cout.",
    "input": "Một dòng gồm hai số nguyên a, b.",
    "output": "In ra giá trị lớn nhất của a và b.",
    "constraints": [
      "-10^6 <= a, b <= 10^6"
    ],
    "tests": [
      {
        "input": "3 7\n",
        "output": "7\n",
        "sample": true
      },
      {
        "input": "9 2\n",
        "output": "9\n",
        "sample": true
      },
      {
        "input": "-5 -9\n",
        "output": "-5\n",
        "sample": false
      },
      {
        "input": "12 12\n",
        "output": "12\n",
        "sample": false
      }
    ],
    "hints": [
      "Câu lệnh else phải đứng ngay sau câu lệnh if: điều kiện đúng in a, ngược lại in b.",
      "Phải đọc đủ a và b rồi mới so sánh; không đặt thêm câu cout nào khác sau câu if...else."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int a, b;",
      "    cin >> a >> b;",
      "    if (a > b) cout << a;",
      "    else cout << b;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int a, b;",
      "    if (a < b) cout << a;"
    ],
    "explanation": "Thứ tự đúng: khai báo thư viện → using → mở main → khai báo a, b → đọc a, b → if (a > b) in a → else in b → return 0; → đóng }. Dòng nhiễu `int a, b;` khai báo trùng biến nên lỗi biên dịch. Dòng nhiễu `if (a < b) cout << a;` dùng chiều so sánh ngược và nằm sau câu in kết quả nên khi a < b chương trình in thêm a (3 7 ra 73 thay vì 7)."
  },
  {
    "id": "ord04",
    "title": "Kiểm tra năm nhuận",
    "topic": "Rẽ nhánh",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên dương y là một năm và in ra 1 nếu y là năm nhuận, ngược lại in ra 0. Năm nhuận là năm chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100.",
    "input": "Một số nguyên dương y.",
    "output": "In ra 1 nếu y là năm nhuận, ngược lại in ra 0.",
    "constraints": [
      "1 <= y <= 10000"
    ],
    "tests": [
      {
        "input": "2024\n",
        "output": "1\n",
        "sample": true
      },
      {
        "input": "1900\n",
        "output": "0\n",
        "sample": true
      },
      {
        "input": "2000\n",
        "output": "1\n",
        "sample": false
      },
      {
        "input": "2100\n",
        "output": "0\n",
        "sample": false
      }
    ],
    "hints": [
      "Biểu thức logic dùng || cho điều kiện chia hết cho 400 và && cho điều kiện chia hết cho 4 nhưng không chia hết cho 100.",
      "Kết quả của biểu thức so sánh/logic gán cho biến int sẽ là 1 (đúng) hoặc 0 (sai)."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int y;",
      "    cin >> y;",
      "    int nhuan = (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);",
      "    cout << nhuan;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int nhuan = (y % 4 == 0);",
      "    cout << nhuan;"
    ],
    "explanation": "Thứ tự đúng: đọc y trước, sau đó tính biến nhuan từ biểu thức logic (chia hết 400 hoặc chia hết 4 và không chia hết 100), rồi mới in nhuan và return 0;. Dòng nhiễu `int nhuan = (y % 4 == 0);` khai báo trùng biến nhuan trong cùng phạm vi nên lỗi biên dịch (ngoài ra công thức y % 4 == 0 là công thức rút gọn sai, bỏ qua % 100 và % 400). Dòng nhiễu `cout << nhuan;` in thêm lần nữa nên đầu ra dính (2024 in ra 11 thay vì 1)."
  },
  {
    "id": "ord05",
    "title": "Tính tổng từ 1 đến n",
    "topic": "Vòng lặp for",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên dương n và in ra tổng 1 + 2 + ... + n. Dùng long long cho biến tổng để không bị tràn số.",
    "input": "Một số nguyên dương n.",
    "output": "In ra tổng 1 + 2 + ... + n.",
    "constraints": [
      "1 <= n <= 10^6",
      "Tổng có thể vượt quá phạm vi int nên cần dùng long long"
    ],
    "tests": [
      {
        "input": "5\n",
        "output": "15\n",
        "sample": true
      },
      {
        "input": "10\n",
        "output": "55\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "1\n",
        "sample": false
      },
      {
        "input": "1000000\n",
        "output": "500000500000\n",
        "sample": false
      }
    ],
    "hints": [
      "Biến tổng phải được khởi tạo bằng 0 trước vòng for.",
      "Vòng for cho i chạy từ 1 đến n (i <= n) và cộng dồn i vào tổng; dòng nhiễu dùng i sau khi vòng for kết thúc sẽ không biên dịch được."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    long long n, sum = 0;",
      "    cin >> n;",
      "    for (int i = 1; i <= n; i++)",
      "        sum += i;",
      "    cout << sum;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "        sum -= i;",
      "    cout << sum;"
    ],
    "explanation": "Thứ tự đúng: khai báo và khởi tạo sum = 0, đọc n, lặp i từ 1 đến n để cộng dồn, rồi mới in sum. Dòng nhiễu `sum -= i;` vừa sai toán tử (trừ thay vì cộng) vừa nằm ngoài vòng for nên biến i không còn trong phạm vi → lỗi biên dịch. Dòng nhiễu `cout << sum;` in tổng thêm lần thứ hai nên đầu ra bị dính (5 in ra 1515 thay vì 15)."
  },
  {
    "id": "ord06",
    "title": "In các số chẵn từ 2 đến n",
    "topic": "Vòng lặp for",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên dương n và in ra các số chẵn từ 2 đến n trên một dòng, cách nhau bởi dấu cách; nếu n < 2 thì không in gì.",
    "input": "Một số nguyên dương n.",
    "output": "Các số chẵn từ 2 đến n, cách nhau bởi dấu cách (nếu n < 2 thì không in gì).",
    "constraints": [
      "1 <= n <= 1000"
    ],
    "tests": [
      {
        "input": "10\n",
        "output": "2 4 6 8 10\n",
        "sample": true
      },
      {
        "input": "7\n",
        "output": "2 4 6\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "",
        "sample": false
      },
      {
        "input": "20\n",
        "output": "2 4 6 8 10 12 14 16 18 20\n",
        "sample": false
      }
    ],
    "hints": [
      "Vòng for bắt đầu từ 2 và mỗi bước tăng 2 (i += 2) để chỉ duyệt các số chẵn.",
      "Điều kiện lặp phải là i <= n để lấy cả n khi n là số chẵn; thân for chỉ có một câu cout."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n;",
      "    cin >> n;",
      "    for (int i = 2; i <= n; i += 2)",
      "        cout << i << \" \";",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << i;",
      "    for (int i = 2; i < n; i += 2) cout << i << \" \";"
    ],
    "explanation": "Thứ tự đúng: đọc n, rồi vòng for cho i = 2; i <= n; i += 2 in từng số chẵn cách nhau dấu cách. Dòng nhiễu `cout << i;` dùng biến i ngoài phạm vi của for → lỗi biên dịch. Dòng nhiễu `for (int i = 2; i < n; i += 2) cout << i << \" \";` dùng điều kiện i < n nên bỏ mất n khi n chẵn, và vì đặt sau vòng in nên in thêm lần nữa: n = 10 cho ra 2 4 6 8 10 2 4 6 8 thay vì 2 4 6 8 10."
  },
  {
    "id": "ord07",
    "title": "Tính giai thừa bằng vòng lặp while",
    "topic": "Vòng lặp while",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên dương n và in ra n! = 1 * 2 * ... * n bằng vòng lặp while (biến tích dùng long long).",
    "input": "Một số nguyên dương n.",
    "output": "In ra n! (giai thừa của n).",
    "constraints": [
      "1 <= n <= 20",
      "20! nằm trong phạm vi long long"
    ],
    "tests": [
      {
        "input": "5\n",
        "output": "120\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "1\n",
        "sample": true
      },
      {
        "input": "12\n",
        "output": "479001600\n",
        "sample": false
      },
      {
        "input": "20\n",
        "output": "2432902008176640000\n",
        "sample": false
      }
    ],
    "hints": [
      "Biến tích phải được khởi tạo bằng 1 (không phải 0).",
      "Mỗi vòng lặp nhân gt với n hiện tại rồi giảm n đi 1 (gt *= n--); lặp khi n > 1."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    long long n, gt = 1;",
      "    cin >> n;",
      "    while (n > 1)",
      "        gt *= n--;",
      "    cout << gt;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    long long gt = 1;",
      "    cout << gt;"
    ],
    "explanation": "Thứ tự đúng: khởi tạo gt = 1, đọc n, while (n > 1) nhân dồn gt *= n-- (nhân với n rồi giảm n), sau khi vòng kết thúc mới in gt. Dòng nhiễu `long long gt = 1;` khai báo trùng biến gt → lỗi biên dịch. Dòng nhiễu `cout << gt;` in thêm kết quả lần nữa nên đầu ra dính (5 in ra 120120 thay vì 120)."
  },
  {
    "id": "ord08",
    "title": "Tổng năm số nguyên trong mảng",
    "topic": "Mảng một chiều",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc đúng 5 số nguyên vào mảng a gồm 5 phần tử rồi in ra tổng các phần tử của mảng. Chương trình không in lời nhắc nhập và không in lại mảng.",
    "input": "Một dòng gồm đúng 5 số nguyên, cách nhau bởi dấu cách.",
    "output": "In ra tổng của 5 số nguyên.",
    "constraints": [
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "1 2 3 4 5\n",
        "output": "15\n",
        "sample": true
      },
      {
        "input": "10 20 30 40 50\n",
        "output": "150\n",
        "sample": true
      },
      {
        "input": "-1 -2 -3 -4 -5\n",
        "output": "-15\n",
        "sample": false
      },
      {
        "input": "0 0 0 0 1000000\n",
        "output": "1000000\n",
        "sample": false
      }
    ],
    "hints": [
      "Mảng có 5 phần tử nên chỉ số hợp lệ là 0..4, vòng lặp dùng điều kiện i < 5.",
      "Phải nhập đủ 5 phần tử vào mảng rồi mới cộng dồn; biến sum khởi tạo 0 và chỉ in sau vòng cộng."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int a[5], sum = 0;",
      "    for (int i = 0; i < 5; i++) cin >> a[i];",
      "    for (int i = 0; i < 5; i++) sum += a[i];",
      "    cout << sum;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int sum = 0;",
      "    for (int i = 0; i < 5; i++) cout << a[i] << \" \";"
    ],
    "explanation": "Thứ tự đúng: khai báo mảng và sum = 0 → vòng for nhập 5 phần tử → vòng for cộng dồn → in sum. Dòng nhiễu `int sum = 0;` khai báo lại biến sum đã có trong cùng phạm vi main → lỗi biên dịch. Dòng nhiễu `for (int i = 0; i < 5; i++) cout << a[i] << \" \";` in thêm cả mảng sau tổng nên đầu ra dư (1 2 3 4 5 in ra 151 2 3 4 5 thay vì 15)."
  },
  {
    "id": "ord09",
    "title": "In dãy số theo thứ tự ngược",
    "topic": "Mảng một chiều",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc n rồi đọc n số nguyên vào mảng a, sau đó in ra các phần tử theo thứ tự ngược lại (từ a[n-1] về a[0]) trên một dòng, cách nhau bởi dấu cách.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "n số nguyên theo thứ tự ngược, cách nhau bởi dấu cách.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]| <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n1 2 3 4 5\n",
        "output": "5 4 3 2 1\n",
        "sample": true
      },
      {
        "input": "4\n10 20 30 40\n",
        "output": "40 30 20 10\n",
        "sample": true
      },
      {
        "input": "1\n7\n",
        "output": "7\n",
        "sample": false
      },
      {
        "input": "6\n-1 0 5 -3 8 2\n",
        "output": "2 8 -3 5 0 -1\n",
        "sample": false
      }
    ],
    "hints": [
      "Phần tử cuối cùng của mảng là a[n-1], phần tử đầu tiên là a[0].",
      "Vòng in ngược bắt đầu từ i = n - 1, giảm dần i-- và chỉ chạy khi i >= 0; phải nhập xong mảng trước khi in."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, a[100];",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++) cin >> a[i];",
      "    for (int i = n - 1; i >= 0; i--) cout << a[i] << \" \";",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << a[i];",
      "    for (int i = 0; i < n; i++) cout << a[i] << \" \";"
    ],
    "explanation": "Thứ tự đúng: đọc n → nhập n phần tử a[0..n-1] → duyệt ngược i từ n-1 về 0 để in → return 0;. Dòng nhiễu `cout << a[i];` dùng biến i không còn tồn tại ngoài vòng for → lỗi biên dịch. Dòng nhiễu `for (int i = 0; i < n; i++) cout << a[i] << \" \";` duyệt xuôi (sai thứ tự yêu cầu) và vì đặt sau câu in nên in thêm cả dãy xuôi: 1 2 3 4 5 cho ra 5 4 3 2 1 1 2 3 4 5."
  },
  {
    "id": "ord10",
    "title": "Đếm số ký tự của chuỗi",
    "topic": "Nhập xuất",
    "difficulty": "Dễ",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc nguyên một dòng ký tự bằng getline rồi in ra số ký tự của dòng đó (không tính ký tự xuống dòng). Dòng có thể chứa khoảng trắng ở đầu, cuối và giữa các từ.",
    "input": "Một dòng gồm một chuỗi ký tự (có thể chứa khoảng trắng).",
    "output": "In ra số ký tự của dòng đã nhập.",
    "constraints": [
      "1 <= độ dài dòng <= 200"
    ],
    "tests": [
      {
        "input": "Hello World\n",
        "output": "11\n",
        "sample": true
      },
      {
        "input": "C++\n",
        "output": "3\n",
        "sample": true
      },
      {
        "input": "a\n",
        "output": "1\n",
        "sample": false
      },
      {
        "input": "  khoang trang  \n",
        "output": "16\n",
        "sample": false
      }
    ],
    "hints": [
      "Cần cả thư viện iostream và string để dùng kiểu string và hàm getline.",
      "getline(cin, s) đọc cả dòng kể cả khoảng trắng; s.length() trả về số ký tự của chuỗi."
    ],
    "lines": [
      "#include <iostream>",
      "#include <string>",
      "using namespace std;",
      "int main() {",
      "    string s;",
      "    getline(cin, s);",
      "    cout << s.length();",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    string s;",
      "    cout << s.length();"
    ],
    "explanation": "Thứ tự đúng: khai báo iostream và string → using namespace std; → mở main → khai báo chuỗi s → đọc cả dòng bằng getline(cin, s) → in s.length() → return 0; → đóng }. Dòng nhiễu `string s;` khai báo trùng biến s → lỗi biên dịch. Dòng nhiễu `cout << s.length();` in thêm độ dài lần nữa nên đầu ra dính (Hello World in ra 1111 thay vì 11)."
  },
  {
    "id": "ord11",
    "title": "Số ngày trong tháng",
    "topic": "Rẽ nhánh",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên t (1..12) là tháng và in ra số ngày của tháng đó bằng cấu trúc switch...case: tháng 2 có 28 ngày, các tháng 4, 6, 9, 11 có 30 ngày, các tháng còn lại có 31 ngày (không xét năm nhuận).",
    "input": "Một số nguyên t (1 <= t <= 12).",
    "output": "In ra số ngày của tháng t.",
    "constraints": [
      "1 <= t <= 12"
    ],
    "tests": [
      {
        "input": "2\n",
        "output": "28\n",
        "sample": true
      },
      {
        "input": "4\n",
        "output": "30\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "31\n",
        "sample": false
      },
      {
        "input": "11\n",
        "output": "30\n",
        "sample": false
      }
    ],
    "hints": [
      "Trong switch...case, mọi nhãn case và default phải nằm bên trong cặp ngoặc nhọn của switch.",
      "Gộp các tháng 30 ngày chung một nhánh (case 4: case 6: case 9: case 11: ...) rồi break; default xử lý các tháng 31 ngày."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int t;",
      "    cin >> t;",
      "    switch (t) {",
      "        case 2: cout << 28; break;",
      "        case 4: case 6: case 9: case 11: cout << 30; break;",
      "        default: cout << 31;",
      "    }",
      "    return 0;",
      "}"
    ],
    "extras": [
      "        case 3: cout << 30; break;",
      "    cout << t;",
      "    int t;"
    ],
    "explanation": "Thứ tự đúng: đọc t → mở switch (t) → nhánh case 2 in 28 rồi break → nhóm case 4, 6, 9, 11 in 30 rồi break → default in 31 → đóng switch → return 0; → đóng main. Dòng nhiễu `case 3: cout << 30; break;` nằm ngoài switch nên lỗi biên dịch (case label not within a switch statement), ngoài ra tháng 3 phải có 31 ngày. Dòng nhiễu `cout << t;` in thêm số tháng sau kết quả nên đầu ra dính (t = 2 in ra 282). Dòng nhiễu `int t;` khai báo trùng biến t → lỗi biên dịch."
  },
  {
    "id": "ord12",
    "title": "Đảo ngược các chữ số",
    "topic": "Vòng lặp while",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên dương n và in ra số tạo bởi các chữ số của n theo thứ tự ngược lại, dùng vòng lặp while (ví dụ 1234 → 4321, 1000 → 1).",
    "input": "Một số nguyên dương n.",
    "output": "In ra số đảo ngược các chữ số của n.",
    "constraints": [
      "1 <= n <= 10^8"
    ],
    "tests": [
      {
        "input": "1234\n",
        "output": "4321\n",
        "sample": true
      },
      {
        "input": "1000\n",
        "output": "1\n",
        "sample": true
      },
      {
        "input": "7\n",
        "output": "7\n",
        "sample": false
      },
      {
        "input": "1200300\n",
        "output": "30021\n",
        "sample": false
      }
    ],
    "hints": [
      "Mỗi bước: lấy chữ số cuối n % 10 ghép vào bên phải dao (dao = dao * 10 + n % 10) rồi bỏ chữ số cuối bằng n /= 10.",
      "Vòng while lặp khi n > 0; biến dao khởi tạo 0 và chỉ được in sau khi vòng lặp kết thúc."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, dao = 0;",
      "    cin >> n;",
      "    while (n > 0) {",
      "        dao = dao * 10 + n % 10;",
      "        n /= 10;",
      "    }",
      "    cout << dao;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    break;",
      "    int dao = 0;",
      "    cout << dao;"
    ],
    "explanation": "Thứ tự đúng: khởi tạo dao = 0, đọc n, mở while (n > 0) với hai câu lệnh ghép chữ số và bỏ chữ số cuối, đóng while rồi mới in dao. Dòng nhiễu `break;` nằm ngoài vòng lặp nên lỗi biên dịch (break chỉ dùng trong for/while/do-while/switch). Dòng nhiễu `int dao = 0;` khai báo trùng biến dao → lỗi biên dịch. Dòng nhiễu `cout << dao;` in thêm kết quả lần nữa nên đầu ra dính (1234 in ra 43214321)."
  },
  {
    "id": "ord13",
    "title": "Kiểm tra số nguyên tố",
    "topic": "Vòng lặp for",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên dương n và in ra 1 nếu n là số nguyên tố, ngược lại in ra 0. Số nguyên tố là số lớn hơn 1 chỉ chia hết cho 1 và chính nó.",
    "input": "Một số nguyên dương n.",
    "output": "In ra 1 nếu n là số nguyên tố, ngược lại in ra 0.",
    "constraints": [
      "1 <= n <= 10^6"
    ],
    "tests": [
      {
        "input": "7\n",
        "output": "1\n",
        "sample": true
      },
      {
        "input": "9\n",
        "output": "0\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "0\n",
        "sample": false
      },
      {
        "input": "2\n",
        "output": "1\n",
        "sample": false
      }
    ],
    "hints": [
      "Số nhỏ hơn 2 không phải số nguyên tố nên ok phải khởi tạo bằng biểu thức n >= 2.",
      "Chỉ cần thử các ước i từ 2 đến sqrt(n) (điều kiện i * i <= n); nếu n % i == 0 thì ok = false."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n;",
      "    cin >> n;",
      "    bool ok = n >= 2;",
      "    for (int i = 2; i * i <= n; i++)",
      "        if (n % i == 0) ok = false;",
      "    cout << (ok ? 1 : 0);",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    bool ok = true;",
      "    cout << (ok ? 0 : 1);",
      "    if (i <= n) ok = false;"
    ],
    "explanation": "Thứ tự đúng: đọc n → khởi tạo ok = (n >= 2) → vòng for thử ước i từ 2 đến sqrt(n), gặp ước thì ok = false → in 1/0 theo ok. Dòng nhiễu `bool ok = true;` khai báo trùng biến ok → lỗi biên dịch (và nếu chỉ dùng nó thì n < 2 bị xét sai). Dòng nhiễu `cout << (ok ? 0 : 1);` in ngược kết quả và in thêm sau kết quả đúng nên đầu ra sai (7 in ra 10). Dòng nhiễu `if (i <= n) ok = false;` dùng i ngoài phạm vi vòng for → lỗi biên dịch."
  },
  {
    "id": "ord14",
    "title": "In tam giác số",
    "topic": "Vòng lặp for",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên dương n và in ra n dòng: dòng thứ i (1 <= i <= n) gồm các số 1, 2, ..., i cách nhau bởi dấu cách (dùng hai vòng for lồng nhau).",
    "input": "Một số nguyên dương n.",
    "output": "n dòng, dòng thứ i gồm i số 1, 2, ..., i cách nhau bởi dấu cách.",
    "constraints": [
      "1 <= n <= 20"
    ],
    "tests": [
      {
        "input": "4\n",
        "output": "1\n1 2\n1 2 3\n1 2 3 4\n",
        "sample": true
      },
      {
        "input": "2\n",
        "output": "1\n1 2\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "1\n",
        "sample": false
      },
      {
        "input": "6\n",
        "output": "1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5\n1 2 3 4 5 6\n",
        "sample": false
      }
    ],
    "hints": [
      "Vòng for ngoài điều khiển số dòng i (1..n); vòng for trong in các số j từ 1 đến i.",
      "Sau mỗi dòng phải xuống dòng bằng cout << endl; câu này nằm trong vòng ngoài nhưng ngoài vòng trong."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n;",
      "    cin >> n;",
      "    for (int i = 1; i <= n; i++) {",
      "        for (int j = 1; j <= i; j++)",
      "            cout << j << \" \";",
      "        cout << endl;",
      "    }",
      "    return 0;",
      "}"
    ],
    "extras": [
      "        cout << i << \" \";",
      "    int n;",
      "    cout << n << endl;"
    ],
    "explanation": "Thứ tự đúng: đọc n → mở vòng ngoài i từ 1 đến n → vòng trong j từ 1 đến i in j → xuống dòng bằng endl → đóng vòng ngoài → return 0;. Dòng nhiễu `cout << i << \" \";` dùng biến i (chỉ có phạm vi trong vòng for ngoài) ở ngoài vòng lặp nên lỗi biên dịch; ngoài ra phải in j chứ không phải i. Dòng nhiễu `int n;` khai báo trùng biến n → lỗi biên dịch. Dòng nhiễu `cout << n << endl;` in thêm một dòng chứa n ở cuối nên đầu ra dư."
  },
  {
    "id": "ord15",
    "title": "Hàm kiểm tra số chính phương",
    "topic": "Hàm",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình có hàm bool laChinhPhuong(int x) dùng sqrt trong thư viện cmath để kiểm tra x có phải số chính phương hay không; main đọc số nguyên không âm n và in ra 1 nếu n là số chính phương, ngược lại in ra 0 (quy ước 0 là số chính phương).",
    "input": "Một số nguyên không âm n.",
    "output": "In ra 1 nếu n là số chính phương, ngược lại in ra 0.",
    "constraints": [
      "0 <= n <= 10^8"
    ],
    "tests": [
      {
        "input": "16\n",
        "output": "1\n",
        "sample": true
      },
      {
        "input": "18\n",
        "output": "0\n",
        "sample": true
      },
      {
        "input": "0\n",
        "output": "1\n",
        "sample": false
      },
      {
        "input": "999999\n",
        "output": "0\n",
        "sample": false
      }
    ],
    "hints": [
      "Hàm phải được định nghĩa trước main vì main gọi hàm mà không có nguyên mẫu.",
      "sqrt(x) trả về double; ép sang int để lấy phần nguyên r rồi kiểm tra r * r == x."
    ],
    "lines": [
      "#include <iostream>",
      "#include <cmath>",
      "using namespace std;",
      "bool laChinhPhuong(int x) {",
      "    int r = (int)sqrt(x);",
      "    return r * r == x;",
      "}",
      "int main() {",
      "    int n;",
      "    cin >> n;",
      "    cout << (laChinhPhuong(n) ? 1 : 0);",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int n;",
      "    cout << laChinhPhuong(n);",
      "    return r * r == x;"
    ],
    "explanation": "Thứ tự đúng: hai dòng #include → using → định nghĩa hàm laChinhPhuong (tính r rồi so sánh r * r == x) → main đọc n và in kết quả gọi hàm. Dòng nhiễu `int n;` khai báo trùng biến n trong main → lỗi biên dịch. Dòng nhiễu `cout << laChinhPhuong(n);` in thêm kết quả (kiểu bool) sau kết quả đúng nên đầu ra dính (16 in ra 11). Dòng nhiễu `return r * r == x;` là câu lệnh của thân hàm, đặt vào main sẽ lỗi biên dịch vì r không tồn tại trong main."
  },
  {
    "id": "ord16",
    "title": "Hàm tính giá trị tuyệt đối",
    "topic": "Hàm",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình có hàm int giaTriTuyetDoi(int x) trả về giá trị tuyệt đối của x; main đọc số nguyên n và in ra giá trị tuyệt đối của n.",
    "input": "Một số nguyên n.",
    "output": "In ra giá trị tuyệt đối của n.",
    "constraints": [
      "-10^9 <= n <= 10^9"
    ],
    "tests": [
      {
        "input": "-5\n",
        "output": "5\n",
        "sample": true
      },
      {
        "input": "7\n",
        "output": "7\n",
        "sample": true
      },
      {
        "input": "0\n",
        "output": "0\n",
        "sample": false
      },
      {
        "input": "-1000000000\n",
        "output": "1000000000\n",
        "sample": false
      }
    ],
    "hints": [
      "Tham số của hàm là x (bản sao giá trị của n), nên trong hàm phải dùng x chứ không dùng n.",
      "Nếu x < 0 trả về -x, ngược lại trả về x; hai câu return nằm trong thân hàm, còn main chỉ gọi hàm trong cout."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int giaTriTuyetDoi(int x) {",
      "    if (x < 0) return -x;",
      "    return x;",
      "}",
      "int main() {",
      "    int n;",
      "    cin >> n;",
      "    cout << giaTriTuyetDoi(n);",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int n;",
      "    if (x < 0) return -x;",
      "    cout << n;"
    ],
    "explanation": "Thứ tự đúng: include → using → định nghĩa hàm giaTriTuyetDoi (x < 0 thì trả -x, ngược lại trả x) → main đọc n và in kết quả gọi hàm. Dòng nhiễu `int n;` khai báo trùng biến n → lỗi biên dịch. Dòng nhiễu `if (x < 0) return -x;` là dòng của hàm, đặt trong main sẽ lỗi biên dịch vì x không tồn tại ngoài hàm. Dòng nhiễu `cout << n;` in thêm n sau kết quả nên đầu ra sai (n = 7 in ra 77)."
  },
  {
    "id": "ord17",
    "title": "Giá trị lớn nhất của mảng",
    "topic": "Mảng một chiều",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc n và n số nguyên vào mảng a, in ra giá trị lớn nhất trong mảng (khởi tạo mx = a[0] rồi duyệt các phần tử còn lại để cập nhật mx).",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra giá trị lớn nhất của mảng.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]| <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n3 9 2 7 4\n",
        "output": "9\n",
        "sample": true
      },
      {
        "input": "4\n-5 -1 -8 -3\n",
        "output": "-1\n",
        "sample": true
      },
      {
        "input": "1\n42\n",
        "output": "42\n",
        "sample": false
      },
      {
        "input": "6\n5 5 5 1 9 9\n",
        "output": "9\n",
        "sample": false
      }
    ],
    "hints": [
      "Phải nhập xong mảng rồi mới khởi tạo mx = a[0] vì lúc đó a[0] mới có giá trị.",
      "Vòng tìm max bắt đầu từ i = 1 (bỏ qua a[0] đã gán cho mx); nếu a[i] > mx thì gán mx = a[i]."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, a[100];",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++) cin >> a[i];",
      "    int mx = a[0];",
      "    for (int i = 1; i < n; i++)",
      "        if (a[i] > mx) mx = a[i];",
      "    cout << mx;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int mx = a[0];",
      "    cout << mx;",
      "    if (a[i] > mx) mx = a[i];"
    ],
    "explanation": "Thứ tự đúng: đọc n → nhập mảng → khởi tạo mx = a[0] → vòng for từ i = 1 cập nhật mx khi gặp phần tử lớn hơn → in mx. Dòng nhiễu `int mx = a[0];` khai báo trùng biến mx → lỗi biên dịch. Dòng nhiễu `cout << mx;` in thêm max lần nữa nên đầu ra dính (3 9 2 7 4 in ra 99). Dòng nhiễu `if (a[i] > mx) mx = a[i];` nằm ngoài vòng for nên i không tồn tại → lỗi biên dịch."
  },
  {
    "id": "ord18",
    "title": "Tìm vị trí cuối cùng của x trong mảng",
    "topic": "Tìm kiếm",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc n, đọc n số nguyên vào mảng a và đọc x; tìm kiếm tuần tự và in ra chỉ số (bắt đầu từ 0) của lần xuất hiện CUỐI CÙNG của x trong mảng, nếu x không xuất hiện thì in ra -1.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: số nguyên x.",
    "output": "Chỉ số (bắt đầu từ 0) của lần xuất hiện cuối cùng của x, hoặc -1 nếu x không có trong mảng.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]|, |x| <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n1 3 2 3 4\n3\n",
        "output": "3\n",
        "sample": true
      },
      {
        "input": "4\n5 6 7 8\n2\n",
        "output": "-1\n",
        "sample": true
      },
      {
        "input": "1\n9\n9\n",
        "output": "0\n",
        "sample": false
      },
      {
        "input": "6\n2 2 2 2 2 2\n2\n",
        "output": "5\n",
        "sample": false
      }
    ],
    "hints": [
      "Biến pos khởi tạo -1 để trường hợp không tìm thấy sẽ in ra -1.",
      "Mỗi lần a[i] == x thì gán pos = i mà không dừng lại, nên sau vòng lặp pos là vị trí xuất hiện cuối cùng."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, a[100], x, pos = -1;",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++) cin >> a[i];",
      "    cin >> x;",
      "    for (int i = 0; i < n; i++)",
      "        if (a[i] == x) pos = i;",
      "    cout << pos;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << pos;",
      "    int pos = -1;",
      "        if (a[i] == x) pos = i;"
    ],
    "explanation": "Thứ tự đúng: đọc n → nhập mảng → đọc x → duyệt for, mỗi lần gặp a[i] == x thì gán pos = i (không break nên lần gán sau ghi đè, pos là vị trí cuối cùng) → in pos. Dòng nhiễu `cout << pos;` in thêm kết quả lần nữa nên đầu ra dính (5 số 1 3 2 3 4, x = 3 in ra 33). Dòng nhiễu `int pos = -1;` khai báo trùng biến pos → lỗi biên dịch. Dòng nhiễu `if (a[i] == x) pos = i;` nằm ngoài vòng for nên i không tồn tại → lỗi biên dịch."
  },
  {
    "id": "ord19",
    "title": "Tổng phần tử đầu và cuối của vector",
    "topic": "Vector",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc n, tạo vector<int> v(n) gồm n phần tử, đọc n số nguyên vào vector bằng v[i] rồi in ra tổng của phần tử đầu (v.front()) với phần tử cuối (v.back()).",
    "input": "Dòng 1: số nguyên n (n >= 1). Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra tổng phần tử đầu và phần tử cuối của vector.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]| <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n1 2 3 4 5\n",
        "output": "6\n",
        "sample": true
      },
      {
        "input": "3\n10 20 30\n",
        "output": "40\n",
        "sample": true
      },
      {
        "input": "1\n7\n",
        "output": "14\n",
        "sample": false
      },
      {
        "input": "4\n-5 1 2 3\n",
        "output": "-2\n",
        "sample": false
      }
    ],
    "hints": [
      "Cần khai báo thêm thư viện vector; vector<int> v(n) tạo vector có n phần tử dùng được ngay chỉ số 0..n-1.",
      "v.front() là phần tử đầu, v.back() là phần tử cuối (khi n = 1 chúng là cùng một phần tử nên tổng gấp đôi)."
    ],
    "lines": [
      "#include <iostream>",
      "#include <vector>",
      "using namespace std;",
      "int main() {",
      "    int n;",
      "    cin >> n;",
      "    vector<int> v(n);",
      "    for (int i = 0; i < n; i++) cin >> v[i];",
      "    cout << v.front() + v.back();",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << v.front() - v.back();",
      "    vector<int> v(n);",
      "    cout << v.front() + v.back();"
    ],
    "explanation": "Thứ tự đúng: include iostream và vector → using → main → đọc n → tạo vector<int> v(n) → nhập các phần tử → in v.front() + v.back(). Dòng nhiễu `cout << v.front() - v.back();` dùng toán tử trừ thay vì cộng và in thêm sau kết quả nên đầu ra sai (1 2 3 4 5 in ra 6-4). Dòng nhiễu `vector<int> v(n);` khai báo lại vector v → lỗi biên dịch. Dòng nhiễu `cout << v.front() + v.back();` in thêm kết quả lần nữa nên đầu ra dính (6 thành 66)."
  },
  {
    "id": "ord20",
    "title": "Sắp xếp ba số nguyên tăng dần",
    "topic": "Sắp xếp",
    "difficulty": "Trung bình",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc ba số nguyên a, b, c và in ra ba số theo thứ tự không giảm, cách nhau bởi dấu cách, bằng ba lần so sánh - đổi chỗ (mỗi lần đổi chỗ dùng biến t trung gian).",
    "input": "Một dòng gồm ba số nguyên a, b, c.",
    "output": "Ba số theo thứ tự không giảm, cách nhau bởi dấu cách.",
    "constraints": [
      "-10^6 <= a, b, c <= 10^6"
    ],
    "tests": [
      {
        "input": "3 1 2\n",
        "output": "1 2 3\n",
        "sample": true
      },
      {
        "input": "5 5 1\n",
        "output": "1 5 5\n",
        "sample": true
      },
      {
        "input": "9 8 7\n",
        "output": "7 8 9\n",
        "sample": false
      },
      {
        "input": "-1 0 -5\n",
        "output": "-5 -1 0\n",
        "sample": false
      }
    ],
    "hints": [
      "Chỉ cần ba lần so sánh - đổi chỗ: (a, b), rồi (b, c), rồi (a, b) lần nữa.",
      "Mỗi khối đổi chỗ dùng t để giữ giá trị trước khi ghi đè; chỉ in a, b, c một lần sau khi đã sắp xếp xong."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int a, b, c, t;",
      "    cin >> a >> b >> c;",
      "    if (a > b) { t = a; a = b; b = t; }",
      "    if (b > c) { t = b; b = c; c = t; }",
      "    if (a > b) { t = a; a = b; b = t; }",
      "    cout << a << \" \" << b << \" \" << c;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << a << \" \" << b << \" \" << c;",
      "    int t = a;",
      "    cout << b << \" \" << a << \" \" << c;"
    ],
    "explanation": "Thứ tự đúng: đọc đủ a, b, c → đổi chỗ (a, b) nếu a > b → đổi chỗ (b, c) nếu b > c → đổi chỗ (a, b) lần nữa → in a, b, c. Dòng nhiễu `cout << a << \" \" << b << \" \" << c;` in lặp lại kết quả nên đầu ra dính (1 2 3 thành 1 2 31 2 3). Dòng nhiễu `int t = a;` khai báo trùng biến t → lỗi biên dịch. Dòng nhiễu `cout << b << \" \" << a << \" \" << c;` in thêm theo thứ tự sai nên đầu ra dư và sai (3 1 2 ra 1 2 32 1 3 thay vì 1 2 3)."
  },
  {
    "id": "ord21",
    "title": "Tổng đường chéo chính của ma trận vuông",
    "topic": "Mảng hai chiều",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc cấp n của ma trận vuông a[n][n], nhập các phần tử theo từng dòng rồi in ra tổng các phần tử trên đường chéo chính (a[0][0] + a[1][1] + ... + a[n-1][n-1]).",
    "input": "Dòng 1: số nguyên dương n. Tiếp theo là n dòng, mỗi dòng n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra tổng các phần tử trên đường chéo chính.",
    "constraints": [
      "1 <= n <= 50",
      "|a[i][j]| <= 10^6"
    ],
    "tests": [
      {
        "input": "3\n1 2 3\n4 5 6\n7 8 9\n",
        "output": "15\n",
        "sample": true
      },
      {
        "input": "2\n1 0\n0 1\n",
        "output": "2\n",
        "sample": true
      },
      {
        "input": "1\n7\n",
        "output": "7\n",
        "sample": false
      },
      {
        "input": "4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16\n",
        "output": "34\n",
        "sample": false
      }
    ],
    "hints": [
      "Nhập ma trận bằng hai vòng for lồng nhau (i là hàng, j là cột), mỗi lần đọc vào a[i][j].",
      "Đường chéo chính gồm các phần tử có chỉ số hàng bằng chỉ số cột a[i][i]; đường chéo phụ là a[i][n-1-i]."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, a[50][50], sum = 0;",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++)",
      "        for (int j = 0; j < n; j++)",
      "            cin >> a[i][j];",
      "    for (int i = 0; i < n; i++)",
      "        sum += a[i][i];",
      "    cout << sum;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "        sum += a[i][n - 1 - i];",
      "    int sum = 0;",
      "    cout << sum;",
      "    cout << a[n - 1][n - 1];"
    ],
    "explanation": "Thứ tự đúng: đọc n → hai vòng for lồng nhau nhập đủ ma trận → vòng for cộng các phần tử a[i][i] vào sum → in sum. Dòng nhiễu `sum += a[i][n - 1 - i];` vừa là công thức đường chéo phụ (sai yêu cầu) vừa dùng biến i ngoài vòng for nên lỗi biên dịch. Dòng nhiễu `int sum = 0;` khai báo trùng biến sum → lỗi biên dịch. Dòng nhiễu `cout << sum;` in lặp kết quả nên đầu ra dính. Dòng nhiễu `cout << a[n - 1][n - 1];` in thêm phần tử cuối ma trận sau tổng nên đầu ra sai."
  },
  {
    "id": "ord22",
    "title": "Tổng từng hàng của ma trận",
    "topic": "Mảng hai chiều",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc m, n rồi đọc ma trận a gồm m hàng, n cột; in ra m dòng, dòng thứ i là tổng các phần tử trên hàng i của ma trận.",
    "input": "Dòng 1: hai số nguyên dương m, n. Tiếp theo là m dòng, mỗi dòng n số nguyên cách nhau bởi dấu cách.",
    "output": "m dòng, dòng thứ i (1 <= i <= m) là tổng các phần tử của hàng thứ i.",
    "constraints": [
      "1 <= m, n <= 50",
      "|a[i][j]| <= 10^6"
    ],
    "tests": [
      {
        "input": "2 3\n1 2 3\n4 5 6\n",
        "output": "6\n15\n",
        "sample": true
      },
      {
        "input": "3 1\n5\n-2\n7\n",
        "output": "5\n-2\n7\n",
        "sample": true
      },
      {
        "input": "1 1\n42\n",
        "output": "42\n",
        "sample": false
      },
      {
        "input": "2 4\n1 -1 2 -2\n10 20 30 40\n",
        "output": "0\n100\n",
        "sample": false
      }
    ],
    "hints": [
      "Nhập ma trận bằng hai vòng for lồng nhau trước khi tính tổng.",
      "Với mỗi hàng i: đặt s = 0, cộng dồn a[i][j] với j chạy 0..n-1, in s rồi xuống dòng; biến s chỉ có phạm vi trong khối for ngoài."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int m, n, a[50][50];",
      "    cin >> m >> n;",
      "    for (int i = 0; i < m; i++)",
      "        for (int j = 0; j < n; j++)",
      "            cin >> a[i][j];",
      "    for (int i = 0; i < m; i++) {",
      "        int s = 0;",
      "        for (int j = 0; j < n; j++) s += a[i][j];",
      "        cout << s << endl;",
      "    }",
      "    return 0;",
      "}"
    ],
    "extras": [
      "        cout << s << endl;",
      "    int m, n, a[50][50];",
      "        s += a[j][i];",
      "    return 0"
    ],
    "explanation": "Thứ tự đúng: đọc m, n → hai vòng for lồng nhau nhập ma trận → với mỗi hàng i mở khối { đặt s = 0, cộng dồn theo cột j, in s và endl } → return 0; → đóng main. Dòng nhiễu `cout << s << endl;` đặt ngoài khối for nên biến s không còn trong phạm vi → lỗi biên dịch. Dòng nhiễu `int m, n, a[50][50];` khai báo trùng biến → lỗi biên dịch. Dòng nhiễu `s += a[j][i];` dùng s, i, j đều ngoài phạm vi (và lệch chỉ số hàng/cột) → lỗi biên dịch. Dòng nhiễu `return 0` thiếu dấu chấm phẩy nên lỗi biên dịch."
  },
  {
    "id": "ord23",
    "title": "Hàm tìm ước chung lớn nhất (Euclid)",
    "topic": "Hàm",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình có hàm uscln(int a, int b) tìm ước chung lớn nhất bằng thuật toán Euclid (while b != 0: r = a % b; a = b; b = r), rồi main đọc hai số nguyên dương a, b và in ra uscln(a, b).",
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
        "input": "7 5\n",
        "output": "1\n",
        "sample": true
      },
      {
        "input": "100 100\n",
        "output": "100\n",
        "sample": false
      },
      {
        "input": "270 192\n",
        "output": "6\n",
        "sample": false
      }
    ],
    "hints": [
      "Hàm uscln phải nằm trước main; bên trong hàm lặp while (b != 0) với ba câu lệnh r = a % b; a = b; b = r; rồi return a;.",
      "Khi b = 0 thì a chính là USCLN; main chỉ đọc dữ liệu và in uscln(a, b)."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int uscln(int a, int b) {",
      "    while (b != 0) {",
      "        int r = a % b;",
      "        a = b;",
      "        b = r;",
      "    }",
      "    return a;",
      "}",
      "int main() {",
      "    int a, b;",
      "    cin >> a >> b;",
      "    cout << uscln(a, b);",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << uscln(a, b);",
      "    int a, b;",
      "    b = r;",
      "    cout << a;"
    ],
    "explanation": "Thứ tự đúng: include → using → định nghĩa hàm uscln (while b != 0 thì cập nhật r = a % b; a = b; b = r;, hết vòng trả về a) → main đọc a, b và in uscln(a, b). Dòng nhiễu `cout << uscln(a, b);` in thêm kết quả lần nữa nên đầu ra dính (12 18 in ra 66). Dòng nhiễu `int a, b;` khai báo trùng biến a, b trong main → lỗi biên dịch. Dòng nhiễu `b = r;` dùng biến r chỉ tồn tại trong hàm uscln, đặt trong main sẽ lỗi biên dịch. Dòng nhiễu `cout << a;` in thêm số a sau kết quả nên đầu ra sai (12 18 in ra 612)."
  },
  {
    "id": "ord24",
    "title": "Hàm tính tổng các phần tử của mảng",
    "topic": "Hàm",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình có hàm tong(int a[], int n) nhận mảng và số phần tử, trả về tổng các phần tử; main đọc n, đọc n số nguyên vào mảng a rồi in ra tong(a, n).",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra tổng các phần tử của mảng.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]| <= 10^6"
    ],
    "tests": [
      {
        "input": "4\n1 2 3 4\n",
        "output": "10\n",
        "sample": true
      },
      {
        "input": "3\n-5 5 10\n",
        "output": "10\n",
        "sample": true
      },
      {
        "input": "1\n-7\n",
        "output": "-7\n",
        "sample": false
      },
      {
        "input": "5\n100 200 300 400 500\n",
        "output": "1500\n",
        "sample": false
      }
    ],
    "hints": [
      "Truyền mảng vào hàm phải truyền kèm số phần tử: tong(a, n).",
      "Trong hàm, s khởi tạo 0 rồi cộng dồn a[i] với i từ 0 đến n-1, cuối cùng return s; main chỉ đọc mảng rồi in kết quả gọi hàm."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int tong(int a[], int n) {",
      "    int s = 0;",
      "    for (int i = 0; i < n; i++)",
      "        s += a[i];",
      "    return s;",
      "}",
      "int main() {",
      "    int n, a[100];",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++) cin >> a[i];",
      "    cout << tong(a, n);",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << tong(a, n);",
      "    int n, a[100];",
      "    return s;",
      "    cout << n;"
    ],
    "explanation": "Thứ tự đúng: include → using → định nghĩa hàm tong(int a[], int n) (s = 0, cộng dồn a[i], return s) → main đọc n, nhập mảng, in tong(a, n). Dòng nhiễu `cout << tong(a, n);` in thêm kết quả lần nữa nên đầu ra dính (1 2 3 4 in ra 1010). Dòng nhiễu `int n, a[100];` khai báo trùng biến trong main → lỗi biên dịch. Dòng nhiễu `return s;` là câu lệnh của hàm tong, đặt trong main sẽ lỗi biên dịch vì s không tồn tại. Dòng nhiễu `cout << n;` in thêm n sau kết quả nên đầu ra sai (1 2 3 4 in ra 104)."
  },
  {
    "id": "ord25",
    "title": "Lọc các số chẵn vào vector",
    "topic": "Vector",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc n rồi đọc n số nguyên; mỗi số chẵn (kể cả 0 và số âm chẵn) được thêm vào vector v bằng push_back; cuối cùng in các phần tử của vector theo đúng thứ tự đã thêm, cách nhau bởi dấu cách (nếu không có số chẵn nào thì không in gì).",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Các số chẵn trong dãy theo đúng thứ tự xuất hiện, cách nhau bởi dấu cách.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]| <= 10^6"
    ],
    "tests": [
      {
        "input": "6\n1 2 3 4 5 6\n",
        "output": "2 4 6\n",
        "sample": true
      },
      {
        "input": "5\n-2 0 7 9 10\n",
        "output": "-2 0 10\n",
        "sample": true
      },
      {
        "input": "4\n1 3 5 7\n",
        "output": "",
        "sample": false
      },
      {
        "input": "1\n8\n",
        "output": "8\n",
        "sample": false
      }
    ],
    "hints": [
      "Vector v khai báo rỗng (không ghi kích thước) rồi thêm dần phần tử bằng v.push_back(x).",
      "Duyệt in vector dùng v.size() làm giới hạn, vì vector chỉ chứa các số chẵn nên v.size() có thể nhỏ hơn n."
    ],
    "lines": [
      "#include <iostream>",
      "#include <vector>",
      "using namespace std;",
      "int main() {",
      "    int n, x;",
      "    vector<int> v;",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++) {",
      "        cin >> x;",
      "        if (x % 2 == 0) v.push_back(x);",
      "    }",
      "    for (int i = 0; i < (int)v.size(); i++)",
      "        cout << v[i] << \" \";",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << v.size();",
      "    vector<int> v;",
      "    if (x % 2 == 0) v.push_back(x)"
    ],
    "explanation": "Thứ tự đúng: include iostream và vector → using → main → khai báo n, x và vector rỗng v → đọc n → vòng for đọc từng x, nếu x % 2 == 0 thì push_back vào v → vòng for duyệt v.size() để in các phần tử. Dòng nhiễu `cout << v.size();` in thêm kích thước vector sau kết quả nên đầu ra sai (1 2 3 4 5 6 in ra 2 4 6 3). Dòng nhiễu `vector<int> v;` khai báo lại vector v → lỗi biên dịch. Dòng nhiễu `if (x % 2 == 0) v.push_back(x)` bị thiếu dấu chấm phẩy ở cuối dòng nên lỗi biên dịch."
  },
  {
    "id": "ord26",
    "title": "Tổng các phần tử ma trận dùng vector của vector",
    "topic": "Vector",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc m, n; tạo ma trận bằng vector<vector<int>> a(m, vector<int>(n)); đọc m*n số nguyên theo từng hàng rồi in ra tổng tất cả các phần tử của ma trận.",
    "input": "Dòng 1: hai số nguyên dương m, n. Tiếp theo là m dòng, mỗi dòng n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra tổng tất cả các phần tử của ma trận.",
    "constraints": [
      "1 <= m, n <= 50",
      "|a[i][j]| <= 10^6"
    ],
    "tests": [
      {
        "input": "2 3\n1 2 3\n4 5 6\n",
        "output": "21\n",
        "sample": true
      },
      {
        "input": "1 1\n7\n",
        "output": "7\n",
        "sample": true
      },
      {
        "input": "3 2\n1 0\n0 1\n2 2\n",
        "output": "6\n",
        "sample": false
      },
      {
        "input": "2 4\n-1 -2 -3 -4\n1 2 3 4\n",
        "output": "0\n",
        "sample": false
      }
    ],
    "hints": [
      "vector<vector<int>> a(m, vector<int>(n)); tạo ma trận m hàng n cột gồm các số 0, sau đó gán từng phần tử a[i][j] khi đọc.",
      "Cần hai vòng for lồng nhau để nhập và hai vòng for lồng nhau nữa để cộng dồn vào sum (sum khởi tạo 0 cùng lúc với m, n)."
    ],
    "lines": [
      "#include <iostream>",
      "#include <vector>",
      "using namespace std;",
      "int main() {",
      "    int m, n, sum = 0;",
      "    cin >> m >> n;",
      "    vector<vector<int>> a(m, vector<int>(n));",
      "    for (int i = 0; i < m; i++)",
      "        for (int j = 0; j < n; j++)",
      "            cin >> a[i][j];",
      "    for (int i = 0; i < m; i++)",
      "        for (int j = 0; j < n; j++)",
      "            sum += a[i][j];",
      "    cout << sum;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    cout << sum;",
      "    int m, n, sum = 0;",
      "    cout << a[0][0] << endl;",
      "            sum += a[j][i];"
    ],
    "explanation": "Thứ tự đúng: include iostream và vector → using → main → khai báo m, n, sum = 0 → đọc m, n → tạo vector của vector a(m, vector<int>(n)) → hai vòng for lồng nhau nhập a[i][j] → hai vòng for lồng nhau cộng dồn → in sum. Dòng nhiễu `cout << sum;` in thêm tổng lần nữa nên đầu ra dính (ma trận 1 2 3 / 4 5 6 in ra 2121). Dòng nhiễu `int m, n, sum = 0;` khai báo trùng biến → lỗi biên dịch. Dòng nhiễu `cout << a[0][0] << endl;` in thêm phần tử đầu ở dòng mới nên đầu ra dư. Dòng nhiễu `sum += a[j][i];` đổi chỗ chỉ số hàng/cột và dùng i, j ngoài vòng for nên lỗi biên dịch."
  },
  {
    "id": "ord27",
    "title": "Sắp xếp nổi bọt tăng dần",
    "topic": "Sắp xếp",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc n và n số nguyên vào mảng a, sắp xếp mảng tăng dần bằng thuật toán nổi bọt (hai vòng for lồng nhau, đổi chỗ a[j] và a[j+1] khi a[j] > a[j+1] nhờ biến tạm t) rồi in mảng đã sắp xếp, các số cách nhau bởi dấu cách.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Dãy đã sắp xếp tăng dần, các số cách nhau bởi dấu cách.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]| <= 10^6"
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
      },
      {
        "input": "1\n7\n",
        "output": "7\n",
        "sample": false
      },
      {
        "input": "6\n3 3 1 2 1 3\n",
        "output": "1 1 2 3 3 3\n",
        "sample": false
      }
    ],
    "hints": [
      "Vòng ngoài i chạy 0..n-2; vòng trong j chạy 0..n-i-2 để mỗi lượt phần tử lớn nhất trôi dần về cuối mảng.",
      "Chỉ đổi chỗ khi a[j] > a[j+1] (đang sai thứ tự) bằng biến tạm t; sắp xếp xong mới in mảng."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, a[100];",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++) cin >> a[i];",
      "    for (int i = 0; i < n - 1; i++)",
      "        for (int j = 0; j < n - i - 1; j++)",
      "            if (a[j] > a[j + 1]) {",
      "                int t = a[j];",
      "                a[j] = a[j + 1];",
      "                a[j + 1] = t;",
      "            }",
      "    for (int i = 0; i < n; i++) cout << a[i] << \" \";",
      "    return 0;",
      "}"
    ],
    "extras": [
      "            if (a[j] < a[j + 1]) {",
      "    cout << a[n - 1] << endl;",
      "    int n, a[100];",
      "    return 0"
    ],
    "explanation": "Thứ tự đúng: đọc n → nhập mảng → vòng ngoài i, vòng trong j, nếu a[j] > a[j+1] thì đổi chỗ qua biến tạm t (khối { ... }) → sau khi sắp xếp xong mới in mảng theo thứ tự tăng dần. Dòng nhiễu `if (a[j] < a[j + 1]) {` dùng chiều so sánh ngược (sẽ xếp giảm dần), khi đặt cuối main thì j không tồn tại và dấu { thừa làm lệch ngoặc → lỗi biên dịch. Dòng nhiễu `cout << a[n - 1] << endl;` in thêm phần tử cuối (phần tử lớn nhất) ở dòng mới nên đầu ra dư. Dòng nhiễu `int n, a[100];` khai báo trùng biến → lỗi biên dịch. Dòng nhiễu `return 0` thiếu dấu chấm phẩy nên lỗi biên dịch."
  },
  {
    "id": "ord28",
    "title": "Tìm kiếm nhị phân trên mảng đã sắp xếp",
    "topic": "Tìm kiếm",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc n, đọc mảng a gồm n số nguyên đã sắp xếp không giảm và đọc x; dùng tìm kiếm nhị phân (while left <= right, mỗi bước thu hẹp nửa khoảng) để in ra chỉ số (bắt đầu từ 0) của lần xuất hiện ĐẦU TIÊN của x, nếu không có thì in ra -1.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên đã sắp xếp không giảm. Dòng 3: số nguyên x.",
    "output": "Chỉ số của lần xuất hiện đầu tiên của x (bắt đầu từ 0), hoặc -1 nếu x không có trong mảng.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]|, |x| <= 10^6",
      "Mảng a đã sắp xếp không giảm"
    ],
    "tests": [
      {
        "input": "5\n1 3 5 7 9\n7\n",
        "output": "3\n",
        "sample": true
      },
      {
        "input": "4\n2 4 6 8\n5\n",
        "output": "-1\n",
        "sample": true
      },
      {
        "input": "1\n5\n5\n",
        "output": "0\n",
        "sample": false
      },
      {
        "input": "6\n1 3 3 3 7 9\n3\n",
        "output": "1\n",
        "sample": false
      }
    ],
    "hints": [
      "Khi a[mid] < x thì chắc chắn x (nếu có) nằm bên phải mid nên left = mid + 1; ngược lại thu hẹp right = mid - 1.",
      "Sau vòng while, left là vị trí chèn (phần tử đầu tiên không nhỏ hơn x); chỉ khi left < n và a[left] == x thì x mới có trong mảng, và khi đó left là vị trí xuất hiện đầu tiên."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, a[100], x;",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++) cin >> a[i];",
      "    cin >> x;",
      "    int left = 0, right = n - 1;",
      "    while (left <= right) {",
      "        int mid = (left + right) / 2;",
      "        if (a[mid] < x) left = mid + 1;",
      "        else right = mid - 1;",
      "    }",
      "    cout << ((left < n && a[left] == x) ? left : -1);",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int left = 0, right = n - 1;",
      "    else right = mid - 1;",
      "    cout << left;",
      "    cout << -1;"
    ],
    "explanation": "Thứ tự đúng: đọc n → nhập mảng → đọc x → khởi tạo left = 0, right = n - 1 → while (left <= right) tính mid, nếu a[mid] < x thì left = mid + 1 ngược lại right = mid - 1 → sau vòng, kiểm tra left < n && a[left] == x để in left hoặc -1 → return 0;. Dòng nhiễu `int left = 0, right = n - 1;` khai báo trùng biến left, right → lỗi biên dịch. Dòng nhiễu `else right = mid - 1;` không đứng sau câu if nào khi đặt cuối main nên lỗi biên dịch ('else' without a previous 'if'). Dòng nhiễu `cout << left;` in thêm giá trị left sau kết quả nên đầu ra dính (3 thành 33). Dòng nhiễu `cout << -1;` in thêm -1 sau kết quả nên đầu ra sai (3 thành 3-1)."
  },
  {
    "id": "ord29",
    "title": "Đếm chữ số và tổng các chữ số",
    "topic": "Vòng lặp while",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc số nguyên dương n, dùng vòng lặp while tách từng chữ số để đếm số chữ số và tính tổng các chữ số, rồi in ra hai số (số chữ số trước, tổng sau) cách nhau bởi dấu cách.",
    "input": "Một số nguyên dương n.",
    "output": "Hai số nguyên: số chữ số của n và tổng các chữ số của n, cách nhau bởi dấu cách.",
    "constraints": [
      "1 <= n <= 10^9"
    ],
    "tests": [
      {
        "input": "12345\n",
        "output": "5 15\n",
        "sample": true
      },
      {
        "input": "1000\n",
        "output": "4 1\n",
        "sample": true
      },
      {
        "input": "7\n",
        "output": "1 7\n",
        "sample": false
      },
      {
        "input": "999999999\n",
        "output": "9 81\n",
        "sample": false
      }
    ],
    "hints": [
      "Mỗi vòng lặp: cộng n % 10 vào sum, tăng dem thêm 1, rồi bỏ chữ số cuối bằng n /= 10.",
      "dem và sum đều khởi tạo 0 trước vòng while; in dem trước rồi mới đến sum."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, dem = 0, sum = 0;",
      "    cin >> n;",
      "    while (n > 0) {",
      "        sum += n % 10;",
      "        dem++;",
      "        n /= 10;",
      "    }",
      "    cout << dem << \" \" << sum;",
      "    return 0;",
      "}"
    ],
    "extras": [
      "    int n, dem = 0, sum = 0;",
      "    cout << dem << \" \" << sum;",
      "    cout << sum << \" \" << dem;"
    ],
    "explanation": "Thứ tự đúng: khởi tạo dem = 0, sum = 0 → đọc n → while (n > 0) gồm ba câu lệnh cộng chữ số cuối vào sum, tăng dem, bỏ chữ số cuối → đóng while → in dem rồi sum → return 0;. Dòng nhiễu `int n, dem = 0, sum = 0;` khai báo trùng biến trong main → lỗi biên dịch. Dòng nhiễu `cout << dem << \" \" << sum;` in lặp kết quả nên đầu ra dính (12345 in ra 5 155 15). Dòng nhiễu `cout << sum << \" \" << dem;` in thêm và đảo thứ tự hai số (tổng trước, số chữ số sau) nên đầu ra sai."
  },
  {
    "id": "ord30",
    "title": "Chèn phần tử x vào vị trí k của mảng",
    "topic": "Mảng một chiều",
    "difficulty": "Khó",
    "points": 200,
    "description": "Ghép các dòng code (loại bỏ các dòng nhiễu) để tạo chương trình đọc n, đọc n số nguyên vào mảng a, đọc x và k (0 <= k <= n); chèn x vào vị trí k (chỉ số bắt đầu từ 0) bằng cách dồn các phần tử từ vị trí k về cuối sang phải một ô rồi gán a[k] = x; in ra mảng sau khi chèn gồm n+1 số, các số cách nhau bởi dấu cách.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: hai số nguyên x và k (x là giá trị cần chèn, k là vị trí chèn, 0 <= k <= n).",
    "output": "Mảng sau khi chèn, gồm n+1 số nguyên cách nhau bởi dấu cách.",
    "constraints": [
      "1 <= n <= 100",
      "|a[i]|, |x| <= 10^6",
      "0 <= k <= n"
    ],
    "tests": [
      {
        "input": "5\n1 2 3 4 5\n9 2\n",
        "output": "1 2 9 3 4 5\n",
        "sample": true
      },
      {
        "input": "4\n10 20 30 40\n5 4\n",
        "output": "10 20 30 40 5\n",
        "sample": true
      },
      {
        "input": "3\n7 8 9\n1 0\n",
        "output": "1 7 8 9\n",
        "sample": false
      },
      {
        "input": "1\n5\n6 1\n",
        "output": "5 6\n",
        "sample": false
      }
    ],
    "hints": [
      "Phải dồn từ cuối mảng về phía k (i chạy từ n xuống k+1, gán a[i] = a[i - 1]) để không ghi đè dữ liệu chưa dồn.",
      "Sau khi dồn xong chỗ trống tại k, gán a[k] = x rồi in n+1 phần tử a[0]..a[n]; mảng khai báo dư 1 phần tử (a[101]) để đủ chỗ."
    ],
    "lines": [
      "#include <iostream>",
      "using namespace std;",
      "int main() {",
      "    int n, a[101], x, k;",
      "    cin >> n;",
      "    for (int i = 0; i < n; i++) cin >> a[i];",
      "    cin >> x >> k;",
      "    for (int i = n; i > k; i--)",
      "        a[i] = a[i - 1];",
      "    a[k] = x;",
      "    for (int i = 0; i <= n; i++) cout << a[i] << \" \";",
      "    return 0;",
      "}"
    ],
    "extras": [
      "        a[i] = a[i + 1];",
      "    for (int i = 0; i <= n; i++) cout << a[i] << \" \";",
      "    int n, a[101], x, k;"
    ],
    "explanation": "Thứ tự đúng: đọc n → nhập mảng a[0..n-1] → đọc x, k → vòng for i từ n giảm về k+1, gán a[i] = a[i - 1] để dồn chỗ → a[k] = x → in a[0..n] (n+1 phần tử). Dòng nhiễu `a[i] = a[i + 1];` dồn sai chiều (lấy phần tử bên phải) và dùng i ngoài vòng for nên lỗi biên dịch. Dòng nhiễu `for (int i = 0; i <= n; i++) cout << a[i] << \" \";` in lại toàn bộ mảng sau kết quả nên đầu ra dính và sai. Dòng nhiễu `int n, a[101], x, k;` khai báo trùng biến → lỗi biên dịch."
  }
];

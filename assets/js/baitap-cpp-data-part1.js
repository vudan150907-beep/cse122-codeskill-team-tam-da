window.CODESKILL_CPP_PROBLEMS = (window.CODESKILL_CPP_PROBLEMS || []).concat(
[
  {
    "id": "bt01",
    "code": "CPP-01",
    "title": "Tổng, hiệu và tích của hai số nguyên",
    "difficulty": "Dễ",
    "topic": "Nhập xuất & Toán tử",
    "points": 100,
    "xp": 20,
    "summary": "Nhập hai số nguyên a, b và in ra tổng, hiệu, tích của chúng trên một dòng.",
    "description": "Viết chương trình nhập vào hai số nguyên a và b từ bàn phím. Tính và in ra màn hình ba giá trị a + b, a - b và a * b theo đúng thứ tự đó, mỗi giá trị cách nhau bởi một dấu cách và tất cả nằm trên cùng một dòng.",
    "input": "Một dòng gồm hai số nguyên a và b cách nhau bởi dấu cách.",
    "output": "In ra một dòng gồm ba số nguyên a + b, a - b, a * b cách nhau bởi dấu cách.",
    "constraints": [
      "-10^9 <= a, b <= 10^9",
      "Tích a * b có thể vượt quá phạm vi int nên cần dùng long long."
    ],
    "tests": [
      {
        "input": "2 3\n",
        "output": "5 -1 6\n",
        "sample": true
      },
      {
        "input": "-4 7\n",
        "output": "3 -11 -28\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc hai số a, b bằng cin >> a >> b.",
      "Khai báo a, b kiểu long long vì tích 10^9 * 10^9 vượt quá giới hạn của int.",
      "In lần lượt a + b, a - b, a * b trên cùng một dòng, giữa các giá trị có đúng một dấu cách."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b và in a + b, a - b, a * b cách nhau bởi dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << a + b << \" \" << a - b << \" \" << a * b << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Chương trình đọc hai số kiểu long long rồi in ba kết quả a + b, a - b, a * b cách nhau bởi dấu cách. Dùng long long để tránh tràn số khi nhân hai số cỡ 10^9. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt02",
    "code": "CPP-02",
    "title": "Chu vi và diện tích hình chữ nhật",
    "difficulty": "Dễ",
    "topic": "Nhập xuất & Toán tử",
    "points": 100,
    "xp": 20,
    "summary": "Tính chu vi và diện tích hình chữ nhật từ hai cạnh nguyên dương a, b.",
    "description": "Nhập vào chiều dài a và chiều rộng b của một hình chữ nhật (hai số nguyên dương). Hãy tính chu vi 2 * (a + b) và diện tích a * b. In ra chu vi ở dòng thứ nhất và diện tích ở dòng thứ hai.",
    "input": "Một dòng gồm hai số nguyên dương a và b cách nhau bởi dấu cách.",
    "output": "Dòng thứ nhất in chu vi, dòng thứ hai in diện tích hình chữ nhật.",
    "constraints": [
      "1 <= a, b <= 10^6",
      "Kết quả nằm gọn trong kiểu long long."
    ],
    "tests": [
      {
        "input": "3 4\n",
        "output": "14\n12\n",
        "sample": true
      },
      {
        "input": "10 10\n",
        "output": "40\n100\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc hai cạnh a, b bằng cin.",
      "Áp dụng công thức chu vi = 2 * (a + b) và diện tích = a * b.",
      "In chu vi, xuống dòng (endl hoặc \"\\n\") rồi in diện tích."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b và in chu vi ở dòng 1, diện tích ở dòng 2\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << 2 * (a + b) << \"\\n\" << a * b << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Đọc hai cạnh a, b; chu vi bằng 2 * (a + b) và diện tích bằng a * b, in trên hai dòng. Dùng long long để an toàn với giá trị lớn. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt03",
    "code": "CPP-03",
    "title": "Đổi giây sang giờ, phút, giây",
    "difficulty": "Dễ",
    "topic": "Nhập xuất & Toán tử",
    "points": 100,
    "xp": 20,
    "summary": "Đổi một số giây thành số giờ, phút, giây tương ứng.",
    "description": "Nhập vào một số nguyên không âm n là số giây. Hãy đổi n giây sang giờ, phút, giây và in ra ba số nguyên h, p, s tương ứng (với 0 <= p, s < 60), cách nhau bởi dấu cách trên cùng một dòng.",
    "input": "Một số nguyên không âm n là số giây.",
    "output": "In ra một dòng gồm ba số nguyên h, p, s là số giờ, phút, giây cách nhau bởi dấu cách.",
    "constraints": [
      "0 <= n <= 10^9",
      "1 giờ = 60 phút = 3600 giây."
    ],
    "tests": [
      {
        "input": "3661\n",
        "output": "1 1 1\n",
        "sample": true
      },
      {
        "input": "7200\n",
        "output": "2 0 0\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc n kiểu long long.",
      "Số giờ h = n / 3600; phần giây còn lại là n % 3600.",
      "Từ phần còn lại: số phút p = (n % 3600) / 60 và số giây s = n % 60."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n giây và in ra h, p, s cách nhau bởi dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long h = n / 3600;\n    long long p = (n % 3600) / 60;\n    long long s = n % 60;\n    cout << h << \" \" << p << \" \" << s << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Chia lấy phần nguyên n / 3600 được số giờ; phần dư n % 3600 chia tiếp cho 60 được số phút và số giây còn lại. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt04",
    "code": "CPP-04",
    "title": "Tách chữ số của số có ba chữ số",
    "difficulty": "Dễ",
    "topic": "Nhập xuất & Toán tử",
    "points": 100,
    "xp": 20,
    "summary": "Tách số có ba chữ số thành hàng trăm, hàng chục, hàng đơn vị và tính tổng.",
    "description": "Nhập vào một số nguyên n có đúng ba chữ số. Hãy tách ra chữ số hàng trăm, hàng chục và hàng đơn vị. In ra dòng thứ nhất ba chữ số theo thứ tự hàng trăm, hàng chục, hàng đơn vị cách nhau bởi dấu cách; dòng thứ hai in tổng của ba chữ số đó.",
    "input": "Một số nguyên n (100 <= n <= 999).",
    "output": "Dòng 1: ba chữ số hàng trăm, hàng chục, hàng đơn vị cách nhau bởi dấu cách. Dòng 2: tổng ba chữ số.",
    "constraints": [
      "100 <= n <= 999",
      "Chữ số hàng chục có thể bằng 0 và vẫn phải in ra."
    ],
    "tests": [
      {
        "input": "375\n",
        "output": "3 7 5\n15\n",
        "sample": true
      },
      {
        "input": "100\n",
        "output": "1 0 0\n1\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc n kiểu int.",
      "Hàng trăm = n / 100; hàng chục = (n / 10) % 10; hàng đơn vị = n % 10.",
      "Cộng ba chữ số vừa tách và in theo đúng hai dòng."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n có 3 chữ số, tách các chữ số và in chúng cùng tổng\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    int tram = n / 100;\n    int chuc = (n / 10) % 10;\n    int donvi = n % 10;\n    cout << tram << \" \" << chuc << \" \" << donvi << \"\\n\";\n    cout << tram + chuc + donvi << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Dùng chia nguyên và chia lấy dư cho 10 để tách chữ số: n / 100 là hàng trăm, (n / 10) % 10 là hàng chục, n % 10 là hàng đơn vị. Cộng ba chữ số để được tổng và in trên hai dòng. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt05",
    "code": "CPP-05",
    "title": "Thương và số dư của phép chia",
    "difficulty": "Dễ",
    "topic": "Nhập xuất & Toán tử",
    "points": 100,
    "xp": 20,
    "summary": "Tính thương nguyên và số dư khi chia a cho b.",
    "description": "Nhập vào hai số nguyên không âm a và số nguyên dương b. Hãy tính thương nguyên q = a / b và số dư r = a % b của phép chia a cho b. In q và r trên cùng một dòng, cách nhau bởi dấu cách.",
    "input": "Một dòng gồm hai số nguyên a và b cách nhau bởi dấu cách, với b > 0.",
    "output": "In ra một dòng gồm hai số nguyên q và r cách nhau bởi dấu cách.",
    "constraints": [
      "0 <= a <= 10^9",
      "1 <= b <= 10^9"
    ],
    "tests": [
      {
        "input": "17 5\n",
        "output": "3 2\n",
        "sample": true
      },
      {
        "input": "20 4\n",
        "output": "5 0\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc hai số a, b bằng cin.",
      "Với hai số nguyên, a / b cho thương nguyên (bỏ phần thập phân).",
      "Phần dư là a % b; in cả hai giá trị cách nhau bởi dấu cách."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b và in thương a / b cùng số dư a % b\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << a / b << \" \" << a % b << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Với hai số nguyên, toán tử / cho thương nguyên còn % cho số dư. Khi a nhỏ hơn b thì thương bằng 0 và số dư bằng a. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt06",
    "code": "CPP-06",
    "title": "Đổi nhiệt độ Celsius sang Fahrenheit",
    "difficulty": "Trung bình",
    "topic": "Nhập xuất & Toán tử",
    "points": 150,
    "xp": 35,
    "summary": "Đổi nhiệt độ từ độ C sang độ F và in kết quả với 2 chữ số thập phân.",
    "description": "Nhập vào nhiệt độ C (độ Celsius) là một số nguyên. Hãy tính nhiệt độ tương ứng theo thang Fahrenheit bằng công thức F = C * 9 / 5 + 32. In ra giá trị F với đúng 2 chữ số sau dấu chấm (ví dụ: 32.00).",
    "input": "Một số nguyên C là nhiệt độ theo độ Celsius.",
    "output": "In ra nhiệt độ Fahrenheit tương ứng với đúng 2 chữ số sau dấu chấm.",
    "constraints": [
      "-100 <= C <= 100",
      "Kết quả là số thực, in cố định 2 chữ số sau dấu chấm bằng fixed và setprecision(2)."
    ],
    "tests": [
      {
        "input": "0\n",
        "output": "32.00\n",
        "sample": true
      },
      {
        "input": "37\n",
        "output": "98.60\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc C kiểu int hoặc double.",
      "Tính F = C * 9.0 / 5 + 32; dùng 9.0 để phép chia là chia thực, không bị chia nguyên.",
      "Thêm thư viện <iomanip> và in bằng cout << fixed << setprecision(2) << F."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập C, tính F = C * 9 / 5 + 32 và in với 2 chữ số sau dấu chấm\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int c;\n    cin >> c;\n    double f = c * 9.0 / 5 + 32;\n    cout << fixed << setprecision(2) << f << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Đọc C, tính F = C * 9.0 / 5 + 32 (dùng 9.0 để có phép chia thực), rồi in với fixed và setprecision(2). Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt07",
    "code": "CPP-07",
    "title": "Trung bình cộng của ba số nguyên",
    "difficulty": "Trung bình",
    "topic": "Nhập xuất & Toán tử",
    "points": 150,
    "xp": 35,
    "summary": "Tính trung bình cộng của ba số nguyên và in với 2 chữ số thập phân.",
    "description": "Nhập vào ba số nguyên a, b, c. Hãy tính trung bình cộng (a + b + c) / 3 và in kết quả ra màn hình với đúng 2 chữ số sau dấu chấm (ví dụ: 2.33).",
    "input": "Một dòng gồm ba số nguyên a, b, c cách nhau bởi dấu cách.",
    "output": "In ra giá trị trung bình cộng với đúng 2 chữ số sau dấu chấm.",
    "constraints": [
      "-10^6 <= a, b, c <= 10^6",
      "Không in thêm chữ hay ký hiệu nào khác ngoài kết quả."
    ],
    "tests": [
      {
        "input": "1 2 4\n",
        "output": "2.33\n",
        "sample": true
      },
      {
        "input": "10 20 31\n",
        "output": "20.33\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc ba số a, b, c.",
      "Tính tổng trước; chú ý chia cho 3.0 để có kết quả số thực thay vì chia nguyên.",
      "Dùng <iomanip> với fixed và setprecision(2) khi in."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b, c và in trung bình cộng với 2 chữ số sau dấu chấm\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    long long a, b, c;\n    cin >> a >> b >> c;\n    double avg = (a + b + c) / 3.0;\n    cout << fixed << setprecision(2) << avg << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Tính tổng ba số kiểu long long rồi chia cho 3.0 để được trung bình kiểu double; in với fixed và setprecision(2). Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt08",
    "code": "CPP-08",
    "title": "Đổi tiền thành các tờ mệnh giá",
    "difficulty": "Trung bình",
    "topic": "Nhập xuất & Toán tử",
    "points": 150,
    "xp": 35,
    "summary": "Phân rã số tiền n (nghìn đồng) thành ít tờ nhất với các mệnh giá 100, 50, 20, 10, 5, 2, 1.",
    "description": "Nhập vào số tiền n (đơn vị nghìn đồng). Hãy đổi n thành các tờ tiền mệnh giá 100, 50, 20, 10, 5, 2 và 1 (nghìn đồng) sao cho dùng ít tờ nhất, tức là ưu tiên mệnh giá lớn trước. In ra trên một dòng bảy số nguyên là số tờ của từng mệnh giá theo đúng thứ tự 100, 50, 20, 10, 5, 2, 1, cách nhau bởi dấu cách.",
    "input": "Một số nguyên dương n (đơn vị nghìn đồng).",
    "output": "Một dòng gồm bảy số nguyên là số tờ của các mệnh giá 100, 50, 20, 10, 5, 2, 1 theo thứ tự đó, cách nhau bởi dấu cách.",
    "constraints": [
      "1 <= n <= 10^9",
      "Nên dùng long long vì n có thể lên tới 10^9."
    ],
    "tests": [
      {
        "input": "387\n",
        "output": "3 1 1 1 1 1 0\n",
        "sample": true
      },
      {
        "input": "150\n",
        "output": "1 1 0 0 0 0 0\n",
        "sample": true
      }
    ],
    "hints": [
      "Với mỗi mệnh giá từ lớn đến nhỏ, số tờ bằng phần nguyên của số tiền còn lại chia cho mệnh giá đó.",
      "Sau khi lấy số tờ của mệnh giá d, cập nhật số tiền còn lại bằng n % d.",
      "Lặp lại lần lượt với d = 100, 50, 20, 10, 5, 2, 1 và in các số tờ cách nhau bởi dấu cách."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và in số tờ của 7 mệnh giá 100, 50, 20, 10, 5, 2, 1\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    cout << n / 100 << \" \"; n %= 100;\n    cout << n / 50 << \" \";  n %= 50;\n    cout << n / 20 << \" \";  n %= 20;\n    cout << n / 10 << \" \";  n %= 10;\n    cout << n / 5 << \" \";   n %= 5;\n    cout << n / 2 << \" \";   n %= 2;\n    cout << n << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Với mỗi mệnh giá theo thứ tự giảm dần, số tờ là n / d và số tiền còn lại là n % d; cách lấy mệnh giá lớn trước luôn cho tổng số tờ ít nhất. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt09",
    "code": "CPP-09",
    "title": "Cấp số cộng: số hạng thứ n và tổng n số hạng đầu",
    "difficulty": "Khó",
    "topic": "Nhập xuất & Toán tử",
    "points": 200,
    "xp": 50,
    "summary": "Tính số hạng thứ n và tổng n số hạng đầu của cấp số cộng có số hạng đầu a, công sai d.",
    "description": "Một cấp số cộng có số hạng đầu là a và công sai là d: u1 = a, u2 = a + d, u3 = a + 2d, ... Hãy nhập a, d và n (n >= 1), sau đó tính số hạng thứ n là u_n = a + (n - 1) * d và tổng của n số hạng đầu tiên S = n * (2a + (n - 1) * d) / 2. In ra u_n và S trên cùng một dòng, cách nhau bởi dấu cách.",
    "input": "Một dòng gồm ba số nguyên a, d, n cách nhau bởi dấu cách, trong đó n >= 1.",
    "output": "In ra một dòng gồm hai số nguyên u_n và S cách nhau bởi dấu cách.",
    "constraints": [
      "-10^6 <= a, d <= 10^6",
      "1 <= n <= 10^6",
      "Kết quả có thể rất lớn, phải dùng long long và tránh nhân tràn số giữa chừng."
    ],
    "tests": [
      {
        "input": "1 2 5\n",
        "output": "9 25\n",
        "sample": true
      },
      {
        "input": "10 -3 4\n",
        "output": "1 22\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc a, d, n kiểu long long.",
      "Số hạng thứ n là u_n = a + (n - 1) * d; tổng n số hạng đầu là S = n * (a + u_n) / 2.",
      "Để tránh tràn số: nếu n chẵn tính (n / 2) * (a + u_n), nếu n lẻ tính n * ((a + u_n) / 2) (khi n lẻ thì a + u_n luôn chẵn)."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, d, n rồi tính và in u_n và S\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, d, n;\n    cin >> a >> d >> n;\n    long long un = a + (n - 1) * d;\n    long long sum;\n    if (n % 2 == 0) {\n        sum = (n / 2) * (a + un);\n    } else {\n        sum = n * ((a + un) / 2);\n    }\n    cout << un << \" \" << sum << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Số hạng thứ n suy ra trực tiếp từ định nghĩa cấp số cộng. Tổng n số hạng đầu bằng n lần trung bình cộng của số hạng đầu và số hạng cuối: S = n * (a + u_n) / 2. Chia trước khi nhân (dựa vào tính chẵn lẻ) để tránh tràn long long. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt10",
    "code": "CPP-10",
    "title": "Kiểm tra số chẵn hay lẻ",
    "difficulty": "Dễ",
    "topic": "Rẽ nhánh",
    "points": 100,
    "xp": 20,
    "summary": "Nhập số nguyên n và kiểm tra n là số chẵn hay số lẻ.",
    "description": "Nhập vào một số nguyên n. Hãy kiểm tra n là số chẵn hay số lẻ, biết rằng n là số chẵn nếu n chia hết cho 2. In ra \"Chan\" nếu n là số chẵn, ngược lại in ra \"Le\".",
    "input": "Một số nguyên n.",
    "output": "In ra \"Chan\" nếu n chẵn, \"Le\" nếu n lẻ.",
    "constraints": [
      "-10^9 <= n <= 10^9",
      "Số 0 được coi là số chẵn."
    ],
    "tests": [
      {
        "input": "4\n",
        "output": "Chan\n",
        "sample": true
      },
      {
        "input": "7\n",
        "output": "Le\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc n kiểu long long hoặc int.",
      "Dùng phép chia lấy dư: n % 2 == 0 nghĩa là n chẵn.",
      "Dùng if...else để in \"Chan\" hoặc \"Le\" đúng chính tả, đúng chữ hoa/thường."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và in \"Chan\" nếu chẵn, \"Le\" nếu lẻ\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    if (n % 2 == 0)\n        cout << \"Chan\\n\";\n    else\n        cout << \"Le\\n\";\n    return 0;\n}\n",
    "explanation": "Số nguyên n chia hết cho 2 khi n % 2 == 0 (đúng cả với số âm vì chỉ so sánh bằng 0). Dùng if...else để chọn thông báo cần in. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt11",
    "code": "CPP-11",
    "title": "Tìm số lớn nhất trong ba số nguyên",
    "difficulty": "Dễ",
    "topic": "Rẽ nhánh",
    "points": 100,
    "xp": 20,
    "summary": "Nhập ba số nguyên a, b, c và in ra giá trị lớn nhất.",
    "description": "Nhập vào ba số nguyên a, b, c. Hãy tìm và in ra giá trị lớn nhất trong ba số đó.",
    "input": "Một dòng gồm ba số nguyên a, b, c cách nhau bởi dấu cách.",
    "output": "In ra giá trị lớn nhất trong ba số.",
    "constraints": [
      "-10^9 <= a, b, c <= 10^9",
      "Các số có thể bằng nhau."
    ],
    "tests": [
      {
        "input": "3 7 5\n",
        "output": "7\n",
        "sample": true
      },
      {
        "input": "-1 -5 -2\n",
        "output": "-1\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc ba số a, b, c.",
      "Gán giá trị lớn nhất ban đầu bằng a, sau đó so sánh với b rồi với c.",
      "Mỗi lần gặp số lớn hơn giá trị đang lưu thì cập nhật lại; chỉ cần hai phép so sánh."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b, c và in ra số lớn nhất\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b, c;\n    cin >> a >> b >> c;\n    long long mx = a;\n    if (b > mx) mx = b;\n    if (c > mx) mx = c;\n    cout << mx << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Khởi tạo giá trị lớn nhất bằng a, lần lượt so sánh với b và c, nếu lớn hơn thì cập nhật. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt12",
    "code": "CPP-12",
    "title": "Kiểm tra năm nhuận",
    "difficulty": "Dễ",
    "topic": "Rẽ nhánh",
    "points": 100,
    "xp": 20,
    "summary": "Nhập năm dương lịch y và kiểm tra y có phải năm nhuận hay không.",
    "description": "Nhập vào một năm dương lịch y. Năm y là năm nhuận nếu y chia hết cho 400, hoặc y chia hết cho 4 nhưng không chia hết cho 100. In ra \"Nhuan\" nếu y là năm nhuận, ngược lại in ra \"Khong nhuan\".",
    "input": "Một số nguyên dương y là năm dương lịch.",
    "output": "In ra \"Nhuan\" nếu là năm nhuận, \"Khong nhuan\" nếu không phải.",
    "constraints": [
      "1 <= y <= 10^9",
      "Ví dụ: 2024 là năm nhuận, 1900 không phải năm nhuận, 2000 là năm nhuận."
    ],
    "tests": [
      {
        "input": "2024\n",
        "output": "Nhuan\n",
        "sample": true
      },
      {
        "input": "2023\n",
        "output": "Khong nhuan\n",
        "sample": true
      }
    ],
    "hints": [
      "Dùng các phép % để kiểm tra chia hết.",
      "Điều kiện năm nhuận: (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0).",
      "Chú ý ưu tiên toán tử logic: dùng ngoặc cho rõ ràng và in đúng chuỗi \"Nhuan\" hoặc \"Khong nhuan\"."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập y và in \"Nhuan\" hoặc \"Khong nhuan\"\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long y;\n    cin >> y;\n    if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0))\n        cout << \"Nhuan\\n\";\n    else\n        cout << \"Khong nhuan\\n\";\n    return 0;\n}\n",
    "explanation": "Kết hợp điều kiện chia hết cho 400 hoặc (chia hết cho 4 và không chia hết cho 100) bằng toán tử logic &&, ||. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt13",
    "code": "CPP-13",
    "title": "Phân loại số nguyên âm, dương hay bằng 0",
    "difficulty": "Dễ",
    "topic": "Rẽ nhánh",
    "points": 100,
    "xp": 20,
    "summary": "Nhập số nguyên n và cho biết n là số dương, số âm hay bằng 0.",
    "description": "Nhập vào một số nguyên n. Hãy xác định n là số dương (n > 0), số âm (n < 0) hay bằng 0. In ra \"Duong\" nếu n > 0, \"Am\" nếu n < 0 và \"Khong\" nếu n == 0.",
    "input": "Một số nguyên n.",
    "output": "In ra \"Duong\", \"Am\" hoặc \"Khong\" tùy theo giá trị của n.",
    "constraints": [
      "-10^9 <= n <= 10^9",
      "Mỗi trường hợp chỉ in đúng một từ khóa."
    ],
    "tests": [
      {
        "input": "5\n",
        "output": "Duong\n",
        "sample": true
      },
      {
        "input": "-7\n",
        "output": "Am\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc n bằng cin.",
      "Kiểm tra lần lượt n > 0, n < 0; nếu không thỏa cả hai thì n == 0.",
      "Dùng if...else if...else để in đúng chuỗi tương ứng với từng trường hợp."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và in \"Duong\", \"Am\" hoặc \"Khong\"\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    if (n > 0)\n        cout << \"Duong\\n\";\n    else if (n < 0)\n        cout << \"Am\\n\";\n    else\n        cout << \"Khong\\n\";\n    return 0;\n}\n",
    "explanation": "So sánh n với 0 theo ba nhánh if...else if...else; nhánh cuối cùng ứng với n == 0. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt14",
    "code": "CPP-14",
    "title": "Giải phương trình bậc nhất ax + b = 0",
    "difficulty": "Trung bình",
    "topic": "Rẽ nhánh",
    "points": 150,
    "xp": 35,
    "summary": "Giải và biện luận phương trình bậc nhất ax + b = 0 với hệ số nguyên.",
    "description": "Nhập vào hai số nguyên a và b là hệ số của phương trình ax + b = 0. Hãy biện luận phương trình: nếu a = 0 và b = 0 thì in ra \"Vo so nghiem\"; nếu a = 0 và b khác 0 thì in ra \"Vo nghiem\"; nếu a khác 0 thì phương trình có nghiệm duy nhất x = -b / a, in ra nghiệm với đúng 2 chữ số sau dấu chấm (ví dụ: -2.00).",
    "input": "Một dòng gồm hai số nguyên a, b cách nhau bởi dấu cách.",
    "output": "In ra \"Vo so nghiem\", \"Vo nghiem\" hoặc nghiệm duy nhất với đúng 2 chữ số sau dấu chấm.",
    "constraints": [
      "-10^6 <= a, b <= 10^6",
      "Phép chia tính theo số thực, dùng fixed và setprecision(2) khi in nghiệm."
    ],
    "tests": [
      {
        "input": "2 4\n",
        "output": "-2.00\n",
        "sample": true
      },
      {
        "input": "0 5\n",
        "output": "Vo nghiem\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc a, b. Xét riêng trường hợp a == 0 trước.",
      "Nếu a == 0 thì kết quả phụ thuộc b: b == 0 vô số nghiệm, b != 0 vô nghiệm.",
      "Nếu a != 0, nghiệm x = -b / (double)a; in bằng fixed và setprecision(2)."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b và biện luận phương trình ax + b = 0\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    if (a == 0) {\n        if (b == 0)\n            cout << \"Vo so nghiem\\n\";\n        else\n            cout << \"Vo nghiem\\n\";\n    } else {\n        double x = -(double)b / a;\n        cout << fixed << setprecision(2) << x << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Biện luận theo a: nếu a = 0 thì kết luận phụ thuộc b; nếu a khác 0 thì có nghiệm duy nhất x = -b / a, ép kiểu sang double để chia thực và in với 2 chữ số thập phân. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt15",
    "code": "CPP-15",
    "title": "Xếp loại học lực theo điểm trung bình",
    "difficulty": "Trung bình",
    "topic": "Rẽ nhánh",
    "points": 150,
    "xp": 35,
    "summary": "Nhập điểm trung bình và xếp loại Gioi, Kha, Trung binh hoặc Yeu.",
    "description": "Nhập vào điểm trung bình d (số thực từ 0 đến 10). Hãy xếp loại theo quy tắc: nếu d >= 8.0 thì in \"Gioi\"; nếu 6.5 <= d < 8.0 thì in \"Kha\"; nếu 5.0 <= d < 6.5 thì in \"Trung binh\"; nếu d < 5.0 thì in \"Yeu\".",
    "input": "Một số thực d (0 <= d <= 10).",
    "output": "In ra \"Gioi\", \"Kha\", \"Trung binh\" hoặc \"Yeu\".",
    "constraints": [
      "0 <= d <= 10",
      "d được nhập dạng số thực, ví dụ 8.5 hoặc 6.5."
    ],
    "tests": [
      {
        "input": "8.5\n",
        "output": "Gioi\n",
        "sample": true
      },
      {
        "input": "5.5\n",
        "output": "Trung binh\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc d kiểu double.",
      "Kiểm tra từ ngưỡng cao xuống thấp bằng if...else if...else.",
      "Dùng >= cho đúng các mốc 8.0, 6.5, 5.0; nhánh else cuối cùng là Yeu."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập điểm d và in xếp loại học lực\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double d;\n    cin >> d;\n    if (d >= 8.0)\n        cout << \"Gioi\\n\";\n    else if (d >= 6.5)\n        cout << \"Kha\\n\";\n    else if (d >= 5.0)\n        cout << \"Trung binh\\n\";\n    else\n        cout << \"Yeu\\n\";\n    return 0;\n}\n",
    "explanation": "Vì các ngưỡng xếp theo thứ tự giảm dần, chỉ cần kiểm tra d >= 8.0, d >= 6.5 rồi d >= 5.0; nếu không thỏa nhánh nào thì d < 5.0. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt16",
    "code": "CPP-16",
    "title": "Kiểm tra và phân loại tam giác",
    "difficulty": "Trung bình",
    "topic": "Rẽ nhánh",
    "points": 150,
    "xp": 35,
    "summary": "Kiểm tra ba số a, b, c có phải ba cạnh tam giác và phân loại tam giác đó.",
    "description": "Nhập vào ba số nguyên a, b, c. Hãy kiểm tra xem ba số này có thể là độ dài ba cạnh của một tam giác hay không (mỗi cạnh dương và tổng hai cạnh bất kỳ lớn hơn cạnh còn lại). Nếu không phải tam giác, in ra \"Khong phai tam giac\". Nếu là tam giác, dòng thứ nhất in loại tam giác theo thứ tự ưu tiên: \"Tam giac deu\" (ba cạnh bằng nhau), \"Tam giac can\" (có đúng hai cạnh bằng nhau), \"Tam giac vuong\" (bình phương một cạnh bằng tổng bình phương hai cạnh còn lại), ngược lại \"Tam giac thuong\"; dòng thứ hai in chu vi a + b + c.",
    "input": "Một dòng gồm ba số nguyên a, b, c cách nhau bởi dấu cách.",
    "output": "In ra \"Khong phai tam giac\" nếu ba số không lập thành tam giác. Nếu không, in loại tam giác ở dòng 1 và chu vi ở dòng 2.",
    "constraints": [
      "1 <= a, b, c <= 10^9",
      "Tam giác vuông được xét theo định lý Pythagore: a^2 = b^2 + c^2 hoặc tương tự với b, c.",
      "Dùng long long khi bình phương cạnh để tránh tràn số."
    ],
    "tests": [
      {
        "input": "3 4 5\n",
        "output": "Tam giac vuong\n12\n",
        "sample": true
      },
      {
        "input": "2 2 2\n",
        "output": "Tam giac deu\n6\n",
        "sample": true
      }
    ],
    "hints": [
      "Trước hết kiểm tra điều kiện tam giác: các cạnh dương và a + b > c, a + c > b, b + c > a.",
      "Nếu là tam giác, kiểm tra lần lượt: ba cạnh bằng nhau (đều), có đúng hai cạnh bằng nhau (cân), rồi kiểm tra Pythagore (vuông).",
      "Dùng long long khi bình phương cạnh và in chu vi a + b + c ở dòng thứ hai."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b, c, kiểm tra tam giác và phân loại kèm chu vi\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b, c;\n    cin >> a >> b >> c;\n    if (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a) {\n        cout << \"Khong phai tam giac\\n\";\n    } else {\n        if (a == b && b == c)\n            cout << \"Tam giac deu\\n\";\n        else if (a == b || b == c || a == c)\n            cout << \"Tam giac can\\n\";\n        else if (a * a + b * b == c * c || a * a + c * c == b * b || b * b + c * c == a * a)\n            cout << \"Tam giac vuong\\n\";\n        else\n            cout << \"Tam giac thuong\\n\";\n        cout << a + b + c << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Kiểm tra điều kiện tam giác bằng các bất đẳng thức; nếu thỏa, phân loại theo thứ tự ưu tiên đều, cân, vuông (định lý Pythagore tính bằng long long), thường; sau đó in chu vi. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt17",
    "code": "CPP-17",
    "title": "Tính tiền hàng sau giảm giá",
    "difficulty": "Trung bình",
    "topic": "Rẽ nhánh",
    "points": 150,
    "xp": 35,
    "summary": "Tính tổng tiền khách phải trả với mức giảm giá theo số lượng mua.",
    "description": "Một cửa hàng có chính sách giảm giá theo số lượng n mua được: nếu n >= 10 thì giảm 30% tổng tiền; nếu 5 <= n <= 9 thì giảm 15% tổng tiền; nếu n <= 4 thì không giảm giá. Biết đơn giá là p (đồng), hãy tính và in ra số tiền khách phải trả (tổng tiền sau giảm) với đúng 2 chữ số sau dấu chấm.",
    "input": "Một dòng gồm hai số nguyên dương n (số lượng) và p (đơn giá) cách nhau bởi dấu cách.",
    "output": "In ra số tiền phải trả với đúng 2 chữ số sau dấu chấm.",
    "constraints": [
      "1 <= n <= 10^6, 1 <= p <= 10^6",
      "Tổng tiền n * p nằm trong long long.",
      "Ví dụ: n = 5, p = 20000 thì tổng ban đầu là 100000, giảm 15% còn 85000.00."
    ],
    "tests": [
      {
        "input": "5 20000\n",
        "output": "85000.00\n",
        "sample": true
      },
      {
        "input": "2 15000\n",
        "output": "30000.00\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc n, p kiểu long long và tính tổng tiền ban đầu total = n * p.",
      "Xét n để chọn tỉ lệ thanh toán: n >= 10 trả 70%, 5 <= n <= 9 trả 85%, còn lại trả 100%.",
      "Dùng double cho số tiền, in bằng fixed và setprecision(2)."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n, p và in số tiền phải trả sau giảm giá\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    long long n, p;\n    cin >> n >> p;\n    double total = (double)n * p;\n    double pay;\n    if (n >= 10)\n        pay = total * 0.70;\n    else if (n >= 5)\n        pay = total * 0.85;\n    else\n        pay = total;\n    cout << fixed << setprecision(2) << pay << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Tính tổng tiền ban đầu rồi dùng if...else if...else chọn mức giảm theo số lượng: 30%, 15% hoặc 0%. In số tiền kiểu double với 2 chữ số sau dấu chấm. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt18",
    "code": "CPP-18",
    "title": "Giải phương trình bậc hai ax² + bx + c = 0",
    "difficulty": "Khó",
    "topic": "Rẽ nhánh",
    "points": 200,
    "xp": 50,
    "summary": "Giải phương trình bậc hai với hệ số nguyên a khác 0, in nghiệm với 2 chữ số thập phân.",
    "description": "Nhập vào ba số nguyên a, b, c (a khác 0) là hệ số của phương trình bậc hai ax² + bx + c = 0. Tính biệt thức delta = b² - 4ac và in kết quả: nếu delta < 0 thì in ra \"Vo nghiem\"; nếu delta = 0 thì in ra nghiệm kép x = -b / (2a); nếu delta > 0 thì in ra hai nghiệm phân biệt trên hai dòng, nghiệm nhỏ hơn ở dòng trên. Mọi nghiệm đều in với đúng 2 chữ số sau dấu chấm.",
    "input": "Một dòng gồm ba số nguyên a, b, c cách nhau bởi dấu cách, với a khác 0.",
    "output": "In ra \"Vo nghiem\", hoặc một nghiệm kép, hoặc hai nghiệm trên hai dòng (nghiệm nhỏ trước, lớn sau); mỗi nghiệm in với đúng 2 chữ số sau dấu chấm.",
    "constraints": [
      "a khác 0; -1000 <= a, b, c <= 1000",
      "Dùng double để tính nghiệm và fixed, setprecision(2) khi in."
    ],
    "tests": [
      {
        "input": "1 -3 2\n",
        "output": "1.00\n2.00\n",
        "sample": true
      },
      {
        "input": "1 2 5\n",
        "output": "Vo nghiem\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc a, b, c kiểu long long và tính delta = b*b - 4*a*c.",
      "Tách ba trường hợp delta < 0, delta == 0 và delta > 0.",
      "Khi delta > 0, tính hai nghiệm (-b ± sqrt(delta)) / (2a); nếu a âm thì đổi chỗ để nghiệm nhỏ được in trước."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b, c và giải phương trình bậc hai\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <cmath>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    long long a, b, c;\n    cin >> a >> b >> c;\n    long long delta = b * b - 4 * a * c;\n    if (delta < 0) {\n        cout << \"Vo nghiem\\n\";\n    } else if (delta == 0) {\n        double x = -(double)b / (2.0 * a);\n        cout << fixed << setprecision(2) << x << \"\\n\";\n    } else {\n        double sd = sqrt((double)delta);\n        double x1 = (-(double)b - sd) / (2.0 * a);\n        double x2 = (-(double)b + sd) / (2.0 * a);\n        if (x1 > x2) {\n            double tmp = x1;\n            x1 = x2;\n            x2 = tmp;\n        }\n        cout << fixed << setprecision(2);\n        cout << x1 << \"\\n\" << x2 << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Tính delta bằng long long (tránh tràn khi bình phương hệ số) rồi rẽ ba nhánh: delta âm vô nghiệm; delta bằng 0 có nghiệm kép -b/(2a); delta dương có hai nghiệm (-b ± sqrt(delta))/(2a), đổi chỗ nếu cần để in nghiệm nhỏ trước. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt19",
    "code": "CPP-19",
    "title": "Tính tiền điện theo bậc thang",
    "difficulty": "Khó",
    "topic": "Rẽ nhánh",
    "points": 200,
    "xp": 50,
    "summary": "Tính tiền điện theo biểu giá lũy tiến 6 bậc từ số kWh tiêu thụ.",
    "description": "Hãy tính tiền điện của một hộ gia đình tiêu thụ n kWh theo biểu giá bậc thang: 50 kWh đầu tiên giá 1 678 đồng/kWh; từ kWh thứ 51 đến 100 giá 1 734 đồng/kWh; từ kWh thứ 101 đến 200 giá 2 014 đồng/kWh; từ kWh thứ 201 đến 300 giá 2 536 đồng/kWh; từ kWh thứ 301 đến 400 giá 2 834 đồng/kWh; từ kWh thứ 401 trở đi giá 2 927 đồng/kWh. Mỗi bậc chỉ tính cho phần điện nằm trong bậc đó. In ra tổng số tiền điện (đồng, số nguyên) phải trả.",
    "input": "Một số nguyên không âm n là số kWh điện tiêu thụ.",
    "output": "In ra tổng số tiền điện (đồng) là một số nguyên.",
    "constraints": [
      "0 <= n <= 10^5",
      "n = 0 thì tiền điện bằng 0.",
      "Cần dùng long long vì tổng tiền có thể lên tới hàng trăm triệu đồng."
    ],
    "tests": [
      {
        "input": "100\n",
        "output": "170600\n",
        "sample": true
      },
      {
        "input": "350\n",
        "output": "767300\n",
        "sample": true
      }
    ],
    "hints": [
      "Chia n thành các phần theo từng bậc: 50 kWh đầu, 50 kWh tiếp theo, 100 kWh tiếp theo, ...",
      "Với mỗi bậc, số kWh được tính là phần nhỏ hơn giữa phần còn lại và hạn mức của bậc, nhân với đơn giá tương ứng.",
      "Cộng dồn tiền của từng bậc vào một biến long long và trừ dần số kWh đã tính khỏi n cho đến khi hết."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n kWh và in tổng tiền điện theo 6 bậc thang\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long cost = 0;\n    long long d;\n    d = (n < 50) ? n : 50;   cost += d * 1678; n -= d;\n    d = (n < 50) ? n : 50;   cost += d * 1734; n -= d;\n    d = (n < 100) ? n : 100; cost += d * 2014; n -= d;\n    d = (n < 100) ? n : 100; cost += d * 2536; n -= d;\n    d = (n < 100) ? n : 100; cost += d * 2834; n -= d;\n    cost += n * 2927;\n    cout << cost << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Lần lượt lấy phần kWh nằm trong từng bậc (tối đa 50, 50, 100, 100, 100 kWh rồi phần còn lại), nhân với đơn giá của bậc đó và cộng dồn; sau mỗi bậc trừ n đi phần đã tính. Dùng long long cho tổng tiền. Độ phức tạp O(1).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt20",
    "code": "CPP-20",
    "title": "Tính tổng từ 1 đến n",
    "difficulty": "Dễ",
    "topic": "Vòng lặp",
    "points": 100,
    "xp": 20,
    "summary": "Dùng vòng lặp tính tổng 1 + 2 + ... + n.",
    "description": "Nhập vào số nguyên dương n. Hãy tính và in ra tổng S = 1 + 2 + 3 + ... + n.",
    "input": "Một số nguyên dương n.",
    "output": "In ra giá trị tổng S.",
    "constraints": [
      "1 <= n <= 10^6",
      "Tổng có thể vượt quá phạm vi int nên dùng long long."
    ],
    "tests": [
      {
        "input": "10\n",
        "output": "55\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "1\n",
        "sample": true
      }
    ],
    "hints": [
      "Khởi tạo biến tổng sum = 0 kiểu long long.",
      "Dùng vòng lặp for cho i chạy từ 1 đến n, mỗi lần cộng i vào sum.",
      "Sau khi vòng lặp kết thúc, in sum ra màn hình."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và tính tổng 1 + 2 + ... + n bằng vòng lặp\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long sum = 0;\n    for (long long i = 1; i <= n; i++) {\n        sum += i;\n    }\n    cout << sum << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Vòng lặp for duyệt i từ 1 đến n và cộng dồn vào biến sum kiểu long long. Vòng lặp chạy n lần nên độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt21",
    "code": "CPP-21",
    "title": "Tính giai thừa n!",
    "difficulty": "Dễ",
    "topic": "Vòng lặp",
    "points": 100,
    "xp": 20,
    "summary": "Tính n! bằng vòng lặp với n từ 0 đến 20.",
    "description": "Nhập vào số nguyên không âm n. Hãy tính n! = 1 * 2 * ... * n (quy ước 0! = 1) và in ra kết quả.",
    "input": "Một số nguyên không âm n.",
    "output": "In ra giá trị n! (số nguyên).",
    "constraints": [
      "0 <= n <= 20",
      "20! = 2432902008176640000 nằm trong long long nhưng vượt quá int nên phải dùng long long."
    ],
    "tests": [
      {
        "input": "5\n",
        "output": "120\n",
        "sample": true
      },
      {
        "input": "0\n",
        "output": "1\n",
        "sample": true
      }
    ],
    "hints": [
      "Khởi tạo kết quả res = 1 kiểu long long; với n = 0 thì kết quả đúng là 1.",
      "Cho i chạy từ 2 đến n, mỗi lần nhân res với i.",
      "Dùng long long để không bị tràn số với n = 20."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và tính n! bằng vòng lặp\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    long long res = 1;\n    for (int i = 2; i <= n; i++) {\n        res *= i;\n    }\n    cout << res << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Nhân dồn các số từ 2 đến n vào biến long long res khởi tạo bằng 1; khi n = 0 hoặc n = 1 vòng lặp không chạy và kết quả là 1, đúng với quy ước 0! = 1. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt22",
    "code": "CPP-22",
    "title": "Tính tổng các số chẵn từ 1 đến n",
    "difficulty": "Dễ",
    "topic": "Vòng lặp",
    "points": 100,
    "xp": 20,
    "summary": "Tính tổng các số chẵn trong đoạn từ 1 đến n.",
    "description": "Nhập vào số nguyên dương n. Hãy tính tổng tất cả các số chẵn trong khoảng từ 1 đến n (bao gồm cả n nếu n là số chẵn).",
    "input": "Một số nguyên dương n.",
    "output": "In ra tổng các số chẵn từ 1 đến n.",
    "constraints": [
      "1 <= n <= 10^6",
      "Nếu không có số chẵn nào (n = 1) thì tổng bằng 0."
    ],
    "tests": [
      {
        "input": "10\n",
        "output": "30\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "0\n",
        "sample": true
      }
    ],
    "hints": [
      "Khởi tạo tổng sum = 0 kiểu long long.",
      "Cho i chạy từ 2 đến n với bước nhảy 2 (i += 2), mỗi lần cộng i vào sum.",
      "Có thể kiểm tra i % 2 == 0 trong vòng lặp thường, nhưng bước nhảy 2 ngắn gọn và nhanh hơn."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và tính tổng các số chẵn từ 1 đến n\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long sum = 0;\n    for (long long i = 2; i <= n; i += 2) {\n        sum += i;\n    }\n    cout << sum << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Vòng lặp for bắt đầu từ 2 và tăng 2 mỗi bước nên chỉ duyệt các số chẵn không vượt quá n, cộng dồn vào sum. Số lần lặp khoảng n/2, độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt23",
    "code": "CPP-23",
    "title": "Đảo ngược các chữ số của số nguyên dương",
    "difficulty": "Trung bình",
    "topic": "Vòng lặp",
    "points": 150,
    "xp": 35,
    "summary": "Đảo ngược thứ tự các chữ số của số nguyên dương n.",
    "description": "Nhập vào số nguyên dương n. Hãy đảo ngược thứ tự các chữ số của n để được một số mới và in ra số đó dưới dạng số nguyên (không in các chữ số 0 vô nghĩa ở đầu; ví dụ 1200 đảo ngược thành 21).",
    "input": "Một số nguyên dương n.",
    "output": "In ra số nguyên thu được sau khi đảo ngược các chữ số của n.",
    "constraints": [
      "1 <= n <= 10^12",
      "Dùng long long vì n có thể tới 10^12."
    ],
    "tests": [
      {
        "input": "12345\n",
        "output": "54321\n",
        "sample": true
      },
      {
        "input": "1200\n",
        "output": "21\n",
        "sample": true
      }
    ],
    "hints": [
      "Khởi tạo biến đảo rev = 0.",
      "Lặp trong khi n > 0: lấy chữ số cuối n % 10, ghép vào rev bằng rev = rev * 10 + n % 10, rồi bỏ chữ số cuối bằng n /= 10.",
      "Các số 0 ở cuối số ban đầu sẽ thành số 0 ở đầu kết quả và không hiển thị khi in số nguyên."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và in ra số đảo ngược các chữ số của n\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long rev = 0;\n    while (n > 0) {\n        rev = rev * 10 + n % 10;\n        n /= 10;\n    }\n    cout << rev << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Mỗi vòng lặp lấy chữ số cuối của n (n % 10) và đẩy vào bên phải rev, đồng thời cắt chữ số cuối của n (n /= 10); vòng lặp dừng khi n = 0. Các số 0 ở cuối số ban đầu trở thành số 0 ở đầu nên không hiển thị khi in số nguyên. Số lần lặp bằng số chữ số, độ phức tạp O(log n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt24",
    "code": "CPP-24",
    "title": "Tính tổng các chữ số của số nguyên",
    "difficulty": "Trung bình",
    "topic": "Vòng lặp",
    "points": 150,
    "xp": 35,
    "summary": "Tính tổng các chữ số của số nguyên không âm n.",
    "description": "Nhập vào số nguyên không âm n. Hãy tính tổng tất cả các chữ số của n trong hệ thập phân và in ra kết quả. Với n = 0, tổng bằng 0.",
    "input": "Một số nguyên không âm n.",
    "output": "In ra tổng các chữ số của n.",
    "constraints": [
      "0 <= n <= 10^12",
      "Dùng long long vì n có thể tới 10^12."
    ],
    "tests": [
      {
        "input": "12345\n",
        "output": "15\n",
        "sample": true
      },
      {
        "input": "999999999999\n",
        "output": "108\n",
        "sample": true
      }
    ],
    "hints": [
      "Khởi tạo tổng sum = 0.",
      "Lặp trong khi n > 0: cộng n % 10 vào sum rồi cắt chữ số cuối bằng n /= 10.",
      "Nếu n = 0 ban đầu thì vòng lặp không chạy và sum = 0, đúng với yêu cầu."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và in ra tổng các chữ số của n\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    long long sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    cout << sum << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Mỗi vòng lặp lấy chữ số cuối bằng n % 10 và cộng vào tổng, sau đó loại bỏ chữ số cuối bằng n /= 10. Số lần lặp bằng số chữ số của n, độ phức tạp O(log n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt25",
    "code": "CPP-25",
    "title": "Kiểm tra số nguyên tố",
    "difficulty": "Trung bình",
    "topic": "Vòng lặp",
    "points": 150,
    "xp": 35,
    "summary": "Kiểm tra số nguyên dương n có phải số nguyên tố hay không.",
    "description": "Nhập vào số nguyên dương n. Số nguyên tố là số lớn hơn 1 và chỉ có đúng hai ước là 1 và chính nó. Hãy kiểm tra n có phải số nguyên tố hay không: in ra \"YES\" nếu phải, ngược lại in ra \"NO\".",
    "input": "Một số nguyên dương n.",
    "output": "In ra \"YES\" nếu n là số nguyên tố, \"NO\" nếu không phải.",
    "constraints": [
      "1 <= n <= 10^9",
      "Số 1 không phải là số nguyên tố."
    ],
    "tests": [
      {
        "input": "29\n",
        "output": "YES\n",
        "sample": true
      },
      {
        "input": "15\n",
        "output": "NO\n",
        "sample": true
      }
    ],
    "hints": [
      "Nếu n < 2 thì chắc chắn không phải số nguyên tố.",
      "Chỉ cần thử các ước i từ 2 đến sqrt(n) (tương đương i * i <= n); nếu n chia hết cho i nào đó thì không phải nguyên tố.",
      "Nếu duyệt hết mà không tìm được ước nào thì n là số nguyên tố; dùng long long cho i * i để tránh tràn số."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và kiểm tra n có phải số nguyên tố\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    bool prime = (n >= 2);\n    for (long long i = 2; i * i <= n; i++) {\n        if (n % i == 0) {\n            prime = false;\n            break;\n        }\n    }\n    cout << (prime ? \"YES\" : \"NO\") << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Nếu n < 2 thì không phải nguyên tố. Ngược lại thử chia n cho mọi i từ 2 đến khi i * i > n; nếu có i chia hết thì n không nguyên tố. Chỉ cần kiểm tra tới căn bậc hai vì nếu n có ước lớn hơn sqrt(n) thì cũng có ước nhỏ hơn sqrt(n). Độ phức tạp O(sqrt(n)).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt26",
    "code": "CPP-26",
    "title": "Kiểm tra số chính phương",
    "difficulty": "Trung bình",
    "topic": "Vòng lặp",
    "points": 150,
    "xp": 35,
    "summary": "Kiểm tra số nguyên dương n có phải số chính phương hay không.",
    "description": "Nhập vào số nguyên dương n. Số chính phương là bình phương của một số nguyên (ví dụ 1, 4, 9, 16, 25, ...). Hãy kiểm tra n có phải số chính phương hay không: in ra \"YES\" nếu phải, ngược lại in ra \"NO\".",
    "input": "Một số nguyên dương n.",
    "output": "In ra \"YES\" nếu n là số chính phương, \"NO\" nếu không phải.",
    "constraints": [
      "1 <= n <= 10^12",
      "Dùng long long khi tính bình phương để tránh tràn số."
    ],
    "tests": [
      {
        "input": "25\n",
        "output": "YES\n",
        "sample": true
      },
      {
        "input": "26\n",
        "output": "NO\n",
        "sample": true
      }
    ],
    "hints": [
      "Có thể duyệt i từ 1 và tăng dần đến khi i * i >= n.",
      "Nếu tồn tại i mà i * i == n thì n là số chính phương.",
      "Dùng long long cho i và i * i; với n <= 10^12 chỉ cần duyệt tối đa 10^6 lần."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và kiểm tra n có phải số chính phương\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    bool chinhphuong = false;\n    for (long long i = 1; i * i <= n; i++) {\n        if (i * i == n) {\n            chinhphuong = true;\n            break;\n        }\n    }\n    cout << (chinhphuong ? \"YES\" : \"NO\") << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Duyệt i từ 1 đến khi i * i vượt quá n; nếu có i * i == n thì n là số chính phương. Với n <= 10^12 vòng lặp chạy tối đa 10^6 lần nên rất nhanh, độ phức tạp O(sqrt(n)).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt27",
    "code": "CPP-27",
    "title": "Ước số chung lớn nhất và bội số chung nhỏ nhất",
    "difficulty": "Trung bình",
    "topic": "Vòng lặp",
    "points": 150,
    "xp": 35,
    "summary": "Tính USCLN và BCNN của hai số nguyên dương a, b.",
    "description": "Nhập vào hai số nguyên dương a và b. Hãy tính ước số chung lớn nhất (USCLN) và bội số chung nhỏ nhất (BCNN) của a và b. In ra USCLN rồi đến BCNN trên cùng một dòng, cách nhau bởi dấu cách.",
    "input": "Một dòng gồm hai số nguyên dương a, b cách nhau bởi dấu cách.",
    "output": "In ra một dòng gồm hai số nguyên: USCLN(a, b) và BCNN(a, b) cách nhau bởi dấu cách.",
    "constraints": [
      "1 <= a, b <= 10^9",
      "Tính BCNN(a, b) = a / USCLN(a, b) * b theo đúng thứ tự này và dùng long long để tránh tràn số."
    ],
    "tests": [
      {
        "input": "12 18\n",
        "output": "6 36\n",
        "sample": true
      },
      {
        "input": "7 13\n",
        "output": "1 91\n",
        "sample": true
      }
    ],
    "hints": [
      "Dùng thuật toán Euclid tìm USCLN: lặp trong khi b != 0, thay (a, b) bằng (b, a % b); khi b = 0 thì a là USCLN.",
      "Sau khi có g = USCLN, tính BCNN = a / g * b (chia trước để tránh tràn số).",
      "Giữ lại giá trị ban đầu của a, b trước khi biến đổi trong vòng lặp để dùng tính BCNN."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập a, b và in USCLN, BCNN theo thuật toán Euclid\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    long long x = a, y = b;\n    while (y != 0) {\n        long long r = x % y;\n        x = y;\n        y = r;\n    }\n    long long g = x;\n    long long l = a / g * b;\n    cout << g << \" \" << l << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Thuật toán Euclid tìm USCLN bằng cách lặp thay (x, y) cho (y, x % y) đến khi y = 0; số vòng lặp rất nhỏ, độ phức tạp O(log(max(a, b))). BCNN được tính từ USCLN theo công thức a / g * b (chia trước khi nhân để tránh tràn số).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt28",
    "code": "CPP-28",
    "title": "Phân tích số nguyên ra thừa số nguyên tố",
    "difficulty": "Khó",
    "topic": "Vòng lặp",
    "points": 200,
    "xp": 50,
    "summary": "Phân tích n thành tích các thừa số nguyên tố dạng p^e.",
    "description": "Nhập vào số nguyên n (n >= 2). Hãy phân tích n thành tích các thừa số nguyên tố và in kết quả: mỗi thừa số nguyên tố một dòng, gồm số nguyên tố p và số mũ e cách nhau bởi dấu cách, theo thứ tự p tăng dần. Ví dụ với n = 360 = 2^3 * 3^2 * 5 thì in ra ba dòng: \"2 3\", \"3 2\", \"5 1\".",
    "input": "Một số nguyên n (n >= 2).",
    "output": "Mỗi dòng gồm hai số nguyên p và e cách nhau bởi dấu cách, trong đó p là thừa số nguyên tố, e là số mũ; các dòng theo thứ tự p tăng dần.",
    "constraints": [
      "2 <= n <= 10^9",
      "Không in dòng trống thừa; nếu sau khi chia còn thừa số lớn hơn 1 thì đó là một thừa số nguyên tố."
    ],
    "tests": [
      {
        "input": "360\n",
        "output": "2 3\n3 2\n5 1\n",
        "sample": true
      },
      {
        "input": "97\n",
        "output": "97 1\n",
        "sample": true
      }
    ],
    "hints": [
      "Thử chia n cho các số p từ 2 trở lên; nếu n chia hết cho p thì p là thừa số nguyên tố.",
      "Với mỗi p như vậy, đếm số lần chia được n cho p (chính là số mũ e) rồi in ra p và e.",
      "Chỉ cần thử p đến khi p * p > n; sau vòng lặp, nếu n còn lớn hơn 1 thì n chính là một thừa số nguyên tố với số mũ 1."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và in các thừa số nguyên tố kèm số mũ\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    for (long long p = 2; p * p <= n; p++) {\n        if (n % p == 0) {\n            int e = 0;\n            while (n % p == 0) {\n                n /= p;\n                e++;\n            }\n            cout << p << \" \" << e << \"\\n\";\n        }\n    }\n    if (n > 1) {\n        cout << n << \" 1\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Thử chia n cho các số p từ 2 trong khi p * p <= n; mỗi khi n chia hết cho p thì p là thừa số nguyên tố, đếm số mũ e bằng cách chia liên tiếp, in p và e rồi tiếp tục với n đã thu gọn. Khi vòng lặp kết thúc, nếu n > 1 thì phần còn lại là một thừa số nguyên tố với số mũ 1. Độ phức tạp O(sqrt(n)).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt29",
    "code": "CPP-29",
    "title": "Tìm số Fibonacci thứ n",
    "difficulty": "Khó",
    "topic": "Vòng lặp",
    "points": 200,
    "xp": 50,
    "summary": "Tính số Fibonacci thứ n với F(1) = F(2) = 1, n tới 90.",
    "description": "Dãy Fibonacci được định nghĩa: F(1) = 1, F(2) = 1 và với mọi n >= 3 thì F(n) = F(n - 1) + F(n - 2). Nhập vào số nguyên dương n, hãy tính và in ra số Fibonacci thứ n.",
    "input": "Một số nguyên dương n.",
    "output": "In ra giá trị F(n).",
    "constraints": [
      "1 <= n <= 90",
      "F(90) = 2880067194370816120 vượt quá int nên phải dùng long long."
    ],
    "tests": [
      {
        "input": "10\n",
        "output": "55\n",
        "sample": true
      },
      {
        "input": "1\n",
        "output": "1\n",
        "sample": true
      }
    ],
    "hints": [
      "Với n = 1 hoặc n = 2, kết quả là 1.",
      "Dùng hai biến lưu hai số Fibonacci liên tiếp và cập nhật dần từ i = 3 đến n.",
      "Kiểu long long chứa được F(90) an toàn; không cần dùng mảng hay đệ quy ở bài này."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: nhập n và tính số Fibonacci thứ n bằng vòng lặp\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    if (n <= 2) {\n        cout << 1 << \"\\n\";\n        return 0;\n    }\n    long long f1 = 1, f2 = 1, fn = 1;\n    for (int i = 3; i <= n; i++) {\n        fn = f1 + f2;\n        f1 = f2;\n        f2 = fn;\n    }\n    cout << fn << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Duy trì hai giá trị Fibonacci liên tiếp f1 = F(i-2), f2 = F(i-1); mỗi bước tính F(i) = f1 + f2 rồi dịch chuyển cặp giá trị. Dùng long long vì F(90) lớn hơn phạm vi int. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt30",
    "code": "CPP-30",
    "title": "Thống kê dãy số đến khi gặp số 0",
    "difficulty": "Khó",
    "topic": "Vòng lặp",
    "points": 200,
    "xp": 50,
    "summary": "Đọc dãy số đến khi gặp 0 và in số lượng, tổng, giá trị lớn nhất, nhỏ nhất.",
    "description": "Hãy đọc một dãy số nguyên từ bàn phím cho đến khi gặp số 0 thì dừng (số 0 không được tính vào dãy). Dãy có ít nhất một số khác 0. Sau đó in ra trên một dòng bốn số nguyên cách nhau bởi dấu cách: số lượng số của dãy, tổng các số, giá trị lớn nhất và giá trị nhỏ nhất.",
    "input": "Một hoặc nhiều dòng chứa các số nguyên cách nhau bởi khoảng trắng, kết thúc bằng số 0; có thể xuống dòng tùy ý giữa các số.",
    "output": "In ra một dòng gồm bốn số nguyên: số lượng, tổng, giá trị lớn nhất, giá trị nhỏ nhất cách nhau bởi dấu cách.",
    "constraints": [
      "-10^9 <= x <= 10^9 với mỗi số; dãy có từ 1 đến 10^5 số khác 0.",
      "Số 0 cuối cùng không được tính vào số lượng, tổng, lớn nhất, nhỏ nhất.",
      "Dùng long long cho tổng để tránh tràn số."
    ],
    "tests": [
      {
        "input": "5 3 9 0\n",
        "output": "3 17 9 3\n",
        "sample": true
      },
      {
        "input": "10 -2 7 7 3 0\n",
        "output": "5 25 10 -2\n",
        "sample": true
      }
    ],
    "hints": [
      "Đọc số đầu tiên; lặp trong khi số vừa đọc khác 0.",
      "Mỗi lần đọc một số khác 0: tăng biến đếm, cộng vào tổng, cập nhật giá trị lớn nhất và nhỏ nhất.",
      "Khởi tạo giá trị lớn nhất và nhỏ nhất bằng số khác 0 đầu tiên để tránh lỗi so sánh với 0; vòng lặp kết thúc khi đọc được số 0."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: đọc dãy số đến khi gặp 0 và in số lượng, tổng, lớn nhất, nhỏ nhất\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    long long x;\n    long long cnt = 0, sum = 0, mx = 0, mn = 0;\n    bool first = true;\n    while (cin >> x) {\n        if (x == 0) break;\n        if (first) {\n            mx = x;\n            mn = x;\n            first = false;\n        } else {\n            if (x > mx) mx = x;\n            if (x < mn) mn = x;\n        }\n        cnt++;\n        sum += x;\n    }\n    cout << cnt << \" \" << sum << \" \" << mx << \" \" << mn << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Dùng vòng lặp while đọc từng số bằng cin >> x và dừng ngay khi gặp số 0. Với mỗi số khác 0, cập nhật đồng thời số lượng, tổng, giá trị lớn nhất và nhỏ nhất (khởi tạo theo số đầu tiên để đúng cả khi mọi số đều âm). Mỗi số được xử lý một lần, độ phức tạp O(k) với k là số phần tử của dãy.",
    "time_limit": 1,
    "memory_limit": 256
  }
]
);

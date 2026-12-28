window.CODESKILL_CPP_PROBLEMS = (window.CODESKILL_CPP_PROBLEMS || []).concat([
  {
    "id": "bt31",
    "code": "CPP-31",
    "title": "Tính tổng các phần tử của mảng",
    "difficulty": "Dễ",
    "topic": "Mảng một chiều",
    "points": 100,
    "xp": 20,
    "summary": "Nhập mảng n số nguyên và tính tổng tất cả các phần tử.",
    "description": "Cho mảng gồm n số nguyên. Hãy viết chương trình nhập mảng từ bàn phím (dòng đầu là số phần tử n, dòng tiếp theo gồm n số nguyên cách nhau bởi dấu cách) và in ra tổng tất cả các phần tử của mảng. Lưu ý: tổng có thể âm hoặc lớn, nên dùng kiểu long long để tránh tràn số.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên a[0], a[1], ..., a[n-1] cách nhau bởi dấu cách.",
    "output": "In ra một số nguyên duy nhất là tổng các phần tử của mảng.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n1 2 3 4 5\n",
        "output": "15\n",
        "sample": true
      },
      {
        "input": "4\n10 -3 7 -8\n",
        "output": "6\n",
        "sample": true
      }
    ],
    "hints": [
      "Khai báo mảng int a[100] để lưu các phần tử.",
      "Dùng vòng for duyệt chỉ số i từ 0 đến n-1 để nhập a[i].",
      "Khởi tạo tong = 0 (kiểu long long), cộng dồn a[i] vào tong rồi in ra tong."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng a[100], nhập n và n phần tử của mảng\n    // TODO: tính tổng các phần tử rồi in ra màn hình\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    long long tong = 0;\n    for (int i = 0; i < n; i++) tong += a[i];\n    cout << tong << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Duyệt mảng một lần từ i = 0 đến n-1 để cộng dồn các phần tử vào biến long long; độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt32",
    "code": "CPP-32",
    "title": "Đếm số chẵn và số lẻ trong mảng",
    "difficulty": "Dễ",
    "topic": "Mảng một chiều",
    "points": 100,
    "xp": 20,
    "summary": "Đếm số lượng phần tử chẵn và lẻ của mảng n số nguyên.",
    "description": "Cho mảng gồm n số nguyên. Biết rằng số chẵn là số chia hết cho 2 (a[i] % 2 == 0), các số còn lại (kể cả số âm như -3, -5) là số lẻ. Hãy đếm và in ra số lượng phần tử chẵn và số lượng phần tử lẻ trong mảng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra một dòng gồm hai số nguyên: số lượng số chẵn, sau đó là số lượng số lẻ, cách nhau một dấu cách.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "6\n1 2 3 4 5 6\n",
        "output": "3 3\n",
        "sample": true
      },
      {
        "input": "5\n2 4 6 8 10\n",
        "output": "5 0\n",
        "sample": true
      }
    ],
    "hints": [
      "Khởi tạo hai biến đếm chan = 0 và le = 0.",
      "Duyệt từng phần tử a[i] và kiểm tra điều kiện a[i] % 2 == 0.",
      "Nếu điều kiện đúng thì tăng chan, ngược lại tăng le; sau vòng lặp in chan và le cách nhau một dấu cách."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n và n phần tử\n    // TODO: đếm số chẵn, số lẻ rồi in ra hai số cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int chan = 0, le = 0;\n    for (int i = 0; i < n; i++) {\n        if (a[i] % 2 == 0) chan++;\n        else le++;\n    }\n    cout << chan << \" \" << le << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Trong C++, a[i] % 2 == 0 nhận biết số chẵn (0 là số chẵn); số âm lẻ như -3 cho -3 % 2 = -1 khác 0 nên được đếm là số lẻ. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt33",
    "code": "CPP-33",
    "title": "Tìm giá trị lớn nhất và nhỏ nhất của mảng",
    "difficulty": "Dễ",
    "topic": "Mảng một chiều",
    "points": 100,
    "xp": 20,
    "summary": "Tìm phần tử lớn nhất và nhỏ nhất trong mảng n số nguyên.",
    "description": "Cho mảng gồm n số nguyên. Hãy tìm và in ra giá trị lớn nhất và giá trị nhỏ nhất của mảng (nếu có nhiều phần tử cùng đạt giá trị lớn nhất hoặc cùng đạt giá trị nhỏ nhất thì chỉ in giá trị đó một lần).",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra một dòng gồm hai số nguyên: giá trị lớn nhất và giá trị nhỏ nhất, cách nhau một dấu cách.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n4 9 2 7 1\n",
        "output": "9 1\n",
        "sample": true
      },
      {
        "input": "3\n5 5 5\n",
        "output": "5 5\n",
        "sample": true
      }
    ],
    "hints": [
      "Gán max = a[0] và min = a[0] làm giá trị khởi đầu.",
      "Duyệt i từ 1 đến n-1: nếu a[i] > max thì cập nhật max; nếu a[i] < min thì cập nhật min.",
      "In max và min cách nhau một dấu cách."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n và n phần tử\n    // TODO: tìm giá trị lớn nhất và nhỏ nhất rồi in ra cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int mx = a[0], mn = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i] > mx) mx = a[i];\n        if (a[i] < mn) mn = a[i];\n    }\n    cout << mx << \" \" << mn << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Khởi tạo max, min bằng phần tử đầu a[0] rồi so sánh lần lượt với các phần tử còn lại; độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt34",
    "code": "CPP-34",
    "title": "Đảo ngược mảng",
    "difficulty": "Trung bình",
    "topic": "Mảng một chiều",
    "points": 150,
    "xp": 35,
    "summary": "In các phần tử của mảng theo thứ tự ngược lại.",
    "description": "Cho mảng gồm n số nguyên. Hãy in ra các phần tử của mảng theo thứ tự đảo ngược (phần tử cuối cùng in đầu tiên, ..., phần tử đầu tiên in cuối cùng). Mỗi số cách nhau đúng một dấu cách, không có dấu cách thừa ở cuối dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Một dòng gồm n số nguyên là mảng đảo ngược, các số cách nhau một dấu cách và không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n1 2 3 4 5\n",
        "output": "5 4 3 2 1\n",
        "sample": true
      },
      {
        "input": "6\n10 20 30 40 50 60\n",
        "output": "60 50 40 30 20 10\n",
        "sample": true
      }
    ],
    "hints": [
      "Có thể in trực tiếp từ chỉ số n-1 giảm về 0, hoặc đổi chỗ a[i] với a[n-1-i] rồi in mảng.",
      "Khi in, chỉ in dấu cách trước số không phải số đầu tiên được in ra để không có dấu cách thừa cuối dòng.",
      "Chú ý trường hợp n = 1 vẫn phải in đúng phần tử duy nhất."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n và n phần tử\n    // TODO: in các phần tử theo thứ tự đảo ngược, cách nhau một dấu cách, không dấu cách thừa cuối dòng\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = n - 1; i >= 0; i--) {\n        if (i < n - 1) cout << \" \";\n        cout << a[i];\n    }\n    cout << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Duyệt chỉ số i từ n-1 giảm về 0 và in a[i]; hoặc đổi chỗ các cặp đối xứng trước khi in. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt35",
    "code": "CPP-35",
    "title": "Lọc các số chẵn trong mảng",
    "difficulty": "Trung bình",
    "topic": "Mảng một chiều",
    "points": 150,
    "xp": 35,
    "summary": "In ra các số chẵn của mảng theo đúng thứ tự xuất hiện.",
    "description": "Cho mảng gồm n số nguyên. Hãy in ra các phần tử là số chẵn (chia hết cho 2) theo đúng thứ tự xuất hiện trong mảng. Các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng. Nếu mảng không có số chẵn nào thì in ra KHONG CO.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Một dòng gồm các số chẵn cách nhau một dấu cách (không có dấu cách thừa cuối dòng), hoặc KHONG CO nếu mảng không có số chẵn.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "6\n3 8 5 12 7 4\n",
        "output": "8 12 4\n",
        "sample": true
      },
      {
        "input": "4\n1 3 5 7\n",
        "output": "KHONG CO\n",
        "sample": true
      }
    ],
    "hints": [
      "Duyệt mảng, mỗi lần gặp a[i] % 2 == 0 thì in a[i].",
      "Dùng biến bool daIn = false: nếu đã in số nào trước đó thì in dấu cách trước khi in số tiếp theo.",
      "Sau vòng lặp, nếu daIn vẫn là false (chưa in số nào) thì in KHONG CO."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n và n phần tử\n    // TODO: in các số chẵn cách nhau một dấu cách, hoặc in \"KHONG CO\" nếu mảng không có số chẵn\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    bool daIn = false;\n    for (int i = 0; i < n; i++) {\n        if (a[i] % 2 == 0) {\n            if (daIn) cout << \" \";\n            cout << a[i];\n            daIn = true;\n        }\n    }\n    if (!daIn) cout << \"KHONG CO\";\n    cout << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Duyệt một lượt, in các số chẵn, dùng biến cờ để kiểm soát dấu cách và trường hợp không có số chẵn. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt36",
    "code": "CPP-36",
    "title": "Đếm số lần xuất hiện của x",
    "difficulty": "Trung bình",
    "topic": "Mảng một chiều",
    "points": 150,
    "xp": 35,
    "summary": "Đếm số lần giá trị x xuất hiện trong mảng.",
    "description": "Cho mảng gồm n số nguyên và một số nguyên x. Hãy đếm xem giá trị x xuất hiện bao nhiêu lần trong mảng và in ra số lần đó (in ra 0 nếu x không xuất hiện trong mảng).",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: số nguyên x.",
    "output": "In ra một số nguyên duy nhất là số lần xuất hiện của x trong mảng.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i], x <= 10^6"
    ],
    "tests": [
      {
        "input": "7\n1 3 2 3 5 3 1\n3\n",
        "output": "3\n",
        "sample": true
      },
      {
        "input": "5\n4 8 15 16 23\n7\n",
        "output": "0\n",
        "sample": true
      }
    ],
    "hints": [
      "Khởi tạo biến đếm dem = 0.",
      "Duyệt từng phần tử a[i], nếu a[i] == x thì tăng dem.",
      "Sau vòng lặp in dem (nếu x không có trong mảng thì dem = 0)."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n, n phần tử và x\n    // TODO: đếm số lần x xuất hiện trong mảng rồi in ra\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100], x;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    cin >> x;\n    int dem = 0;\n    for (int i = 0; i < n; i++) {\n        if (a[i] == x) dem++;\n    }\n    cout << dem << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Duyệt toàn bộ mảng và đếm số phần tử bằng x; độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt37",
    "code": "CPP-37",
    "title": "Chèn phần tử x vào vị trí k",
    "difficulty": "Trung bình",
    "topic": "Mảng một chiều",
    "points": 150,
    "xp": 35,
    "summary": "Chèn thêm giá trị x vào mảng tại vị trí k (chỉ số bắt đầu từ 0).",
    "description": "Cho mảng gồm n số nguyên, một số nguyên x và vị trí k (0 <= k <= n). Hãy chèn x vào mảng tại vị trí k: các phần tử từ vị trí k trở về sau dịch sang phải một vị trí (k = 0 nghĩa là chèn vào đầu mảng, k = n nghĩa là chèn vào cuối mảng). In ra mảng sau khi chèn gồm n + 1 phần tử, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: hai số nguyên x và k (0 <= k <= n), cách nhau một dấu cách.",
    "output": "Một dòng gồm n + 1 số nguyên của mảng sau khi chèn, cách nhau một dấu cách, không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i], x <= 10^6",
      "0 <= k <= n"
    ],
    "tests": [
      {
        "input": "5\n1 2 3 4 5\n9 2\n",
        "output": "1 2 9 3 4 5\n",
        "sample": true
      },
      {
        "input": "4\n10 20 30 40\n5 0\n",
        "output": "5 10 20 30 40\n",
        "sample": true
      }
    ],
    "hints": [
      "Dịch các phần tử từ cuối mảng sang phải: for (int i = n; i > k; i--) a[i] = a[i-1];",
      "Sau khi dịch xong, gán a[k] = x và tăng n lên 1.",
      "In n + 1 phần tử của mảng, chỉ in dấu cách giữa các số (không in dấu cách thừa cuối dòng)."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n, n phần tử, x và k\n    // TODO: chèn x vào vị trí k rồi in mảng mới gồm n + 1 phần tử\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100], x, k;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    cin >> x >> k;\n    for (int i = n; i > k; i--) {\n        a[i] = a[i - 1];\n    }\n    a[k] = x;\n    n = n + 1;\n    for (int i = 0; i < n; i++) {\n        if (i > 0) cout << \" \";\n        cout << a[i];\n    }\n    cout << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Dịch phải các phần tử từ chỉ số n về k + 1 rồi đặt a[k] = x; tổng chi phí O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt38",
    "code": "CPP-38",
    "title": "Xóa tất cả phần tử bằng x trong mảng",
    "difficulty": "Khó",
    "topic": "Mảng một chiều",
    "points": 200,
    "xp": 50,
    "summary": "Xóa mọi phần tử có giá trị x khỏi mảng, giữ nguyên thứ tự các phần tử còn lại.",
    "description": "Cho mảng gồm n số nguyên và một số nguyên x. Hãy xóa khỏi mảng tất cả các phần tử có giá trị bằng x (có thể có nhiều phần tử bằng x đứng liền nhau), giữ nguyên thứ tự của các phần tử còn lại. In ra mảng sau khi xóa trên một dòng, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng. Nếu sau khi xóa mảng không còn phần tử nào thì in ra EMPTY.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: số nguyên x.",
    "output": "Một dòng gồm các phần tử còn lại sau khi xóa, cách nhau một dấu cách (không có dấu cách thừa cuối dòng), hoặc EMPTY nếu mảng rỗng.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i], x <= 10^6"
    ],
    "tests": [
      {
        "input": "7\n4 2 4 5 4 1 4\n4\n",
        "output": "2 5 1\n",
        "sample": true
      },
      {
        "input": "5\n1 2 3 4 5\n9\n",
        "output": "1 2 3 4 5\n",
        "sample": true
      }
    ],
    "hints": [
      "Không nên vừa duyệt vừa xóa ngay vì sẽ bỏ sót các phần tử bằng x đứng liền nhau.",
      "Dùng cách ghi đè: duyệt i từ 0 đến n-1, nếu a[i] != x thì gán a[m] = a[i] rồi tăng m (m là số phần tử được giữ lại).",
      "Nếu m == 0 thì in EMPTY, ngược lại in m phần tử a[0], ..., a[m-1] cách nhau một dấu cách."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n, n phần tử và x\n    // TODO: xóa mọi phần tử bằng x rồi in mảng còn lại, hoặc in \"EMPTY\" nếu mảng rỗng\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100], x;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    cin >> x;\n    int m = 0;\n    for (int i = 0; i < n; i++) {\n        if (a[i] != x) {\n            a[m] = a[i];\n            m++;\n        }\n    }\n    if (m == 0) {\n        cout << \"EMPTY\\n\";\n    } else {\n        for (int i = 0; i < m; i++) {\n            if (i > 0) cout << \" \";\n            cout << a[i];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Kỹ thuật hai chỉ số (chỉ số đọc i và chỉ số ghi m) loại bỏ mọi phần tử bằng x trong một lượt duyệt, kể cả các phần tử bằng x đứng liền nhau; độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt39",
    "code": "CPP-39",
    "title": "Đưa số chẵn lên đầu, số lẻ về cuối",
    "difficulty": "Khó",
    "topic": "Mảng một chiều",
    "points": 200,
    "xp": 50,
    "summary": "Sắp xếp lại mảng: các số chẵn đứng trước, các số lẻ đứng sau, giữ nguyên thứ tự tương đối.",
    "description": "Cho mảng gồm n số nguyên. Hãy sắp xếp lại mảng sao cho tất cả các số chẵn đứng ở đầu mảng và tất cả các số lẻ đứng ở cuối mảng, đồng thời giữ nguyên thứ tự tương đối giữa các số chẵn với nhau và giữa các số lẻ với nhau như trong mảng ban đầu. In ra mảng sau khi sắp xếp trên một dòng, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Một dòng gồm n số nguyên của mảng sau khi sắp xếp, cách nhau một dấu cách, không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "7\n5 2 8 3 4 7 6\n",
        "output": "2 8 4 6 5 3 7\n",
        "sample": true
      },
      {
        "input": "5\n1 3 5 7 9\n",
        "output": "1 3 5 7 9\n",
        "sample": true
      }
    ],
    "hints": [
      "Dùng một mảng phụ b để xây dựng mảng kết quả.",
      "Lượt 1: duyệt mảng a và chép các số chẵn vào b. Lượt 2: duyệt lại mảng a và chép tiếp các số lẻ vào b.",
      "In mảng b gồm n phần tử, chỉ in dấu cách giữa các số."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n và n phần tử\n    // TODO: đưa các số chẵn lên đầu, các số lẻ về cuối (giữ nguyên thứ tự tương đối) rồi in ra\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100], b[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int m = 0;\n    for (int i = 0; i < n; i++)\n        if (a[i] % 2 == 0) b[m++] = a[i];\n    for (int i = 0; i < n; i++)\n        if (a[i] % 2 != 0) b[m++] = a[i];\n    for (int i = 0; i < m; i++) {\n        if (i > 0) cout << \" \";\n        cout << b[i];\n    }\n    cout << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Hai lượt duyệt (lượt chẵn rồi lượt lẻ) ghi vào mảng tạm giúp giữ nguyên thứ tự tương đối trong từng nhóm; độ phức tạp O(n), bộ nhớ thêm O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt40",
    "code": "CPP-40",
    "title": "Đếm và tính tổng các số nguyên tố trong mảng",
    "difficulty": "Khó",
    "topic": "Mảng một chiều",
    "points": 200,
    "xp": 50,
    "summary": "Tìm các số nguyên tố trong mảng, đếm số lượng và tính tổng của chúng.",
    "description": "Cho mảng gồm n số nguyên (có thể có số âm, số 0, số 1). Số nguyên tố là số nguyên lớn hơn 1 và chỉ có đúng hai ước là 1 và chính nó. Hãy đếm số lượng và tính tổng các phần tử là số nguyên tố trong mảng. Nếu mảng không có số nguyên tố nào thì số lượng là 0 và tổng là 0.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra một dòng gồm hai số nguyên: số lượng số nguyên tố và tổng các số nguyên tố, cách nhau một dấu cách.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "7\n2 3 4 5 6 7 8\n",
        "output": "4 17\n",
        "sample": true
      },
      {
        "input": "5\n1 4 6 8 10\n",
        "output": "0 0\n",
        "sample": true
      }
    ],
    "hints": [
      "Viết hàm bool laNguyenTo(int x): trả về false nếu x < 2; duyệt i từ 2 đến khi i*i <= x, nếu x % i == 0 thì trả về false; không tìm được ước nào thì trả về true.",
      "Duyệt mảng, với mỗi a[i] nếu laNguyenTo(a[i]) thì tăng biến đếm và cộng a[i] vào biến tổng kiểu long long.",
      "In số lượng và tổng cách nhau một dấu cách."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: viết hàm kiểm tra số nguyên tố\n    // TODO: khai báo mảng, nhập n và n phần tử\n    // TODO: đếm và tính tổng các số nguyên tố rồi in ra hai số cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nbool laNguyenTo(int x) {\n    if (x < 2) return false;\n    for (int i = 2; 1LL * i * i <= x; i++)\n        if (x % i == 0) return false;\n    return true;\n}\n\nint main() {\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int dem = 0;\n    long long tong = 0;\n    for (int i = 0; i < n; i++) {\n        if (laNguyenTo(a[i])) {\n            dem++;\n            tong += a[i];\n        }\n    }\n    cout << dem << \" \" << tong << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Kiểm tra nguyên tố bằng phép thử chia hết đến căn bậc hai (i*i <= x) nên mỗi phần tử tốn O(sqrt(a[i])); cả mảng O(n*sqrt(max a)).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt41",
    "code": "CPP-41",
    "title": "Nhập và xuất ma trận",
    "difficulty": "Dễ",
    "topic": "Mảng hai chiều",
    "points": 100,
    "xp": 20,
    "summary": "Nhập ma trận m hàng n cột và in lại đúng định dạng hàng cột.",
    "description": "Viết chương trình nhập ma trận A gồm m hàng, n cột các số nguyên từ bàn phím và in lại ma trận vừa nhập ra màn hình. Mỗi hàng của ma trận in trên một dòng, các số trên cùng một hàng cách nhau đúng một dấu cách, không có dấu cách thừa ở cuối dòng.",
    "input": "Dòng 1: hai số nguyên dương m, n. m dòng tiếp theo: mỗi dòng gồm n số nguyên cách nhau bởi dấu cách (hàng thứ i của ma trận).",
    "output": "m dòng, mỗi dòng gồm n số nguyên của hàng tương ứng, các số cách nhau một dấu cách và không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= m, n <= 100",
      "-10^6 <= a[i][j] <= 10^6"
    ],
    "tests": [
      {
        "input": "2 3\n1 2 3\n4 5 6\n",
        "output": "1 2 3\n4 5 6\n",
        "sample": true
      },
      {
        "input": "3 2\n7 8\n9 10\n11 12\n",
        "output": "7 8\n9 10\n11 12\n",
        "sample": true
      }
    ],
    "hints": [
      "Khai báo mảng hai chiều int a[100][100].",
      "Dùng hai vòng for lồng nhau: i từ 0 đến m-1, j từ 0 đến n-1 để nhập a[i][j].",
      "Khi in, mỗi hàng in xong thì xuống dòng; chỉ in dấu cách trước các số không phải số đầu hàng."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng hai chiều a[100][100], nhập m, n và các phần tử của ma trận\n    // TODO: in lại ma trận: mỗi hàng một dòng, các số cách nhau một dấu cách, không dấu cách thừa cuối dòng\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, n, a[100][100];\n    cin >> m >> n;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++)\n            cin >> a[i][j];\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            if (j > 0) cout << \" \";\n            cout << a[i][j];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Nhập và xuất ma trận bằng hai vòng lặp lồng nhau; độ phức tạp O(m*n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt42",
    "code": "CPP-42",
    "title": "Tính tổng các phần tử của ma trận",
    "difficulty": "Dễ",
    "topic": "Mảng hai chiều",
    "points": 100,
    "xp": 20,
    "summary": "Nhập ma trận m hàng n cột và tính tổng tất cả các phần tử.",
    "description": "Cho ma trận A gồm m hàng, n cột các số nguyên. Hãy nhập ma trận từ bàn phím và tính tổng tất cả các phần tử của ma trận. Lưu ý: tổng có thể âm hoặc lớn, nên dùng kiểu long long.",
    "input": "Dòng 1: hai số nguyên dương m, n. m dòng tiếp theo: mỗi dòng gồm n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra một số nguyên duy nhất là tổng tất cả các phần tử của ma trận.",
    "constraints": [
      "1 <= m, n <= 100",
      "-10^6 <= a[i][j] <= 10^6"
    ],
    "tests": [
      {
        "input": "2 3\n1 2 3\n4 5 6\n",
        "output": "21\n",
        "sample": true
      },
      {
        "input": "3 3\n1 -2 3\n-4 5 -6\n7 -8 9\n",
        "output": "5\n",
        "sample": true
      }
    ],
    "hints": [
      "Khai báo mảng int a[100][100] và biến tong kiểu long long = 0.",
      "Dùng hai vòng for lồng nhau để nhập, mỗi lần nhập xong cộng ngay a[i][j] vào tong.",
      "Kết thúc nhập, in ra tong."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng hai chiều, nhập m, n và các phần tử của ma trận\n    // TODO: tính tổng tất cả các phần tử rồi in ra\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, n, a[100][100];\n    cin >> m >> n;\n    long long tong = 0;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) {\n            cin >> a[i][j];\n            tong += a[i][j];\n        }\n    cout << tong << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Duyệt toàn bộ m*n phần tử và cộng dồn vào biến long long; độ phức tạp O(m*n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt43",
    "code": "CPP-43",
    "title": "Tính tổng từng hàng của ma trận",
    "difficulty": "Trung bình",
    "topic": "Mảng hai chiều",
    "points": 150,
    "xp": 35,
    "summary": "In ra tổng các phần tử của mỗi hàng trong ma trận m hàng n cột.",
    "description": "Cho ma trận A gồm m hàng, n cột các số nguyên. Hãy tính và in ra tổng các phần tử của từng hàng: dòng thứ i in tổng các phần tử nằm trên hàng thứ i của ma trận (hàng đánh số từ 0). Mỗi tổng in trên một dòng.",
    "input": "Dòng 1: hai số nguyên dương m, n. m dòng tiếp theo: mỗi dòng gồm n số nguyên cách nhau bởi dấu cách.",
    "output": "m dòng, dòng thứ i là tổng các phần tử của hàng thứ i của ma trận.",
    "constraints": [
      "1 <= m, n <= 100",
      "-10^6 <= a[i][j] <= 10^6"
    ],
    "tests": [
      {
        "input": "3 3\n1 2 3\n4 5 6\n7 8 9\n",
        "output": "6\n15\n24\n",
        "sample": true
      },
      {
        "input": "2 4\n1 -1 2 -2\n10 20 30 40\n",
        "output": "0\n100\n",
        "sample": true
      }
    ],
    "hints": [
      "Với mỗi hàng i, đặt biến tong = 0 (kiểu long long).",
      "Vòng for j từ 0 đến n-1: cộng a[i][j] vào tong.",
      "In tong của hàng i rồi xuống dòng, lặp lại với i = 0, 1, ..., m-1."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng hai chiều, nhập m, n và các phần tử của ma trận\n    // TODO: tính tổng từng hàng và in mỗi tổng trên một dòng\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, n, a[100][100];\n    cin >> m >> n;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++)\n            cin >> a[i][j];\n    for (int i = 0; i < m; i++) {\n        long long tong = 0;\n        for (int j = 0; j < n; j++) tong += a[i][j];\n        cout << tong << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Với mỗi hàng i cộng các phần tử trên hàng đó rồi in ra; tổng chi phí O(m*n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt44",
    "code": "CPP-44",
    "title": "Tính tổng từng cột của ma trận",
    "difficulty": "Trung bình",
    "topic": "Mảng hai chiều",
    "points": 150,
    "xp": 35,
    "summary": "In ra tổng các phần tử của mỗi cột trong ma trận m hàng n cột trên một dòng.",
    "description": "Cho ma trận A gồm m hàng, n cột các số nguyên. Hãy tính tổng các phần tử của từng cột và in ra trên một dòng: giá trị thứ j là tổng các phần tử nằm trên cột thứ j của ma trận (cột đánh số từ 0). Các giá trị cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: hai số nguyên dương m, n. m dòng tiếp theo: mỗi dòng gồm n số nguyên cách nhau bởi dấu cách.",
    "output": "Một dòng gồm n số nguyên: tổng của cột 0, cột 1, ..., cột n-1, cách nhau một dấu cách, không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= m, n <= 100",
      "-10^6 <= a[i][j] <= 10^6"
    ],
    "tests": [
      {
        "input": "3 3\n1 2 3\n4 5 6\n7 8 9\n",
        "output": "12 15 18\n",
        "sample": true
      },
      {
        "input": "2 3\n1 0 -1\n5 0 5\n",
        "output": "6 0 4\n",
        "sample": true
      }
    ],
    "hints": [
      "Với mỗi cột j, đặt biến tong = 0 (kiểu long long).",
      "Vòng for i từ 0 đến m-1: cộng a[i][j] vào tong.",
      "In tong của cột j trên cùng một dòng, chỉ in dấu cách trước các cột không phải cột 0."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng hai chiều, nhập m, n và các phần tử của ma trận\n    // TODO: tính tổng từng cột và in tất cả trên một dòng, cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, n, a[100][100];\n    cin >> m >> n;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++)\n            cin >> a[i][j];\n    for (int j = 0; j < n; j++) {\n        long long tong = 0;\n        for (int i = 0; i < m; i++) tong += a[i][j];\n        if (j > 0) cout << \" \";\n        cout << tong;\n    }\n    cout << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Duyệt theo cột: với mỗi j cộng các phần tử a[i][j] rồi in ra; tổng chi phí O(m*n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt45",
    "code": "CPP-45",
    "title": "Ma trận chuyển vị",
    "difficulty": "Trung bình",
    "topic": "Mảng hai chiều",
    "points": 150,
    "xp": 35,
    "summary": "Tìm và in ma trận chuyển vị của ma trận m hàng n cột.",
    "description": "Cho ma trận A gồm m hàng, n cột các số nguyên. Ma trận chuyển vị B của A có n hàng, m cột, với B[j][i] = A[i][j] (hàng của A trở thành cột của B). Hãy in ma trận chuyển vị B: mỗi hàng của B trên một dòng, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: hai số nguyên dương m, n. m dòng tiếp theo: mỗi dòng gồm n số nguyên cách nhau bởi dấu cách.",
    "output": "n dòng, mỗi dòng gồm m số nguyên là một hàng của ma trận chuyển vị, các số cách nhau một dấu cách và không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= m, n <= 100",
      "-10^6 <= a[i][j] <= 10^6"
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
      "Khai báo mảng a[100][100] và nhập ma trận như bình thường.",
      "Không cần tạo mảng mới: hàng j của ma trận chuyển vị chính là các phần tử a[0][j], a[1][j], ..., a[m-1][j].",
      "Vòng ngoài duyệt j từ 0 đến n-1 (hàng của B), vòng trong duyệt i từ 0 đến m-1 (cột của B) và in a[i][j]."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng hai chiều, nhập m, n và các phần tử của ma trận\n    // TODO: in ma trận chuyển vị: n hàng, mỗi hàng m số cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, n, a[100][100];\n    cin >> m >> n;\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++)\n            cin >> a[i][j];\n    for (int j = 0; j < n; j++) {\n        for (int i = 0; i < m; i++) {\n            if (i > 0) cout << \" \";\n            cout << a[i][j];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "In theo thứ tự ưu tiên cột của mảng gốc (j ngoài, i trong) sẽ thu được ma trận chuyển vị; độ phức tạp O(m*n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt46",
    "code": "CPP-46",
    "title": "Kiểm tra ma trận vuông đối xứng",
    "difficulty": "Khó",
    "topic": "Mảng hai chiều",
    "points": 200,
    "xp": 50,
    "summary": "Kiểm tra ma trận vuông có đối xứng qua đường chéo chính hay không.",
    "description": "Cho ma trận vuông A kích thước n hàng n cột các số nguyên. Ma trận A được gọi là đối xứng qua đường chéo chính nếu A[i][j] = A[j][i] với mọi i, j. Hãy kiểm tra và in ra YES nếu ma trận đối xứng, ngược lại in ra NO.",
    "input": "Dòng 1: số nguyên dương n. n dòng tiếp theo: mỗi dòng gồm n số nguyên cách nhau bởi dấu cách.",
    "output": "In ra YES nếu ma trận đối xứng qua đường chéo chính, ngược lại in ra NO.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i][j] <= 10^6"
    ],
    "tests": [
      {
        "input": "3\n1 2 3\n2 4 5\n3 5 6\n",
        "output": "YES\n",
        "sample": true
      },
      {
        "input": "2\n1 2\n3 4\n",
        "output": "NO\n",
        "sample": true
      }
    ],
    "hints": [
      "Chỉ cần kiểm tra các cặp (i, j) với i < j, vì cặp (j, i) là như nhau còn các phần tử trên đường chéo chính luôn bằng chính nó.",
      "Dùng biến bool doiXung = true; nếu tìm thấy a[i][j] != a[j][i] thì gán doiXung = false và dừng vòng lặp.",
      "In YES nếu doiXung vẫn đúng, ngược lại in NO."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng hai chiều, nhập n và ma trận vuông n hàng n cột\n    // TODO: kiểm tra ma trận có đối xứng qua đường chéo chính không rồi in YES/NO\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100][100];\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < n; j++)\n            cin >> a[i][j];\n    bool doiXung = true;\n    for (int i = 0; i < n && doiXung; i++)\n        for (int j = i + 1; j < n; j++)\n            if (a[i][j] != a[j][i]) {\n                doiXung = false;\n                break;\n            }\n    cout << (doiXung ? \"YES\" : \"NO\") << \"\\n\";\n    return 0;\n}\n",
    "explanation": "So sánh mỗi phần tử với phần tử đối xứng qua đường chéo chính; nếu mọi cặp đều khớp nhau thì ma trận đối xứng. Độ phức tạp O(n^2).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt47",
    "code": "CPP-47",
    "title": "Nhân hai ma trận",
    "difficulty": "Khó",
    "topic": "Mảng hai chiều",
    "points": 200,
    "xp": 50,
    "summary": "Tính tích C = A nhân B với A kích thước m hàng p cột và B kích thước p hàng n cột.",
    "description": "Cho ma trận A gồm m hàng, p cột và ma trận B gồm p hàng, n cột các số nguyên. Ma trận tích C = A nhân B có kích thước m hàng n cột, với C[i][j] = tổng của A[i][k] * B[k][j] khi k chạy từ 0 đến p-1. Hãy tính và in ma trận C: mỗi hàng trên một dòng, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: ba số nguyên dương m, p, n. m dòng tiếp theo: ma trận A (mỗi dòng p số nguyên). p dòng tiếp theo: ma trận B (mỗi dòng n số nguyên). Các số cách nhau bởi dấu cách.",
    "output": "m dòng, mỗi dòng gồm n số nguyên của ma trận tích C, các số cách nhau một dấu cách và không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= m, p, n <= 50",
      "-100 <= A[i][k], B[k][j] <= 100"
    ],
    "tests": [
      {
        "input": "2 2 2\n1 2\n3 4\n5 6\n7 8\n",
        "output": "19 22\n43 50\n",
        "sample": true
      },
      {
        "input": "2 3 2\n1 2 3\n4 5 6\n7 8\n9 10\n11 12\n",
        "output": "58 64\n139 154\n",
        "sample": true
      }
    ],
    "hints": [
      "Khai báo ba mảng long long A[50][50], B[50][50], C[50][50].",
      "Nhập A gồm m hàng p cột, sau đó nhập B gồm p hàng n cột.",
      "Với mỗi i, j: đặt C[i][j] = 0 rồi cộng dồn A[i][k] * B[k][j] với k từ 0 đến p-1; cuối cùng in C theo từng hàng."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo các mảng hai chiều, nhập m, p, n, ma trận A (m hàng p cột) và B (p hàng n cột)\n    // TODO: tính C = A nhân B rồi in m hàng, mỗi hàng n số cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int m, p, n;\n    long long A[50][50], B[50][50], C[50][50];\n    cin >> m >> p >> n;\n    for (int i = 0; i < m; i++)\n        for (int k = 0; k < p; k++)\n            cin >> A[i][k];\n    for (int k = 0; k < p; k++)\n        for (int j = 0; j < n; j++)\n            cin >> B[k][j];\n    for (int i = 0; i < m; i++)\n        for (int j = 0; j < n; j++) {\n            C[i][j] = 0;\n            for (int k = 0; k < p; k++)\n                C[i][j] += A[i][k] * B[k][j];\n        }\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < n; j++) {\n            if (j > 0) cout << \" \";\n            cout << C[i][j];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Ba vòng for lồng nhau (i, j, k) tính từng phần tử của ma trận tích; độ phức tạp O(m*p*n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt48",
    "code": "CPP-48",
    "title": "Tìm kiếm tuyến tính trong mảng",
    "difficulty": "Dễ",
    "topic": "Tìm kiếm & sắp xếp",
    "points": 100,
    "xp": 20,
    "summary": "Tìm vị trí đầu tiên của x trong mảng bằng tìm kiếm tuần tự.",
    "description": "Cho mảng gồm n số nguyên và một số nguyên x. Hãy tìm vị trí (chỉ số, bắt đầu từ 0) đầu tiên mà tại đó a[i] = x bằng phương pháp tìm kiếm tuyến tính (tìm kiếm tuần tự: duyệt lần lượt từng phần tử từ đầu mảng). Nếu x xuất hiện nhiều lần thì chỉ in vị trí xuất hiện đầu tiên; nếu x không có trong mảng thì in ra -1.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: số nguyên x.",
    "output": "In ra một số nguyên: vị trí (chỉ số, bắt đầu từ 0) đầu tiên của x trong mảng, hoặc -1 nếu x không xuất hiện.",
    "constraints": [
      "1 <= n <= 100",
      "-10^6 <= a[i], x <= 10^6"
    ],
    "tests": [
      {
        "input": "6\n4 7 2 9 7 1\n9\n",
        "output": "3\n",
        "sample": true
      },
      {
        "input": "5\n1 2 3 4 5\n6\n",
        "output": "-1\n",
        "sample": true
      }
    ],
    "hints": [
      "Duyệt i từ 0 đến n-1 và so sánh a[i] với x.",
      "Khi gặp a[i] == x lần đầu tiên, ghi lại vị trí i và dừng vòng lặp (break).",
      "Nếu duyệt hết mảng mà không thấy thì kết quả là -1; in kết quả ra màn hình."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n, n phần tử và x\n    // TODO: tìm vị trí đầu tiên của x bằng tìm kiếm tuyến tính, in -1 nếu không tìm thấy\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[100], x;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    cin >> x;\n    int kq = -1;\n    for (int i = 0; i < n; i++) {\n        if (a[i] == x) {\n            kq = i;\n            break;\n        }\n    }\n    cout << kq << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Tìm kiếm tuần tự duyệt lần lượt từng phần tử từ đầu mảng nên cho vị trí đầu tiên của x; trường hợp xấu nhất O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt49",
    "code": "CPP-49",
    "title": "Tìm kiếm nhị phân trên mảng đã sắp xếp",
    "difficulty": "Trung bình",
    "topic": "Tìm kiếm & sắp xếp",
    "points": 150,
    "xp": 35,
    "summary": "Tìm chỉ số của x trong dãy đã sắp xếp tăng dần bằng tìm kiếm nhị phân.",
    "description": "Cho dãy gồm n số nguyên đã được sắp xếp tăng dần và các phần tử đôi một khác nhau, cùng một số nguyên x. Hãy dùng phương pháp tìm kiếm nhị phân để tìm vị trí (chỉ số, bắt đầu từ 0) của x trong dãy; nếu x không có trong dãy thì in ra -1. Lưu ý: tìm kiếm nhị phân chỉ áp dụng được cho dãy đã được sắp xếp.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên đôi một khác nhau, đã sắp xếp tăng dần, cách nhau bởi dấu cách. Dòng 3: số nguyên x.",
    "output": "In ra một số nguyên: chỉ số (bắt đầu từ 0) của x trong dãy, hoặc -1 nếu x không có trong dãy.",
    "constraints": [
      "1 <= n <= 10^5",
      "-10^9 <= a[i], x <= 10^9",
      "a[0] < a[1] < ... < a[n-1] (đôi một khác nhau, tăng dần)"
    ],
    "tests": [
      {
        "input": "7\n1 3 5 7 9 11 13\n9\n",
        "output": "4\n",
        "sample": true
      },
      {
        "input": "7\n1 3 5 7 9 11 13\n8\n",
        "output": "-1\n",
        "sample": true
      }
    ],
    "hints": [
      "Duy trì hai chỉ số left = 0 và right = n-1 xác định đoạn còn có thể chứa x.",
      "Trong khi left <= right: tính mid = (left + right) / 2; nếu a[mid] == x thì trả về mid; nếu a[mid] < x thì left = mid + 1; ngược lại right = mid - 1.",
      "Nếu vòng lặp kết thúc mà chưa tìm thấy thì x không có trong dãy, kết quả là -1."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n, dãy đã sắp tăng và x\n    // TODO: tìm chỉ số của x bằng tìm kiếm nhị phân (left, right, mid), in -1 nếu không có\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint a[100000];\n\nint main() {\n    int n, x;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    cin >> x;\n    int left = 0, right = n - 1, kq = -1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (a[mid] == x) {\n            kq = mid;\n            break;\n        } else if (a[mid] < x) {\n            left = mid + 1;\n        } else {\n            right = mid - 1;\n        }\n    }\n    cout << kq << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Mỗi bước so sánh x với phần tử giữa rồi loại bỏ một nửa dãy (nửa không thể chứa x), nên chỉ cần O(log n) phép so sánh; điều kiện bắt buộc là dãy đã sắp xếp.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt50",
    "code": "CPP-50",
    "title": "Sắp xếp nổi bọt tăng dần",
    "difficulty": "Trung bình",
    "topic": "Tìm kiếm & sắp xếp",
    "points": 150,
    "xp": 35,
    "summary": "Sắp xếp dãy n số nguyên theo thứ tự tăng dần bằng thuật toán nổi bọt (Bubble Sort).",
    "description": "Cho dãy gồm n số nguyên. Hãy sắp xếp dãy theo thứ tự tăng dần bằng thuật toán sắp xếp nổi bọt (Bubble Sort: duyệt mảng nhiều lượt, mỗi lượt so sánh các cặp phần tử liền kề và đổi chỗ nếu phần đứng trước lớn hơn phần đứng sau) rồi in dãy đã sắp xếp trên một dòng, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Một dòng gồm n số nguyên đã sắp xếp tăng dần, cách nhau một dấu cách, không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= n <= 1000",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "6\n5 2 9 1 5 6\n",
        "output": "1 2 5 5 6 9\n",
        "sample": true
      },
      {
        "input": "5\n1 2 3 4 5\n",
        "output": "1 2 3 4 5\n",
        "sample": true
      }
    ],
    "hints": [
      "Vòng ngoài i chạy từ 0 đến n-2 (số lượt sắp xếp).",
      "Vòng trong j chạy từ 0 đến n-i-2: nếu a[j] > a[j+1] thì đổi chỗ a[j] và a[j+1].",
      "Sau n-1 lượt, mảng được sắp tăng dần; in các phần tử trên một dòng, cách nhau dấu cách."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n và n phần tử\n    // TODO: sắp xếp nổi bọt tăng dần rồi in dãy, các số cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[1000];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = 0; i < n - 1; i++)\n        for (int j = 0; j < n - i - 1; j++)\n            if (a[j] > a[j + 1]) {\n                int tmp = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = tmp;\n            }\n    for (int i = 0; i < n; i++) {\n        if (i > 0) cout << \" \";\n        cout << a[i];\n    }\n    cout << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Bubble Sort so sánh và đổi chỗ các cặp phần tử liền kề sai thứ tự; sau mỗi lượt, phần tử lớn nhất của đoạn chưa sắp xếp được đẩy về cuối. Độ phức tạp O(n^2).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt51",
    "code": "CPP-51",
    "title": "Sắp xếp chẵn giảm dần, lẻ tăng dần",
    "difficulty": "Khó",
    "topic": "Tìm kiếm & sắp xếp",
    "points": 200,
    "xp": 50,
    "summary": "Đưa các số chẵn lên đầu theo thứ tự giảm dần, các số lẻ về sau theo thứ tự tăng dần.",
    "description": "Cho mảng gồm n số nguyên. Hãy sắp xếp lại mảng sao cho tất cả các số chẵn đứng ở đầu mảng và được sắp xếp giảm dần, tất cả các số lẻ đứng ở cuối mảng và được sắp xếp tăng dần. In ra mảng sau khi sắp xếp trên một dòng, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Một dòng gồm n số nguyên của mảng sau khi sắp xếp, cách nhau một dấu cách, không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= n <= 1000",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "7\n5 2 8 3 4 7 6\n",
        "output": "8 6 4 2 3 5 7\n",
        "sample": true
      },
      {
        "input": "6\n10 3 8 1 6 5\n",
        "output": "10 8 6 1 3 5\n",
        "sample": true
      }
    ],
    "hints": [
      "Định nghĩa quy tắc 'x cần đứng trước y': nếu x chẵn và y lẻ thì đúng; nếu cả hai chẵn thì x > y; nếu cả hai lẻ thì x < y; nếu x lẻ còn y chẵn thì sai.",
      "Dùng thuật toán sắp xếp lựa chọn: với mỗi i, so sánh a[i] với mọi a[j] (j > i), nếu a[j] cần đứng trước a[i] thì đổi chỗ hai phần tử.",
      "Lưu ý với số âm: kiểm tra chẵn bằng a[i] % 2 == 0, lẻ bằng a[i] % 2 != 0."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng, nhập n và n phần tử\n    // TODO: sắp xếp: số chẵn ở đầu giảm dần, số lẻ ở sau tăng dần, rồi in ra\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nbool dungTruoc(int x, int y) {\n    bool cx = (x % 2 == 0);\n    bool cy = (y % 2 == 0);\n    if (cx != cy) return cx;   // số chẵn đứng trước số lẻ\n    if (cx) return x > y;      // hai số chẵn: số lớn hơn đứng trước (giảm dần)\n    return x < y;              // hai số lẻ: số nhỏ hơn đứng trước (tăng dần)\n}\n\nint main() {\n    int n, a[1000];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = 0; i < n - 1; i++)\n        for (int j = i + 1; j < n; j++)\n            if (dungTruoc(a[j], a[i])) {\n                int tmp = a[i];\n                a[i] = a[j];\n                a[j] = tmp;\n            }\n    for (int i = 0; i < n; i++) {\n        if (i > 0) cout << \" \";\n        cout << a[i];\n    }\n    cout << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Sắp xếp lựa chọn với hàm so sánh tùy chỉnh (chẵn trước lẻ; chẵn giảm dần; lẻ tăng dần); độ phức tạp O(n^2).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt52",
    "code": "CPP-52",
    "title": "Sắp xếp và chèn giữ thứ tự tăng dần",
    "difficulty": "Khó",
    "topic": "Tìm kiếm & sắp xếp",
    "points": 200,
    "xp": 50,
    "summary": "Sắp xếp dãy tăng dần rồi chèn thêm x vào đúng vị trí để dãy vẫn tăng dần.",
    "description": "Cho dãy gồm n số nguyên (chưa chắc đã được sắp xếp) và một số nguyên x. Trước hết hãy sắp xếp dãy theo thứ tự tăng dần, sau đó chèn x vào dãy ở vị trí thích hợp sao cho dãy mới gồm n + 1 phần tử vẫn được sắp xếp tăng dần. In ra dãy kết quả trên một dòng, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: số nguyên x.",
    "output": "Một dòng gồm n + 1 số nguyên của dãy sau khi sắp xếp và chèn x, cách nhau một dấu cách, không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= n <= 1000",
      "-10^6 <= a[i], x <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n7 2 9 4 1\n5\n",
        "output": "1 2 4 5 7 9\n",
        "sample": true
      },
      {
        "input": "4\n10 20 30 40\n5\n",
        "output": "5 10 20 30 40\n",
        "sample": true
      }
    ],
    "hints": [
      "Sắp xếp dãy ban đầu tăng dần (có thể dùng sắp xếp nổi bọt hoặc sắp xếp chèn).",
      "Tìm vị trí chèn k: vị trí của phần tử đầu tiên có giá trị lớn hơn x (nếu không có thì k = n).",
      "Dịch các phần tử từ n-1 về k sang phải một vị trí rồi gán a[k] = x; in n + 1 phần tử."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo mảng a[1001], nhập n, n phần tử và x\n    // TODO: sắp xếp mảng tăng dần, chèn x vào đúng vị trí rồi in n + 1 phần tử cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, a[1001], x;\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    cin >> x;\n    // Sap xep noi bot tang dan\n    for (int i = 0; i < n - 1; i++)\n        for (int j = 0; j < n - i - 1; j++)\n            if (a[j] > a[j + 1]) {\n                int tmp = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = tmp;\n            }\n    // Tim vi tri chen: phan tu dau tien lon hon x\n    int k = n;\n    for (int i = 0; i < n; i++) {\n        if (a[i] > x) {\n            k = i;\n            break;\n        }\n    }\n    for (int i = n; i > k; i--) a[i] = a[i - 1];\n    a[k] = x;\n    for (int i = 0; i <= n; i++) {\n        if (i > 0) cout << \" \";\n        cout << a[i];\n    }\n    cout << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Sắp xếp dãy O(n^2) (hoặc nhanh hơn nếu dùng thuật toán tốt hơn), sau đó tìm vị trí chèn và dịch phải O(n); dãy n + 1 phần tử thu được vẫn tăng dần.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt53",
    "code": "CPP-53",
    "title": "Hàm kiểm tra số nguyên tố",
    "difficulty": "Dễ",
    "topic": "Hàm",
    "points": 100,
    "xp": 20,
    "summary": "Viết hàm laNguyenTo(n) và dùng nó để kiểm tra một số nguyên dương.",
    "description": "Viết hàm bool laNguyenTo(int n) kiểm tra một số nguyên dương n có phải là số nguyên tố hay không (số nguyên tố là số lớn hơn 1 và chỉ chia hết cho 1 và chính nó). Chương trình cần có phần khai báo thư viện, nguyên mẫu hàm, hàm main gọi hàm và phần định nghĩa hàm. Đọc một số nguyên dương n từ bàn phím và in ra YES nếu n là số nguyên tố, ngược lại in ra NO.",
    "input": "Một dòng chứa số nguyên dương n.",
    "output": "In ra YES nếu n là số nguyên tố, ngược lại in ra NO.",
    "constraints": [
      "1 <= n <= 10^6",
      "Chương trình cần có nguyên mẫu hàm laNguyenTo và phần định nghĩa hàm"
    ],
    "tests": [
      {
        "input": "2\n",
        "output": "YES\n",
        "sample": true
      },
      {
        "input": "12\n",
        "output": "NO\n",
        "sample": true
      }
    ],
    "hints": [
      "Hàm laNguyenTo phải trả về false nếu n < 2.",
      "Chỉ cần thử chia n cho i từ 2 đến khi i*i <= n; nếu có i mà n % i == 0 thì n không phải số nguyên tố (trả về false).",
      "Nếu không tìm thấy ước nào thì trả về true. Trong main: đọc n, gọi laNguyenTo(n) và in YES hoặc NO."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nbool laNguyenTo(int n);\n\nint main() {\n    // TODO: nhập n, gọi hàm laNguyenTo(n) và in YES/NO\n    return 0;\n}\n\n// TODO: định nghĩa hàm laNguyenTo(int n)\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nbool laNguyenTo(int n);\n\nint main() {\n    int n;\n    cin >> n;\n    if (laNguyenTo(n)) cout << \"YES\\n\";\n    else cout << \"NO\\n\";\n    return 0;\n}\n\nbool laNguyenTo(int n) {\n    if (n < 2) return false;\n    for (int i = 2; 1LL * i * i <= n; i++)\n        if (n % i == 0) return false;\n    return true;\n}\n",
    "explanation": "Kiểm tra nguyên tố bằng phép thử chia hết đến căn bậc hai của n (i*i <= n) nên mỗi lần gọi hàm tốn O(sqrt(n)).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt54",
    "code": "CPP-54",
    "title": "Hàm ước chung lớn nhất và bội chung nhỏ nhất",
    "difficulty": "Trung bình",
    "topic": "Hàm",
    "points": 150,
    "xp": 35,
    "summary": "Viết hai hàm uscln, bcnn dùng thuật toán Euclid và tính kết quả cho a, b.",
    "description": "Viết hàm uscln(a, b) tìm ước chung lớn nhất bằng thuật toán Euclid (lặp: r = a % b; a = b; b = r cho đến khi b = 0) và hàm bcnn(a, b) tìm bội chung nhỏ nhất theo công thức bcnn = a / uscln(a, b) * b. Chương trình cần có phần khai báo thư viện, nguyên mẫu hàm, hàm main và phần định nghĩa các hàm: đọc hai số nguyên dương a, b từ bàn phím rồi in ra USCLN và BCNN trên một dòng.",
    "input": "Một dòng gồm hai số nguyên dương a, b cách nhau bởi dấu cách.",
    "output": "In ra một dòng gồm hai số nguyên: USCLN(a, b) và BCNN(a, b), cách nhau một dấu cách.",
    "constraints": [
      "1 <= a, b <= 10^6",
      "BCNN có thể tới 10^12 nên dùng kiểu long long"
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
      "uscln: lặp while (b != 0) { r = a % b; a = b; b = r; } rồi return a;.",
      "bcnn: tính a / uscln(a, b) * b (chia trước, nhân sau) để tránh tràn số trung gian.",
      "Trong main: đọc a, b và in uscln(a, b), bcnn(a, b) cách nhau một dấu cách; dùng kiểu long long cho cả hai hàm."
    ],
    "starter": "#include <iostream>\nusing namespace std;\n\nlong long uscln(long long a, long long b);\nlong long bcnn(long long a, long long b);\n\nint main() {\n    // TODO: nhập a, b; in uscln(a, b) và bcnn(a, b) cách nhau một dấu cách\n    return 0;\n}\n\n// TODO: định nghĩa hai hàm uscln và bcnn (dùng thuật toán Euclid)\n",
    "solution": "#include <iostream>\nusing namespace std;\n\nlong long uscln(long long a, long long b);\nlong long bcnn(long long a, long long b);\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << uscln(a, b) << \" \" << bcnn(a, b) << \"\\n\";\n    return 0;\n}\n\nlong long uscln(long long a, long long b) {\n    while (b != 0) {\n        long long r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nlong long bcnn(long long a, long long b) {\n    return a / uscln(a, b) * b;\n}\n",
    "explanation": "Thuật toán Euclid chạy O(log(min(a, b))); công thức BCNN = a / USCLN * b giúp tránh tràn số trung gian.",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt55",
    "code": "CPP-55",
    "title": "Phân tích dãy số bằng các hàm",
    "difficulty": "Khó",
    "topic": "Hàm",
    "points": 200,
    "xp": 50,
    "summary": "Viết các hàm nguyên tố, chính phương, đối xứng và in tổng nguyên tố, số chính phương, kết quả đối xứng của dãy.",
    "description": "Viết chương trình có các hàm: laNguyenTo(x) kiểm tra số nguyên tố; laChinhPhuong(x) kiểm tra số chính phương (số nguyên dương bằng bình phương của một số nguyên: 1, 4, 9, 16, ...); doiXung(a, n) kiểm tra mảng a gồm n phần tử có đối xứng không (a[i] = a[n-1-i] với mọi i). Chương trình cần có khai báo thư viện, nguyên mẫu hàm, hàm main và định nghĩa các hàm. Nhập dãy n số nguyên từ bàn phím và in ra 3 dòng: dòng 1 là tổng các số nguyên tố trong dãy; dòng 2 là số lượng các số chính phương trong dãy; dòng 3 là YES nếu dãy đối xứng, ngược lại là NO.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Ba dòng: dòng 1 gồm một số nguyên là tổng các số nguyên tố trong dãy; dòng 2 gồm một số nguyên là số lượng số chính phương trong dãy; dòng 3 gồm YES hoặc NO.",
    "constraints": [
      "1 <= n <= 1000",
      "-10^6 <= a[i] <= 10^6",
      "Số chính phương được hiểu là số nguyên dương (0 và số âm không tính)"
    ],
    "tests": [
      {
        "input": "7\n2 9 4 5 4 9 2\n",
        "output": "9\n4\nYES\n",
        "sample": true
      },
      {
        "input": "5\n2 4 6 8 9\n",
        "output": "2\n2\nNO\n",
        "sample": true
      }
    ],
    "hints": [
      "laNguyenTo: loại các số x < 2, thử chia x cho i từ 2 đến khi i*i <= x.",
      "laChinhPhuong: nếu x <= 0 trả về false; tính r = (int)sqrt((double)x) (nên hiệu chỉnh r lên/xuống nếu cần) rồi so sánh r*r == x.",
      "doiXung: so sánh a[i] với a[n-1-i] với i từ 0 đến n/2 - 1. Trong main: duyệt dãy, gọi laNguyenTo để cộng tổng, gọi laChinhPhuong để đếm, sau đó gọi doiXung và in 3 dòng kết quả."
    ],
    "starter": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nbool laNguyenTo(int x);\nbool laChinhPhuong(int x);\nbool doiXung(const int a[], int n);\n\nint main() {\n    // TODO: nhập n và mảng a, gọi các hàm và in 3 dòng kết quả\n    return 0;\n}\n\n// TODO: định nghĩa các hàm laNguyenTo, laChinhPhuong, doiXung\n",
    "solution": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nbool laNguyenTo(int x);\nbool laChinhPhuong(int x);\nbool doiXung(const int a[], int n);\n\nint main() {\n    int n, a[1000];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    long long tongNT = 0;\n    int demCP = 0;\n    for (int i = 0; i < n; i++) {\n        if (laNguyenTo(a[i])) tongNT += a[i];\n        if (laChinhPhuong(a[i])) demCP++;\n    }\n    cout << tongNT << \"\\n\";\n    cout << demCP << \"\\n\";\n    cout << (doiXung(a, n) ? \"YES\" : \"NO\") << \"\\n\";\n    return 0;\n}\n\nbool laNguyenTo(int x) {\n    if (x < 2) return false;\n    for (int i = 2; 1LL * i * i <= x; i++)\n        if (x % i == 0) return false;\n    return true;\n}\n\nbool laChinhPhuong(int x) {\n    if (x <= 0) return false;\n    int r = (int)sqrt((double)x);\n    while (1LL * (r + 1) * (r + 1) <= x) r++;\n    while (1LL * r * r > x) r--;\n    return 1LL * r * r == x;\n}\n\nbool doiXung(const int a[], int n) {\n    for (int i = 0; i < n / 2; i++)\n        if (a[i] != a[n - 1 - i]) return false;\n    return true;\n}\n",
    "explanation": "Mỗi hàm giải quyết một nhiệm vụ nhỏ và được tái sử dụng; duyệt dãy một lượt gọi laNguyenTo, laChinhPhuong, sau đó gọi doiXung. Độ phức tạp O(n*sqrt(max a)).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt56",
    "code": "CPP-56",
    "title": "Nhập vector đến khi gặp số 0",
    "difficulty": "Dễ",
    "topic": "Vector",
    "points": 100,
    "xp": 20,
    "summary": "Đọc các số nguyên vào vector cho đến khi gặp số 0, in số phần tử và tổng.",
    "description": "Đọc các số nguyên từ bàn phím và thêm vào một vector<int> bằng push_back cho đến khi gặp số 0 thì dừng lại (không thêm số 0 vào vector). Sau đó in ra số lượng phần tử của vector và tổng các phần tử trên cùng một dòng, cách nhau đúng một dấu cách. Nếu số đầu tiên nhập vào là 0 thì vector rỗng (0 phần tử, tổng 0).",
    "input": "Một dòng gồm các số nguyên cách nhau bởi dấu cách và kết thúc bằng số 0 (có thể không có số nào trước số 0).",
    "output": "In ra một dòng gồm hai số nguyên: số lượng phần tử của vector và tổng các phần tử, cách nhau một dấu cách.",
    "constraints": [
      "-10^6 <= giá trị mỗi số <= 10^6",
      "Số lượng số đứng trước số 0 không quá 1000"
    ],
    "tests": [
      {
        "input": "5 3 8 0\n",
        "output": "3 16\n",
        "sample": true
      },
      {
        "input": "0\n",
        "output": "0 0\n",
        "sample": true
      }
    ],
    "hints": [
      "Khai báo vector<int> v; và cần có #include <vector>.",
      "Dùng vòng while (cin >> x && x != 0) v.push_back(x); để đọc các số cho đến khi gặp 0.",
      "Tính tổng bằng long long khi duyệt v.size() phần tử, rồi in v.size() và tổng cách nhau một dấu cách."
    ],
    "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo vector<int> v (cần #include <vector>)\n    // TODO: đọc các số nguyên và push_back vào v cho đến khi gặp số 0\n    // TODO: in số phần tử (v.size()) và tổng các phần tử, cách nhau một dấu cách\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> v;\n    int x;\n    while (cin >> x && x != 0) {\n        v.push_back(x);\n    }\n    long long tong = 0;\n    for (int i = 0; i < (int)v.size(); i++) tong += v[i];\n    cout << v.size() << \" \" << tong << \"\\n\";\n    return 0;\n}\n",
    "explanation": "Vector là mảng động nên không cần biết trước số phần tử; push_back thêm phần tử vào cuối vector. Độ phức tạp O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt57",
    "code": "CPP-57",
    "title": "Chèn và xóa phần tử trên vector",
    "difficulty": "Trung bình",
    "topic": "Vector",
    "points": 150,
    "xp": 35,
    "summary": "Thực hiện q thao tác chèn/xóa theo vị trí trên vector và in dãy sau mỗi thao tác.",
    "description": "Cho dãy n số nguyên lưu trong vector<int>. Có q thao tác, mỗi thao tác là một dòng thuộc một trong hai loại: '1 k x' nghĩa là chèn giá trị x vào vị trí k (0 <= k <= số phần tử hiện tại của vector), các phần tử từ vị trí k trở đi dịch sang phải; '2 k' nghĩa là xóa phần tử tại vị trí k (0 <= k < số phần tử hiện tại của vector), các phần tử phía sau dồn sang trái. Sau mỗi thao tác, hãy in dãy hiện tại trên một dòng: các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng; nếu vector rỗng thì in ra EMPTY.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên của dãy ban đầu, cách nhau bởi dấu cách. Dòng 3: số nguyên dương q. q dòng tiếp theo, mỗi dòng là một thao tác dạng '1 k x' hoặc '2 k'.",
    "output": "q dòng, mỗi dòng là dãy hiện tại sau thao tác tương ứng (hoặc EMPTY nếu dãy rỗng).",
    "constraints": [
      "1 <= n <= 100",
      "1 <= q <= 100",
      "0 <= k <= size khi chèn, 0 <= k < size khi xóa; -10^6 <= x, a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "4\n1 2 3 4\n2\n1 1 9\n2 0\n",
        "output": "1 9 2 3 4\n9 2 3 4\n",
        "sample": true
      },
      {
        "input": "3\n10 20 30\n3\n1 3 40\n1 0 5\n2 4\n",
        "output": "10 20 30 40\n5 10 20 30 40\n5 10 20 30\n",
        "sample": true
      }
    ],
    "hints": [
      "Dùng v.insert(v.begin() + k, x) để chèn x vào vị trí k.",
      "Dùng v.erase(v.begin() + k) để xóa phần tử tại vị trí k.",
      "Sau mỗi thao tác: nếu v.empty() thì in EMPTY, ngược lại in các phần tử v[0] đến v[v.size()-1] cách nhau một dấu cách và xuống dòng."
    ],
    "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo vector<int> v (cần #include <vector>), nhập n và push_back n phần tử\n    // TODO: đọc q, với mỗi thao tác dùng insert/erase tương ứng rồi in dãy sau thao tác (EMPTY nếu rỗng)\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> v;\n    for (int i = 0; i < n; i++) {\n        int x;\n        cin >> x;\n        v.push_back(x);\n    }\n    int q;\n    cin >> q;\n    for (int t = 0; t < q; t++) {\n        int loai, k;\n        cin >> loai >> k;\n        if (loai == 1) {\n            int x;\n            cin >> x;\n            v.insert(v.begin() + k, x);\n        } else {\n            v.erase(v.begin() + k);\n        }\n        if (v.empty()) {\n            cout << \"EMPTY\\n\";\n        } else {\n            for (int i = 0; i < (int)v.size(); i++) {\n                if (i > 0) cout << \" \";\n                cout << v[i];\n            }\n            cout << \"\\n\";\n        }\n    }\n    return 0;\n}\n",
    "explanation": "insert/erase làm việc theo vị trí (v.begin() + k) và tự cập nhật kích thước vector; mỗi thao tác tốn O(n).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt58",
    "code": "CPP-58",
    "title": "Lọc số nguyên tố bằng vector",
    "difficulty": "Trung bình",
    "topic": "Vector",
    "points": 150,
    "xp": 35,
    "summary": "Tạo vector mới chỉ gồm các số nguyên tố của dãy và in số lượng, các phần tử.",
    "description": "Cho dãy gồm n số nguyên (có thể có số âm, số 0, số 1). Hãy tạo một vector<int> mới và dùng push_back để thêm vào đó các số nguyên tố của dãy theo đúng thứ tự xuất hiện. In ra số lượng số nguyên tố trên dòng 1 và các số nguyên tố trên dòng 2: các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng; nếu dãy không có số nguyên tố nào thì dòng 1 in 0 và dòng 2 in EMPTY.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách.",
    "output": "Dòng 1: số lượng số nguyên tố. Dòng 2: các số nguyên tố theo thứ tự xuất hiện, cách nhau một dấu cách (không có dấu cách thừa cuối dòng), hoặc EMPTY nếu không có.",
    "constraints": [
      "1 <= n <= 1000",
      "-10^6 <= a[i] <= 10^6"
    ],
    "tests": [
      {
        "input": "7\n4 7 2 9 11 1 13\n",
        "output": "4\n7 2 11 13\n",
        "sample": true
      },
      {
        "input": "5\n1 4 6 8 10\n",
        "output": "0\nEMPTY\n",
        "sample": true
      }
    ],
    "hints": [
      "Viết hàm laNguyenTo(int x): nếu x < 2 trả về false; thử chia x cho i từ 2 đến khi i*i <= x.",
      "Khai báo vector<int> a(n) để chứa dãy và vector<int> nt; rỗng; duyệt dãy, nếu laNguyenTo(a[i]) thì nt.push_back(a[i]).",
      "In nt.size() trên dòng 1; nếu nt.empty() thì in EMPTY trên dòng 2, ngược lại in các phần tử của nt cách nhau một dấu cách."
    ],
    "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo vector<int> chứa dãy (cần #include <vector>), nhập n và n phần tử\n    // TODO: viết hàm kiểm tra số nguyên tố, tạo vector mới chứa các số nguyên tố bằng push_back\n    // TODO: in số lượng trên dòng 1; in dãy số nguyên tố trên dòng 2 (hoặc \"EMPTY\" nếu không có)\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nbool laNguyenTo(int x) {\n    if (x < 2) return false;\n    for (int i = 2; 1LL * i * i <= x; i++)\n        if (x % i == 0) return false;\n    return true;\n}\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    vector<int> nt;\n    for (int i = 0; i < n; i++) {\n        if (laNguyenTo(a[i])) nt.push_back(a[i]);\n    }\n    cout << nt.size() << \"\\n\";\n    if (nt.empty()) {\n        cout << \"EMPTY\\n\";\n    } else {\n        for (int i = 0; i < (int)nt.size(); i++) {\n            if (i > 0) cout << \" \";\n            cout << nt[i];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Duyệt dãy một lượt, mỗi số nguyên tố được push_back vào vector kết quả; độ phức tạp O(n*sqrt(max a)).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt59",
    "code": "CPP-59",
    "title": "Tổng từng hàng của vector hai chiều",
    "difficulty": "Trung bình",
    "topic": "Vector",
    "points": 150,
    "xp": 35,
    "summary": "Lưu các hàng có độ dài khác nhau vào vector<vector<int>> và in tổng mỗi hàng.",
    "description": "Hãy lưu một bảng gồm m hàng vào vector<vector<int>>, mỗi hàng là một vector<int> chứa các số nguyên của hàng đó. Với mỗi hàng i (từ 0 đến m-1), dữ liệu nhập gồm số k_i cho biết hàng có bao nhiêu phần tử, theo sau là k_i số nguyên của hàng. Sau khi nhập xong, hãy in ra tổng các phần tử của từng hàng: mỗi hàng một dòng.",
    "input": "Dòng 1: số nguyên dương m. m dòng tiếp theo: dòng thứ i gồm số nguyên k_i (số phần tử của hàng i) và k_i số nguyên của hàng i, tất cả cách nhau bởi dấu cách.",
    "output": "m dòng, dòng thứ i in tổng các phần tử của hàng thứ i.",
    "constraints": [
      "1 <= m <= 100",
      "1 <= k_i <= 100",
      "-10^4 <= giá trị mỗi số <= 10^4"
    ],
    "tests": [
      {
        "input": "3\n3 1 2 3\n2 4 5\n1 -7\n",
        "output": "6\n9\n-7\n",
        "sample": true
      },
      {
        "input": "2\n4 10 -10 5 5\n3 1 2 3\n",
        "output": "10\n6\n",
        "sample": true
      }
    ],
    "hints": [
      "Khai báo vector<vector<int>> a; (cần #include <vector>).",
      "Với mỗi hàng: tạo một vector<int> hang rỗng, đọc k rồi đọc k số và push_back vào hang; sau đó a.push_back(hang) để thêm hàng vào bảng.",
      "Duyệt từng hàng i của a, cộng các phần tử a[i][j] với j từ 0 đến a[i].size()-1 vào biến tong rồi in tong."
    ],
    "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo vector<vector<int>> (cần #include <vector>), nhập m\n    // TODO: với mỗi hàng: đọc k và k số, push_back vào một vector hàng rồi push_back hàng vào bảng\n    // TODO: tính tổng từng hàng và in mỗi tổng trên một dòng\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int m;\n    cin >> m;\n    vector<vector<int>> a;\n    for (int i = 0; i < m; i++) {\n        int k;\n        cin >> k;\n        vector<int> hang;\n        for (int j = 0; j < k; j++) {\n            int x;\n            cin >> x;\n            hang.push_back(x);\n        }\n        a.push_back(hang);\n    }\n    for (int i = 0; i < m; i++) {\n        long long tong = 0;\n        for (int j = 0; j < (int)a[i].size(); j++) tong += a[i][j];\n        cout << tong << \"\\n\";\n    }\n    return 0;\n}\n",
    "explanation": "Vector của vector cho phép mỗi hàng có số phần tử khác nhau (bảng không đều); mỗi phần tử của vector ngoài là một vector riêng. Độ phức tạp O(tổng số phần tử).",
    "time_limit": 1,
    "memory_limit": 256
  },
  {
    "id": "bt60",
    "code": "CPP-60",
    "title": "Loại trùng, sắp xếp và chèn trên vector",
    "difficulty": "Khó",
    "topic": "Vector",
    "points": 200,
    "xp": 50,
    "summary": "Xóa phần tử trùng khỏi vector, sắp xếp tăng dần và chèn x vào đúng vị trí.",
    "description": "Cho dãy n số nguyên lưu trong vector<int> a và một số nguyên x. Hãy thực hiện lần lượt:\n(1) Xóa khỏi a các phần tử trùng nhau, chỉ giữ lại lần xuất hiện đầu tiên của mỗi giá trị (dùng erase), rồi in a.\n(2) Sắp xếp a theo thứ tự tăng dần rồi in a.\n(3) Nếu x chưa xuất hiện trong a, chèn x vào vị trí thích hợp để a vẫn tăng dần (dùng insert); nếu x đã có trong a thì giữ nguyên a. In ra a sau bước này.\nMỗi dãy in trên một dòng, các số cách nhau đúng một dấu cách, không có dấu cách thừa cuối dòng.",
    "input": "Dòng 1: số nguyên dương n. Dòng 2: n số nguyên cách nhau bởi dấu cách. Dòng 3: số nguyên x.",
    "output": "Ba dòng: dòng 1 là dãy sau bước (1), dòng 2 là dãy sau bước (2), dòng 3 là dãy sau bước (3). Các số trên cùng dòng cách nhau một dấu cách, không có dấu cách thừa cuối dòng.",
    "constraints": [
      "1 <= n <= 1000",
      "-10^6 <= a[i], x <= 10^6"
    ],
    "tests": [
      {
        "input": "5\n3 1 3 2 1\n4\n",
        "output": "3 1 2\n1 2 3\n1 2 3 4\n",
        "sample": true
      },
      {
        "input": "4\n5 5 5 5\n5\n",
        "output": "5\n5\n5\n",
        "sample": true
      }
    ],
    "hints": [
      "Bước (1): với mỗi i, duyệt j từ cuối vector về i+1, nếu a[j] == a[i] thì a.erase(a.begin() + j).",
      "Bước (2): sắp xếp a tăng dần (có thể dùng nổi bọt hoặc sắp xếp chèn trực tiếp trên vector).",
      "Bước (3): nếu x chưa có trong a, tìm vị trí pos đầu tiên mà a[pos] lớn hơn x (hoặc pos = a.size() nếu không có) rồi a.insert(a.begin() + pos, x)."
    ],
    "starter": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    // TODO: khai báo vector<int> a (cần #include <vector>), nhập n, push_back n phần tử và đọc x\n    // TODO: bước 1: xóa phần tử trùng (erase) rồi in dãy\n    // TODO: bước 2: sắp xếp tăng dần rồi in dãy; bước 3: nếu x chưa có thì insert x đúng vị trí rồi in dãy\n    return 0;\n}\n",
    "solution": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid inVector(const vector<int> &v) {\n    for (int i = 0; i < (int)v.size(); i++) {\n        if (i > 0) cout << \" \";\n        cout << v[i];\n    }\n    cout << \"\\n\";\n}\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a;\n    for (int i = 0; i < n; i++) {\n        int x;\n        cin >> x;\n        a.push_back(x);\n    }\n    int x;\n    cin >> x;\n    // Buoc 1: xoa phan tu trung, chi giu lan xuat hien dau tien\n    for (int i = 0; i < (int)a.size(); i++) {\n        for (int j = (int)a.size() - 1; j > i; j--) {\n            if (a[j] == a[i]) {\n                a.erase(a.begin() + j);\n            }\n        }\n    }\n    inVector(a);\n    // Buoc 2: sap xep tang dan (noi bot)\n    for (int i = 0; i < (int)a.size() - 1; i++) {\n        for (int j = 0; j < (int)a.size() - i - 1; j++) {\n            if (a[j] > a[j + 1]) {\n                int tmp = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = tmp;\n            }\n        }\n    }\n    inVector(a);\n    // Buoc 3: chen x neu x chua co trong a\n    bool daCo = false;\n    for (int i = 0; i < (int)a.size(); i++) {\n        if (a[i] == x) {\n            daCo = true;\n            break;\n        }\n    }\n    if (!daCo) {\n        int pos = 0;\n        while (pos < (int)a.size() && a[pos] < x) pos++;\n        a.insert(a.begin() + pos, x);\n    }\n    inVector(a);\n    return 0;\n}\n",
    "explanation": "Kết hợp erase (xóa phần tử trùng, giữ lần xuất hiện đầu tiên), sắp xếp nổi bọt và insert (chèn đúng vị trí) trên vector; kích thước vector tự cập nhật sau mỗi thao tác. Độ phức tạp O(n^2).",
    "time_limit": 1,
    "memory_limit": 256
  }
]);

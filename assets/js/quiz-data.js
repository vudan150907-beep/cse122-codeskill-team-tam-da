/* ==========================================================================
   CODESKILL · CSE122 — Ngân hàng 18 câu hỏi Quiz (Trộn nhiều ngôn ngữ)
   ========================================================================== */

window.CODESKILL_QUIZ_DATA = [
  {
    id: 1,
    lang: "Python",
    topic: "Cú pháp & Kiểu dữ liệu",
    difficulty: "Dễ",
    question: "Đoạn code Python sau in ra kết quả gì?",
    code: `a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))`,
    options: ["3", "4", "Lỗi TypeError", "None"],
    answer: 1,
    hint: "Trong Python, phép gán `b = a` với list có tạo bản sao mới không?",
    explain: "Không! `b = a` chỉ gán thêm một tham chiếu cùng trỏ tới một list trong bộ nhớ. Khi `b.append(4)`, list gốc cũng dài thêm 1 nên `len(a)` là 4."
  },
  {
    id: 2,
    lang: "JavaScript",
    topic: "Ép kiểu 'ma thuật'",
    difficulty: "Dễ",
    question: "Biểu thức JavaScript dưới đây trả về giá trị nào?",
    code: `console.log("5" + 3, "5" - 3);`,
    options: [`"53" 2`, `8 2`, `"53" "53"`, `NaN NaN`],
    answer: 0,
    hint: "Toán tử `+` ưu tiên nối chuỗi, còn `-` chỉ dành cho phép toán số học.",
    explain: "Với `+`, JS thấy chuỗi \"5\" nên nối thành \"53\". Với `-`, JS tự ép \"5\" sang số 5 rồi tính 5 - 3 = 2."
  },
  {
    id: 3,
    lang: "C/C++",
    topic: "Vòng lặp & Toán tử",
    difficulty: "Trung bình",
    question: "Giá trị được in ra của chương trình C sau là gì?",
    code: `int x = 5;\nint y = x++ + ++x;\nprintf("%d", y);`,
    options: ["10", "11", "12", "13"],
    answer: 2,
    hint: "`x++` dùng trước tăng sau, `++x` tăng trước dùng sau.",
    explain: "Ở đây `x++` lấy 5 rồi tăng x lên 6; tiếp theo `++x` tăng x lên 7 rồi lấy 7. Tổng 5 + 7 = 12 (lưu ý: thực tế nên tránh viết kiểu này trong code sản phẩm vì undefined behavior trong C chuẩn cũ)."
  },
  {
    id: 4,
    lang: "SQL / Web",
    topic: "Truy vấn SQL",
    difficulty: "Dễ",
    question: "Trong SQL, mệnh đề nào dùng để lọc kết quả SAU KHI đã gom nhóm với GROUP BY?",
    code: `SELECT lop, COUNT(*) AS si_so\nFROM sinh_vien\nGROUP BY lop\n??? COUNT(*) >= 30;`,
    options: ["WHERE", "HAVING", "FILTER", "ORDER BY"],
    answer: 1,
    hint: "`WHERE` lọc từng dòng trước khi gom nhóm.",
    explain: "`HAVING` sinh ra để đặt điều kiện trên các hàm tổng hợp (`COUNT`, `SUM`, `AVG`...) sau khi `GROUP BY` đã chạy."
  },
  {
    id: 5,
    lang: "Python",
    topic: "List Slicing",
    difficulty: "Dễ",
    question: "Cách nào nhanh nhất để đảo ngược một chuỗi `s` trong Python?",
    code: `s = "CSE122"\n# Kết quả mong muốn: "221ESC"`,
    options: ["s.reverse()", "s[::-1]", "s[-1:0]", "reverse(s)"],
    answer: 1,
    hint: "Slicing có cú pháp `[start:stop:step]`. Step âm sẽ đi ngược.",
    explain: "`s[::-1]` duyệt toàn bộ chuỗi với bước nhảy `-1`, trả về bản đảo ngược cực gọn và không làm thay đổi chuỗi gốc (chuỗi là immutable)."
  },
  {
    id: 6,
    lang: "JavaScript",
    topic: "So sánh nghiêm ngặt",
    difficulty: "Dễ",
    question: "Kết quả của hai phép so sánh sau là gì?",
    code: `console.log(0 == false, 0 === false);`,
    options: ["true true", "false false", "true false", "false true"],
    answer: 2,
    hint: "`===` kiểm tra cả giá trị lẫn kiểu dữ liệu.",
    explain: "`0 == false` tự ép kiểu nên bằng `true`. Còn `0 === false` khác kiểu (number vs boolean) nên trả về `false`. Luôn ưu tiên `===`!"
  },
  {
    id: 7,
    lang: "C/C++",
    topic: "Con trỏ & Mảng",
    difficulty: "Trung bình",
    question: "Giả sử `arr` là mảng `int arr[] = {10, 20, 30, 40};`. Biểu thức `*(arr + 2)` cho ra giá trị nào?",
    code: `int arr[] = {10, 20, 30, 40};\nprintf("%d", *(arr + 2));`,
    options: ["10", "20", "30", "Địa chỉ bộ nhớ"],
    answer: 2,
    hint: "Tên mảng trỏ vào phần tử đầu tiên (chỉ số 0).",
    explain: "`arr + 2` dịch con trỏ tới phần tử chỉ số 2 (tức là `arr[2]`), và dấu `*` giải tham chiếu lấy giá trị `30`."
  },
  {
    id: 8,
    lang: "SQL / Web",
    topic: "HTTP Status",
    difficulty: "Dễ",
    question: "Khi bạn gọi API lấy thông tin bài tập không tồn tại trên server, mã trạng thái HTTP nào chuẩn nhất?",
    code: `GET /api/bai-tap/99999  -->  ???`,
    options: ["200 OK", "301 Moved Permanently", "404 Not Found", "500 Internal Server Error"],
    answer: 2,
    hint: "Nhóm 4xx là lỗi phía client / tài nguyên không tồn tại.",
    explain: "`404 Not Found` báo hiệu server hoạt động bình thường nhưng không tìm thấy tài nguyên được yêu cầu."
  },
  {
    id: 9,
    lang: "Python",
    topic: "Dictionary & Hàm",
    difficulty: "Trung bình",
    question: "Hàm sau in ra gì nếu gọi `them(1)` rồi gọi tiếp `them(2)`?",
    code: `def them(x, ds=[]):\n    ds.append(x)\n    return ds\n\nthem(1)\nprint(them(2))`,
    options: ["[2]", "[1, 2]", "[1]", "Lỗi SyntaxError"],
    answer: 1,
    hint: "Tham số mặc định kiểu mutable (`[]`) trong Python chỉ được tạo MỘT lần.",
    explain: "Đây là 'cái bẫy' nổi tiếng nhất Python! Danh sách mặc định `ds=[]` được giữ lại giữa các lần gọi hàm, nên kết quả là `[1, 2]`. Cách sửa chuẩn là dùng `ds=None`."
  },
  {
    id: 10,
    lang: "JavaScript",
    topic: "Array Methods",
    difficulty: "Trung bình",
    question: "Mảng `kq` chứa gì sau khi chạy đoạn code dưới đây?",
    code: `const nums = [1, 2, 3, 4];\nconst kq = nums.filter(n => n % 2 === 0).map(n => n * 10);`,
    options: ["[10, 30]", "[20, 40]", "[2, 4]", "[10, 20, 30, 40]"],
    answer: 1,
    hint: "`filter` giữ lại phần tử thỏa điều kiện, `map` biến đổi từng phần tử.",
    explain: "Bước `filter` giữ số chẵn `[2, 4]`. Bước `map` nhân mỗi số với 10 → kết quả `[20, 40]`."
  },
  {
    id: 11,
    lang: "C/C++",
    topic: "Đệ quy",
    difficulty: "Trung bình",
    question: "Mọi hàm đệ quy bắt buộc phải có thành phần nào để không bị tràn ngăn xếp (Stack Overflow)?",
    code: `int gt(int n) {\n  if (n <= 1) return 1; // <--- ?\n  return n * gt(n - 1);\n}`,
    options: ["Biến toàn cục", "Điều kiện dừng (base case)", "Vòng lặp for", "Câu lệnh switch"],
    answer: 1,
    hint: "Nếu không có dòng `if (n <= 1) return 1;` thì chuyện gì xảy ra?",
    explain: "Điều kiện dừng (base case) kết thúc chuỗi gọi đệ quy. Thiếu nó, hàm tự gọi vô hạn và gây lỗi Stack Overflow."
  },
  {
    id: 12,
    lang: "SQL / Web",
    topic: "CSS Layout",
    difficulty: "Dễ",
    question: "Thuộc tính CSS nào giúp căn giữa một phần tử con theo CẢ chiều ngang và dọc trong container dùng Flexbox?",
    code: `.box {\n  display: flex;\n  /* chọn cặp thuộc tính */\n}`,
    options: [
      "text-align: center; vertical-align: middle;",
      "justify-content: center; align-items: center;",
      "float: center; position: middle;",
      "margin: center;"
    ],
    answer: 1,
    hint: "Một thuộc tính cho trục chính (main axis), một thuộc tính cho trục phụ (cross axis).",
    explain: "`justify-content: center` căn giữa theo trục ngang (main axis mặc định) và `align-items: center` căn giữa theo trục dọc (cross axis)."
  },
  {
    id: 13,
    lang: "Python",
    topic: "Thuật toán & Độ phức tạp",
    difficulty: "Trung bình",
    question: "Độ phức tạp thời gian của thuật toán Tìm kiếm nhị phân (Binary Search) trên mảng đã sắp xếp gồm `n` phần tử là bao nhiêu?",
    code: `# Mỗi bước loại bỏ đúng 1 nửa không gian tìm kiếm`,
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1,
    hint: "Với 1.000.000 phần tử đã sắp xếp, chỉ cần khoảng 20 bước so sánh!",
    explain: "Vì mỗi bước chia đôi mảng còn lại, số bước tối đa tỉ lệ với `log₂(n)` → độ phức tạp `O(log n)`."
  },
  {
    id: 14,
    lang: "JavaScript",
    topic: "Scope & Loop",
    difficulty: "Khó",
    question: "Đoạn code sau in ra gì trên Console?",
    code: `for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}`,
    options: ["0 1 2", "3 3 3", "0 0 0", "2 2 2"],
    answer: 1,
    hint: "`var` có function-scope, khác với `let` có block-scope.",
    explain: "Khi các `setTimeout` kịp chạy, vòng lặp đã kết thúc và biến `var i` dùng chung đã có giá trị `3`. Muốn in `0 1 2`, hãy đổi `var` thành `let`."
  },
  {
    id: 15,
    lang: "C/C++",
    topic: "Cấu trúc dữ liệu",
    difficulty: "Dễ",
    question: "Cấu trúc dữ liệu nào hoạt động theo nguyên tắc LIFO (Vào sau — Ra trước)?",
    code: `push(1) -> push(2) -> push(3) -> pop() == 3`,
    options: ["Queue (Hàng đợi)", "Stack (Ngăn xếp)", "Hash Map", "Array (Mảng tĩnh)"],
    answer: 1,
    hint: "Giống chồng đĩa: cái đĩa đặt lên sau cùng sẽ được lấy ra đầu tiên.",
    explain: "Stack hoạt động theo LIFO (Last In, First Out). Ngược lại, Queue hoạt động theo FIFO (First In, First Out)."
  },
  {
    id: 16,
    lang: "SQL / Web",
    topic: "LocalStorage & Trình duyệt",
    difficulty: "Dễ",
    question: "Khi muốn lưu một mảng hoặc object JS vào `localStorage`, ta cần dùng hàm nào trước?",
    code: `const progress = { solved: [1, 3], xp: 250 };\nlocalStorage.setItem("cs_user", ???(progress));`,
    options: ["JSON.parse", "JSON.stringify", "Object.keys", "toString"],
    answer: 1,
    hint: "`localStorage` chỉ lưu được dữ liệu dạng chuỗi (string).",
    explain: "`JSON.stringify()` chuyển object/mảng sang chuỗi JSON để lưu; khi đọc ra dùng `JSON.parse()` để chuyển ngược lại."
  },
  {
    id: 17,
    lang: "Python",
    topic: "Set & Logic",
    difficulty: "Trung bình",
    question: "Kết quả của `print(len(set([1, 2, 2, 3, 3, 3])))` là gì?",
    code: `nums = [1, 2, 2, 3, 3, 3]\nprint(len(set(nums)))`,
    options: ["6", "3", "2", "1"],
    answer: 1,
    hint: "`set` là tập hợp — không chứa phần tử trùng lặp.",
    explain: "`set(nums)` chỉ giữ lại các giá trị duy nhất `{1, 2, 3}`, do đó `len(...)` trả về `3`."
  },
  {
    id: 18,
    lang: "JavaScript",
    topic: "Bắt bug thực tế",
    difficulty: "Khó",
    question: "Hàm kiểm tra số nguyên tố dưới đây có một bug ẩn. Nó trả về sai với input nào?",
    code: `function isPrime(n) {\n  if (n < 2) return false;\n  for (let i = 2; i < Math.sqrt(n); i++) {\n    if (n % i === 0) return false;\n  }\n  return true;\n}`,
    options: ["n = 1", "n = 7", "n = 9", "n = 11"],
    answer: 2,
    hint: "Để ý dấu `<` thay vì `<=` khi lặp tới `Math.sqrt(n)`!",
    explain: "Với `n = 9`, `Math.sqrt(9) = 3`. Vì vòng lặp dùng `i < 3` nên không kiểm tra ước `3`, dẫn tới kết luận sai là 9 là số nguyên tố! Phải sửa thành `i <= Math.sqrt(n)`."
  }
];

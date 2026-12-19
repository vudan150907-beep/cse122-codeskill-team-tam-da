/* ==========================================================================
   CODESKILL · CSE122 — Ngân hàng 8 Bài tập lập trình
   Có: Bộ test mẫu + test ẩn, gợi ý từng bước, lời giải tham khảo (JS & Python)
   ========================================================================== */

window.CODESKILL_BAITAP_DATA = [
  {
    id: 1,
    code: "01",
    title: "Tổng năng lượng chẵn",
    difficulty: "Dễ",
    topic: "Mảng",
    xp: 100,
    fnName: "tongChan",
    summary: "Lọc các viên năng lượng có chỉ số chẵn và tính tổng để nạp pin cho trạm vũ trụ.",
    story: "Hệ thống phòng thủ CSE122 nhận về một mảng các chỉ số năng lượng nguyên `nums`. Chỉ những số **chẵn** (chia hết cho 2) mới ổn định để nạp pin. Hãy viết hàm `tongChan(nums)` trả về tổng của tất cả các số chẵn trong mảng (nếu không có số chẵn nào, trả về `0`).",
    constraints: [
      "0 ≤ nums.length ≤ 10⁴",
      "-10⁴ ≤ nums[i] ≤ 10⁴",
      "Chú ý: số 0 và số âm chẵn (như -4) vẫn được tính là số chẵn."
    ],
    samples: [
      { args: [[1, 2, 3, 4, 5, 6]], expected: 12, note: "2 + 4 + 6 = 12" },
      { args: [[1, 3, 5]], expected: 0, note: "Không có số chẵn" },
      { args: [[-4, 7, 10]], expected: 6, note: "-4 + 10 = 6" }
    ],
    hiddenTests: [
      { args: [[]], expected: 0 },
      { args: [[0, 2, -2, 8]], expected: 8 }
    ],
    hints: [
      "Dùng một biến `sum = 0` rồi duyệt từng phần tử `x` trong `nums`.",
      "Kiểm tra `x % 2 === 0` thì cộng `x` vào `sum`."
    ],
    starterJS: `function tongChan(nums) {\n  // Viết code của bạn ở đây\n  \n}`,
    starterPY: `def tong_chan(nums):\n    # Code Python tham khảo\n    return sum(x for x in nums if x % 2 == 0)`,
    solutionJS: `function tongChan(nums) {\n  return nums.reduce((sum, x) => (x % 2 === 0 ? sum + x : sum), 0);\n}`,
    solutionPY: `def tong_chan(nums):\n    return sum(x for x in nums if x % 2 == 0)`
  },
  {
    id: 2,
    code: "02",
    title: "Đếm nguyên âm bí mật",
    difficulty: "Dễ",
    topic: "Chuỗi",
    xp: 100,
    fnName: "demNguyenAm",
    summary: "Giải mã thông điệp bằng cách đếm số ký tự nguyên âm tiếng Anh (a, e, i, o, u).",
    story: "Mật thư gửi về phòng lab chỉ mã hóa độ dài chìa khóa bằng tổng số nguyên âm tiếng Anh (`a, e, i, o, u`) không phân biệt hoa thường. Hãy viết hàm `demNguyenAm(str)` trả về số lượng nguyên âm trong chuỗi `str`.",
    constraints: [
      "0 ≤ str.length ≤ 10⁴",
      "Không phân biệt chữ hoa / chữ thường (`A` và `a` đều tính là 1)."
    ],
    samples: [
      { args: ["CodeSkill"], expected: 3, note: "o, e, i" },
      { args: ["CSE122"], expected: 1, note: "Chỉ có E" },
      { args: ["AEIOU"], expected: 5, note: "Cả 5 ký tự đều là nguyên âm" }
    ],
    hiddenTests: [
      { args: [""], expected: 0 },
      { args: ["rhythm"], expected: 0 },
      { args: ["Hello World!"], expected: 3 }
    ],
    hints: [
      "Chuyển toàn bộ chuỗi sang chữ thường bằng `.toLowerCase()` để khỏi phải check chữ hoa.",
      "Dùng một chuỗi hoặc Set `vowels = new Set(['a','e','i','o','u'])`."
    ],
    starterJS: `function demNguyenAm(str) {\n  // Viết code của bạn ở đây\n  \n}`,
    starterPY: `def dem_nguyen_am(s):\n    return sum(1 for ch in s.lower() if ch in "aeiou")`,
    solutionJS: `function demNguyenAm(str) {\n  const vowels = new Set(["a", "e", "i", "o", "u"]);\n  let count = 0;\n  for (const ch of str.toLowerCase()) {\n    if (vowels.has(ch)) count++;\n  }\n  return count;\n}`,
    solutionPY: `def dem_nguyen_am(s):\n    return sum(1 for ch in s.lower() if ch in "aeiou")`
  },
  {
    id: 3,
    code: "03",
    title: "Kiểm tra chuỗi đối xứng",
    difficulty: "Dễ",
    topic: "Chuỗi",
    xp: 120,
    fnName: "laPalindrome",
    summary: "Phát hiện mã PIN đọc xuôi hay đọc ngược đều giống hệt nhau (Palindrome).",
    story: "Để mở khóa cửa kho báu số, mật khẩu phải là chuỗi **đối xứng (Palindrome)** sau khi bỏ qua khoảng trắng và không phân biệt hoa thường. Hãy viết hàm `laPalindrome(str)` trả về `true` hoặc `false`.",
    constraints: [
      "Chỉ giữ lại ký tự chữ và số (`a-z`, `0-9`) sau khi chuyển chữ thường.",
      "Ví dụ: \"Race Car\" sau khi chuẩn hóa thành \"racecar\" → `true`."
    ],
    samples: [
      { args: ["madam"], expected: true, note: "Đọc ngược vẫn là madam" },
      { args: ["Race Car"], expected: true, note: "Bỏ dấu cách & hoa thường" },
      { args: ["codeskill"], expected: false, note: "Đọc ngược khác gốc" }
    ],
    hiddenTests: [
      { args: ["A man a plan a canal Panama"], expected: true },
      { args: ["12321"], expected: true },
      { args: ["12345"], expected: false }
    ],
    hints: [
      "Chuẩn hóa chuỗi: `str.toLowerCase().replace(/[^a-z0-9]/g, '')`.",
      "So sánh chuỗi đã chuẩn hóa với phiên bản đảo ngược `clean.split('').reverse().join('')`."
    ],
    starterJS: `function laPalindrome(str) {\n  // Viết code của bạn ở đây\n  \n}`,
    starterPY: `def la_palindrome(s):\n    clean = "".join(c.lower() for c in s if c.isalnum())\n    return clean == clean[::-1]`,
    solutionJS: `function laPalindrome(str) {\n  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return clean === clean.split("").reverse().join("");\n}`,
    solutionPY: `def la_palindrome(s):\n    clean = "".join(c.lower() for c in s if c.isalnum())\n    return clean == clean[::-1]`
  },
  {
    id: 4,
    code: "04",
    title: "Tìm số lớn thứ hai",
    difficulty: "Trung bình",
    topic: "Mảng",
    xp: 150,
    fnName: "lonThuHai",
    summary: "Xếp hạng á quân trong bảng điểm mà không bị đánh lừa bởi điểm đồng hạng.",
    story: "Trong bảng điểm thi đấu, có thể nhiều người cùng đạt điểm cao nhất. Hãy viết hàm `lonThuHai(nums)` tìm **giá trị lớn thứ hai khác biệt** trong mảng. Nếu không tồn tại (mảng dưới 2 giá trị khác nhau), trả về `null`.",
    constraints: [
      "Không sắp xếp kiểu mất công nếu có thể duyệt 1 vòng O(n)!",
      "Ví dụ `[10, 10, 8]` phải trả về `8`, không phải `10`."
    ],
    samples: [
      { args: [[3, 9, 1, 7, 9]], expected: 7, note: "Lớn nhất là 9, lớn nhì khác biệt là 7" },
      { args: [[5, 5, 5]], expected: null, note: "Không có giá trị lớn nhì" },
      { args: [[-10, -3, -7]], expected: -7, note: "Chú ý mảng toàn số âm" }
    ],
    hiddenTests: [
      { args: [[42]], expected: null },
      { args: [[1, 2]], expected: 1 },
      { args: [[100, 50, 75, 100, 75]], expected: 75 }
    ],
    hints: [
      "Cách gọn: loại trùng bằng `new Set(nums)`, chuyển thành mảng rồi sort giảm dần.",
      "Hoặc cách tối ưu O(n): giữ 2 biến `first = -Infinity` và `second = -Infinity`."
    ],
    starterJS: `function lonThuHai(nums) {\n  // Viết code của bạn ở đây\n  \n}`,
    starterPY: `def lon_thu_hai(nums):\n    uniq = sorted(set(nums), reverse=True)\n    return uniq[1] if len(uniq) >= 2 else None`,
    solutionJS: `function lonThuHai(nums) {\n  let first = -Infinity;\n  let second = -Infinity;\n  for (const n of nums) {\n    if (n > first) {\n      second = first;\n      first = n;\n    } else if (n > second && n < first) {\n      second = n;\n    }\n  }\n  return second === -Infinity ? null : second;\n}`,
    solutionPY: `def lon_thu_hai(nums):\n    uniq = sorted(set(nums), reverse=True)\n    return uniq[1] if len(uniq) >= 2 else None`
  },
  {
    id: 5,
    code: "05",
    title: "Kiểm tra số nguyên tố",
    difficulty: "Trung bình",
    topic: "Số học",
    xp: 150,
    fnName: "laSoNguyenTo",
    summary: "Phiên bản chuẩn xác không dính bug kinh điển `i < Math.sqrt(n)`!",
    story: "Sau câu Quiz bắt bug, đến lượt bạn tự tay viết hàm `laSoNguyenTo(n)` chuẩn xác 100%. Trả về `true` nếu `n` là số nguyên tố, ngược lại trả về `false`.",
    constraints: [
      "Số nguyên tố là số nguyên ≥ 2 chỉ chia hết cho 1 và chính nó.",
      "Nhớ kiểm tra đến `i <= Math.sqrt(n)`!"
    ],
    samples: [
      { args: [2], expected: true, note: "Số nguyên tố chẵn duy nhất" },
      { args: [9], expected: false, note: "9 = 3 × 3" },
      { args: [17], expected: true, note: "Chỉ chia hết cho 1 và 17" }
    ],
    hiddenTests: [
      { args: [1], expected: false },
      { args: [0], expected: false },
      { args: [25], expected: false },
      { args: [97], expected: true }
    ],
    hints: [
      "Nếu `n < 2` trả về `false` ngay.",
      "Duyệt `i` từ `2` tới `Math.sqrt(n)` (nhớ dùng `<=`)."
    ],
    starterJS: `function laSoNguyenTo(n) {\n  // Viết code của bạn ở đây\n  \n}`,
    starterPY: `import math\n\ndef la_so_nguyen_to(n):\n    if n < 2:\n        return False\n    for i in range(2, int(math.sqrt(n)) + 1):\n        if n % i == 0:\n            return False\n    return True`,
    solutionJS: `function laSoNguyenTo(n) {\n  if (n < 2) return false;\n  for (let i = 2; i <= Math.sqrt(n); i++) {\n    if (n % i === 0) return false;\n  }\n  return true;\n}`,
    solutionPY: `import math\n\ndef la_so_nguyen_to(n):\n    if n < 2:\n        return False\n    for i in range(2, int(math.sqrt(n)) + 1):\n        if n % i == 0:\n            return False\n    return True`
  },
  {
    id: 6,
    code: "06",
    title: "Cặp số đích (Two Sum)",
    difficulty: "Trung bình",
    topic: "Thuật toán",
    xp: 180,
    fnName: "twoSum",
    summary: "Bài toán phỏng vấn kinh điển — tìm 2 chỉ số có tổng đúng bằng `target`.",
    story: "Mọi coder đều phải vượt qua ải này ít nhất một lần! Cho mảng số nguyên `nums` và số đích `target`, hãy trả về mảng gồm **2 chỉ số** `[i, j]` (`i < j`) sao cho `nums[i] + nums[j] === target`. Đảm bảo luôn có đúng 1 đáp án.",
    constraints: [
      "2 ≤ nums.length ≤ 10⁴",
      "Không dùng cùng một phần tử 2 lần."
    ],
    samples: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1], note: "2 + 7 = 9" },
      { args: [[3, 2, 4], 6], expected: [1, 2], note: "2 + 4 = 6" },
      { args: [[3, 3], 6], expected: [0, 1], note: "3 + 3 = 6" }
    ],
    hiddenTests: [
      { args: [[1, 5, 8, 12], 13], expected: [0, 3] },
      { args: [[-3, 4, 3, 90], 0], expected: [0, 2] }
    ],
    hints: [
      "Cách cơ bản O(n²): dùng 2 vòng lặp lồng nhau.",
      "Cách pro O(n): dùng `Map` lưu `{ giá_trị: chỉ_số }` và kiểm tra xem `target - nums[i]` đã xuất hiện chưa."
    ],
    starterJS: `function twoSum(nums, target) {\n  // Viết code của bạn ở đây\n  \n}`,
    starterPY: `def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return [seen[need], i]\n        seen[x] = i`,
    solutionJS: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}`,
    solutionPY: `def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return [seen[need], i]\n        seen[x] = i`
  },
  {
    id: 7,
    code: "07",
    title: "Ngoặc hợp lệ (Stack)",
    difficulty: "Khó",
    topic: "Logic",
    xp: 220,
    fnName: "ngoacHopLe",
    summary: "Xây bộ kiểm tra cú pháp dấu ngoặc `()[]{}` bằng cấu trúc Stack.",
    story: "Trình biên dịch mini của bạn cần xác minh một chuỗi dấu ngoặc gồm `()`, `[]`, `{}` có được đóng đúng thứ tự hay không. Hãy viết hàm `ngoacHopLe(s)` trả về `true` nếu hợp lệ, `false` nếu sai.",
    constraints: [
      "Mỗi ngoặc đóng phải khớp với ngoặc mở cùng loại ở đỉnh Stack.",
      "Chuỗi rỗng `\"\"` được coi là hợp lệ (`true`)."
    ],
    samples: [
      { args: ["()[]{}"], expected: true, note: "Tất cả cặp ngoặc đều khớp" },
      { args: ["([{}])"], expected: true, note: "Lồng nhau đúng thứ tự" },
      { args: ["(]"], expected: false, note: "Đóng sai loại ngoặc" }
    ],
    hiddenTests: [
      { args: [""], expected: true },
      { args: ["((("], expected: false },
      { args: ["{[}]"], expected: false },
      { args: ["{[()]}"], expected: true }
    ],
    hints: [
      "Tạo một mảng `stack = []` và map đối chiếu `pairs = { ')': '(', ']': '[', '}': '{' }`.",
      "Gặp ngoặc mở thì `push`, gặp ngoặc đóng thì kiểm tra `stack.pop() === pairs[ch]`."
    ],
    starterJS: `function ngoacHopLe(s) {\n  // Viết code của bạn ở đây\n  \n}`,
    starterPY: `def ngoac_hop_le(s):\n    stack = []\n    pairs = {')': '(', ']': '[', '}': '{'}\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return len(stack) == 0`,
    solutionJS: `function ngoacHopLe(s) {\n  const stack = [];\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  for (const ch of s) {\n    if (ch in pairs) {\n      if (stack.pop() !== pairs[ch]) return false;\n    } else {\n      stack.push(ch);\n    }\n  }\n  return stack.length === 0;\n}`,
    solutionPY: `def ngoac_hop_le(s):\n    stack = []\n    pairs = {')': '(', ']': '[', '}': '{'}\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return len(stack) == 0`
  },
  {
    id: 8,
    code: "08",
    title: "Tìm kiếm nhị phân (Binary Search)",
    difficulty: "Khó",
    topic: "Thuật toán",
    xp: 250,
    fnName: "binarySearch",
    summary: "Chinh phục tốc độ `O(log n)` để tìm phần tử trong mảng đã sắp xếp tăng dần.",
    story: "Máy chủ có danh sách mã ID đã **sắp xếp tăng dần**. Hãy viết hàm `binarySearch(nums, target)` trả về **chỉ số** của `target` trong mảng; nếu không tìm thấy, trả về `-1`.",
    constraints: [
      "Mảng `nums` đã được sắp xếp tăng dần và không trùng lặp.",
      "Độ phức tạp mục tiêu: `O(log n)`."
    ],
    samples: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4, note: "nums[4] === 9" },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1, note: "Không có 2 trong mảng" },
      { args: [[5], 5], expected: 0, note: "Mảng 1 phần tử" }
    ],
    hiddenTests: [
      { args: [[], 10], expected: -1 },
      { args: [[1, 3, 5, 7, 9, 11, 13], 1], expected: 0 },
      { args: [[1, 3, 5, 7, 9, 11, 13], 13], expected: 6 }
    ],
    hints: [
      "Đặt `left = 0`, `right = nums.length - 1`.",
      "Trong khi `left <= right`, tính `mid = Math.floor((left + right) / 2)` rồi thu hẹp một nửa."
    ],
    starterJS: `function binarySearch(nums, target) {\n  // Viết code của bạn ở đây\n  \n}`,
    starterPY: `def binary_search(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1`,
    solutionJS: `function binarySearch(nums, target) {\n  let left = 0;\n  let right = nums.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}`,
    solutionPY: `def binary_search(nums, target):\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return mid\n        elif nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1`
  }
];

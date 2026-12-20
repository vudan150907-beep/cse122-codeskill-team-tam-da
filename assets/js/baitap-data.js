/* ==========================================================================
   CODESKILL · CSE122 — Ngân hàng 16 Bài tập lập trình
   • Phần 1: 10 bài C++ trọng tâm (01–10: Dễ → Trung bình → Khó)
   • Phần 2:  3 bài Java mở rộng (11–13: Dễ → Trung bình → Khó)
   • Phần 3:  3 bài Python mở rộng (14–16: Dễ → Trung bình → Khó)
   Mỗi bài đều có code mẫu & lời giải cho cả 3 ngôn ngữ: C++ / Java / Python
   ========================================================================== */

window.CODESKILL_BAITAP_DATA = [
  /* ========================================================================
     PHẦN 1 · TRỌNG TÂM C++ (10 BÀI)
     ======================================================================== */
  {
    id: 1,
    code: "01",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Tổng năng lượng chẵn",
    difficulty: "Dễ",
    topic: "Mảng",
    xp: 100,
    fnName: "tongChan",
    summary: "Dùng vòng lặp & vector<int> trong C++ để lọc các số chẵn và tính tổng.",
    story: "Hệ thống phòng thủ CSE122 nhận về một mảng các chỉ số năng lượng nguyên `nums`. Chỉ những số **chẵn** (chia hết cho 2) mới ổn định để nạp pin. Hãy viết hàm C++ `int tongChan(const vector<int>& nums)` trả về tổng tất cả các số chẵn (không có số chẵn thì trả về `0`).",
    constraints: [
      "0 ≤ n ≤ 10⁴",
      "-10⁴ ≤ nums[i] ≤ 10⁴",
      "Chú ý: số 0 và số âm chẵn (như -4) vẫn được tính là số chẵn."
    ],
    samples: [
      { input: "6\n1 2 3 4 5 6", expected: "12", note: "2 + 4 + 6 = 12" },
      { input: "3\n1 3 5", expected: "0", note: "Không có số chẵn" },
      { input: "3\n-4 7 10", expected: "6", note: "-4 + 10 = 6" }
    ],
    hiddenTests: [
      { input: "0", expected: "0" },
      { input: "4\n0 2 -2 8", expected: "8" }
    ],
    hints: [
      "Khai báo `int sum = 0;` và duyệt `for (int x : nums)`.",
      "Kiểm tra `if (x % 2 == 0) sum += x;`."
    ],
    starterCPP: `#include <iostream>
#include <vector>
using namespace std;

int tongChan(const vector<int>& nums) {
    int sum = 0;
    // Viết code C++ ở đây
    return sum;
}

int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << tongChan(nums) << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static int tongChan(int[] nums) {
        int sum = 0;
        for (int x : nums) if (x % 2 == 0) sum += x;
        return sum;
    }
}`,
    starterPY: `# Tham khảo Python
def tong_chan(nums):
    return sum(x for x in nums if x % 2 == 0)`,
    solutionCPP: `#include <iostream>
#include <vector>
using namespace std;

int tongChan(const vector<int>& nums) {
    int sum = 0;
    for (int x : nums) {
        if (x % 2 == 0) sum += x;
    }
    return sum;
}

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << tongChan(nums) << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static int tongChan(int[] nums) {
        int sum = 0;
        for (int x : nums) if (x % 2 == 0) sum += x;
        return sum;
    }
}`,
    solutionPY: `def tong_chan(nums):
    return sum(x for x in nums if x % 2 == 0)`
  },
  {
    id: 2,
    code: "02",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Kiểm tra số nguyên tố",
    difficulty: "Dễ",
    topic: "Số học",
    xp: 120,
    fnName: "laSoNguyenTo",
    summary: "Kiểm tra số nguyên tố chuẩn O(√n) trong C++, tránh bẫy i < sqrt(n).",
    story: "Cho số nguyên `n`. Hãy viết hàm C++ `bool laSoNguyenTo(long long n)` trả về `true` (in `YES`) nếu `n` là số nguyên tố, ngược lại in `NO`.",
    constraints: [
      "0 ≤ n ≤ 10⁹",
      "Số nguyên tố là số nguyên ≥ 2 chỉ chia hết cho 1 và chính nó.",
      "Mẹo C++: dùng `i * i <= n` an toàn hơn `sqrt(n)`."
    ],
    samples: [
      { input: "2", expected: "YES", note: "Số nguyên tố chẵn duy nhất" },
      { input: "9", expected: "NO", note: "9 = 3 × 3" },
      { input: "17", expected: "YES", note: "Chỉ chia hết cho 1 và 17" }
    ],
    hiddenTests: [
      { input: "1", expected: "NO" },
      { input: "25", expected: "NO" },
      { input: "97", expected: "YES" }
    ],
    hints: [
      "Nếu `n < 2` trả về `false` ngay.",
      "Duyệt `for (long long i = 2; i * i <= n; i++)` và kiểm tra `n % i == 0`."
    ],
    starterCPP: `#include <iostream>
using namespace std;

bool laSoNguyenTo(long long n) {
    // Viết code C++ ở đây
    return false;
}

int main() {
    long long n;
    cin >> n;
    cout << (laSoNguyenTo(n) ? "YES" : "NO") << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static boolean laSoNguyenTo(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }
}`,
    starterPY: `# Tham khảo Python
import math
def la_so_nguyen_to(n):
    if n < 2: return False
    return all(n % i != 0 for i in range(2, int(math.isqrt(n)) + 1))`,
    solutionCPP: `#include <iostream>
using namespace std;

bool laSoNguyenTo(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    long long n;
    if (!(cin >> n)) return 0;
    cout << (laSoNguyenTo(n) ? "YES" : "NO") << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static boolean laSoNguyenTo(long n) {
        if (n < 2) return false;
        for (long i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }
}`,
    solutionPY: `import math

def la_so_nguyen_to(n):
    if n < 2:
        return False
    for i in range(2, int(math.isqrt(n)) + 1):
        if n % i == 0:
            return False
    return True`
  },
  {
    id: 3,
    code: "03",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Ước chung lớn nhất (GCD · Euclid)",
    difficulty: "Dễ",
    topic: "Số học",
    xp: 120,
    fnName: "ucln",
    summary: "Thuật toán Euclid huyền thoại O(log min(a, b)) trong C++.",
    story: "Cho hai số nguyên dương `a` và `b`. Hãy viết hàm C++ `long long ucln(long long a, long long b)` tìm **ước chung lớn nhất (GCD)** bằng thuật toán Euclid mà không dùng hàm có sẵn.",
    constraints: [
      "1 ≤ a, b ≤ 10¹²",
      "Công thức Euclid: `gcd(a, b) = gcd(b, a % b)`, dừng khi `b == 0`."
    ],
    samples: [
      { input: "12 18", expected: "6", note: "Ước chung lớn nhất là 6" },
      { input: "7 13", expected: "1", note: "Hai số nguyên tố cùng nhau" },
      { input: "24 8", expected: "8", note: "24 chia hết cho 8" }
    ],
    hiddenTests: [
      { input: "100 75", expected: "25" },
      { input: "17 17", expected: "17" }
    ],
    hints: [
      "Dùng vòng lặp `while (b != 0)` với biến tạm `long long r = a % b;`.",
      "Cập nhật `a = b; b = r;`, khi kết thúc trả về `a`."
    ],
    starterCPP: `#include <iostream>
using namespace std;

long long ucln(long long a, long long b) {
    // Viết thuật toán Euclid ở đây
    return a;
}

int main() {
    long long a, b;
    cin >> a >> b;
    cout << ucln(a, b) << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static long ucln(long a, long b) {
        while (b != 0) { long r = a % b; a = b; b = r; }
        return a;
    }
}`,
    starterPY: `# Tham khảo Python
def ucln(a, b):
    while b != 0:
        a, b = b, a % b
    return a`,
    solutionCPP: `#include <iostream>
using namespace std;

long long ucln(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    cout << ucln(a, b) << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static long ucln(long a, long b) {
        while (b != 0) { long r = a % b; a = b; b = r; }
        return a;
    }
}`,
    solutionPY: `def ucln(a, b):
    while b != 0:
        a, b = b, a % b
    return a`
  },
  {
    id: 4,
    code: "04",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Đếm nguyên âm trong chuỗi",
    difficulty: "Dễ",
    topic: "Chuỗi",
    xp: 120,
    fnName: "demNguyenAm",
    summary: "Luyện xử lý `std::string`, `getline()` và `tolower()` trong C++.",
    story: "Mật thư gửi về phòng lab mã hóa độ dài chìa khóa bằng tổng số nguyên âm tiếng Anh (`a, e, i, o, u`) không phân biệt hoa thường. Hãy viết hàm C++ `int demNguyenAm(const string& s)`.",
    constraints: [
      "0 ≤ s.length() ≤ 10⁴",
      "Chuỗi có thể chứa khoảng trắng — nhớ dùng `getline(cin, s)`!"
    ],
    samples: [
      { input: "CodeSkill", expected: "3", note: "o, e, i" },
      { input: "CSE122", expected: "1", note: "Chỉ có E" },
      { input: "Hello World!", expected: "3", note: "e, o, o" }
    ],
    hiddenTests: [
      { input: "AEIOU", expected: "5" },
      { input: "rhythm", expected: "0" }
    ],
    hints: [
      "Thêm `#include <cctype>` để dùng `tolower(static_cast<unsigned char>(ch))`.",
      "Kiểm tra `c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'`."
    ],
    starterCPP: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int demNguyenAm(const string& s) {
    int count = 0;
    // Viết code C++ ở đây
    return count;
}

int main() {
    string s;
    getline(cin, s);
    cout << demNguyenAm(s) << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static int demNguyenAm(String s) {
        int count = 0;
        for (char ch : s.toLowerCase().toCharArray()) {
            if ("aeiou".indexOf(ch) != -1) count++;
        }
        return count;
    }
}`,
    starterPY: `# Tham khảo Python
def dem_nguyen_am(s):
    return sum(1 for ch in s.lower() if ch in "aeiou")`,
    solutionCPP: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int demNguyenAm(const string& s) {
    int count = 0;
    for (unsigned char ch : s) {
        char c = tolower(ch);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') count++;
    }
    return count;
}

int main() {
    string s;
    getline(cin, s);
    cout << demNguyenAm(s) << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static int demNguyenAm(String s) {
        int count = 0;
        for (char ch : s.toLowerCase().toCharArray()) {
            if ("aeiou".indexOf(ch) != -1) count++;
        }
        return count;
    }
}`,
    solutionPY: `def dem_nguyen_am(s):
    return sum(1 for ch in s.lower() if ch in "aeiou")`
  },
  {
    id: 5,
    code: "05",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Tìm số lớn thứ hai trong mảng",
    difficulty: "Trung bình",
    topic: "Mảng",
    xp: 160,
    fnName: "lonThuHai",
    summary: "Luyện `LLONG_MIN` và duyệt 1 vòng O(n) chuẩn phỏng vấn C++.",
    story: "Cho mảng `nums` có thể chứa số trùng và số âm. Hãy viết chương trình C++ tìm **giá trị lớn thứ hai khác biệt**. Nếu không tồn tại, in `NONE`.",
    constraints: [
      "Không khởi tạo bằng `0` (sai khi mảng toàn số âm!).",
      "Ví dụ `[10, 10, 8]` phải ra `8`."
    ],
    samples: [
      { input: "5\n3 9 1 7 9", expected: "7", note: "Lớn nhất 9, lớn nhì khác biệt 7" },
      { input: "3\n5 5 5", expected: "NONE", note: "Không có số lớn nhì" },
      { input: "3\n-10 -3 -7", expected: "-7", note: "Toàn số âm" }
    ],
    hiddenTests: [
      { input: "1\n42", expected: "NONE" },
      { input: "5\n100 50 75 100 75", expected: "75" }
    ],
    hints: [
      "Dùng `long long first = LLONG_MIN, second = LLONG_MIN;`.",
      "Nếu `x > first` → `second = first; first = x;`. Else nếu `x > second && x < first` → `second = x;`."
    ],
    starterCPP: `#include <iostream>
#include <vector>
#include <climits>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long first = LLONG_MIN, second = LLONG_MIN;
    // Viết code C++ tìm số lớn thứ hai ở đây

    if (second == LLONG_MIN) cout << "NONE\n";
    else cout << second << "\n";
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static Integer lonThuHai(int[] nums) {
        long first = Long.MIN_VALUE, second = Long.MIN_VALUE;
        for (int x : nums) {
            if (x > first) { second = first; first = x; }
            else if (x > second && x < first) second = x;
        }
        return second == Long.MIN_VALUE ? null : (int) second;
    }
}`,
    starterPY: `# Tham khảo Python
def lon_thu_hai(nums):
    uniq = sorted(set(nums), reverse=True)
    return uniq[1] if len(uniq) >= 2 else None`,
    solutionCPP: `#include <iostream>
#include <climits>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    long long first = LLONG_MIN, second = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x > first) {
            second = first;
            first = x;
        } else if (x > second && x < first) {
            second = x;
        }
    }
    if (second == LLONG_MIN) cout << "NONE\n";
    else cout << second << "\n";
    return 0;
}`,
    solutionJava: `public class Main {
    static Integer lonThuHai(int[] nums) {
        long first = Long.MIN_VALUE, second = Long.MIN_VALUE;
        for (int x : nums) {
            if (x > first) { second = first; first = x; }
            else if (x > second && x < first) second = x;
        }
        return second == Long.MIN_VALUE ? null : (int) second;
    }
}`,
    solutionPY: `def lon_thu_hai(nums):
    uniq = sorted(set(nums), reverse=True)
    return uniq[1] if len(uniq) >= 2 else None`
  },
  {
    id: 6,
    code: "06",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Tổng dãy con liên tiếp lớn nhất (Kadane)",
    difficulty: "Trung bình",
    topic: "Mảng",
    xp: 180,
    fnName: "maxSubArray",
    summary: "Thuật toán Kadane O(n) — bài quy hoạch động nhập môn cực hay trong C++.",
    story: "Cho mảng số nguyên `nums` (có thể âm). Hãy tìm **tổng lớn nhất của một dãy con liên tiếp** gồm ít nhất 1 phần tử bằng thuật toán Kadane trong C++.",
    constraints: [
      "1 ≤ n ≤ 10⁵",
      "Chú ý dùng `long long` để tránh tràn số khi cộng dồn."
    ],
    samples: [
      { input: "9\n-2 1 -3 4 -1 2 1 -5 4", expected: "6", note: "Dãy [4, -1, 2, 1] có tổng 6" },
      { input: "3\n-5 -2 -9", expected: "-2", note: "Toàn số âm, chọn phần tử lớn nhất" },
      { input: "4\n1 2 3 4", expected: "10", note: "Chọn cả mảng" }
    ],
    hiddenTests: [
      { input: "1\n7", expected: "7" },
      { input: "5\n5 -4 6 -10 8", expected: "8" }
    ],
    hints: [
      "Tại mỗi bước `i`, quyết định: tiếp tục nối `cur + nums[i]` hay bắt đầu dãy mới từ `nums[i]`.",
      "`cur = max(x, cur + x); best = max(best, cur);`."
    ],
    starterCPP: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long x;
    cin >> x;
    long long cur = x, best = x;
    // Viết vòng lặp Kadane từ phần tử thứ 2 đến n

    cout << best << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static long maxSubArray(int[] nums) {
        long cur = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
}`,
    starterPY: `# Tham khảo Python
def max_sub_array(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
    solutionCPP: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    if (!(cin >> n) || n <= 0) return 0;
    long long x;
    cin >> x;
    long long cur = x, best = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        cur = max(x, cur + x);
        best = max(best, cur);
    }
    cout << best << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static long maxSubArray(int[] nums) {
        long cur = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
}`,
    solutionPY: `def max_sub_array(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`
  },
  {
    id: 7,
    code: "07",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Kiểm tra chuỗi đối xứng (Two Pointers)",
    difficulty: "Trung bình",
    topic: "Chuỗi",
    xp: 150,
    fnName: "laPalindrome",
    summary: "Kỹ thuật 2 con trỏ `left / right` siêu nhanh, bộ nhớ O(1) trong C++.",
    story: "Mật khẩu kho báu phải là chuỗi **đối xứng (Palindrome)** sau khi bỏ ký tự đặc biệt/khoảng trắng và không phân biệt hoa thường. Hãy dùng **2 con trỏ** trong C++ viết `bool laPalindrome(const string& s)`.",
    constraints: [
      "Chỉ xét ký tự chữ và số (`isalnum(ch)`).",
      "Mục tiêu: thời gian `O(n)`, bộ nhớ phụ `O(1)`."
    ],
    samples: [
      { input: "madam", expected: "YES", note: "Đọc ngược vẫn là madam" },
      { input: "Race Car", expected: "YES", note: "Bỏ dấu cách & hoa thường" },
      { input: "codeskill", expected: "NO", note: "Đọc ngược khác gốc" }
    ],
    hiddenTests: [
      { input: "A man a plan a canal Panama", expected: "YES" },
      { input: "12345", expected: "NO" }
    ],
    hints: [
      "Khởi tạo `int l = 0, r = (int)s.size() - 1;`.",
      "Bỏ qua ký tự không phải chữ/số bằng `!isalnum(...)` rồi so sánh `tolower(s[l])` với `tolower(s[r])`."
    ],
    starterCPP: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool laPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    // Dùng 2 con trỏ ở đây
    return true;
}

int main() {
    string s;
    getline(cin, s);
    cout << (laPalindrome(s) ? "YES" : "NO") << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static boolean laPalindrome(String s) {
        String clean = s.toLowerCase().replaceAll("[^a-z0-9]", "");
        return clean.equals(new StringBuilder(clean).reverse().toString());
    }
}`,
    starterPY: `# Tham khảo Python
def la_palindrome(s):
    clean = "".join(c.lower() for c in s if c.isalnum())
    return clean == clean[::-1]`,
    solutionCPP: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool laPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum(static_cast<unsigned char>(s[l]))) l++;
        while (l < r && !isalnum(static_cast<unsigned char>(s[r]))) r--;
        if (tolower(static_cast<unsigned char>(s[l])) != tolower(static_cast<unsigned char>(s[r]))) {
            return false;
        }
        l++;
        r--;
    }
    return true;
}

int main() {
    string s;
    getline(cin, s);
    cout << (laPalindrome(s) ? "YES" : "NO") << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static boolean laPalindrome(String s) {
        String clean = s.toLowerCase().replaceAll("[^a-z0-9]", "");
        return clean.equals(new StringBuilder(clean).reverse().toString());
    }
}`,
    solutionPY: `def la_palindrome(s):
    clean = "".join(c.lower() for c in s if c.isalnum())
    return clean == clean[::-1]`
  },
  {
    id: 8,
    code: "08",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Đảo ngược số nguyên & chống tràn int",
    difficulty: "Trung bình",
    topic: "Logic",
    xp: 160,
    fnName: "reverseInt",
    summary: "Luyện `% 10`, `/ 10` và kiểm tra tràn số `INT_MAX / INT_MIN` đặc sản C++.",
    story: "Cho số nguyên 32-bit có dấu `x`. Hãy đảo ngược các chữ số của `x`. Nếu kết quả vượt ngoài phạm vi `[-2³¹, 2³¹ - 1]`, trả về `0`.",
    constraints: [
      "Không dùng kiểu `long long` nếu muốn thử thách đúng chuẩn 32-bit.",
      "Kiểm tra `rev > INT_MAX / 10` hoặc `rev < INT_MIN / 10` trước khi nhân 10."
    ],
    samples: [
      { input: "123", expected: "321", note: "Đảo ngược bình thường" },
      { input: "-450", expected: "-54", note: "Giữ dấu âm, bỏ số 0 đầu" },
      { input: "1534236469", expected: "0", note: "Bị tràn int 32-bit" }
    ],
    hiddenTests: [
      { input: "0", expected: "0" },
      { input: "-2147483648", expected: "0" }
    ],
    hints: [
      "Lặp `while (x != 0)`: lấy `int d = x % 10; x /= 10;`.",
      "Trước `rev = rev * 10 + d`, kiểm tra tràn số với `INT_MAX / 10` và `INT_MIN / 10`."
    ],
    starterCPP: `#include <iostream>
#include <climits>
using namespace std;

int reverseInt(int x) {
    int rev = 0;
    // Viết vòng lặp đảo chữ số + kiểm tra tràn int
    return rev;
}

int main() {
    int x;
    cin >> x;
    cout << reverseInt(x) << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static int reverseInt(int x) {
        int rev = 0;
        while (x != 0) {
            int d = x % 10;
            x /= 10;
            if (rev > Integer.MAX_VALUE / 10 || rev < Integer.MIN_VALUE / 10) return 0;
            rev = rev * 10 + d;
        }
        return rev;
    }
}`,
    starterPY: `# Tham khảo Python
def reverse_int(x):
    sign = -1 if x < 0 else 1
    rev = int(str(abs(x))[::-1]) * sign
    return rev if -2**31 <= rev <= 2**31 - 1 else 0`,
    solutionCPP: `#include <iostream>
#include <climits>
using namespace std;

int reverseInt(int x) {
    int rev = 0;
    while (x != 0) {
        int d = x % 10;
        x /= 10;
        if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && d > 7)) return 0;
        if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && d < -8)) return 0;
        rev = rev * 10 + d;
    }
    return rev;
}

int main() {
    int x;
    if (!(cin >> x)) return 0;
    cout << reverseInt(x) << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static int reverseInt(int x) {
        int rev = 0;
        while (x != 0) {
            int d = x % 10;
            x /= 10;
            if (rev > Integer.MAX_VALUE / 10 || rev < Integer.MIN_VALUE / 10) return 0;
            rev = rev * 10 + d;
        }
        return rev;
    }
}`,
    solutionPY: `def reverse_int(x):
    sign = -1 if x < 0 else 1
    rev = int(str(abs(x))[::-1]) * sign
    return rev if -2**31 <= rev <= 2**31 - 1 else 0`
  },
  {
    id: 9,
    code: "09",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Tìm kiếm nhị phân (Binary Search)",
    difficulty: "Khó",
    topic: "Thuật toán",
    xp: 220,
    fnName: "binarySearch",
    summary: "Chinh phục thuật toán O(log n) kinh điển trong C++ (chống tràn số mid).",
    story: "Máy chủ có danh sách mã ID đã **sắp xếp tăng dần**. Hãy viết hàm C++ `int binarySearch(const vector<int>& nums, int target)` trả về chỉ số của `target`, hoặc `-1` nếu không tìm thấy.",
    constraints: [
      "Mảng `nums` đã sắp xếp tăng dần và không trùng lặp.",
      "Dùng `mid = left + (right - left) / 2` chống tràn số `int`."
    ],
    samples: [
      { input: "6 9\n-1 0 3 5 9 12", expected: "4", note: "nums[4] == 9" },
      { input: "6 2\n-1 0 3 5 9 12", expected: "-1", note: "Không tìm thấy" },
      { input: "1 5\n5", expected: "0", note: "Mảng 1 phần tử" }
    ],
    hiddenTests: [
      { input: "7 1\n1 3 5 7 9 11 13", expected: "0" },
      { input: "7 13\n1 3 5 7 9 11 13", expected: "6" }
    ],
    hints: [
      "Đặt `int left = 0, right = (int)nums.size() - 1;`.",
      "Trong khi `left <= right`, tính `mid` rồi thu hẹp 1 nửa mảng."
    ],
    starterCPP: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& nums, int target) {
    int left = 0, right = (int)nums.size() - 1;
    // Viết vòng lặp Binary Search ở đây
    return -1;
}

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << binarySearch(nums, target) << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static int binarySearch(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return -1;
    }
}`,
    starterPY: `# Tham khảo Python
def binary_search(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target: return mid
        if nums[mid] < target: l = mid + 1
        else: r = mid - 1
    return -1`,
    solutionCPP: `#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& nums, int target) {
    int left = 0, right = (int)nums.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    int n, target;
    if (!(cin >> n >> target)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    cout << binarySearch(nums, target) << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static int binarySearch(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return -1;
    }
}`,
    solutionPY: `def binary_search(nums, target):
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            l = mid + 1
        else:
            r = mid - 1
    return -1`
  },
  {
    id: 10,
    code: "10",
    primaryLang: "C++",
    langNote: "Trọng tâm",
    title: "Trộn hai mảng đã sắp xếp (Merge)",
    difficulty: "Khó",
    topic: "Thuật toán",
    xp: 220,
    fnName: "mergeArrays",
    summary: "Nền tảng của Merge Sort — kỹ thuật 2 con trỏ trộn mảng O(n + m) trong C++.",
    story: "Cho hai mảng số nguyên `A` (độ dài `n`) và `B` (độ dài `m`) đều đã **sắp xếp tăng dần**. Hãy trộn chúng thành một mảng duy nhất vẫn tăng dần với độ phức tạp tuyến tính `O(n + m)` (không gọi `sort()` lại!).",
    constraints: [
      "0 ≤ n, m ≤ 10⁵",
      "Giữ nguyên các phần tử trùng nhau."
    ],
    samples: [
      { input: "3 3\n1 3 5\n2 4 6", expected: "1 2 3 4 5 6", note: "Trộn xen kẽ" },
      { input: "2 3\n1 10\n2 3 4", expected: "1 2 3 4 10", note: "Độ dài khác nhau" }
    ],
    hiddenTests: [
      { input: "0 2\n\n5 9", expected: "5 9" },
      { input: "3 2\n1 2 2\n2 3", expected: "1 2 2 2 3" }
    ],
    hints: [
      "Dùng 2 chỉ số `i = 0` (cho A) và `j = 0` (cho B).",
      "Trong khi `i < n && j < m`, đưa phần tử nhỏ hơn vào `res`. Sau đó vét hết phần còn lại của A hoặc B."
    ],
    starterCPP: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m), res;
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];

    // Trộn 2 mảng a và b vào res (O(n + m))

    for (int i = 0; i < (int)res.size(); i++) {
        if (i) cout << " ";
        cout << res[i];
    }
    cout << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
public class Main {
    static int[] merge(int[] a, int[] b) {
        int[] res = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) res[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
        while (i < a.length) res[k++] = a[i++];
        while (j < b.length) res[k++] = b[j++];
        return res;
    }
}`,
    starterPY: `# Tham khảo Python
def merge(a, b):
    res = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]: res.append(a[i]); i += 1
        else: res.append(b[j]); j += 1
    return res + a[i:] + b[j:]`,
    solutionCPP: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<int> a(n), b(m), res;
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];

    int i = 0, j = 0;
    while (i < n && j < m) {
        if (a[i] <= b[j]) res.push_back(a[i++]);
        else res.push_back(b[j++]);
    }
    while (i < n) res.push_back(a[i++]);
    while (j < m) res.push_back(b[j++]);

    for (int k = 0; k < (int)res.size(); k++) {
        if (k) cout << " ";
        cout << res[k];
    }
    cout << endl;
    return 0;
}`,
    solutionJava: `public class Main {
    static int[] merge(int[] a, int[] b) {
        int[] res = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) res[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
        while (i < a.length) res[k++] = a[i++];
        while (j < b.length) res[k++] = b[j++];
        return res;
    }
}`,
    solutionPY: `def merge(a, b):
    res = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            res.append(a[i]); i += 1
        else:
            res.append(b[j]); j += 1
    return res + a[i:] + b[j:]`
  },

  /* ========================================================================
     PHẦN 2 · MỞ RỘNG JAVA (3 BÀI)
     ======================================================================== */
  {
    id: 11,
    code: "11",
    primaryLang: "Java",
    langNote: "Hiểu thêm",
    title: "Đếm số từ trong câu (Java String)",
    difficulty: "Dễ",
    topic: "Chuỗi",
    xp: 120,
    fnName: "demTu",
    summary: "Bài mở rộng Java: tận dụng `trim()` và `split(\"\\\\s+\")` để xử lý khoảng trắng thừa.",
    story: "Cho một câu văn có thể chứa nhiều dấu cách ở đầu, cuối hoặc giữa các từ. Hãy xem cách **Java** tách và đếm số từ cực sạch (có thể chuyển tab C++ dùng `stringstream` để so sánh).",
    constraints: [
      "Nếu chuỗi rỗng hoặc chỉ toàn khoảng trắng → trả về `0`."
    ],
    samples: [
      { input: "  Hoc   C++  rat vui  ", expected: "4", note: "Bỏ hết dấu cách thừa" },
      { input: "   ", expected: "0", note: "Không có từ nào" }
    ],
    hiddenTests: [
      { input: "CodeSkill CSE122", expected: "2" }
    ],
    hints: [
      "Gọi `String trimmed = s.trim();` trước; nếu `trimmed.isEmpty()` thì trả về `0`.",
      "Sau đó `trimmed.split(\"\\\\s+\").length` sẽ cho đúng số từ."
    ],
    starterCPP: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    string s, word;
    getline(cin, s);
    stringstream ss(s);
    int count = 0;
    while (ss >> word) count++;
    cout << count << endl;
    return 0;
}`,
    starterJava: `import java.util.*;

public class Main {
    static int demTu(String s) {
        // Viết code Java ở đây
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        System.out.println(demTu(s));
    }
}`,
    starterPY: `# Tham khảo Python
def dem_tu(s):
    return len(s.split())`,
    solutionCPP: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    string s, word;
    getline(cin, s);
    stringstream ss(s);
    int count = 0;
    while (ss >> word) count++;
    cout << count << endl;
    return 0;
}`,
    solutionJava: `import java.util.*;

public class Main {
    static int demTu(String s) {
        String trimmed = s.trim();
        if (trimmed.isEmpty()) return 0;
        return trimmed.split("\\\\s+").length;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(demTu(sc.nextLine()));
    }
}`,
    solutionPY: `def dem_tu(s):
    return len(s.split())`
  },
  {
    id: 12,
    code: "12",
    primaryLang: "Java",
    langNote: "Hiểu thêm",
    title: "Ngoặc hợp lệ (Java Stack / ArrayDeque)",
    difficulty: "Trung bình",
    topic: "Logic",
    xp: 180,
    fnName: "ngoacHopLe",
    summary: "So sánh `ArrayDeque<Character>` của Java với `std::stack<char>` trong C++.",
    story: "Trình biên dịch mini cần kiểm tra chuỗi dấu ngoặc `()[]{}` có đóng đúng thứ tự hay không. Java khuyên dùng `ArrayDeque` thay cho lớp `Stack` cũ.",
    constraints: [
      "Chuỗi rỗng `\"\"` được coi là hợp lệ (`YES`)."
    ],
    samples: [
      { input: "()[]{}", expected: "YES", note: "Tất cả cặp ngoặc khớp" },
      { input: "([{}])", expected: "YES", note: "Lồng nhau đúng thứ tự" },
      { input: "(]", expected: "NO", note: "Đóng sai loại ngoặc" }
    ],
    hiddenTests: [
      { input: "(((", expected: "NO" },
      { input: "{[()]}", expected: "YES" }
    ],
    hints: [
      "Gặp ngoặc mở thì `push`, gặp ngoặc đóng thì kiểm tra đỉnh Stack có khớp không."
    ],
    starterCPP: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool ngoacHopLe(const string& s) {
    stack<char> st;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') st.push(ch);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((ch == ')' && top != '(') || (ch == ']' && top != '[') || (ch == '}' && top != '{')) return false;
        }
    }
    return st.empty();
}

int main() {
    string s;
    getline(cin, s);
    cout << (ngoacHopLe(s) ? "YES" : "NO") << endl;
    return 0;
}`,
    starterJava: `import java.util.*;

public class Main {
    static boolean ngoacHopLe(String s) {
        Deque<Character> st = new ArrayDeque<>();
        // Viết code Java ở đây
        return st.isEmpty();
    }
}`,
    starterPY: `# Tham khảo Python
def ngoac_hop_le(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]: return False
        else:
            stack.append(ch)
    return not stack`,
    solutionCPP: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool ngoacHopLe(const string& s) {
    stack<char> st;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') st.push(ch);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((ch == ')' && top != '(') || (ch == ']' && top != '[') || (ch == '}' && top != '{')) return false;
        }
    }
    return st.empty();
}

int main() {
    string s;
    getline(cin, s);
    cout << (ngoacHopLe(s) ? "YES" : "NO") << endl;
    return 0;
}`,
    solutionJava: `import java.util.*;

public class Main {
    static boolean ngoacHopLe(String s) {
        Deque<Character> st = new ArrayDeque<>();
        Map<Character, Character> pairs = Map.of(')', '(', ']', '[', '}', '{');
        for (char ch : s.toCharArray()) {
            if (pairs.containsKey(ch)) {
                if (st.isEmpty() || st.pop() != pairs.get(ch)) return false;
            } else {
                st.push(ch);
            }
        }
        return st.isEmpty();
    }
}`,
    solutionPY: `def ngoac_hop_le(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack`
  },
  {
    id: 13,
    code: "13",
    primaryLang: "Java",
    langNote: "Hiểu thêm",
    title: "Ký tự xuất hiện nhiều nhất (Java HashMap)",
    difficulty: "Khó",
    topic: "Thuật toán",
    xp: 200,
    fnName: "kyTuNhieuNhat",
    summary: "Luyện `HashMap` và `getOrDefault` trong Java (đối chiếu `unordered_map` C++).",
    story: "Cho một chuỗi không chứa khoảng trắng. Hãy tìm ký tự xuất hiện **nhiều lần nhất** (nếu hòa nhau, chọn ký tự có thứ tự bảng chữ cái nhỏ hơn).",
    constraints: [
      "1 ≤ s.length() ≤ 10⁵",
      "Độ phức tạp mục tiêu: `O(n)`."
    ],
    samples: [
      { input: "abracadabra", expected: "a", note: "'a' xuất hiện 5 lần" },
      { input: "bbaa", expected: "a", note: "Cùng 2 lần → chọn 'a'" }
    ],
    hiddenTests: [
      { input: "cse122", expected: "2" },
      { input: "zzzz", expected: "z" }
    ],
    hints: [
      "Dùng `Map<Character, Integer> freq = new HashMap<>();`.",
      "Cập nhật `freq.put(ch, freq.getOrDefault(ch, 0) + 1);`."
    ],
    starterCPP: `#include <iostream>
#include <unordered_map>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    unordered_map<char, int> freq;
    for (char c : s) freq[c]++;
    char ans = s[0]; int best = 0;
    for (auto &p : freq) {
        if (p.second > best || (p.second == best && p.first < ans)) {
            best = p.second; ans = p.first;
        }
    }
    cout << ans << endl;
    return 0;
}`,
    starterJava: `import java.util.*;

public class Main {
    static char kyTuNhieuNhat(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        // Viết code Java ở đây
        return s.charAt(0);
    }
}`,
    starterPY: `# Tham khảo Python
from collections import Counter
def ky_tu_nhieu_nhat(s):
    cnt = Counter(s)
    return min(cnt.keys(), key=lambda c: (-cnt[c], c))`,
    solutionCPP: `#include <iostream>
#include <unordered_map>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    unordered_map<char, int> freq;
    for (char c : s) freq[c]++;
    char ans = s[0];
    int best = 0;
    for (auto &p : freq) {
        if (p.second > best || (p.second == best && p.first < ans)) {
            best = p.second;
            ans = p.first;
        }
    }
    cout << ans << endl;
    return 0;
}`,
    solutionJava: `import java.util.*;

public class Main {
    static char kyTuNhieuNhat(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        for (char ch : s.toCharArray()) {
            freq.put(ch, freq.getOrDefault(ch, 0) + 1);
        }
        char ans = s.charAt(0);
        int best = 0;
        for (var e : freq.entrySet()) {
            if (e.getValue() > best || (e.getValue() == best && e.getKey() < ans)) {
                best = e.getValue();
                ans = e.getKey();
            }
        }
        return ans;
    }
}`,
    solutionPY: `from collections import Counter

def ky_tu_nhieu_nhat(s):
    cnt = Counter(s)
    return min(cnt.keys(), key=lambda c: (-cnt[c], c))`
  },

  /* ========================================================================
     PHẦN 3 · MỞ RỘNG PYTHON (3 BÀI)
     ======================================================================== */
  {
    id: 14,
    code: "14",
    primaryLang: "Python",
    langNote: "Hiểu thêm",
    title: "Loại trùng giữ nguyên thứ tự",
    difficulty: "Dễ",
    topic: "Mảng",
    xp: 120,
    fnName: "loaiTrung",
    summary: "Xem độ 'bá đạo' 1 dòng của Python `dict.fromkeys()` so với `unordered_set` C++.",
    story: "Cho một danh sách số nguyên có thể bị trùng. Hãy trả về danh sách mới đã **loại bỏ phần tử trùng lặp** nhưng **giữ nguyên thứ tự xuất hiện đầu tiên**.",
    constraints: [
      "Không dùng `set()` trực tiếp vì `set` làm mất thứ tự!"
    ],
    samples: [
      { input: "7\n3 1 2 3 2 4 1", expected: "3 1 2 4", note: "Giữ lần xuất hiện đầu" },
      { input: "4\n5 5 5 5", expected: "5", note: "Còn lại 1 số 5" }
    ],
    hiddenTests: [
      { input: "3\n9 8 7", expected: "9 8 7" }
    ],
    hints: [
      "Trong Python 3.7+, `dict` giữ thứ tự chèn nên `list(dict.fromkeys(nums))` giải xong trong 1 dòng!"
    ],
    starterCPP: `#include <iostream>
#include <vector>
#include <unordered_set>
using namespace std;

int main() {
    int n;
    cin >> n;
    unordered_set<int> seen;
    vector<int> res;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        if (!seen.count(x)) { seen.insert(x); res.push_back(x); }
    }
    for (int i = 0; i < (int)res.size(); i++) {
        if (i) cout << " ";
        cout << res[i];
    }
    cout << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
import java.util.*;
public class Main {
    static List<Integer> loaiTrung(int[] nums) {
        Set<Integer> seen = new LinkedHashSet<>();
        for (int x : nums) seen.add(x);
        return new ArrayList<>(seen);
    }
}`,
    starterPY: `# Viết code Python ngắn gọn ở đây
def loai_trung(nums):
    return []`,
    solutionCPP: `#include <iostream>
#include <vector>
#include <unordered_set>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    unordered_set<int> seen;
    vector<int> res;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        if (!seen.count(x)) { seen.insert(x); res.push_back(x); }
    }
    for (int i = 0; i < (int)res.size(); i++) {
        if (i) cout << " ";
        cout << res[i];
    }
    cout << endl;
    return 0;
}`,
    solutionJava: `import java.util.*;

public class Main {
    static List<Integer> loaiTrung(int[] nums) {
        Set<Integer> seen = new LinkedHashSet<>();
        for (int x : nums) seen.add(x);
        return new ArrayList<>(seen);
    }
}`,
    solutionPY: `def loai_trung(nums):
    return list(dict.fromkeys(nums))`
  },
  {
    id: 15,
    code: "15",
    primaryLang: "Python",
    langNote: "Hiểu thêm",
    title: "Kiểm tra đảo chữ (Anagram)",
    difficulty: "Trung bình",
    topic: "Chuỗi",
    xp: 160,
    fnName: "laAnagram",
    summary: "Dùng `collections.Counter` trong Python để kiểm tra 2 chuỗi cùng bộ ký tự.",
    story: "Hai chuỗi `s` và `t` được gọi là **Anagram (đảo chữ)** nếu ta có thể sắp xếp lại các ký tự của `s` để tạo thành `t` (ví dụ `listen` và `silent`).",
    constraints: [
      "Nếu độ dài khác nhau → chắc chắn `NO`.",
      "Cách `Counter` chạy nhanh `O(n)` hơn cách `sort` `O(n log n)`."
    ],
    samples: [
      { input: "listen silent", expected: "YES", note: "Cùng bộ ký tự" },
      { input: "rat car", expected: "NO", note: "Khác chữ t và c" }
    ],
    hiddenTests: [
      { input: "anagram nagaram", expected: "YES" },
      { input: "abc ab", expected: "NO" }
    ],
    hints: [
      "Trong Python: `from collections import Counter` rồi so sánh `Counter(s) == Counter(t)`."
    ],
    starterCPP: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;
    sort(s.begin(), s.end());
    sort(t.begin(), t.end());
    cout << (s == t ? "YES" : "NO") << endl;
    return 0;
}`,
    starterJava: `// Tham khảo Java
import java.util.*;
public class Main {
    static boolean laAnagram(String s, String t) {
        char[] a = s.toCharArray(), b = t.toCharArray();
        Arrays.sort(a); Arrays.sort(b);
        return Arrays.equals(a, b);
    }
}`,
    starterPY: `from collections import Counter

def la_anagram(s, t):
    # Viết code Python ở đây
    return False`,
    solutionCPP: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string s, t;
    if (!(cin >> s >> t)) return 0;
    sort(s.begin(), s.end());
    sort(t.begin(), t.end());
    cout << (s == t ? "YES" : "NO") << endl;
    return 0;
}`,
    solutionJava: `import java.util.*;

public class Main {
    static boolean laAnagram(String s, String t) {
        char[] a = s.toCharArray(), b = t.toCharArray();
        Arrays.sort(a);
        Arrays.sort(b);
        return Arrays.equals(a, b);
    }
}`,
    solutionPY: `from collections import Counter

def la_anagram(s, t):
    return Counter(s) == Counter(t)`
  },
  {
    id: 16,
    code: "16",
    primaryLang: "Python",
    langNote: "Hiểu thêm",
    title: "Cặp số đích (Two Sum)",
    difficulty: "Khó",
    topic: "Thuật toán",
    xp: 200,
    fnName: "twoSum",
    summary: "Bài toán phỏng vấn kinh điển — so sánh `dict` Python với `unordered_map` C++.",
    story: "Cho mảng số nguyên `nums` và số đích `target`, hãy tìm **2 chỉ số** `i < j` sao cho `nums[i] + nums[j] == target` với độ phức tạp `O(n)`.",
    constraints: [
      "2 ≤ n ≤ 10⁴",
      "Độ phức tạp mục tiêu: `O(n)`."
    ],
    samples: [
      { input: "4 9\n2 7 11 15", expected: "0 1", note: "2 + 7 = 9" },
      { input: "3 6\n3 2 4", expected: "1 2", note: "2 + 4 = 6" },
      { input: "2 6\n3 3", expected: "0 1", note: "3 + 3 = 6" }
    ],
    hiddenTests: [
      { input: "4 13\n1 5 8 12", expected: "0 3" },
      { input: "4 0\n-3 4 3 90", expected: "0 2" }
    ],
    hints: [
      "Dùng bảng băm lưu `{ giá_trị: chỉ_số }`.",
      "Với mỗi `x`, kiểm tra `target - x` đã nằm trong bảng băm chưa."
    ],
    starterCPP: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    unordered_map<int, int> seen;
    for (int i = 0; i < n; i++) {
        int need = target - nums[i];
        if (seen.count(need)) { cout << seen[need] << " " << i << endl; return 0; }
        seen[nums[i]] = i;
    }
    return 0;
}`,
    starterJava: `import java.util.*;
public class Main {
    static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};
            seen.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
    starterPY: `# Tham khảo Python (ngắn gọn nhất!)
def two_sum(nums, target):
    seen = {}
    # Viết code Python ở đây
    return []`,
    solutionCPP: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    int n, target;
    if (!(cin >> n >> target)) return 0;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    unordered_map<int, int> seen;
    for (int i = 0; i < n; i++) {
        int need = target - nums[i];
        if (seen.count(need)) {
            cout << seen[need] << " " << i << endl;
            return 0;
        }
        seen[nums[i]] = i;
    }
    return 0;
}`,
    solutionJava: `import java.util.*;

public class Main {
    static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) return new int[]{seen.get(need), i};
            seen.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
    solutionPY: `def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`
  }
];

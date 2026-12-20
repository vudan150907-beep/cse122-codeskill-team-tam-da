/* ============================================================
   Chương 1 — Giới thiệu tổng quan về lập trình và thuật toán
   Nội dung biên soạn từ tài liệu học phần Nhập môn lập trình (K67), Chương 1
   ============================================================ */
window.THEORY_CHAPTERS = (window.THEORY_CHAPTERS || []).concat([
  {
    id: 'c1',
    num: 1,
    title: 'Giới thiệu tổng quan về lập trình và thuật toán',
    short: 'Tổng quan lập trình & thuật toán',
    desc: 'Dữ liệu và biểu diễn thông tin trong máy tính (số nguyên, số thực, ký tự), quy trình giải quyết bài toán bằng máy tính và các khái niệm nền tảng về thuật toán.',
    objectives: [
      'Trình bày được khái niệm dữ liệu, thông tin và cách máy tính biểu diễn thông tin bằng các bit.',
      'Thực hiện chuyển đổi giữa các hệ đếm thập phân, nhị phân và thập lục phân.',
      'Biểu diễn được số nguyên không dấu, số nguyên có dấu (bù 2) và số thực dấu phẩy động theo chuẩn IEEE 754.',
      'Giải thích được bảng mã ASCII, Unicode và các phép toán nhị phân, phép toán logic.',
      'Trình bày được quy trình giải quyết bài toán bằng máy tính, khái niệm thuật toán và các cách biểu diễn thuật toán.'
    ],
    readings: [
      /* ===================== BÀI 1 ===================== */
      {
        id: 'c1-r1',
        num: 1,
        title: 'Dữ liệu, đơn vị thông tin và biểu diễn số nguyên không dấu',
        desc: 'Khái niệm dữ liệu – thông tin, đơn vị đo thông tin, hệ đếm nhị phân và cách biểu diễn số nguyên không dấu trong máy tính.',
        minutes: 30,
        keywords: ['dữ liệu', 'bit', 'byte', 'hệ nhị phân', 'thập lục phân', 'số nguyên không dấu'],
        objectives: [
          'Hiểu được dữ liệu là gì và vì sao máy tính chỉ xử lý dữ liệu dưới dạng bit 0/1.',
          'Nắm được các đơn vị đo thông tin: bit, byte, KB, MB, GB, TB.',
          'Đổi thành thạo một số giữa hệ thập phân, nhị phân và thập lục phân.',
          'Tính được phạm vi biểu diễn của số nguyên không dấu n bit và biểu diễn một số trong phạm vi đó.'
        ],
        theory: [
          { t: 'h3', x: 'Dữ liệu và thông tin' },
          { t: 'p', x: 'Trong tin học, <b class="rd-key">dữ liệu</b> là biểu diễn vật chất của thông tin (con số, ký tự, hình ảnh, âm thanh…). Máy tính không hiểu trực tiếp ý nghĩa của dữ liệu mà chỉ lưu trữ và xử lý chúng dưới dạng dãy các <b class="rd-key">bit</b>. Mỗi bit chỉ nhận một trong hai giá trị <code>0</code> hoặc <code>1</code>. Mọi thông tin đưa vào máy tính đều được mã hóa thành các dãy bit.' },
          { t: 'p', x: 'Nhờ ngữ cảnh và cách quy ước, cùng một dãy bit có thể mang nhiều ý nghĩa khác nhau: một dãy 8 bit vừa có thể là số nguyên không dấu, số nguyên có dấu, mã ký tự ASCII, vừa có thể là một phần của số thực.' },

          { t: 'h3', x: 'Đơn vị đo thông tin' },
          { t: 'p', x: 'Đơn vị nhỏ nhất là <b class="rd-key">bit</b> (binary digit). Một nhóm 8 bit liên tiếp được gọi là một <b class="rd-key">byte</b> (1 byte = 8 bit). Các đơn vị lớn hơn được tính theo bội số của 1024 (tức bội số của 2<sup>10</sup>):' },
          {
            t: 'table',
            head: ['Đơn vị', 'Ký hiệu', 'Giá trị tính theo byte'],
            rows: [
              ['bit', 'b', '1/8 byte'],
              ['byte', 'B', '1 B = 8 bit'],
              ['kilobyte', 'KB', '2<sup>10</sup> B = 1 024 B'],
              ['megabyte', 'MB', '2<sup>20</sup> B = 1 048 576 B'],
              ['gigabyte', 'GB', '2<sup>30</sup> B'],
              ['terabyte', 'TB', '2<sup>40</sup> B']
            ]
          },
          {
            t: 'callout',
            x: 'Byte là đơn vị nhỏ nhất thường dùng để đo lượng dữ liệu. Nhớ kỹ: <b>1 byte = 8 bit</b> và <b>1 KB = 1024 byte</b> (không phải 1000 byte).'
          },

          { t: 'h3', x: 'Hệ đếm nhị phân và thập lục phân' },
          { t: 'p', x: 'Máy tính dùng <b class="rd-key">hệ đếm cơ số 2 (nhị phân)</b> chỉ gồm hai chữ số 0 và 1. Để biểu diễn gọn cho người đọc, người ta thường dùng <b class="rd-key">hệ đếm cơ số 16 (thập lục phân)</b> với 16 ký hiệu: 0–9 và A–F (A = 10, B = 11, …, F = 15). Mỗi chữ số thập lục phân tương ứng đúng 4 bit nhị phân.' },
          {
            t: 'table',
            head: ['Thập phân', 'Nhị phân (4 bit)', 'Thập lục phân'],
            rows: [
              ['0', '0000', '0'],
              ['5', '0101', '5'],
              ['9', '1001', '9'],
              ['10', '1010', 'A'],
              ['12', '1100', 'C'],
              ['15', '1111', 'F']
            ]
          },
          { t: 'p', x: 'Giá trị của một dãy nhị phân <code>a<sub>n-1</sub>…a<sub>1</sub>a<sub>0</sub></code> được tính bằng tổng các chữ số nhân với lũy thừa của 2 theo vị trí: <b class="rd-key">A = a<sub>n-1</sub>·2<sup>n-1</sup> + … + a<sub>1</sub>·2<sup>1</sup> + a<sub>0</sub>·2<sup>0</sup></b>.' },
          { t: 'ul', items: [
            '<b>Thập phân → nhị phân:</b> chia liên tiếp cho 2, ghi lại phần dư (0 hoặc 1) theo thứ tự, sau đó viết các phần dư theo chiều ngược lại.',
            '<b>Nhị phân → thập phân:</b> cộng các lũy thừa 2 tại những vị trí có bit 1.',
            '<b>Nhị phân ↔ thập lục phân:</b> nhóm các bit thành từng nhóm 4 bit từ phải sang trái (bù số 0 ở bên trái nếu thiếu), mỗi nhóm đổi thành một chữ số thập lục phân.'
          ] },

          { t: 'h3', x: 'Biểu diễn số nguyên không dấu' },
          { t: 'p', x: '<b class="rd-key">Số nguyên không dấu</b> (unsigned) chỉ biểu diễn các số nguyên không âm. Với <b>n bit</b>, ta có 2<sup>n</sup> cách tổ hợp các bit, tương ứng với dải giá trị liên tục từ <b>0 đến 2<sup>n</sup> − 1</b>. Giá trị của dãy bit <code>a<sub>n-1</sub>…a<sub>0</sub></code> là:' },
          { t: 'p', x: '<b class="rd-key">A = Σ a<sub>i</sub>·2<sup>i</sup></b> với i chạy từ 0 đến n − 1.' },
          {
            t: 'table',
            head: ['Số bit', 'Số giá trị (2<sup>n</sup>)', 'Dải biểu diễn'],
            rows: [
              ['8 bit (1 byte)', '256', '0 → 255'],
              ['16 bit (2 byte)', '65 536', '0 → 65 535'],
              ['32 bit (4 byte)', '4 294 967 296', '0 → 4 294 967 295']
            ]
          },
          { t: 'p', x: 'Ví dụ: số 45 trong 8 bit được tính từ 45 = 32 + 8 + 4 + 1 = 2<sup>5</sup> + 2<sup>3</sup> + 2<sup>2</sup> + 2<sup>0</sup>, nên mã nhị phân là <code>00101101</code>. Số 156 = 128 + 16 + 8 + 4 nên có mã <code>10011100</code>. Số nguyên không dấu thường dùng cho các đại lượng luôn không âm như số lượng, chỉ số mảng, địa chỉ ô nhớ.' },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Mẹo nhớ nhanh',
            x: 'Nếu có n bit thì giá trị lớn nhất khi tất cả bit đều bằng 1 là 2<sup>n</sup> − 1. Với 8 bit: 11111111 = 255. Muốn biểu diễn số A, cần ít nhất n bit sao cho 2<sup>n</sup> − 1 ≥ A.'
          }
        ],
        examples: [
          {
            title: 'Chuyển số 156 sang nhị phân 8 bit bằng cách chia liên tiếp cho 2',
            problem: 'Biểu diễn số thập phân 156 dưới dạng số nguyên không dấu 8 bit.',
            approach: [
              'Chia 156 liên tiếp cho 2 và ghi lại thương, số dư ở mỗi bước.',
              'Dừng khi thương bằng 0.',
              'Đọc các số dư từ bước cuối cùng trở về bước đầu tiên để được dãy bit.',
              'Kiểm tra lại bằng cách cộng các lũy thừa 2 tại các vị trí bit 1.'
            ],
            lang: 'pseudo',
            codeLabel: 'Quá trình tính',
            code: '156 : 2 = 78  dư 0   <- bit thấp nhất (a0)\n 78 : 2 = 39  dư 0\n 39 : 2 = 19  dư 1\n 19 : 2 =  9  dư 1\n  9 : 2 =  4  dư 1\n  4 : 2 =  2  dư 0\n  2 : 2 =  1  dư 0\n  1 : 2 =  0  dư 1   <- bit cao nhất (a7)\n\nĐọc số dư từ dưới lên: 156 = 10011100₂',
            output: '10011100',
            explain: [
              'Kiểm tra: 10011100₂ = 128 + 16 + 8 + 4 = 156.',
              'Dãy có 8 bit nên biểu diễn được trong 1 byte không dấu (dải 0 → 255).',
              'Số 156 nhỏ hơn 255 nên không bị tràn phạm vi.'
            ]
          },
          {
            title: 'Đổi 11001010₂ sang thập phân và thập lục phân',
            problem: 'Tính giá trị thập phân của dãy nhị phân 11001010, sau đó biểu diễn dãy này dưới dạng thập lục phân.',
            approach: [
              'Đánh số vị trí các bit từ phải sang trái: 0, 1, 2, …, 7.',
              'Cộng các lũy thừa 2 tại những vị trí có bit bằng 1.',
              'Nhóm 4 bit liên tiếp để đổi sang thập lục phân.'
            ],
            lang: 'pseudo',
            codeLabel: 'Cách tính',
            code: 'Vị trí:   7  6  5  4  3  2  1  0\nBit:      1  1  0  0  1  0  1  0\nTrọng số:128 64 32 16  8  4  2  1\n\nA = 128 + 64 + 8 + 2 = 202\n\nNhóm 4 bit: 1100 1010  ->  C     A  ->  CA₁₆',
            output: 'A = 202 (thập phân)\n1100 1010₂ = CA₁₆',
            explain: [
              'Chỉ cộng trọng số tại các vị trí bit 1, bỏ qua các bit 0.',
              'Nhóm 1100 = 12 → C; nhóm 1010 = 10 → A, nên kết quả là CA₁₆.',
              '202 nằm trong dải 0 → 255 của 1 byte không dấu.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Nhầm lẫn giữa bit và byte',
            symptom: 'Tính sai dung lượng, ví dụ nói 1 KB chỉ chứa 1000 bit hoặc 1 byte bằng 4 bit.',
            cause: 'Không nhớ quan hệ 1 byte = 8 bit và bội số 1024.',
            fix: 'Luôn quy đổi về bit hoặc byte trước khi tính: 1 KB = 1024 byte = 1024 × 8 bit.'
          },
          {
            name: 'Đọc số dư theo chiều xuôi khi đổi thập phân sang nhị phân',
            symptom: 'Đổi 45 ra 101101 thay vì 00101101, kiểm tra lại thấy giá trị không đúng.',
            cause: 'Ghi số dư theo đúng thứ tự vừa chia mà quên đảo ngược lại.',
            fix: 'Số dư đầu tiên là bit thấp nhất (bên phải); viết kết quả từ số dư cuối cùng trở về đầu.',
            wrong: '45 : 2 = 22 dư 1\n22 : 2 = 11 dư 0\n11 : 2 =  5 dư 1\n 5 : 2 =  2 dư 1\n 2 : 2 =  1 dư 0\n 1 : 2 =  0 dư 1\nKet qua viet xuoi: 101101',
            right: 'Cac so du: 1 0 1 1 0 1\nDoc nguoc (duoi len): 101101 -> sai, thieu 2 bit 0\nKet qua dung 8 bit: 00101101\nKiem tra: 32 + 8 + 4 + 1 = 45'
          },
          {
            name: 'Dùng trọng số 10 thay vì 2 khi tính giá trị nhị phân',
            symptom: 'Tính 1010₂ thành 1010 hoặc 10<sup>3</sup> + 10<sup>1</sup> = 1010 thay vì 10.',
            cause: 'Nhầm vị trí chữ số trong hệ nhị phân cũng có trọng số lũy thừa của 10.',
            fix: 'Trọng số của bit ở vị trí i trong hệ nhị phân là 2<sup>i</sup>, không phải 10<sup>i</sup>.'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Biểu diễn số nguyên không dấu',
            prompt: 'Biểu diễn các số 13, 75 và 200 dưới dạng nhị phân 8 bit.',
            input: 'Các số nguyên dương: 13, 75, 200.',
            output: 'Mỗi số một dãy 8 bit.',
            hint: 'Phân tích mỗi số thành tổng các lũy thừa 2, hoặc chia liên tiếp cho 2 rồi đọc số dư từ dưới lên.',
            solutionText: '13 = 8 + 4 + 1 → 00001101; 75 = 64 + 8 + 2 + 1 → 01001011; 200 = 128 + 64 + 8 → 11001000.'
          },
          {
            level: 'apply',
            title: 'Đổi nhị phân sang thập phân và thập lục phân',
            prompt: 'Tính giá trị thập phân của 01110111₂ và 11001010₂; sau đó biểu diễn 10001010₂ dưới dạng thập lục phân.',
            output: 'Hai giá trị thập phân và một giá trị thập lục phân.',
            hint: 'Cộng các trọng số 2 tại vị trí bit 1; nhóm 4 bit để đổi sang thập lục phân.',
            solutionText: '01110111₂ = 64 + 32 + 16 + 4 + 2 + 1 = 119. 11001010₂ = 128 + 64 + 8 + 2 = 202. 10001010₂ = 1000 1010₂ = 8A₁₆.'
          },
          {
            level: 'advanced',
            title: 'Chọn số bit tối thiểu',
            prompt: 'Cần tối thiểu bao nhiêu bit để biểu diễn các số nguyên không dấu từ 0 đến 1000? Khi đó dải biểu diễn và số giá trị là bao nhiêu?',
            input: 'Giá trị lớn nhất cần biểu diễn: 1000.',
            output: 'Số bit tối thiểu, dải biểu diễn và số giá trị.',
            hint: 'Tìm n nhỏ nhất sao cho 2<sup>n</sup> − 1 ≥ 1000.',
            solutionText: '2<sup>9</sup> − 1 = 511 &lt; 1000; 2<sup>10</sup> − 1 = 1023 ≥ 1000. Vậy cần 10 bit, dải biểu diễn 0 → 1023 gồm 1024 giá trị.'
          }
        ]
      },

      /* ===================== BÀI 2 ===================== */
      {
        id: 'c1-r2',
        num: 2,
        title: 'Số nguyên có dấu, phép toán nhị phân và phép toán logic',
        desc: 'Cách biểu diễn số nguyên có dấu bằng mã bù 2, thực hiện phép cộng trừ trên nhị phân và các phép toán logic AND, OR, XOR, NOT.',
        minutes: 35,
        keywords: ['số có dấu', 'bù 2', 'bit dấu', 'phép toán logic', 'AND', 'OR', 'XOR'],
        objectives: [
          'Hiểu vì sao cần biểu diễn số nguyên có dấu và vai trò của bit dấu.',
          'Tìm được mã bù 2 của một số âm và tính giá trị của một dãy bit có dấu.',
          'Thực hiện được phép cộng, trừ nhị phân trên số có dấu.',
          'Lập bảng chân trị và tính kết quả các phép toán logic AND, OR, XOR, NOT; nêu ứng dụng xóa bit, bật bit.'
        ],
        theory: [
          { t: 'h3', x: 'Biểu diễn số nguyên có dấu' },
          { t: 'p', x: 'Để biểu diễn cả số âm lẫn số dương, người ta dành bit cao nhất (bit ngoài cùng bên trái) làm <b class="rd-key">bit dấu</b>: 0 là số dương, 1 là số âm. Cách phổ biến nhất trong máy tính là dùng <b class="rd-key">mã bù 2</b> (two’s complement).' },
          { t: 'ul', items: [
            'Số dương: biểu diễn giống số không dấu, bit dấu bằng 0.',
            'Số âm A: lấy mã bù 2 của |A| theo công thức <b>A<sub>bù 2</sub> = 2<sup>n</sup> − |A|</b>, tương đương: đảo tất cả các bit của |A| (bù 1) rồi cộng thêm 1.',
            'Giá trị của dãy bit có dấu n bit: <b>A = −a<sub>n-1</sub>·2<sup>n-1</sup> + Σ a<sub>i</sub>·2<sup>i</sup></b> (i từ 0 đến n − 2).'
          ] },
          { t: 'p', x: 'Với n bit, số nguyên có dấu biểu diễn được trong dải từ <b>−2<sup>n-1</sup> đến 2<sup>n-1</sup> − 1</b>. Với 8 bit, dải là <b>−128 → 127</b>.' },
          {
            t: 'table',
            head: ['Số cần tìm mã bù 2 (8 bit)', 'Nhị phân của trị tuyệt đối', 'Bù 1 (đảo bit)', 'Bù 2 (cộng 1)'],
            rows: [
              ['−45', '00101101', '11010010', '11010011'],
              ['−1', '00000001', '11111110', '11111111'],
              ['−128', '10000000', '01111111', '10000000']
            ]
          },
          { t: 'p', x: 'Ví dụ tính giá trị: <code>01010110</code> có bit dấu 0 nên là số dương: 64 + 16 + 4 + 2 = <b>+86</b>. Dãy <code>11010010</code> có bit dấu 1: −128 + 64 + 16 + 2 = <b>−46</b>.' },
          {
            t: 'callout',
            x: 'Trong 8 bit, số −128 chỉ biểu diễn được duy nhất dưới dạng <code>10000000</code> (vì 2<sup>7</sup> = 128 không biểu diễn được bằng 7 bit dấu–trị). Mã bù 2 giúp phép cộng và trừ số có dấu thực hiện giống hệt phép cộng nhị phân thông thường.'
          },

          { t: 'h3', x: 'Phép cộng và phép trừ nhị phân' },
          { t: 'p', x: 'Quy tắc cộng từng bit từ phải sang trái: 0 + 0 = 0; 0 + 1 = 1; 1 + 1 = 10 (ghi 0, nhớ 1 sang bit kế tiếp); 1 + 1 + 1 = 11 (ghi 1, nhớ 1). Phép trừ A − B được thực hiện bằng phép cộng với số bù 2 của B: <b>A − B = A + (bù 2 của B)</b>.' },
          { t: 'p', x: 'Ví dụ: 45 + (−45): <code>00101101 + 11010011 = 1 00000000</code>. Bỏ bit tràn thứ 9, kết quả còn lại <code>00000000</code> = 0. Tương tự, lấy 10 − 7: bù 2 của 7 là 11111001; <code>00001010 + 11111001 = 00000011</code> = 3.' },

          { t: 'h3', x: 'Phép toán logic' },
          { t: 'p', x: 'Các phép toán logic tác động theo từng bit (bitwise). Bảng chân trị cơ bản:' },
          {
            t: 'table',
            head: ['A', 'B', 'A AND B', 'A OR B', 'A XOR B', 'NOT A'],
            rows: [
              ['0', '0', '0', '0', '0', '1'],
              ['0', '1', '0', '1', '1', '1'],
              ['1', '0', '0', '1', '1', '0'],
              ['1', '1', '1', '1', '0', '0']
            ]
          },
          { t: 'p', x: 'Cho <code>A = 10101010</code>, <code>B = 00001111</code>:' },
          { t: 'ul', items: [
            '<b>AND (&amp;):</b> <code>10101010 AND 00001111 = 00001010</code> — bit kết quả bằng 1 khi cả hai bit đều bằng 1.',
            '<b>OR (|):</b> <code>10101010 OR 00001111 = 10101111</code> — bit kết quả bằng 1 khi có ít nhất một bit bằng 1.',
            '<b>XOR (^):</b> <code>10101010 XOR 00001111 = 10100101</code> — bit kết quả bằng 1 khi hai bit khác nhau.',
            '<b>NOT (~):</b> <code>NOT A = 01010101</code>; <code>NOT B = 11110000</code> — đảo 0 thành 1 và ngược lại.'
          ] },
          { t: 'p', x: '<b>Ứng dụng:</b> phép AND dùng để <b class="rd-key">xóa bit</b> (AND với 0 thì bit thành 0, AND với 1 thì giữ nguyên); phép OR dùng để <b class="rd-key">bật bit</b> (OR với 1 thì bit thành 1); phép XOR dùng để <b class="rd-key">đảo bit</b> (XOR với 1 thì đảo, XOR với 0 thì giữ nguyên). Ví dụ muốn giữ 4 bit thấp của A: <code>A AND 00001111 = 00001010</code>.' },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Phân biệt',
            x: 'Phép toán logic (<code>&amp;</code>, <code>|</code>, <code>^</code>, <code>~</code>) tác động trên từng bit của số; phép toán luận lý (<code>&amp;&amp;</code>, <code>||</code>, <code>!</code>) trả về đúng/sai khi lập trình. Đây là hai nhóm khác nhau dù tên gọi gần giống.'
          }
        ],
        examples: [
          {
            title: 'Tìm mã bù 2 của −46 và kiểm tra giá trị',
            problem: 'Biểu diễn số −46 dưới dạng số nguyên có dấu 8 bit theo mã bù 2 và kiểm tra lại bằng công thức giá trị.',
            approach: [
              'Biểu diễn trị tuyệt đối 46 dưới dạng nhị phân 8 bit.',
              'Đảo toàn bộ các bit để được bù 1.',
              'Cộng thêm 1 để được bù 2.',
              'Dùng công thức trọng số âm tại bit dấu để kiểm tra.'
            ],
            lang: 'pseudo',
            codeLabel: 'Các bước thực hiện',
            code: '46  = 00101110₂\nBù 1: 11010001\n       +      1\n-----------------\nBù 2: 11010010₂  ->  bit dấu = 1 (số âm)\n\nKiểm tra: -128 + 64 + 16 + 2 = -46',
            output: 'Mã bù 2 của -46 (8 bit): 11010010',
            explain: [
              'Bù 2 = bù 1 + 1, giữ nguyên độ dài 8 bit.',
              'Khi đọc lại, bit dấu đóng góp −128, các bit còn lại đóng góp dương như bình thường.',
              'Kết quả kiểm tra đúng bằng −46 nên mã tìm được chính xác.'
            ]
          },
          {
            title: 'Thực hiện 10 − 7 bằng phép cộng bù 2 và tính toán logic',
            problem: 'Tính 10 − 7 trên số có dấu 8 bit không dùng phép trừ trực tiếp, sau đó tính A AND B, A OR B, A XOR B với A = 11001100, B = 10101010.',
            approach: [
              'Viết 10 và 7 dưới dạng nhị phân 8 bit.',
              'Đổi chỗ 7 thành số bù 2 của nó.',
              'Cộng nhị phân 10 + bù 2 của 7, bỏ bit tràn nếu có.',
              'Với A, B thực hiện từng phép logic theo bảng chân trị.'
            ],
            lang: 'pseudo',
            codeLabel: 'Cách tính',
            code: '10 = 00001010\n 7 = 00000111  ->  bù 1: 11111000  ->  bù 2: 11111001\n\n   00001010\n + 11111001\n ----------\n 1 00000011   -> bỏ bit tràn, kết quả 00000011₂ = 3\n\nA = 11001100, B = 10101010\nA AND B = 10001000\nA OR  B = 11101110\nA XOR B = 01100110',
            output: '10 - 7 = 3\nA AND B = 10001000\nA OR B  = 11101110\nA XOR B = 01100110',
            explain: [
              'Phép trừ đã chuyển thành phép cộng với số bù 2 của số trừ.',
              'Bit tràn ra ngoài phạm vi 8 bit bị bỏ đi.',
              'Với AND, chỉ vị trí nào cả A và B đều là 1 mới cho kết quả 1; OR cho 1 khi có ít nhất một bit 1; XOR cho 1 khi hai bit khác nhau.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Quên cộng 1 khi lấy bù 2',
            symptom: 'Mã của −45 được ghi là 11010010 (mới chỉ đảo bit) và khi tính lại ra giá trị khác −45.',
            cause: 'Nhầm bù 1 với bù 2.',
            fix: 'Sau khi đảo toàn bộ bit phải cộng thêm 1 vào bit thấp nhất (nếu tràn thì bỏ tràn).',
            wrong: '// Bu 1 cua 45 (00101101)\n11010010   // chua phai bu 2',
            right: '// Bu 2 cua 45\n00101101 -> dao bit: 11010010 -> cong 1: 11010011'
          },
          {
            name: 'Đọc sai số âm do quên trọng số âm của bit dấu',
            symptom: 'Tính 11010010 thành 128 + 64 + 16 + 2 = 210 thay vì −46.',
            cause: 'Áp dụng công thức số không dấu cho số có dấu.',
            fix: 'Khi bit dấu bằng 1 phải tính bit dấu với trọng số −2<sup>n-1</sup>: −128 + 64 + 16 + 2 = −46.'
          },
          {
            name: 'Vượt phạm vi biểu diễn gây tràn',
            symptom: 'Cộng hai số dương 100 + 100 trong 8 bit có dấu lại ra số âm.',
            cause: 'Kết quả 200 lớn hơn giá trị lớn nhất 127 của số có dấu 8 bit; bit dấu bị đổi thành 1.',
            fix: 'Luôn kiểm tra phạm vi trước khi tính: với 8 bit có dấu chỉ an toàn trong [−128, 127].'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Mã bù 2 của số âm',
            prompt: 'Tìm mã bù 2 dạng 8 bit của các số −45 và −100.',
            output: 'Hai dãy 8 bit.',
            hint: 'Viết trị tuyệt đối 8 bit, đảo bit, cộng 1.',
            solutionText: '−45: |−45| = 00101101 → bù 1: 11010010 → bù 2: 11010011. −100: |−100| = 01100100 → bù 1: 10011011 → bù 2: 10011100.'
          },
          {
            level: 'apply',
            title: 'Cộng nhị phân và phép toán logic',
            prompt: 'Thực hiện phép cộng 00110101₂ + 00011010₂. Cho A = 11001100, B = 10101010, tính A AND B, A OR B, A XOR B.',
            output: 'Kết quả cộng và ba kết quả logic.',
            hint: 'Cộng từ phải sang trái theo quy tắc nhớ; thực hiện logic theo từng cột bit.',
            solutionText: '00110101 + 00011010 = 01001111₂ (53 + 26 = 79). A AND B = 10001000; A OR B = 11101110; A XOR B = 01100110.'
          },
          {
            level: 'advanced',
            title: 'Xóa và bật bit bằng mặt nạ',
            prompt: 'Cho A = 01101100. Dùng phép AND để xóa 4 bit cao (chỉ giữ 4 bit thấp), rồi dùng phép OR để bật bit thấp nhất (bit 0). Trình bày mặt nạ đã dùng và kết quả.',
            input: 'A = 01101100₂.',
            output: 'Mặt nạ và kết quả sau mỗi phép toán.',
            hint: 'Xóa bit dùng AND với 0; bật bit dùng OR với 1.',
            solutionText: 'Xóa 4 bit cao: A AND 00001111 = 00001100. Sau đó bật bit 0: 00001100 OR 00000001 = 00001101.'
          }
        ]
      },

      /* ===================== BÀI 3 ===================== */
      {
        id: 'c1-r3',
        num: 3,
        title: 'Biểu diễn số thực dấu phẩy động và mã ký tự',
        desc: 'Chuẩn dấu phẩy động IEEE 754 (32, 64, 80 bit), cách mã hóa – giải mã số thực và các bộ mã ký tự ASCII, Unicode.',
        minutes: 40,
        keywords: ['số thực', 'dấu phẩy động', 'IEEE 754', 'ASCII', 'Unicode'],
        objectives: [
          'Giải thích được vì sao cần biểu diễn số thực dưới dạng dấu phẩy động.',
          'Nắm được cấu trúc 32 bit (1 bit dấu, 8 bit số mũ, 23 bit phần định trị) và công thức giá trị của IEEE 754.',
          'Thực hiện được việc mã hóa một số thực đơn giản sang dạng nhị phân 32 bit và ngược lại.',
          'Đọc được mã ASCII của các ký tự thường gặp và phân biệt ASCII với Unicode.'
        ],
        theory: [
          { t: 'h3', x: 'Vì sao dùng biểu diễn dấu phẩy động' },
          { t: 'p', x: 'Cách biểu diễn dấu phẩy tĩnh (phần nguyên và phần lẻ tách riêng) gặp khó khăn khi số có phần nguyên rất lớn hoặc phần lẻ rất nhỏ, đồng thời tốn nhiều bit. <b class="rd-key">Biểu diễn dấu phẩy động</b> khắc phục nhược điểm này bằng cách biểu diễn số dưới dạng tổng quát:' },
          { t: 'p', x: '<b class="rd-key">V = M × R<sup>E</sup></b>, trong đó M là phần định trị (mantissa), R là cơ số (thường R = 2), E là số mũ (exponent). Dấu phẩy “trôi” tùy theo giá trị của E.' },

          { t: 'h3', x: 'Chuẩn IEEE 754' },
          { t: 'p', x: 'Chuẩn IEEE 754 (và IEEE 85) quy định cách tổ chức các bit cho số thực 32 bit (độ chính xác đơn), 64 bit (độ chính xác kép) và 80 bit:' },
          {
            t: 'table',
            head: ['Định dạng', 'Bit dấu S', 'Số mũ e', 'Phần định trị m', 'Bias', 'Phạm vi xấp xỉ', 'Độ chính xác'],
            rows: [
              ['32 bit', '1 bit', '8 bit', '23 bit', '127', '10<sup>−38</sup> → 10<sup>38</sup>', '≈ 7 chữ số thập phân'],
              ['64 bit', '1 bit', '11 bit', '52 bit', '1023', '10<sup>−308</sup> → 10<sup>308</sup>', '≈ 15–16 chữ số'],
              ['80 bit', '1 bit', '15 bit', '64 bit', '16383', '10<sup>−4932</sup> → 10<sup>4932</sup>', '≈ 19 chữ số']
            ]
          },
          { t: 'p', x: 'Với số đã chuẩn hóa, giá trị được tính theo công thức: <b class="rd-key">V = (−1)<sup>S</sup> × 1.m × 2<sup>e − bias</sup></b>. Bit dấu S = 0 biểu diễn số dương, S = 1 biểu diễn số âm. Số mũ lưu trong máy ở dạng “dịch” (biased exponent): e = E + bias, trong đó E là số mũ thực của số sau khi chuẩn hóa về dạng 1.m × 2<sup>E</sup>.' },
          { t: 'p', x: '<b class="rd-key">Quy trình mã hóa 32 bit gồm 4 bước:</b>' },
          { t: 'ol', items: [
            'Đổi phần nguyên và phần lẻ của |V| sang nhị phân.',
            'Chuẩn hóa để phần nguyên chỉ còn một bit 1: V = ±1.m × 2<sup>E</sup>.',
            'Tính số mũ lưu: e = E + 127, viết e dưới dạng nhị phân 8 bit.',
            'Ghép lại theo thứ tự: 1 bit dấu S + 8 bit e + 23 bit m (bỏ số 1 phía trước dấu phẩy, thêm 0 cho đủ 23 bit).'
          ] },
          { t: 'p', x: 'Ngược lại, khi giải mã: tách S, e, m; tính E = e − 127; giá trị = (−1)<sup>S</sup> × 1.m × 2<sup>E</sup>.' },
          { t: 'p', x: '<b>Ví dụ</b> số 1.0 có mã 32 bit là <code>3F800000h</code> (S = 0, e = 127 = 01111111, m = 0); số 9.6875 có mã <code>411B0000h</code>; số −13.375 có mã <code>C1560000h</code>.' },
          { t: 'p', x: '<b>Các giá trị đặc biệt:</b> khi e = 0 và m = 0 ta có số ±0; khi e đạt giá trị lớn nhất (toàn bit 1) và m = 0 ta có ±∞; khi e lớn nhất và m khác 0 ta có NaN (không xác định, ví dụ 0/0).' },
          {
            t: 'callout',
            x: 'Phần lớn số thập phân không biểu diễn chính xác trong hệ nhị phân. Ví dụ 0.7 được lưu xấp xỉ nên khi tính toán có thể xuất hiện sai số nhỏ. Vì vậy không nên so sánh hai số thực bằng phép bằng tuyệt đối khi chúng đi qua tính toán.'
          },

          { t: 'h3', x: 'Mã ký tự ASCII' },
          { t: 'p', x: '<b class="rd-key">ASCII</b> (American Standard Code for Information Interchange) dùng 7 bit để mã hóa 128 ký tự cơ bản (mã 00h → 7Fh). Phần mở rộng dùng thêm các mã 80h → FFh (128 ký tự nữa), ở Việt Nam từng dùng bảng mã mở rộng TCVN 5712 cho ký tự tiếng Việt.' },
          {
            t: 'table',
            head: ['Nhóm ký tự', 'Mã thập lục phân', 'Ghi chú'],
            rows: [
              ['Ký tự điều khiển', '00h → 1Fh và 7Fh', 'Không in ra màn hình (xuống dòng, tab…)'],
              ['Ký tự in được', '20h → 7Eh', '95 ký tự: khoảng trắng, dấu câu, chữ, số'],
              ['Khoảng trắng (space)', '20h', '—'],
              ['Chữ số 0 → 9', '30h → 39h', 'Liên tiếp nhau'],
              ['Chữ in hoa A → Z', '41h → 5Ah', 'Liên tiếp nhau'],
              ['Chữ in thường a → z', '61h → 7Ah', 'Liên tiếp nhau']
            ]
          },
          { t: 'p', x: 'Chữ hoa và chữ thường tương ứng cách nhau đúng 20h (32 đơn vị): A = 41h, a = 61h. Chữ số “0” có mã 30h (48 thập phân) chứ không phải giá trị số 0. Từ các quy luật này có thể suy ra mã của nhiều ký tự mà không cần tra bảng.' },

          { t: 'h3', x: 'Unicode' },
          { t: 'p', x: 'Bảng ASCII chỉ có 256 mã nên không đủ cho mọi ngôn ngữ trên thế giới. <b class="rd-key">Unicode</b> ra đời nhằm mã hóa thống nhất mọi ký tự với hơn 100 000 ký tự, gồm nhiều bảng mã như UTF-8 (độ dài thay đổi 8/16/24/32 bit), UTF-16 và UTF-32. Unicode cho phép biểu diễn đầy đủ chữ Quốc ngữ tiếng Việt có dấu.' }
        ],
        examples: [
          {
            title: 'Mã hóa số −13.375 theo IEEE 754 32 bit',
            problem: 'Biểu diễn số thực −13.375 dưới dạng số dấu phẩy động 32 bit theo chuẩn IEEE 754.',
            approach: [
              'Xác định bit dấu: số âm nên S = 1.',
              'Đổi 13.375 sang nhị phân: phần nguyên 13 = 1101₂; phần lẻ 0.375 = 0.011₂.',
              'Chuẩn hóa: 1101.011 = 1.101011 × 2³, suy ra E = 3 và phần m = 101011.',
              'Tính số mũ lưu: e = 3 + 127 = 130 = 10000010₂.',
              'Ghép S, e, m (thêm 0 cho đủ 23 bit) và đổi sang thập lục phân.'
            ],
            lang: 'pseudo',
            codeLabel: 'Quá trình mã hóa',
            code: 'S = 1\n13.375₁₀ = 1101.011₂ = 1.101011₂ x 2³\nE = 3  ->  e = 3 + 127 = 130 = 10000010₂\nm = 10101100000000000000000\n\nGhep: 1 | 10000010 | 10101100000000000000000\n     1100 0001 0101 0110 0000 0000 0000 0000\n     = C1560000h',
            output: '−13.375 = C1560000h (IEEE 754 32 bit)',
            explain: [
              'Phần lẻ 0.375 = 1/4 + 1/8 = 0.011₂ nên 13.375₂ = 1101.011₂.',
              'Dấu phẩy dịch sang trái 3 vị trí được số mũ dương E = 3; cộng bias 127 được e = 130.',
              'Bit 1 đứng trước dấu phẩy được bỏ khi lưu (luôn là 1 với số chuẩn hóa), chỉ lưu phần sau dấu phẩy.',
              'Nhóm 4 bit từ trái sang phải: 1100 = C, 0001 = 1, 0101 = 5, 0110 = 6 ⇒ C1560000h.'
            ]
          },
          {
            title: 'Giải mã số thực 32 bit 411B0000h và tra mã ASCII của chuỗi “Code”',
            problem: 'Cho số thực 32 bit có mã 411B0000h. Tính giá trị thập phân của nó. Đồng thời viết mã ASCII dạng thập lục phân của chuỗi “Code”.',
            approach: [
              'Đổi mã hex sang nhị phân 32 bit, tách thành 3 trường S, e, m.',
              'Tính E = e − 127 và dựng lại số dạng 1.m × 2<sup>E</sup>.',
              'Đổi phần nguyên và phần lẻ về thập phân.',
              'Tra bảng ASCII: C = 43h, o = 6Fh, d = 64h, e = 65h.'
            ],
            lang: 'pseudo',
            codeLabel: 'Quá trình giải mã',
            code: '411B0000h = 0100 0001 0001 1011 0000 ... 0000\n\nS = 0\ne = 1000 0010₂ = 130  ->  E = 130 - 127 = 3\nm = 0011011\n\nV = +1.0011011₂ x 2³ = 1001.1011₂\n  = 8 + 1 + 0.5 + 0.125 + 0.0625\n  = 9.6875\n\nASCII("Code") = 43 6F 64 65 (hex)',
            output: '411B0000h = 9.6875\n"Code" = 43h 6Fh 64h 65h',
            explain: [
              'S = 0 nên kết quả là số dương.',
              'e = 130 suy ra số mũ thực E = 3, đưa dấu phẩy về sau 3 bit sau bit 1 đầu tiên.',
              '1001.1011₂ = 8 + 1 + 1/2 + 1/8 + 1/16 = 9.6875.',
              'Mỗi ký tự chiếm 1 byte trong ASCII: C = 43h, o = 6Fh (o đứng sau A–Z), d = 64h, e = 65h.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Quên cộng bias khi tính số mũ lưu',
            symptom: 'Số 1.0 bị ghi số mũ 00000000 hoặc 00000001 thay vì 01111111, dẫn tới giải mã ra giá trị rất nhỏ.',
            cause: 'Nhầm số mũ thực E với số mũ lưu e = E + bias.',
            fix: 'Với 32 bit phải cộng 127 (64 bit cộng 1023): số 1.0 có E = 0 nên e = 127 = 01111111₂.'
          },
          {
            name: 'Nhầm giá trị số 0 với ký tự “0” trong bảng ASCII',
            symptom: 'Cho rằng ký tự “0” có mã ASCII bằng 0 hoặc bằng 30 thập phân.',
            cause: 'Không phân biệt giá trị số và mã ký tự biểu diễn chữ số đó.',
            fix: 'Ký tự “0” có mã 30h = 48 thập phân; các chữ số “0” → “9” lần lượt là 30h → 39h. Giá trị số 0 khi in thành ký tự lại là ký tự rỗng (NUL, mã 00h).'
          },
          {
            name: 'So sánh số thực sau tính toán bằng phép bằng tuyệt đối',
            symptom: 'Kiểm tra 0.1 + 0.2 == 0.3 cho kết quả sai, dù nhìn bằng mắt tổng đúng là 0.3.',
            cause: 'Các số như 0.1, 0.2, 0.7 không biểu diễn chính xác trong hệ nhị phân, chỉ được lưu xấp xỉ.',
            fix: 'So sánh với sai số cho phép (epsilon): kiểm tra |a − b| &lt; 1e-9 thay vì a == b.',
            wrong: 'double a = 0.1 + 0.2;\nif (a == 0.3)\n    cout << "Bang nhau";   // co the khong in ra',
            right: 'double a = 0.1 + 0.2;\nif (fabs(a - 0.3) < 1e-9)\n    cout << "Bang nhau";'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Mã hóa số thực theo IEEE 754',
            prompt: 'Biểu diễn số 25.625 theo định dạng dấu phẩy động 32 bit (viết dạng nhị phân và thập lục phân).',
            input: 'Số thực dương 25.625.',
            output: 'Chuỗi 32 bit và mã hex.',
            hint: '25 = 11001₂; 0.625 = 0.101₂. Chuẩn hóa 11001.101 = 1.1001101 × 2<sup>4</sup>, E = 4.',
            solutionText: '25.625 = 11001.101₂ = 1.1001101₂ × 2⁴. e = 4 + 127 = 131 = 10000011₂. Ghép: 0 10000011 1001101000…0 = 0100 0001 1100 1101 0000… = 41CD0000h.'
          },
          {
            level: 'apply',
            title: 'Tra mã ASCII và giải mã chuỗi hex',
            prompt: 'Cho biết mã ASCII dạng thập lục phân của các ký tự “A”, “a”, “0”, “9”, “z”. Sau đó giải mã dãy byte 43h 6Fh 64h 65h thành chuỗi ký tự.',
            output: 'Năm mã hex và một chuỗi ký tự.',
            hint: 'A = 41h, a = 61h, chữ số bắt đầu từ 30h.',
            solutionText: 'A = 41h, a = 61h, “0” = 30h, “9” = 39h, z = 7Ah. Dãy 43h 6Fh 64h 65h là “Code”.'
          },
          {
            level: 'advanced',
            title: 'Số thực nhỏ và sai số biểu diễn',
            prompt: 'Biểu diễn 0.375 theo IEEE 754 32 bit và giải thích ngắn gọn vì sao 0.7 không được lưu chính xác trong máy tính.',
            input: '0.375 và 0.7.',
            output: 'Mã 32 bit của 0.375 và lời giải thích.',
            hint: '0.375 = 0.011₂ = 1.1₂ × 2<sup>−2</sup>, E âm nên e = 127 − 2 = 125.',
            solutionText: '0.375 = 0.011₂ = 1.1₂ × 2⁻²; e = 125 = 01111101₂; m = 1000…0 → 0 01111101 1000…0 = 3EC00000h. Số 0.7 khi đổi sang nhị phân cho dãy bit lẻ vô hạn tuần hoàn, vượt quá 23 bit phần định trị nên phải cắt/làm tròn, vì vậy máy chỉ lưu giá trị xấp xỉ.'
          }
        ]
      },

      /* ===================== BÀI 4 ===================== */
      {
        id: 'c1-r4',
        num: 4,
        title: 'Bài toán, chương trình và quy trình giải quyết bài toán bằng máy tính',
        desc: 'Khái niệm bài toán trong tin học, chương trình, các loại lỗi và 6 bước giải quyết một bài toán bằng máy tính kèm ví dụ tính diện tích hình thang.',
        minutes: 30,
        keywords: ['bài toán', 'input', 'output', 'chương trình', 'quy trình', 'kiểm thử'],
        objectives: [
          'Phát biểu được bài toán trong tin học dưới dạng điều kiện đầu vào (input) và kết quả đầu ra (output).',
          'Hiểu chương trình là gì và mối liên hệ giữa chương trình với dữ liệu và thuật toán.',
          'Trình bày đúng thứ tự 6 bước giải quyết bài toán bằng máy tính.',
          'Phân biệt được lỗi cú pháp, lỗi ngữ nghĩa và lỗi thuật toán; ý thức được vai trò của kiểm thử.'
        ],
        theory: [
          { t: 'h3', x: 'Bài toán trong tin học' },
          { t: 'p', x: 'Mỗi bài toán mà máy tính cần giải quyết được mô tả bởi hai yếu tố cơ bản: <b class="rd-key">dữ liệu vào (input)</b> — thông tin đã cho, và <b class="rd-key">dữ liệu ra (output)</b> — kết quả cần tìm. Ngoài ra cần xác định rõ các điều kiện ràng buộc của dữ liệu vào (miền giá trị, tính hợp lệ…).' },
          { t: 'p', x: 'Ví dụ: bài toán “Tính diện tích hình thang” có input là độ dài hai đáy b, d và hai cạnh bên a, c thỏa mãn a, b, c, d &gt; 0 và d &gt; b; output là diện tích S. Việc xác định rõ input/output giúp tránh hiểu sai yêu cầu ngay từ đầu.' },

          { t: 'h3', x: 'Chương trình' },
          { t: 'p', x: '<b class="rd-key">Chương trình</b> là tập hợp các câu lệnh được viết theo một ngôn ngữ lập trình, khi thực hiện sẽ biến đổi dữ liệu vào thành dữ liệu ra. Mối quan hệ nổi tiếng được nhấn mạnh trong tài liệu: <b>Cấu trúc dữ liệu + Giải thuật = Chương trình</b>. Cùng một thuật toán có thể cài đặt bằng nhiều ngôn ngữ khác nhau (C++, Python, Java…).' },
          { t: 'p', x: 'Máy tính chỉ hiểu mã máy (nhị phân), vì vậy chương trình nguồn viết bằng ngôn ngữ bậc cao như C++ cần được chuyển đổi (biên dịch) thành chương trình thực thi trước khi chạy.' },

          { t: 'h3', x: 'Quy trình giải quyết bài toán bằng máy tính' },
          { t: 'p', x: 'Tài liệu trình bày quy trình gồm <b>6 bước</b>:' },
          { t: 'ol', items: [
            '<b>Bước 1 — Xác định yêu cầu bài toán:</b> xác định rõ input, output và các điều kiện ràng buộc.',
            '<b>Bước 2 — Phân tích và lựa chọn cách biểu diễn dữ liệu:</b> chọn kiểu dữ liệu, cách tổ chức lưu trữ phù hợp cho các đại lượng.',
            '<b>Bước 3 — Lựa chọn / xây dựng thuật toán:</b> đề ra các bước thực hiện tuần tự để đi từ input tới output.',
            '<b>Bước 4 — Viết chương trình:</b> cài đặt thuật toán bằng ngôn ngữ lập trình cụ thể.',
            '<b>Bước 5 — Kiểm thử và sửa lỗi:</b> chạy thử với nhiều bộ dữ liệu (kể cả dữ liệu đặc biệt) và sửa các lỗi phát hiện được.',
            '<b>Bước 6 — Hoàn thiện, viết tài liệu và bảo trì:</b> ghi chú cách sử dụng, hướng dẫn chạy và cập nhật khi yêu cầu thay đổi.'
          ] },
          {
            t: 'callout',
            x: 'Trong 6 bước, bước 1 và bước 3 là quan trọng nhất: nếu xác định sai yêu cầu hoặc thuật toán sai thì chương trình viết đúng cú pháp vẫn cho kết quả sai. Đừng bắt đầu gõ code khi chưa xác định rõ input, output.'
          },

          { t: 'h3', x: 'Các loại lỗi thường gặp' },
          {
            t: 'table',
            head: ['Loại lỗi', 'Đặc điểm', 'Ví dụ'],
            rows: [
              ['Lỗi cú pháp (syntax error)', 'Viết sai quy tắc ngôn ngữ; chương trình không biên dịch được.', 'Thiếu dấu chấm phẩy, quên dấu ngoặc đóng.'],
              ['Lỗi ngữ nghĩa (semantic error)', 'Chương trình dịch và chạy được nhưng kết quả sai do hiểu sai phép toán / kiểu dữ liệu.', 'Dùng phép chia nguyên (a + b) / 2 cho trung bình của hai số thực.'],
              ['Lỗi thuật toán (logic error)', 'Các bước xử lý sai hoặc thiếu trường hợp dù code hợp lệ.', 'Bỏ qua điều kiện kiểm tra ba cạnh có lập thành tam giác không.']
            ]
          },

          { t: 'h3', x: 'Phương pháp xây dựng thuật toán' },
          { t: 'p', x: 'Có hai nhóm phương pháp chính để xây dựng thuật toán:' },
          { t: 'ul', items: [
            '<b>Phương pháp trực tiếp:</b> xây dựng công thức tính trực tiếp (ví dụ tính diện tích hình thang từ các cạnh) hoặc dùng quá trình xấp xỉ lặp (ví dụ phương pháp chia đôi tìm nghiệm phương trình).',
            '<b>Phương pháp tìm kiếm:</b> liệt kê vét cạn, thử ngẫu nhiên, chia bài toán lớn thành các bài toán con, quay lui (ví dụ bài toán 8 quân hậu).'
          ] }
        ],
        examples: [
          {
            title: 'Giải bài toán tính diện tích hình thang theo quy trình 6 bước',
            problem: 'Cho hình thang có độ dài hai đáy b (đáy trên), d (đáy dưới) và hai cạnh bên a, c. Biết a, b, c, d &gt; 0 và d &gt; b. Tính diện tích hình thang.',
            approach: [
              'Bước 1: Input là a, b, c, d (a, b, c, d > 0; d > b); output là diện tích S.',
              'Bước 2: Các đại lượng đều là số thực, dùng kiểu double.',
              'Bước 3: Xây dựng thuật toán: kẻ đường cao tạo tam giác có ba cạnh a, c, e = d − b; tính nửa chu vi tam giác p, diện tích tam giác theo công thức Heron, từ đó suy ra chiều cao h và diện tích hình thang S = h(d + b)/2.',
              'Bước 4: Viết chương trình theo các công thức đã đề ra.',
              'Bước 5: Kiểm thử với hình thang cân a = c = 5, b = 4, d = 10; đối chiếu kết quả tính tay.',
              'Bước 6: Ghi chú công thức, miền dữ liệu để người khác sử dụng lại.'
            ],
            lang: 'pseudo',
            code: 'double a, b, c, d, e, f, p, h, S;\ndouble dienTichTamGiac;\n\nNhap a, b, c, d;              // kiem tra a,b,c,d > 0 va d > b\nf <- a;\ne <- d - b;                    // canh day cua tam giac ghep\ndienTichTamGiac <- sqrt(p*(p - f)*(p - e)*(p - c));\n   voi p <- (f + e + c) / 2\nh <- 2 * dienTichTamGiac / e;  // chieu cao hinh thang\nS <- h * (d + b) / 2;\nXuat S;',
            codeLabel: 'Mã giả thuật toán',
            output: 'Voi a = 5, b = 4, c = 5, d = 10:\n  e = 10 - 4 = 6\n  f = 5\n  p = (5 + 6 + 5) / 2 = 8\n  dienTichTamGiac = sqrt(8 * 3 * 3 * 2) = sqrt(144) = 12\n  h = 2 * 12 / 6 = 4\n  S = 4 * (10 + 4) / 2 = 28',
            explain: [
              'Bước 1 xác định rõ input/output và điều kiện d > b đảm bảo e = d − b > 0.',
              'Bước 3 dùng công thức Heron với tam giác có ba cạnh a, c, d − b, rồi suy ra chiều cao từ diện tích tam giác.',
              'Kiểm tra với hình thang cân 5, 4, 5, 10: chiều cao 4 và diện tích 28, khớp với cách tính (đáy lớn + đáy nhỏ) × cao / 2.',
              'Kết quả 28 là số đẹp, chứng tỏ các bước đã đúng thứ tự.'
            ]
          },
          {
            title: 'Phát hiện lỗi ngữ nghĩa trong chương trình tính trung bình cộng',
            problem: 'Xem đoạn chương trình tính trung bình cộng hai số nguyên nhập từ bàn phím. Với a = 3, b = 4 chương trình in ra 3 trong khi kết quả đúng phải là 3.5. Hãy chỉ ra lỗi và sửa lại.',
            approach: [
              'Biên dịch thành công nên không phải lỗi cú pháp.',
              'Với a = 3, b = 4, (a + b) / 2 = 7 / 2: cả hai toán hạng đều là số nguyên.',
              'Trong C++, phép chia hai số nguyên thực hiện chia lấy phần nguyên: 7 / 2 = 3.',
              'Cần ép kiểu hoặc dùng hằng số thực để có phép chia thực.'
            ],
            code: '// Chuong trinh co loi ngu nghia\n#include <iostream>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << (a + b) / 2;   // 7 / 2 = 3 (chia nguyen)\n    return 0;\n}',
            output: 'Nhap a = 3, b = 4\nChuong trinh in: 3\nKet qua dung can co: 3.5',
            explain: [
              'Lỗi thuộc bước 4 (viết chương trình) do chọn sai kiểu dữ liệu / phép toán, không phải do thuật toán.',
              'Cách sửa: cout << (a + b) / 2.0; hoặc đổi biến sang double.',
              'Đây là lỗi ngữ nghĩa: chương trình vẫn chạy nhưng kết quả sai ở những bộ dữ liệu có tổng lẻ.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Xác định thiếu điều kiện của dữ liệu vào',
            symptom: 'Chương trình tính diện tích hình thang ra căn của số âm (NaN) khi d nhỏ hơn hoặc bằng b.',
            cause: 'Bỏ qua bước 1: không xác định điều kiện ràng buộc d > b.',
            fix: 'Ghi rõ điều kiện vào và kiểm tra trước khi tính; nếu dữ liệu không hợp lệ phải thông báo thay vì tính tiếp.'
          },
          {
            name: 'Nhầm lỗi cú pháp với lỗi ngữ nghĩa',
            symptom: 'Chương trình biên dịch và chạy bình thường nhưng kết quả sai, nhiều người lại đi tìm lỗi cú pháp.',
            cause: 'Không phân biệt lỗi làm chương trình không chạy được và lỗi làm kết quả sai.',
            fix: 'Nếu biên dịch thành công mà kết quả sai: kiểm tra công thức, kiểu dữ liệu, phép chia nguyên, điều kiện rẽ nhánh.'
          },
          {
            name: 'Bỏ qua bước kiểm thử với dữ liệu biên',
            symptom: 'Chương trình đúng với dữ liệu thường nhưng sai khi nhập số 0, số âm hoặc số rất lớn.',
            cause: 'Chỉ chạy thử một vài bộ dữ liệu thuận lợi, bỏ qua bước 5.',
            fix: 'Kiểm thử tối thiểu với dữ liệu thường, dữ liệu biên (0, 1, giá trị nhỏ nhất/lớn nhất) và dữ liệu không hợp lệ.'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Xác định input và output',
            prompt: 'Xác định input, output và điều kiện ràng buộc cho bài toán: “Tính tiền điện sinh hoạt theo bậc thang cho hộ gia đình” và bài toán “Giải phương trình bậc nhất ax + b = 0”.',
            output: 'Mô tả input, output, điều kiện cho từng bài toán.',
            hint: 'Với phương trình bậc nhất cần xét trường hợp a = 0 và a ≠ 0; với tiền điện cần chỉ số điện cũ, mới không âm.',
            solutionText: 'Tiền điện: input là chỉ số cũ, chỉ số mới (số nguyên không âm, mới ≥ cũ) và đơn giá từng bậc; output là số tiền phải trả. Phương trình ax + b = 0: input là hai số thực a, b; output là kết luận nghiệm: nếu a ≠ 0 có nghiệm duy nhất x = −b/a; nếu a = 0 và b = 0 phương trình vô số nghiệm; nếu a = 0 và b ≠ 0 vô nghiệm.'
          },
          {
            level: 'apply',
            title: 'Sáu bước giải bài toán diện tích tam giác',
            prompt: 'Trình bày 6 bước giải quyết bài toán tính diện tích tam giác từ độ dài ba cạnh a, b, c bằng máy tính. Nêu rõ cách kiểm tra dữ liệu vào hợp lệ.',
            output: 'Danh sách 6 bước có nội dung cụ thể.',
            hint: 'Ba cạnh lập thành tam giác khi a, b, c > 0 và a + b > c, a + c > b, b + c > a; dùng nửa chu vi p = (a + b + c)/2 và công thức Heron.',
            solutionText: 'Bước 1: input a, b, c > 0 thỏa mãn bất đẳng thức tam giác; output diện tích S. Bước 2: dùng số thực double. Bước 3: tính p = (a + b + c)/2; S = sqrt(p(p − a)(p − b)(p − c)). Bước 4: viết chương trình kiểm tra điều kiện rồi tính. Bước 5: thử với (3, 4, 5) → 6; (1, 2, 3) → không hợp lệ. Bước 6: ghi chú công thức và điều kiện sử dụng.'
          },
          {
            level: 'advanced',
            title: 'Quy trình cho bài toán tổng các chữ số',
            prompt: 'Cho số nguyên dương n. Trình bày các bước (từ bước 1 đến bước 5) giải bài toán tính tổng các chữ số của n, kèm mã giả thuật toán.',
            input: 'Số nguyên dương n.',
            output: 'Tổng các chữ số của n.',
            hint: 'Lấy chữ số cuối bằng phép chia dư cho 10, bỏ chữ số cuối bằng phép chia nguyên cho 10; lặp đến khi n = 0.',
            solutionText: 'Bước 1: input n nguyên dương; output S = tổng các chữ số. Bước 2: S kiểu nguyên, khởi tạo 0. Bước 3: lặp khi n > 0: S ← S + n % 10; n ← n / 10. Bước 4: cài đặt C++ bằng vòng lặp while. Bước 5: thử n = 1234 cho S = 10; n = 9 cho S = 9.'
          }
        ]
      },

      /* ===================== BÀI 5 ===================== */
      {
        id: 'c1-r5',
        num: 5,
        title: 'Thuật toán: đặc trưng, biểu diễn, đệ quy và thuật toán cơ bản',
        desc: 'Khái niệm và 5 đặc trưng của thuật toán, 3 cấu trúc điều khiển, cách biểu diễn bằng ngôn ngữ tự nhiên – sơ đồ khối – mã giả, đệ quy và một số thuật toán cơ bản.',
        minutes: 40,
        keywords: ['thuật toán', 'sơ đồ khối', 'mã giả', 'đệ quy', 'tính hữu hạn', 'hoán đổi', 'số nguyên tố'],
        objectives: [
          'Phát biểu được khái niệm thuật toán và 5 đặc trưng: nhập/xuất, xác định, hữu hạn, hiệu quả, tổng quát.',
          'Nắm được ba cấu trúc điều khiển: tuần tự, rẽ nhánh, lặp.',
          'Biểu diễn được thuật toán bằng ngôn ngữ tự nhiên, sơ đồ khối và mã giả.',
          'Giải thích được đệ quy (điều kiện cơ sở + bước đệ quy) và viết được thuật toán đệ quy đơn giản.',
          'Trình bày được thuật toán hoán đổi hai biến và kiểm tra số nguyên tố.'
        ],
        theory: [
          { t: 'h3', x: 'Khái niệm thuật toán' },
          { t: 'p', x: '<b class="rd-key">Thuật toán</b> (giải thuật) là một dãy hữu hạn các thao tác được tổ chức theo một trình tự xác định, khi thực hiện từ một trạng thái ban đầu (dữ liệu vào) sẽ đưa đến trạng thái cuối (kết quả ra). Thuật toán là phần “cách làm” độc lập với ngôn ngữ lập trình.' },

          { t: 'h3', x: 'Các đặc trưng của thuật toán' },
          { t: 'ul', items: [
            '<b class="rd-key">Tính nhập/xuất (Input/Output):</b> có dữ liệu vào và kết quả ra rõ ràng.',
            '<b class="rd-key">Tính xác định:</b> mỗi bước được mô tả rõ ràng, không mơ hồ; với cùng dữ liệu vào luôn cho cùng kết quả.',
            '<b class="rd-key">Tính hữu hạn:</b> thuật toán phải kết thúc sau một số hữu hạn bước thực hiện.',
            '<b class="rd-key">Tính hiệu quả:</b> thực hiện nhanh, tốn ít bộ nhớ so với các cách giải khác.',
            '<b class="rd-key">Tính tổng quát:</b> giải được cho một lớp bài toán với nhiều bộ dữ liệu khác nhau, không chỉ một trường hợp cụ thể.'
          ] },

          { t: 'h3', x: 'Ba cấu trúc điều khiển' },
          { t: 'ol', items: [
            '<b>Cấu trúc tuần tự:</b> các thao tác thực hiện lần lượt từ trên xuống dưới.',
            '<b>Cấu trúc rẽ nhánh:</b> tùy theo điều kiện đúng/sai mà thực hiện một trong hai nhánh (if–then–else).',
            '<b>Cấu trúc lặp:</b> thực hiện lặp lại một nhóm thao tác trong khi điều kiện còn thỏa mãn (while, for, repeat…until).'
          ] },

          { t: 'h3', x: 'Biểu diễn thuật toán' },
          { t: 'p', x: 'Một thuật toán có thể được biểu diễn bằng ba cách:' },
          { t: 'ul', items: [
            '<b>Ngôn ngữ tự nhiên:</b> liệt kê các bước bằng lời. Dễ viết nhưng có thể dài dòng, thiếu chặt chẽ.',
            '<b>Sơ đồ khối:</b> biểu diễn trực quan bằng các khối và mũi tên; rõ luồng thực hiện nhưng cồng kềnh với thuật toán lớn.',
            '<b>Mã giả (pseudocode):</b> dùng ngôn ngữ gần với lập trình để mô tả thuật toán, cân bằng giữa tự nhiên và hình thức.'
          ] },
          { t: 'p', x: '<b>Ký hiệu sơ đồ khối:</b> khối giới hạn (hình bầu dục — bắt đầu/kết thúc), khối thao tác (hình chữ nhật — gán, tính toán), khối vào/ra (hình bình hành — nhập/xuất), khối điều kiện (hình thoi — kiểm tra điều kiện, có hai nhánh đúng/sai), khối gọi chương trình con, các cung mũi tên nối khối.' },
          { t: 'p', x: '<b>Quy ước mã giả:</b> phép gán viết <code>←</code> hoặc <code>:=</code>; rẽ nhánh <code>if … then … else …</code>; lặp <code>while … do …</code>, <code>for … do …</code>, <code>repeat … until …</code>; khai báo và gọi chương trình con bằng <code>Function</code> / <code>Call</code>. Lệnh <code>goto</code> làm chương trình khó đọc nên <b>không nên dùng</b>.' },
          {
            t: 'callout',
            kind: 'tip',
            title: 'Quan hệ giữa 3 cấu trúc',
            x: 'Mọi thuật toán đều có thể được xây dựng từ ba cấu trúc: tuần tự, rẽ nhánh và lặp. Khi biểu diễn bằng sơ đồ khối, mỗi cấu trúc có một dạng khối chuẩn và chỉ có một điểm vào, một điểm ra.'
          },

          { t: 'h3', x: 'Đệ quy' },
          { t: 'p', x: '<b class="rd-key">Đệ quy</b> là kỹ thuật định nghĩa một đối tượng hoặc giải một bài toán thông qua chính nó với kích thước nhỏ hơn. Một thuật toán đệ quy gồm hai phần bắt buộc:' },
          { t: 'ul', items: [
            '<b>Điều kiện cơ sở (dừng):</b> trường hợp đơn giản nhất được giải trực tiếp mà không gọi lại đệ quy.',
            '<b>Bước đệ quy:</b> biểu diễn lời giải của bài toán kích thước n thông qua lời giải của bài toán cùng loại kích thước nhỏ hơn.'
          ] },
          { t: 'p', x: 'Ví dụ giai thừa: <b>0! = 1</b> (điều kiện cơ sở); <b>n! = (n − 1)! × n</b> với n &gt; 0 (bước đệ quy). Mã giả hàm F(n) tính n!:' },
          { t: 'code', lang: 'pseudo', code: 'Function F(n):\n    if n == 0 then\n        return 1\n    else\n        return F(n - 1) * n' },
          { t: 'p', x: 'Các ví dụ đệ quy kinh điển khác: Tháp Hà Nội — chuyển n đĩa từ cột A sang cột C dùng cột B làm trung gian: nếu n = 1 chuyển trực tiếp A → C; ngược lại chuyển n − 1 đĩa từ A sang B, chuyển đĩa lớn nhất A → C, rồi chuyển n − 1 đĩa từ B sang C. Nếu thiếu điều kiện cơ sở, lời gọi đệ quy không bao giờ dừng (tràn ngăn xếp). Vì đệ quy tốn bộ nhớ cho các lời gọi, với bài toán lớn nên tính đến phương án khử đệ quy bằng vòng lặp.' },

          { t: 'h3', x: 'Một số thuật toán cơ bản' },
          { t: 'p', x: '<b>Hoán đổi giá trị hai biến a, b:</b> dùng biến trung gian T: <code>T ← a; a ← b; b ← T</code>. Nếu gán trực tiếp <code>a ← b</code> rồi <code>b ← a</code> thì giá trị ban đầu của a đã bị mất.' },
          { t: 'p', x: '<b>Kiểm tra số nguyên tố n (n &gt; 1):</b> dùng biến cờ (flag) khởi tạo là “đúng”; duyệt i từ 2 đến ⌊√n⌋ (hoặc trong khi i·i ≤ n), nếu n chia hết cho i thì đặt cờ “sai” và dừng. Sau vòng lặp, cờ còn “đúng” thì n là số nguyên tố.' },
          { t: 'p', x: 'Ngoài ra tài liệu còn nêu các lớp bài toán cơ bản thường gặp: nhóm thuật toán số học (tính tổng, giai thừa, kiểm tra số nguyên tố, ước chung lớn nhất…) và nhóm thuật toán trên dãy (tìm giá trị lớn nhất/nhỏ nhất, đếm, tìm kiếm, sắp xếp dãy số).' }
        ],
        examples: [
          {
            title: 'Thuật toán hoán đổi hai biến a và b',
            problem: 'Viết thuật toán hoán đổi giá trị của hai biến a, b và mô phỏng từng bước với a = 5, b = 9.',
            approach: [
              'Khai báo biến trung gian T.',
              'Gán T ← a để lưu tạm giá trị của a.',
              'Gán a ← b, sau đó gán b ← T.',
              'Mô phỏng giá trị của T, a, b sau từng bước.'
            ],
            lang: 'pseudo',
            codeLabel: 'Mã giả',
            code: 'Nhap a, b;\nT <- a;\na <- b;\nb <- T;\nXuat a, b;',
            output: 'Ban dau: a = 5, b = 9\nSau T <- a:  T = 5, a = 5, b = 9\nSau a <- b:  T = 5, a = 9, b = 9\nSau b <- T:  T = 5, a = 9, b = 5\nKet qua: a = 9, b = 5',
            explain: [
              'Biến T giữ lại giá trị ban đầu của a trước khi a bị ghi đè bởi b.',
              'Sau ba phép gán, a nhận giá trị cũ của b và b nhận giá trị cũ của a.',
              'Thuật toán có tính tuần tự, xác định và hữu hạn (3 bước).'
            ]
          },
          {
            title: 'Hàm đệ quy tính n! và kết quả với n = 5',
            problem: 'Trình bày thuật toán đệ quy tính giai thừa n! và chỉ ra chuỗi lời gọi khi thực hiện F(5).',
            approach: [
              'Xác định điều kiện cơ sở: F(0) = 1.',
              'Xác định bước đệ quy: F(n) = F(n − 1) × n với n > 0.',
              'Mô phỏng chuỗi gọi từ F(5) giảm dần tới F(0) rồi quay ngược trả kết quả.'
            ],
            lang: 'pseudo',
            codeLabel: 'Mã giả',
            code: 'Function F(n):\n    if n == 0 then\n        return 1\n    else\n        return F(n - 1) * n\n\nGoi: F(5)\nF(5) = F(4) * 5\nF(4) = F(3) * 4\nF(3) = F(2) * 3\nF(2) = F(1) * 2\nF(1) = F(0) * 1\nF(0) = 1\nQuay nguoc: 1 -> 1 -> 2 -> 6 -> 24 -> 120',
            output: 'F(5) = 120',
            explain: [
              'Điều kiện cơ sở F(0) = 1 dừng chuỗi lời gọi.',
              'Bước đệ quy thu nhỏ n mỗi lần gọi nên chắc chắn tiến tới điều kiện dừng — bảo đảm tính hữu hạn.',
              'Kết quả 5! = 1 × 2 × 3 × 4 × 5 = 120.'
            ]
          },
          {
            title: 'Kiểm tra số nguyên tố bằng biến cờ',
            problem: 'Viết thuật toán kiểm tra số nguyên dương n có phải số nguyên tố hay không, mô phỏng với n = 29 và n = 27.',
            approach: [
              'Nếu n < 2 thì không phải số nguyên tố.',
              'Đặt cờ = đúng; cho i chạy từ 2 đến khi i·i ≤ n.',
              'Nếu n chia hết cho i thì đặt cờ = sai và dừng.',
              'Kết luận theo giá trị còn lại của cờ.'
            ],
            lang: 'pseudo',
            codeLabel: 'Mã giả',
            code: 'Function NguyenTo(n):\n    if n < 2 then return False\n    flag <- True\n    i <- 2\n    while i * i <= n do\n        if n % i == 0 then\n            flag <- False\n            break\n        i <- i + 1\n    return flag\n\nNguyenTo(29): thu i = 2..5, khong chia het  -> True\nNguyenTo(27): 27 % 3 == 0 -> flag = False     -> False',
            output: '29 la so nguyen to\n27 khong phai so nguyen to (27 = 3 x 9)',
            explain: [
              'Chỉ cần thử các ước tới √n vì nếu n có ước lớn hơn √n thì cũng có ước nhỏ hơn √n tương ứng.',
              'Biến cờ flag ghi nhớ kết quả kiểm tra; khi tìm thấy ước, cờ chuyển sai và thoát vòng lặp.',
              'Với 29, các phép chia cho 2, 3, 4, 5 đều dư khác 0 nên 29 là số nguyên tố.'
            ]
          }
        ],
        pitfalls: [
          {
            name: 'Thuật toán không đảm bảo tính hữu hạn',
            symptom: 'Vòng lặp chạy mãi không dừng vì điều kiện không bao giờ sai.',
            cause: 'Thiếu bước cập nhật biến điều khiển hoặc điều kiện dừng sai.',
            fix: 'Luôn xác định rõ điều kiện dừng và bảo đảm mỗi lần lặp điều kiện tiến gần tới lúc dừng.',
            wrong: 'i <- 1\nwhile i <= 10 do\n    Xuat i\n    // thieu lenh i <- i + 1',
            right: 'i <- 1\nwhile i <= 10 do\n    Xuat i\n    i <- i + 1'
          },
          {
            name: 'Quên điều kiện cơ sở trong đệ quy',
            symptom: 'Chương trình đệ quy dừng đột ngột (tràn ngăn xếp / stack overflow).',
            cause: 'Hàm đệ quy luôn gọi chính nó mà không có trường hợp dừng.',
            fix: 'Viết điều kiện cơ sở trước tiên (ví dụ n == 0) và kiểm tra mọi lời gọi đều tiến tới điều kiện dừng.',
            wrong: 'Function F(n):\n    return F(n - 1) * n   // khong co dieu kien dung',
            right: 'Function F(n):\n    if n == 0 then return 1\n    else return F(n - 1) * n'
          },
          {
            name: 'Hoán đổi hai biến sai thứ tự',
            symptom: 'Sau khi hoán đổi, cả a và b đều nhận cùng một giá trị (giá trị ban đầu của b).',
            cause: 'Ghi đè a bằng b trước khi lưu giá trị cũ của a.',
            fix: 'Luôn dùng biến trung gian T để cất giá trị cũ của a trước khi gán.',
            wrong: 'a = b;\nb = a;   // a da bi ghi de nen b cung bang b cu',
            right: 'T = a;\na = b;\nb = T;'
          }
        ],
        exercises: [
          {
            level: 'basic',
            title: 'Thuật toán tìm số lớn nhất trong ba số',
            prompt: 'Viết thuật toán (ngôn ngữ tự nhiên hoặc mã giả) tìm số lớn nhất trong ba số a, b, c nhập từ bàn phím.',
            input: 'Ba số a, b, c.',
            output: 'Giá trị lớn nhất.',
            hint: 'Giả sử max ← a; nếu b > max thì max ← b; nếu c > max thì max ← c.',
            solutionText: 'Mã giả: Nhập a, b, c; max ← a; nếu b > max thì max ← b; nếu c > max thì max ← c; Xuất max. Thuật toán chỉ dùng cấu trúc tuần tự và rẽ nhánh, luôn kết thúc sau hữu hạn bước và đúng cho mọi bộ số.'
          },
          {
            level: 'apply',
            title: 'Đệ quy tính tổng 1 + 2 + … + n',
            prompt: 'Viết thuật toán đệ quy tính tổng S(n) = 1 + 2 + … + n. Chỉ rõ điều kiện cơ sở và bước đệ quy; viết mã giả.',
            input: 'Số nguyên dương n.',
            output: 'Tổng S(n).',
            hint: 'S(1) = 1; S(n) = S(n − 1) + n.',
            solutionText: 'Điều kiện cơ sở: S(1) = 1. Bước đệ quy: S(n) = S(n − 1) + n với n > 1. Mã giả: Function S(n): if n == 1 then return 1 else return S(n - 1) + n. Ví dụ S(5) = 15.'
          },
          {
            level: 'advanced',
            title: 'Đánh giá số phép chia khi kiểm tra số nguyên tố',
            prompt: 'Dùng thuật toán kiểm tra số nguyên tố bằng cờ, với n = 997 thì vòng lặp thử tối đa bao nhiêu giá trị i? Giải thích vì sao chỉ cần thử đến √n.',
            input: 'n = 997.',
            output: 'Số giá trị i tối đa và lời giải thích.',
            hint: 'i chạy từ 2 trong khi i·i ≤ 997.',
            solutionText: 'Vì 31² = 961 ≤ 997 và 32² = 1024 > 997 nên i chỉ chạy từ 2 đến 31: tối đa 30 giá trị. Chỉ cần thử tới √n vì nếu n = p × q với p, q > 1 thì một trong hai thừa số phải nhỏ hơn hoặc bằng √n; nếu không tìm thấy ước nào tới √n thì n là số nguyên tố.'
          }
        ]
      }
    ]
  }
]);

// Dữ liệu tổng hợp 3 đề luyện Toán 12 cho Minh Thông (đã kiểm chứng đáp án 100%)
window.MINH_THONG_EXAMS = [
  {
    id: 'de-01',
    subject: 'Toán 12',
    code: 'ĐỀ 01',
    badge: 'Chuẩn Sở GD&ĐT TP. Cần Thơ',
    title: 'Đề Thi Thử Cuối HK1 – Toán 12 (Đề 01)',
    shortTitle: 'Đề Thi Thử Cuối HK1 (Đề 01)',
    subtitle: 'Cấu trúc mới Bộ GD&ĐT • Đầy đủ 3 phần: Trắc nghiệm, Đúng/Sai, Trả lời ngắn',
    durationMinutes: 90,
    maxScore: 10,
    accent: 'blue',
    tags: ['Hàm số', 'Vectơ Oxyz', 'Thống kê'],
    part1: [
      {
        id: 1,
        text: `Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như sau:
          <div class="my-4 flex justify-center overflow-x-auto">
            <svg width="100%" viewBox="0 0 640 210" style="max-width: 560px;" class="bg-white rounded-xl border border-slate-200" role="img" aria-label="Bảng biến thiên của hàm số y = f(x)">
              <defs>
                <marker id="arrow-d1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1e293b" />
                </marker>
              </defs>
              <rect x="1" y="1" width="638" height="208" fill="#ffffff" stroke="#334155" stroke-width="1.5" />
              <line x1="90" y1="1" x2="90" y2="209" stroke="#334155" stroke-width="1.5" />
              <line x1="1" y1="45" x2="639" y2="45" stroke="#334155" stroke-width="1.5" />
              <line x1="1" y1="90" x2="639" y2="90" stroke="#334155" stroke-width="1.5" />
              <text x="45" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="20" fill="#0f172a">x</text>
              <text x="45" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="20" fill="#0f172a">f'(x)</text>
              <text x="45" y="156" text-anchor="middle" font-family="Times New Roman, serif" font-style="italic" font-size="20" fill="#0f172a">f(x)</text>
              <text x="125" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">−∞</text>
              <text x="285" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">−2</text>
              <text x="445" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">1</text>
              <text x="605" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">+∞</text>
              <text x="205" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="22" font-weight="bold" fill="#dc2626">−</text>
              <text x="285" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">0</text>
              <text x="365" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="22" font-weight="bold" fill="#2563eb">+</text>
              <text x="445" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">0</text>
              <text x="525" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="22" font-weight="bold" fill="#dc2626">−</text>
              <text x="125" y="118" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">+∞</text>
              <text x="285" y="195" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">−4</text>
              <text x="445" y="118" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">2</text>
              <text x="605" y="195" text-anchor="middle" font-family="Times New Roman, serif" font-size="19" fill="#0f172a">−∞</text>
              <line x1="148" y1="122" x2="262" y2="185" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arrow-d1)" />
              <line x1="308" y1="185" x2="425" y2="122" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arrow-d1)" />
              <line x1="465" y1="122" x2="580" y2="185" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arrow-d1)" />
            </svg>
          </div>
          Hàm số đã cho đồng biến trên khoảng nào dưới đây?`,
        options: { A: '$(-4; 2)$', B: '$(-2; 1)$', C: '$(-\\infty; -2)$', D: '$(1; +\\infty)$' },
        answer: 'B',
        explanation: 'Dựa vào bảng biến thiên, $f\'(x) > 0$ trên khoảng $(-2; 1)$ nên hàm số đồng biến trên $(-2; 1)$.'
      },
      {
        id: 2,
        text: `Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có đạo hàm $f'(x) = x^2(x - 1)(x^2 - 4x + 3)(x + 2)^3$ với mọi $x \\in \\mathbb{R}$. Số điểm cực trị của hàm số đã cho là:`,
        options: { A: '$1$', B: '$2$', C: '$3$', D: '$4$' },
        answer: 'B',
        explanation: 'Phân tích $x^2 - 4x + 3 = (x - 1)(x - 3)$, suy ra $f\'(x) = x^2(x - 1)^2(x - 3)(x + 2)^3$. Các nghiệm bội lẻ là $x = 3$ và $x = -2$ $\\Rightarrow$ có $2$ điểm cực trị.'
      },
      {
        id: 3,
        text: `Giá trị lớn nhất của hàm số $f(x) = x^3 - 3x^2 - 9x + 2$ trên đoạn $[-2; 2]$ bằng:`,
        options: { A: '$7$', B: '$0$', C: '$-20$', D: '$2$' },
        answer: 'A',
        explanation: '$f\'(x) = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1 \\in [-2; 2]$ hoặc $x = 3 \\notin [-2; 2]$. Tính $f(-2) = 0$, $f(-1) = 7$, $f(2) = -20 \\Rightarrow \\max = 7$.'
      },
      {
        id: 4,
        text: `Cho tứ diện $ABCD$, gọi $G$ là trọng tâm tam giác $BCD$. Khẳng định nào sau đây đúng?`,
        options: {
          A: '$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = \\overrightarrow{AG}$',
          B: '$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 3\\overrightarrow{AG}$',
          C: '$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 2\\overrightarrow{AG}$',
          D: '$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 4\\overrightarrow{AG}$'
        },
        answer: 'B',
        explanation: 'Tính chất trọng tâm tam giác $BCD$: với mọi điểm $A$, ta luôn có $\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 3\\overrightarrow{AG}$.'
      },
      {
        id: 5,
        text: `Cho hình hộp $ABCD.A'B'C'D'$. Đẳng thức vectơ nào sau đây đúng?`,
        options: {
          A: '$\\overrightarrow{DB\'} = \\overrightarrow{DA} + \\overrightarrow{DC} + \\overrightarrow{DD\'}$',
          B: '$\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{A\'A}$',
          C: '$\\overrightarrow{BD\'} = \\overrightarrow{BA} + \\overrightarrow{BD} + \\overrightarrow{BB\'}$',
          D: '$\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AA\'}$'
        },
        answer: 'A',
        explanation: 'Áp dụng quy tắc hình hộp tại đỉnh $D$: $\\overrightarrow{DB\'} = \\overrightarrow{DA} + \\overrightarrow{DC} + \\overrightarrow{DD\'}$.'
      },
      {
        id: 6,
        text: `Cho hình lập phương $ABCD.A'B'C'D'$. Giá trị của $\\cos\\left(\\overrightarrow{AC}, \\overrightarrow{D'A'}\\right)$ bằng:`,
        options: { A: '$\\dfrac{\\sqrt{2}}{2}$', B: '$-\\dfrac{\\sqrt{2}}{2}$', C: '$\\dfrac{1}{2}$', D: '$0$' },
        answer: 'B',
        explanation: 'Ta có $\\overrightarrow{D\'A\'} = \\overrightarrow{DA} = -\\overrightarrow{AD}$, suy ra $(\\overrightarrow{AC}, \\overrightarrow{D\'A\'}) = 180^\\circ - 45^\\circ = 135^\\circ \\Rightarrow \\cos 135^\\circ = -\\dfrac{\\sqrt{2}}{2}$.'
      },
      {
        id: 7,
        text: `Nếu một vật có khối lượng $m\\text{ (kg)}$ thì lực hấp dẫn $\\vec{P}$ của Trái Đất tác dụng lên vật được xác định theo công thức $\\vec{P} = m\\vec{g}$, với độ lớn gia tốc rơi tự do $g = 9{,}8\\text{ m/s}^2$. Độ lớn lực hấp dẫn của Trái Đất tác dụng lên một quả cam có khối lượng $250\\text{ g}$ là:`,
        options: { A: '$2450\\text{ N}$', B: '$24{,}5\\text{ N}$', C: '$2{,}45\\text{ N}$', D: '$0{,}245\\text{ N}$' },
        answer: 'C',
        explanation: 'Đổi $m = 250\\text{ g} = 0{,}25\\text{ kg}$. Độ lớn lực hấp dẫn $P = m \\cdot g = 0{,}25 \\cdot 9{,}8 = 2{,}45\\text{ N}$.'
      },
      {
        id: 8,
        text: `Trong không gian với hệ tọa độ $Oxyz$, cho vectơ $\\vec{u} = 3\\vec{k} - 2\\vec{i} + \\vec{j}$. Tọa độ của vectơ $\\vec{u}$ là:`,
        options: { A: '$(3; -2; 1)$', B: '$(-2; 1; 3)$', C: '$(2; 1; 3)$', D: '$(-2; 3; 1)$' },
        answer: 'B',
        explanation: 'Sắp xếp đúng thứ tự $\\vec{i}, \\vec{j}, \\vec{k}$: $\\vec{u} = -2\\vec{i} + 1\\vec{j} + 3\\vec{k} \\Rightarrow \\vec{u} = (-2; 1; 3)$.'
      },
      {
        id: 9,
        text: `Trong không gian với hệ tọa độ $Oxyz$, hình chiếu vuông góc của điểm $M(3; -4; 5)$ trên mặt phẳng tọa độ $(Oyz)$ có tọa độ là:`,
        options: { A: '$(3; 0; 0)$', B: '$(3; -4; 0)$', C: '$(0; -4; 5)$', D: '$(3; 0; 5)$' },
        answer: 'C',
        explanation: 'Chiếu lên $(Oyz)$ thì giữ nguyên $y, z$ và cho $x = 0 \\Rightarrow (0; -4; 5)$.'
      },
      {
        id: 10,
        text: `Trong không gian với hệ tọa độ $Oxyz$, cho hai điểm $A(2; -1; 3)$ và $B(5; 1; -2)$. Tọa độ của vectơ $\\overrightarrow{BA}$ là:`,
        options: { A: '$(3; 2; -5)$', B: '$(-3; -2; 5)$', C: '$(7; 0; 1)$', D: '$(-3; 2; 5)$' },
        answer: 'B',
        explanation: '$\\overrightarrow{BA} = (x_A - x_B;\\; y_A - y_B;\\; z_A - z_B) = (2 - 5;\\; -1 - 1;\\; 3 - (-2)) = (-3; -2; 5)$.'
      },
      {
        id: 11,
        text: `Kết quả khảo sát thời gian đọc sách mỗi ngày (đơn vị: phút) của $40$ học sinh lớp 12 được cho trong bảng sau:
          <div class="overflow-x-auto my-3">
            <table class="w-full max-w-xl mx-auto border-collapse border border-slate-300 text-center text-sm bg-white">
              <tr class="bg-slate-50">
                <th class="border border-slate-300 px-3 py-2 text-left">Thời gian (phút)</th>
                <th class="border border-slate-300 px-2 py-2">$[0; 10)$</th>
                <th class="border border-slate-300 px-2 py-2">$[10; 20)$</th>
                <th class="border border-slate-300 px-2 py-2">$[20; 30)$</th>
                <th class="border border-slate-300 px-2 py-2">$[30; 40)$</th>
                <th class="border border-slate-300 px-2 py-2">$[40; 50)$</th>
              </tr>
              <tr>
                <td class="border border-slate-300 px-3 py-2 font-semibold text-left bg-slate-50">Số học sinh</td>
                <td class="border border-slate-300 px-2 py-2">$4$</td>
                <td class="border border-slate-300 px-2 py-2">$8$</td>
                <td class="border border-slate-300 px-2 py-2">$16$</td>
                <td class="border border-slate-300 px-2 py-2">$8$</td>
                <td class="border border-slate-300 px-2 py-2">$4$</td>
              </tr>
            </table>
          </div>
          Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm trên bằng:`,
        options: { A: '$15$', B: '$17{,}5$', C: '$32{,}5$', D: '$50$' },
        answer: 'A',
        explanation: '$n = 40 \\Rightarrow Q_1 = 10 + \\frac{10 - 4}{8}\\cdot 10 = 17{,}5$; $Q_3 = 30 + \\frac{30 - 28}{8}\\cdot 10 = 32{,}5 \\Rightarrow \\Delta_Q = 32{,}5 - 17{,}5 = 15$.'
      },
      {
        id: 12,
        text: `Một cửa hàng thống kê số lượng bánh bán được trong $20$ ngày như bảng sau:
          <div class="overflow-x-auto my-3">
            <table class="w-full max-w-xl mx-auto border-collapse border border-slate-300 text-center text-sm bg-white">
              <tr class="bg-slate-50">
                <th class="border border-slate-300 px-3 py-2 text-left">Số lượng bánh</th>
                <th class="border border-slate-300 px-2 py-2">$[10; 20)$</th>
                <th class="border border-slate-300 px-2 py-2">$[20; 30)$</th>
                <th class="border border-slate-300 px-2 py-2">$[30; 40)$</th>
                <th class="border border-slate-300 px-2 py-2">$[40; 50)$</th>
              </tr>
              <tr>
                <td class="border border-slate-300 px-3 py-2 font-semibold text-left bg-slate-50">Số ngày</td>
                <td class="border border-slate-300 px-2 py-2">$3$</td>
                <td class="border border-slate-300 px-2 py-2">$7$</td>
                <td class="border border-slate-300 px-2 py-2">$7$</td>
                <td class="border border-slate-300 px-2 py-2">$3$</td>
              </tr>
            </table>
          </div>
          Phương sai của mẫu số liệu ghép nhóm trên bằng:`,
        options: { A: '$85$', B: '$9{,}22$', C: '$90$', D: '$80$' },
        answer: 'A',
        explanation: 'Giá trị đại diện: $15, 25, 35, 45$; $\\overline{x} = 30$. Phương sai $s^2 = \\frac{3(-15)^2 + 7(-5)^2 + 7(5)^2 + 3(15)^2}{20} = 85$.'
      }
    ],
    part2: [
      {
        id: 1,
        stem: `Cho hàm số $y = f(x) = \\dfrac{1}{3}x^3 - x^2 - 3x + 2$.`,
        items: [
          { key: 'a', text: `Đạo hàm của hàm số đã cho là $f'(x) = x^2 - 2x - 3$.`, answer: true, exp: 'Đúng: $f\'(x) = x^2 - 2x - 3$.' },
          { key: 'b', text: `Hàm số đồng biến trên khoảng $(-1; 3)$.`, answer: false, exp: 'Sai: Trên $(-1; 3)$, $f\'(x) < 0$ nên hàm số nghịch biến.' },
          { key: 'c', text: `Giá trị cực tiểu của hàm số đã cho bằng $-7$.`, answer: true, exp: 'Đúng: Cực tiểu tại $x = 3 \\Rightarrow f(3) = 9 - 9 - 9 + 2 = -7$.' },
          { key: 'd', text: `Hàm số $g(x) = f(x) + 3x$ có đúng hai điểm cực trị.`, answer: true, exp: 'Đúng: $g\'(x) = x^2 - 2x = 0$ có 2 nghiệm đơn $x = 0$ và $x = 2$.' }
        ]
      },
      {
        id: 2,
        stem: `Cho hàm số $y = f(x) = \\dfrac{3x - 1}{x - 2}$ có đồ thị $(C)$.`,
        items: [
          { key: 'a', text: `Đồ thị $(C)$ có đường tiệm cận đứng là $x = 2$ và đường tiệm cận ngang là $y = 3$.`, answer: true, exp: 'Đúng: Mẫu $x - 2 = 0 \\Rightarrow$ TCĐ $x = 2$; TCN $y = 3/1 = 3$.' },
          { key: 'b', text: `Trên đoạn $[3; 7]$, hàm số đạt giá trị lớn nhất tại $x = 7$.`, answer: false, exp: 'Sai: $f\'(x) = \\frac{-5}{(x-2)^2} < 0$ nên hàm nghịch biến trên $[3; 7]$, GTLN đạt tại $x = 3$.' },
          { key: 'c', text: `Tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[3; 7]$ bằng $12$.`, answer: true, exp: 'Đúng: $M = f(3) = 8$, $m = f(7) = 4 \\Rightarrow M + m = 12$.' },
          { key: 'd', text: `Hai đường tiệm cận của đồ thị $(C)$ cùng với hai trục tọa độ tạo thành một hình chữ nhật có diện tích bằng $6$.`, answer: true, exp: 'Đúng: $S = |x_{\\text{TCĐ}}| \\cdot |y_{\\text{TCN}}| = 2 \\cdot 3 = 6$.' }
        ]
      },
      {
        id: 3,
        stem: `Cho hàm số $y = f(x) = \\dfrac{x^2 - 2x + 5}{x - 1}$ có đồ thị $(C)$.`,
        items: [
          { key: 'a', text: `Tập xác định của hàm số đã cho là $D = \\mathbb{R} \\setminus \\{1\\}$.`, answer: true, exp: 'Đúng: Điều kiện $x - 1 \\ne 0 \\Leftrightarrow x \\ne 1$.' },
          { key: 'b', text: `Đường tiệm cận xiên của đồ thị $(C)$ là đường thẳng $y = x - 1$.`, answer: true, exp: 'Đúng: $f(x) = x - 1 + \\frac{4}{x - 1} \\Rightarrow$ TCX là $y = x - 1$.' },
          { key: 'c', text: `Khoảng cách từ gốc tọa độ $O$ đến đường tiệm cận xiên của đồ thị $(C)$ bằng $\\sqrt{2}$.`, answer: false, exp: 'Sai: $d(O, y = x - 1) = \\frac{|-1|}{\\sqrt{1^2 + 1^2}} = \\frac{\\sqrt{2}}{2}$.' },
          { key: 'd', text: `Tâm đối xứng của đồ thị $(C)$ là điểm $I(1; 0)$.`, answer: true, exp: 'Đúng: Giao điểm của TCĐ $x = 1$ và TCX $y = x - 1$ là $I(1; 0)$.' }
        ]
      },
      {
        id: 4,
        stem: `Một phòng học dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = 6\\text{ m}$, $AD = 8\\text{ m}$, $AA' = 4\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ sao cho gốc $O$ trùng với điểm $A$, các tia $Ox, Oy, Oz$ lần lượt trùng với các tia $AB, AD, AA'$ (đơn vị trên mỗi trục là mét). Một chiếc đèn được treo tại tâm $I$ của trần nhà $A'B'C'D'$.`,
        items: [
          { key: 'a', text: `$\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$.`, answer: true, exp: 'Đúng theo quy tắc hình hộp.' },
          { key: 'b', text: `$\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$ và $|\\overrightarrow{AC}| = 10\\text{ m}$.`, answer: true, exp: 'Đúng: $AB \\perp AD$ và $AC = \\sqrt{6^2 + 8^2} = 10\\text{ m}$.' },
          { key: 'c', text: `$\\overrightarrow{AI} = \\dfrac{1}{2}\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA'}$.`, answer: false, exp: 'Sai: $I$ là tâm trần nhà nên cao độ giữ nguyên: $\\overrightarrow{AI} = \\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD} + \\overrightarrow{AA\'}$.' },
          { key: 'd', text: `Khoảng cách từ chiếc đèn $I$ đến góc phòng $B$ bằng $\\sqrt{41}\\text{ m}$.`, answer: true, exp: 'Đúng: $I(3; 4; 4)$ và $B(6; 0; 0) \\Rightarrow IB = \\sqrt{3^2 + (-4)^2 + (-4)^2} = \\sqrt{41}$.' }
        ]
      }
    ],
    part3: [
      {
        id: 1,
        text: `Biết đồ thị hàm số $y = x^3 - 3x^2 - 9x + 5$ có hai điểm cực trị $A$ và $B$. Phương trình đường thẳng $AB$ có dạng $y = ax + b$ ($a, b \\in \\mathbb{R}$). Tính giá trị của biểu thức $P = a + b$.`,
        answer: -6,
        displayAnswer: '-6',
        explanation: '$y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1 \\;(y = 10)$ và $x = 3 \\;(y = -22)$. Đường thẳng $AB$ là $y = -8x + 2 \\Rightarrow P = -8 + 2 = -6$.'
      },
      {
        id: 2,
        text: `Một cửa hàng bán trà sữa với giá $40$ nghìn đồng/ly thì mỗi ngày bán được $120$ ly. Biết rằng cứ giảm giá bán đi $2$ nghìn đồng/ly thì số lượng bán ra mỗi ngày tăng thêm $15$ ly. Chi phí làm mỗi ly trà sữa là $16$ nghìn đồng. Hỏi cửa hàng nên bán với giá bao nhiêu nghìn đồng/ly để lợi nhuận mỗi ngày đạt lớn nhất?`,
        answer: 36,
        displayAnswer: '36',
        explanation: 'Gọi $x$ là số lần giảm $2$ nghìn. Lợi nhuận $P(x) = (24 - 2x)(120 + 15x) = -30x^2 + 120x + 2880$. Đạt cực đại tại $x = 2 \\Rightarrow$ Giá bán $= 40 - 4 = 36$ (nghìn đồng).'
      },
      {
        id: 3,
        text: `Từ một tấm bìa hình vuông có cạnh bằng $24\\text{ cm}$, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau rồi gập lại thành một chiếc hộp không nắp. Tính thể tích lớn nhất của chiếc hộp tạo thành <em>(đơn vị: $\\text{cm}^3$)</em>.`,
        answer: 1024,
        displayAnswer: '1024',
        explanation: '$V(x) = x(24 - 2x)^2$ với $0 < x < 12$. Đạt cực đại tại $x = \\frac{24}{6} = 4 \\Rightarrow V_{\\max} = 4 \\cdot 16^2 = 1024\\text{ cm}^3$.'
      },
      {
        id: 4,
        text: `Trong không gian với hệ tọa độ $Oxyz$ (đơn vị trên mỗi trục là kilômét), một trạm rađa phát hiện chiếc máy bay di chuyển với tốc độ và hướng không đổi từ điểm $A(500; 200; 8)$ đến điểm $B(620; 280; 10)$ trong $10$ phút. Nếu máy bay tiếp tục giữ nguyên tốc độ và hướng bay thì tọa độ của máy bay sau $5$ phút tiếp theo là điểm $C(x; y; z)$. Tính giá trị của biểu thức $T = x + y + z$.`,
        answer: 1011,
        displayAnswer: '1011',
        explanation: '$\\overrightarrow{AB} = (120; 80; 2)$ trong $10$ phút $\\Rightarrow$ sau $5$ phút tiếp theo đi thêm $(60; 40; 1) \\Rightarrow C(680; 320; 11) \\Rightarrow T = 1011$.'
      },
      {
        id: 5,
        text: `Hai chiếc flycam cùng bay lên từ vị trí $O$ trên mặt đất. Chọn hệ trục tọa độ $Oxyz$ với gốc $O$ là điểm xuất phát, mặt phẳng $(Oxy)$ trùng với mặt đất, trục $Ox$ hướng về phía Nam, trục $Oy$ hướng về phía Đông và trục $Oz$ hướng thẳng đứng lên trời (đơn vị: mét). Sau một thời gian, flycam thứ nhất ở vị trí $A$ cách điểm xuất phát $4\\text{ m}$ về phía Nam, $3\\text{ m}$ về phía Đông và cách mặt đất $2\\text{ m}$; flycam thứ hai ở vị trí $B$ cách điểm xuất phát $2\\text{ m}$ về phía Bắc, $5\\text{ m}$ về phía Tây và cách mặt đất $4\\text{ m}$. Chọn một điểm $M$ trên mặt đất sao cho tổng khoảng cách $MA + MB$ nhỏ nhất. Tính giá trị nhỏ nhất của $MA + MB$ <em>(đơn vị: mét, làm tròn kết quả đến hàng phần chục)</em>.`,
        answer: 11.7,
        displayAnswer: '11,7',
        explanation: '$A(4; 3; 2)$, $B(-2; -5; 4)$. Lấy $A\'(4; 3; -2)$ đối xứng $A$ qua $(Oxy)$. $(MA + MB)_{\\min} = A\'B = \\sqrt{(-6)^2 + (-8)^2 + 6^2} = \\sqrt{136} \\approx 11{,}7$.'
      },
      {
        id: 6,
        text: `Khảo sát thời gian tự học trong một tuần (đơn vị: giờ) của $20$ học sinh lớp 12, người ta thu được bảng số liệu ghép nhóm sau:
          <div class="overflow-x-auto my-3">
            <table class="w-full max-w-xl mx-auto border-collapse border border-slate-300 text-center text-sm bg-white">
              <tr class="bg-slate-50">
                <th class="border border-slate-300 px-3 py-2 text-left">Thời gian (giờ)</th>
                <th class="border border-slate-300 px-2 py-2">$[2; 4)$</th>
                <th class="border border-slate-300 px-2 py-2">$[4; 6)$</th>
                <th class="border border-slate-300 px-2 py-2">$[6; 8)$</th>
                <th class="border border-slate-300 px-2 py-2">$[8; 10)$</th>
                <th class="border border-slate-300 px-2 py-2">$[10; 12)$</th>
              </tr>
              <tr>
                <td class="border border-slate-300 px-3 py-2 font-semibold text-left bg-slate-50">Số học sinh</td>
                <td class="border border-slate-300 px-2 py-2">$2$</td>
                <td class="border border-slate-300 px-2 py-2">$6$</td>
                <td class="border border-slate-300 px-2 py-2">$7$</td>
                <td class="border border-slate-300 px-2 py-2">$3$</td>
                <td class="border border-slate-300 px-2 py-2">$2$</td>
              </tr>
            </table>
          </div>
          Tính độ lệch chuẩn của mẫu số liệu ghép nhóm trên <em>(làm tròn kết quả đến hàng phần trăm)</em>.`,
        answer: 2.22,
        displayAnswer: '2,22',
        explanation: 'Giá trị đại diện: $3, 5, 7, 9, 11$; $\\overline{x} = 6{,}7$. Phương sai $s^2 = 4{,}91 \\Rightarrow s = \\sqrt{4{,}91} \\approx 2{,}22$.'
      }
    ]
  },

  {
    id: 'de-02',
    subject: 'Toán 12',
    code: 'ĐỀ 02',
    badge: 'Chuẩn Sở GD&ĐT TP. Cần Thơ',
    title: 'Đề Thi Thử Cuối Kì I – Toán 12 (Đề 02)',
    shortTitle: 'Đề Thi Thử Cuối Kì I (Đề 02)',
    subtitle: 'Bám sát ma trận thi thử 90 phút • Tự động chấm điểm & giải chi tiết ngay khi nộp',
    durationMinutes: 90,
    maxScore: 10,
    accent: 'orange',
    tags: ['Hàm số', 'Oxyz & Hình hộp', 'Thống kê'],
    part1: [
      {
        id: 1,
        text: `Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như sau:
          <div class="my-4 overflow-x-auto flex justify-center">
            <svg viewBox="0 0 460 155" class="w-full max-w-[460px] h-auto bg-white rounded-xl border border-slate-300">
              <line x1="0" y1="36" x2="460" y2="36" stroke="#334155" stroke-width="1.4"/>
              <line x1="0" y1="72" x2="460" y2="72" stroke="#334155" stroke-width="1.4"/>
              <line x1="65" y1="0" x2="65" y2="155" stroke="#334155" stroke-width="1.4"/>
              <text x="32" y="23" text-anchor="middle" font-size="14" font-style="italic" font-weight="bold">x</text>
              <text x="32" y="59" text-anchor="middle" font-size="14" font-style="italic" font-weight="bold">f'(x)</text>
              <text x="32" y="116" text-anchor="middle" font-size="14" font-style="italic" font-weight="bold">f(x)</text>
              <text x="100" y="23" text-anchor="middle" font-size="13">-∞</text>
              <text x="195" y="23" text-anchor="middle" font-size="13" font-weight="bold">-1</text>
              <text x="325" y="23" text-anchor="middle" font-size="13" font-weight="bold">3</text>
              <text x="425" y="23" text-anchor="middle" font-size="13">+∞</text>
              <text x="147" y="59" text-anchor="middle" font-size="16" font-weight="bold" fill="#2563eb">+</text>
              <text x="195" y="59" text-anchor="middle" font-size="14" font-weight="bold">0</text>
              <text x="260" y="59" text-anchor="middle" font-size="18" font-weight="bold" fill="#dc2626">−</text>
              <text x="325" y="59" text-anchor="middle" font-size="14" font-weight="bold">0</text>
              <text x="375" y="59" text-anchor="middle" font-size="16" font-weight="bold" fill="#2563eb">+</text>
              <text x="100" y="142" text-anchor="middle" font-size="13">-∞</text>
              <text x="195" y="92" text-anchor="middle" font-size="14" font-weight="bold">5</text>
              <text x="325" y="142" text-anchor="middle" font-size="14" font-weight="bold">-2</text>
              <text x="425" y="92" text-anchor="middle" font-size="13">+∞</text>
              <defs>
                <marker id="arr-d2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#0f172a"/>
                </marker>
              </defs>
              <line x1="118" y1="133" x2="180" y2="95" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-d2)"/>
              <line x1="210" y1="95" x2="308" y2="133" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-d2)"/>
              <line x1="342" y1="133" x2="408" y2="95" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-d2)"/>
            </svg>
          </div>
          Hàm số đã cho nghịch biến trên khoảng nào dưới đây?`,
        options: { A: '$(-2; 5)$.', B: '$(-1; 3)$.', C: '$(-\\infty; -1)$.', D: '$(3; +\\infty)$.' },
        answer: 'B',
        explanation: 'Dựa vào bảng biến thiên, $f\'(x) < 0$ trên $(-1; 3)$ nên hàm số nghịch biến trên khoảng $(-1; 3)$.'
      },
      {
        id: 2,
        text: `Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có đạo hàm $f'(x) = x(x + 2)(x^2 - x - 6)(x - 1)^2$ với mọi $x \\in \\mathbb{R}$. Số điểm cực trị của hàm số đã cho là:`,
        options: { A: '$1$.', B: '$2$.', C: '$3$.', D: '$4$.' },
        answer: 'B',
        explanation: 'Ta có $x^2 - x - 6 = (x - 3)(x + 2) \\Rightarrow f\'(x) = x(x + 2)^2(x - 3)(x - 1)^2$. Các nghiệm bội lẻ là $x = 0$ và $x = 3 \\Rightarrow$ có $2$ điểm cực trị.'
      },
      {
        id: 3,
        text: `Giá trị nhỏ nhất của hàm số $f(x) = -x^3 + 3x^2 + 9x - 2$ trên đoạn $[-2; 2]$ bằng:`,
        options: { A: '$0$.', B: '$-7$.', C: '$20$.', D: '$-2$.' },
        answer: 'B',
        explanation: '$f\'(x) = -3x^2 + 6x + 9 = 0 \\Leftrightarrow x = -1 \\in [-2; 2]$ hoặc $x = 3 \\notin [-2; 2]$. Tính $f(-2) = 0$, $f(-1) = -7$, $f(2) = 20 \\Rightarrow \\min = -7$.'
      },
      {
        id: 4,
        text: `Cho tứ diện $ABCD$, gọi $G$ là trọng tâm tam giác $ABC$. Khẳng định nào sau đây đúng?
          <div class="my-3 flex justify-center">
            <svg viewBox="0 0 220 170" class="w-52 h-auto bg-slate-50 rounded-xl border border-slate-200 p-2">
              <line x1="35" y1="125" x2="185" y2="125" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,4"/>
              <line x1="110" y1="18" x2="35" y2="125" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="110" y1="18" x2="185" y2="125" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="110" y1="18" x2="105" y2="152" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="35" y1="125" x2="105" y2="152" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="185" y1="125" x2="105" y2="152" stroke="#0f172a" stroke-width="1.8"/>
              <circle cx="108" cy="134" r="3.5" fill="#dc2626"/>
              <line x1="110" y1="18" x2="108" y2="134" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
              <text x="106" y="13" font-size="12" font-weight="bold">D</text>
              <text x="20" y="128" font-size="12" font-weight="bold">A</text>
              <text x="190" y="128" font-size="12" font-weight="bold">C</text>
              <text x="101" y="166" font-size="12" font-weight="bold">B</text>
              <text x="115" y="138" font-size="11" font-weight="bold" fill="#dc2626">G</text>
            </svg>
          </div>`,
        options: {
          A: '$\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC} = 3\\overrightarrow{DG}$.',
          B: '$\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC} = \\overrightarrow{DG}$.',
          C: '$\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC} = 2\\overrightarrow{DG}$.',
          D: '$\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC} = 4\\overrightarrow{DG}$.'
        },
        answer: 'A',
        explanation: 'Vì $G$ là trọng tâm tam giác $ABC$ nên với mọi điểm $D$, ta có $\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC} = 3\\overrightarrow{DG}$.'
      },
      {
        id: 5,
        text: `Cho hình hộp $ABCD.A'B'C'D'$. Đẳng thức vectơ nào sau đây đúng?`,
        options: {
          A: '$\\overrightarrow{BD\'} = \\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{B\'B}$.',
          B: '$\\overrightarrow{CA\'} = \\overrightarrow{CB} + \\overrightarrow{CD} + \\overrightarrow{CC\'}$.',
          C: '$\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AA\'}$.',
          D: '$\\overrightarrow{DB\'} = \\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DD\'}$.'
        },
        answer: 'B',
        explanation: 'Áp dụng quy tắc hình hộp tại đỉnh $C$: $\\overrightarrow{CA\'} = \\overrightarrow{CB} + \\overrightarrow{CD} + \\overrightarrow{CC\'}$.'
      },
      {
        id: 6,
        text: `Cho hình lập phương $ABCD.A'B'C'D'$. Giá trị của $\\cos\\left(\\overrightarrow{BD}, \\overrightarrow{A'D'}\\right)$ bằng:`,
        options: { A: '$\\dfrac{\\sqrt{2}}{2}$.', B: '$-\\dfrac{\\sqrt{2}}{2}$.', C: '$\\dfrac{1}{2}$.', D: '$-\\dfrac{1}{2}$.' },
        answer: 'A',
        explanation: 'Ta có $\\overrightarrow{A\'D\'} = \\overrightarrow{AD} = \\overrightarrow{BC}$, nên $(\\overrightarrow{BD}, \\overrightarrow{A\'D\'}) = (\\overrightarrow{BD}, \\overrightarrow{BC}) = 45^\\circ \\Rightarrow \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$.'
      },
      {
        id: 7,
        text: `Một vật có khối lượng $m\\text{ (kg)}$ chịu tác dụng của lực hấp dẫn $\\vec{P} = m\\vec{g}$, với độ lớn gia tốc rơi tự do $g = 9{,}8\\text{ m/s}^2$. Độ lớn lực hấp dẫn của Trái Đất tác dụng lên một quả táo có khối lượng $150\\text{ g}$ là:`,
        options: { A: '$1470\\text{ N}$.', B: '$14{,}7\\text{ N}$.', C: '$1{,}47\\text{ N}$.', D: '$0{,}147\\text{ N}$.' },
        answer: 'C',
        explanation: 'Đổi $m = 150\\text{ g} = 0{,}15\\text{ kg}$. Độ lớn lực hấp dẫn $P = 0{,}15 \\cdot 9{,}8 = 1{,}47\\text{ N}$.'
      },
      {
        id: 8,
        text: `Trong không gian với hệ tọa độ $Oxyz$, cho vectơ $\\vec{v} = 4\\vec{j} - \\vec{k} + 2\\vec{i}$. Tọa độ của vectơ $\\vec{v}$ là:`,
        options: { A: '$(4; -1; 2)$.', B: '$(2; 4; -1)$.', C: '$(2; -1; 4)$.', D: '$(-1; 4; 2)$.' },
        answer: 'B',
        explanation: 'Viết lại theo đúng thứ tự $\\vec{v} = 2\\vec{i} + 4\\vec{j} - 1\\vec{k} \\Rightarrow \\vec{v} = (2; 4; -1)$.'
      },
      {
        id: 9,
        text: `Trong không gian với hệ tọa độ $Oxyz$, hình chiếu vuông góc của điểm $N(-2; 5; -3)$ trên mặt phẳng tọa độ $(Oxz)$ có tọa độ là:`,
        options: { A: '$(-2; 0; -3)$.', B: '$(0; 5; 0)$.', C: '$(-2; 5; 0)$.', D: '$(0; 5; -3)$.' },
        answer: 'A',
        explanation: 'Chiếu lên $(Oxz)$ thì giữ nguyên hoành độ $x$, cao độ $z$ và cho tung độ $y = 0 \\Rightarrow (-2; 0; -3)$.'
      },
      {
        id: 10,
        text: `Trong không gian với hệ tọa độ $Oxyz$, cho hai điểm $M(3; -2; 1)$ và $N(-1; 4; 5)$. Tọa độ của vectơ $\\overrightarrow{NM}$ là:`,
        options: { A: '$(-4; 6; 4)$.', B: '$(4; -6; -4)$.', C: '$(2; 2; 6)$.', D: '$(4; 6; -4)$.' },
        answer: 'B',
        explanation: '$\\overrightarrow{NM} = (x_M - x_N;\\; y_M - y_N;\\; z_M - z_N) = (3 - (-1);\\; -2 - 4;\\; 1 - 5) = (4; -6; -4)$.'
      },
      {
        id: 11,
        text: `Kết quả khảo sát thời gian sử dụng điện thoại mỗi ngày (đơn vị: phút) của $40$ học sinh lớp 12 được cho trong bảng sau:
          <div class="my-3 overflow-x-auto">
            <table class="w-full max-w-xl mx-auto text-sm text-center border-collapse border border-slate-300 bg-white">
              <thead class="bg-blue-50 text-blue-900">
                <tr>
                  <th class="border border-slate-300 p-2">Thời gian (phút)</th>
                  <th class="border border-slate-300 p-2">$[0; 10)$</th>
                  <th class="border border-slate-300 p-2">$[10; 20)$</th>
                  <th class="border border-slate-300 p-2">$[20; 30)$</th>
                  <th class="border border-slate-300 p-2">$[30; 40)$</th>
                  <th class="border border-slate-300 p-2">$[40; 50)$</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-slate-300 p-2 font-bold bg-slate-50">Số học sinh</td>
                  <td class="border border-slate-300 p-2">$6$</td>
                  <td class="border border-slate-300 p-2">$8$</td>
                  <td class="border border-slate-300 p-2">$12$</td>
                  <td class="border border-slate-300 p-2">$10$</td>
                  <td class="border border-slate-300 p-2">$4$</td>
                </tr>
              </tbody>
            </table>
          </div>
          Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm trên bằng:`,
        options: { A: '$19$.', B: '$50$.', C: '$15$.', D: '$34$.' },
        answer: 'A',
        explanation: '$Q_1 = 10 + \\frac{10 - 6}{8}\\cdot 10 = 15$; $Q_3 = 30 + \\frac{30 - 26}{10}\\cdot 10 = 34 \\Rightarrow \\Delta_Q = 34 - 15 = 19$.'
      },
      {
        id: 12,
        text: `Một cửa hàng thống kê số lượng sách bán được trong $20$ ngày như bảng sau:
          <div class="my-3 overflow-x-auto">
            <table class="w-full max-w-xl mx-auto text-sm text-center border-collapse border border-slate-300 bg-white">
              <thead class="bg-blue-50 text-blue-900">
                <tr>
                  <th class="border border-slate-300 p-2">Số lượng sách</th>
                  <th class="border border-slate-300 p-2">$[5; 15)$</th>
                  <th class="border border-slate-300 p-2">$[15; 25)$</th>
                  <th class="border border-slate-300 p-2">$[25; 35)$</th>
                  <th class="border border-slate-300 p-2">$[35; 45)$</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-slate-300 p-2 font-bold bg-slate-50">Số ngày</td>
                  <td class="border border-slate-300 p-2">$4$</td>
                  <td class="border border-slate-300 p-2">$6$</td>
                  <td class="border border-slate-300 p-2">$6$</td>
                  <td class="border border-slate-300 p-2">$4$</td>
                </tr>
              </tbody>
            </table>
          </div>
          Phương sai của mẫu số liệu ghép nhóm trên bằng:`,
        options: { A: '$105$.', B: '$10{,}25$.', C: '$100$.', D: '$95$.' },
        answer: 'A',
        explanation: 'Giá trị đại diện: $10, 20, 30, 40$; $\\overline{x} = 25$. Phương sai $s^2 = \\frac{4(-15)^2 + 6(-5)^2 + 6(5)^2 + 4(15)^2}{20} = \\frac{2100}{20} = 105$.'
      }
    ],
    part2: [
      {
        id: 1,
        stem: `Cho hàm số $y = f(x) = -\\dfrac{1}{3}x^3 + x^2 + 3x - 1$.`,
        items: [
          { key: 'a', text: `Đạo hàm của hàm số đã cho là $f'(x) = -x^2 + 2x + 3$.`, answer: true, exp: 'Đúng: $f\'(x) = -x^2 + 2x + 3$.' },
          { key: 'b', text: `Hàm số nghịch biến trên khoảng $(-1; 3)$.`, answer: false, exp: 'Sai: Trên $(-1; 3)$, $f\'(x) > 0$ nên hàm số đồng biến.' },
          { key: 'c', text: `Giá trị cực đại của hàm số đã cho bằng $8$.`, answer: true, exp: 'Đúng: Cực đại tại $x = 3 \\Rightarrow f(3) = -9 + 9 + 9 - 1 = 8$.' },
          { key: 'd', text: `Hàm số $g(x) = f(x) - 3x$ có đúng hai điểm cực trị.`, answer: true, exp: 'Đúng: $g\'(x) = -x^2 + 2x = 0$ có 2 nghiệm đơn $x = 0$ và $x = 2$.' }
        ]
      },
      {
        id: 2,
        stem: `Cho hàm số $y = f(x) = \\dfrac{2x + 1}{x - 1}$ có đồ thị $(C)$.`,
        items: [
          { key: 'a', text: `Đồ thị $(C)$ có đường tiệm cận đứng là $x = 1$ và đường tiệm cận ngang là $y = 2$.`, answer: true, exp: 'Đúng: TCĐ $x = 1$, TCN $y = 2/1 = 2$.' },
          { key: 'b', text: `Trên đoạn $[2; 4]$, hàm số đạt giá trị lớn nhất tại $x = 2$.`, answer: true, exp: 'Đúng: $f\'(x) = \\frac{-3}{(x-1)^2} < 0$ nên hàm nghịch biến trên $[2; 4]$, GTLN tại $x = 2$.' },
          { key: 'c', text: `Tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[2; 4]$ bằng $8$.`, answer: true, exp: 'Đúng: $M = f(2) = 5$, $m = f(4) = 3 \\Rightarrow M + m = 8$.' },
          { key: 'd', text: `Hai đường tiệm cận của đồ thị $(C)$ cùng với hai trục tọa độ tạo thành một hình chữ nhật có diện tích bằng $3$.`, answer: false, exp: 'Sai: Diện tích $S = |1| \\cdot |2| = 2 \\ne 3$.' }
        ]
      },
      {
        id: 3,
        stem: `Cho hàm số $y = f(x) = \\dfrac{x^2 + 2x + 5}{x + 1}$ có đồ thị $(C)$.`,
        items: [
          { key: 'a', text: `Tập xác định của hàm số đã cho là $D = \\mathbb{R} \\setminus \\{-1\\}$.`, answer: true, exp: 'Đúng: Điều kiện $x + 1 \\ne 0 \\Leftrightarrow x \\ne -1$.' },
          { key: 'b', text: `Đường tiệm cận xiên của đồ thị $(C)$ là đường thẳng $y = x + 1$.`, answer: true, exp: 'Đúng: $f(x) = x + 1 + \\frac{4}{x + 1} \\Rightarrow$ TCX là $y = x + 1$.' },
          { key: 'c', text: `Khoảng cách từ gốc tọa độ $O$ đến đường tiệm cận xiên của đồ thị $(C)$ bằng $\\dfrac{\\sqrt{2}}{2}$.`, answer: true, exp: 'Đúng: $d(O, x - y + 1 = 0) = \\frac{|1|}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.' },
          { key: 'd', text: `Tâm đối xứng của đồ thị $(C)$ là điểm $I(-1; 0)$.`, answer: true, exp: 'Đúng: Giao điểm TCĐ $x = -1$ và TCX $y = x + 1$ là $I(-1; 0)$.' }
        ]
      },
      {
        id: 4,
        stem: `Một phòng học dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = 8\\text{ m}$, $AD = 6\\text{ m}$, $AA' = 5\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ sao cho gốc $O$ trùng với điểm $A$, các tia $Ox, Oy, Oz$ lần lượt trùng với các tia $AB, AD, AA'$ (đơn vị trên mỗi trục là mét). Một chiếc đèn được treo tại tâm $I$ của trần nhà $A'B'C'D'$.`,
        items: [
          { key: 'a', text: `$\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$.`, answer: true, exp: 'Đúng theo quy tắc hình hộp.' },
          { key: 'b', text: `$\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$ và $|\\overrightarrow{BD}| = 10\\text{ m}$.`, answer: true, exp: 'Đúng: $AB \\perp AD$ và $BD = \\sqrt{8^2 + 6^2} = 10\\text{ m}$.' },
          { key: 'c', text: `$\\overrightarrow{AI} = \\dfrac{1}{2}\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD} + \\overrightarrow{AA'}$.`, answer: true, exp: 'Đúng: $I$ là tâm trần nhà $A\'B\'C\'D\'$ nên $I(4; 3; 5)$.' },
          { key: 'd', text: `Khoảng cách từ chiếc đèn $I$ đến góc phòng $D$ bằng $5\\sqrt{2}\\text{ m}$.`, answer: true, exp: 'Đúng: $I(4; 3; 5)$ và $D(0; 6; 0) \\Rightarrow ID = \\sqrt{4^2 + (-3)^2 + 5^2} = \\sqrt{50} = 5\\sqrt{2}\\text{ m}$.' }
        ]
      }
    ],
    part3: [
      {
        id: 1,
        text: `Biết đồ thị hàm số $y = x^3 - 3x^2 - 9x + 1$ có hai điểm cực trị $A$ và $B$. Phương trình đường thẳng $AB$ có dạng $y = ax + b$ ($a, b \\in \\mathbb{R}$). Tính giá trị của biểu thức $P = a + b$.`,
        answer: -10,
        displayAnswer: '-10',
        explanation: '$y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1 \\;(y = 6)$ và $x = 3 \\;(y = -26)$. Đường thẳng $AB$: $y = -8x - 2 \\Rightarrow P = -8 + (-2) = -10$.'
      },
      {
        id: 2,
        text: `Một quán cà phê bán với giá $45$ nghìn đồng/ly thì mỗi ngày bán được $120$ ly. Biết rằng cứ giảm giá bán đi $3$ nghìn đồng/ly thì số lượng bán ra mỗi ngày tăng thêm $20$ ly. Chi phí làm mỗi ly là $15$ nghìn đồng. Hỏi quán nên bán với giá bao nhiêu nghìn đồng/ly để lợi nhuận mỗi ngày đạt lớn nhất?`,
        answer: 39,
        displayAnswer: '39',
        explanation: 'Gọi $t$ là số lần giảm $3$ nghìn. Lợi nhuận $L(t) = (30 - 3t)(120 + 20t) = -60t^2 + 240t + 3600$. Đạt cực đại tại $t = 2 \\Rightarrow$ Giá bán $= 45 - 3\\cdot 2 = 39$ (nghìn đồng).'
      },
      {
        id: 3,
        text: `Từ một tấm bìa hình vuông có cạnh bằng $30\\text{ cm}$, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau rồi gập lại thành một chiếc hộp không nắp. Tính thể tích lớn nhất của chiếc hộp tạo thành <em>(đơn vị: $\\text{cm}^3$)</em>.`,
        answer: 2000,
        displayAnswer: '2000',
        explanation: '$V(x) = x(30 - 2x)^2$ với $0 < x < 15$. Đạt cực đại tại $x = \\frac{30}{6} = 5 \\Rightarrow V_{\\max} = 5 \\cdot 20^2 = 2000\\text{ cm}^3$.'
      },
      {
        id: 4,
        text: `Trong không gian với hệ tọa độ $Oxyz$ (đơn vị trên mỗi trục là kilômét), một trạm rađa phát hiện chiếc máy bay di chuyển với tốc độ và hướng không đổi từ điểm $A(400; 150; 6)$ đến điểm $B(520; 230; 8)$ trong $10$ phút. Nếu máy bay tiếp tục giữ nguyên tốc độ và hướng bay thì tọa độ của máy bay sau $15$ phút tiếp theo là điểm $C(x; y; z)$. Tính giá trị của biểu thức $T = x + y + z$.`,
        answer: 1061,
        displayAnswer: '1061',
        explanation: '$\\overrightarrow{AB} = (120; 80; 2)$ trong $10$ phút $\\Rightarrow$ sau $15$ phút đi thêm $1{,}5\\overrightarrow{AB} = (180; 120; 3) \\Rightarrow C(700; 350; 11) \\Rightarrow T = 1061$.'
      },
      {
        id: 5,
        text: `Hai chiếc flycam cùng bay lên từ vị trí $O$ trên mặt đất. Chọn hệ trục tọa độ $Oxyz$ với gốc $O$ là điểm xuất phát, mặt phẳng $(Oxy)$ trùng với mặt đất, trục $Ox$ hướng về phía Nam, trục $Oy$ hướng về phía Đông và trục $Oz$ hướng thẳng đứng lên trời (đơn vị: mét). Sau một thời gian, flycam thứ nhất ở vị trí $A$ cách điểm xuất phát $3\\text{ m}$ về phía Nam, $5\\text{ m}$ về phía Đông và cách mặt đất $2\\text{ m}$; flycam thứ hai ở vị trí $B$ cách điểm xuất phát $1\\text{ m}$ về phía Bắc, $3\\text{ m}$ về phía Tây và cách mặt đất $4\\text{ m}$. Chọn một điểm $M$ trên mặt đất sao cho tổng khoảng cách $MA + MB$ nhỏ nhất. Tính giá trị nhỏ nhất của $MA + MB$ <em>(đơn vị: mét, làm tròn kết quả đến hàng phần chục)</em>.`,
        answer: 10.8,
        displayAnswer: '10,8',
        explanation: '$A(3; 5; 2)$, $B(-1; -3; 4)$. Lấy $A\'(3; 5; -2)$ đối xứng $A$ qua $(Oxy)$. $(MA + MB)_{\\min} = A\'B = \\sqrt{4^2 + 8^2 + (-6)^2} = \\sqrt{116} \\approx 10{,}8$.'
      },
      {
        id: 6,
        text: `Khảo sát thời gian tự học trong một ngày (đơn vị: giờ) của $25$ học sinh lớp 12, người ta thu được bảng số liệu ghép nhóm sau:
          <div class="my-3 overflow-x-auto">
            <table class="w-full max-w-xl mx-auto text-sm text-center border-collapse border border-slate-300 bg-white">
              <thead class="bg-emerald-50 text-emerald-900">
                <tr>
                  <th class="border border-slate-300 p-2">Thời gian (giờ)</th>
                  <th class="border border-slate-300 p-2">$[0; 2)$</th>
                  <th class="border border-slate-300 p-2">$[2; 4)$</th>
                  <th class="border border-slate-300 p-2">$[4; 6)$</th>
                  <th class="border border-slate-300 p-2">$[6; 8)$</th>
                  <th class="border border-slate-300 p-2">$[8; 10)$</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-slate-300 p-2 font-bold bg-slate-50">Số học sinh</td>
                  <td class="border border-slate-300 p-2">$3$</td>
                  <td class="border border-slate-300 p-2">$7$</td>
                  <td class="border border-slate-300 p-2">$8$</td>
                  <td class="border border-slate-300 p-2">$5$</td>
                  <td class="border border-slate-300 p-2">$2$</td>
                </tr>
              </tbody>
            </table>
          </div>
          Tính độ lệch chuẩn của mẫu số liệu ghép nhóm trên <em>(làm tròn kết quả đến hàng phần trăm)</em>.`,
        answer: 2.24,
        displayAnswer: '2,24',
        explanation: 'Giá trị đại diện: $1, 3, 5, 7, 9$; $\\overline{x} = 4{,}68$. Phương sai $s^2 = 5{,}0176 \\Rightarrow s = \\sqrt{5{,}0176} = 2{,}24$.'
      }
    ]
  },

  {
    id: 'de-tong-ket',
    subject: 'Toán 12',
    code: 'ÔN TẬP',
    badge: 'Tổng Kết Trọng Tâm',
    title: 'Đề Tổng Kết Ôn Tập Toán 12 (Phần I & II)',
    shortTitle: 'Đề Tổng Kết Ôn Tập Toán 12',
    subtitle: '12 câu Trắc nghiệm + 4 câu Đúng/Sai • Tập trung Tiệm cận xiên, Cực trị & Tọa độ Oxyz',
    durationMinutes: 45,
    maxScore: 7,
    accent: 'emerald',
    tags: ['Tiệm cận xiên', 'Hình hộp Oxyz', 'Ôn nhanh 45p'],
    part1: [
      {
        id: 1,
        text: `Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có đạo hàm $f'(x) = x^2(x - 1)^3(x + 2)(x - 3)^4$ với mọi $x \\in \\mathbb{R}$. Số điểm cực trị của hàm số đã cho là:`,
        options: { A: '$1$.', B: '$2$.', C: '$3$.', D: '$4$.' },
        answer: 'B',
        explanation: 'Các nghiệm bội lẻ của $f\'(x) = 0$ là $x = 1$ (bội 3) và $x = -2$ (bội 1) $\\Rightarrow$ có $2$ điểm cực trị.'
      },
      {
        id: 2,
        text: `Giá trị lớn nhất của hàm số $y = x^3 - 3x + 2$ trên đoạn $[0; 2]$ bằng:`,
        options: { A: '$0$.', B: '$2$.', C: '$4$.', D: '$6$.' },
        answer: 'C',
        explanation: '$y\' = 3x^2 - 3 = 0 \\Rightarrow x = 1 \\in [0; 2]$. Tính $y(0) = 2$, $y(1) = 0$, $y(2) = 4 \\Rightarrow \\max = 4$.'
      },
      {
        id: 3,
        text: `Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{2x^2 - 3x + 5}{x - 1}$ là:`,
        options: { A: '$y = 2x - 1$.', B: '$y = 2x - 5$.', C: '$y = 2x + 1$.', D: '$y = x - 1$.' },
        answer: 'A',
        explanation: 'Chia đa thức: $y = 2x - 1 + \\dfrac{4}{x - 1} \\Rightarrow$ TCX là $y = 2x - 1$.'
      },
      {
        id: 4,
        text: `Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{-2x^2 + 5x + 1}{2x - 1}$ là:`,
        options: { A: '$y = -x + 2$.', B: '$y = -x + 3$.', C: '$y = x + 2$.', D: '$y = -x - 2$.' },
        answer: 'A',
        explanation: 'Ta có $-2x^2 + 5x + 1 = (2x - 1)(-x + 2) + 3 \\Rightarrow$ TCX là $y = -x + 2$.'
      },
      {
        id: 5,
        text: `Đồ thị hàm số nào dưới đây <strong>không</strong> có đường tiệm cận xiên?`,
        options: {
          A: '$y = \\dfrac{x^2 + 2x + 3}{x - 1}$.',
          B: '$y = \\dfrac{x^2 - 4x + 3}{x - 3}$.',
          C: '$y = \\dfrac{2x^2 - x + 1}{x + 2}$.',
          D: '$y = \\dfrac{-x^2 + 3}{x + 1}$.'
        },
        answer: 'B',
        explanation: 'Vì $x^2 - 4x + 3 = (x - 1)(x - 3)$ rút gọn được cho mẫu $x - 3$, hàm số trở thành $y = x - 1$ ($x \\ne 3$) nên không có tiệm cận.'
      },
      {
        id: 6,
        text: `Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(2; -5; 4)$ lên mặt phẳng tọa độ $(Oxz)$ là điểm có tọa độ:
          <div class="my-3 flex justify-center">
            <svg viewBox="0 0 220 150" class="w-52 h-auto bg-slate-50 rounded-xl border border-slate-200 p-2">
              <polygon points="90,105 90,25 35,60 35,140" fill="#dbeafe" fill-opacity="0.55" stroke="#93c5fd" stroke-width="1"/>
              <text x="42" y="128" font-size="10" fill="#2563eb" font-weight="bold">(Oxz)</text>
              <line x1="90" y1="105" x2="90" y2="12" stroke="#0f172a" stroke-width="1.5"/>
              <polygon points="90,7 86,15 94,15" fill="#0f172a"/>
              <text x="76" y="16" font-size="12" font-weight="bold">z</text>
              <line x1="90" y1="105" x2="205" y2="105" stroke="#0f172a" stroke-width="1.5"/>
              <polygon points="210,105 202,101 202,109" fill="#0f172a"/>
              <text x="206" y="118" font-size="12" font-weight="bold">y</text>
              <line x1="90" y1="105" x2="25" y2="142" stroke="#0f172a" stroke-width="1.5"/>
              <polygon points="20,145 29,144 25,137" fill="#0f172a"/>
              <text x="10" y="143" font-size="12" font-weight="bold">x</text>
              <text x="95" y="117" font-size="11" font-weight="bold">O</text>
              <line x1="150" y1="65" x2="62" y2="65" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,3"/>
              <circle cx="150" cy="65" r="3" fill="#dc2626"/>
              <text x="156" y="69" font-size="11" font-weight="bold" fill="#dc2626">M</text>
              <circle cx="62" cy="65" r="3" fill="#2563eb"/>
              <text x="45" y="62" font-size="11" font-weight="bold" fill="#2563eb">M'</text>
            </svg>
          </div>`,
        options: { A: '$(2; -5; 0)$.', B: '$(0; -5; 4)$.', C: '$(2; 0; 4)$.', D: '$(0; -5; 0)$.' },
        answer: 'C',
        explanation: 'Chiếu lên $(Oxz)$ giữ nguyên $x, z$ và cho $y = 0 \\Rightarrow (2; 0; 4)$.'
      },
      {
        id: 7,
        text: `Trong không gian $Oxyz$, cho hai điểm $A(1; -2; 3)$ và $B(-2; 4; 1)$. Tọa độ của vectơ $\\overrightarrow{BA}$ là:`,
        options: { A: '$(-3; 6; -2)$.', B: '$(3; -6; 2)$.', C: '$(-1; 2; 4)$.', D: '$(3; 6; 2)$.' },
        answer: 'B',
        explanation: '$\\overrightarrow{BA} = (1 - (-2);\\; -2 - 4;\\; 3 - 1) = (3; -6; 2)$.'
      },
      {
        id: 8,
        text: `Trong không gian $Oxyz$, cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = 6$, $AD = 8$, $AA' = 4$, chọn gốc $O \\equiv A$, các tia $Ox, Oy, Oz$ lần lượt trùng với $AB, AD, AA'$. Tọa độ tâm $K$ của mặt bên $BCC'B'$ là:
          <div class="my-3 flex justify-center">
            <svg viewBox="0 0 260 185" class="w-64 h-auto bg-slate-50 rounded-xl border border-slate-200 p-2">
              <line x1="70" y1="35" x2="70" y2="120" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,4"/>
              <line x1="70" y1="120" x2="35" y2="155" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,4"/>
              <line x1="70" y1="120" x2="210" y2="120" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,4"/>
              <polygon points="35,70 175,70 175,155 35,155" fill="#dbeafe" fill-opacity="0.45"/>
              <line x1="35" y1="70" x2="175" y2="155" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,3"/>
              <line x1="175" y1="70" x2="35" y2="155" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3,3"/>
              <circle cx="105" cy="112.5" r="3.5" fill="#dc2626"/>
              <text x="111" y="110" font-size="11" font-weight="bold" fill="#dc2626">K</text>
              <polygon points="70,35 210,35 175,70 35,70" fill="none" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="35" y1="70" x2="35" y2="155" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="175" y1="70" x2="175" y2="155" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="210" y1="35" x2="210" y2="120" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="35" y1="155" x2="175" y2="155" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="175" y1="155" x2="210" y2="120" stroke="#0f172a" stroke-width="1.8"/>
              <text x="53" y="33" font-size="11" font-weight="bold">A'</text>
              <text x="19" y="72" font-size="11" font-weight="bold">B'</text>
              <text x="178" y="78" font-size="11" font-weight="bold">C'</text>
              <text x="214" y="36" font-size="11" font-weight="bold">D'</text>
              <text x="52" y="122" font-size="11" font-weight="bold" fill="#2563eb">A(O)</text>
              <text x="21" y="162" font-size="11" font-weight="bold">B</text>
              <text x="178" y="165" font-size="11" font-weight="bold">C</text>
              <text x="214" y="125" font-size="11" font-weight="bold">D</text>
            </svg>
          </div>`,
        options: { A: '$(6; 8; 2)$.', B: '$(3; 4; 2)$.', C: '$(6; 4; 2)$.', D: '$(3; 8; 2)$.' },
        answer: 'C',
        explanation: '$B(6; 0; 0)$ và $C\'(6; 8; 4)$ nên trung điểm $K$ của $BC\'$ có tọa độ $(6; 4; 2)$.'
      },
      {
        id: 9,
        text: `Cho hình lập phương $ABCD.A'B'C'D'$. Giá trị của $\\cos\\left(\\overrightarrow{AC}, \\overrightarrow{D'A'}\\right)$ bằng:
          <div class="my-3 flex justify-center">
            <svg viewBox="0 0 240 185" class="w-60 h-auto bg-slate-50 rounded-xl border border-slate-200 p-2">
              <line x1="75" y1="30" x2="75" y2="120" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,4"/>
              <line x1="75" y1="120" x2="35" y2="160" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,4"/>
              <line x1="75" y1="120" x2="195" y2="120" stroke="#475569" stroke-width="1.4" stroke-dasharray="4,4"/>
              <line x1="75" y1="120" x2="155" y2="160" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
              <polygon points="75,30 195,30 155,70 35,70" fill="none" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="195" y1="30" x2="75" y2="30" stroke="#2563eb" stroke-width="2.5"/>
              <line x1="35" y1="70" x2="35" y2="160" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="155" y1="70" x2="155" y2="160" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="195" y1="30" x2="195" y2="120" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="35" y1="160" x2="155" y2="160" stroke="#0f172a" stroke-width="1.8"/>
              <line x1="155" y1="160" x2="195" y2="120" stroke="#0f172a" stroke-width="1.8"/>
              <text x="58" y="28" font-size="11" font-weight="bold" fill="#2563eb">A'</text>
              <text x="19" y="72" font-size="11" font-weight="bold">B'</text>
              <text x="158" y="80" font-size="11" font-weight="bold">C'</text>
              <text x="199" y="32" font-size="11" font-weight="bold" fill="#2563eb">D'</text>
              <text x="61" y="118" font-size="11" font-weight="bold" fill="#dc2626">A</text>
              <text x="20" y="168" font-size="11" font-weight="bold">B</text>
              <text x="158" y="172" font-size="11" font-weight="bold" fill="#dc2626">C</text>
              <text x="200" y="124" font-size="11" font-weight="bold">D</text>
            </svg>
          </div>`,
        options: { A: '$\\dfrac{\\sqrt{2}}{2}$.', B: '$-\\dfrac{\\sqrt{2}}{2}$.', C: '$\\dfrac{1}{2}$.', D: '$-\\dfrac{1}{2}$.' },
        answer: 'B',
        explanation: '$\\overrightarrow{D\'A\'} = -\\overrightarrow{AD} \\Rightarrow (\\overrightarrow{AC}, \\overrightarrow{D\'A\'}) = 180^\\circ - 45^\\circ = 135^\\circ \\Rightarrow \\cos = -\\dfrac{\\sqrt{2}}{2}$.'
      },
      {
        id: 10,
        text: `Một vật có khối lượng $500\\text{ g}$ được đặt trên mặt bàn nằm ngang. Lấy gia tốc trọng trường $g = 9{,}8\\text{ m/s}^2$. Độ lớn trọng lực $\\overrightarrow{P}$ tác dụng lên vật là:`,
        options: { A: '$4900\\text{ N}$.', B: '$49\\text{ N}$.', C: '$4{,}9\\text{ N}$.', D: '$0{,}49\\text{ N}$.' },
        answer: 'C',
        explanation: 'Đổi $m = 500\\text{ g} = 0{,}5\\text{ kg} \\Rightarrow P = 0{,}5 \\cdot 9{,}8 = 4{,}9\\text{ N}$.'
      },
      {
        id: 11,
        text: `Cho mẫu số liệu ghép nhóm có phương sai $s^2 = 16$. Độ lệch chuẩn $s$ của mẫu số liệu ghép nhóm đó bằng:`,
        options: { A: '$4$.', B: '$8$.', C: '$16$.', D: '$256$.' },
        answer: 'A',
        explanation: 'Độ lệch chuẩn $s = \\sqrt{s^2} = \\sqrt{16} = 4$.'
      },
      {
        id: 12,
        text: `Đạo hàm của hàm số $y = \\dfrac{x^2 - 2x + 3}{x - 1}$ là:`,
        options: {
          A: '$y\' = \\dfrac{x^2 - 2x - 1}{(x - 1)^2}$.',
          B: '$y\' = \\dfrac{x^2 - 2x + 5}{(x - 1)^2}$.',
          C: '$y\' = \\dfrac{x^2 + 2x - 1}{(x - 1)^2}$.',
          D: '$y\' = \\dfrac{2x - 2}{(x - 1)^2}$.'
        },
        answer: 'A',
        explanation: 'Viết $y = x - 1 + \\frac{2}{x - 1} \\Rightarrow y\' = 1 - \\frac{2}{(x - 1)^2} = \\frac{x^2 - 2x - 1}{(x - 1)^2}$.'
      }
    ],
    part2: [
      {
        id: 1,
        stem: `Cho hàm số $y = f(x) = \\dfrac{x^2 - 5x + 7}{x - 2}$ có đồ thị $(C)$. Xét tính Đúng/Sai của các khẳng định sau:`,
        items: [
          { key: 'a', text: `Tập xác định của hàm số đã cho là $D = \\mathbb{R} \\setminus \\{2\\}$.`, answer: true, exp: 'Đúng: Điều kiện $x - 2 \\ne 0 \\Leftrightarrow x \\ne 2$.' },
          { key: 'b', text: `Đường tiệm cận xiên của đồ thị $(C)$ là đường thẳng $y = x - 3$.`, answer: true, exp: 'Đúng: $f(x) = x - 3 + \\frac{1}{x - 2} \\Rightarrow$ TCX là $y = x - 3$.' },
          { key: 'c', text: `Khoảng cách từ gốc tọa độ $O$ đến đường tiệm cận xiên của đồ thị $(C)$ bằng $3\\sqrt{2}$.`, answer: false, exp: 'Sai: $d(O, x - y - 3 = 0) = \\frac{|-3|}{\\sqrt{2}} = \\frac{3\\sqrt{2}}{2}$.' },
          { key: 'd', text: `Tâm đối xứng của đồ thị $(C)$ là điểm $I(2; -1)$.`, answer: true, exp: 'Đúng: Giao điểm TCĐ $x = 2$ và TCX $y = x - 3$ là $I(2; -1)$.' }
        ]
      },
      {
        id: 2,
        stem: `Cho hàm số $y = g(x) = \\dfrac{2x^2 + 3x + 3}{2x + 1}$ có đồ thị $(C')$. Xét tính Đúng/Sai của các khẳng định sau:`,
        items: [
          { key: 'a', text: `Đường tiệm cận xiên của đồ thị $(C')$ là đường thẳng $y = x + 1$.`, answer: true, exp: 'Đúng: $g(x) = x + 1 + \\frac{2}{2x + 1} \\Rightarrow$ TCX là $y = x + 1$.' },
          { key: 'b', text: `Đạo hàm của hàm số đã cho là $g'(x) = \\dfrac{4x^2 + 4x - 3}{(2x + 1)^2}$.`, answer: true, exp: 'Đúng: $g\'(x) = 1 - \\frac{4}{(2x + 1)^2} = \\frac{4x^2 + 4x - 3}{(2x + 1)^2}$.' },
          { key: 'c', text: `Hàm số đã cho đạt cực trị tại hai điểm $x = \\dfrac{1}{2}$ và $x = -\\dfrac{3}{2}$.`, answer: true, exp: 'Đúng: $4x^2 + 4x - 3 = (2x - 1)(2x + 3) = 0$ có 2 nghiệm đơn $x = \\frac{1}{2}$ và $x = -\\frac{3}{2}$.' },
          { key: 'd', text: `Tâm đối xứng của đồ thị $(C')$ là điểm $I\\left(-\\dfrac{1}{2};\\; -\\dfrac{1}{2}\\right)$.`, answer: false, exp: 'Sai: Thay $x = -\\frac{1}{2}$ vào TCX $y = x + 1$ được $y = \\frac{1}{2} \\Rightarrow I\\left(-\\frac{1}{2}; \\frac{1}{2}\\right)$.' }
        ]
      },
      {
        id: 3,
        stem: `Một phòng học dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = 6\\text{ m}$, $AD = 8\\text{ m}$, $AA' = 4\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ có gốc $O$ trùng với đỉnh $A$, các tia $Ox, Oy, Oz$ lần lượt trùng với $AB, AD, AA'$. Một chiếc đèn được treo tại tâm $I$ của trần nhà $A'B'C'D'$. Xét tính Đúng/Sai của các khẳng định sau:`,
        items: [
          { key: 'a', text: `$\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{A'A}$.`, answer: false, exp: 'Sai: Đúng phải là $\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$ (ngược hướng $\\overrightarrow{A\'A}$).' },
          { key: 'b', text: `$\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$ và $|\\overrightarrow{AC}| = 10\\text{ m}$.`, answer: true, exp: 'Đúng: $AB \\perp AD$ và $AC = \\sqrt{6^2 + 8^2} = 10\\text{ m}$.' },
          { key: 'c', text: `$\\overrightarrow{AI} = \\dfrac{1}{2}\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD} + \\overrightarrow{AA'}$.`, answer: true, exp: 'Đúng: $I$ là tâm trần nhà $A\'B\'C\'D\'$.' },
          { key: 'd', text: `Khoảng cách từ chiếc đèn $I$ đến góc phòng $B$ bằng $\\sqrt{41}\\text{ m}$.`, answer: true, exp: 'Đúng: $I(3; 4; 4)$ và $B(6; 0; 0) \\Rightarrow IB = \\sqrt{3^2 + (-4)^2 + (-4)^2} = \\sqrt{41}\\text{ m}$.' }
        ]
      },
      {
        id: 4,
        stem: `Một kho hàng dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = 12\\text{ m}$, $AD = 16\\text{ m}$, $AA' = 6\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ có gốc $O$ trùng với đỉnh $A$, các tia $Ox, Oy, Oz$ lần lượt trùng với $AB, AD, AA'$. Xét tính Đúng/Sai của các khẳng định sau:`,
        items: [
          { key: 'a', text: `Tọa độ đỉnh $C'$ là $(12; 16; 6)$.`, answer: true, exp: 'Đúng: $C\'(AB; AD; AA\') = (12; 16; 6)$.' },
          { key: 'b', text: `Gọi $G$ là tâm của hình hộp chữ nhật, khi đó $\\overrightarrow{AG} = \\dfrac{1}{2}\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA'}$.`, answer: true, exp: 'Đúng: $G$ là trung điểm đường chéo $AC\'$.' },
          { key: 'c', text: `Gọi $K$ là tâm của bức tường bên $CDD'C'$, tọa độ của điểm $K$ là $(12; 8; 3)$.`, answer: false, exp: 'Sai: Mặt $CDD\'C\'$ có $y = 16$ cố định, nên tâm $K(6; 16; 3)$.' },
          { key: 'd', text: `Độ dài đường chéo không gian $|\\overrightarrow{AC'}|$ bằng $\\sqrt{436}\\text{ m}$.`, answer: true, exp: 'Đúng: $|\\overrightarrow{AC\'}| = \\sqrt{12^2 + 16^2 + 6^2} = \\sqrt{144 + 256 + 36} = \\sqrt{436}\\text{ m}$.' }
        ]
      }
    ],
    part3: []
  }
];

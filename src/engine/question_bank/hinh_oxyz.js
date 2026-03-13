/**
 * Ngân hàng câu hỏi – Chuyên đề: Hình học trong không gian Oxyz
 * Topics: hinh_oxyz
 * Types: MCQ (level 1, 2), TF (level 3), SA (level 4)
 */

'use strict';

const hinhOxyzQuestions = [
  // ── MCQ – Level 1 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'hinh_oxyz',
    level: 1,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 1 - Nhận biết]',
        'Trong không gian $Oxyz$, khoảng cách từ gốc tọa độ $O$ đến điểm $A(1; 2; 2)$ bằng',
        '\\choice',
        '{$2$}',
        '{\\True $3$}',
        '{$5$}',
        '{$\\sqrt{5}$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── MCQ – Level 2 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'hinh_oxyz',
    level: 2,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 2 - Thông hiểu]',
        'Phương trình mặt phẳng đi qua $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$ là',
        '\\choice',
        '{$x + 2y + 3z = 1$}',
        '{\\True $6x + 3y + 2z = 6$}',
        '{$x + y + z = 3$}',
        '{$2x + y + z = 2$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── TF – Level 3 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'TF' },
    topic: 'hinh_oxyz',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Cho đường thẳng $d: \\dfrac{x-1}{2} = \\dfrac{y}{1} = \\dfrac{z+1}{-1}$',
        'và mặt phẳng $(P): x - 2y + z = 0$. Xét tính đúng/sai:',
        '\\begin{enumerate}[a)]',
        '  \\item Vectơ chỉ phương của $d$ là $\\vec{u} = (2; 1; -1)$.',
        '  \\item Vectơ pháp tuyến của $(P)$ là $\\vec{n} = (1; -2; 1)$.',
        '  \\item Đường thẳng $d$ song song với mặt phẳng $(P)$.',
        '  \\item Điểm $A(1; 0; -1)$ thuộc đường thẳng $d$.',
        '\\end{enumerate}',
        '\\loigiai{',
        '  \\begin{itemize}',
        '    \\item[a)] \\True – Đọc trực tiếp từ phương trình chính tắc.',
        '    \\item[b)] \\True – Đọc trực tiếp từ phương trình mặt phẳng.',
        '    \\item[c)] \\False – $\\vec{u}\\cdot\\vec{n} = 2\\cdot1 + 1\\cdot(-2) + (-1)\\cdot1 = -1 \\neq 0$, nên $d$ cắt $(P)$, không song song.',
        '    \\item[d)] \\True – Thay $x=1, z=-1$ vào phương trình $d$: $t=0$, $y=0$. Đúng.',
        '  \\end{itemize}',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── SA – Level 4 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'SA' },
    topic: 'hinh_oxyz',
    level: 4,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 4 - Vận dụng cao]',
        'Trong không gian $Oxyz$, cho mặt cầu $(S): x^2 + y^2 + z^2 - 2x + 4y - 6z + 5 = 0$.',
        'Tính bán kính $R$ của mặt cầu $(S)$.',
        '\\shortans[oly]{$R = 3$}',
        '\\loigiai{',
        '  Viết lại: $(x-1)^2 + (y+2)^2 + (z-3)^2 = 1 + 4 + 9 - 5 = 9$.',
        '  Vậy $R = \\sqrt{9} = 3$.',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = hinhOxyzQuestions;

/**
 * Ngân hàng câu hỏi – Chuyên đề: Tích phân
 * Topics: tich_phan
 * Types: MCQ (level 1, 2), TF (level 3), SA (level 4)
 */

'use strict';

const tichPhanQuestions = [
  // ── MCQ – Level 1 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'tich_phan',
    level: 1,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 1 - Nhận biết]',
        'Tính $\\displaystyle\\int_0^1 2x\\,dx$.',
        '\\choice',
        '{$0$}',
        '{\\True $1$}',
        '{$2$}',
        '{$\\dfrac{1}{2}$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── MCQ – Level 2 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'tich_phan',
    level: 2,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 2 - Thông hiểu]',
        'Diện tích hình phẳng giới hạn bởi đồ thị $y = x^2$, trục $Ox$,',
        '$x = 0$ và $x = 3$ bằng',
        '\\choice',
        '{$6$}',
        '{$9$}',
        '{\\True $9$}',
        '{$3$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── TF – Level 3 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'TF' },
    topic: 'tich_phan',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Cho $\\displaystyle I = \\int_0^{\\pi} \\sin x\\,dx$. Xác định tính đúng/sai:',
        '\\begin{enumerate}[a)]',
        '  \\item $I = [-\\cos x]_0^{\\pi}$.',
        '  \\item $I = 2$.',
        '  \\item $I = 0$.',
        '  \\item $I$ biểu thị diện tích nửa hình tròn bán kính $1$.',
        '\\end{enumerate}',
        '\\loigiai{',
        '  \\begin{itemize}',
        '    \\item[a)] \\True – Nguyên hàm của $\\sin x$ là $-\\cos x$.',
        '    \\item[b)] \\True – $I = -\\cos\\pi + \\cos 0 = 1 + 1 = 2$.',
        '    \\item[c)] \\False – $I = 2 \\neq 0$.',
        '    \\item[d)] \\False – Đây là diện tích dưới đường sin trên $[0;\\pi]$, không phải hình tròn.',
        '  \\end{itemize}',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── SA – Level 4 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'SA' },
    topic: 'tich_phan',
    level: 4,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 4 - Vận dụng cao]',
        'Tính thể tích vật thể tròn xoay sinh ra khi quay hình phẳng giới hạn bởi',
        '$y = \\sqrt{x}$, $y = 0$, $x = 4$ quanh trục $Ox$.',
        '\\shortans[oly]{$8\\pi$}',
        '\\loigiai{',
        '  $V = \\pi\\displaystyle\\int_0^4 (\\sqrt{x})^2\\,dx = \\pi\\int_0^4 x\\,dx',
        '     = \\pi \\left[\\dfrac{x^2}{2}\\right]_0^4 = \\pi \\cdot 8 = 8\\pi$.',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = tichPhanQuestions;

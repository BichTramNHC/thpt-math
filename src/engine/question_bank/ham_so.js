/**
 * Ngân hàng câu hỏi – Chuyên đề: Hàm số
 * Topics: ham_so
 * Types: MCQ (level 1, 2), TF (level 3)
 */

'use strict';

const hamSoQuestions = [
  // ── MCQ – Level 1 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'ham_so',
    level: 1,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 1 - Nhận biết]',
        'Hàm số $y = x^3 - 3x$ đồng biến trên khoảng nào sau đây?',
        '\\choice',
        '{$(-1; 1)$}',
        '{\\True $(-\\infty; -1)$}',
        '{$(0; +\\infty)$}',
        '{$(-1; 0)$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  {
    metadata: { type: 'MCQ' },
    topic: 'ham_so',
    level: 1,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 1 - Nhận biết]',
        'Hàm số $y = \\dfrac{x+1}{x-1}$ có tập xác định là',
        '\\choice',
        '{$\\mathbb{R}$}',
        '{$\\mathbb{R} \\setminus \\{-1\\}$}',
        '{\\True $\\mathbb{R} \\setminus \\{1\\}$}',
        '{$(1; +\\infty)$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── MCQ – Level 2 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'ham_so',
    level: 2,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 2 - Thông hiểu]',
        'Số điểm cực trị của hàm số $y = x^4 - 2x^2 + 1$ là',
        '\\choice',
        '{$1$}',
        '{$2$}',
        '{\\True $3$}',
        '{$0$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── TF – Level 3 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'TF' },
    topic: 'ham_so',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Xét hàm số $f(x) = x^3 - 3x^2 + 4$. Xác định tính đúng/sai của mỗi mệnh đề sau:',
        '\\begin{enumerate}[a)]',
        '  \\item Hàm số đạt cực đại tại $x = 0$.',
        '  \\item Hàm số đạt cực tiểu tại $x = 2$.',
        '  \\item Giá trị cực đại bằng $4$.',
        '  \\item Hàm số nghịch biến trên khoảng $(0; 2)$.',
        '\\end{enumerate}',
        '\\loigiai{',
        '  $f\'(x) = 3x^2 - 6x = 3x(x-2)$.',
        '  \\begin{itemize}',
        '    \\item[a)] \\True – $f\'$ đổi dấu từ $+$ sang $-$ tại $x=0$, nên cực đại tại $x=0$.',
        '    \\item[b)] \\True – $f\'$ đổi dấu từ $-$ sang $+$ tại $x=2$, nên cực tiểu tại $x=2$.',
        '    \\item[c)] \\True – $f(0) = 4$.',
        '    \\item[d)] \\True – $f\'(x) < 0$ trên $(0;2)$.',
        '  \\end{itemize}',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = hamSoQuestions;

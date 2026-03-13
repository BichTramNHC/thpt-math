/**
 * Ngân hàng câu hỏi – Chuyên đề: Mũ – Logarit
 * Topics: mu_logarit
 * Types: MCQ (level 1, 2), SA (level 3, 4)
 */

'use strict';

const muLogaritQuestions = [
  // ── MCQ – Level 1 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'mu_logarit',
    level: 1,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 1 - Nhận biết]',
        'Giá trị của biểu thức $\\log_2 8$ bằng',
        '\\choice',
        '{$2$}',
        '{\\True $3$}',
        '{$4$}',
        '{$6$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  {
    metadata: { type: 'MCQ' },
    topic: 'mu_logarit',
    level: 1,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 1 - Nhận biết]',
        'Tập xác định của hàm số $y = \\log_3(x - 2)$ là',
        '\\choice',
        '{$\\mathbb{R}$}',
        '{$(-\\infty; 2)$}',
        '{\\True $(2; +\\infty)$}',
        '{$[2; +\\infty)$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── MCQ – Level 2 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'mu_logarit',
    level: 2,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 2 - Thông hiểu]',
        'Phương trình $2^{x-1} = 16$ có nghiệm là',
        '\\choice',
        '{$x = 3$}',
        '{\\True $x = 5$}',
        '{$x = 4$}',
        '{$x = 6$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── SA – Level 3 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'SA' },
    topic: 'mu_logarit',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Giải phương trình $\\log_2(x^2 - 3x + 2) = 1$.',
        '\\shortans[oly]{$x = 0$ hoặc $x = 3$}',
        '\\loigiai{',
        '  Điều kiện: $x^2 - 3x + 2 > 0 \\Leftrightarrow (x-1)(x-2) > 0 \\Leftrightarrow x < 1$ hoặc $x > 2$.',
        '  Phương trình tương đương: $x^2 - 3x + 2 = 2 \\Leftrightarrow x^2 - 3x = 0 \\Leftrightarrow x(x-3) = 0$.',
        '  Kết hợp điều kiện: $x = 0$ hoặc $x = 3$.',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── SA – Level 4 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'SA' },
    topic: 'mu_logarit',
    level: 4,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 4 - Vận dụng cao]',
        'Tìm tất cả giá trị thực của tham số $m$ để phương trình',
        '$4^x - m \\cdot 2^x + m - 1 = 0$ có hai nghiệm thực phân biệt.',
        '\\shortans[oly]{$m > 2$}',
        '\\loigiai{',
        '  Đặt $t = 2^x > 0$, phương trình trở thành $t^2 - mt + m - 1 = 0$.',
        '  Để phương trình gốc có hai nghiệm thực phân biệt, phương trình bậc hai theo $t$',
        '  cần có hai nghiệm dương phân biệt.',
        '  Điều kiện: $\\Delta > 0$, $S > 0$, $P > 0$, suy ra $m > 2$.',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = muLogaritQuestions;

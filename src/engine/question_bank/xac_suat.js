/**
 * Ngân hàng câu hỏi – Chuyên đề: Xác suất (nâng cao)
 * Topics: xac_suat
 * Types: SA (level 3)
 */

'use strict';

const xacSuatQuestions = [
  // ── SA – Level 3 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'SA' },
    topic: 'xac_suat',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Một lớp học có 15 học sinh giỏi và 10 học sinh khá.',
        'Chọn ngẫu nhiên 3 học sinh để tham dự kỳ thi.',
        'Tính xác suất để trong 3 học sinh được chọn có ít nhất 2 học sinh giỏi.',
        '\\shortans[oly]{$\\dfrac{\\mathrm{C}_{15}^2\\cdot10 + \\mathrm{C}_{15}^3}{\\mathrm{C}_{25}^3}$}',
        '\\loigiai{',
        '  Tổng số cách chọn: $C_{25}^3 = 2300$.',
        '  Số cách chọn đúng 2 giỏi, 1 khá: $C_{15}^2 \\cdot C_{10}^1 = 105 \\cdot 10 = 1050$.',
        '  Số cách chọn cả 3 đều giỏi: $C_{15}^3 = 455$.',
        '  Xác suất: $P = \\dfrac{1050 + 455}{2300} = \\dfrac{1505}{2300} = \\dfrac{301}{460}$.',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = xacSuatQuestions;

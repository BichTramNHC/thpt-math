/**
 * Ngân hàng câu hỏi – Chuyên đề: Xác suất – Thống kê
 * Topics: xac_suat_thong_ke
 * Types: MCQ (level 1, 2)
 */

'use strict';

const xacSuatThongKeQuestions = [
  // ── MCQ – Level 1 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'xac_suat_thong_ke',
    level: 1,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 1 - Nhận biết]',
        'Xác suất để tung một đồng xu cân đối xuất hiện mặt ngửa là',
        '\\choice',
        '{$0$}',
        '{$1$}',
        '{\\True $\\dfrac{1}{2}$}',
        '{$\\dfrac{1}{4}$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // ── MCQ – Level 2 ──────────────────────────────────────────────────────────
  {
    metadata: { type: 'MCQ' },
    topic: 'xac_suat_thong_ke',
    level: 2,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 2 - Thông hiểu]',
        'Một hộp chứa 4 bi đỏ và 6 bi xanh. Lấy ngẫu nhiên 2 bi.',
        'Xác suất để lấy được đúng 1 bi đỏ là',
        '\\choice',
        '{$\\dfrac{1}{3}$}',
        '{\\True $\\dfrac{8}{15}$}',
        '{$\\dfrac{6}{15}$}',
        '{$\\dfrac{4}{15}$}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = xacSuatThongKeQuestions;

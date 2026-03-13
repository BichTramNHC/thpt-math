/**
 * Ngân hàng câu hỏi – Chuyên đề: Ứng dụng đạo hàm
 * Topics: ung_dung_dao_ham
 * Types: SA (level 3)
 */

'use strict';

const ungDungDaoHamQuestions = [
  // ── SA – Level 3 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'SA' },
    topic: 'ung_dung_dao_ham',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Một vật chuyển động theo quy luật $s = t^3 - 3t^2 + 2$ (m), trong đó $t$ (giây).',
        'Tính vận tốc của vật tại thời điểm $t = 2$ giây.',
        '\\shortans[oly]{$0$ m/s}',
        '\\loigiai{',
        '  Vận tốc: $v(t) = s\'(t) = 3t^2 - 6t$.',
        '  Tại $t = 2$: $v(2) = 3\\cdot4 - 6\\cdot2 = 12 - 12 = 0$ (m/s).',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = ungDungDaoHamQuestions;

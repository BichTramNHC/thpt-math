/**
 * Ngân hàng câu hỏi – Chuyên đề: Hình học không gian (Khối đa diện, Mặt tròn xoay)
 * Topics: hinh_khong_gian
 * Types: TF (level 3)
 */

'use strict';

const hinhKhongGianQuestions = [
  // ── TF – Level 3 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'TF' },
    topic: 'hinh_khong_gian',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$,',
        '$SA \\perp (ABCD)$ và $SA = a$. Xác định tính đúng/sai:',
        '\\begin{enumerate}[a)]',
        '  \\item Thể tích khối chóp $V = \\dfrac{a^3}{3}$.',
        '  \\item $SB = a\\sqrt{2}$.',
        '  \\item Góc giữa $SB$ và đáy bằng $45^\\circ$.',
        '  \\item Diện tích mặt bên $SAB$ bằng $\\dfrac{a^2}{2}$.',
        '\\end{enumerate}',
        '\\loigiai{',
        '  \\begin{itemize}',
        '    \\item[a)] \\True – $V = \\dfrac{1}{3}\\cdot a^2 \\cdot a = \\dfrac{a^3}{3}$.',
        '    \\item[b)] \\True – $AB = a$, $SA = a$, nên $SB = \\sqrt{SA^2+AB^2} = a\\sqrt{2}$.',
        '    \\item[c)] \\True – $\\tan\\angle(SB, (ABCD)) = \\dfrac{SA}{AB} = 1$, suy ra $45^\\circ$.',
        '    \\item[d)] \\True – $S_{SAB} = \\dfrac{1}{2}\\cdot SA \\cdot AB = \\dfrac{a^2}{2}$.',
        '  \\end{itemize}',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = hinhKhongGianQuestions;

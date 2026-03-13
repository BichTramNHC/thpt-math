/**
 * Ngân hàng câu hỏi – Chuyên đề: Bài toán thực tế (Vận dụng cao)
 * Topics: bai_toan_thuc_te
 * Types: SA (level 3)
 */

'use strict';

const baiToanThucTeQuestions = [
  // ── SA – Level 3 ───────────────────────────────────────────────────────────
  {
    metadata: { type: 'SA' },
    topic: 'bai_toan_thuc_te',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Một người gửi $100$ triệu đồng vào ngân hàng với lãi suất $7\\%$/năm, ghép lãi hằng năm.',
        'Hỏi sau bao nhiêu năm người đó có ít nhất $150$ triệu đồng?',
        '\\shortans[oly]{$6$ năm}',
        '\\loigiai{',
        '  Số tiền sau $n$ năm: $A_n = 100 \\cdot (1{,}07)^n$ (triệu đồng).',
        '  Điều kiện: $100 \\cdot (1{,}07)^n \\geq 150$',
        '  $\\Leftrightarrow (1{,}07)^n \\geq 1{,}5$',
        '  $\\Leftrightarrow n \\geq \\dfrac{\\ln 1{,}5}{\\ln 1{,}07} \\approx 5{,}99$.',
        '  Vậy sau ít nhất $6$ năm.',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
  // Câu hỏi thực tế nâng cao – bài toán Robot qua hành lang hình L
  {
    metadata: { type: 'SA' },
    topic: 'bai_toan_thuc_te',
    level: 3,
    generate() {
      return [
        '\\begin{ex}%[Mức độ 3 - Vận dụng]',
        'Tại một nhà máy lắp ráp, robot tự hành cần vận chuyển một phiến đá hình hộp chữ nhật',
        'có bề rộng cố định là $1$\\,m đi qua một hành lang hình chữ L.',
        'Biết rằng hành lang được tạo bởi hai đoạn đường vuông góc với nhau,',
        'có chiều rộng lần lượt là $3$\\,m và $4$\\,m',
        '(giả sử phiến đá luôn trượt song song với mặt đất).',
        '',
        'Hỏi chiều dài tối đa của phiến đá (tính bằng mét) bằng bao nhiêu để robot có thể',
        'đưa nó qua được khúc cua này một cách an toàn?',
        '(Kết quả làm tròn đến hàng phần trăm).',
        '\\shortans[oly]{$6{,}35$}',
        '\\loigiai{',
        '  Gắn hệ trục $Oxy$: góc tường ngoài tại $O(0;0)$, điểm góc tường trong tại $I(3;4)$.',
        '  Gọi $\\theta$ là góc giữa phiến đá và trục $Ox$, chiều dài giới hạn:',
        '  $$L(\\theta) = \\dfrac{3\\sin\\theta + 4\\cos\\theta - 1}{\\sin\\theta\\cos\\theta}.$$',
        '  Giải $L\'(\\theta) = 0$ bằng máy tính: $\\theta_0 \\approx 50{,}77^\\circ$.',
        '  Chiều dài tối đa $= L(\\theta_0) \\approx 6{,}35$\\,m.',
        '}',
        '\\end{ex}',
      ].join('\n');
    },
  },
];

module.exports = baiToanThucTeQuestions;

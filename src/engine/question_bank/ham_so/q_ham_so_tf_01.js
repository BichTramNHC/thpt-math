// Câu hỏi Đúng/Sai - hàm số (TF)
// Type: TF | Topic: ham_so | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'TF',
  topic: 'ham_so',
  level: 'thong_hieu',
};

export function generate() {
  const a = randomInt(1, 4);
  const b = randomInt(-5, 5);

  // y = x^3 - 3ax^2 + b
  // y' = 3x^2 - 6ax = 3x(x - 2a)
  // Cực đại tại x = 0: y(0) = b
  // Cực tiểu tại x = 2a: y(2a) = (2a)^3 - 3a(2a)^2 + b = 8a^3 - 12a^3 + b = -4a^3 + b
  const cucDai = b;
  const cucTieu = -4 * Math.pow(a, 3) + b;
  const x2 = 2 * a;

  // Statements:
  // a) Hàm số có cực đại tại x=0 (Đúng)
  // b) Giá trị cực đại bằng b (Đúng)
  // c) Hàm số đơn điệu tăng trên (-inf, 0) (Sai - nó tăng trên (-inf,0) VÀ (2a,+inf))
  // d) Hiệu giữa cực đại và cực tiểu bằng 4a^3 (Đúng)
  const diff = cucDai - cucTieu; // = 4a^3

  return `\\begin{ex}
Cho hàm số $y = x^3 - ${3 * a}x^2 + ${b}$. Xét tính đúng sai của các mệnh đề sau.
\\choiceTF
{Hàm số đạt cực đại tại $x = 0$.}
{Giá trị cực đại của hàm số bằng $${cucDai}$.}
{Hàm số chỉ đơn điệu tăng trên $(-\\infty; 0)$.}
{Hiệu giữa giá trị cực đại và giá trị cực tiểu bằng $${diff}$.}
\\loigiai{
Ta có $y' = 3x^2 - ${6 * a}x = 3x(x - ${x2})$. $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = ${x2}$.\\\\
Bảng biến thiên cho thấy: cực đại tại $x = 0$, $y_{CĐ} = ${cucDai}$; cực tiểu tại $x = ${x2}$, $y_{CT} = ${cucTieu}$.\\\\
\\textbf{a)} Đúng. Hàm số đạt cực đại tại $x = 0$.\\\\
\\textbf{b)} Đúng. $y_{CĐ} = ${cucDai}$.\\\\
\\textbf{c)} Sai. Hàm số đồng biến trên $(-\\infty; 0)$ VÀ $(${x2}; +\\infty)$.\\\\
\\textbf{d)} Đúng. $${cucDai} - (${cucTieu}) = ${diff} = 4 \\cdot ${a}^3$.
}
\\end{ex}`;
}

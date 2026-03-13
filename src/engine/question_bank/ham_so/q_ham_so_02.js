// Câu hỏi hàm số - cực trị của hàm bậc ba
// Type: MCQ | Topic: ham_so | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'ham_so',
  level: 'thong_hieu',
};

export function generate() {
  // y = x^3 - 3*bVal*x + cVal, dùng bVal = k^2 để có nghiệm nguyên
  const k = randomInt(1, 3);
  const bVal = k * k;
  const cVal = randomInt(-5, 5);

  // Cực đại: y(-k) = -k^3 + 3*bVal*k + cVal = -k^3 + 3k^3 + cVal = 2k^3 + cVal
  const cucDai = 2 * Math.pow(k, 3) + cVal;
  // Cực tiểu: y(k) = k^3 - 3*bVal*k + cVal = k^3 - 3k^3 + cVal = -2k^3 + cVal
  const cucTieu = -2 * Math.pow(k, 3) + cVal;

  const wrongAns1 = cucDai + 2;
  const wrongAns2 = cucTieu - 3;
  const wrongAns3 = cucDai - 1;

  return `\\begin{ex}
Hàm số $y = x^3 - ${3 * bVal}x + ${cVal}$ có giá trị cực đại bằng
\\choice
{$${wrongAns1}$}
{$${wrongAns2}$}
{$${wrongAns3}$}
{\\True $${cucDai}$}
\\loigiai{
Ta có $y' = 3x^2 - ${3 * bVal} = 3(x^2 - ${bVal})$.\\\\
$y' = 0 \\Leftrightarrow x = \\pm ${k}$.\\\\
Vì $y''(${-k}) = ${6 * (-k)} < 0$ nên hàm số đạt cực đại tại $x = ${-k}$.\\\\
Giá trị cực đại: $y(${-k}) = (${-k})^3 - ${3 * bVal} \\cdot (${-k}) + ${cVal} = ${cucDai}$.
}
\\end{ex}`;
}

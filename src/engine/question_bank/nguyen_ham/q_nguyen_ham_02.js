// Câu hỏi tích phân xác định
// Type: MCQ | Topic: nguyen_ham | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'nguyen_ham',
  level: 'thong_hieu',
};

export function generate() {
  // Tích phân từ 0 đến a của (bx + c)dx
  const b = randomInt(1, 4);
  const c = randomInt(1, 5);
  const a = randomInt(1, 4);

  // ∫₀ᵃ (bx + c)dx = [bx²/2 + cx]₀ᵃ = ba²/2 + ca = (ba² + 2ca) / 2
  const totalNum = b * a * a + 2 * c * a;
  const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
  const g = gcd(totalNum, 2);
  const resNum = totalNum / g;
  const resDen = 2 / g;

  const result = resDen === 1 ? `${resNum}` : `\\dfrac{${resNum}}{${resDen}}`;
  const wrong1 = resDen === 1 ? `${resNum + 1}` : `\\dfrac{${resNum + 2}}{${resDen}}`;
  const wrong2 = resDen === 1 ? `${resNum - 1}` : `\\dfrac{${resNum - 2}}{${resDen}}`;
  const wrong3 = `${b * a + c}`;

  return `\\begin{ex}
Tính $\\displaystyle I = \\int_0^{${a}} (${b}x + ${c})\\,dx$.
\\choice
{$I = ${wrong1}$}
{$I = ${wrong2}$}
{$I = ${wrong3}$}
{\\True $I = ${result}$}
\\loigiai{
$I = \\left[\\dfrac{${b}x^2}{2} + ${c}x\\right]_0^{${a}} = \\dfrac{${b} \\cdot ${a}^2}{2} + ${c} \\cdot ${a} = ${result}$.
}
\\end{ex}`;
}

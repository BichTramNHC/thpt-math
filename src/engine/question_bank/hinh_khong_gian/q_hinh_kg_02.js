// Câu hỏi hình học không gian - hình chóp
// Type: MCQ | Topic: hinh_khong_gian | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'hinh_khong_gian',
  level: 'thong_hieu',
};

export function generate() {
  // Thể tích hình chóp V = (1/3)*S_đáy*h
  const a = randomInt(2, 6); // cạnh đáy vuông
  const h = randomInt(3, 9); // chiều cao

  const sDay = a * a;
  // V = (1/3) * a^2 * h
  const volNum = sDay * h;
  const volDen = 3;
  const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
  const g = gcd(volNum, volDen);
  const vN = volNum / g;
  const vD = volDen / g;

  const result = vD === 1 ? `${vN}` : `\\dfrac{${vN}}{${vD}}`;
  const w1 = vD === 1 ? `${vN + 6}` : `\\dfrac{${vN + 6}}{${vD}}`;
  const w2 = `${sDay * h}`;
  const w3 = vD === 1 ? `${vN - 4}` : `\\dfrac{${vN - 4}}{${vD}}`;

  return `\\begin{ex}
Hình chóp tứ giác đều có cạnh đáy bằng $${a}$ cm và chiều cao $${h}$ cm. Thể tích của hình chóp là
\\choice
{$${w1}\\text{ cm}^3$}
{$${w2}\\text{ cm}^3$}
{$${w3}\\text{ cm}^3$}
{\\True $${result}\\text{ cm}^3$}
\\loigiai{
Thể tích hình chóp: $V = \\dfrac{1}{3} \\cdot S_{\\text{đáy}} \\cdot h = \\dfrac{1}{3} \\cdot ${a}^2 \\cdot ${h} = ${result}\\text{ cm}^3$.
}
\\end{ex}`;
}

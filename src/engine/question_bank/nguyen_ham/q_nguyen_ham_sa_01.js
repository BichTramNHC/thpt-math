// Câu hỏi trả lời ngắn - tích phân
// Type: SA | Topic: nguyen_ham | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'SA',
  topic: 'nguyen_ham',
  level: 'thong_hieu',
};

export function generate() {
  // ∫₁ᵃ (x + b)dx
  const a = randomInt(2, 5);
  const b = randomInt(1, 4);

  // = [x²/2 + bx]₁ᵃ = (a²/2 + ba) - (1/2 + b) = (a² - 1 + 2b(a-1)) / 2
  const num = a * a - 1 + 2 * b * (a - 1);
  const den = 2;
  const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
  const g = gcd(num, den);
  const rN = num / g;
  const rD = den / g;

  const result = rD === 1 ? `${rN}` : `\\dfrac{${rN}}{${rD}}`;

  return `\\begin{ex}
Tính $\\displaystyle I = \\int_1^{${a}} (x + ${b})\\,dx$.
\\shortans{$${result}$}
\\loigiai{
$I = \\left[\\dfrac{x^2}{2} + ${b}x\\right]_1^{${a}} = \\left(\\dfrac{${a}^2}{2} + ${b} \\cdot ${a}\\right) - \\left(\\dfrac{1}{2} + ${b}\\right) = ${result}$.
}
\\end{ex}`;
}

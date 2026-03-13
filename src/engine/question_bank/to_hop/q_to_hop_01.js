// Câu hỏi tổ hợp - xác suất
// Type: MCQ | Topic: to_hop | Level: nhan_biet

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

function C(n, k) {
  if (k > n) return 0;
  return Math.round(factorial(n) / (factorial(k) * factorial(n - k)));
}

export const metadata = {
  type: 'MCQ',
  topic: 'to_hop',
  level: 'nhan_biet',
};

export function generate() {
  // C(n, k) = ?
  const n = randomInt(5, 8);
  const k = randomInt(2, 3);
  const result = C(n, k);

  return `\\begin{ex}
Tính $C_{${n}}^{${k}}$.
\\choice
{$${result + 5}$}
{$${result - 3}$}
{$${result * 2}$}
{\\True $${result}$}
\\loigiai{
$C_{${n}}^{${k}} = \\dfrac{${n}!}{${k}! \\cdot ${n - k}!} = ${result}$.
}
\\end{ex}`;
}

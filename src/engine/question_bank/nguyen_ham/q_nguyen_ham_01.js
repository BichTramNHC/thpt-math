// Câu hỏi nguyên hàm, tích phân - nguyên hàm cơ bản
// Type: MCQ | Topic: nguyen_ham | Level: nhan_biet

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'nguyen_ham',
  level: 'nhan_biet',
};

export function generate() {
  // Tìm nguyên hàm của f(x) = ax^n
  const a = randomInt(2, 6);
  const n = randomInt(2, 4);
  const nPlus1 = n + 1;

  return `\\begin{ex}
Tìm nguyên hàm của hàm số $f(x) = ${a}x^${n}$.
\\choice
{$${a}x^${nPlus1} + C$}
{$\\dfrac{${a}}{${n}}x^${n - 1} + C$}
{$${nPlus1}x^${n + 2} + C$}
{\\True $\\dfrac{${a}}{${nPlus1}}x^${nPlus1} + C$}
\\loigiai{
$\\displaystyle\\int ${a}x^${n}\\,dx = \\dfrac{${a}}{${nPlus1}}x^${nPlus1} + C$.
}
\\end{ex}`;
}

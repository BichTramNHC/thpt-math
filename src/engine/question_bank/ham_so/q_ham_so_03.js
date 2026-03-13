// Câu hỏi hàm số - tiệm cận của hàm phân thức
// Type: MCQ | Topic: ham_so | Level: nhan_biet

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'ham_so',
  level: 'nhan_biet',
};

export function generate() {
  // y = (ax + b) / (x - c)
  const a = randomInt(1, 4);
  const b = randomInt(-5, 5);
  const c = randomInt(1, 5);

  // TCĐ: x = c, TCN: y = a
  const tcDung = c;

  return `\\begin{ex}
Đường thẳng $x = ${tcDung}$ là tiệm cận đứng của đồ thị hàm số nào dưới đây?
\\choice
{$y = \\dfrac{${a}x + ${b}}{x + ${tcDung}}$}
{$y = \\dfrac{${a}x + ${b}}{x^2 - ${tcDung}}$}
{$y = \\dfrac{${a}x}{x^2 + ${tcDung * tcDung}}$}
{\\True $y = \\dfrac{${a}x + ${b}}{x - ${tcDung}}$}
\\loigiai{
Hàm số $y = \\dfrac{${a}x + ${b}}{x - ${tcDung}}$ có mẫu $x - ${tcDung} = 0 \\Leftrightarrow x = ${tcDung}$ và tử số tại $x = ${tcDung}$ là ${a * tcDung + b} \\neq 0$.\\\\
Vậy $x = ${tcDung}$ là tiệm cận đứng của đồ thị hàm số $y = \\dfrac{${a}x + ${b}}{x - ${tcDung}}$.
}
\\end{ex}`;
}

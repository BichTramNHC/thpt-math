// Câu hỏi số phức
// Type: MCQ | Topic: so_phuc | Level: nhan_biet

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'so_phuc',
  level: 'nhan_biet',
};

export function generate() {
  // z = a + bi, tìm |z|^2 hoặc phần thực/ảo của z^2
  const a = randomInt(1, 5);
  const b = randomInt(1, 5);

  // |z|^2 = a^2 + b^2
  const modSq = a * a + b * b;

  return `\\begin{ex}
Cho số phức $z = ${a} + ${b}i$. Tính $|z|^2$.
\\choice
{$${a + b}$}
{$${a * b}$}
{$${modSq + 1}$}
{\\True $${modSq}$}
\\loigiai{
$|z|^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${modSq}$.
}
\\end{ex}`;
}

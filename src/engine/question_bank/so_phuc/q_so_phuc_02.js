// Câu hỏi số phức - phép tính
// Type: MCQ | Topic: so_phuc | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'so_phuc',
  level: 'thong_hieu',
};

export function generate() {
  // (a + bi)(c + di) = (ac - bd) + (ad + bc)i
  const a = randomInt(1, 4);
  const b = randomInt(1, 4);
  const c = randomInt(1, 4);
  const d = randomInt(1, 4);

  const realPart = a * c - b * d;
  const imagPart = a * d + b * c;

  return `\\begin{ex}
Tính $(${a} + ${b}i)(${c} + ${d}i)$.
\\choice
{$(${a * c}) + ${b * d}i$}
{$${a + c} + ${b + d}i$}
{$(${realPart}) - ${Math.abs(imagPart)}i$}
{\\True $${realPart} ${imagPart >= 0 ? '+' : '-'} ${Math.abs(imagPart)}i$}
\\loigiai{
$(${a} + ${b}i)(${c} + ${d}i) = ${a}\\cdot${c} + ${a}\\cdot${d}i + ${b}i\\cdot${c} + ${b}i\\cdot${d}i$\\\\
$= ${a * c} + ${a * d}i + ${b * c}i + ${b * d}i^2 = ${a * c} - ${b * d} + (${a * d} + ${b * c})i = ${realPart} ${imagPart >= 0 ? '+' : '-'} ${Math.abs(imagPart)}i$.
}
\\end{ex}`;
}

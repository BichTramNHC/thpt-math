// Câu hỏi Đúng/Sai - số phức (TF)
// Type: TF | Topic: so_phuc | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'TF',
  topic: 'so_phuc',
  level: 'thong_hieu',
};

export function generate() {
  const a = randomInt(2, 5);
  const b = randomInt(2, 5);

  // z = a + bi
  // |z|^2 = a^2 + b^2
  // z* (liên hợp) = a - bi
  // z + z* = 2a
  // z * z* = a^2 + b^2
  const modSq = a * a + b * b;
  const mod = Math.sqrt(modSq);
  const modStr = Number.isInteger(mod) ? `${mod}` : `\\sqrt{${modSq}}`;

  return `\\begin{ex}
Cho số phức $z = ${a} + ${b}i$. Xét các mệnh đề sau.
\\choiceTF
{Phần thực của $z$ là $${a}$ và phần ảo là $${b}$.}
{Môđun của $z$ là $|z| = ${modStr}$.}
{Số phức liên hợp của $z$ là $\\bar{z} = ${a} - ${b}i$.}
{$z + \\bar{z} = ${a}$.}
\\loigiai{
\\textbf{a)} Đúng. $\\text{Re}(z) = ${a}$, $\\text{Im}(z) = ${b}$.\\\\
\\textbf{b)} Đúng. $|z| = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${modSq}} = ${modStr}$.\\\\
\\textbf{c)} Đúng. $\\bar{z} = ${a} - ${b}i$.\\\\
\\textbf{d)} Sai. $z + \\bar{z} = (${a} + ${b}i) + (${a} - ${b}i) = ${2 * a} \\neq ${a}$.
}
\\end{ex}`;
}

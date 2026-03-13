// Câu hỏi trả lời ngắn - số phức
// Type: SA | Topic: so_phuc | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'SA',
  topic: 'so_phuc',
  level: 'thong_hieu',
};

export function generate() {
  // Tìm phần thực và phần ảo của z = (a+bi)/(c+di)
  // Sử dụng bài toán đơn giản hơn: z^2 khi z = a+bi
  const a = randomInt(1, 4);
  const b = randomInt(1, 4);

  // z^2 = (a+bi)^2 = a^2 - b^2 + 2abi
  const realPart = a * a - b * b;
  const imagPart = 2 * a * b;

  return `\\begin{ex}
Tính $z^2$ biết $z = ${a} + ${b}i$. Phần thực của $z^2$ là bao nhiêu?
\\shortans{$${realPart}$}
\\loigiai{
$z^2 = (${a} + ${b}i)^2 = ${a}^2 - ${b}^2 + 2 \\cdot ${a} \\cdot ${b} i = ${realPart} + ${imagPart}i$.\\\\
Phần thực của $z^2$ là $${realPart}$.
}
\\end{ex}`;
}

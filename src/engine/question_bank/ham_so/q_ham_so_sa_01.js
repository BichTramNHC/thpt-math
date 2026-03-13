// Câu hỏi trả lời ngắn - tính đạo hàm
// Type: SA | Topic: ham_so | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'SA',
  topic: 'ham_so',
  level: 'thong_hieu',
};

export function generate() {
  // f(x) = ax^3 + bx, tính f'(c)
  const a = randomInt(1, 4);
  const b = randomInt(1, 6);
  const c = randomInt(1, 3);

  // f'(x) = 3ax^2 + b
  // f'(c) = 3ac^2 + b
  const result = 3 * a * c * c + b;

  return `\\begin{ex}
Tính $f'(${c})$ biết $f(x) = ${a}x^3 + ${b}x$.
\\shortans{$${result}$}
\\loigiai{
$f'(x) = ${3 * a}x^2 + ${b}$.\\\\
$f'(${c}) = ${3 * a} \\cdot ${c}^2 + ${b} = ${3 * a * c * c} + ${b} = ${result}$.
}
\\end{ex}`;
}

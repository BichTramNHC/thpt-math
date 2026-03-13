// Câu hỏi hàm số - giá trị lớn nhất, nhỏ nhất trên đoạn
// Type: MCQ | Topic: ham_so | Level: van_dung

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'ham_so',
  level: 'van_dung',
};

export function generate() {
  // y = x^3 - 3x + c trên [-2, 2]
  const c = randomInt(0, 5);

  // y' = 3x^2 - 3 = 3(x-1)(x+1)
  // Điểm tới hạn trong (-2,2): x = ±1
  // y(-2) = -8 + 6 + c = c - 2
  // y(-1) = -1 + 3 + c = c + 2
  // y(1) = 1 - 3 + c = c - 2
  // y(2) = 8 - 6 + c = c + 2
  const yNeg2 = c - 2;
  const yNeg1 = c + 2;
  const y1 = c - 2;
  const y2 = c + 2;

  const maxVal = Math.max(yNeg2, yNeg1, y1, y2); // c + 2
  const minVal = Math.min(yNeg2, yNeg1, y1, y2); // c - 2

  return `\\begin{ex}
Giá trị lớn nhất của hàm số $y = x^3 - 3x + ${c}$ trên đoạn $[-2; 2]$ là
\\choice
{$${minVal}$}
{$${maxVal - 1}$}
{$${maxVal + 1}$}
{\\True $${maxVal}$}
\\loigiai{
Ta có $y' = 3x^2 - 3 = 3(x-1)(x+1)$.\\\\
$y' = 0 \\Leftrightarrow x = \\pm 1 \\in [-2; 2]$.\\\\
Tính các giá trị: $y(-2) = ${yNeg2}$, $y(-1) = ${yNeg1}$, $y(1) = ${y1}$, $y(2) = ${y2}$.\\\\
Vậy $\\max_{[-2;2]} y = ${maxVal}$.
}
\\end{ex}`;
}

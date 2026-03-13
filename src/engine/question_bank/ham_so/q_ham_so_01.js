// Câu hỏi hàm số - tính đơn điệu, cực trị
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
  // y = x^3 - 3ax^2 + b, tìm khoảng đồng biến
  const a = randomInt(1, 4);
  const b = randomInt(-5, 5);

  // y' = 3x^2 - 6ax = 3x(x - 2a)
  // Đồng biến: x < 0 hoặc x > 2a
  const x2 = 2 * a;

  // Tạo 4 đáp án, đáp án đúng là D
  const ans = [
    `$(${-a}; 0)$`,
    `$(0; ${a})$`,
    `$(${a}; +\\infty)$`,
    `$(-\\infty; 0)$ và $(${x2}; +\\infty)$`,
  ];

  return `\\begin{ex}
Hàm số $y = x^3 - ${3 * a}x^2 + ${b}$ đồng biến trên khoảng nào sau đây?
\\choice
{${ans[0]}}
{${ans[1]}}
{${ans[2]}}
{\\True ${ans[3]}}
\\loigiai{
Ta có $y' = 3x^2 - ${6 * a}x = 3x(x - ${x2})$.\\\\
$y' > 0 \\Leftrightarrow x < 0$ hoặc $x > ${x2}$.\\\\
Vậy hàm số đồng biến trên $(-\\infty; 0)$ và $(${x2}; +\\infty)$.
}
\\end{ex}`;
}

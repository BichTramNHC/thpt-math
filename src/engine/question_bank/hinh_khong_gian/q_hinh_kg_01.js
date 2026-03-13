// Câu hỏi hình học không gian - diện tích, thể tích
// Type: MCQ | Topic: hinh_khong_gian | Level: nhan_biet

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'hinh_khong_gian',
  level: 'nhan_biet',
};

export function generate() {
  // Thể tích hình hộp chữ nhật V = abc
  const a = randomInt(2, 6);
  const b = randomInt(2, 6);
  const c = randomInt(2, 6);
  const vol = a * b * c;

  return `\\begin{ex}
Thể tích của hình hộp chữ nhật có ba kích thước $${a}$, $${b}$, $${c}$ (cm) là
\\choice
{$${2 * (a * b + b * c + a * c)}\\text{ cm}^3$}
{$${vol - 10}\\text{ cm}^3$}
{$${vol + 12}\\text{ cm}^3$}
{\\True $${vol}\\text{ cm}^3$}
\\loigiai{
Thể tích hình hộp chữ nhật: $V = ${a} \\times ${b} \\times ${c} = ${vol}\\text{ cm}^3$.
}
\\end{ex}`;
}

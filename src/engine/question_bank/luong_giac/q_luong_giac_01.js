// Câu hỏi lượng giác - giá trị lượng giác cơ bản
// Type: MCQ | Topic: luong_giac | Level: nhan_biet

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'luong_giac',
  level: 'nhan_biet',
};

export function generate() {
  // sin(a)cos(b) ± cos(a)sin(b) = sin(a±b)
  const pairs = [
    { expr: '\\sin 75°', val: '\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}', w1: '\\dfrac{\\sqrt{6}-\\sqrt{2}}{4}', w2: '\\dfrac{\\sqrt{3}+1}{2}', w3: '\\dfrac{\\sqrt{3}-1}{4}' },
    { expr: '\\cos 15°', val: '\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}', w1: '\\dfrac{\\sqrt{2}}{2}', w2: '\\dfrac{\\sqrt{3}}{2}', w3: '\\dfrac{1}{2}' },
    { expr: '\\sin 15°', val: '\\dfrac{\\sqrt{6}-\\sqrt{2}}{4}', w1: '\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}', w2: '\\dfrac{\\sqrt{3}-1}{2}', w3: '\\dfrac{\\sqrt{2}-1}{2}' },
  ];

  const idx = randomInt(0, pairs.length - 1);
  const { expr, val, w1, w2, w3 } = pairs[idx];

  return `\\begin{ex}
Tính giá trị biểu thức $${expr}$.
\\choice
{$${w1}$}
{$${w2}$}
{$${w3}$}
{\\True $${val}$}
\\loigiai{
$${expr} = ${val}$
}
\\end{ex}`;
}

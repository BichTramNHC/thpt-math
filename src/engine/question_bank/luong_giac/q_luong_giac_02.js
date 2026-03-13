// Câu hỏi lượng giác - phương trình lượng giác cơ bản
// Type: MCQ | Topic: luong_giac | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'MCQ',
  topic: 'luong_giac',
  level: 'thong_hieu',
};

export function generate() {
  // sin(x) = a, tìm số nghiệm trong [0, 2pi]
  const variants = [
    {
      eq: '\\sin x = \\dfrac{1}{2}',
      interval: '[0; 2\\pi]',
      correct: '2',
      w1: '1', w2: '3', w3: '0',
      sol: 'Phương trình $\\sin x = \\dfrac{1}{2}$ có hai nghiệm $x = \\dfrac{\\pi}{6}$ và $x = \\dfrac{5\\pi}{6}$ trong $[0; 2\\pi]$.',
    },
    {
      eq: '\\cos x = -1',
      interval: '[0; 2\\pi]',
      correct: '1',
      w1: '0', w2: '2', w3: '3',
      sol: 'Phương trình $\\cos x = -1$ có một nghiệm $x = \\pi$ trong $[0; 2\\pi]$.',
    },
    {
      eq: '\\tan x = 1',
      interval: '\\left(0; \\pi\\right)',
      correct: '1',
      w1: '0', w2: '2', w3: '3',
      sol: 'Phương trình $\\tan x = 1$ có một nghiệm $x = \\dfrac{\\pi}{4}$ trong $\\left(0; \\pi\\right)$.',
    },
  ];

  const idx = randomInt(0, variants.length - 1);
  const v = variants[idx];

  return `\\begin{ex}
Số nghiệm của phương trình $${v.eq}$ trong khoảng $${v.interval}$ là
\\choice
{$${v.w1}$}
{$${v.w2}$}
{$${v.w3}$}
{\\True $${v.correct}$}
\\loigiai{
${v.sol}
}
\\end{ex}`;
}

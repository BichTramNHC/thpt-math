// Câu hỏi trả lời ngắn - lượng giác
// Type: SA | Topic: luong_giac | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'SA',
  topic: 'luong_giac',
  level: 'thong_hieu',
};

export function generate() {
  // sin^2(x) + cos^2(x) = 1
  // Cho sin(x) = a/b, tính cos^2(x)
  const variants = [
    {
      given: '\\sin x = \\dfrac{3}{5}',
      question: '\\cos^2 x',
      answer: '\\dfrac{16}{25}',
      sol: '$\\cos^2 x = 1 - \\sin^2 x = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}$.',
    },
    {
      given: '\\cos x = \\dfrac{4}{5}',
      question: '\\sin^2 x',
      answer: '\\dfrac{9}{25}',
      sol: '$\\sin^2 x = 1 - \\cos^2 x = 1 - \\dfrac{16}{25} = \\dfrac{9}{25}$.',
    },
    {
      given: '\\tan x = 2',
      question: '\\cos^2 x',
      answer: '\\dfrac{1}{5}',
      sol: '$\\cos^2 x = \\dfrac{1}{1 + \\tan^2 x} = \\dfrac{1}{1 + 4} = \\dfrac{1}{5}$.',
    },
  ];

  const idx = randomInt(0, variants.length - 1);
  const v = variants[idx];

  return `\\begin{ex}
Biết $${v.given}$, tính $${v.question}$.
\\shortans{$${v.answer}$}
\\loigiai{
${v.sol}
}
\\end{ex}`;
}

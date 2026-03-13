// Câu hỏi trả lời ngắn - hình không gian
// Type: SA | Topic: hinh_khong_gian | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'SA',
  topic: 'hinh_khong_gian',
  level: 'thong_hieu',
};

export function generate() {
  // Hình trụ bán kính r, chiều cao h
  // V = π*r²*h
  const r = randomInt(1, 4);
  const h = randomInt(2, 6);

  const vCoeff = r * r * h; // V = vCoeff * π

  return `\\begin{ex}
Hình trụ có bán kính đáy $r = ${r}$ cm và chiều cao $h = ${h}$ cm. Tính thể tích hình trụ (biểu diễn qua $\\pi$).
\\shortans{$${vCoeff}\\pi$ cm$^3$}
\\loigiai{
Thể tích hình trụ: $V = \\pi r^2 h = \\pi \\cdot ${r}^2 \\cdot ${h} = ${vCoeff}\\pi$ cm$^3$.
}
\\end{ex}`;
}

// Câu hỏi Đúng/Sai - hình học không gian (TF)
// Type: TF | Topic: hinh_khong_gian | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'TF',
  topic: 'hinh_khong_gian',
  level: 'thong_hieu',
};

export function generate() {
  // Hình cầu bán kính r
  const r = randomInt(2, 6);

  // S_cầu = 4πr^2, V_cầu = (4/3)πr^3
  const s = 4 * r * r;
  const vNum = 4 * r * r * r;

  return `\\begin{ex}
Cho hình cầu có bán kính $R = ${r}$ cm. Xét các mệnh đề sau.
\\choiceTF
{Diện tích mặt cầu là $${s}\\pi$ cm$^2$.}
{Thể tích khối cầu là $\\dfrac{${vNum}}{3}\\pi$ cm$^3$.}
{Nếu bán kính tăng gấp đôi thì thể tích tăng gấp $4$ lần.}
{Diện tích mặt cầu gấp $3R = ${3 * r}$ lần thể tích khối cầu.}
\\loigiai{
\\textbf{a)} Đúng. $S = 4\\pi R^2 = 4\\pi \\cdot ${r}^2 = ${s}\\pi$ cm$^2$.\\\\
\\textbf{b)} Đúng. $V = \\dfrac{4}{3}\\pi R^3 = \\dfrac{4}{3}\\pi \\cdot ${r}^3 = \\dfrac{${vNum}}{3}\\pi$ cm$^3$.\\\\
\\textbf{c)} Sai. Nếu $R' = 2R$ thì $V' = \\dfrac{4}{3}\\pi(2R)^3 = 8V$, thể tích tăng gấp $8$ lần.\\\\
\\textbf{d)} Sai. $\\dfrac{S}{V} = \\dfrac{4\\pi R^2}{\\frac{4}{3}\\pi R^3} = \\dfrac{3}{R} = \\dfrac{3}{${r}}$, không phải $${3 * r}$.
}
\\end{ex}`;
}

// Câu hỏi Đúng/Sai - tích phân (TF)
// Type: TF | Topic: nguyen_ham | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const metadata = {
  type: 'TF',
  topic: 'nguyen_ham',
  level: 'thong_hieu',
};

export function generate() {
  // ∫₀ᵃ x²dx = a³/3
  const a = randomInt(2, 5);
  const volFrac = `\\dfrac{${a ** 3}}{3}`;

  // Diện tích hình phẳng giới hạn bởi y=x², trục Ox, x=0, x=a
  return `\\begin{ex}
Xét các mệnh đề sau về tích phân $\\displaystyle I = \\int_0^{${a}} x^2\\,dx$.
\\choiceTF
{Nguyên hàm của $x^2$ là $\\dfrac{x^3}{3}$.}
{$I = ${volFrac}$.}
{$I$ bằng diện tích hình phẳng giới hạn bởi $y = x^2$, trục $Ox$ và $x = ${a}$.}
{$I = ${a * a * a}$.}
\\loigiai{
$\\displaystyle I = \\int_0^{${a}} x^2\\,dx = \\left[\\dfrac{x^3}{3}\\right]_0^{${a}} = \\dfrac{${a}^3}{3} = ${volFrac}$.\\\\
\\textbf{a)} Đúng. Nguyên hàm của $x^2$ là $\\dfrac{x^3}{3} + C$.\\\\
\\textbf{b)} Đúng. $I = ${volFrac}$.\\\\
\\textbf{c)} Đúng. Vì $x^2 \\geq 0$ trên $[0; ${a}]$, nên $I$ chính là diện tích hình phẳng đó.\\\\
\\textbf{d)} Sai. $I = ${volFrac} \\neq ${a ** 3}$.
}
\\end{ex}`;
}

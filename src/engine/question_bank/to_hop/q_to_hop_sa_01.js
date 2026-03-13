// Câu hỏi trả lời ngắn - tổ hợp
// Type: SA | Topic: to_hop | Level: thong_hieu

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function C(n, k) {
  if (k > n || k < 0) return 0;
  let res = 1;
  for (let i = 0; i < k; i++) {
    res = res * (n - i) / (i + 1);
  }
  return Math.round(res);
}

export const metadata = {
  type: 'SA',
  topic: 'to_hop',
  level: 'thong_hieu',
};

export function generate() {
  // Hệ số của x^k trong khai triển (1+x)^n
  const n = randomInt(5, 8);
  const k = randomInt(2, 4);
  const coeff = C(n, k);

  return `\\begin{ex}
Tìm hệ số của $x^{${k}}$ trong khai triển nhị thức $(1 + x)^{${n}}$.
\\shortans{$${coeff}$}
\\loigiai{
Hệ số của $x^{${k}}$ trong khai triển $(1 + x)^{${n}}$ là $C_{${n}}^{${k}} = ${coeff}$.
}
\\end{ex}`;
}

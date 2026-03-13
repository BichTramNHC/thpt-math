// Câu hỏi xác suất
// Type: MCQ | Topic: to_hop | Level: thong_hieu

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
  type: 'MCQ',
  topic: 'to_hop',
  level: 'thong_hieu',
};

export function generate() {
  // Rút ngẫu nhiên k bi đỏ từ túi chứa r bi đỏ và b bi xanh
  const r = randomInt(3, 5);
  const b = randomInt(3, 5);
  const total = r + b;
  const k = randomInt(2, Math.min(r, 3));

  const favorable = C(r, k);
  const totalWays = C(total, k);

  // Xác suất = C(r,k) / C(total, k)
  const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
  const g = gcd(favorable, totalWays);
  const pNum = favorable / g;
  const pDen = totalWays / g;

  const result = pDen === 1 ? `${pNum}` : `\\dfrac{${pNum}}{${pDen}}`;
  const w1 = pDen === 1 ? `${pNum + 1}` : `\\dfrac{${pNum + 1}}{${pDen}}`;
  const w2 = `\\dfrac{${r}}{${total}}`;
  const w3 = pDen === 1 ? `${pNum - 1}` : `\\dfrac{${pNum}}{${pDen + 1}}`;

  return `\\begin{ex}
Một túi có ${r} bi đỏ và ${b} bi xanh. Rút ngẫu nhiên ${k} bi. Xác suất để ${k} bi đều đỏ là
\\choice
{$${w1}$}
{$${w2}$}
{$${w3}$}
{\\True $${result}$}
\\loigiai{
Số cách rút ${k} bi từ ${total} bi: $C_{${total}}^{${k}} = ${totalWays}$.\\\\
Số cách rút ${k} bi đỏ từ ${r} bi đỏ: $C_{${r}}^{${k}} = ${favorable}$.\\\\
Xác suất: $P = \\dfrac{${favorable}}{${totalWays}} = ${result}$.
}
\\end{ex}`;
}

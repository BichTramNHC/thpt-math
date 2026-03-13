/**
 * Tests cho ExamBuilder – src/engine/core/ExamBuilder.js
 *
 * Chạy bằng: node --test tests/ExamBuilder.test.js
 * (Yêu cầu Node.js >= 18)
 */

'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const { generateExam, createPlaceholder } = require('../src/engine/core/ExamBuilder');
const { examMatrix2025 }                  = require('../src/engine/templates/thpt_2025_template');
const { questionBank }                    = require('../src/engine/question_bank');

// ─── Fixtures ────────────────────────────────────────────────────────────────

/** Ma trận nhỏ để kiểm thử */
const sampleMatrix = [
  { index: 1, part: 'I',   type: 'MCQ', topic: 'ham_so',  level: 1 },
  { index: 2, part: 'III', type: 'SA',  topic: 'mu_logarit', level: 3, levels: [3, 4] },
  { index: 3, part: 'II',  type: 'TF',  topic: 'unknown_topic', level: 2 }, // gây ra placeholder
];

/** Ngân hàng nhỏ để kiểm thử */
const sampleBank = [
  {
    metadata: { type: 'MCQ' },
    topic: 'ham_so',
    level: 1,
    generate: () => '\\begin{ex}MCQ ham_so level 1\\end{ex}',
  },
  {
    metadata: { type: 'SA' },
    topic: 'mu_logarit',
    level: 3,
    generate: () => '\\begin{ex}SA mu_logarit level 3\\end{ex}',
  },
  {
    metadata: { type: 'SA' },
    topic: 'mu_logarit',
    level: 4,
    generate: () => '\\begin{ex}SA mu_logarit level 4\\end{ex}',
  },
];

// ─── Tests: createPlaceholder ─────────────────────────────────────────────────

describe('createPlaceholder', () => {
  it('trả về object có isPlaceholder = true', () => {
    const slot = { index: 1, part: 'I', type: 'MCQ', topic: 'ham_so', level: 1 };
    const ph = createPlaceholder(slot);
    assert.equal(ph.isPlaceholder, true);
  });

  it('generate() chứa tên topic và level', () => {
    const slot = { index: 5, part: 'III', type: 'SA', topic: 'tich_phan', level: 4 };
    const ph = createPlaceholder(slot);
    const latex = ph.generate();
    assert.ok(latex.includes('tich_phan'), 'LaTeX phải chứa tên topic');
    assert.ok(latex.includes('4'), 'LaTeX phải chứa mức độ');
  });

  it('generate() chứa \\begin{ex} và \\end{ex}', () => {
    const slot = { index: 1, part: 'I', type: 'MCQ', topic: 'ham_so', level: 1 };
    const ph = createPlaceholder(slot);
    const latex = ph.generate();
    assert.ok(latex.includes('\\begin{ex}'));
    assert.ok(latex.includes('\\end{ex}'));
  });
});

// ─── Tests: generateExam – kiểm tra đầu vào ──────────────────────────────────

describe('generateExam – kiểm tra đầu vào', () => {
  it('ném TypeError khi matrix không phải mảng', () => {
    assert.throws(() => generateExam(null, []), TypeError);
    assert.throws(() => generateExam('bad', []), TypeError);
  });

  it('ném TypeError khi bank không phải mảng', () => {
    assert.throws(() => generateExam([], null), TypeError);
    assert.throws(() => generateExam([], 'bad'), TypeError);
  });

  it('trả về mảng rỗng khi matrix rỗng', () => {
    const result = generateExam([], []);
    assert.deepEqual(result, []);
  });
});

// ─── Tests: generateExam – kết quả trả về ────────────────────────────────────

describe('generateExam – kết quả trả về', () => {
  it('trả về mảng cùng độ dài với matrix', () => {
    const result = generateExam(sampleMatrix, sampleBank);
    assert.equal(result.length, sampleMatrix.length);
  });

  it('mỗi phần tử có các trường bắt buộc', () => {
    const result = generateExam(sampleMatrix, sampleBank);
    for (const item of result) {
      assert.ok('index' in item,        'thiếu trường index');
      assert.ok('part' in item,         'thiếu trường part');
      assert.ok('type' in item,         'thiếu trường type');
      assert.ok('topic' in item,        'thiếu trường topic');
      assert.ok('level' in item,        'thiếu trường level');
      assert.ok('latex' in item,        'thiếu trường latex');
      assert.ok('isPlaceholder' in item,'thiếu trường isPlaceholder');
    }
  });

  it('câu khớp bank không phải placeholder', () => {
    const result = generateExam(sampleMatrix, sampleBank);
    // index 1: MCQ ham_so level 1 -> khớp bank
    assert.equal(result[0].isPlaceholder, false);
  });

  it('câu không khớp bank là placeholder', () => {
    const result = generateExam(sampleMatrix, sampleBank);
    // index 3: TF unknown_topic level 2 -> không khớp
    assert.equal(result[2].isPlaceholder, true);
  });

  it('latex của câu khớp chứa nội dung từ bank', () => {
    const result = generateExam(sampleMatrix, sampleBank);
    assert.ok(result[0].latex.includes('MCQ ham_so level 1'));
  });

  it('latex của placeholder chứa từ "Đang cập nhật"', () => {
    const result = generateExam(sampleMatrix, sampleBank);
    assert.ok(result[2].latex.includes('Đang cập nhật'));
  });
});

// ─── Tests: generateExam – xử lý levels (mảng mức độ) ───────────────────────

describe('generateExam – xử lý slot.levels (mảng mức độ)', () => {
  it('slot.levels = [3,4] khớp câu level 3 trong bank', () => {
    const matrix = [{ index: 1, part: 'III', type: 'SA', topic: 'mu_logarit', level: 3, levels: [3, 4] }];
    const bank = [
      { metadata: { type: 'SA' }, topic: 'mu_logarit', level: 3, generate: () => 'level3' },
    ];
    const result = generateExam(matrix, bank);
    assert.equal(result[0].isPlaceholder, false);
    assert.equal(result[0].latex, 'level3');
  });

  it('slot.levels = [3,4] khớp câu level 4 trong bank', () => {
    const matrix = [{ index: 1, part: 'III', type: 'SA', topic: 'mu_logarit', level: 3, levels: [3, 4] }];
    const bank = [
      { metadata: { type: 'SA' }, topic: 'mu_logarit', level: 4, generate: () => 'level4' },
    ];
    const result = generateExam(matrix, bank);
    assert.equal(result[0].isPlaceholder, false);
    assert.equal(result[0].latex, 'level4');
  });

  it('slot.levels = [3,4] không khớp câu level 2', () => {
    const matrix = [{ index: 1, part: 'III', type: 'SA', topic: 'mu_logarit', level: 3, levels: [3, 4] }];
    const bank = [
      { metadata: { type: 'SA' }, topic: 'mu_logarit', level: 2, generate: () => 'level2' },
    ];
    const result = generateExam(matrix, bank);
    assert.equal(result[0].isPlaceholder, true);
  });
});

// ─── Tests: generateExam – bốc câu ngẫu nhiên ───────────────────────────────

describe('generateExam – bốc câu ngẫu nhiên', () => {
  it('kết quả nằm trong tập hợp các câu ứng viên', () => {
    const matrix = [{ index: 1, part: 'I', type: 'MCQ', topic: 'ham_so', level: 1 }];
    const possible = new Set(['latex_A', 'latex_B', 'latex_C']);
    const bank = [...possible].map((s) => ({
      metadata: { type: 'MCQ' },
      topic: 'ham_so',
      level: 1,
      generate: () => s,
    }));
    // Thử nhiều lần để kiểm tra ngẫu nhiên luôn nằm trong tập hợp
    for (let i = 0; i < 20; i++) {
      const result = generateExam(matrix, bank);
      assert.ok(possible.has(result[0].latex), `latex "${result[0].latex}" không trong tập hợp`);
    }
  });
});

// ─── Tests: tích hợp với examMatrix2025 và questionBank thực ─────────────────

describe('Tích hợp: examMatrix2025 × questionBank', () => {
  it('examMatrix2025 có đúng 22 phần tử', () => {
    assert.equal(examMatrix2025.length, 22);
  });

  it('generateExam trả về đúng 22 câu', () => {
    const result = generateExam(examMatrix2025, questionBank);
    assert.equal(result.length, 22);
  });

  it('không có câu nào bị lỗi (mọi latex là string)', () => {
    const result = generateExam(examMatrix2025, questionBank);
    for (const item of result) {
      assert.equal(typeof item.latex, 'string', `Câu ${item.index}: latex phải là string`);
      assert.ok(item.latex.length > 0, `Câu ${item.index}: latex không được rỗng`);
    }
  });

  it('index của kết quả khớp với index trong matrix', () => {
    const result = generateExam(examMatrix2025, questionBank);
    result.forEach((item, i) => {
      assert.equal(item.index, examMatrix2025[i].index);
    });
  });

  it('mọi câu MCQ (slot 1-12) thuộc phần I', () => {
    const result = generateExam(examMatrix2025, questionBank);
    const partI = result.slice(0, 12);
    assert.ok(partI.every((q) => q.part === 'I' && q.type === 'MCQ'));
  });

  it('mọi câu TF (slot 13-16) thuộc phần II', () => {
    const result = generateExam(examMatrix2025, questionBank);
    const partII = result.slice(12, 16);
    assert.ok(partII.every((q) => q.part === 'II' && q.type === 'TF'));
  });

  it('mọi câu SA (slot 17-22) thuộc phần III', () => {
    const result = generateExam(examMatrix2025, questionBank);
    const partIII = result.slice(16, 22);
    assert.ok(partIII.every((q) => q.part === 'III' && q.type === 'SA'));
  });
});

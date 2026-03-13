/**
 * Điểm vào chính (Entry Point)
 *
 * Ví dụ sử dụng hệ thống tạo đề thi THPT Toán 2025.
 * Chạy bằng lệnh: node src/index.js
 */

'use strict';

const { examMatrix2025 } = require('./engine/templates/thpt_2025_template');
const { generateExam }   = require('./engine/core/ExamBuilder');
const { questionBank }   = require('./engine/question_bank');

const exam = generateExam(examMatrix2025, questionBank);

console.log(`=== ĐỀ THI TOÁN THPT 2025 (${exam.length} câu) ===\n`);

exam.forEach((item) => {
  const flag = item.isPlaceholder ? ' [PLACEHOLDER]' : '';
  console.log(
    `Câu ${item.index} [Phần ${item.part}][${item.type}][${item.topic}][Mức ${item.level}]${flag}`,
  );
  console.log(item.latex);
  console.log('\n' + '─'.repeat(72) + '\n');
});

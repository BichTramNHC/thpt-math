/**
 * ExamBuilder – Core Engine
 *
 * Hàm generateExam(matrix, bank):
 *   1. Duyệt qua từng slot trong matrix.
 *   2. Lọc bank để tìm các câu khớp với type, topic và level của slot.
 *   3. Fallback: nếu không tìm được câu nào, trả về câu Placeholder thay vì crash.
 *   4. Nếu tìm được nhiều câu, bốc ngẫu nhiên một câu bằng Math.random().
 *   5. Gọi generate() của câu được chọn để lấy mã LaTeX.
 *   6. Trả về mảng 22 object để UI render.
 */

'use strict';

/**
 * Tạo câu hỏi placeholder khi không tìm thấy câu phù hợp trong ngân hàng.
 * @param {object} slot – Slot trong ma trận đề thi.
 * @returns {object} Câu hỏi placeholder.
 */
function createPlaceholder(slot) {
  return {
    metadata: { type: slot.type },
    topic: slot.topic,
    level: slot.level,
    isPlaceholder: true,
    generate() {
      return (
        `\\begin{ex}%[Placeholder – ${slot.type} – ${slot.topic} – Mức ${slot.level}]\n` +
        `Đang cập nhật câu hỏi cho chuyên đề ${slot.topic} - mức độ ${slot.level}\n` +
        `\\end{ex}`
      );
    },
  };
}

/**
 * Sinh đề thi từ ma trận và ngân hàng câu hỏi.
 *
 * @param {Array<object>} matrix – Mảng 22 slot định nghĩa cấu trúc đề thi.
 * @param {Array<object>} bank   – Ngân hàng câu hỏi. Mỗi câu cần có:
 *   - metadata.type {string}  – Loại câu: 'MCQ' | 'TF' | 'SA'
 *   - topic         {string}  – Chuyên đề
 *   - level         {number}  – Mức độ (1–4)
 *   - generate()    {Function}– Trả về mã LaTeX của câu hỏi
 * @returns {Array<object>} Mảng 22 object, mỗi phần tử chứa:
 *   - index   – Số thứ tự câu trong đề (1–22)
 *   - part    – Phần thi ('I' | 'II' | 'III')
 *   - type    – Loại câu hỏi
 *   - topic   – Chuyên đề
 *   - level   – Mức độ nhận thức
 *   - latex   – Mã LaTeX đã sinh ra
 *   - isPlaceholder – true nếu đây là câu thay thế tạm thời
 */
function generateExam(matrix, bank) {
  if (!Array.isArray(matrix)) {
    throw new TypeError('matrix phải là một mảng (Array).');
  }
  if (!Array.isArray(bank)) {
    throw new TypeError('bank phải là một mảng (Array).');
  }

  return matrix.map((slot) => {
    // Danh sách mức độ chấp nhận: dùng slot.levels nếu có, ngược lại dùng [slot.level]
    const acceptedLevels = Array.isArray(slot.levels) ? slot.levels : [slot.level];

    // Lọc các câu trong bank khớp đồng thời type, topic và level
    const candidates = bank.filter(
      (q) =>
        q.metadata &&
        q.metadata.type === slot.type &&
        q.topic === slot.topic &&
        acceptedLevels.includes(q.level),
    );

    // Chọn câu hỏi: ngẫu nhiên nếu có nhiều ứng viên, placeholder nếu không có
    const question =
      candidates.length > 0
        ? candidates[Math.floor(Math.random() * candidates.length)]
        : createPlaceholder(slot);

    return {
      index: slot.index,
      part: slot.part,
      type: slot.type,
      topic: slot.topic,
      level: slot.level,
      latex: question.generate(),
      isPlaceholder: question.isPlaceholder === true,
    };
  });
}

module.exports = { generateExam, createPlaceholder };

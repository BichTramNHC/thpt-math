// ExamBuilder.js
// Quét ma trận, lọc ngân hàng câu hỏi theo metadata, random chọn câu và gọi generate()

/**
 * Chọn ngẫu nhiên một phần tử từ mảng.
 * @param {Array} arr
 * @returns {*}
 */
function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Lọc các module câu hỏi trong bankIndex khớp với slot của ma trận.
 * @param {{ type: string, topic: string, level: string }} slot
 * @param {Array} bankIndex - Mảng các module { metadata, generate }
 * @returns {Array} Danh sách module khớp
 */
function filterModules(slot, bankIndex) {
  return bankIndex.filter((mod) => {
    const m = mod.metadata;
    return (
      m.type === slot.type &&
      m.topic === slot.topic &&
      m.level === slot.level
    );
  });
}

/**
 * Sinh đề thi từ ma trận và ngân hàng câu hỏi.
 * @param {Array} matrix - Mảng 22 slot { type, topic, level }
 * @param {Array} bankIndex - Ngân hàng câu hỏi
 * @returns {Array} Mảng 22 object { slot, latex }
 */
export function generateExam(matrix, bankIndex) {
  return matrix.map((slot, index) => {
    const candidates = filterModules(slot, bankIndex);

    if (candidates.length === 0) {
      console.warn(
        `[ExamBuilder] Không tìm thấy câu hỏi cho slot ${index + 1}:`,
        slot
      );
      return {
        slot,
        latex: `% [THIẾU CÂU HỎI: type=${slot.type}, topic=${slot.topic}, level=${slot.level}]`,
      };
    }

    const chosen = randomChoice(candidates);
    const latex = chosen.generate();

    return { slot, latex };
  });
}

/**
 * Ma trận đề thi THPT 2025
 * Cấu trúc: 22 câu theo phân bổ 12-4-6
 *   - Phần I  : 12 câu Trắc nghiệm nhiều lựa chọn (MCQ), index 1-12
 *   - Phần II :  4 câu Đúng/Sai (TF),                 index 13-16
 *   - Phần III:  6 câu Trả lời ngắn (SA),              index 17-22
 *
 * Mỗi slot gồm:
 *   index  – vị trí câu trong đề (1–22)
 *   part   – phần thi ('I' | 'II' | 'III')
 *   type   – loại câu hỏi: 'MCQ' | 'TF' | 'SA'
 *   topic  – chuyên đề (khớp với tag trong question_bank)
 *   level  – mức độ nhận thức mặc định (1–4)
 *   levels – (tuỳ chọn) danh sách mức độ chấp nhận khi bốc câu
 */

const examMatrix2025 = [
  // ─────────────────────────────────────────────────────────────────────────
  // PHẦN I – Trắc nghiệm nhiều lựa chọn (MCQ) – 12 câu
  // ─────────────────────────────────────────────────────────────────────────

  // Hàm số – 3 câu (level 1, 1, 2)
  { index: 1,  part: 'I',   type: 'MCQ', topic: 'ham_so',            level: 1 },
  { index: 2,  part: 'I',   type: 'MCQ', topic: 'ham_so',            level: 1 },
  { index: 3,  part: 'I',   type: 'MCQ', topic: 'ham_so',            level: 2 },

  // Mũ – Logarit – 3 câu (level 1, 1, 2)
  { index: 4,  part: 'I',   type: 'MCQ', topic: 'mu_logarit',        level: 1 },
  { index: 5,  part: 'I',   type: 'MCQ', topic: 'mu_logarit',        level: 1 },
  { index: 6,  part: 'I',   type: 'MCQ', topic: 'mu_logarit',        level: 2 },

  // Tích phân – 2 câu (level 1, 2)
  { index: 7,  part: 'I',   type: 'MCQ', topic: 'tich_phan',         level: 1 },
  { index: 8,  part: 'I',   type: 'MCQ', topic: 'tich_phan',         level: 2 },

  // Hình học trong không gian Oxyz – 2 câu (level 1, 2)
  { index: 9,  part: 'I',   type: 'MCQ', topic: 'hinh_oxyz',         level: 1 },
  { index: 10, part: 'I',   type: 'MCQ', topic: 'hinh_oxyz',         level: 2 },

  // Xác suất – Thống kê – 2 câu (level 1, 2)
  { index: 11, part: 'I',   type: 'MCQ', topic: 'xac_suat_thong_ke', level: 1 },
  { index: 12, part: 'I',   type: 'MCQ', topic: 'xac_suat_thong_ke', level: 2 },

  // ─────────────────────────────────────────────────────────────────────────
  // PHẦN II – Đúng/Sai (TF) – 4 câu
  // ─────────────────────────────────────────────────────────────────────────
  { index: 13, part: 'II',  type: 'TF',  topic: 'ham_so',            level: 3 },
  { index: 14, part: 'II',  type: 'TF',  topic: 'hinh_khong_gian',   level: 3 },
  { index: 15, part: 'II',  type: 'TF',  topic: 'tich_phan',         level: 3 },
  { index: 16, part: 'II',  type: 'TF',  topic: 'hinh_oxyz',         level: 3 },

  // ─────────────────────────────────────────────────────────────────────────
  // PHẦN III – Trả lời ngắn (SA) – 6 câu
  // ─────────────────────────────────────────────────────────────────────────
  { index: 17, part: 'III', type: 'SA',  topic: 'ung_dung_dao_ham',  level: 3 },
  // Slot 18 chấp nhận cả level 3 lẫn level 4
  { index: 18, part: 'III', type: 'SA',  topic: 'mu_logarit',        level: 3, levels: [3, 4] },
  { index: 19, part: 'III', type: 'SA',  topic: 'tich_phan',         level: 4 },
  { index: 20, part: 'III', type: 'SA',  topic: 'hinh_oxyz',         level: 4 },
  { index: 21, part: 'III', type: 'SA',  topic: 'xac_suat',          level: 3 },
  { index: 22, part: 'III', type: 'SA',  topic: 'bai_toan_thuc_te',  level: 3 },
];

module.exports = { examMatrix2025 };

/**
 * Ngân hàng câu hỏi – Tổng hợp tất cả chuyên đề
 *
 * Export mảng `questionBank` chứa toàn bộ câu hỏi từ tất cả chuyên đề.
 * Mỗi câu hỏi tuân theo cấu trúc:
 *   {
 *     metadata: { type: 'MCQ' | 'TF' | 'SA' },
 *     topic:    string,   // tag chuyên đề
 *     level:    number,   // 1–4
 *     generate: Function  // trả về mã LaTeX
 *   }
 */

'use strict';

const hamSoQuestions         = require('./ham_so');
const muLogaritQuestions      = require('./mu_logarit');
const tichPhanQuestions       = require('./tich_phan');
const hinhOxyzQuestions       = require('./hinh_oxyz');
const xacSuatThongKeQuestions = require('./xac_suat_thong_ke');
const hinhKhongGianQuestions  = require('./hinh_khong_gian');
const ungDungDaoHamQuestions  = require('./ung_dung_dao_ham');
const xacSuatQuestions        = require('./xac_suat');
const baiToanThucTeQuestions  = require('./bai_toan_thuc_te');

const questionBank = [
  ...hamSoQuestions,
  ...muLogaritQuestions,
  ...tichPhanQuestions,
  ...hinhOxyzQuestions,
  ...xacSuatThongKeQuestions,
  ...hinhKhongGianQuestions,
  ...ungDungDaoHamQuestions,
  ...xacSuatQuestions,
  ...baiToanThucTeQuestions,
];

module.exports = { questionBank };

// Ma trận đề thi THPT 2025 - cấu trúc 12-4-6
// 12 câu MCQ (Phần I), 4 câu TF (Phần II), 6 câu SA (Phần III)

const thpt2025Matrix = [
  // ---- PHẦN I: 12 câu MCQ ----
  { type: 'MCQ', topic: 'ham_so',           level: 'nhan_biet'  }, // Câu 1
  { type: 'MCQ', topic: 'ham_so',           level: 'nhan_biet'  }, // Câu 2
  { type: 'MCQ', topic: 'ham_so',           level: 'thong_hieu' }, // Câu 3
  { type: 'MCQ', topic: 'ham_so',           level: 'thong_hieu' }, // Câu 4
  { type: 'MCQ', topic: 'luong_giac',       level: 'nhan_biet'  }, // Câu 5
  { type: 'MCQ', topic: 'luong_giac',       level: 'thong_hieu' }, // Câu 6
  { type: 'MCQ', topic: 'nguyen_ham',       level: 'nhan_biet'  }, // Câu 7
  { type: 'MCQ', topic: 'nguyen_ham',       level: 'thong_hieu' }, // Câu 8
  { type: 'MCQ', topic: 'to_hop',           level: 'nhan_biet'  }, // Câu 9
  { type: 'MCQ', topic: 'to_hop',           level: 'thong_hieu' }, // Câu 10
  { type: 'MCQ', topic: 'hinh_khong_gian',  level: 'nhan_biet'  }, // Câu 11
  { type: 'MCQ', topic: 'ham_so',           level: 'van_dung'   }, // Câu 12

  // ---- PHẦN II: 4 câu TF ----
  { type: 'TF',  topic: 'ham_so',           level: 'thong_hieu' }, // Câu 1
  { type: 'TF',  topic: 'nguyen_ham',       level: 'thong_hieu' }, // Câu 2
  { type: 'TF',  topic: 'so_phuc',          level: 'thong_hieu' }, // Câu 3
  { type: 'TF',  topic: 'hinh_khong_gian',  level: 'thong_hieu' }, // Câu 4

  // ---- PHẦN III: 6 câu SA ----
  { type: 'SA',  topic: 'ham_so',           level: 'thong_hieu' }, // Câu 1
  { type: 'SA',  topic: 'nguyen_ham',       level: 'thong_hieu' }, // Câu 2
  { type: 'SA',  topic: 'to_hop',           level: 'thong_hieu' }, // Câu 3
  { type: 'SA',  topic: 'hinh_khong_gian',  level: 'thong_hieu' }, // Câu 4
  { type: 'SA',  topic: 'so_phuc',          level: 'thong_hieu' }, // Câu 5
  { type: 'SA',  topic: 'luong_giac',       level: 'thong_hieu' }, // Câu 6
];

export default thpt2025Matrix;

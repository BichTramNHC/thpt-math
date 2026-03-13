// Bank index: tập hợp tất cả các module câu hỏi
// Mỗi entry gồm: { metadata, generate }

import * as qHamSo01 from './ham_so/q_ham_so_01.js';
import * as qHamSo02 from './ham_so/q_ham_so_02.js';
import * as qHamSo03 from './ham_so/q_ham_so_03.js';
import * as qHamSo04 from './ham_so/q_ham_so_04.js';
import * as qHamSoTf01 from './ham_so/q_ham_so_tf_01.js';
import * as qHamSoSa01 from './ham_so/q_ham_so_sa_01.js';

import * as qLuongGiac01 from './luong_giac/q_luong_giac_01.js';
import * as qLuongGiac02 from './luong_giac/q_luong_giac_02.js';
import * as qLuongGiacSa01 from './luong_giac/q_luong_giac_sa_01.js';

import * as qNguyenHam01 from './nguyen_ham/q_nguyen_ham_01.js';
import * as qNguyenHam02 from './nguyen_ham/q_nguyen_ham_02.js';
import * as qNguyenHamTf01 from './nguyen_ham/q_nguyen_ham_tf_01.js';
import * as qNguyenHamSa01 from './nguyen_ham/q_nguyen_ham_sa_01.js';

import * as qToHop01 from './to_hop/q_to_hop_01.js';
import * as qToHop02 from './to_hop/q_to_hop_02.js';
import * as qToHopSa01 from './to_hop/q_to_hop_sa_01.js';

import * as qSoPhuc01 from './so_phuc/q_so_phuc_01.js';
import * as qSoPhuc02 from './so_phuc/q_so_phuc_02.js';
import * as qSoPhucTf01 from './so_phuc/q_so_phuc_tf_01.js';
import * as qSoPhucSa01 from './so_phuc/q_so_phuc_sa_01.js';

import * as qHinhKg01 from './hinh_khong_gian/q_hinh_kg_01.js';
import * as qHinhKg02 from './hinh_khong_gian/q_hinh_kg_02.js';
import * as qHinhKgTf01 from './hinh_khong_gian/q_hinh_kg_tf_01.js';
import * as qHinhKgSa01 from './hinh_khong_gian/q_hinh_kg_sa_01.js';

const bankIndex = [
  qHamSo01,
  qHamSo02,
  qHamSo03,
  qHamSo04,
  qHamSoTf01,
  qHamSoSa01,
  qLuongGiac01,
  qLuongGiac02,
  qLuongGiacSa01,
  qNguyenHam01,
  qNguyenHam02,
  qNguyenHamTf01,
  qNguyenHamSa01,
  qToHop01,
  qToHop02,
  qToHopSa01,
  qSoPhuc01,
  qSoPhuc02,
  qSoPhucTf01,
  qSoPhucSa01,
  qHinhKg01,
  qHinhKg02,
  qHinhKgTf01,
  qHinhKgSa01,
];

export default bankIndex;

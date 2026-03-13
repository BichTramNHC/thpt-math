# Hệ thống sinh đề thi Toán THPT 2025

Web app React + Vite giúp giáo viên **tự động sinh đề thi Toán THPT** theo cấu trúc ma trận 12-4-6 năm 2025, sau đó xuất mã LaTeX đầy đủ để biên soạn đề thi.

## 🚀 Cách dùng

1. Cài đặt dependencies:
   ```bash
   npm install
   ```

2. Khởi động ứng dụng:
   ```bash
   npm run dev
   ```

3. Mở trình duyệt tại `http://localhost:5173`

4. Nhấn **🎲 Sinh đề ngẫu nhiên** để tạo đề thi mới gồm 22 câu.

5. Nhấn **📋 Copy Mã LaTeX Đề Thi** để copy toàn bộ mã LaTeX về dùng trong Overleaf hoặc TeXstudio.

## 📐 Cấu trúc đề thi

| Phần | Loại câu | Số câu | Chủ đề |
|------|----------|--------|--------|
| Phần I | MCQ (Trắc nghiệm) | 12 | Hàm số, Lượng giác, Nguyên hàm, Tổ hợp, Hình không gian |
| Phần II | TF (Đúng/Sai) | 4 | Hàm số, Nguyên hàm, Số phức, Hình không gian |
| Phần III | SA (Trả lời ngắn) | 6 | Hàm số, Nguyên hàm, Tổ hợp, Hình không gian, Số phức, Lượng giác |

## 🏗️ Build sản phẩm

```bash
npm run build
npm run preview
```

## 📁 Cấu trúc thư mục

```
src/
├── engine/
│   ├── core/
│   │   ├── ExamBuilder.js       # Sinh đề từ ma trận + ngân hàng
│   │   └── LatexExporter.js     # Xuất LaTeX hoàn chỉnh
│   ├── templates/
│   │   └── thpt_2025_template.js  # Ma trận đề thi
│   └── question_bank/           # Ngân hàng câu hỏi (24 module)
│       ├── ham_so/
│       ├── luong_giac/
│       ├── nguyen_ham/
│       ├── to_hop/
│       ├── so_phuc/
│       └── hinh_khong_gian/
├── hooks/
│   └── useExamGenerator.js      # React hook quản lý vòng đời sinh đề
└── pages/
    └── QuickExamPage.jsx        # Giao diện chính
```

## ⚙️ Tech stack

- [React 19](https://react.dev/) + [Vite 6](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)

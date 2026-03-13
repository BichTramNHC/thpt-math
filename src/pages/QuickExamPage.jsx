// QuickExamPage.jsx
// Giao diện sinh đề thi THPT Toán 2025 - Matrix 12-4-6

import { useExamGenerator } from '../hooks/useExamGenerator.js';

const PART1_END = 12;
const PART2_END = 16;
const PART3_END = 22;

const PART_LABELS = {
  MCQ: { label: 'Trắc nghiệm', color: 'bg-blue-100 text-blue-800' },
  TF: { label: 'Đúng/Sai', color: 'bg-purple-100 text-purple-800' },
  SA: { label: 'Trả lời ngắn', color: 'bg-green-100 text-green-800' },
};

const LEVEL_LABELS = {
  nhan_biet: 'Nhận biết',
  thong_hieu: 'Thông hiểu',
  van_dung: 'Vận dụng',
  van_dung_cao: 'Vận dụng cao',
};

const TOPIC_LABELS = {
  ham_so: 'Hàm số',
  luong_giac: 'Lượng giác',
  nguyen_ham: 'Nguyên hàm & Tích phân',
  to_hop: 'Tổ hợp & Xác suất',
  so_phuc: 'Số phức',
  hinh_khong_gian: 'Hình học không gian',
};

function QuestionCard({ index, item, partLabel }) {
  const typeInfo = PART_LABELS[item.slot.type] || { label: item.slot.type, color: 'bg-gray-100 text-gray-800' };
  const lineCount = item.latex.split('\n').length;

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-gray-700 text-sm">
            {partLabel} - Câu {index + 1}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeInfo.color}`}>
            {typeInfo.label}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 font-medium">
            {TOPIC_LABELS[item.slot.topic] || item.slot.topic}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
            {LEVEL_LABELS[item.slot.level] || item.slot.level}
          </span>
        </div>
        <span className="text-xs text-gray-400 whitespace-nowrap">{lineCount} dòng</span>
      </div>
      <pre className="text-xs font-mono text-gray-600 bg-gray-50 rounded p-2 overflow-x-auto max-h-40 whitespace-pre-wrap break-words">
        {item.latex}
      </pre>
    </div>
  );
}

function ExamSection({ title, items, startIndex, color }) {
  return (
    <div className={`rounded-xl border-2 ${color} p-4`}>
      <h2 className="font-bold text-base text-gray-800 mb-3">{title}</h2>
      <div className="space-y-3">
        {items.map((item, i) => (
          <QuestionCard
            key={startIndex + i}
            index={i}
            item={item}
            partLabel={title.split('.')[0]}
          />
        ))}
      </div>
    </div>
  );
}

export default function QuickExamPage() {
  const { examData, latexOutput, generateNewExam, copyToClipboard, copied, copyError } =
    useExamGenerator();

  const part1 = examData ? examData.slice(0, PART1_END) : [];
  const part2 = examData ? examData.slice(PART1_END, PART2_END) : [];
  const part3 = examData ? examData.slice(PART2_END, PART3_END) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-blue-800">🎓 Hệ thống sinh đề thi Toán THPT 2025</h1>
            <p className="text-xs text-gray-500">Cấu trúc: 12 MCQ · 4 Đúng/Sai · 6 Trả lời ngắn</p>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            <button
              onClick={generateNewExam}
              className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-lg shadow transition-colors text-sm"
            >
              🎲 Sinh đề ngẫu nhiên
            </button>
            <button
              onClick={copyToClipboard}
              disabled={!examData}
              className={`flex items-center gap-2 px-5 py-2 font-semibold rounded-lg shadow transition-colors text-sm
                ${examData
                  ? copyError
                    ? 'bg-red-600 text-white'
                    : copied
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-700 hover:bg-gray-800 active:bg-gray-900 text-white'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
            >
              {copyError ? '❌ Copy thất bại!' : copied ? '✅ Đã copy!' : '📋 Copy Mã LaTeX Đề Thi'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {!examData ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="text-7xl mb-6">📝</div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">Chưa có đề thi nào</h2>
            <p className="text-gray-500 mb-6 max-w-md">
              Nhấn nút <strong>Sinh đề ngẫu nhiên</strong> để hệ thống tự động tạo đề thi
              gồm 22 câu theo cấu trúc 12-4-6, sau đó copy mã LaTeX về để biên soạn.
            </p>
            <button
              onClick={generateNewExam}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-colors text-lg"
            >
              🎲 Sinh đề ngẫu nhiên
            </button>
          </div>
        ) : (
          <>
            {/* Stats bar */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-blue-600 text-white rounded-xl p-3 text-center shadow">
                <div className="text-2xl font-bold">12</div>
                <div className="text-xs opacity-90">MCQ - Trắc nghiệm</div>
              </div>
              <div className="bg-purple-600 text-white rounded-xl p-3 text-center shadow">
                <div className="text-2xl font-bold">4</div>
                <div className="text-xs opacity-90">TF - Đúng/Sai</div>
              </div>
              <div className="bg-green-600 text-white rounded-xl p-3 text-center shadow">
                <div className="text-2xl font-bold">6</div>
                <div className="text-xs opacity-90">SA - Trả lời ngắn</div>
              </div>
            </div>

            {/* Exam Sections */}
            <div className="space-y-6">
              <ExamSection
                title="PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (12 câu)"
                items={part1}
                startIndex={0}
                color="border-blue-300"
              />
              <ExamSection
                title="PHẦN II. Câu trắc nghiệm đúng sai (4 câu)"
                items={part2}
                startIndex={12}
                color="border-purple-300"
              />
              <ExamSection
                title="PHẦN III. Câu hỏi trả lời ngắn (6 câu)"
                items={part3}
                startIndex={16}
                color="border-green-300"
              />
            </div>

            {/* LaTeX Preview */}
            <div className="mt-8 bg-white border border-gray-200 rounded-xl shadow-sm">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                <h3 className="font-bold text-gray-800">📄 Mã LaTeX Hoàn Chỉnh</h3>
                <button
                  onClick={copyToClipboard}
                  className={`text-sm px-4 py-1.5 rounded-lg font-medium transition-colors
                    ${copyError
                      ? 'bg-red-100 text-red-700'
                      : copied
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                >
                  {copyError ? '❌ Copy thất bại!' : copied ? '✅ Đã copy!' : '📋 Copy'}
                </button>
              </div>
              <pre className="text-xs font-mono text-gray-700 p-4 overflow-auto max-h-96 bg-gray-50 rounded-b-xl whitespace-pre-wrap break-words">
                {latexOutput}
              </pre>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

// LatexExporter.js
// Ghép 22 câu hỏi vào Master LaTeX Template chuẩn cho kỳ thi THPT 2025

/**
 * Xuất toàn bộ đề thi thành chuỗi LaTeX hoàn chỉnh.
 * @param {Array} examData - Mảng 22 object { slot, latex }
 * @returns {string} Chuỗi LaTeX hoàn chỉnh
 */
export function exportToLatex(examData) {
  // Phần I: Câu 0-11 (12 MCQ)
  const part1 = examData
    .slice(0, 12)
    .map((q) => q.latex)
    .join('\n\n');

  // Phần II: Câu 12-15 (4 TF)
  const part2 = examData
    .slice(12, 16)
    .map((q) => q.latex)
    .join('\n\n');

  // Phần III: Câu 16-21 (6 SA)
  const part3 = examData
    .slice(16, 22)
    .map((q) => q.latex)
    .join('\n\n');

  return `\\documentclass[12pt,a4paper]{article}
\\usepackage{amsmath,amssymb,makecell,fancyhdr,enumerate,arcs,physics,tasks,mathrsfs,graphics}
\\usepackage{tikz,tikz-3dplot,tkz-euclide,tkz-tab,tabvar,pgfplots,esvect}
\\usepackage[top=1.5cm, bottom=1.5cm, left=2cm, right=1.5cm]{geometry}
\\usepackage[hidelinks,unicode]{hyperref}
\\usepackage[utf8]{vietnam}
\\usepackage[dethi]{ex_test}
\\usetikzlibrary{shapes.geometric,shadings,calc,snakes,patterns,arrows,intersections,angles,backgrounds,quotes}
\\usepgfplotslibrary{fillbetween}
\\pgfplotsset{compat=newest}
\\tikzset{point style/.append style={color=white}}
\\newcommand{\\hoac}[1]{\\left[\\begin{aligned}#1\\end{aligned}\\right.}
\\newcommand{\\heva}[1]{\\left\\{\\begin{aligned}#1\\end{aligned}\\right.}
\\newcommand{\\hetde}{\\centerline{\\rule[0.5ex]{2cm}{1pt} HẾT \\rule[0.5ex]{2cm}{1pt}}}
\\newcommand{\\tentruong}{THPT Nguyễn Hữu Cảnh}
\\newcommand{\\tengv}{GV Nguyễn Văn Sang }
\\newcommand{\\tenkythi}{Phát Triển Đề Minh Hoạ Toán 2025}
\\newcommand{\\tenmonthi}{Toán - Khối 12}
\\newcommand{\\thoigian}{90}
\\newcommand{\\tieude}[3]{
\\noindent
\\begin{minipage}[b]{7cm}
    \\centerline{\\textbf{\\fontsize{13}{0}\\selectfont \\tentruong}}
    \\centerline{\\textbf{\\fontsize{13}{0}\\selectfont \\tengv}}
    \\centerline{(\\textit{Đề thi có #1\\ trang})}
\\end{minipage}\\hspace{1.5cm}
\\begin{minipage}[b]{9cm}
    \\centerline{\\textbf{\\fontsize{13}{0}\\selectfont \\tenkythi}}
    \\centerline{\\textbf{\\fontsize{13}{0}\\selectfont \\tenmonthi}}
    \\centerline{\\textit{\\fontsize{12}{0}\\selectfont Thời gian làm bài \\thoigian \\ phút }}
\\end{minipage}
\\begin{minipage}[b]{13cm}
    \\vspace*{.75cm}
    \\textbf{Họ và tên thí sinh: }{\\tiny\\dotfill}\\\\
    \\textbf{Số Báo Danh: }{\\tiny\\dotfill}
\\end{minipage}
\\begin{minipage}[b]{8cm}
    \\hspace*{1cm}\\fbox{\\bf Mã đề thi #3}
\\end{minipage}
}
\\newcommand{\\chantrang}[2]{\\rfoot{Trang \\thepage/#1 $-$ Mã đề #2}}
\\pagestyle{fancy}
\\fancyhf{}
\\renewcommand{\\headrulewidth}{0pt}
\\def\\colorEX{}
\\renewtheorem{ex}{\\color{blue!80!black}\\textbf{Câu}}
\\newcommand{\\made}{949}

\\begin{document}   
\\tieude{\\pageref{\\made}}{0}{\\made}
\\chantrang{\\pageref{\\made}}{\\made}

\\subsection*{PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 12.}
\\setcounter{ex}{0}
\\Opensolutionfile{ans}[ans/ans-phanI]
${part1}
\\Closesolutionfile{ans}

\\subsection*{PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 4.}
\\setcounter{ex}{0}
\\Opensolutionfile{ans}[ans/ans-phanII]
${part2}
\\Closesolutionfile{ans}

\\subsection*{PHẦN III. Câu hỏi trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.}
\\setcounter{ex}{0}
\\Opensolutionfile{ans}[ans/ans-phanIII]
${part3}
\\Closesolutionfile{ans}

\\hetde\\label{\\made}
\\newpage
\\begin{center}
\\textbf{\\large BẢNG ĐÁP ÁN}
\\end{center}
\\noindent\\textbf{A. ĐÁP ÁN PHẦN I}
\\inputansbox{10}{ans/ans-phanI}
\\noindent\\textbf{B. ĐÁP ÁN PHẦN II}
\\inputansbox[2]{2}{ans/ans-phanII}
\\noindent\\textbf{C. ĐÁP ÁN PHẦN III}
\\inputansbox[3]{6}{ans/ans-phanIII}
\\end{document}`;
}

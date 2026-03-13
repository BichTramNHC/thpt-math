// useExamGenerator.js
// Hook để sinh đề thi và xuất LaTeX

import { useState, useCallback } from 'react';
import { generateExam } from '../engine/core/ExamBuilder.js';
import { exportToLatex } from '../engine/core/LatexExporter.js';
import bankIndex from '../engine/question_bank/index.js';
import thpt2025Matrix from '../engine/templates/thpt_2025_template.js';

/**
 * Hook quản lý vòng đời sinh đề:
 * - examData: mảng 22 câu hỏi hiện tại
 * - latexOutput: chuỗi LaTeX hoàn chỉnh
 * - generateNewExam(): sinh đề mới
 * - copyToClipboard(): copy LaTeX vào clipboard
 * - copied: trạng thái đã copy
 */
export function useExamGenerator() {
  const [examData, setExamData] = useState(null);
  const [latexOutput, setLatexOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const [copyError, setCopyError] = useState(false);

  const generateNewExam = useCallback(() => {
    const data = generateExam(thpt2025Matrix, bankIndex);
    setExamData(data);
    setLatexOutput(exportToLatex(data));
    setCopied(false);
  }, []);

  const copyToClipboard = useCallback(async () => {
    if (!latexOutput) return;
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(latexOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for environments that don't support the Clipboard API
      try {
        const el = document.createElement('textarea');
        el.value = latexOutput;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        // eslint-disable-next-line no-unused-vars
        const ok = document.execCommand('copy');
        document.body.removeChild(el);
        if (ok) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } else {
          setCopyError(true);
          setTimeout(() => setCopyError(false), 3000);
        }
      } catch {
        setCopyError(true);
        setTimeout(() => setCopyError(false), 3000);
      }
    }
  }, [latexOutput]);

  return { examData, latexOutput, generateNewExam, copyToClipboard, copied, copyError };
}

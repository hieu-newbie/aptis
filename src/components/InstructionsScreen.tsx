import React from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Clock, Play, ShieldAlert } from 'lucide-react';
import { ExamMode } from '../types/aptis';
import { formatTimeMMSS } from '../utils/scoring';

interface InstructionsScreenProps {
  testCode: string;
  sectionTitle: string;
  mode: ExamMode;
  timeLimitSeconds: number | null;
  totalQuestions: number;
  instructions: string[];
  onBack: () => void;
  onStart: () => void;
}

export const InstructionsScreen: React.FC<InstructionsScreenProps> = ({
  testCode,
  sectionTitle,
  mode,
  timeLimitSeconds,
  totalQuestions,
  instructions,
  onBack,
  onStart,
}) => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      {/* Header kiểu British Council */}
      <header className="bg-[#0F2537] text-white shadow">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-sm font-bold">
              AE
            </div>
            <div>
              <div className="text-sm font-bold tracking-wide">
                Aptis ESOL General — {testCode}
              </div>
              <div className="text-xs text-slate-300">Official Exam Instructions</div>
            </div>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
              mode === 'exam'
                ? 'bg-red-500/20 text-red-200 ring-1 ring-red-400/40'
                : 'bg-blue-500/20 text-blue-200 ring-1 ring-blue-400/40'
            }`}
          >
            {mode === 'exam' ? 'Exam Mode (Thi thử)' : 'Practice Mode (Luyện tập)'}
          </span>
        </div>
      </header>

      {/* Nội dung hướng dẫn */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-10 sm:px-6">
        <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-5 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              Instructions
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0F2537]">{sectionTitle}</h1>

            <div className="mt-4 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700">
                <Clock className="h-4 w-4 text-[#1D4ED8]" />
                <span>
                  Thời gian:{' '}
                  {timeLimitSeconds !== null
                    ? `${Math.round(timeLimitSeconds / 60)} phút (${formatTimeMMSS(timeLimitSeconds)})`
                    : 'Không giới hạn'}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700">
                <BookOpen className="h-4 w-4 text-[#1D4ED8]" />
                <span>Tổng số câu: {totalQuestions} câu hỏi</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 px-6 py-6 sm:px-8">
            <div>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
                Quy định &amp; hướng dẫn làm bài
              </h2>
              <ul className="space-y-2.5">
                {instructions.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {mode === 'exam' ? (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <p className="font-semibold">Chế độ Thi thử (Exam Mode):</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-amber-800">
                      Đáp án và giải thích bị khóa hoàn toàn trong quá trình làm bài. Đồng hồ sẽ chạy ngay khi bạn bấm <strong>Start</strong> và hệ thống sẽ tự động nộp bài khi hết giờ.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
                <p className="font-semibold">Chế độ Luyện tập (Practice Mode):</p>
                <p className="mt-0.5 text-xs leading-relaxed text-blue-800">
                  Ngay sau khi nộp bài, bạn sẽ xem được đáp án đúng, giải thích tiếng Việt chi tiết và bảng từ vựng quan trọng cho từng câu hỏi.
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Quay lại</span>
              </button>

              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-7 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1E40AF]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Start Section</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

import React from 'react';
import { Clock, Flag, Grid, LogOut } from 'lucide-react';
import { ExamMode } from '../types/aptis';
import { formatTimeMMSS } from '../utils/scoring';

interface ExamHeaderProps {
  sectionTitle: string;
  subLabel: string;
  mode: ExamMode;
  remainingSeconds: number | null; // null khi người dùng tắt đồng hồ ở Practice Mode
  answeredCount: number;
  totalCount: number;
  flaggedCount: number;
  onOpenNavigator: () => void;
  onRequestFinish: () => void;
}

export const ExamHeader: React.FC<ExamHeaderProps> = ({
  sectionTitle,
  subLabel,
  mode,
  remainingSeconds,
  answeredCount,
  totalCount,
  flaggedCount,
  onOpenNavigator,
  onRequestFinish,
}) => {
  const isWarning = remainingSeconds !== null && remainingSeconds <= 120;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0F2537] text-white shadow-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Trái: Nhận diện phòng thi & tên phần thi */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10 font-bold tracking-tight text-white sm:flex">
            AE
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-sm font-bold tracking-wide sm:text-base">
                {sectionTitle}
              </h1>
              <span
                className={`hidden shrink-0 rounded px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider sm:inline-block ${
                  mode === 'exam'
                    ? 'bg-red-500/20 text-red-200 ring-1 ring-red-400/40'
                    : 'bg-blue-500/20 text-blue-200 ring-1 ring-blue-400/40'
                }`}
              >
                {mode === 'exam' ? 'Exam Mode' : 'Practice Mode'}
              </span>
            </div>
            <p className="truncate text-xs text-slate-300">{subLabel}</p>
          </div>
        </div>

        {/* Giữa: Bộ đếm ngược thời gian thực */}
        <div className="flex items-center gap-3">
          {remainingSeconds !== null ? (
            <div
              className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-base font-bold tracking-wider transition-colors sm:text-lg ${
                isWarning
                  ? 'timer-warning-pulse bg-red-600 text-white ring-2 ring-red-300'
                  : 'bg-[#173652] text-white ring-1 ring-white/15'
              }`}
              title={
                isWarning
                  ? 'Cảnh báo: Còn dưới 2 phút!'
                  : 'Thời gian còn lại của phần thi'
              }
            >
              <Clock className="h-4 w-4 shrink-0" />
              <span>{formatTimeMMSS(remainingSeconds)}</span>
            </div>
          ) : (
            <div className="rounded-lg bg-[#173652] px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/15">
              Không giới hạn giờ
            </div>
          )}
        </div>

        {/* Phải: Question Navigator & Finish Section */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenNavigator}
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm"
          >
            <Grid className="h-4 w-4" />
            <span className="hidden md:inline">Danh sách câu</span>
            <span className="rounded bg-white/15 px-1.5 py-0.5 text-xs font-bold">
              {answeredCount}/{totalCount}
            </span>
            {flaggedCount > 0 && (
              <span className="hidden items-center gap-0.5 rounded bg-amber-500/25 px-1.5 py-0.5 text-xs font-semibold text-amber-200 sm:inline-flex">
                <Flag className="h-3 w-3" />
                {flaggedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onRequestFinish}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1E40AF] sm:text-sm"
          >
            <LogOut className="h-4 w-4" />
            <span>Finish Section</span>
          </button>
        </div>
      </div>
    </header>
  );
};

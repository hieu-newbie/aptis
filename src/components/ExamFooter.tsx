import React from 'react';
import { ChevronLeft, ChevronRight, Flag } from 'lucide-react';

interface ExamFooterProps {
  currentStepIndex: number;
  totalSteps: number;
  stepLabel: string;
  isCurrentFlagged: boolean;
  onToggleFlag: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onRequestFinish: () => void;
}

export const ExamFooter: React.FC<ExamFooterProps> = ({
  currentStepIndex,
  totalSteps,
  stepLabel,
  isCurrentFlagged,
  onToggleFlag,
  onPrevious,
  onNext,
  onRequestFinish,
}) => {
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex >= totalSteps - 1;

  return (
    <footer className="sticky bottom-0 z-20 border-t border-slate-200 bg-white shadow-[0_-2px_10px_rgba(15,37,55,0.06)]">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Previous */}
        <button
          type="button"
          onClick={onPrevious}
          disabled={isFirst}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>

        {/* Center: Flag + Progress */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleFlag}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              isCurrentFlagged
                ? 'border-amber-400 bg-amber-50 text-amber-800 hover:bg-amber-100'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Flag
              className={`h-4 w-4 ${isCurrentFlagged ? 'fill-amber-500 text-amber-600' : 'text-slate-500'}`}
            />
            <span>{isCurrentFlagged ? 'Đã gắn cờ' : 'Flag'}</span>
          </button>
          <span className="hidden text-xs font-medium text-slate-500 md:inline">
            {stepLabel} ({currentStepIndex + 1}/{totalSteps})
          </span>
        </div>

        {/* Next / Finish */}
        {isLast ? (
          <button
            type="button"
            onClick={onRequestFinish}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2537] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#173652]"
          >
            <span>Finish Section</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1E40AF]"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </footer>
  );
};

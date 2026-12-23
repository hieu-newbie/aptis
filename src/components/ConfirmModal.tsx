import React from 'react';
import { AlertTriangle, CheckCircle2, Flag, HelpCircle } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  answeredCount: number;
  totalCount: number;
  flaggedCount: number;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  description,
  answeredCount,
  totalCount,
  flaggedCount,
  confirmLabel,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  const unansweredCount = Math.max(0, totalCount - answeredCount);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center gap-3 bg-[#0F2537] px-5 py-4 text-white">
          <AlertTriangle className="h-5 w-5 text-amber-400" />
          <h3 className="text-base font-semibold">{title}</h3>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-sm leading-relaxed text-slate-600">{description}</p>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-center">
              <CheckCircle2 className="mx-auto mb-1 h-4 w-4 text-emerald-600" />
              <div className="text-lg font-bold text-emerald-800">{answeredCount}</div>
              <div className="text-[11px] font-medium text-emerald-700">Đã làm</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <HelpCircle className="mx-auto mb-1 h-4 w-4 text-slate-500" />
              <div className="text-lg font-bold text-slate-800">{unansweredCount}</div>
              <div className="text-[11px] font-medium text-slate-600">Chưa làm</div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-center">
              <Flag className="mx-auto mb-1 h-4 w-4 text-amber-600" />
              <div className="text-lg font-bold text-amber-800">{flaggedCount}</div>
              <div className="text-[11px] font-medium text-amber-700">Gắn cờ</div>
            </div>
          </div>

          {unansweredCount > 0 && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
              Bạn vẫn còn <strong>{unansweredCount}</strong> câu chưa trả lời. Bạn có chắc chắn muốn nộp phần thi này không?
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 bg-slate-50 px-5 py-3.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Quay lại làm tiếp
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1E40AF]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

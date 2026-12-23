import React from 'react';
import { Flag, X } from 'lucide-react';

export interface NavigatorItem {
  id: string;
  label: string;
  groupTitle: string;
  answered: boolean;
  flagged: boolean;
  isCurrent: boolean;
  onSelect: () => void;
}

interface QuestionNavigatorProps {
  isOpen: boolean;
  title: string;
  items: NavigatorItem[];
  onClose: () => void;
}

export const QuestionNavigator: React.FC<QuestionNavigatorProps> = ({
  isOpen,
  title,
  items,
  onClose,
}) => {
  if (!isOpen) return null;

  // Gom nhóm theo groupTitle để dễ theo dõi từng Part
  const groups: { title: string; items: NavigatorItem[] }[] = [];
  for (const item of items) {
    const existing = groups.find((g) => g.title === item.groupTitle);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.push({ title: item.groupTitle, items: [item] });
    }
  }

  const answeredCount = items.filter((i) => i.answered).length;
  const flaggedCount = items.filter((i) => i.flagged).length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#0F2537] px-5 py-4 text-white">
          <div>
            <h2 className="text-base font-bold">Question Navigator</h2>
            <p className="text-xs text-slate-300">{title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Đóng bảng câu hỏi"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Chú thích trạng thái */}
        <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded bg-[#1D4ED8]" />
            <span>Đã làm ({answeredCount})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded border border-slate-300 bg-white" />
            <span>Chưa làm ({items.length - answeredCount})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded bg-amber-100 ring-1 ring-amber-400">
              <Flag className="h-2.5 w-2.5 fill-amber-500 text-amber-600" />
            </span>
            <span>Gắn cờ ({flaggedCount})</span>
          </div>
        </div>

        {/* Lưới câu hỏi theo từng Part */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                {group.title}
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {group.items.map((item) => {
                  let styleClass =
                    'border-slate-300 bg-white text-slate-700 hover:border-[#1D4ED8] hover:bg-blue-50';
                  if (item.answered) {
                    styleClass =
                      'border-[#1D4ED8] bg-[#1D4ED8] text-white hover:bg-[#1E40AF]';
                  }
                  if (item.isCurrent) {
                    styleClass += ' ring-2 ring-[#0F2537] ring-offset-2';
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.onSelect();
                        onClose();
                      }}
                      className={`relative flex h-11 items-center justify-center rounded-lg border text-sm font-semibold transition ${styleClass}`}
                    >
                      <span>{item.label}</span>
                      {item.flagged && (
                        <Flag className="absolute -right-1 -top-1 h-3.5 w-3.5 fill-amber-500 text-amber-600 drop-shadow-sm" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-right">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#0F2537] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173652]"
          >
            Đóng bảng điều hướng
          </button>
        </div>
      </div>
    </div>
  );
};

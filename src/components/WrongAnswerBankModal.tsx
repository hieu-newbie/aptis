import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { WrongAnswerItem } from '../types/aptis';

interface WrongAnswerBankModalProps {
  isOpen: boolean;
  items: WrongAnswerItem[];
  onClose: () => void;
  onMarkMastered: (key: string) => void;
  onClearAll: () => void;
}

type SkillFilter = 'all' | 'core' | 'reading' | 'listening';

export const WrongAnswerBankModal: React.FC<WrongAnswerBankModalProps> = ({
  isOpen,
  items,
  onClose,
  onMarkMastered,
  onClearAll,
}) => {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((item) => item.section === filter);
  }, [items, filter]);

  if (!isOpen) return null;

  const counts = {
    all: items.length,
    core: items.filter((i) => i.section === 'core').length,
    reading: items.filter((i) => i.section === 'reading').length,
    listening: items.filter((i) => i.section === 'listening').length,
  };

  const toggleReveal = (key: string) => {
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#0F2537] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">Ôn tập câu làm sai (Wrong Answer Bank)</h2>
              <p className="text-xs text-slate-300">
                Tự động gom các câu Core, Reading, Listening bạn từng trả lời sai để luyện lại nhanh
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Tất cả (${counts.all})` },
                { id: 'core', label: `Core (${counts.core})` },
                { id: 'reading', label: `Reading (${counts.reading})` },
                { id: 'listening', label: `Listening (${counts.listening})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  filter === tab.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Xóa toàn bộ sổ lỗi
            </button>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <h3 className="mt-3 text-sm font-bold text-[#0F2537]">
                {items.length === 0
                  ? 'Chưa có câu làm sai nào được lưu!'
                  : 'Không có câu làm sai nào ở kỹ năng này.'}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Khi bạn hoàn thành phần Core, Reading hoặc Listening, mọi câu trả lời sai sẽ tự động xuất hiện tại đây để bạn ôn lại.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((item) => {
                const isRevealed = Boolean(revealedKeys[item.key]);
                return (
                  <div
                    key={item.key}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#0F2537] px-2 py-0.5 text-[11px] font-bold text-white">
                          {item.testCode}
                        </span>
                        <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold uppercase text-[#1D4ED8]">
                          {item.section}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {item.partLabel} — Câu {item.number}
                        </span>
                        {item.missedCount > 1 && (
                          <span className="rounded bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700">
                            Sai {item.missedCount} lần
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleReveal(item.key)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F2537] hover:bg-slate-50"
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" /> Ẩn đáp án
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" /> Xem đáp án &amp; giải thích
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onMarkMastered(item.key)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Đã nắm vững
                        </button>
                      </div>
                    </div>

                    <p className="mt-3 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900">
                      {item.prompt}
                    </p>

                    {!isRevealed ? (
                      <p className="mt-2.5 text-xs italic text-slate-500">
                        Hãy tự nhẩm lại đáp án đúng trong đầu, sau đó nhấn &ldquo;Xem đáp án &amp; giải thích&rdquo; để kiểm tra.
                      </p>
                    ) : (
                      <div className="mt-3 space-y-2.5">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-900">
                            <strong>Lần trước bạn chọn:</strong> {item.userAnswerLabel}
                          </div>
                          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                            <strong>Đáp án đúng:</strong> {item.correctAnswerLabel}
                          </div>
                        </div>

                        <div className="rounded-lg border border-blue-100 bg-blue-50/60 p-3 text-xs leading-relaxed text-slate-800">
                          <strong className="text-[#0F2537]">Giải thích:</strong> {item.explanationVi}
                        </div>

                        {item.keyVocabulary.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            <BookMarked className="h-3.5 w-3.5 text-slate-400" />
                            {item.keyVocabulary.map((v, idx) => (
                              <span
                                key={idx}
                                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-700"
                              >
                                <strong className="text-[#0F2537]">{v.word}</strong>: {v.meaningVi}
                              </span>
                            ))}
                          </div>
                        )}

                        {item.transcriptLines && item.transcriptLines.length > 0 && (
                          <details className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs">
                            <summary className="cursor-pointer font-bold text-[#0F2537]">
                              Xem Audio Transcript &amp; Dịch tiếng Việt
                            </summary>
                            <div className="mt-2 space-y-1.5">
                              {item.transcriptLines.map((line, i) => (
                                <div key={i} className="rounded bg-white p-2">
                                  <div className="font-bold text-[#1D4ED8]">{line.speaker}:</div>
                                  <div className="text-slate-800">{line.textEn}</div>
                                  <div className="italic text-slate-500">{line.textVi}</div>
                                </div>
                              ))}
                            </div>
                          </details>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

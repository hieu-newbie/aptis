import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Flag } from 'lucide-react';
import {
  AptisTest,
  CoreAnswers,
  ExamMode,
  SectionScoreSummary,
} from '../types/aptis';
import { createInitialCoreAnswers, gradeCoreSection } from '../utils/scoring';
import { InProgressSession } from '../utils/progressStorage';
import { ConfirmModal } from './ConfirmModal';
import { ExamFooter } from './ExamFooter';
import { ExamHeader } from './ExamHeader';
import { NavigatorItem, QuestionNavigator } from './QuestionNavigator';

interface CoreModuleProps {
  test: AptisTest;
  mode: ExamMode;
  scope: 'core-full' | 'core-part1' | 'core-part2';
  timeLimitSeconds: number | null;
  initialSession?: InProgressSession | null;
  onProgressSnapshot?: (patch: Partial<InProgressSession>) => void;
  onComplete: (summary: SectionScoreSummary) => void;
}

type CoreStep =
  | { kind: 'grammar'; questionIndex: number; id: string; label: string }
  | { kind: 'vocab_group'; groupIndex: number; id: string; label: string };

export const CoreModule: React.FC<CoreModuleProps> = ({
  test,
  mode,
  scope,
  timeLimitSeconds,
  initialSession,
  onProgressSnapshot,
  onComplete,
}) => {
  const [answers, setAnswers] = useState<CoreAnswers>(() => {
    const base = createInitialCoreAnswers();
    const raw = initialSession?.coreAnswers;
    if (!raw || typeof raw !== 'object') return base;
    return {
      grammar: raw.grammar && typeof raw.grammar === 'object' ? raw.grammar : base.grammar,
      vocab: raw.vocab && typeof raw.vocab === 'object' ? raw.vocab : base.vocab,
    };
  });
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(() =>
    new Set(initialSession?.flaggedIds ?? []),
  );
  const [currentStepIndex, setCurrentStepIndex] = useState(
    () => initialSession?.currentStepIndex ?? 0,
  );
  const [isNavigatorOpen, setIsNavigatorOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(() =>
    initialSession?.remainingSeconds !== undefined
      ? initialSession.remainingSeconds
      : timeLimitSeconds,
  );
  const startTimeRef = useRef<number>(Date.now());
  const submittedRef = useRef<boolean>(false);
  const remainingRef = useRef<number | null>(remainingSeconds);
  remainingRef.current = remainingSeconds;

  // Xây dựng danh sách các bước điều hướng theo scope
  const steps: CoreStep[] = useMemo(() => {
    const list: CoreStep[] = [];
    if (scope === 'core-full' || scope === 'core-part1') {
      test.core.part1Grammar.forEach((q, idx) => {
        list.push({
          kind: 'grammar',
          questionIndex: idx,
          id: q.id,
          label: `Grammar Q${q.number}`,
        });
      });
    }
    if (scope === 'core-full' || scope === 'core-part2') {
      test.core.part2VocabGroups.forEach((g, idx) => {
        const firstNum = g.items[0]?.number ?? 26;
        const lastNum = g.items[g.items.length - 1]?.number ?? 30;
        list.push({
          kind: 'vocab_group',
          groupIndex: idx,
          id: g.id,
          label: `Vocabulary Task ${g.taskNumber} (Q${firstNum}–${lastNum})`,
        });
      });
    }
    return list;
  }, [test, scope]);

  const safeStepIndex = Math.min(Math.max(0, currentStepIndex), Math.max(0, steps.length - 1));
  const currentStep = steps[safeStepIndex];

  // Hàm nộp bài (chống nộp trùng khi hết giờ)
  const submitSection = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const summary = gradeCoreSection(test, answers, flaggedIds, elapsed, scope);
    onComplete(summary);
  };

  // Bộ đếm ngược thời gian thực
  useEffect(() => {
    if (remainingSeconds === null) return;
    if (remainingSeconds <= 0) {
      submitSection();
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds === null, remainingSeconds === 0]);

  // Tính tổng số câu đã làm & tổng số câu của scope hiện tại
  const { answeredCount, totalCount } = useMemo(() => {
    let answered = 0;
    let total = 0;
    if (scope === 'core-full' || scope === 'core-part1') {
      total += test.core.part1Grammar.length;
      for (const q of test.core.part1Grammar) {
        if (answers.grammar[q.id]) answered++;
      }
    }
    if (scope === 'core-full' || scope === 'core-part2') {
      for (const g of test.core.part2VocabGroups) {
        total += g.items.length;
        for (const item of g.items) {
          if (answers.vocab[item.id]) answered++;
        }
      }
    }
    return { answeredCount: answered, totalCount: total };
  }, [test, scope, answers]);

  // Tự động lưu tiến trình làm dở khi chọn đáp án, chuyển câu hoặc gắn cờ
  useEffect(() => {
    if (!onProgressSnapshot || submittedRef.current) return;
    onProgressSnapshot({
      currentStepIndex,
      remainingSeconds: remainingRef.current,
      flaggedIds: Array.from(flaggedIds),
      answeredCount,
      totalCount,
      coreAnswers: answers,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, currentStepIndex, flaggedIds, answeredCount, totalCount]);

  // Lưu định kỳ số giây còn lại mỗi 5 giây
  useEffect(() => {
    if (!onProgressSnapshot) return;
    const id = window.setInterval(() => {
      if (submittedRef.current) return;
      onProgressSnapshot({
        currentStepIndex,
        remainingSeconds: remainingRef.current,
        flaggedIds: Array.from(flaggedIds),
        answeredCount,
        totalCount,
        coreAnswers: answers,
      });
    }, 5000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, currentStepIndex, flaggedIds, answeredCount, totalCount]);

  // Bật/tắt cờ cho câu hoặc nhóm hiện tại
  const toggleFlag = (id: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Tạo danh sách mục cho Question Navigator
  const navigatorItems: NavigatorItem[] = useMemo(() => {
    const items: NavigatorItem[] = [];
    if (scope === 'core-full' || scope === 'core-part1') {
      test.core.part1Grammar.forEach((q, idx) => {
        items.push({
          id: q.id,
          label: `${q.number}`,
          groupTitle: 'Part 1: Grammar (25 câu)',
          answered: Boolean(answers.grammar[q.id]),
          flagged: flaggedIds.has(q.id),
          isCurrent: currentStep?.kind === 'grammar' && currentStep.questionIndex === idx,
          onSelect: () => setCurrentStepIndex(idx),
        });
      });
    }
    if (scope === 'core-full' || scope === 'core-part2') {
      const offset = scope === 'core-full' ? test.core.part1Grammar.length : 0;
      test.core.part2VocabGroups.forEach((group, gIdx) => {
        group.items.forEach((item) => {
          items.push({
            id: item.id,
            label: `${item.number}`,
            groupTitle: `Part 2: ${group.title}`,
            answered: Boolean(answers.vocab[item.id]),
            flagged: flaggedIds.has(item.id) || flaggedIds.has(group.id),
            isCurrent: currentStep?.kind === 'vocab_group' && currentStep.groupIndex === gIdx,
            onSelect: () => setCurrentStepIndex(offset + gIdx),
          });
        });
      });
    }
    return items;
  }, [test, scope, answers, flaggedIds, currentStep]);

  const handleSelectGrammarOption = (questionId: string, option: 'A' | 'B' | 'C') => {
    setAnswers((prev) => ({
      ...prev,
      grammar: { ...prev.grammar, [questionId]: option },
    }));
  };

  const handleSelectVocabOption = (itemId: string, word: string) => {
    setAnswers((prev) => ({
      ...prev,
      vocab: { ...prev.vocab, [itemId]: word },
    }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <ExamHeader
        sectionTitle="Core — Grammar & Vocabulary"
        subLabel={`${test.code} • ${currentStep?.label ?? ''}`}
        mode={mode}
        remainingSeconds={remainingSeconds}
        answeredCount={answeredCount}
        totalCount={totalCount}
        flaggedCount={flaggedIds.size}
        onOpenNavigator={() => setIsNavigatorOpen(true)}
        onRequestFinish={() => setIsConfirmOpen(true)}
      />

      {/* Khu vực làm bài chính */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
        {currentStep?.kind === 'grammar' && (() => {
          const q = test.core.part1Grammar[currentStep.questionIndex];
          const chosen = answers.grammar[q.id];
          const promptLines = q.prompt.split('\n');

          return (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              {/* Thanh tiêu đề câu hỏi */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                    Part 1 — Grammar
                  </span>
                  <h2 className="text-lg font-bold text-[#0F2537]">
                    Question {q.number} of 25
                  </h2>
                </div>
                <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-semibold text-slate-700">
                  Choose A, B, or C
                </span>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                {/* Nội dung câu hỏi */}
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-5 text-base leading-relaxed text-slate-900 sm:text-lg">
                  {promptLines.map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-2' : ''}>
                      {line.split('______').map((part, idx, arr) => (
                        <React.Fragment key={idx}>
                          {part}
                          {idx < arr.length - 1 && (
                            <span className="mx-1 inline-block min-w-[110px] border-b-2 border-[#1D4ED8] px-2 text-center font-semibold text-[#1D4ED8]">
                              {chosen ? q.options[chosen] : '______'}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  ))}
                </div>

                {/* 3 lựa chọn A, B, C */}
                <div className="space-y-3" role="radiogroup" aria-label={`Question ${q.number}`}>
                  {(['A', 'B', 'C'] as const).map((key) => {
                    const isSelected = chosen === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectGrammarOption(q.id, key)}
                        className={`flex w-full items-center gap-4 rounded-xl border-2 px-5 py-4 text-left transition ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-blue-50/70 shadow-sm'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                            isSelected
                              ? 'bg-[#1D4ED8] text-white'
                              : 'border border-slate-300 bg-slate-100 text-slate-700'
                          }`}
                        >
                          {key}
                        </span>
                        <span className="text-base font-medium text-slate-900">
                          {q.options[key]}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="ml-auto h-5 w-5 text-[#1D4ED8]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {currentStep?.kind === 'vocab_group' && (() => {
          const group = test.core.part2VocabGroups[currentStep.groupIndex];
          // Kiểm tra các từ đã được chọn trong nhóm để phát hiện chọn trùng
          const wordCounts: Record<string, number> = {};
          for (const item of group.items) {
            const val = answers.vocab[item.id];
            if (val) wordCounts[val] = (wordCounts[val] || 0) + 1;
          }

          return (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                      Part 2 — Vocabulary (Group {group.taskNumber} of 5)
                    </span>
                    <h2 className="text-lg font-bold text-[#0F2537]">{group.title}</h2>
                  </div>
                  <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-semibold text-slate-700">
                    10-word Drop-down List
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-700">{group.instructionEn}</p>
                <p className="mt-0.5 text-xs text-slate-500">{group.instructionVi}</p>
              </div>

              <div className="space-y-4 p-6">
                {/* Word Bank Preview */}
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Word Bank (10 từ cho sẵn — mỗi từ chỉ dùng 1 lần)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.wordBank.map((w) => {
                      const used = Boolean(wordCounts[w]);
                      return (
                        <span
                          key={w}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                            used
                              ? 'bg-blue-100 text-blue-800 line-through opacity-70'
                              : 'border border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {w}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* 5 câu hỏi trong nhóm */}
                <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
                  {group.items.map((item) => {
                    const selectedWord = answers.vocab[item.id] ?? '';
                    const isDuplicate = Boolean(selectedWord && wordCounts[selectedWord] > 1);
                    const isItemFlagged = flaggedIds.has(item.id);

                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-start gap-3 sm:max-w-[62%]">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0F2537] text-xs font-bold text-white">
                            {item.number}
                          </span>
                          <div>
                            <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
                              {item.prompt}
                            </p>
                            {isDuplicate && (
                              <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                                <AlertCircle className="h-3.5 w-3.5" />
                                Từ &ldquo;{selectedWord}&rdquo; đang được chọn ở nhiều hơn 1 câu trong nhóm này.
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 sm:w-[230px] sm:shrink-0">
                          <select
                            aria-label={`Question ${item.number}`}
                            value={selectedWord}
                            onChange={(e) => handleSelectVocabOption(item.id, e.target.value)}
                            className={`w-full rounded-lg border px-3 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                              isDuplicate
                                ? 'border-amber-400 bg-amber-50 text-amber-900'
                                : selectedWord
                                  ? 'border-[#1D4ED8] bg-blue-50/50 text-slate-900'
                                  : 'border-slate-300 bg-white text-slate-700'
                            }`}
                          >
                            <option value="">— Chọn từ —</option>
                            {group.wordBank.map((word) => (
                              <option key={word} value={word}>
                                {word}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => toggleFlag(item.id)}
                            title={isItemFlagged ? 'Bỏ gắn cờ câu này' : 'Gắn cờ câu này'}
                            className={`rounded-lg border p-2.5 transition ${
                              isItemFlagged
                                ? 'border-amber-400 bg-amber-50 text-amber-600'
                                : 'border-slate-200 bg-white text-slate-400 hover:text-slate-600'
                            }`}
                          >
                            <Flag className={`h-4 w-4 ${isItemFlagged ? 'fill-amber-500' : ''}`} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}
      </main>

      <ExamFooter
        currentStepIndex={currentStepIndex}
        totalSteps={steps.length}
        stepLabel={currentStep?.label ?? ''}
        isCurrentFlagged={currentStep ? flaggedIds.has(currentStep.id) : false}
        onToggleFlag={() => currentStep && toggleFlag(currentStep.id)}
        onPrevious={() => setCurrentStepIndex((i) => Math.max(0, i - 1))}
        onNext={() => setCurrentStepIndex((i) => Math.min(steps.length - 1, i + 1))}
        onRequestFinish={() => setIsConfirmOpen(true)}
      />

      <QuestionNavigator
        isOpen={isNavigatorOpen}
        title="Core — Grammar & Vocabulary"
        items={navigatorItems}
        onClose={() => setIsNavigatorOpen(false)}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        title="Xác nhận nộp phần Core?"
        description={
          mode === 'exam'
            ? 'Sau khi nộp phần Core, bạn không thể quay lại sửa đáp án và hệ thống sẽ chuyển sang phần Reading.'
            : 'Hệ thống sẽ chấm điểm tự động và hiển thị đáp án kèm giải thích tiếng Việt chi tiết.'
        }
        answeredCount={answeredCount}
        totalCount={totalCount}
        flaggedCount={flaggedIds.size}
        confirmLabel={mode === 'exam' ? 'Nộp Core & Tiếp tục' : 'Nộp bài & Xem giải thích'}
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          submitSection();
        }}
      />
    </div>
  );
};

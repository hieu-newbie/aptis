import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Flag,
  GripVertical,
  Mail,
} from 'lucide-react';
import {
  AptisTest,
  ExamMode,
  ReadingAnswers,
  SectionScoreSummary,
} from '../types/aptis';
import { createInitialReadingAnswers, gradeReadingSection } from '../utils/scoring';
import { InProgressSession } from '../utils/progressStorage';
import { ConfirmModal } from './ConfirmModal';
import { ExamFooter } from './ExamFooter';
import { ExamHeader } from './ExamHeader';
import { NavigatorItem, QuestionNavigator } from './QuestionNavigator';

interface ReadingModuleProps {
  test: AptisTest;
  mode: ExamMode;
  scope:
    | 'reading-full'
    | 'reading-part1'
    | 'reading-part2'
    | 'reading-part3'
    | 'reading-part4';
  timeLimitSeconds: number | null;
  initialSession?: InProgressSession | null;
  onProgressSnapshot?: (patch: Partial<InProgressSession>) => void;
  onComplete: (summary: SectionScoreSummary) => void;
}

type ReadingStep =
  | { kind: 'part1'; id: string; label: string }
  | { kind: 'part2'; taskIndex: number; id: string; label: string }
  | { kind: 'part3'; id: string; label: string }
  | { kind: 'part4'; id: string; label: string };

export const ReadingModule: React.FC<ReadingModuleProps> = ({
  test,
  mode,
  scope,
  timeLimitSeconds,
  initialSession,
  onProgressSnapshot,
  onComplete,
}) => {
  const [answers, setAnswers] = useState<ReadingAnswers>(() => {
    const base = createInitialReadingAnswers(test);
    const raw = initialSession?.readingAnswers;
    if (!raw || typeof raw !== 'object') return base;
    return {
      part1: raw.part1 && typeof raw.part1 === 'object' ? raw.part1 : base.part1,
      part2: raw.part2 && typeof raw.part2 === 'object' ? { ...base.part2, ...raw.part2 } : base.part2,
      part2Touched:
        raw.part2Touched && typeof raw.part2Touched === 'object'
          ? { ...base.part2Touched, ...raw.part2Touched }
          : base.part2Touched,
      part3: raw.part3 && typeof raw.part3 === 'object' ? raw.part3 : base.part3,
      part4: raw.part4 && typeof raw.part4 === 'object' ? raw.part4 : base.part4,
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
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const startTimeRef = useRef<number>(Date.now());
  const submittedRef = useRef<boolean>(false);
  const remainingRef = useRef<number | null>(remainingSeconds);
  remainingRef.current = remainingSeconds;

  const steps: ReadingStep[] = useMemo(() => {
    const list: ReadingStep[] = [];
    if (scope === 'reading-full' || scope === 'reading-part1') {
      list.push({ kind: 'part1', id: 'reading-part1', label: 'Part 1: Email Gap-fill (Q1–5)' });
    }
    if (scope === 'reading-full' || scope === 'reading-part2') {
      test.reading.part2.forEach((task, idx) => {
        list.push({
          kind: 'part2',
          taskIndex: idx,
          id: task.id,
          label: `${task.taskLabel}: Text Cohesion (Q${task.questionNumberStart}–${task.questionNumberStart + 4})`,
        });
      });
    }
    if (scope === 'reading-full' || scope === 'reading-part3') {
      list.push({
        kind: 'part3',
        id: 'reading-part3',
        label: 'Part 3: Opinion Matching (Q16–22)',
      });
    }
    if (scope === 'reading-full' || scope === 'reading-part4') {
      list.push({
        kind: 'part4',
        id: 'reading-part4',
        label: 'Part 4: Long Text Headings (Q23–29)',
      });
    }
    return list;
  }, [test, scope]);

  const safeStepIndex = Math.min(Math.max(0, currentStepIndex), Math.max(0, steps.length - 1));
  const currentStep = steps[safeStepIndex];

  const submitSection = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const summary = gradeReadingSection(test, answers, flaggedIds, elapsed, scope);
    onComplete(summary);
  };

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

  const toggleFlag = (id: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Đếm tổng câu đã làm và tổng số câu
  const { answeredCount, totalCount } = useMemo(() => {
    let answered = 0;
    let total = 0;
    if (scope === 'reading-full' || scope === 'reading-part1') {
      total += test.reading.part1.blanks.length;
      for (const b of test.reading.part1.blanks) {
        if (answers.part1[b.id]) answered++;
      }
    }
    if (scope === 'reading-full' || scope === 'reading-part2') {
      for (const t of test.reading.part2) {
        total += t.sentences.length;
        if (answers.part2Touched[t.id]) {
          answered += t.sentences.length;
        }
      }
    }
    if (scope === 'reading-full' || scope === 'reading-part3') {
      total += test.reading.part3.questions.length;
      for (const q of test.reading.part3.questions) {
        if (answers.part3[q.id]) answered++;
      }
    }
    if (scope === 'reading-full' || scope === 'reading-part4') {
      total += test.reading.part4.paragraphs.length;
      for (const p of test.reading.part4.paragraphs) {
        if (answers.part4[p.id]) answered++;
      }
    }
    return { answeredCount: answered, totalCount: total };
  }, [test, scope, answers]);

  // Tự động lưu tiến trình làm dở khi chọn đáp án, kéo thả câu, chuyển phần hoặc gắn cờ
  useEffect(() => {
    if (!onProgressSnapshot || submittedRef.current) return;
    onProgressSnapshot({
      currentStepIndex,
      remainingSeconds: remainingRef.current,
      flaggedIds: Array.from(flaggedIds),
      answeredCount,
      totalCount,
      readingAnswers: answers,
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
        readingAnswers: answers,
      });
    }, 5000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, currentStepIndex, flaggedIds, answeredCount, totalCount]);

  // Danh sách Question Navigator
  const navigatorItems: NavigatorItem[] = useMemo(() => {
    const items: NavigatorItem[] = [];

    const findStepIdx = (predicate: (s: ReadingStep) => boolean) =>
      Math.max(0, steps.findIndex(predicate));

    if (scope === 'reading-full' || scope === 'reading-part1') {
      const stepIdx = findStepIdx((s) => s.kind === 'part1');
      test.reading.part1.blanks.forEach((b) => {
        items.push({
          id: b.id,
          label: `${b.number}`,
          groupTitle: 'Part 1: Email Gap-fill (Q1–5)',
          answered: Boolean(answers.part1[b.id]),
          flagged: flaggedIds.has(b.id) || flaggedIds.has('reading-part1'),
          isCurrent: currentStep?.kind === 'part1',
          onSelect: () => setCurrentStepIndex(stepIdx),
        });
      });
    }

    if (scope === 'reading-full' || scope === 'reading-part2') {
      test.reading.part2.forEach((task, tIdx) => {
        const stepIdx = findStepIdx((s) => s.kind === 'part2' && s.taskIndex === tIdx);
        for (let i = 0; i < task.sentences.length; i++) {
          const qNum = task.questionNumberStart + i;
          items.push({
            id: `${task.id}-q-${qNum}`,
            label: `${qNum}`,
            groupTitle: `${task.taskLabel}: ${task.title}`,
            answered: Boolean(answers.part2Touched[task.id]),
            flagged: flaggedIds.has(task.id),
            isCurrent: currentStep?.kind === 'part2' && currentStep.taskIndex === tIdx,
            onSelect: () => setCurrentStepIndex(stepIdx),
          });
        }
      });
    }

    if (scope === 'reading-full' || scope === 'reading-part3') {
      const stepIdx = findStepIdx((s) => s.kind === 'part3');
      test.reading.part3.questions.forEach((q) => {
        items.push({
          id: q.id,
          label: `${q.number}`,
          groupTitle: 'Part 3: Opinion Matching (Q16–22)',
          answered: Boolean(answers.part3[q.id]),
          flagged: flaggedIds.has(q.id) || flaggedIds.has('reading-part3'),
          isCurrent: currentStep?.kind === 'part3',
          onSelect: () => setCurrentStepIndex(stepIdx),
        });
      });
    }

    if (scope === 'reading-full' || scope === 'reading-part4') {
      const stepIdx = findStepIdx((s) => s.kind === 'part4');
      test.reading.part4.paragraphs.forEach((p) => {
        items.push({
          id: p.id,
          label: `${p.number}`,
          groupTitle: 'Part 4: Long Text Headings (Q23–29)',
          answered: Boolean(answers.part4[p.id]),
          flagged: flaggedIds.has(p.id) || flaggedIds.has('reading-part4'),
          isCurrent: currentStep?.kind === 'part4',
          onSelect: () => setCurrentStepIndex(stepIdx),
        });
      });
    }

    return items;
  }, [test, scope, answers, flaggedIds, steps, currentStep]);

  // Helper di chuyển câu trong Part 2 (Kéo thả, mũi tên, hoặc chọn số thứ tự 1->5)
  const reorderPart2 = (taskId: string, fromIdx: number, toIdx: number) => {
    if (fromIdx === toIdx) return;
    setAnswers((prev) => {
      const currentOrder = [...(prev.part2[taskId] ?? [])];
      if (fromIdx < 0 || toIdx < 0 || fromIdx >= currentOrder.length || toIdx >= currentOrder.length) {
        return prev;
      }
      const [moved] = currentOrder.splice(fromIdx, 1);
      currentOrder.splice(toIdx, 0, moved);
      return {
        ...prev,
        part2: { ...prev.part2, [taskId]: currentOrder },
        part2Touched: { ...prev.part2Touched, [taskId]: true },
      };
    });
  };

  const markPart2Confirmed = (taskId: string) => {
    setAnswers((prev) => ({
      ...prev,
      part2Touched: { ...prev.part2Touched, [taskId]: true },
    }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <ExamHeader
        sectionTitle="Reading — Aptis ESOL General"
        subLabel={`${test.code} • ${currentStep?.label ?? ''}`}
        mode={mode}
        remainingSeconds={remainingSeconds}
        answeredCount={answeredCount}
        totalCount={totalCount}
        flaggedCount={flaggedIds.size}
        onOpenNavigator={() => setIsNavigatorOpen(true)}
        onRequestFinish={() => setIsConfirmOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 sm:px-6">
        {/* ==================== READING PART 1 ==================== */}
        {currentStep?.kind === 'part1' && (
          <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                Reading Part 1 — Sentence Comprehension (Questions 1–5)
              </span>
              <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">
                {test.reading.part1.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{test.reading.part1.instructionEn}</p>
            </div>

            {/* Khung Email */}
            <div className="p-6 sm:p-8">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-slate-200 bg-slate-100/80 px-5 py-3 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                    <Mail className="h-4 w-4 text-[#1D4ED8]" />
                    <span>From: {test.reading.part1.sender}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-700">Subject:</span>{' '}
                    {test.reading.part1.subject}
                  </div>
                </div>

                <div className="whitespace-pre-line p-5 text-[15px] leading-[2.25] text-slate-800 sm:p-6 sm:text-base">
                  {test.reading.part1.segments.map((seg, idx) => {
                    const blank = test.reading.part1.blanks[idx];
                    return (
                      <React.Fragment key={idx}>
                        <span>{seg}</span>
                        {blank && (
                          <span className="mx-1 inline-flex items-center align-baseline">
                            <span className="mr-1 inline-flex h-5 w-5 items-center justify-center rounded bg-[#0F2537] text-[11px] font-bold text-white">
                              {blank.number}
                            </span>
                            <select
                              aria-label={`Blank ${blank.number}`}
                              value={answers.part1[blank.id] ?? ''}
                              onChange={(e) => {
                                const val = e.target.value as 'A' | 'B' | 'C' | '';
                                setAnswers((prev) => {
                                  const nextP1 = { ...prev.part1 };
                                  if (!val) delete nextP1[blank.id];
                                  else nextP1[blank.id] = val;
                                  return { ...prev, part1: nextP1 };
                                });
                              }}
                              className={`rounded-md border px-2.5 py-1 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                                answers.part1[blank.id]
                                  ? 'border-[#1D4ED8] bg-blue-50 text-[#0F2537]'
                                  : 'border-slate-300 bg-white text-slate-700'
                              }`}
                            >
                              <option value="">— Chọn —</option>
                              <option value="A">A. {blank.options.A}</option>
                              <option value="B">B. {blank.options.B}</option>
                              <option value="C">C. {blank.options.C}</option>
                            </select>
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== READING PART 2 (2A & 2B) ==================== */}
        {currentStep?.kind === 'part2' && (() => {
          const task = test.reading.part2[currentStep.taskIndex];
          const currentIds = answers.part2[task.id] ?? task.initialShuffledIds;
          const sentenceMap = new Map(task.sentences.map((s) => [s.id, s]));
          const isTouched = Boolean(answers.part2Touched[task.id]);

          return (
            <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                      Reading {task.taskLabel} — Text Cohesion (Questions {task.questionNumberStart}–
                      {task.questionNumberStart + 4})
                    </span>
                    <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">{task.title}</h2>
                  </div>
                  {isTouched ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Đã sắp xếp
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => markPart2Confirmed(task.id)}
                      className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-100"
                    >
                      Giữ nguyên &amp; xác nhận thứ tự này
                    </button>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{task.instructionEn}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Mẹo thao tác: Kéo thả thẻ câu bằng biểu tượng 6 chấm, dùng nút mũi tên Lên/Xuống, hoặc chọn trực tiếp số thứ tự (1 → 5) ở bên phải mỗi câu.
                </p>
              </div>

              <div className="space-y-3 p-6">
                {/* Câu 0 cố định */}
                <div className="flex items-start gap-3 rounded-xl border-2 border-[#0F2537]/25 bg-[#0F2537]/5 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F2537] text-sm font-bold text-white">
                    0
                  </span>
                  <div className="flex-1">
                    <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#0F2537]">
                      Opening Sentence (Fixed Example)
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
                      {task.fixedOpening}
                    </p>
                  </div>
                </div>

                {/* 5 câu cần sắp xếp */}
                <div className="space-y-2.5">
                  {currentIds.map((sentenceId, idx) => {
                    const sentence = sentenceMap.get(sentenceId);
                    if (!sentence) return null;
                    const position = idx + 1;
                    const isDragOver = dragOverIndex === idx && draggedIndex !== idx;

                    return (
                      <div
                        key={sentence.id}
                        draggable
                        onDragStart={() => setDraggedIndex(idx)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOverIndex(idx);
                        }}
                        onDragLeave={() => {
                          if (dragOverIndex === idx) setDragOverIndex(null);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (draggedIndex !== null) {
                            reorderPart2(task.id, draggedIndex, idx);
                          }
                          setDraggedIndex(null);
                          setDragOverIndex(null);
                        }}
                        onDragEnd={() => {
                          setDraggedIndex(null);
                          setDragOverIndex(null);
                        }}
                        className={`flex flex-col gap-3 rounded-xl border-2 bg-white p-4 transition sm:flex-row sm:items-center ${
                          isDragOver
                            ? 'border-[#1D4ED8] bg-blue-50/70 shadow-md'
                            : draggedIndex === idx
                              ? 'border-slate-300 opacity-50'
                              : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-3 sm:flex-1">
                          <div
                            className="mt-1 cursor-grab text-slate-400 hover:text-slate-600 active:cursor-grabbing"
                            title="Kéo để đổi vị trí"
                          >
                            <GripVertical className="h-5 w-5" />
                          </div>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-sm font-bold text-white">
                            {position}
                          </span>
                          <p className="text-sm leading-relaxed text-slate-800 sm:text-base">
                            {sentence.text}
                          </p>
                        </div>

                        {/* Điều khiển đổi số thứ tự 1 -> 5 hoặc mũi tên */}
                        <div className="flex items-center justify-end gap-1.5 border-t border-slate-100 pt-2 sm:border-t-0 sm:pt-0">
                          <label className="sr-only" htmlFor={`order-${sentence.id}`}>
                            Position
                          </label>
                          <select
                            id={`order-${sentence.id}`}
                            value={position}
                            onChange={(e) => {
                              const targetPos = Number(e.target.value);
                              reorderPart2(task.id, idx, targetPos - 1);
                            }}
                            className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:border-[#1D4ED8] focus:outline-none"
                          >
                            {[1, 2, 3, 4, 5].map((num) => (
                              <option key={num} value={num}>
                                Vị trí {num}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => reorderPart2(task.id, idx, idx - 1)}
                            title="Di chuyển lên"
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:bg-slate-100 disabled:opacity-30"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === currentIds.length - 1}
                            onClick={() => reorderPart2(task.id, idx, idx + 1)}
                            title="Di chuyển xuống"
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:bg-slate-100 disabled:opacity-30"
                          >
                            <ArrowDown className="h-4 w-4" />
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

        {/* ==================== READING PART 3 (OPINION MATCHING) ==================== */}
        {currentStep?.kind === 'part3' && (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                Reading Part 3 — Opinion Matching (Questions 16–22)
              </span>
              <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">
                {test.reading.part3.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{test.reading.part3.instructionEn}</p>
            </div>

            {/* Bố cục 2 cột chuẩn phòng thi: 4 đoạn ý kiến bên trái, 7 câu hỏi bên phải */}
            <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Cột trái: 4 người A, B, C, D */}
              <div className="space-y-4 p-5 lg:col-span-7 lg:max-h-[calc(100vh-260px)] lg:overflow-y-auto">
                {test.reading.part3.people.map((person) => (
                  <article
                    key={person.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="mb-2 flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0F2537] text-xs font-bold text-white">
                        {person.id}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[#0F2537]">{person.name}</h3>
                        {person.role && (
                          <p className="text-xs text-slate-500">{person.role}</p>
                        )}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-800">{person.opinion}</p>
                  </article>
                ))}
              </div>

              {/* Cột phải: 7 câu hỏi Who thinks...? */}
              <div className="space-y-3 p-5 lg:col-span-5 lg:max-h-[calc(100vh-260px)] lg:overflow-y-auto">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Questions (Select Person A, B, C, or D)
                </div>
                {test.reading.part3.questions.map((q) => {
                  const chosen = answers.part3[q.id] ?? '';
                  const isFlagged = flaggedIds.has(q.id);
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                    >
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#1D4ED8] text-xs font-bold text-white">
                            {q.number}
                          </span>
                          <p className="text-sm font-medium leading-snug text-slate-900">
                            {q.questionText}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFlag(q.id)}
                          title={isFlagged ? 'Bỏ gắn cờ' : 'Gắn cờ câu này'}
                          className={`rounded p-1 transition ${
                            isFlagged
                              ? 'text-amber-600'
                              : 'text-slate-300 hover:text-slate-500'
                          }`}
                        >
                          <Flag className={`h-4 w-4 ${isFlagged ? 'fill-amber-500' : ''}`} />
                        </button>
                      </div>

                      <select
                        aria-label={`Question ${q.number}`}
                        value={chosen}
                        onChange={(e) => {
                          const val = e.target.value as 'A' | 'B' | 'C' | 'D' | '';
                          setAnswers((prev) => {
                            const next = { ...prev.part3 };
                            if (!val) delete next[q.id];
                            else next[q.id] = val;
                            return { ...prev, part3: next };
                          });
                        }}
                        className={`w-full rounded-lg border px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                          chosen
                            ? 'border-[#1D4ED8] bg-blue-50/60 text-[#0F2537]'
                            : 'border-slate-300 bg-slate-50 text-slate-700'
                        }`}
                      >
                        <option value="">— Chọn Person A / B / C / D —</option>
                        {test.reading.part3.people.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==================== READING PART 4 (LONG TEXT HEADINGS) ==================== */}
        {currentStep?.kind === 'part4' && (() => {
          const headingCounts: Record<string, number> = {};
          for (const para of test.reading.part4.paragraphs) {
            const val = answers.part4[para.id];
            if (val) headingCounts[val] = (headingCounts[val] || 0) + 1;
          }

          return (
            <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Reading Part 4 — Long Text Comprehension (Questions 23–29)
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">
                  {test.reading.part4.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{test.reading.part4.instructionEn}</p>
              </div>

              <div className="space-y-5 p-6">
                {/* Bảng danh sách 8 tiêu đề để đối chiếu nhanh */}
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0F2537]">
                    List of 8 Headings (7 used, 1 extra distractor)
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-700 md:grid-cols-2">
                    {test.reading.part4.headings.map((h) => {
                      const isUsed = Boolean(headingCounts[h.id]);
                      return (
                        <div
                          key={h.id}
                          className={`rounded px-2 py-1 ${
                            isUsed
                              ? 'bg-blue-100/80 font-medium text-blue-900 line-through opacity-75'
                              : 'bg-white/80 font-medium text-slate-800'
                          }`}
                        >
                          {h.label}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 7 đoạn văn đánh số 1–7 */}
                <div className="space-y-4">
                  {test.reading.part4.paragraphs.map((para) => {
                    const selectedHeading = answers.part4[para.id] ?? '';
                    const isDuplicate = Boolean(
                      selectedHeading && headingCounts[selectedHeading] > 1,
                    );
                    const isFlagged = flaggedIds.has(para.id);

                    return (
                      <article
                        key={para.id}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                      >
                        <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0F2537] text-xs font-bold text-white">
                              {para.paragraphIndex}
                            </span>
                            <span className="text-sm font-bold text-[#0F2537]">
                              Paragraph {para.paragraphIndex} (Question {para.number})
                            </span>
                          </div>

                          <div className="flex items-center gap-2 sm:min-w-[340px]">
                            <select
                              aria-label={`Heading for Paragraph ${para.paragraphIndex}`}
                              value={selectedHeading}
                              onChange={(e) => {
                                const val = e.target.value;
                                setAnswers((prev) => {
                                  const next = { ...prev.part4 };
                                  if (!val) delete next[para.id];
                                  else next[para.id] = val;
                                  return { ...prev, part4: next };
                                });
                              }}
                              className={`w-full rounded-lg border px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                                isDuplicate
                                  ? 'border-amber-400 bg-amber-50 text-amber-900'
                                  : selectedHeading
                                    ? 'border-[#1D4ED8] bg-blue-50/50 text-[#0F2537]'
                                    : 'border-slate-300 bg-slate-50 text-slate-700'
                              }`}
                            >
                              <option value="">— Chọn tiêu đề phù hợp (8 lựa chọn) —</option>
                              {test.reading.part4.headings.map((h) => (
                                <option key={h.id} value={h.id}>
                                  {h.label}
                                </option>
                              ))}
                            </select>

                            <button
                              type="button"
                              onClick={() => toggleFlag(para.id)}
                              title={isFlagged ? 'Bỏ gắn cờ' : 'Gắn cờ đoạn này'}
                              className={`rounded-lg border p-2 transition ${
                                isFlagged
                                  ? 'border-amber-400 bg-amber-50 text-amber-600'
                                  : 'border-slate-200 bg-white text-slate-400 hover:text-slate-600'
                              }`}
                            >
                              <Flag className={`h-4 w-4 ${isFlagged ? 'fill-amber-500' : ''}`} />
                            </button>
                          </div>
                        </div>

                        {isDuplicate && (
                          <div className="mb-2 inline-flex items-center gap-1.5 rounded bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                            <AlertCircle className="h-3.5 w-3.5" />
                            Lưu ý: Tiêu đề này đang được chọn cho nhiều hơn một đoạn văn.
                          </div>
                        )}

                        <p className="text-[15px] leading-relaxed text-slate-800">{para.text}</p>
                      </article>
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
        title="Reading — 4 Parts (29 câu)"
        items={navigatorItems}
        onClose={() => setIsNavigatorOpen(false)}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        title="Xác nhận nộp phần Reading?"
        description="Hệ thống sẽ chấm điểm toàn bộ phần Reading và mở khóa bảng đáp án kèm giải thích tiếng Việt chi tiết."
        answeredCount={answeredCount}
        totalCount={totalCount}
        flaggedCount={flaggedIds.size}
        confirmLabel="Nộp bài & Xem kết quả"
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          submitSection();
        }}
      />
    </div>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Flag } from 'lucide-react';
import {
  AptisTest,
  ExamMode,
  ListeningAnswers,
  SectionScoreSummary,
} from '../types/aptis';
import {
  createInitialListeningAnswers,
  gradeListeningSection,
} from '../utils/scoring';
import { InProgressSession } from '../utils/progressStorage';
import { ConfirmModal } from './ConfirmModal';
import { ExamFooter } from './ExamFooter';
import { ExamHeader } from './ExamHeader';
import { NavigatorItem, QuestionNavigator } from './QuestionNavigator';
import { SpeechAudioPlayer } from './SpeechAudioPlayer';

interface ListeningModuleProps {
  test: AptisTest;
  mode: ExamMode;
  scope:
    | 'listening-full'
    | 'listening-part1'
    | 'listening-part2'
    | 'listening-part3'
    | 'listening-part4';
  timeLimitSeconds: number | null;
  initialSession?: InProgressSession | null;
  onProgressSnapshot?: (patch: Partial<InProgressSession>) => void;
  onComplete: (summary: SectionScoreSummary) => void;
}

type ListeningStep =
  | { kind: 'part1'; qIndex: number; id: string; label: string }
  | { kind: 'part2'; id: string; label: string }
  | { kind: 'part3'; id: string; label: string }
  | { kind: 'part4'; monoIndex: number; id: string; label: string };

export const ListeningModule: React.FC<ListeningModuleProps> = ({
  test,
  mode,
  scope,
  timeLimitSeconds,
  initialSession,
  onProgressSnapshot,
  onComplete,
}) => {
  const [answers, setAnswers] = useState<ListeningAnswers>(() => {
    const base = createInitialListeningAnswers();
    const raw = initialSession?.listeningAnswers;
    if (!raw || typeof raw !== 'object') return base;
    return {
      part1: raw.part1 && typeof raw.part1 === 'object' ? raw.part1 : base.part1,
      part2: raw.part2 && typeof raw.part2 === 'object' ? { ...base.part2, ...raw.part2 } : base.part2,
      part3: raw.part3 && typeof raw.part3 === 'object' ? raw.part3 : base.part3,
      part4: raw.part4 && typeof raw.part4 === 'object' ? raw.part4 : base.part4,
    };
  });
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(() =>
    new Set(initialSession?.flaggedIds ?? []),
  );
  const [playsUsedMap, setPlaysUsedMap] = useState<Record<string, number>>(() =>
    initialSession?.listeningPlaysUsed ? { ...initialSession.listeningPlaysUsed } : {},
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

  const steps: ListeningStep[] = useMemo(() => {
    const list: ListeningStep[] = [];
    if (scope === 'listening-full' || scope === 'listening-part1') {
      test.listening.part1.forEach((q, idx) => {
        list.push({
          kind: 'part1',
          qIndex: idx,
          id: q.id,
          label: `Part 1 — Q${q.number}`,
        });
      });
    }
    if (scope === 'listening-full' || scope === 'listening-part2') {
      list.push({
        kind: 'part2',
        id: 'listening-part2',
        label: 'Part 2 — 4 Speakers (Q14–17)',
      });
    }
    if (scope === 'listening-full' || scope === 'listening-part3') {
      list.push({
        kind: 'part3',
        id: 'listening-part3',
        label: 'Part 3 — Man / Woman / Both (Q18–21)',
      });
    }
    if (scope === 'listening-full' || scope === 'listening-part4') {
      test.listening.part4.forEach((mono, idx) => {
        const firstQ = mono.questions[0]?.number ?? 22;
        const lastQ = mono.questions[mono.questions.length - 1]?.number ?? 23;
        list.push({
          kind: 'part4',
          monoIndex: idx,
          id: mono.id,
          label: `Part 4 — ${mono.label} (Q${firstQ}–${lastQ})`,
        });
      });
    }
    return list;
  }, [test, scope]);

  const safeStepIndex = Math.min(Math.max(0, currentStepIndex), Math.max(0, steps.length - 1));
  const currentStep = steps[safeStepIndex];

  // Dừng Web Speech API nếu rời khỏi module
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const submitSection = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const summary = gradeListeningSection(test, answers, flaggedIds, elapsed, scope);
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

  const handleConsumePlay = (audioId: string) => {
    setPlaysUsedMap((prev) => ({
      ...prev,
      [audioId]: (prev[audioId] ?? 0) + 1,
    }));
  };

  const toggleFlag = (id: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Đếm tổng số câu đã trả lời
  const { answeredCount, totalCount } = useMemo(() => {
    let answered = 0;
    let total = 0;
    if (scope === 'listening-full' || scope === 'listening-part1') {
      total += test.listening.part1.length;
      for (const q of test.listening.part1) {
        if (answers.part1[q.id]) answered++;
      }
    }
    if (scope === 'listening-full' || scope === 'listening-part2') {
      total += test.listening.part2.speakers.length;
      for (const spk of test.listening.part2.speakers) {
        if (answers.part2[spk.id]) answered++;
      }
    }
    if (scope === 'listening-full' || scope === 'listening-part3') {
      total += test.listening.part3.statements.length;
      for (const st of test.listening.part3.statements) {
        if (answers.part3[st.id]) answered++;
      }
    }
    if (scope === 'listening-full' || scope === 'listening-part4') {
      for (const mono of test.listening.part4) {
        total += mono.questions.length;
        for (const q of mono.questions) {
          if (answers.part4[q.id]) answered++;
        }
      }
    }
    return { answeredCount: answered, totalCount: total };
  }, [test, scope, answers]);

  // Tự động lưu đáp án, số lượt nghe đã dùng, vị trí câu và cờ
  useEffect(() => {
    if (!onProgressSnapshot || submittedRef.current) return;
    onProgressSnapshot({
      currentStepIndex,
      remainingSeconds: remainingRef.current,
      flaggedIds: Array.from(flaggedIds),
      answeredCount,
      totalCount,
      listeningAnswers: answers,
      listeningPlaysUsed: playsUsedMap,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, playsUsedMap, currentStepIndex, flaggedIds, answeredCount, totalCount]);

  // Lưu định kỳ thời gian còn lại mỗi 5 giây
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
        listeningAnswers: answers,
        listeningPlaysUsed: playsUsedMap,
      });
    }, 5000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, playsUsedMap, currentStepIndex, flaggedIds, answeredCount, totalCount]);

  // Danh sách Question Navigator
  const navigatorItems: NavigatorItem[] = useMemo(() => {
    const items: NavigatorItem[] = [];
    const findStep = (pred: (s: ListeningStep) => boolean) =>
      Math.max(0, steps.findIndex(pred));

    if (scope === 'listening-full' || scope === 'listening-part1') {
      test.listening.part1.forEach((q, idx) => {
        items.push({
          id: q.id,
          label: `${q.number}`,
          groupTitle: 'Part 1: Short Messages (Q1–13)',
          answered: Boolean(answers.part1[q.id]),
          flagged: flaggedIds.has(q.id),
          isCurrent: currentStep?.kind === 'part1' && currentStep.qIndex === idx,
          onSelect: () => setCurrentStepIndex(idx),
        });
      });
    }

    if (scope === 'listening-full' || scope === 'listening-part2') {
      const stepIdx = findStep((s) => s.kind === 'part2');
      test.listening.part2.speakers.forEach((spk) => {
        items.push({
          id: `l2-${spk.id}`,
          label: `${spk.number}`,
          groupTitle: 'Part 2: 4 Speakers Matching (Q14–17)',
          answered: Boolean(answers.part2[spk.id]),
          flagged: flaggedIds.has('listening-part2') || flaggedIds.has(`l2-${spk.id}`),
          isCurrent: currentStep?.kind === 'part2',
          onSelect: () => setCurrentStepIndex(stepIdx),
        });
      });
    }

    if (scope === 'listening-full' || scope === 'listening-part3') {
      const stepIdx = findStep((s) => s.kind === 'part3');
      test.listening.part3.statements.forEach((st) => {
        items.push({
          id: st.id,
          label: `${st.number}`,
          groupTitle: 'Part 3: Man / Woman / Both (Q18–21)',
          answered: Boolean(answers.part3[st.id]),
          flagged: flaggedIds.has(st.id) || flaggedIds.has('listening-part3'),
          isCurrent: currentStep?.kind === 'part3',
          onSelect: () => setCurrentStepIndex(stepIdx),
        });
      });
    }

    if (scope === 'listening-full' || scope === 'listening-part4') {
      test.listening.part4.forEach((mono, mIdx) => {
        const stepIdx = findStep((s) => s.kind === 'part4' && s.monoIndex === mIdx);
        mono.questions.forEach((q) => {
          items.push({
            id: q.id,
            label: `${q.number}`,
            groupTitle: `Part 4: ${mono.label}`,
            answered: Boolean(answers.part4[q.id]),
            flagged: flaggedIds.has(q.id) || flaggedIds.has(mono.id),
            isCurrent: currentStep?.kind === 'part4' && currentStep.monoIndex === mIdx,
            onSelect: () => setCurrentStepIndex(stepIdx),
          });
        });
      });
    }

    return items;
  }, [test, scope, answers, flaggedIds, steps, currentStep]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <ExamHeader
        sectionTitle="Listening — Aptis ESOL General"
        subLabel={`${test.code} • ${currentStep?.label ?? ''}`}
        mode={mode}
        remainingSeconds={remainingSeconds}
        answeredCount={answeredCount}
        totalCount={totalCount}
        flaggedCount={flaggedIds.size}
        onOpenNavigator={() => setIsNavigatorOpen(true)}
        onRequestFinish={() => setIsConfirmOpen(true)}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
        {/* ==================== LISTENING PART 1 (Q1–13) ==================== */}
        {currentStep?.kind === 'part1' && (() => {
          const q = test.listening.part1[currentStep.qIndex];
          const chosen = answers.part1[q.id];

          return (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                    Listening Part 1 — Information Recognition
                  </span>
                  <h2 className="text-lg font-bold text-[#0F2537]">
                    Question {q.number} of 13 — {q.contextTitle}
                  </h2>
                </div>
                <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-semibold text-slate-700">
                  Choose A, B, or C
                </span>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <SpeechAudioPlayer
                  audioId={q.id}
                  label={`Recording ${q.number} — ${q.contextTitle}`}
                  lines={q.script}
                  mode={mode}
                  playsUsed={playsUsedMap[q.id] ?? 0}
                  onConsumePlay={handleConsumePlay}
                  canShowTranscriptInPractice={Boolean(chosen)}
                />

                <p className="text-base font-bold text-[#0F2537] sm:text-lg">
                  {q.questionText}
                </p>

                <div className="space-y-3" role="radiogroup">
                  {(['A', 'B', 'C'] as const).map((key) => {
                    const isSelected = chosen === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            part1: { ...prev.part1, [q.id]: key },
                          }))
                        }
                        className={`flex w-full items-center gap-4 rounded-xl border-2 px-5 py-4 text-left transition ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-blue-50/70 shadow-sm'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                            isSelected
                              ? 'bg-[#1D4ED8] text-white'
                              : 'border border-slate-300 bg-slate-100 text-slate-700'
                          }`}
                        >
                          {key}
                        </span>
                        <span className="text-sm font-medium text-slate-900 sm:text-base">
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

        {/* ==================== LISTENING PART 2 (4 SPEAKERS / 6 OPTIONS) ==================== */}
        {currentStep?.kind === 'part2' && (() => {
          const p2 = test.listening.part2;
          const optionCounts: Record<string, number> = {};
          for (const spk of p2.speakers) {
            const val = answers.part2[spk.id];
            if (val) optionCounts[val] = (optionCounts[val] || 0) + 1;
          }

          return (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Listening Part 2 — Information Matching (Questions 14–17)
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">{p2.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{p2.instructionEn}</p>
              </div>

              <div className="space-y-5 p-6">
                {/* 6 lựa chọn cho sẵn */}
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0F2537]">
                    6 Statements (4 used, 2 extra distractors)
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-800 md:grid-cols-2">
                    {p2.options.map((opt, i) => {
                      const used = Boolean(optionCounts[opt.id]);
                      return (
                        <div
                          key={opt.id}
                          className={`rounded px-2.5 py-1.5 font-medium ${
                            used
                              ? 'bg-blue-100 text-blue-900 line-through opacity-75'
                              : 'bg-white text-slate-800'
                          }`}
                        >
                          <strong>{String.fromCharCode(65 + i)}.</strong> {opt.label}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4 Speaker cards */}
                <div className="space-y-4">
                  {p2.speakers.map((spk) => {
                    const chosen = answers.part2[spk.id] ?? '';
                    const isDup = Boolean(chosen && optionCounts[chosen] > 1);
                    const audioId = `l2-${spk.id}`;

                    return (
                      <div
                        key={spk.id}
                        className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                      >
                        <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0F2537] text-xs font-bold text-white">
                              {spk.id}
                            </span>
                            <div>
                              <h3 className="text-sm font-bold text-[#0F2537]">
                                {spk.name} (Question {spk.number})
                              </h3>
                              <p className="text-xs text-slate-500">
                                Giọng đọc: {spk.gender === 'female' ? 'Nữ (en-GB)' : 'Nam (en-GB)'}
                              </p>
                            </div>
                          </div>

                          <select
                            aria-label={`Match statement for ${spk.name}`}
                            value={chosen}
                            onChange={(e) =>
                              setAnswers((prev) => ({
                                ...prev,
                                part2: { ...prev.part2, [spk.id]: e.target.value },
                              }))
                            }
                            className={`rounded-lg border px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:w-[340px] ${
                              isDup
                                ? 'border-amber-400 bg-amber-50 text-amber-900'
                                : chosen
                                  ? 'border-[#1D4ED8] bg-blue-50/50 text-[#0F2537]'
                                  : 'border-slate-300 bg-slate-50 text-slate-700'
                            }`}
                          >
                            <option value="">— Chọn nhận định phù hợp —</option>
                            {p2.options.map((opt, idx) => (
                              <option key={opt.id} value={opt.id}>
                                {String.fromCharCode(65 + idx)}. {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {isDup && (
                          <p className="mb-2 inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                            <AlertCircle className="h-3.5 w-3.5" />
                            Nhận định này đang được chọn cho nhiều hơn một người nói.
                          </p>
                        )}

                        <SpeechAudioPlayer
                          audioId={audioId}
                          label={`${spk.name} Audio`}
                          lines={spk.script}
                          mode={mode}
                          playsUsed={playsUsedMap[audioId] ?? 0}
                          onConsumePlay={handleConsumePlay}
                          canShowTranscriptInPractice={Boolean(chosen)}
                          compact
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {/* ==================== LISTENING PART 3 (MAN / WOMAN / BOTH) ==================== */}
        {currentStep?.kind === 'part3' && (() => {
          const p3 = test.listening.part3;
          const allAnswered = p3.statements.every((st) => Boolean(answers.part3[st.id]));

          return (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Listening Part 3 — Opinion Matching (Questions 18–21)
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">{p3.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{p3.instructionEn}</p>
              </div>

              <div className="space-y-6 p-6">
                <SpeechAudioPlayer
                  audioId="listening-part3-dialogue"
                  label="Dialogue: Man & Woman"
                  lines={p3.script}
                  mode={mode}
                  playsUsed={playsUsedMap['listening-part3-dialogue'] ?? 0}
                  onConsumePlay={handleConsumePlay}
                  canShowTranscriptInPractice={allAnswered}
                />

                <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
                  {p3.statements.map((st) => {
                    const chosen = answers.part3[st.id];
                    const isFlagged = flaggedIds.has(st.id);

                    return (
                      <div
                        key={st.id}
                        className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0F2537] text-xs font-bold text-white">
                            {st.number}
                          </span>
                          <p className="text-sm font-medium leading-relaxed text-slate-900">
                            {st.statement}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {(['Man', 'Woman', 'Both'] as const).map((opt) => {
                            const selected = chosen === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    part3: { ...prev.part3, [st.id]: opt },
                                  }))
                                }
                                className={`rounded-lg border px-3.5 py-2 text-xs font-bold transition ${
                                  selected
                                    ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}

                          <button
                            type="button"
                            onClick={() => toggleFlag(st.id)}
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
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

        {/* ==================== LISTENING PART 4 (2 MONOLOGUES x 2 QUESTIONS) ==================== */}
        {currentStep?.kind === 'part4' && (() => {
          const mono = test.listening.part4[currentStep.monoIndex];
          const allAnswered = mono.questions.every((q) => Boolean(answers.part4[q.id]));

          return (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Listening Part 4 — {mono.label} (2 Questions)
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">{mono.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{mono.instructionEn}</p>
              </div>

              <div className="space-y-6 p-6">
                <SpeechAudioPlayer
                  audioId={mono.id}
                  label={`${mono.label} — ${mono.title}`}
                  lines={mono.script}
                  mode={mode}
                  playsUsed={playsUsedMap[mono.id] ?? 0}
                  onConsumePlay={handleConsumePlay}
                  canShowTranscriptInPractice={allAnswered}
                />

                <div className="space-y-5">
                  {mono.questions.map((q) => {
                    const chosen = answers.part4[q.id];
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/50 p-5"
                      >
                        <div className="mb-3 flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0F2537] text-xs font-bold text-white">
                            {q.number}
                          </span>
                          <p className="text-sm font-bold text-[#0F2537] sm:text-base">
                            {q.questionText}
                          </p>
                        </div>

                        <div className="space-y-2.5">
                          {(['A', 'B', 'C'] as const).map((key) => {
                            const selected = chosen === key;
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    part4: { ...prev.part4, [q.id]: key },
                                  }))
                                }
                                className={`flex w-full items-center gap-3 rounded-lg border-2 px-4 py-3 text-left text-sm transition ${
                                  selected
                                    ? 'border-[#1D4ED8] bg-blue-50/70 font-semibold text-[#0F2537]'
                                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                                }`}
                              >
                                <span
                                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                                    selected
                                      ? 'bg-[#1D4ED8] text-white'
                                      : 'bg-slate-100 text-slate-700'
                                  }`}
                                >
                                  {key}
                                </span>
                                <span>{q.options[key]}</span>
                              </button>
                            );
                          })}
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
        title="Listening — 4 Parts (25 câu)"
        items={navigatorItems}
        onClose={() => setIsNavigatorOpen(false)}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        title="Xác nhận nộp phần Listening?"
        description={
          mode === 'exam'
            ? 'Sau khi nộp phần Listening, bạn sẽ chuyển sang màn hình hướng dẫn của phần Writing.'
            : 'Hệ thống sẽ chấm điểm tự động và mở khóa toàn bộ Audio Transcript, dịch tiếng Việt và giải thích chi tiết.'
        }
        answeredCount={answeredCount}
        totalCount={totalCount}
        flaggedCount={flaggedIds.size}
        confirmLabel={mode === 'exam' ? 'Nộp Listening & Tiếp tục' : 'Nộp bài & Xem giải thích'}
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          submitSection();
        }}
      />
    </div>
  );
};

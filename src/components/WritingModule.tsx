import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Mail,
  MessageSquare,
  Save,
  Trash2,
} from 'lucide-react';
import {
  AptisTest,
  ExamMode,
  WritingAnswers,
  WritingSubmissionSummary,
} from '../types/aptis';
import {
  buildWritingSummary,
  countWords,
  createInitialWritingAnswers,
} from '../utils/scoring';
import {
  clearWritingDraft,
  getWritingDraft,
  saveWritingDraft,
} from '../utils/storage';
import { InProgressSession } from '../utils/progressStorage';
import { ConfirmModal } from './ConfirmModal';
import { ExamFooter } from './ExamFooter';
import { ExamHeader } from './ExamHeader';
import { NavigatorItem, QuestionNavigator } from './QuestionNavigator';

interface WritingModuleProps {
  test: AptisTest;
  mode: ExamMode;
  scope:
    | 'writing-full'
    | 'writing-part1'
    | 'writing-part2'
    | 'writing-part3'
    | 'writing-part4';
  timeLimitSeconds: number | null;
  initialSession?: InProgressSession | null;
  onProgressSnapshot?: (patch: Partial<InProgressSession>) => void;
  onComplete: (summary: WritingSubmissionSummary) => void;
}

type WritingStep = {
  kind: 'part1' | 'part2' | 'part3' | 'part4';
  id: string;
  label: string;
};

function getWordBadgeStyle(count: number, min: number, max: number) {
  if (count === 0) {
    return {
      borderClass: 'border-slate-300 focus:border-[#1D4ED8]',
      badgeClass: 'bg-slate-100 text-slate-600',
      warning: null as string | null,
    };
  }
  if (count > max) {
    return {
      borderClass: 'border-amber-500 bg-amber-50/40 focus:border-amber-600',
      badgeClass: 'bg-amber-100 text-amber-900 ring-1 ring-amber-400',
      warning: `Vượt quá giới hạn tối đa ${max} từ (${count - max} từ dư).`,
    };
  }
  if (count < min) {
    return {
      borderClass: 'border-blue-300 focus:border-[#1D4ED8]',
      badgeClass: 'bg-blue-50 text-[#1D4ED8]',
      warning: `Cần viết thêm ít nhất ${min - count} từ để đạt mốc ${min}–${max} từ.`,
    };
  }
  return {
    borderClass: 'border-emerald-500 bg-emerald-50/20 focus:border-emerald-600',
    badgeClass: 'bg-emerald-100 text-emerald-800',
    warning: null as string | null,
  };
}

export const WritingModule: React.FC<WritingModuleProps> = ({
  test,
  mode,
  scope,
  timeLimitSeconds,
  initialSession,
  onProgressSnapshot,
  onComplete,
}) => {
  const [restoredFromDraft, setRestoredFromDraft] = useState(false);
  const [answers, setAnswers] = useState<WritingAnswers>(() => {
    const base = createInitialWritingAnswers();
    if (initialSession?.writingAnswers) {
      const raw = initialSession.writingAnswers;
      return {
        part1: raw.part1 && typeof raw.part1 === 'object' ? raw.part1 : base.part1,
        part2: typeof raw.part2 === 'string' ? raw.part2 : base.part2,
        part3: raw.part3 && typeof raw.part3 === 'object' ? raw.part3 : base.part3,
        part4Informal: typeof raw.part4Informal === 'string' ? raw.part4Informal : base.part4Informal,
        part4Formal: typeof raw.part4Formal === 'string' ? raw.part4Formal : base.part4Formal,
      };
    }
    const draft = getWritingDraft(test.id);
    if (draft?.answers) {
      return draft.answers;
    }
    return base;
  });

  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() => {
    if (initialSession?.updatedAt) return initialSession.updatedAt;
    const draft = getWritingDraft(test.id);
    return draft?.savedAt ?? null;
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

  const answersRef = useRef<WritingAnswers>(answers);
  answersRef.current = answers;
  const remainingRef = useRef<number | null>(remainingSeconds);
  remainingRef.current = remainingSeconds;
  const countsRef = useRef<{ answeredCount: number; totalCount: number }>({
    answeredCount: 0,
    totalCount: 0,
  });
  const startTimeRef = useRef<number>(Date.now());
  const submittedRef = useRef<boolean>(false);

  // Kiểm tra xem có vừa khôi phục bản nháp không để hiện thông báo nhỏ
  useEffect(() => {
    const draft = getWritingDraft(test.id);
    if (initialSession?.writingAnswers || draft?.savedAt) {
      setRestoredFromDraft(true);
    }
  }, [test.id, initialSession]);

  // Tự động lưu nháp & phiên làm dở vào localStorage mỗi 5 giây
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (submittedRef.current) return;
      const savedIso = saveWritingDraft(test.id, answersRef.current);
      setLastSavedAt(savedIso);
      onProgressSnapshot?.({
        currentStepIndex,
        remainingSeconds: remainingRef.current,
        flaggedIds: Array.from(flaggedIds),
        answeredCount: countsRef.current.answeredCount,
        totalCount: countsRef.current.totalCount,
        writingAnswers: answersRef.current,
      });
    }, 5000);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [test.id, currentStepIndex, flaggedIds]);

  const steps: WritingStep[] = useMemo(() => {
    const list: WritingStep[] = [];
    if (scope === 'writing-full' || scope === 'writing-part1') {
      list.push({ kind: 'part1', id: 'writing-part1', label: 'Part 1: Word-level (5 câu)' });
    }
    if (scope === 'writing-full' || scope === 'writing-part2') {
      list.push({ kind: 'part2', id: 'writing-part2', label: 'Part 2: Form (20–30 từ)' });
    }
    if (scope === 'writing-full' || scope === 'writing-part3') {
      list.push({ kind: 'part3', id: 'writing-part3', label: 'Part 3: Chat Room (3 câu)' });
    }
    if (scope === 'writing-full' || scope === 'writing-part4') {
      list.push({ kind: 'part4', id: 'writing-part4', label: 'Part 4: 2 Emails' });
    }
    return list;
  }, [scope]);

  const safeStepIndex = Math.min(Math.max(0, currentStepIndex), Math.max(0, steps.length - 1));
  const currentStep = steps[safeStepIndex];

  const submitSection = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    clearWritingDraft(test.id);
    const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const summary = buildWritingSummary(test, answersRef.current, elapsed, scope);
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

  const handleResetDraft = () => {
    clearWritingDraft(test.id);
    setAnswers(createInitialWritingAnswers());
    setLastSavedAt(null);
    setRestoredFromDraft(false);
  };

  // Đếm tổng ô đã viết nội dung
  const { answeredCount, totalCount } = useMemo(() => {
    let answered = 0;
    let total = 0;
    if (scope === 'writing-full' || scope === 'writing-part1') {
      for (const item of test.writing.part1.items) {
        total++;
        if (countWords(answers.part1[item.id] ?? '') > 0) answered++;
      }
    }
    if (scope === 'writing-full' || scope === 'writing-part2') {
      total++;
      if (countWords(answers.part2) > 0) answered++;
    }
    if (scope === 'writing-full' || scope === 'writing-part3') {
      for (const item of test.writing.part3.items) {
        total++;
        if (countWords(answers.part3[item.id] ?? '') > 0) answered++;
      }
    }
    if (scope === 'writing-full' || scope === 'writing-part4') {
      total += 2;
      if (countWords(answers.part4Informal) > 0) answered++;
      if (countWords(answers.part4Formal) > 0) answered++;
    }
    return { answeredCount: answered, totalCount: total };
  }, [test, scope, answers]);
  countsRef.current = { answeredCount, totalCount };

  // Đồng bộ phiên làm dở khi chuyển Part hoặc gắn cờ
  useEffect(() => {
    if (!onProgressSnapshot || submittedRef.current) return;
    onProgressSnapshot({
      currentStepIndex,
      remainingSeconds: remainingRef.current,
      flaggedIds: Array.from(flaggedIds),
      answeredCount,
      totalCount,
      writingAnswers: answersRef.current,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStepIndex, flaggedIds, answeredCount, totalCount]);

  const navigatorItems: NavigatorItem[] = useMemo(() => {
    const items: NavigatorItem[] = [];
    const findIdx = (kind: WritingStep['kind']) =>
      Math.max(0, steps.findIndex((s) => s.kind === kind));

    if (scope === 'writing-full' || scope === 'writing-part1') {
      const idx = findIdx('part1');
      test.writing.part1.items.forEach((item) => {
        items.push({
          id: item.id,
          label: `1.${item.number}`,
          groupTitle: 'Part 1: Word-level (1–5 từ)',
          answered: countWords(answers.part1[item.id] ?? '') > 0,
          flagged: flaggedIds.has('writing-part1'),
          isCurrent: currentStep?.kind === 'part1',
          onSelect: () => setCurrentStepIndex(idx),
        });
      });
    }

    if (scope === 'writing-full' || scope === 'writing-part2') {
      const idx = findIdx('part2');
      items.push({
        id: 'w2',
        label: 'P2',
        groupTitle: 'Part 2: Form Registration (20–30 từ)',
        answered: countWords(answers.part2) > 0,
        flagged: flaggedIds.has('writing-part2'),
        isCurrent: currentStep?.kind === 'part2',
        onSelect: () => setCurrentStepIndex(idx),
      });
    }

    if (scope === 'writing-full' || scope === 'writing-part3') {
      const idx = findIdx('part3');
      test.writing.part3.items.forEach((item) => {
        items.push({
          id: item.id,
          label: `3.${item.number}`,
          groupTitle: 'Part 3: Chat Room (30–40 từ)',
          answered: countWords(answers.part3[item.id] ?? '') > 0,
          flagged: flaggedIds.has('writing-part3'),
          isCurrent: currentStep?.kind === 'part3',
          onSelect: () => setCurrentStepIndex(idx),
        });
      });
    }

    if (scope === 'writing-full' || scope === 'writing-part4') {
      const idx = findIdx('part4');
      items.push(
        {
          id: 'w4-inf',
          label: 'E1',
          groupTitle: 'Part 4: Two Emails',
          answered: countWords(answers.part4Informal) > 0,
          flagged: flaggedIds.has('writing-part4'),
          isCurrent: currentStep?.kind === 'part4',
          onSelect: () => setCurrentStepIndex(idx),
        },
        {
          id: 'w4-frm',
          label: 'E2',
          groupTitle: 'Part 4: Two Emails',
          answered: countWords(answers.part4Formal) > 0,
          flagged: flaggedIds.has('writing-part4'),
          isCurrent: currentStep?.kind === 'part4',
          onSelect: () => setCurrentStepIndex(idx),
        },
      );
    }

    return items;
  }, [test, scope, answers, flaggedIds, steps, currentStep]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <ExamHeader
        sectionTitle={`Writing — ${test.writing.clubName}`}
        subLabel={`${test.code} • ${currentStep?.label ?? ''}`}
        mode={mode}
        remainingSeconds={remainingSeconds}
        answeredCount={answeredCount}
        totalCount={totalCount}
        flaggedCount={flaggedIds.size}
        onOpenNavigator={() => setIsNavigatorOpen(true)}
        onRequestFinish={() => setIsConfirmOpen(true)}
      />

      {/* Thanh trạng thái tự động lưu nháp mỗi 5 giây */}
      <div className="border-b border-slate-200 bg-white px-4 py-2 text-xs text-slate-600 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Save className="h-3.5 w-3.5 text-emerald-600" />
            <span>
              {lastSavedAt
                ? `Đã tự động lưu nháp lúc ${new Date(lastSavedAt).toLocaleTimeString('vi-VN')} (lưu mỗi 5 giây)`
                : 'Tự động lưu nháp vào trình duyệt mỗi 5 giây...'}
            </span>
            {restoredFromDraft && (
              <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                Đã khôi phục bản nháp trước đó
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleResetDraft}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Xóa toàn bộ bài viết</span>
          </button>
        </div>
      </div>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
        {/* ==================== WRITING PART 1 (1–5 WORDS) ==================== */}
        {currentStep?.kind === 'part1' && (
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                {test.writing.clubName}
              </span>
              <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">
                {test.writing.part1.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {test.writing.part1.instructionEn}
              </p>
            </div>

            <div className="divide-y divide-slate-200 p-6">
              {test.writing.part1.items.map((item) => {
                const val = answers.part1[item.id] ?? '';
                const wc = countWords(val);
                const status = getWordBadgeStyle(wc, item.minWords, item.maxWords);

                return (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor={item.id}
                        className="text-sm font-bold text-[#0F2537]"
                      >
                        {item.number}. {item.prompt}
                      </label>
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${status.badgeClass}`}
                      >
                        Words: {wc} / {item.minWords}–{item.maxWords} words
                      </span>
                    </div>

                    <input
                      id={item.id}
                      type="text"
                      value={val}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          part1: { ...prev.part1, [item.id]: e.target.value },
                        }))
                      }
                      placeholder="Nhập câu trả lời ngắn (1–5 từ)..."
                      className={`w-full rounded-lg border-2 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none ${status.borderClass}`}
                    />

                    {wc > item.maxWords && (
                      <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {status.warning}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== WRITING PART 2 (20–30 WORDS) ==================== */}
        {currentStep?.kind === 'part2' && (() => {
          const p2 = test.writing.part2;
          const wc = countWords(answers.part2);
          const status = getWordBadgeStyle(wc, p2.minWords, p2.maxWords);

          return (
            <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  {test.writing.clubName} — Membership Application
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">{p2.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{p2.instructionEn}</p>
              </div>

              <div className="space-y-4 p-6">
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-sm font-medium leading-relaxed text-[#0F2537]">
                  {p2.prompt}
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Viết câu hoàn chỉnh vào khung bên dưới:
                    </span>
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-bold ${status.badgeClass}`}
                    >
                      Words: {wc} / {p2.minWords}–{p2.maxWords} words
                    </span>
                  </div>

                  <textarea
                    rows={5}
                    value={answers.part2}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, part2: e.target.value }))
                    }
                    placeholder="Write your response in 20–30 words..."
                    className={`w-full rounded-xl border-2 p-4 text-sm leading-relaxed text-slate-900 focus:outline-none ${status.borderClass}`}
                  />

                  {status.warning && (
                    <p
                      className={`mt-1.5 inline-flex items-center gap-1 text-xs font-semibold ${
                        wc > p2.maxWords ? 'text-amber-700' : 'text-[#1D4ED8]'
                      }`}
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {status.warning}
                    </p>
                  )}
                  {wc >= p2.minWords && wc <= p2.maxWords && (
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Số từ đang nằm trong khoảng chuẩn ({p2.minWords}–{p2.maxWords} từ).
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* ==================== WRITING PART 3 (CHAT ROOM — 30–40 WORDS x 3) ==================== */}
        {currentStep?.kind === 'part3' && (
          <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-[#0F2537] px-6 py-4 text-white">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-300" />
                <div>
                  <h2 className="text-base font-bold">
                    {test.writing.clubName} — Online Members’ Chat Room
                  </h2>
                  <p className="text-xs text-slate-300">
                    {test.writing.part3.instructionEn}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 bg-slate-50/70 p-6">
              {test.writing.part3.items.map((item) => {
                const val = answers.part3[item.id] ?? '';
                const wc = countWords(val);
                const status = getWordBadgeStyle(wc, item.minWords, item.maxWords);

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    {/* Tin nhắn của thành viên CLB */}
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F2537] text-xs font-bold text-white">
                        {item.avatarInitials}
                      </div>
                      <div className="flex-1 rounded-2xl rounded-tl-none bg-slate-100 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#0F2537]">
                            {item.memberName}
                          </span>
                          <span className="text-[11px] text-slate-500">
                            {item.memberRole}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-slate-800">
                          {item.question}
                        </p>
                      </div>
                    </div>

                    {/* Ô trả lời của thí sinh */}
                    <div className="mt-4 pl-0 sm:pl-13">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1D4ED8]">
                          Your reply to {item.memberName}:
                        </span>
                        <span
                          className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${status.badgeClass}`}
                        >
                          Words: {wc} / {item.minWords}–{item.maxWords} words
                        </span>
                      </div>

                      <textarea
                        rows={4}
                        value={val}
                        onChange={(e) =>
                          setAnswers((prev) => ({
                            ...prev,
                            part3: { ...prev.part3, [item.id]: e.target.value },
                          }))
                        }
                        placeholder={`Reply to ${item.memberName} (30–40 words)...`}
                        className={`w-full rounded-xl border-2 p-3.5 text-sm leading-relaxed text-slate-900 focus:outline-none ${status.borderClass}`}
                      />

                      {status.warning && (
                        <p
                          className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${
                            wc > item.maxWords ? 'text-amber-700' : 'text-[#1D4ED8]'
                          }`}
                        >
                          <AlertTriangle className="h-3.5 w-3.5" />
                          {status.warning}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== WRITING PART 4 (INFORMAL & FORMAL EMAILS) ==================== */}
        {currentStep?.kind === 'part4' && (() => {
          const p4 = test.writing.part4;
          const infWc = countWords(answers.part4Informal);
          const infStatus = getWordBadgeStyle(
            infWc,
            p4.informalEmail.minWords,
            p4.informalEmail.maxWords,
          );
          const frmWc = countWords(answers.part4Formal);
          const frmStatus = getWordBadgeStyle(
            frmWc,
            p4.formalEmail.minWords,
            p4.formalEmail.maxWords,
          );

          return (
            <div className="space-y-6">
              {/* Thông báo gốc của CLB */}
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-200 bg-[#0F2537] px-6 py-3.5 text-white">
                  <Mail className="h-4 w-4 text-blue-300" />
                  <h2 className="text-sm font-bold">{p4.clubNoticeTitle}</h2>
                </div>
                <div className="whitespace-pre-line bg-slate-50/80 p-5 text-sm leading-relaxed text-slate-800">
                  {p4.clubNoticeBody}
                </div>
              </div>

              {/* 2 khung soạn thảo Email: Informal (40-50) & Formal (120-150) */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* EMAIL 1: INFORMAL */}
                <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="border-b border-slate-200 bg-blue-50/70 px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-blue-100 px-2 py-0.5 text-[11px] font-bold uppercase text-[#1D4ED8]">
                        Informal Email
                      </span>
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${infStatus.badgeClass}`}
                      >
                        Words: {infWc} / {p4.informalEmail.minWords}–{p4.informalEmail.maxWords} words
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#0F2537]">
                      {p4.informalEmail.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {p4.informalEmail.recipientLabel}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">
                      {p4.informalEmail.instructionEn}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <textarea
                      rows={9}
                      value={answers.part4Informal}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          part4Informal: e.target.value,
                        }))
                      }
                      placeholder="Hi Sam,&#10;&#10;Write your informal email here (40–50 words)..."
                      className={`w-full flex-1 rounded-xl border-2 p-4 text-sm leading-relaxed text-slate-900 focus:outline-none ${infStatus.borderClass}`}
                    />
                    {infStatus.warning && (
                      <p
                        className={`mt-2 inline-flex items-center gap-1 text-xs font-semibold ${
                          infWc > p4.informalEmail.maxWords
                            ? 'text-amber-700'
                            : 'text-[#1D4ED8]'
                        }`}
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {infStatus.warning}
                      </p>
                    )}
                  </div>
                </div>

                {/* EMAIL 2: FORMAL */}
                <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="border-b border-slate-200 bg-slate-100 px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-[#0F2537] px-2 py-0.5 text-[11px] font-bold uppercase text-white">
                        Formal Email
                      </span>
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${frmStatus.badgeClass}`}
                      >
                        Words: {frmWc} / {p4.formalEmail.minWords}–{p4.formalEmail.maxWords} words
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#0F2537]">
                      {p4.formalEmail.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {p4.formalEmail.recipientLabel}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">
                      {p4.formalEmail.instructionEn}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <textarea
                      rows={9}
                      value={answers.part4Formal}
                      onChange={(e) =>
                        setAnswers((prev) => ({
                          ...prev,
                          part4Formal: e.target.value,
                        }))
                      }
                      placeholder="Dear Mr. Reed,&#10;&#10;Write your formal email here (120–150 words)..."
                      className={`w-full flex-1 rounded-xl border-2 p-4 text-sm leading-relaxed text-slate-900 focus:outline-none ${frmStatus.borderClass}`}
                    />
                    {frmStatus.warning && (
                      <p
                        className={`mt-2 inline-flex items-center gap-1 text-xs font-semibold ${
                          frmWc > p4.formalEmail.maxWords
                            ? 'text-amber-700'
                            : 'text-[#1D4ED8]'
                        }`}
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                        {frmStatus.warning}
                      </p>
                    )}
                  </div>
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
        title="Writing — 4 Parts"
        items={navigatorItems}
        onClose={() => setIsNavigatorOpen(false)}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        title="Xác nhận nộp phần Writing?"
        description="Sau khi nộp bài, bạn sẽ xem lại toàn bộ bài viết của mình kèm bài mẫu chuẩn Band B1 & B2, mẹo cải thiện điểm và tùy chọn chấm bằng Gemini AI."
        answeredCount={answeredCount}
        totalCount={totalCount}
        flaggedCount={flaggedIds.size}
        confirmLabel="Nộp Writing & Xem bài mẫu"
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          submitSection();
        }}
      />
    </div>
  );
};

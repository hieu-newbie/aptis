import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Flame,
  Headphones,
  History,
  LayoutGrid,
  Mic,
  PenTool,
  Play,
  RotateCcw,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { isBuiltinTest } from '../data/tests';
import {
  SkillProgressStat,
  TestProgressStat,
  TrendPoint,
  WeakSpotRecommendation,
} from '../hooks/useStudyProgress';
import {
  AptisTest,
  AttemptHistoryRecord,
  PracticeScope,
  SkillKey,
  WrongAnswerItem,
} from '../types/aptis';
import { InProgressSession, StudyProgressMeta } from '../utils/progressStorage';
import { formatTimeMMSS } from '../utils/scoring';
import { ProgressDashboard } from './ProgressDashboard';

interface HomeScreenProps {
  tests: AptisTest[];
  selectedTestId: string;
  onSelectTest: (id: string) => void;
  hasApiKey: boolean;
  onOpenSettings: () => void;
  wrongBank: WrongAnswerItem[];
  onMarkWrongMastered: (key: string) => void;
  onClearWrongBank: () => void;
  history: AttemptHistoryRecord[];
  onReviewHistoryRecord: (record: AttemptHistoryRecord) => void;
  onClearHistory: () => void;
  onStartExamMode: (testId?: string) => void;
  onStartPracticeScope: (scope: PracticeScope, useTimer: boolean, testId?: string) => void;
  inProgressSession: InProgressSession | null;
  onResumeSession: (session: InProgressSession) => void;
  onDiscardInProgress: () => void;
  progressMeta: StudyProgressMeta;
  skillStats: SkillProgressStat[];
  testStats: TestProgressStat[];
  trendPoints: TrendPoint[];
  recommendations: WeakSpotRecommendation[];
}

type HomeTab = 'exams' | 'progress' | 'mistakes';
type WrongSkillFilter = 'all' | 'core' | 'reading' | 'listening';

const SKILL_BADGE_META: { key: SkillKey; short: string }[] = [
  { key: 'core', short: 'Core' },
  { key: 'reading', short: 'Read' },
  { key: 'listening', short: 'List' },
  { key: 'writing', short: 'Writ' },
  { key: 'speaking', short: 'Spk' },
];

const SKILL_DISPLAY_VI: Record<SkillKey, string> = {
  core: 'Core',
  reading: 'Reading',
  listening: 'Listening',
  writing: 'Writing',
  speaking: 'Speaking',
};

const PRACTICE_SKILL_TABS: { key: SkillKey; label: string; icon: React.ReactNode }[] = [
  { key: 'core', label: 'Core', icon: <FileText className="h-3.5 w-3.5" /> },
  { key: 'reading', label: 'Reading', icon: <BookOpen className="h-3.5 w-3.5" /> },
  { key: 'listening', label: 'Listening', icon: <Headphones className="h-3.5 w-3.5" /> },
  { key: 'writing', label: 'Writing', icon: <PenTool className="h-3.5 w-3.5" /> },
  { key: 'speaking', label: 'Speaking', icon: <Mic className="h-3.5 w-3.5" /> },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  tests,
  selectedTestId,
  onSelectTest,
  hasApiKey,
  onOpenSettings,
  wrongBank,
  onMarkWrongMastered,
  onClearWrongBank,
  history,
  onReviewHistoryRecord,
  onClearHistory,
  onStartExamMode,
  onStartPracticeScope,
  inProgressSession,
  onResumeSession,
  onDiscardInProgress,
  progressMeta,
  skillStats,
  testStats,
  trendPoints,
  recommendations,
}) => {
  const [activeTab, setActiveTab] = useState<HomeTab>('exams');
  const [practiceOpenTestId, setPracticeOpenTestId] = useState<string | null>(null);
  const [activePracticeSkill, setActivePracticeSkill] = useState<SkillKey>('core');
  const [practiceUseTimer, setPracticeUseTimer] = useState<boolean>(true);
  const [wrongFilter, setWrongFilter] = useState<WrongSkillFilter>('all');
  const [revealedWrongKeys, setRevealedWrongKeys] = useState<Record<string, boolean>>({});
  const practicePanelRef = useRef<HTMLDivElement | null>(null);

  const practiceTest =
    tests.find((t) => t.id === (practiceOpenTestId ?? selectedTestId)) ?? tests[0];

  const testStatsById = useMemo(() => {
    const map: Record<string, TestProgressStat> = {};
    for (const ts of testStats) {
      map[ts.testId] = ts;
    }
    return map;
  }, [testStats]);

  const attemptsByTestId = useMemo(() => {
    const map: Record<string, number> = {};
    for (const rec of history) {
      map[rec.testId] = (map[rec.testId] ?? 0) + 1;
    }
    return map;
  }, [history]);

  const completedTestsCount = useMemo(
    () => testStats.filter((t) => t.completedSkillsCount > 0).length,
    [testStats],
  );

  const practiceItemsBySkill: Record<
    SkillKey,
    {
      scope: PracticeScope;
      title: string;
      subtitle: string;
      questionsLabel: string;
      timeLabel: string;
    }[]
  > = {
    core: [
      {
        scope: 'core-full',
        title: 'Core — Toàn phần',
        subtitle: '25 câu ngữ pháp + 25 câu từ vựng',
        questionsLabel: '50 câu',
        timeLabel: '25 phút',
      },
      {
        scope: 'core-part1',
        title: 'Phần 1: Ngữ pháp',
        subtitle: 'Trắc nghiệm 3 lựa chọn A, B, C',
        questionsLabel: '25 câu',
        timeLabel: '12 phút',
      },
      {
        scope: 'core-part2',
        title: 'Phần 2: Từ vựng',
        subtitle: '5 nhóm chọn từ đồng nghĩa, định nghĩa, collocation',
        questionsLabel: '25 câu',
        timeLabel: '13 phút',
      },
    ],
    reading: [
      {
        scope: 'reading-full',
        title: 'Reading — Toàn phần',
        subtitle: 'Đủ 4 phần đọc hiểu chuẩn Aptis ESOL',
        questionsLabel: '29 câu',
        timeLabel: '35 phút',
      },
      {
        scope: 'reading-part1',
        title: 'Phần 1: Điền từ vào email',
        subtitle: 'Chọn 1 trong 3 từ cho 5 chỗ trống',
        questionsLabel: '5 câu',
        timeLabel: '6 phút',
      },
      {
        scope: 'reading-part2',
        title: 'Phần 2: Sắp xếp đoạn văn',
        subtitle: 'Kéo thả hoặc chọn thứ tự 2 đoạn văn ngắn',
        questionsLabel: '10 câu',
        timeLabel: '10 phút',
      },
      {
        scope: 'reading-part3',
        title: 'Phần 3: Khớp quan điểm',
        subtitle: 'Đọc 4 ý kiến và trả lời 7 câu hỏi',
        questionsLabel: '7 câu',
        timeLabel: '9 phút',
      },
      {
        scope: 'reading-part4',
        title: 'Phần 4: Ghép tiêu đề đoạn văn',
        subtitle: 'Ghép 7 đoạn văn với 8 tiêu đề',
        questionsLabel: '7 câu',
        timeLabel: '10 phút',
      },
    ],
    listening: [
      {
        scope: 'listening-full',
        title: 'Listening — Toàn phần',
        subtitle: 'Đủ 4 phần nghe giọng Anh-Anh kèm transcript',
        questionsLabel: '25 câu',
        timeLabel: '40 phút',
      },
      {
        scope: 'listening-part1',
        title: 'Phần 1: Tin nhắn ngắn',
        subtitle: '13 đoạn hội thoại và thông báo độc lập',
        questionsLabel: '13 câu',
        timeLabel: '15 phút',
      },
      {
        scope: 'listening-part2',
        title: 'Phần 2: 4 người nói',
        subtitle: 'Ghép 4 người nói với 6 nhận định',
        questionsLabel: '4 câu',
        timeLabel: '8 phút',
      },
      {
        scope: 'listening-part3',
        title: 'Phần 3: Quan điểm Nam / Nữ',
        subtitle: 'Xác định 4 quan điểm trong hội thoại',
        questionsLabel: '4 câu',
        timeLabel: '8 phút',
      },
      {
        scope: 'listening-part4',
        title: 'Phần 4: Bài độc thoại',
        subtitle: '2 bài độc thoại dài về thái độ và hàm ý',
        questionsLabel: '4 câu',
        timeLabel: '10 phút',
      },
    ],
    writing: [
      {
        scope: 'writing-full',
        title: `Writing — ${practiceTest.writing.clubName}`,
        subtitle: 'Trọn bộ 4 phần viết, tự lưu nháp và chấm AI',
        questionsLabel: '4 phần',
        timeLabel: '50 phút',
      },
      {
        scope: 'writing-part1',
        title: 'Phần 1: Trả lời ngắn',
        subtitle: '5 câu hỏi cá nhân (1–5 từ mỗi câu)',
        questionsLabel: '5 câu',
        timeLabel: '5 phút',
      },
      {
        scope: 'writing-part2',
        title: 'Phần 2: Biểu mẫu câu lạc bộ',
        subtitle: 'Viết đoạn ngắn 20–30 từ',
        questionsLabel: '1 câu',
        timeLabel: '7 phút',
      },
      {
        scope: 'writing-part3',
        title: 'Phần 3: Phòng chat câu lạc bộ',
        subtitle: 'Trả lời 3 thành viên (30–40 từ mỗi câu)',
        questionsLabel: '3 câu',
        timeLabel: '12 phút',
      },
      {
        scope: 'writing-part4',
        title: 'Phần 4: Hai email',
        subtitle: 'Email thân mật (40–50 từ) và trang trọng (120–150 từ)',
        questionsLabel: '2 email',
        timeLabel: '26 phút',
      },
    ],
    speaking: [
      {
        scope: 'speaking-full',
        title: 'Speaking — Toàn phần',
        subtitle: 'Kiểm tra micro, thu âm tự động và chấm AI',
        questionsLabel: '10 lượt',
        timeLabel: '~12 phút',
      },
      {
        scope: 'speaking-part1',
        title: 'Phần 1: Câu hỏi cá nhân',
        subtitle: '3 câu hỏi ngắn — 30 giây mỗi câu',
        questionsLabel: '3 câu',
        timeLabel: '30s/câu',
      },
      {
        scope: 'speaking-part2',
        title: 'Phần 2: Mô tả tranh',
        subtitle: '1 tranh minh họa + 3 câu hỏi — 45 giây mỗi câu',
        questionsLabel: '3 câu',
        timeLabel: '45s/câu',
      },
      {
        scope: 'speaking-part3',
        title: 'Phần 3: So sánh 2 tranh',
        subtitle: '2 tranh đối chiếu + 3 câu hỏi — 45 giây mỗi câu',
        questionsLabel: '3 câu',
        timeLabel: '45s/câu',
      },
      {
        scope: 'speaking-part4',
        title: 'Phần 4: Nói dài',
        subtitle: '60 giây chuẩn bị ghi chú + 120 giây nói liên tục',
        questionsLabel: '1 lượt',
        timeLabel: '3 phút',
      },
    ],
  };

  const handleOpenPracticeForTest = (testId: string) => {
    onSelectTest(testId);
    setPracticeOpenTestId(testId);
    window.setTimeout(() => {
      practicePanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const wrongCounts = useMemo(
    () => ({
      all: wrongBank.length,
      core: wrongBank.filter((i) => i.section === 'core').length,
      reading: wrongBank.filter((i) => i.section === 'reading').length,
      listening: wrongBank.filter((i) => i.section === 'listening').length,
    }),
    [wrongBank],
  );

  const filteredWrongItems = useMemo(() => {
    if (wrongFilter === 'all') return wrongBank;
    return wrongBank.filter((item) => item.section === wrongFilter);
  }, [wrongBank, wrongFilter]);

  const toggleRevealWrong = (key: string) => {
    setRevealedWrongKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16 text-[#0F172A]">
      {/* Header tối giản: Logo gọn + 3 Tab điều hướng chính + 1 nút Cài đặt */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Logo */}
          <button
            type="button"
            onClick={() => setActiveTab('exams')}
            className="flex shrink-0 items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F172A] text-sm font-extrabold tracking-tight text-white">
              AE
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold leading-tight text-[#0F172A]">Aptis ESOL</div>
              <div className="text-[11px] text-slate-500">Luyện thi chuẩn khảo thí</div>
            </div>
          </button>

          {/* 3 Tab điều hướng chính (desktop) */}
          <nav className="hidden items-center gap-1 rounded-xl bg-slate-100/90 p-1 md:flex">
            <button
              type="button"
              onClick={() => setActiveTab('exams')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'exams'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Phòng thi &amp; Bộ đề</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('progress')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'progress'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Tiến trình &amp; Lịch sử</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('mistakes')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'mistakes'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Ôn câu làm sai</span>
              {wrongBank.length > 0 && (
                <span className="rounded-full bg-[#2563EB] px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {wrongBank.length}
                </span>
              )}
            </button>
          </nav>

          {/* 1 nút Cài đặt duy nhất */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-blue-300 hover:text-[#2563EB]"
          >
            <Settings className="h-4 w-4 text-slate-500" />
            <span>Cài đặt</span>
            <span
              className={`h-2 w-2 rounded-full ${
                hasApiKey ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              title={hasApiKey ? 'Đã kết nối Gemini API' : 'Chưa nhập Gemini API Key'}
            />
          </button>
        </div>

        {/* Thanh Tab phụ trên mobile */}
        <div className="border-t border-slate-100 bg-white px-4 py-2 md:hidden">
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('exams')}
              className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                activeTab === 'exams' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-slate-600'
              }`}
            >
              Bộ đề
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('progress')}
              className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                activeTab === 'progress' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-slate-600'
              }`}
            >
              Tiến trình
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mistakes')}
              className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                activeTab === 'mistakes' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-slate-600'
              }`}
            >
              <span>Câu sai</span>
              {wrongBank.length > 0 && (
                <span className="rounded-full bg-[#2563EB] px-1.5 text-[10px] font-bold text-white">
                  {wrongBank.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 pt-6 sm:px-6">
        {/* ==================== TAB 1: PHÒNG THI & BỘ ĐỀ ==================== */}
        {activeTab === 'exams' && (
          <>
            {/* Thanh tóm tắt 1 dòng cực gọn */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-sm">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-[#2563EB]" />
                  <span>
                    Chuỗi học:{' '}
                    <strong className="font-bold text-[#0F172A]">
                      {progressMeta.currentStreak} ngày
                    </strong>
                  </span>
                </span>
                <span className="hidden h-3.5 w-px bg-slate-200 sm:inline-block" />
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                  <span>
                    Đã luyện:{' '}
                    <strong className="font-bold text-[#0F172A]">
                      {completedTestsCount}/{tests.length} bộ đề
                    </strong>{' '}
                    ({progressMeta.totalSessionsCompleted} lượt)
                  </span>
                </span>
              </div>

              {inProgressSession && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onResumeSession(inProgressSession)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-blue-700"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>
                      Tiếp tục {inProgressSession.testCode} ·{' '}
                      {SKILL_DISPLAY_VI[inProgressSession.skill]}
                      {inProgressSession.remainingSeconds !== null
                        ? ` (${formatTimeMMSS(inProgressSession.remainingSeconds)})`
                        : ''}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onDiscardInProgress}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    title="Hủy bài đang làm dở"
                    aria-label="Hủy bài đang làm dở"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Lưới danh sách Bộ đề — trọng tâm màn hình */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-lg font-bold tracking-tight text-[#0F172A]">
                  Bộ đề luyện thi ({tests.length})
                </h1>
                <span className="text-xs text-slate-500">
                  Core · Reading · Listening · Writing · Speaking
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {tests.map((t) => {
                  const stat = testStatsById[t.id];
                  const attempts = attemptsByTestId[t.id] ?? 0;
                  const builtin = isBuiltinTest(t.id);
                  const isPracticeSelected = practiceOpenTestId === t.id;
                  const completedSkills = stat?.completedSkillsCount ?? 0;
                  const completionPct = stat?.completionPercent ?? 0;

                  return (
                    <article
                      key={t.id}
                      className={`flex flex-col justify-between rounded-xl border bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md ${
                        isPracticeSelected
                          ? 'border-[#2563EB] ring-2 ring-blue-500/15'
                          : 'border-slate-200/80'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded-lg bg-[#0F172A] px-2.5 py-1 text-xs font-bold text-white">
                              {t.code}
                            </span>
                            {!builtin && (
                              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                                Tự thêm
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-medium text-slate-400">
                            {attempts > 0 ? `${attempts} lượt làm` : 'Chưa làm'}
                          </span>
                        </div>

                        <h2 className="mt-3 text-base font-bold leading-snug text-[#0F172A]">
                          {t.title}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                          {t.descriptionVi}
                        </p>

                        {/* Thanh tiến độ gọn */}
                        <div className="mt-4 space-y-2">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-medium text-slate-500">Tiến độ bộ đề</span>
                            <span className="font-mono font-semibold text-[#0F172A]">
                              {completedSkills}/5 kỹ năng
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-[#2563EB] transition-all"
                              style={{ width: `${completionPct}%` }}
                            />
                          </div>
                          <div className="flex flex-wrap gap-1 pt-0.5">
                            {SKILL_BADGE_META.map((sk) => {
                              const best = stat?.bestSkills[sk.key];
                              return (
                                <span
                                  key={sk.key}
                                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                                    best !== undefined
                                      ? 'bg-blue-50 text-[#2563EB]'
                                      : 'bg-slate-50 text-slate-400'
                                  }`}
                                >
                                  {sk.short} {best !== undefined ? best : '–'}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* 2 nút hành động rõ ràng */}
                      <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={() => onStartExamMode(t.id)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-blue-700"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>Thi thử Full 5 kỹ năng</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenPracticeForTest(t.id)}
                          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                            isPracticeSelected
                              ? 'border-[#2563EB] bg-blue-50/70 text-[#2563EB]'
                              : 'border-slate-200/80 bg-white text-[#0F172A] hover:border-blue-300 hover:text-[#2563EB]'
                          }`}
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5" />
                          <span>Luyện từng kỹ năng</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Khu vực chọn kỹ năng & phần lẻ khi người dùng bấm "Luyện từng kỹ năng" */}
            {practiceOpenTestId && (
              <section
                ref={practicePanelRef}
                className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#0F172A] px-2 py-0.5 text-xs font-bold text-white">
                        {practiceTest.code}
                      </span>
                      <h2 className="text-base font-bold text-[#0F172A]">
                        Luyện từng kỹ năng
                      </h2>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {practiceTest.title} · CLB {practiceTest.writing.clubName}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200/80 bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-700">
                      <input
                        type="checkbox"
                        checked={practiceUseTimer}
                        onChange={(e) => setPracticeUseTimer(e.target.checked)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                      />
                      <span>Bật đồng hồ đếm ngược</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setPracticeOpenTestId(null)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                      aria-label="Đóng bảng luyện tập"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Bộ lọc 5 kỹ năng */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {PRACTICE_SKILL_TABS.map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActivePracticeSkill(tab.key)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                        activePracticeSkill === tab.key
                          ? 'bg-[#0F172A] text-white'
                          : 'bg-[#F8FAFC] text-slate-600 ring-1 ring-slate-200/80 hover:border-blue-300 hover:text-[#0F172A]'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>

                {/* Các thẻ phần thi của kỹ năng đang chọn */}
                <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                  {practiceItemsBySkill[activePracticeSkill].map((item) => (
                    <div
                      key={item.scope}
                      className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition hover:border-blue-300 hover:bg-white hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-[#2563EB] ring-1 ring-slate-200/80">
                            {item.questionsLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <Clock className="h-3 w-3" />
                            {practiceUseTimer || item.scope.startsWith('speaking')
                              ? item.timeLabel
                              : 'Không giới hạn'}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-sm font-bold text-[#0F172A]">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          {item.subtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onStartPracticeScope(item.scope, practiceUseTimer, practiceTest.id)
                        }
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                      >
                        <span>Bắt đầu luyện</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* ==================== TAB 2: TIẾN TRÌNH & LỊCH SỬ ==================== */}
        {activeTab === 'progress' && (
          <div className="space-y-6">
            <ProgressDashboard
              meta={progressMeta}
              skillStats={skillStats}
              testStats={testStats}
              trendPoints={trendPoints}
              recommendations={recommendations}
              onQuickPractice={(scope, testId) => {
                onStartPracticeScope(scope, practiceUseTimer, testId);
              }}
              onGoToExams={() => setActiveTab('exams')}
            />

            {/* Lịch sử làm bài */}
            {history.length > 0 && (
              <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <History className="h-4 w-4 text-[#2563EB]" />
                    <h2 className="text-sm font-bold text-[#0F172A]">
                      Lịch sử làm bài ({history.length})
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClearHistory}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Xóa lịch sử</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 text-xs font-semibold text-slate-400">
                        <th className="py-2.5 pr-4">Thời gian</th>
                        <th className="py-2.5 pr-4">Bộ đề</th>
                        <th className="py-2.5 pr-4">Nội dung</th>
                        <th className="py-2.5 pr-4">Chế độ</th>
                        <th className="py-2.5 pr-4">Điểm số</th>
                        <th className="py-2.5 pr-4">CEFR</th>
                        <th className="py-2.5 text-right">Chi tiết</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                      {history.slice(0, 20).map((rec) => {
                        const hasAi = Boolean(rec.writingAiEval || rec.speakingAiEval);
                        return (
                          <tr key={rec.id} className="transition hover:bg-[#F8FAFC]">
                            <td className="py-3 pr-4 whitespace-nowrap text-xs text-slate-500">
                              {new Date(rec.completedAt).toLocaleString('vi-VN')}
                            </td>
                            <td className="py-3 pr-4 font-bold text-[#0F172A]">{rec.testTitle}</td>
                            <td className="py-3 pr-4 text-slate-700">{rec.scopeLabel}</td>
                            <td className="py-3 pr-4">
                              <span
                                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                                  rec.mode === 'exam'
                                    ? 'bg-[#0F172A] text-white'
                                    : 'bg-blue-50 text-[#2563EB]'
                                }`}
                              >
                                {rec.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}
                              </span>
                            </td>
                            <td className="py-3 pr-4 font-mono font-bold text-[#0F172A]">
                              {rec.totalQuestions > 0
                                ? `${rec.totalCorrect}/${rec.totalQuestions} (${rec.percentage}%)`
                                : rec.writingAiEval
                                  ? `W: ${rec.writingAiEval.scoreOutOf50}/50`
                                  : rec.speakingAiEval
                                    ? `S: ${rec.speakingAiEval.scoreOutOf50}/50`
                                    : 'Đã nộp'}
                            </td>
                            <td className="py-3 pr-4">
                              <div className="flex items-center gap-1.5">
                                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-[#0F172A]">
                                  {rec.cefrEstimate}
                                </span>
                                {hasAi && (
                                  <span className="inline-flex items-center gap-0.5 rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-[#2563EB]">
                                    <Sparkles className="h-3 w-3" /> AI
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 text-right">
                              {rec.summaries && rec.summaries.length > 0 ? (
                                <button
                                  type="button"
                                  onClick={() => onReviewHistoryRecord(rec)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A] transition hover:border-blue-300 hover:text-[#2563EB]"
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                  <span>Xem lại</span>
                                </button>
                              ) : (
                                <span className="text-xs text-slate-300">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        )}

        {/* ==================== TAB 3: ÔN CÂU LÀM SAI ==================== */}
        {activeTab === 'mistakes' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: `Tất cả (${wrongCounts.all})` },
                    { id: 'core', label: `Core (${wrongCounts.core})` },
                    { id: 'reading', label: `Reading (${wrongCounts.reading})` },
                    { id: 'listening', label: `Listening (${wrongCounts.listening})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setWrongFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      wrongFilter === tab.id
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#F8FAFC] text-slate-600 ring-1 ring-slate-200/80 hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {wrongBank.length > 0 && (
                <button
                  type="button"
                  onClick={onClearWrongBank}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Xóa tất cả</span>
                </button>
              )}
            </div>

            {filteredWrongItems.length === 0 ? (
              <div className="rounded-xl border border-slate-200/80 bg-white px-6 py-10 text-center shadow-sm">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-base font-bold text-[#0F172A]">
                  {wrongBank.length === 0
                    ? 'Chưa có câu làm sai nào'
                    : 'Không có câu sai ở kỹ năng này'}
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
                  Mọi câu trả lời chưa đúng trong phần Core, Reading và Listening sẽ tự động lưu tại đây để bạn ôn lại.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('exams')}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>Vào phòng thi ngay</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredWrongItems.map((item) => {
                  const isRevealed = Boolean(revealedWrongKeys[item.key]);
                  return (
                    <article
                      key={item.key}
                      className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-blue-300"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#0F172A] px-2 py-0.5 text-[11px] font-bold text-white">
                            {item.testCode}
                          </span>
                          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold uppercase text-[#2563EB]">
                            {item.section}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            {item.partLabel} · Câu {item.number}
                          </span>
                          {item.missedCount > 1 && (
                            <span className="rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">
                              Sai {item.missedCount} lần
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleRevealWrong(item.key)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:border-blue-300 hover:text-[#2563EB]"
                          >
                            {isRevealed ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" />
                                <span>Ẩn đáp án</span>
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5" />
                                <span>Xem đáp án</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => onMarkWrongMastered(item.key)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Đã nắm vững</span>
                          </button>
                        </div>
                      </div>

                      <p className="mt-3 whitespace-pre-line text-sm font-medium leading-relaxed text-[#0F172A]">
                        {item.prompt}
                      </p>

                      {isRevealed && (
                        <div className="mt-3.5 space-y-2.5 border-t border-slate-100 pt-3.5">
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <div className="rounded-lg border border-red-200/80 bg-red-50/70 px-3 py-2 text-xs text-red-900">
                              <strong>Bạn đã chọn:</strong> {item.userAnswerLabel}
                            </div>
                            <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-900">
                              <strong>Đáp án đúng:</strong> {item.correctAnswerLabel}
                            </div>
                          </div>

                          <div className="rounded-lg border border-slate-200/80 bg-[#F8FAFC] p-3 text-xs leading-relaxed text-slate-700">
                            <strong className="text-[#0F172A]">Giải thích:</strong>{' '}
                            {item.explanationVi}
                          </div>

                          {item.keyVocabulary.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <BookMarked className="h-3.5 w-3.5 text-slate-400" />
                              {item.keyVocabulary.map((v, idx) => (
                                <span
                                  key={idx}
                                  className="rounded-md border border-slate-200/80 bg-white px-2 py-0.5 text-[11px] text-slate-600"
                                >
                                  <strong className="text-[#0F172A]">{v.word}</strong>: {v.meaningVi}
                                </span>
                              ))}
                            </div>
                          )}

                          {item.transcriptLines && item.transcriptLines.length > 0 && (
                            <details className="rounded-lg border border-slate-200/80 bg-[#F8FAFC] p-2.5 text-xs">
                              <summary className="cursor-pointer font-semibold text-[#0F172A]">
                                Xem lời thoại và bản dịch
                              </summary>
                              <div className="mt-2 space-y-1.5">
                                {item.transcriptLines.map((line, i) => (
                                  <div key={i} className="rounded-lg bg-white p-2">
                                    <div className="font-bold text-[#2563EB]">{line.speaker}:</div>
                                    <div className="text-slate-800">{line.textEn}</div>
                                    <div className="italic text-slate-500">{line.textVi}</div>
                                  </div>
                                ))}
                              </div>
                            </details>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

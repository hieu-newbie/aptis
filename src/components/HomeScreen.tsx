import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  FileJson,
  FileText,
  GraduationCap,
  Headphones,
  History,
  KeyRound,
  Lock,
  Mic,
  PenTool,
  Play,
  RotateCcw,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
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
  ExamMode,
  PracticeScope,
  SkillKey,
} from '../types/aptis';
import {
  InProgressSession,
  RestoreBackupResult,
  StudyProgressMeta,
} from '../utils/progressStorage';
import { formatTimeMMSS } from '../utils/scoring';
import { ProgressDashboard } from './ProgressDashboard';

interface HomeScreenProps {
  tests: AptisTest[];
  selectedTestId: string;
  onSelectTest: (id: string) => void;
  hasApiKey: boolean;
  onOpenSettings: () => void;
  wrongBankCount: number;
  onOpenWrongBank: () => void;
  onOpenImportModal: () => void;
  history: AttemptHistoryRecord[];
  onReviewHistoryRecord: (record: AttemptHistoryRecord) => void;
  onClearHistory: () => void;
  onStartExamMode: () => void;
  onStartPracticeScope: (scope: PracticeScope, useTimer: boolean) => void;
  inProgressSession: InProgressSession | null;
  onResumeSession: (session: InProgressSession) => void;
  onDiscardInProgress: () => void;
  progressMeta: StudyProgressMeta;
  skillStats: SkillProgressStat[];
  testStats: TestProgressStat[];
  trendPoints: TrendPoint[];
  recommendations: WeakSpotRecommendation[];
  onExportFullBackup: () => void;
  onRestoreFullBackup: (raw: unknown) => RestoreBackupResult;
  onBackupRestored: () => void;
}

const SKILL_BADGE_META: { key: SkillKey; short: string }[] = [
  { key: 'core', short: 'Core' },
  { key: 'reading', short: 'Read' },
  { key: 'listening', short: 'List' },
  { key: 'writing', short: 'Writ' },
  { key: 'speaking', short: 'Spk' },
];

const SKILL_DISPLAY_VI: Record<SkillKey, string> = {
  core: 'Core (Grammar & Vocab)',
  reading: 'Reading',
  listening: 'Listening',
  writing: 'Writing',
  speaking: 'Speaking',
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  tests,
  selectedTestId,
  onSelectTest,
  hasApiKey,
  onOpenSettings,
  wrongBankCount,
  onOpenWrongBank,
  onOpenImportModal,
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
  onExportFullBackup,
  onRestoreFullBackup,
  onBackupRestored,
}) => {
  const [activeModeTab, setActiveModeTab] = useState<ExamMode>('exam');
  const [practiceUseTimer, setPracticeUseTimer] = useState<boolean>(true);

  const selectedTest = tests.find((t) => t.id === selectedTestId) ?? tests[0];

  // Tổng hợp trạng thái đã làm và điểm cao nhất từng kỹ năng cho từng đề từ lịch sử
  const testStatsMap = useMemo(() => {
    const map: Record<
      string,
      { attempts: number; bestSkills: Partial<Record<SkillKey, number>> }
    > = {};

    for (const rec of history) {
      if (!map[rec.testId]) {
        map[rec.testId] = { attempts: 0, bestSkills: {} };
      }
      map[rec.testId].attempts += 1;
      if (rec.skillScores) {
        for (const [k, score] of Object.entries(rec.skillScores)) {
          const sk = k as SkillKey;
          if (typeof score === 'number') {
            const prev = map[rec.testId].bestSkills[sk];
            if (prev === undefined || score > prev) {
              map[rec.testId].bestSkills[sk] = score;
            }
          }
        }
      }
    }
    return map;
  }, [history]);

  const practiceCards: {
    group: string;
    items: {
      scope: PracticeScope;
      title: string;
      subtitle: string;
      questionsLabel: string;
      timeLabel: string;
    }[];
  }[] = [
    {
      group: 'Module 1: Core (Grammar & Vocabulary)',
      items: [
        {
          scope: 'core-full',
          title: 'Core — Full Section',
          subtitle: 'Toàn bộ 25 câu Grammar + 25 câu Vocabulary (5 nhóm)',
          questionsLabel: '50 câu',
          timeLabel: '25 phút',
        },
        {
          scope: 'core-part1',
          title: 'Core — Part 1: Grammar',
          subtitle: 'Trắc nghiệm 3 lựa chọn A, B, C hoàn thành câu & hội thoại',
          questionsLabel: '25 câu',
          timeLabel: '12 phút',
        },
        {
          scope: 'core-part2',
          title: 'Core — Part 2: Vocabulary',
          subtitle: '5 nhóm Dropdown 10 từ: Synonym, Definition, Sentence & Collocation',
          questionsLabel: '25 câu',
          timeLabel: '13 phút',
        },
      ],
    },
    {
      group: 'Module 2: Reading (4 Parts)',
      items: [
        {
          scope: 'reading-full',
          title: 'Reading — Full Section',
          subtitle: 'Trọn bộ 4 phần thi Đọc hiểu chuẩn Aptis ESOL General',
          questionsLabel: '29 câu',
          timeLabel: '35 phút',
        },
        {
          scope: 'reading-part1',
          title: 'Reading — Part 1: Email Gap-fill',
          subtitle: 'Chọn 1 trong 3 từ (A, B, C) điền vào 5 chỗ trống',
          questionsLabel: '5 câu',
          timeLabel: '6 phút',
        },
        {
          scope: 'reading-part2',
          title: 'Reading — Part 2: Text Cohesion',
          subtitle: 'Sắp xếp thứ tự 2 đoạn văn (kéo thả hoặc chọn số 1 → 5)',
          questionsLabel: '10 câu',
          timeLabel: '10 phút',
        },
        {
          scope: 'reading-part3',
          title: 'Reading — Part 3: Opinion Matching',
          subtitle: 'Đọc ý kiến 4 người (A–D) và trả lời 7 câu "Who thinks...?"',
          questionsLabel: '7 câu',
          timeLabel: '9 phút',
        },
        {
          scope: 'reading-part4',
          title: 'Reading — Part 4: Long Text Headings',
          subtitle: 'Ghép 7 đoạn văn với 8 tiêu đề cho sẵn (dư 1 tiêu đề nhiễu)',
          questionsLabel: '7 câu',
          timeLabel: '10 phút',
        },
      ],
    },
    {
      group: 'Module 3: Listening (Web Speech API en-GB — 4 Parts)',
      items: [
        {
          scope: 'listening-full',
          title: 'Listening — Full Section',
          subtitle: 'Trọn bộ 4 Parts (17 audio, 25 câu), có Transcript + dịch TV',
          questionsLabel: '25 câu',
          timeLabel: '40 phút',
        },
        {
          scope: 'listening-part1',
          title: 'Listening — Part 1: Short Messages',
          subtitle: '13 đoạn hội thoại/tin nhắn thoại ngắn độc lập (A, B, C)',
          questionsLabel: '13 câu',
          timeLabel: '15 phút',
        },
        {
          scope: 'listening-part2',
          title: 'Listening — Part 2: 4 Speakers Matching',
          subtitle: 'Nghe 4 người A–D và ghép với 6 nhận định (dư 2 nhiễu)',
          questionsLabel: '4 câu',
          timeLabel: '8 phút',
        },
        {
          scope: 'listening-part3',
          title: 'Listening — Part 3: Man / Woman / Both',
          subtitle: 'Hội thoại phân giọng Nam/Nữ và xác định 4 quan điểm',
          questionsLabel: '4 câu',
          timeLabel: '8 phút',
        },
        {
          scope: 'listening-part4',
          title: 'Listening — Part 4: Two Monologues',
          subtitle: '2 bài độc thoại dài kèm 4 câu hỏi thái độ & hàm ý',
          questionsLabel: '4 câu',
          timeLabel: '10 phút',
        },
      ],
    },
    {
      group: `Module 4: Writing (${selectedTest.writing.clubName} — 4 Parts)`,
      items: [
        {
          scope: 'writing-full',
          title: 'Writing — Full Section',
          subtitle: 'Trọn bộ 4 Parts theo chủ đề CLB, đếm từ & tự lưu nháp 5s',
          questionsLabel: '4 Parts',
          timeLabel: '50 phút',
        },
        {
          scope: 'writing-part1',
          title: 'Writing — Part 1: Word-level',
          subtitle: '5 câu hỏi cá nhân ngắn gọn (1–5 từ/câu, cảnh báo quá từ)',
          questionsLabel: '5 câu',
          timeLabel: '5 phút',
        },
        {
          scope: 'writing-part2',
          title: 'Writing — Part 2: Registration Form',
          subtitle: 'Viết 1 đoạn ngắn giới thiệu cho biểu mẫu CLB (20–30 từ)',
          questionsLabel: '1 câu',
          timeLabel: '7 phút',
        },
        {
          scope: 'writing-part3',
          title: 'Writing — Part 3: Club Chat Room',
          subtitle: 'Trả lời 3 thành viên trong phòng chat CLB (30–40 từ/câu)',
          questionsLabel: '3 câu',
          timeLabel: '12 phút',
        },
        {
          scope: 'writing-part4',
          title: 'Writing — Part 4: 2 Emails',
          subtitle: 'Email bạn bè (40–50 từ) & Email quản lý (120–150 từ)',
          questionsLabel: '2 Emails',
          timeLabel: '26 phút',
        },
      ],
    },
    {
      group: 'Module 5: Speaking (Mic Check + Tự động chuyển câu + AI Chấm điểm)',
      items: [
        {
          scope: 'speaking-full',
          title: 'Speaking — Full Section (4 Parts)',
          subtitle: 'Kiểm tra Micro, đọc đề Anh-Anh, tiếng Bíp, thu âm & chấm Gemini AI',
          questionsLabel: '10 lượt',
          timeLabel: '~12 phút',
        },
        {
          scope: 'speaking-part1',
          title: 'Speaking — Part 1: Personal Questions',
          subtitle: '3 câu hỏi thông tin cá nhân — 30 giây/câu',
          questionsLabel: '3 câu',
          timeLabel: '30s/câu',
        },
        {
          scope: 'speaking-part2',
          title: 'Speaking — Part 2: Describe a Picture',
          subtitle: '1 bức ảnh SVG sắc nét ngoại tuyến + 3 câu hỏi — 45 giây/câu',
          questionsLabel: '3 câu',
          timeLabel: '45s/câu',
        },
        {
          scope: 'speaking-part3',
          title: 'Speaking — Part 3: Compare 2 Pictures',
          subtitle: '2 bức ảnh SVG đối chiếu cạnh nhau + 3 câu hỏi — 45 giây/câu',
          questionsLabel: '3 câu',
          timeLabel: '45s/câu',
        },
        {
          scope: 'speaking-part4',
          title: 'Speaking — Part 4: Long Turn',
          subtitle: '3 câu hỏi cùng lúc — 60s chuẩn bị (Scratchpad) + 120s nói liên tục',
          questionsLabel: '1 lượt dài',
          timeLabel: '3 phút',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 pb-14">
      {/* Header British Council Style */}
      <header className="bg-[#0F2537] text-white shadow-md">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D4ED8] font-extrabold tracking-tight text-white shadow-sm">
              AE
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-wide sm:text-lg">
                  Aptis ESOL General
                </h1>
                <span className="hidden rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-blue-200 sm:inline">
                  {tests.length} Bộ đề • 5 Kỹ năng
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Phòng thi chuẩn British Council + Giám khảo AI Gemini
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenWrongBank}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-500/25"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Câu làm sai</span>
              <span className="rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold text-[#0F2537]">
                {wrongBankCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenImportModal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <FileJson className="h-3.5 w-3.5 text-blue-300" />
              <span>Import / Export JSON</span>
            </button>

            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <Settings className="h-3.5 w-3.5" />
              <span>Cài đặt AI</span>
              <span
                className={`h-2 w-2 rounded-full ${
                  hasApiKey ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
                title={hasApiKey ? 'Đã lưu Gemini API Key' : 'Chưa cấu hình Gemini API Key'}
              />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 pt-8 sm:px-6">
        {/* THẺ TIẾP TỤC BÀI ĐANG LÀM DỞ (AUTO-SAVE & RESUME) */}
        {inProgressSession && (
          <section className="overflow-hidden rounded-xl border-2 border-amber-400 bg-gradient-to-r from-amber-50 via-white to-blue-50 shadow-md">
            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                    <Clock className="h-3 w-3" />
                    Tiếp tục bài đang làm dở
                  </span>
                  <span className="rounded bg-[#0F2537] px-2 py-0.5 text-xs font-bold text-white">
                    {inProgressSession.testCode}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                      inProgressSession.mode === 'exam'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-blue-100 text-[#1D4ED8]'
                    }`}
                  >
                    {inProgressSession.mode === 'exam' ? 'Exam Mode' : 'Practice Mode'}
                  </span>
                </div>

                <h2 className="text-base font-bold text-[#0F2537]">
                  {SKILL_DISPLAY_VI[inProgressSession.skill]} — {inProgressSession.testTitle}
                </h2>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span>
                    Tiến độ:{' '}
                    <strong className="font-mono text-[#0F2537]">
                      {inProgressSession.answeredCount}/{inProgressSession.totalCount}
                    </strong>
                  </span>
                  <span>
                    Thời gian còn lại:{' '}
                    <strong className="font-mono text-[#1D4ED8]">
                      {inProgressSession.remainingSeconds !== null
                        ? formatTimeMMSS(inProgressSession.remainingSeconds)
                        : 'Không giới hạn'}
                    </strong>
                  </span>
                  <span>
                    Lưu lúc:{' '}
                    {new Date(inProgressSession.updatedAt).toLocaleString('vi-VN')}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onResumeSession(inProgressSession)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1E40AF]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Tiếp tục làm (Resume)</span>
                </button>
                <button
                  type="button"
                  onClick={onDiscardInProgress}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Hủy bài nháp</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* BẢNG ĐIỀU KHIỂN TIẾN TRÌNH HỌC TẬP (PROGRESS DASHBOARD) */}
        <ProgressDashboard
          meta={progressMeta}
          skillStats={skillStats}
          testStats={testStats}
          trendPoints={trendPoints}
          recommendations={recommendations}
          onQuickPractice={(scope, testId) => {
            if (testId) {
              onSelectTest(testId);
            }
            onStartPracticeScope(scope, practiceUseTimer);
          }}
          onExportFullBackup={onExportFullBackup}
          onRestoreFullBackup={onRestoreFullBackup}
          onBackupRestored={onBackupRestored}
        />

        {/* NGÂN HÀNG ĐỀ THI & THEO DÕI TIẾN ĐỘ TỪNG ĐỀ */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold uppercase tracking-wider text-[#0F2537]">
                Ngân hàng đề thi ({tests.length} bộ đề)
              </h2>
              <p className="text-xs text-slate-600">
                Chọn bộ đề để luyện thi. Điểm cao nhất từng kỹ năng (thang 0–50) được tự động cập nhật theo lịch sử làm bài.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>{hasApiKey ? 'Gemini AI đã sẵn sàng' : 'Nhập Gemini API Key để chấm AI'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {tests.map((t) => {
              const isSelected = t.id === selectedTest.id;
              const stats = testStatsMap[t.id];
              const builtin = isBuiltinTest(t.id);

              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTest(t.id)}
                  className={`flex flex-col justify-between rounded-xl border-2 p-4 text-left transition ${
                    isSelected
                      ? 'border-[#1D4ED8] bg-white shadow-md ring-2 ring-blue-500/15'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-extrabold ${
                            isSelected
                              ? 'bg-[#1D4ED8] text-white'
                              : 'bg-[#0F2537] text-white'
                          }`}
                        >
                          {t.code}
                        </span>
                        {!builtin && (
                          <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold text-purple-800">
                            JSON
                          </span>
                        )}
                      </div>

                      {stats ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          {stats.attempts} lượt
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                          Chưa làm
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-sm font-bold text-[#0F2537]">{t.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {t.descriptionVi}
                    </p>
                  </div>

                  {/* Điểm cao nhất từng kỹ năng */}
                  <div className="mt-3.5 border-t border-slate-100 pt-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {SKILL_BADGE_META.map((sk) => {
                        const best = stats?.bestSkills[sk.key];
                        return (
                          <span
                            key={sk.key}
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                              best !== undefined
                                ? 'bg-blue-50 text-[#1D4ED8] ring-1 ring-blue-200'
                                : 'bg-slate-50 text-slate-400'
                            }`}
                          >
                            {sk.short}: {best !== undefined ? `${best}` : '--'}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tóm tắt bộ đề đang chọn */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 px-5 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1D4ED8] px-2.5 py-0.5 text-xs font-bold text-white">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Đang chọn: {selectedTest.code}
                </span>
                <span className="text-sm font-bold text-[#0F2537]">
                  CLB Writing: {selectedTest.writing.clubName}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-600">
                Core 50 câu • Reading 29 câu • Listening 25 câu • Writing 4 Parts • Speaking 10 lượt
              </span>
            </div>
          </div>
        </section>

        {/* Bộ chuyển đổi 2 chế độ làm bài */}
        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setActiveModeTab('exam')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                  activeModeTab === 'exam'
                    ? 'bg-[#0F2537] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Chế độ Thi thử (Exam Mode)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveModeTab('practice')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                  activeModeTab === 'practice'
                    ? 'bg-[#1D4ED8] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Chế độ Luyện tập (Practice Mode)</span>
              </button>
            </div>

            {activeModeTab === 'practice' && (
              <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs">
                <input
                  type="checkbox"
                  checked={practiceUseTimer}
                  onChange={(e) => setPracticeUseTimer(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                />
                <span>Bật đồng hồ đếm ngược chuẩn thời gian thi</span>
              </label>
            )}
          </div>

          {/* NỘI DUNG EXAM MODE */}
          {activeModeTab === 'exam' && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 bg-[#0F2537] px-6 py-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="rounded bg-red-500/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-red-200 ring-1 ring-red-400/40">
                      100% Mô phỏng phòng thi thật — {selectedTest.code}
                    </span>
                    <h3 className="mt-2 text-xl font-bold">
                      Core → Reading → Listening → Writing → Speaking → Phiếu điểm CEFR
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onStartExamMode}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#1E40AF]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Bắt đầu Thi thử {selectedTest.code}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 p-6 sm:grid-cols-2 lg:grid-cols-5">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F2537]">
                    <FileText className="h-4 w-4 text-[#1D4ED8]" />
                    <span>1. Core</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">25 phút • 50 câu</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F2537]">
                    <BookOpen className="h-4 w-4 text-[#1D4ED8]" />
                    <span>2. Reading</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">35 phút • 29 câu (4 Parts)</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F2537]">
                    <Headphones className="h-4 w-4 text-[#1D4ED8]" />
                    <span>3. Listening</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">40 phút • Khóa 2 lần nghe</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F2537]">
                    <PenTool className="h-4 w-4 text-[#1D4ED8]" />
                    <span>4. Writing</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">50 phút • 4 Parts + AI</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F2537]">
                    <Mic className="h-4 w-4 text-[#1D4ED8]" />
                    <span>5. Speaking</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">12 phút • Tự động + AI</p>
                </div>
              </div>

              <div className="border-t border-amber-200 bg-amber-50/70 px-6 py-3.5 text-xs text-amber-900">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    <strong>Quy chế Exam Mode:</strong> Đáp án, Transcript và bài mẫu bị khóa hoàn toàn trong lúc thi. Hoàn thành cả 5 phần để nhận Phiếu điểm Aptis ESOL (thang 0–50 &amp; Overall CEFR Level).
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* NỘI DUNG PRACTICE MODE */}
          {activeModeTab === 'practice' && (
            <div className="space-y-6">
              {practiceCards.map((section) => (
                <div key={section.group} className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                    {section.group}
                  </h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {section.items.map((item) => (
                      <div
                        key={item.scope}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-[#1D4ED8]/60 hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">
                              {item.questionsLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                              <Clock className="h-3.5 w-3.5" />
                              {practiceUseTimer || item.scope.startsWith('speaking')
                                ? item.timeLabel
                                : 'Không giới hạn'}
                            </span>
                          </div>
                          <h4 className="mt-3 text-base font-bold text-[#0F2537]">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {item.subtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onStartPracticeScope(item.scope, practiceUseTimer)}
                          className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#1D4ED8] bg-white px-4 py-2 text-sm font-semibold text-[#1D4ED8] transition hover:bg-[#1D4ED8] hover:text-white"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>Luyện phần này</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* BẢNG LỊCH SỬ LÀM BÀI (EXAM HISTORY) */}
        {history.length > 0 && (
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-[#1D4ED8]" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  Lịch sử làm bài ({history.length} lượt)
                </h3>
              </div>
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Xóa lịch sử
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2 pr-4">Thời gian</th>
                    <th className="py-2 pr-4">Bộ đề</th>
                    <th className="py-2 pr-4">Phần thi</th>
                    <th className="py-2 pr-4">Chế độ</th>
                    <th className="py-2 pr-4">Điểm số</th>
                    <th className="py-2 pr-4">CEFR / AI</th>
                    <th className="py-2 text-right">Xem lại</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {history.slice(0, 15).map((rec) => {
                    const hasAi = Boolean(rec.writingAiEval || rec.speakingAiEval);
                    return (
                      <tr key={rec.id} className="hover:bg-slate-50">
                        <td className="py-2.5 pr-4 whitespace-nowrap text-slate-500">
                          {new Date(rec.completedAt).toLocaleString('vi-VN')}
                        </td>
                        <td className="py-2.5 pr-4 font-bold text-[#0F2537]">{rec.testTitle}</td>
                        <td className="py-2.5 pr-4 font-medium text-slate-800">{rec.scopeLabel}</td>
                        <td className="py-2.5 pr-4">
                          <span
                            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                              rec.mode === 'exam'
                                ? 'bg-red-50 text-red-700'
                                : 'bg-blue-50 text-[#1D4ED8]'
                            }`}
                          >
                            {rec.mode === 'exam' ? 'Exam' : 'Practice'}
                          </span>
                        </td>
                        <td className="py-2.5 pr-4 font-mono font-bold text-[#0F2537]">
                          {rec.totalQuestions > 0
                            ? `${rec.totalCorrect}/${rec.totalQuestions} (${rec.percentage}%)`
                            : rec.writingAiEval
                              ? `W: ${rec.writingAiEval.scoreOutOf50}/50`
                              : rec.speakingAiEval
                                ? `S: ${rec.speakingAiEval.scoreOutOf50}/50`
                                : 'Đã nộp'}
                        </td>
                        <td className="py-2.5 pr-4">
                          <div className="flex flex-wrap items-center gap-1">
                            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-[#0F2537]">
                              {rec.cefrEstimate}
                            </span>
                            {hasAi && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                                <Sparkles className="h-3 w-3" /> AI
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 text-right">
                          {rec.summaries && rec.summaries.length > 0 ? (
                            <button
                              type="button"
                              onClick={() => onReviewHistoryRecord(rec)}
                              className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1D4ED8] hover:bg-blue-100"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Xem lại
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-400">—</span>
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
      </main>
    </div>
  );
};

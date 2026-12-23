import {
  AnySectionSummary,
  AptisTest,
  AttemptHistoryRecord,
  CoreAnswers,
  ExamMode,
  ListeningAnswers,
  PracticeScope,
  ReadingAnswers,
  SectionScoreSummary,
  SkillKey,
  SpeakingRecordedResponse,
  WritingAnswers,
  WrongAnswerItem,
} from '../types/aptis';
import {
  getAttemptHistory,
  getCustomTests,
  getWrongAnswerBank,
} from './storage';
import { triggerJsonDownload, validateAptisTestJson } from './testValidator';

export const IN_PROGRESS_SESSION_STORAGE = 'aptis_in_progress_session_v1';
export const STUDY_PROGRESS_META_STORAGE = 'aptis_study_progress_meta_v1';

// Khóa đồng bộ với storage.ts (tuyệt đối KHÔNG đọc/xuất GEMINI_API_KEY)
const ATTEMPT_HISTORY_KEY = 'aptis_attempt_history_v1';
const WRONG_BANK_KEY = 'aptis_wrong_answer_bank_v1';
const CUSTOM_TESTS_KEY = 'aptis_custom_tests_v1';

export interface InProgressSession {
  testId: string;
  testCode: string;
  testTitle: string;
  mode: ExamMode;
  skill: SkillKey;
  scope: PracticeScope;
  useTimer: boolean;
  currentStepIndex: number;
  remainingSeconds: number | null;
  flaggedIds: string[];
  collectedSummaries: AnySectionSummary[];
  answeredCount: number;
  totalCount: number;
  updatedAt: string;
  // Dữ liệu từng kỹ năng (không bao giờ lưu audio Blob URL)
  coreAnswers?: CoreAnswers;
  readingAnswers?: ReadingAnswers;
  listeningAnswers?: ListeningAnswers;
  listeningPlaysUsed?: Record<string, number>;
  writingAnswers?: WritingAnswers;
  speakingResponses?: SpeakingRecordedResponse[];
  speakingCurrentTranscript?: string;
  speakingScratchpad?: string;
}

export interface StudyProgressMeta {
  studyDates: string[]; // Định dạng YYYY-MM-DD theo giờ địa phương
  currentStreak: number;
  longestStreak: number;
  totalPracticeSeconds: number;
  totalQuestionsAnswered: number;
  totalSessionsCompleted: number;
  lastStudiedAt: string | null;
}

export interface FullBackupPayload {
  schema: 'aptis-esol-full-backup';
  version: 2;
  exportedAt: string;
  includesApiKey: false;
  history: AttemptHistoryRecord[];
  wrongBank: WrongAnswerItem[];
  customTests: AptisTest[];
  progressMeta: StudyProgressMeta;
  inProgressSession: InProgressSession | null;
}

export interface StorageWriteResult {
  ok: boolean;
  quotaExceeded?: boolean;
  errorMessageVi?: string;
}

export interface RestoreBackupResult {
  ok: boolean;
  errors: string[];
  summaryVi?: string;
}

// ---------- TIỆN ÍCH NGÀY & STREAK ----------

export function toLocalDateKey(dateInput: Date | string = new Date()): string {
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(d.getTime())) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function diffDays(dateKeyA: string, dateKeyB: string): number {
  const [yA, mA, dA] = dateKeyA.split('-').map(Number);
  const [yB, mB, dB] = dateKeyB.split('-').map(Number);
  const utcA = Date.UTC(yA, mA - 1, dA);
  const utcB = Date.UTC(yB, mB - 1, dB);
  return Math.round((utcB - utcA) / (24 * 60 * 60 * 1000));
}

export function computeStreaks(studyDates: string[]): {
  uniqueSorted: string[];
  currentStreak: number;
  longestStreak: number;
} {
  const uniqueSorted = Array.from(
    new Set(studyDates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))),
  ).sort();

  if (uniqueSorted.length === 0) {
    return { uniqueSorted: [], currentStreak: 0, longestStreak: 0 };
  }

  let longest = 1;
  let running = 1;
  for (let i = 1; i < uniqueSorted.length; i++) {
    const gap = diffDays(uniqueSorted[i - 1], uniqueSorted[i]);
    if (gap === 1) {
      running += 1;
      if (running > longest) longest = running;
    } else if (gap > 1) {
      running = 1;
    }
  }

  const today = toLocalDateKey(new Date());
  const lastDate = uniqueSorted[uniqueSorted.length - 1];
  const gapToToday = diffDays(lastDate, today);

  let current = 0;
  if (gapToToday === 0 || gapToToday === 1) {
    current = 1;
    for (let i = uniqueSorted.length - 2; i >= 0; i--) {
      if (diffDays(uniqueSorted[i], uniqueSorted[i + 1]) === 1) {
        current += 1;
      } else {
        break;
      }
    }
  }

  return { uniqueSorted, currentStreak: current, longestStreak: Math.max(longest, current) };
}

// ---------- GHI LOCALSTORAGE AN TOÀN (BẮT QUOTAEXCEEDEDERROR) ----------

function isQuotaError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const e = err as { name?: string; code?: number };
  return (
    e.name === 'QuotaExceededError' ||
    e.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    e.code === 22 ||
    e.code === 1014
  );
}

export function safeLocalStorageSet(key: string, value: unknown): StorageWriteResult {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    if (isQuotaError(err)) {
      return {
        ok: false,
        quotaExceeded: true,
        errorMessageVi:
          'Bộ nhớ trình duyệt (localStorage) đã gần đầy (QuotaExceededError). Hãy xuất file Sao lưu (.json) và xóa bớt lịch sử cũ để tránh mất tiến trình.',
      };
    }
    return {
      ok: false,
      errorMessageVi: 'Không thể lưu dữ liệu vào bộ nhớ trình duyệt.',
    };
  }
}

// Loại bỏ tuyệt đối mọi audioUrl (Blob URL) khỏi summaries và speakingResponses
function sanitizeSummariesNoAudio(summaries: AnySectionSummary[]): AnySectionSummary[] {
  return summaries.map((s) => {
    if (s.section === 'speaking') {
      return {
        ...s,
        responses: s.responses.map((r) => ({ ...r, audioUrl: null })),
      };
    }
    return s;
  });
}

function sanitizeInProgressSession(session: InProgressSession): InProgressSession {
  return {
    ...session,
    collectedSummaries: sanitizeSummariesNoAudio(session.collectedSummaries ?? []),
    speakingResponses: session.speakingResponses
      ? session.speakingResponses.map((r) => ({ ...r, audioUrl: null }))
      : undefined,
  };
}

// ---------- QUẢN LÝ PHIÊN LÀM DỞ (IN-PROGRESS SESSION) ----------

export function getInProgressSession(): InProgressSession | null {
  try {
    const raw = localStorage.getItem(IN_PROGRESS_SESSION_STORAGE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<InProgressSession>;
    if (
      !parsed ||
      typeof parsed.testId !== 'string' ||
      typeof parsed.skill !== 'string' ||
      typeof parsed.scope !== 'string'
    ) {
      return null;
    }
    return {
      testId: parsed.testId,
      testCode: parsed.testCode ?? 'TEST',
      testTitle: parsed.testTitle ?? 'Aptis ESOL Practice',
      mode: parsed.mode === 'exam' ? 'exam' : 'practice',
      skill: parsed.skill as SkillKey,
      scope: parsed.scope as PracticeScope,
      useTimer: Boolean(parsed.useTimer),
      currentStepIndex: typeof parsed.currentStepIndex === 'number' ? parsed.currentStepIndex : 0,
      remainingSeconds:
        typeof parsed.remainingSeconds === 'number' ? parsed.remainingSeconds : null,
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      collectedSummaries: Array.isArray(parsed.collectedSummaries)
        ? parsed.collectedSummaries
        : [],
      answeredCount: typeof parsed.answeredCount === 'number' ? parsed.answeredCount : 0,
      totalCount: typeof parsed.totalCount === 'number' ? parsed.totalCount : 0,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      coreAnswers: parsed.coreAnswers,
      readingAnswers: parsed.readingAnswers,
      listeningAnswers: parsed.listeningAnswers,
      listeningPlaysUsed: parsed.listeningPlaysUsed,
      writingAnswers: parsed.writingAnswers,
      speakingResponses: parsed.speakingResponses,
      speakingCurrentTranscript: parsed.speakingCurrentTranscript,
      speakingScratchpad: parsed.speakingScratchpad,
    };
  } catch {
    return null;
  }
}

export function saveInProgressSession(session: InProgressSession): StorageWriteResult {
  const sanitized = sanitizeInProgressSession({
    ...session,
    updatedAt: new Date().toISOString(),
  });
  return safeLocalStorageSet(IN_PROGRESS_SESSION_STORAGE, sanitized);
}

export function clearInProgressSession(): void {
  try {
    localStorage.removeItem(IN_PROGRESS_SESSION_STORAGE);
  } catch {
    // Bỏ qua
  }
}

// ---------- QUẢN LÝ THỐNG KÊ TIẾN TRÌNH & STREAK ----------

export function deriveInitialProgressMetaFromHistory(
  history: AttemptHistoryRecord[],
): StudyProgressMeta {
  const dates: string[] = [];
  let totalPracticeSeconds = 0;
  let totalQuestionsAnswered = 0;

  for (const rec of history) {
    if (rec.completedAt) {
      dates.push(toLocalDateKey(rec.completedAt));
    }
    if (rec.summaries && rec.summaries.length > 0) {
      for (const s of rec.summaries) {
        totalPracticeSeconds += s.timeSpentSeconds ?? 0;
        if ('completedTasks' in s) {
          totalQuestionsAnswered += s.completedTasks;
        } else {
          totalQuestionsAnswered += s.totalCount;
        }
      }
    } else {
      totalQuestionsAnswered += rec.totalQuestions ?? 0;
    }
  }

  const { uniqueSorted, currentStreak, longestStreak } = computeStreaks(dates);
  return {
    studyDates: uniqueSorted,
    currentStreak,
    longestStreak,
    totalPracticeSeconds,
    totalQuestionsAnswered,
    totalSessionsCompleted: history.length,
    lastStudiedAt: history[0]?.completedAt ?? null,
  };
}

export function getStudyProgressMeta(): StudyProgressMeta {
  try {
    const raw = localStorage.getItem(STUDY_PROGRESS_META_STORAGE);
    if (!raw) {
      // Khởi tạo tương thích ngược từ lịch sử cũ, không làm mất dữ liệu người dùng
      const migrated = deriveInitialProgressMetaFromHistory(getAttemptHistory());
      safeLocalStorageSet(STUDY_PROGRESS_META_STORAGE, migrated);
      return migrated;
    }
    const parsed = JSON.parse(raw) as Partial<StudyProgressMeta>;
    const dates = Array.isArray(parsed.studyDates) ? parsed.studyDates : [];
    const { uniqueSorted, currentStreak, longestStreak } = computeStreaks(dates);

    return {
      studyDates: uniqueSorted,
      currentStreak,
      longestStreak: Math.max(longestStreak, Number(parsed.longestStreak ?? 0)),
      totalPracticeSeconds: Math.max(0, Number(parsed.totalPracticeSeconds ?? 0)),
      totalQuestionsAnswered: Math.max(0, Number(parsed.totalQuestionsAnswered ?? 0)),
      totalSessionsCompleted: Math.max(0, Number(parsed.totalSessionsCompleted ?? 0)),
      lastStudiedAt: typeof parsed.lastStudiedAt === 'string' ? parsed.lastStudiedAt : null,
    };
  } catch {
    return deriveInitialProgressMetaFromHistory(getAttemptHistory());
  }
}

export function recordCompletedProgressMeta(
  summaries: AnySectionSummary[],
): { meta: StudyProgressMeta; writeResult: StorageWriteResult } {
  const prev = getStudyProgressMeta();
  const nowIso = new Date().toISOString();
  const todayKey = toLocalDateKey(nowIso);

  let addedSeconds = 0;
  let addedQuestions = 0;
  for (const s of summaries) {
    addedSeconds += Math.max(0, s.timeSpentSeconds ?? 0);
    if ('completedTasks' in s) {
      addedQuestions += s.completedTasks;
    } else {
      addedQuestions += (s as SectionScoreSummary).totalCount;
    }
  }

  const { uniqueSorted, currentStreak, longestStreak } = computeStreaks([
    ...prev.studyDates,
    todayKey,
  ]);

  const nextMeta: StudyProgressMeta = {
    studyDates: uniqueSorted,
    currentStreak,
    longestStreak: Math.max(prev.longestStreak, longestStreak),
    totalPracticeSeconds: prev.totalPracticeSeconds + addedSeconds,
    totalQuestionsAnswered: prev.totalQuestionsAnswered + addedQuestions,
    totalSessionsCompleted: prev.totalSessionsCompleted + 1,
    lastStudiedAt: nowIso,
  };

  const writeResult = safeLocalStorageSet(STUDY_PROGRESS_META_STORAGE, nextMeta);
  return { meta: nextMeta, writeResult };
}

// ---------- SAO LƯU & KHÔI PHỤC TOÀN BỘ DỮ LIỆU (KHÔNG BAO GỒM API KEY) ----------

export function buildFullBackupPayload(): FullBackupPayload {
  const history = getAttemptHistory().map((rec) => ({
    ...rec,
    summaries: rec.summaries ? sanitizeSummariesNoAudio(rec.summaries) : undefined,
  }));
  const wrongBank = getWrongAnswerBank();
  const customTests = getCustomTests();
  const progressMeta = getStudyProgressMeta();
  const rawSession = getInProgressSession();

  return {
    schema: 'aptis-esol-full-backup',
    version: 2,
    exportedAt: new Date().toISOString(),
    includesApiKey: false,
    history,
    wrongBank,
    customTests,
    progressMeta,
    inProgressSession: rawSession ? sanitizeInProgressSession(rawSession) : null,
  };
}

export function exportFullBackupJson(): void {
  const payload = buildFullBackupPayload();
  const datePart = toLocalDateKey(new Date());
  triggerJsonDownload(`aptis-full-backup-${datePart}.json`, payload);
}

export function restoreFullBackupJson(raw: unknown): RestoreBackupResult {
  const errors: string[] = [];
  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['Tệp sao lưu không phải đối tượng JSON hợp lệ.'] };
  }

  const obj = raw as Record<string, unknown>;
  if (obj.schema !== 'aptis-esol-full-backup') {
    return {
      ok: false,
      errors: [
        'Tệp này không phải bản Sao lưu Tiến trình Aptis ESOL (thiếu trường schema="aptis-esol-full-backup"). Nếu đây là tệp Đề thi đơn lẻ, hãy dùng mục "Import Đề thi (.json)".',
      ],
    };
  }

  const history = Array.isArray(obj.history) ? (obj.history as AttemptHistoryRecord[]) : [];
  const wrongBank = Array.isArray(obj.wrongBank) ? (obj.wrongBank as WrongAnswerItem[]) : [];

  // Kiểm tra từng đề custom trước khi nạp
  const validCustomTests: AptisTest[] = [];
  if (Array.isArray(obj.customTests)) {
    obj.customTests.forEach((item, idx) => {
      const check = validateAptisTestJson(item);
      if (check.valid && check.test) {
        validCustomTests.push(check.test);
      } else {
        errors.push(`Đề tự thêm #${idx + 1} trong bản sao lưu không hợp lệ: ${check.errors[0]}`);
      }
    });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  // Sanitize lịch sử & phiên làm dở (không bao giờ lưu audioUrl)
  const sanitizedHistory = history.slice(0, 50).map((rec) => ({
    ...rec,
    summaries: rec.summaries ? sanitizeSummariesNoAudio(rec.summaries) : undefined,
  }));

  const resHistory = safeLocalStorageSet(ATTEMPT_HISTORY_KEY, sanitizedHistory);
  if (!resHistory.ok) {
    return { ok: false, errors: [resHistory.errorMessageVi ?? 'Lỗi ghi lịch sử làm bài.'] };
  }

  const resWrong = safeLocalStorageSet(WRONG_BANK_KEY, wrongBank.slice(0, 200));
  if (!resWrong.ok) {
    return { ok: false, errors: [resWrong.errorMessageVi ?? 'Lỗi ghi sổ tay câu sai.'] };
  }

  const resCustom = safeLocalStorageSet(CUSTOM_TESTS_KEY, validCustomTests);
  if (!resCustom.ok) {
    return { ok: false, errors: [resCustom.errorMessageVi ?? 'Lỗi ghi bộ đề tự thêm.'] };
  }

  // Khôi phục Progress Meta (hoặc tự suy luận nếu bản sao lưu cũ chưa có)
  let restoredMeta: StudyProgressMeta;
  if (obj.progressMeta && typeof obj.progressMeta === 'object') {
    const pm = obj.progressMeta as Partial<StudyProgressMeta>;
    const { uniqueSorted, currentStreak, longestStreak } = computeStreaks(
      Array.isArray(pm.studyDates) ? pm.studyDates : [],
    );
    restoredMeta = {
      studyDates: uniqueSorted,
      currentStreak,
      longestStreak: Math.max(longestStreak, Number(pm.longestStreak ?? 0)),
      totalPracticeSeconds: Math.max(0, Number(pm.totalPracticeSeconds ?? 0)),
      totalQuestionsAnswered: Math.max(0, Number(pm.totalQuestionsAnswered ?? 0)),
      totalSessionsCompleted: Math.max(
        sanitizedHistory.length,
        Number(pm.totalSessionsCompleted ?? 0),
      ),
      lastStudiedAt: typeof pm.lastStudiedAt === 'string' ? pm.lastStudiedAt : null,
    };
  } else {
    restoredMeta = deriveInitialProgressMetaFromHistory(sanitizedHistory);
  }
  const resMeta = safeLocalStorageSet(STUDY_PROGRESS_META_STORAGE, restoredMeta);
  if (!resMeta.ok) {
    return { ok: false, errors: [resMeta.errorMessageVi ?? 'Lỗi ghi thống kê tiến trình.'] };
  }

  // Khôi phục bài làm dở nếu có
  if (obj.inProgressSession && typeof obj.inProgressSession === 'object') {
    const sess = obj.inProgressSession as InProgressSession;
    if (sess.testId && sess.skill && sess.scope) {
      saveInProgressSession(sess);
    }
  } else {
    clearInProgressSession();
  }

  return {
    ok: true,
    errors: [],
    summaryVi: `Đã khôi phục thành công: ${sanitizedHistory.length} lượt thi, ${wrongBank.length} câu sai, ${validCustomTests.length} đề tự thêm, chuỗi ${restoredMeta.currentStreak} ngày học${obj.inProgressSession ? ' và 1 bài làm dở' : ''}.`,
  };
}

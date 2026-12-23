import {
  AiEvaluationResult,
  AnySectionSummary,
  AptisTest,
  AttemptHistoryRecord,
  SectionScoreSummary,
  SkillKey,
  WritingAnswers,
  WrongAnswerItem,
} from '../types/aptis';

const GEMINI_API_KEY_STORAGE = 'aptis_gemini_api_key_v1';
const GEMINI_MODEL_CONFIG_STORAGE = 'aptis_gemini_model_config_v1';
const ATTEMPT_HISTORY_STORAGE = 'aptis_attempt_history_v1';
const WRITING_DRAFT_PREFIX = 'aptis_writing_draft_v1_';
const WRONG_BANK_STORAGE = 'aptis_wrong_answer_bank_v1';
const CUSTOM_TESTS_STORAGE = 'aptis_custom_tests_v1';

export interface GeminiModelConfig {
  primaryModel: string;
  fallbackModel: string;
}

export const DEFAULT_GEMINI_MODEL_CONFIG: GeminiModelConfig = {
  primaryModel: 'gemini-2.5-flash-lite',
  fallbackModel: 'gemini-2.5-flash',
};

const LEGACY_INVALID_MODEL_MAP: Record<string, string> = {
  'gemini-3.5-flash-lite': 'gemini-2.5-flash-lite',
  'gemini-3.8-flash': 'gemini-2.5-flash',
};

function sanitizeModelId(raw: string | undefined, defaultModel: string): string {
  const trimmed = raw?.trim() ?? '';
  if (!trimmed) return defaultModel;
  return LEGACY_INVALID_MODEL_MAP[trimmed.toLowerCase()] ?? trimmed;
}

export function getGeminiModelConfig(): GeminiModelConfig {
  try {
    const raw = localStorage.getItem(GEMINI_MODEL_CONFIG_STORAGE);
    if (!raw) return { ...DEFAULT_GEMINI_MODEL_CONFIG };
    const parsed = JSON.parse(raw) as Partial<GeminiModelConfig>;
    return {
      primaryModel: sanitizeModelId(parsed.primaryModel, DEFAULT_GEMINI_MODEL_CONFIG.primaryModel),
      fallbackModel:
        parsed.fallbackModel === ''
          ? ''
          : sanitizeModelId(parsed.fallbackModel, DEFAULT_GEMINI_MODEL_CONFIG.fallbackModel),
    };
  } catch {
    return { ...DEFAULT_GEMINI_MODEL_CONFIG };
  }
}

export function saveGeminiModelConfig(config: GeminiModelConfig): void {
  try {
    const sanitized: GeminiModelConfig = {
      primaryModel: config.primaryModel.trim() || DEFAULT_GEMINI_MODEL_CONFIG.primaryModel,
      fallbackModel: config.fallbackModel.trim(),
    };
    localStorage.setItem(GEMINI_MODEL_CONFIG_STORAGE, JSON.stringify(sanitized));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

export function getGeminiApiKey(): string {
  try {
    return localStorage.getItem(GEMINI_API_KEY_STORAGE) ?? '';
  } catch {
    return '';
  }
}

export function saveGeminiApiKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (!trimmed) {
      localStorage.removeItem(GEMINI_API_KEY_STORAGE);
    } else {
      localStorage.setItem(GEMINI_API_KEY_STORAGE, trimmed);
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

export function clearGeminiApiKey(): void {
  try {
    localStorage.removeItem(GEMINI_API_KEY_STORAGE);
  } catch {
    // Bỏ qua
  }
}

// Loại bỏ blob URL tạm của Speaking trước khi lưu localStorage
function sanitizeSummariesForStorage(summaries?: AnySectionSummary[]): AnySectionSummary[] | undefined {
  if (!summaries) return undefined;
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

export function getAttemptHistory(): AttemptHistoryRecord[] {
  try {
    const raw = localStorage.getItem(ATTEMPT_HISTORY_STORAGE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is AttemptHistoryRecord =>
        Boolean(item && typeof item === 'object' && typeof item.id === 'string' && typeof item.testId === 'string'),
    );
  } catch {
    return [];
  }
}

export function saveAttemptHistory(record: AttemptHistoryRecord): AttemptHistoryRecord[] {
  const current = getAttemptHistory();
  const sanitized: AttemptHistoryRecord = {
    ...record,
    summaries: sanitizeSummariesForStorage(record.summaries),
  };
  const updated = [sanitized, ...current].slice(0, 30);
  try {
    localStorage.setItem(ATTEMPT_HISTORY_STORAGE, JSON.stringify(updated));
  } catch {
    // Nếu vượt dung lượng localStorage, lưu rút gọn không kèm summaries của các bản ghi cũ nhất
    const compact = updated.map((item, idx) => (idx >= 8 ? { ...item, summaries: undefined } : item));
    try {
      localStorage.setItem(ATTEMPT_HISTORY_STORAGE, JSON.stringify(compact));
    } catch {
      // Bỏ qua
    }
  }
  return updated;
}

export function updateAttemptAiEvaluation(
  attemptId: string,
  skill: 'writing' | 'speaking',
  evaluation: AiEvaluationResult,
): AttemptHistoryRecord[] {
  const current = getAttemptHistory();
  const updated = current.map((rec) => {
    if (rec.id !== attemptId) return rec;
    const nextSkillScores: Partial<Record<SkillKey, number>> = {
      ...(rec.skillScores ?? {}),
      [skill]: evaluation.scoreOutOf50,
    };
    return {
      ...rec,
      skillScores: nextSkillScores,
      writingAiEval: skill === 'writing' ? evaluation : rec.writingAiEval,
      speakingAiEval: skill === 'speaking' ? evaluation : rec.speakingAiEval,
    };
  });
  try {
    localStorage.setItem(ATTEMPT_HISTORY_STORAGE, JSON.stringify(updated));
  } catch {
    // Bỏ qua
  }
  return updated;
}

export function clearAttemptHistory(): void {
  try {
    localStorage.removeItem(ATTEMPT_HISTORY_STORAGE);
  } catch {
    // Bỏ qua
  }
}

// ---------- SỔ TAY CÂU LÀM SAI (WRONG ANSWER BANK) ----------

export function getWrongAnswerBank(): WrongAnswerItem[] {
  try {
    const raw = localStorage.getItem(WRONG_BANK_STORAGE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WrongAnswerItem =>
        Boolean(item && typeof item === 'object' && typeof item.key === 'string'),
    );
  } catch {
    return [];
  }
}

export function addWrongAnswersFromSummaries(
  testId: string,
  testCode: string,
  summaries: AnySectionSummary[],
): WrongAnswerItem[] {
  const existing = getWrongAnswerBank();
  const map = new Map<string, WrongAnswerItem>(existing.map((item) => [item.key, item]));
  const now = new Date().toISOString();

  const scoredSections = summaries.filter(
    (s): s is SectionScoreSummary =>
      s.section === 'core' || s.section === 'reading' || s.section === 'listening',
  );

  for (const sec of scoredSections) {
    for (const rev of sec.reviews) {
      if (rev.isCorrect) continue;
      const key = `${testId}::${sec.section}::${rev.id}`;
      const prev = map.get(key);
      map.set(key, {
        key,
        testId,
        testCode,
        section: sec.section,
        questionId: rev.id,
        number: rev.number,
        partLabel: rev.partLabel,
        prompt: rev.prompt,
        userAnswerLabel: rev.userAnswerLabel,
        correctAnswerLabel: rev.correctAnswerLabel,
        explanationVi: rev.explanationVi,
        keyVocabulary: rev.keyVocabulary ?? [],
        transcriptLines: rev.transcriptLines,
        missedCount: (prev?.missedCount ?? 0) + 1,
        lastMissedAt: now,
      });
    }
  }

  const updated = Array.from(map.values()).sort((a, b) =>
    String(b.lastMissedAt ?? '').localeCompare(String(a.lastMissedAt ?? '')),
  );
  try {
    localStorage.setItem(WRONG_BANK_STORAGE, JSON.stringify(updated.slice(0, 200)));
  } catch {
    // Bỏ qua
  }
  return updated;
}

export function removeWrongAnswerItem(key: string): WrongAnswerItem[] {
  const updated = getWrongAnswerBank().filter((item) => item.key !== key);
  try {
    localStorage.setItem(WRONG_BANK_STORAGE, JSON.stringify(updated));
  } catch {
    // Bỏ qua
  }
  return updated;
}

export function clearWrongAnswerBank(): void {
  try {
    localStorage.removeItem(WRONG_BANK_STORAGE);
  } catch {
    // Bỏ qua
  }
}

// ---------- QUẢN LÝ ĐỀ THI IMPORT TỪ JSON ----------

export function getCustomTests(): AptisTest[] {
  try {
    const raw = localStorage.getItem(CUSTOM_TESTS_STORAGE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AptisTest[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomTest(newTest: AptisTest): AptisTest[] {
  const current = getCustomTests();
  const filtered = current.filter((t) => t.id !== newTest.id);
  const updated = [...filtered, newTest];
  try {
    localStorage.setItem(CUSTOM_TESTS_STORAGE, JSON.stringify(updated));
  } catch {
    throw new Error('Không đủ bộ nhớ trình duyệt (localStorage) để lưu đề thi mới.');
  }
  return updated;
}

export function deleteCustomTest(testId: string): AptisTest[] {
  const updated = getCustomTests().filter((t) => t.id !== testId);
  try {
    localStorage.setItem(CUSTOM_TESTS_STORAGE, JSON.stringify(updated));
  } catch {
    // Bỏ qua
  }
  return updated;
}

// ---------- LƯU NHÁP WRITING TỰ ĐỘNG ----------

export interface WritingDraftPayload {
  answers: WritingAnswers;
  savedAt: string;
}

export function getWritingDraft(testId: string): WritingDraftPayload | null {
  try {
    const raw = localStorage.getItem(`${WRITING_DRAFT_PREFIX}${testId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WritingDraftPayload>;
    if (!parsed?.answers || typeof parsed.answers !== 'object') return null;
    const rawAns = parsed.answers as Partial<WritingAnswers>;
    return {
      savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : new Date().toISOString(),
      answers: {
        part1: rawAns.part1 && typeof rawAns.part1 === 'object' ? rawAns.part1 : {},
        part2: typeof rawAns.part2 === 'string' ? rawAns.part2 : '',
        part3: rawAns.part3 && typeof rawAns.part3 === 'object' ? rawAns.part3 : {},
        part4Informal: typeof rawAns.part4Informal === 'string' ? rawAns.part4Informal : '',
        part4Formal: typeof rawAns.part4Formal === 'string' ? rawAns.part4Formal : '',
      },
    };
  } catch {
    return null;
  }
}

export function saveWritingDraft(testId: string, answers: WritingAnswers): string {
  const savedAt = new Date().toISOString();
  try {
    const payload: WritingDraftPayload = { answers, savedAt };
    localStorage.setItem(`${WRITING_DRAFT_PREFIX}${testId}`, JSON.stringify(payload));
  } catch {
    // Bỏ qua
  }
  return savedAt;
}

export function clearWritingDraft(testId: string): void {
  try {
    localStorage.removeItem(`${WRITING_DRAFT_PREFIX}${testId}`);
  } catch {
    // Bỏ qua
  }
}

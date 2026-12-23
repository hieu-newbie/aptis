import { useCallback, useMemo, useState } from 'react';
import {
  AnySectionSummary,
  AptisTest,
  AttemptHistoryRecord,
  PracticeScope,
  SectionScoreSummary,
  SkillKey,
} from '../types/aptis';
import { scaleTo50, score50ToCefr } from '../utils/scoring';
import {
  clearInProgressSession,
  exportFullBackupJson,
  getInProgressSession,
  getStudyProgressMeta,
  InProgressSession,
  recordCompletedProgressMeta,
  restoreFullBackupJson,
  RestoreBackupResult,
  saveInProgressSession,
  StudyProgressMeta,
} from '../utils/progressStorage';

export interface SkillProgressStat {
  skill: SkillKey;
  label: string;
  attempts: number;
  avgScore50: number | null;
  bestScore50: number | null;
  cefr: string;
}

export interface TestProgressStat {
  testId: string;
  code: string;
  title: string;
  completedSkillsCount: number;
  completionPercent: number;
  bestSkills: Partial<Record<SkillKey, number>>;
}

export interface TrendPoint {
  id: string;
  label: string;
  dateLabel: string;
  score50: number;
  testCode: string;
  scopeLabel: string;
}

export interface WeakSpotRecommendation {
  id: string;
  title: string;
  accuracyPercent: number;
  reasonVi: string;
  recommendedScope: PracticeScope;
  recommendedTestId: string;
}

const SKILL_LABELS: Record<SkillKey, string> = {
  core: 'Core (Grammar & Vocab)',
  reading: 'Reading',
  listening: 'Listening',
  writing: 'Writing',
  speaking: 'Speaking',
};

function inferPartScope(skill: 'core' | 'reading' | 'listening', partLabel: string): PracticeScope {
  const lower = partLabel.toLowerCase();
  if (skill === 'core') {
    if (lower.includes('part 1') || lower.includes('grammar')) return 'core-part1';
    if (lower.includes('part 2') || lower.includes('vocab')) return 'core-part2';
    return 'core-full';
  }
  if (skill === 'reading') {
    if (lower.includes('part 1')) return 'reading-part1';
    if (lower.includes('part 2')) return 'reading-part2';
    if (lower.includes('part 3')) return 'reading-part3';
    if (lower.includes('part 4')) return 'reading-part4';
    return 'reading-full';
  }
  if (lower.includes('part 1')) return 'listening-part1';
  if (lower.includes('part 2')) return 'listening-part2';
  if (lower.includes('part 3')) return 'listening-part3';
  if (lower.includes('part 4')) return 'listening-part4';
  return 'listening-full';
}

export function useStudyProgress(
  tests: AptisTest[],
  history: AttemptHistoryRecord[],
  selectedTestId: string,
) {
  const [inProgressSession, setInProgressSession] = useState<InProgressSession | null>(() =>
    getInProgressSession(),
  );
  const [progressMeta, setProgressMeta] = useState<StudyProgressMeta>(() =>
    getStudyProgressMeta(),
  );
  const [quotaError, setQuotaError] = useState<string | null>(null);

  const persistInProgress = useCallback((session: InProgressSession) => {
    const res = saveInProgressSession(session);
    if (res.quotaExceeded && res.errorMessageVi) {
      setQuotaError(res.errorMessageVi);
    }
    setInProgressSession(session);
  }, []);

  const discardInProgress = useCallback(() => {
    clearInProgressSession();
    setInProgressSession(null);
  }, []);

  const recordSessionCompletion = useCallback((summaries: AnySectionSummary[]) => {
    clearInProgressSession();
    setInProgressSession(null);
    const { meta, writeResult } = recordCompletedProgressMeta(summaries);
    setProgressMeta(meta);
    if (writeResult.quotaExceeded && writeResult.errorMessageVi) {
      setQuotaError(writeResult.errorMessageVi);
    }
  }, []);

  const refreshProgressFromStorage = useCallback(() => {
    setInProgressSession(getInProgressSession());
    setProgressMeta(getStudyProgressMeta());
  }, []);

  const handleExportFullBackup = useCallback(() => {
    exportFullBackupJson();
  }, []);

  const handleRestoreFullBackup = useCallback((raw: unknown): RestoreBackupResult => {
    const result = restoreFullBackupJson(raw);
    if (result.ok) {
      setInProgressSession(getInProgressSession());
      setProgressMeta(getStudyProgressMeta());
      setQuotaError(null);
    }
    return result;
  }, []);

  // 1. Thống kê từng kỹ năng (Core, Reading, Listening, Writing, Speaking)
  const skillStats: SkillProgressStat[] = useMemo(() => {
    const buckets: Record<SkillKey, number[]> = {
      core: [],
      reading: [],
      listening: [],
      writing: [],
      speaking: [],
    };

    for (const rec of history) {
      if (rec.skillScores) {
        for (const key of Object.keys(buckets) as SkillKey[]) {
          const score = rec.skillScores[key];
          if (typeof score === 'number' && !Number.isNaN(score)) {
            buckets[key].push(score);
          }
        }
      }
      if (rec.writingAiEval && rec.skillScores?.writing === undefined) {
        buckets.writing.push(rec.writingAiEval.scoreOutOf50);
      }
      if (rec.speakingAiEval && rec.skillScores?.speaking === undefined) {
        buckets.speaking.push(rec.speakingAiEval.scoreOutOf50);
      }
    }

    return (['core', 'reading', 'listening', 'writing', 'speaking'] as SkillKey[]).map((skill) => {
      const scores = buckets[skill];
      if (scores.length === 0) {
        return {
          skill,
          label: SKILL_LABELS[skill],
          attempts: 0,
          avgScore50: null,
          bestScore50: null,
          cefr: '—',
        };
      }
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      const best = Math.max(...scores);
      return {
        skill,
        label: SKILL_LABELS[skill],
        attempts: scores.length,
        avgScore50: avg,
        bestScore50: best,
        cefr: score50ToCefr(avg),
      };
    });
  }, [history]);

  // 2. Tiến độ từng bộ đề (Đề 1–5 & đề tự Import)
  const testStats: TestProgressStat[] = useMemo(() => {
    return tests.map((t) => {
      const bestSkills: Partial<Record<SkillKey, number>> = {};
      const completedSet = new Set<SkillKey>();

      for (const rec of history) {
        if (rec.testId !== t.id) continue;
        if (rec.skillScores) {
          for (const [k, score] of Object.entries(rec.skillScores)) {
            const sk = k as SkillKey;
            if (typeof score === 'number') {
              completedSet.add(sk);
              if (bestSkills[sk] === undefined || score > (bestSkills[sk] ?? 0)) {
                bestSkills[sk] = score;
              }
            }
          }
        }
        if (rec.summaries) {
          for (const s of rec.summaries) {
            completedSet.add(s.section);
          }
        }
      }

      const completedSkillsCount = completedSet.size;
      return {
        testId: t.id,
        code: t.code,
        title: t.title,
        completedSkillsCount,
        completionPercent: Math.round((completedSkillsCount / 5) * 100),
        bestSkills,
      };
    });
  }, [tests, history]);

  // 3. Dữ liệu biểu đồ xu hướng điểm (12 lượt thi gần nhất theo chiều thời gian)
  const trendPoints: TrendPoint[] = useMemo(() => {
    const scoredHistory = history
      .filter((rec) => {
        const hasNumericSkill =
          rec.skillScores && Object.values(rec.skillScores).some((v) => typeof v === 'number');
        return rec.totalQuestions > 0 || hasNumericSkill;
      })
      .slice(0, 12)
      .reverse();

    return scoredHistory.map((rec, idx) => {
      let score50 = 0;
      if (rec.totalQuestions > 0) {
        score50 = scaleTo50(rec.totalCorrect, rec.totalQuestions);
      } else if (rec.skillScores) {
        const vals = Object.values(rec.skillScores).filter(
          (v): v is number => typeof v === 'number',
        );
        score50 = vals.length > 0 ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
      }
      const d = new Date(rec.completedAt);
      const dateLabel = Number.isNaN(d.getTime())
        ? `#${idx + 1}`
        : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;

      return {
        id: rec.id,
        label: `#${idx + 1}`,
        dateLabel,
        score50,
        testCode: rec.testTitle,
        scopeLabel: rec.scopeLabel,
      };
    });
  }, [history]);

  // 4. Gợi ý ôn tập thông minh (1–2 kỹ năng / Part có tỉ lệ đúng thấp nhất)
  const recommendations: WeakSpotRecommendation[] = useMemo(() => {
    const partAccMap = new Map<
      string,
      {
        skill: 'core' | 'reading' | 'listening';
        partLabel: string;
        correct: number;
        total: number;
      }
    >();

    for (const rec of history) {
      if (!rec.summaries) continue;
      for (const s of rec.summaries) {
        if (s.section !== 'core' && s.section !== 'reading' && s.section !== 'listening') continue;
        const scored = s as SectionScoreSummary;
        for (const pb of scored.partBreakdown) {
          if (pb.total <= 0) continue;
          const mapKey = `${scored.section}::${pb.partLabel}`;
          const prev = partAccMap.get(mapKey);
          if (prev) {
            prev.correct += pb.correct;
            prev.total += pb.total;
          } else {
            partAccMap.set(mapKey, {
              skill: scored.section,
              partLabel: pb.partLabel,
              correct: pb.correct,
              total: pb.total,
            });
          }
        }
      }
    }

    const candidates: WeakSpotRecommendation[] = [];

    for (const [key, item] of partAccMap.entries()) {
      const pct = Math.round((item.correct / item.total) * 100);
      candidates.push({
        id: key,
        title: `${SKILL_LABELS[item.skill]} — ${item.partLabel}`,
        accuracyPercent: pct,
        reasonVi: `Tỉ lệ đúng hiện tại đạt ${pct}% (${item.correct}/${item.total} câu). Nên luyện tập trung lại phần này để nâng bậc CEFR.`,
        recommendedScope: inferPartScope(item.skill, item.partLabel),
        recommendedTestId: selectedTestId,
      });
    }

    // Bổ sung Writing / Speaking nếu đã chấm AI và điểm thấp (< 35/50)
    for (const st of skillStats) {
      if ((st.skill === 'writing' || st.skill === 'speaking') && st.avgScore50 !== null) {
        const pct = Math.round((st.avgScore50 / 50) * 100);
        candidates.push({
          id: `skill-${st.skill}`,
          title: `${st.label} (AI trung bình ${st.avgScore50}/50)`,
          accuracyPercent: pct,
          reasonVi: `Điểm trung bình AI đạt ${st.avgScore50}/50 (CEFR ${st.cefr}). Hãy luyện thêm cấu trúc câu phức và từ nối học thuật.`,
          recommendedScope: st.skill === 'writing' ? 'writing-full' : 'speaking-full',
          recommendedTestId: selectedTestId,
        });
      }
    }

    return candidates
      .sort((a, b) => a.accuracyPercent - b.accuracyPercent)
      .slice(0, 2);
  }, [history, skillStats, selectedTestId]);

  return {
    inProgressSession,
    progressMeta,
    quotaError,
    dismissQuotaError: () => setQuotaError(null),
    persistInProgress,
    discardInProgress,
    recordSessionCompletion,
    refreshProgressFromStorage,
    handleExportFullBackup,
    handleRestoreFullBackup,
    skillStats,
    testStats,
    trendPoints,
    recommendations,
  };
}

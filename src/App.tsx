import { useCallback, useMemo, useState } from 'react';
import { AlertTriangle, Download, X } from 'lucide-react';
import { CoreModule } from './components/CoreModule';
import { HomeScreen } from './components/HomeScreen';
import { ImportTestModal } from './components/ImportTestModal';
import { InstructionsScreen } from './components/InstructionsScreen';
import { ListeningModule } from './components/ListeningModule';
import { ReadingModule } from './components/ReadingModule';
import { ResultScreen } from './components/ResultScreen';
import { SettingsModal } from './components/SettingsModal';
import { SpeakingModule } from './components/SpeakingModule';
import { WritingModule } from './components/WritingModule';
import { WrongAnswerBankModal } from './components/WrongAnswerBankModal';
import { getTestById, mergeAllTests } from './data/tests';
import { useStudyProgress } from './hooks/useStudyProgress';
import {
  AiEvaluationResult,
  AnySectionSummary,
  AptisTest,
  AttemptHistoryRecord,
  ExamMode,
  PracticeScope,
  SectionScoreSummary,
  SkillKey,
  WrongAnswerItem,
} from './types/aptis';
import { InProgressSession } from './utils/progressStorage';
import { estimateCefrBand, getScopeTimeLimitSeconds, scaleTo50 } from './utils/scoring';
import {
  addWrongAnswersFromSummaries,
  clearAttemptHistory,
  clearWrongAnswerBank,
  deleteCustomTest,
  getAttemptHistory,
  getCustomTests,
  getGeminiApiKey,
  getWrongAnswerBank,
  removeWrongAnswerItem,
  saveAttemptHistory,
  saveCustomTest,
  updateAttemptAiEvaluation,
} from './utils/storage';

type ScreenState =
  | { view: 'home' }
  | {
      view: 'instructions';
      mode: ExamMode;
      scope: PracticeScope;
      useTimer: boolean;
      collectedSummaries: AnySectionSummary[];
    }
  | {
      view: 'active_core';
      mode: ExamMode;
      scope: 'core-full' | 'core-part1' | 'core-part2';
      useTimer: boolean;
      collectedSummaries: AnySectionSummary[];
      resumedSession?: InProgressSession | null;
    }
  | {
      view: 'active_reading';
      mode: ExamMode;
      scope:
        | 'reading-full'
        | 'reading-part1'
        | 'reading-part2'
        | 'reading-part3'
        | 'reading-part4';
      useTimer: boolean;
      collectedSummaries: AnySectionSummary[];
      resumedSession?: InProgressSession | null;
    }
  | {
      view: 'active_listening';
      mode: ExamMode;
      scope:
        | 'listening-full'
        | 'listening-part1'
        | 'listening-part2'
        | 'listening-part3'
        | 'listening-part4';
      useTimer: boolean;
      collectedSummaries: AnySectionSummary[];
      resumedSession?: InProgressSession | null;
    }
  | {
      view: 'active_writing';
      mode: ExamMode;
      scope:
        | 'writing-full'
        | 'writing-part1'
        | 'writing-part2'
        | 'writing-part3'
        | 'writing-part4';
      useTimer: boolean;
      collectedSummaries: AnySectionSummary[];
      resumedSession?: InProgressSession | null;
    }
  | {
      view: 'active_speaking';
      mode: ExamMode;
      scope:
        | 'speaking-full'
        | 'speaking-part1'
        | 'speaking-part2'
        | 'speaking-part3'
        | 'speaking-part4';
      useTimer: boolean;
      collectedSummaries: AnySectionSummary[];
      resumedSession?: InProgressSession | null;
    }
  | {
      view: 'result';
      attemptId: string;
      testTitle: string;
      mode: ExamMode;
      lastScope: PracticeScope;
      lastUseTimer: boolean;
      summaries: AnySectionSummary[];
      writingAiEval?: AiEvaluationResult | null;
      speakingAiEval?: AiEvaluationResult | null;
    };

export default function App() {
  const [customTests, setCustomTests] = useState<AptisTest[]>(() => getCustomTests());
  const allTests = useMemo(() => mergeAllTests(customTests), [customTests]);

  const [selectedTestId, setSelectedTestId] = useState<string>(() => allTests[0].id);
  const [screen, setScreen] = useState<ScreenState>({ view: 'home' });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isWrongBankOpen, setIsWrongBankOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean>(() => Boolean(getGeminiApiKey()));
  const [history, setHistory] = useState<AttemptHistoryRecord[]>(() => getAttemptHistory());
  const [wrongBank, setWrongBank] = useState<WrongAnswerItem[]>(() => getWrongAnswerBank());

  const activeTest = getTestById(selectedTestId, allTests);

  const {
    inProgressSession,
    progressMeta,
    quotaError,
    dismissQuotaError,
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
  } = useStudyProgress(allTests, history, selectedTestId);

  const buildSnapshotHandler = useCallback(
    (
      skill: SkillKey,
      mode: ExamMode,
      scope: PracticeScope,
      useTimer: boolean,
      collectedSummaries: AnySectionSummary[],
    ) =>
      (patch: Partial<InProgressSession>) => {
        const session: InProgressSession = {
          testId: activeTest.id,
          testCode: activeTest.code,
          testTitle: activeTest.title,
          mode,
          skill,
          scope,
          useTimer,
          currentStepIndex: 0,
          remainingSeconds: null,
          flaggedIds: [],
          collectedSummaries,
          answeredCount: 0,
          totalCount: 0,
          updatedAt: new Date().toISOString(),
          ...patch,
        };
        persistInProgress(session);
      },
    [activeTest.code, activeTest.id, activeTest.title, persistInProgress],
  );

  const handleResumeSession = (session: InProgressSession) => {
    const matchedTest = allTests.find((t) => t.id === session.testId);
    if (matchedTest) {
      setSelectedTestId(matchedTest.id);
    }
    const collected = session.collectedSummaries ?? [];
    if (session.skill === 'core') {
      setScreen({
        view: 'active_core',
        mode: session.mode,
        scope: session.scope as 'core-full' | 'core-part1' | 'core-part2',
        useTimer: session.useTimer,
        collectedSummaries: collected,
        resumedSession: session,
      });
    } else if (session.skill === 'reading') {
      setScreen({
        view: 'active_reading',
        mode: session.mode,
        scope: session.scope as
          | 'reading-full'
          | 'reading-part1'
          | 'reading-part2'
          | 'reading-part3'
          | 'reading-part4',
        useTimer: session.useTimer,
        collectedSummaries: collected,
        resumedSession: session,
      });
    } else if (session.skill === 'listening') {
      setScreen({
        view: 'active_listening',
        mode: session.mode,
        scope: session.scope as
          | 'listening-full'
          | 'listening-part1'
          | 'listening-part2'
          | 'listening-part3'
          | 'listening-part4',
        useTimer: session.useTimer,
        collectedSummaries: collected,
        resumedSession: session,
      });
    } else if (session.skill === 'writing') {
      setScreen({
        view: 'active_writing',
        mode: session.mode,
        scope: session.scope as
          | 'writing-full'
          | 'writing-part1'
          | 'writing-part2'
          | 'writing-part3'
          | 'writing-part4',
        useTimer: session.useTimer,
        collectedSummaries: collected,
        resumedSession: session,
      });
    } else {
      setScreen({
        view: 'active_speaking',
        mode: session.mode,
        scope: session.scope as
          | 'speaking-full'
          | 'speaking-part1'
          | 'speaking-part2'
          | 'speaking-part3'
          | 'speaking-part4',
        useTimer: session.useTimer,
        collectedSummaries: collected,
        resumedSession: session,
      });
    }
  };

  const handleBackupRestored = () => {
    const nextCustomTests = getCustomTests();
    setCustomTests(nextCustomTests);
    setHistory(getAttemptHistory());
    setWrongBank(getWrongAnswerBank());
    refreshProgressFromStorage();
  };

  const recordCompletedAttempt = (
    mode: ExamMode,
    scopeLabel: string,
    summaries: AnySectionSummary[],
  ): string => {
    const scored = summaries.filter(
      (s): s is SectionScoreSummary =>
        s.section === 'core' || s.section === 'reading' || s.section === 'listening',
    );
    const totalCorrect = scored.reduce((acc, s) => acc + s.correctCount, 0);
    const totalQuestions = scored.reduce((acc, s) => acc + s.totalCount, 0);
    const percentage =
      totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const skillScores: Partial<Record<SkillKey, number>> = {};
    for (const s of scored) {
      skillScores[s.section] = scaleTo50(s.correctCount, s.totalCount);
    }

    const attemptId = `att-${Date.now()}`;
    const record: AttemptHistoryRecord = {
      id: attemptId,
      testId: activeTest.id,
      testTitle: activeTest.code,
      mode,
      scopeLabel,
      completedAt: new Date().toISOString(),
      totalCorrect,
      totalQuestions,
      percentage,
      cefrEstimate: totalQuestions > 0 ? estimateCefrBand(percentage) : 'AI/Sample',
      skillScores,
      summaries,
    };

    setHistory(saveAttemptHistory(record));
    setWrongBank(addWrongAnswersFromSummaries(activeTest.id, activeTest.code, summaries));
    recordSessionCompletion(summaries);
    return attemptId;
  };

  // Exam Mode: Core -> Reading -> Listening -> Writing -> Speaking -> Score Report
  const handleStartExamMode = () => {
    setScreen({
      view: 'instructions',
      mode: 'exam',
      scope: 'core-full',
      useTimer: true,
      collectedSummaries: [],
    });
  };

  const handleStartPracticeScope = (scope: PracticeScope, useTimer: boolean) => {
    setScreen({
      view: 'instructions',
      mode: 'practice',
      scope,
      useTimer,
      collectedSummaries: [],
    });
  };

  const handleReviewHistoryRecord = (record: AttemptHistoryRecord) => {
    if (!record.summaries || record.summaries.length === 0) return;
    const matchedTest = allTests.find((t) => t.id === record.testId);
    if (matchedTest) {
      setSelectedTestId(matchedTest.id);
    }
    setScreen({
      view: 'result',
      attemptId: record.id,
      testTitle: matchedTest ? matchedTest.title : `${record.testTitle} — ${record.scopeLabel}`,
      mode: record.mode,
      lastScope: 'core-full',
      lastUseTimer: true,
      summaries: record.summaries,
      writingAiEval: record.writingAiEval ?? null,
      speakingAiEval: record.speakingAiEval ?? null,
    });
  };

  const getInstructionsMeta = (scope: PracticeScope) => {
    switch (scope) {
      case 'core-full':
        return {
          title: 'Core — Grammar & Vocabulary (Full)',
          totalQuestions: activeTest.core.totalQuestions,
          instructions: activeTest.core.instructions,
        };
      case 'core-part1':
        return {
          title: 'Core — Part 1: Grammar',
          totalQuestions: activeTest.core.part1Grammar.length,
          instructions: [
            'This practice focuses on Core Part 1: Grammar (25 multiple-choice questions).',
            'Choose the best word or phrase (A, B, or C) to complete each sentence or dialogue.',
          ],
        };
      case 'core-part2':
        return {
          title: 'Core — Part 2: Vocabulary',
          totalQuestions: activeTest.core.part2VocabGroups.reduce((a, g) => a + g.items.length, 0),
          instructions: [
            'This practice focuses on Core Part 2: Vocabulary (5 groups × 5 items = 25 questions).',
            'Each group provides a drop-down list of 10 words covering Synonyms, Definitions, Sentence Completion, and Collocations.',
          ],
        };
      case 'reading-full':
        return {
          title: 'Reading — Full Section (4 Parts)',
          totalQuestions: activeTest.reading.totalQuestions,
          instructions: activeTest.reading.instructions,
        };
      case 'reading-part1':
        return {
          title: 'Reading — Part 1: Email Gap-fill',
          totalQuestions: activeTest.reading.part1.blanks.length,
          instructions: [
            'Read the short email carefully and select one word (A, B, or C) to fill each of the 5 gaps.',
          ],
        };
      case 'reading-part2':
        return {
          title: 'Reading — Part 2: Text Cohesion',
          totalQuestions: 10,
          instructions: [
            'You will complete two short texts (Part 2A and Part 2B).',
            'Put the 5 shuffled sentences into the correct logical order (1 to 5) after the fixed opening sentence.',
          ],
        };
      case 'reading-part3':
        return {
          title: 'Reading — Part 3: Opinion Matching',
          totalQuestions: activeTest.reading.part3.questions.length,
          instructions: [
            'Read the four people’s opinions (A–D) on the left and match each of the 7 questions on the right.',
          ],
        };
      case 'reading-part4':
        return {
          title: 'Reading — Part 4: Long Text Comprehension',
          totalQuestions: activeTest.reading.part4.paragraphs.length,
          instructions: [
            'Match each of the 7 numbered paragraphs with the most suitable heading from a list of 8 headings (1 extra distractor).',
          ],
        };
      case 'listening-full':
        return {
          title: 'Listening — Full Section (4 Parts)',
          totalQuestions: activeTest.listening.totalItems,
          instructions: activeTest.listening.instructions,
        };
      case 'listening-part1':
        return {
          title: 'Listening — Part 1: Short Messages',
          totalQuestions: activeTest.listening.part1.length,
          instructions: [
            'Listen to 13 independent short recordings using British English voices and choose A, B, or C.',
          ],
        };
      case 'listening-part2':
        return {
          title: 'Listening — Part 2: 4 Speakers Matching',
          totalQuestions: activeTest.listening.part2.speakers.length,
          instructions: [
            'Listen to 4 speakers (A, B, C, D) and match each speaker to one statement from a list of 6 options (2 extra).',
          ],
        };
      case 'listening-part3':
        return {
          title: 'Listening — Part 3: Opinion Matching (Man / Woman / Both)',
          totalQuestions: activeTest.listening.part3.statements.length,
          instructions: [
            'Listen to the dialogue between a Man and a Woman and decide who expresses each of the 4 opinions.',
          ],
        };
      case 'listening-part4':
        return {
          title: 'Listening — Part 4: Two Monologues',
          totalQuestions: 4,
          instructions: [
            'Listen to 2 longer monologues and answer 2 multiple-choice questions for each about attitude, opinion, or implication.',
          ],
        };
      case 'writing-full':
        return {
          title: `Writing — ${activeTest.writing.clubName} (4 Parts)`,
          totalQuestions: 11,
          instructions: activeTest.writing.instructions,
        };
      case 'writing-part1':
        return {
          title: 'Writing — Part 1: Word-level (1–5 words)',
          totalQuestions: 5,
          instructions: [
            'Answer 5 short personal information questions about the club using 1 to 5 words each.',
          ],
        };
      case 'writing-part2':
        return {
          title: 'Writing — Part 2: Short Text (20–30 words)',
          totalQuestions: 1,
          instructions: [
            'Complete the club membership form question in full sentences using 20 to 30 words.',
          ],
        };
      case 'writing-part3':
        return {
          title: 'Writing — Part 3: Chat Room Responses (30–40 words)',
          totalQuestions: 3,
          instructions: [
            'Reply to 3 fellow club members in the online chat room using 30 to 40 words per response.',
          ],
        };
      case 'writing-part4':
        return {
          title: 'Writing — Part 4: Informal & Formal Emails',
          totalQuestions: 2,
          instructions: [
            'Read the club manager’s announcement and write an informal email (40–50 words) and a formal email (120–150 words).',
          ],
        };
      case 'speaking-full':
        return {
          title: 'Speaking — Full Section (4 Parts)',
          totalQuestions: 10,
          instructions: activeTest.speaking.instructions,
        };
      case 'speaking-part1':
        return {
          title: 'Speaking — Part 1: Personal Questions (30s each)',
          totalQuestions: 3,
          instructions: [
            'Test your microphone first, then answer 3 personal questions (30 seconds per question).',
          ],
        };
      case 'speaking-part2':
        return {
          title: 'Speaking — Part 2: Describe a Picture (45s each)',
          totalQuestions: 3,
          instructions: [
            'Describe the illustrated scene in detail and answer 2 follow-up questions (45 seconds each).',
          ],
        };
      case 'speaking-part3':
        return {
          title: 'Speaking — Part 3: Compare Two Pictures (45s each)',
          totalQuestions: 3,
          instructions: [
            'Compare the two illustrated scenes side by side and answer 2 follow-up questions (45 seconds each).',
          ],
        };
      case 'speaking-part4':
        return {
          title: 'Speaking — Part 4: Long Turn (60s Prep + 120s Speak)',
          totalQuestions: 1,
          instructions: [
            'Use the 60-second preparation timer and on-screen Scratchpad to plan notes for 3 questions, then speak continuously for 120 seconds.',
          ],
        };
    }
  };

  return (
    <>
      {quotaError && (
        <div className="sticky top-0 z-50 border-b border-amber-300 bg-amber-50 px-4 py-2.5 text-amber-950 shadow-sm">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-medium">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
              <span>{quotaError}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportFullBackup}
                className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2.5 py-1 font-bold text-white hover:bg-amber-700"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Xuất file Sao lưu (.json)</span>
              </button>
              <button
                type="button"
                onClick={dismissQuotaError}
                className="rounded p-1 text-amber-800 hover:bg-amber-200/60"
                aria-label="Đóng cảnh báo bộ nhớ"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {screen.view === 'home' && (
        <HomeScreen
          tests={allTests}
          selectedTestId={selectedTestId}
          onSelectTest={setSelectedTestId}
          hasApiKey={hasApiKey}
          onOpenSettings={() => setIsSettingsOpen(true)}
          wrongBankCount={wrongBank.length}
          onOpenWrongBank={() => setIsWrongBankOpen(true)}
          onOpenImportModal={() => setIsImportModalOpen(true)}
          history={history}
          onReviewHistoryRecord={handleReviewHistoryRecord}
          onClearHistory={() => {
            clearAttemptHistory();
            setHistory([]);
          }}
          onStartExamMode={handleStartExamMode}
          onStartPracticeScope={handleStartPracticeScope}
          inProgressSession={inProgressSession}
          onResumeSession={handleResumeSession}
          onDiscardInProgress={discardInProgress}
          progressMeta={progressMeta}
          skillStats={skillStats}
          testStats={testStats}
          trendPoints={trendPoints}
          recommendations={recommendations}
          onExportFullBackup={handleExportFullBackup}
          onRestoreFullBackup={handleRestoreFullBackup}
          onBackupRestored={handleBackupRestored}
        />
      )}

      {screen.view === 'instructions' && (() => {
        const meta = getInstructionsMeta(screen.scope);
        const limit =
          screen.useTimer || screen.scope.startsWith('speaking')
            ? getScopeTimeLimitSeconds(activeTest, screen.scope)
            : null;

        return (
          <InstructionsScreen
            testCode={activeTest.code}
            sectionTitle={meta.title}
            mode={screen.mode}
            timeLimitSeconds={limit}
            totalQuestions={meta.totalQuestions}
            instructions={meta.instructions}
            onBack={() => setScreen({ view: 'home' })}
            onStart={() => {
              if (screen.collectedSummaries.length === 0) {
                discardInProgress();
              }
              if (screen.scope.startsWith('core')) {
                setScreen({
                  view: 'active_core',
                  mode: screen.mode,
                  scope: screen.scope as 'core-full' | 'core-part1' | 'core-part2',
                  useTimer: screen.useTimer,
                  collectedSummaries: screen.collectedSummaries,
                  resumedSession: null,
                });
              } else if (screen.scope.startsWith('reading')) {
                setScreen({
                  view: 'active_reading',
                  mode: screen.mode,
                  scope: screen.scope as
                    | 'reading-full'
                    | 'reading-part1'
                    | 'reading-part2'
                    | 'reading-part3'
                    | 'reading-part4',
                  useTimer: screen.useTimer,
                  collectedSummaries: screen.collectedSummaries,
                  resumedSession: null,
                });
              } else if (screen.scope.startsWith('listening')) {
                setScreen({
                  view: 'active_listening',
                  mode: screen.mode,
                  scope: screen.scope as
                    | 'listening-full'
                    | 'listening-part1'
                    | 'listening-part2'
                    | 'listening-part3'
                    | 'listening-part4',
                  useTimer: screen.useTimer,
                  collectedSummaries: screen.collectedSummaries,
                  resumedSession: null,
                });
              } else if (screen.scope.startsWith('writing')) {
                setScreen({
                  view: 'active_writing',
                  mode: screen.mode,
                  scope: screen.scope as
                    | 'writing-full'
                    | 'writing-part1'
                    | 'writing-part2'
                    | 'writing-part3'
                    | 'writing-part4',
                  useTimer: screen.useTimer,
                  collectedSummaries: screen.collectedSummaries,
                  resumedSession: null,
                });
              } else {
                setScreen({
                  view: 'active_speaking',
                  mode: screen.mode,
                  scope: screen.scope as
                    | 'speaking-full'
                    | 'speaking-part1'
                    | 'speaking-part2'
                    | 'speaking-part3'
                    | 'speaking-part4',
                  useTimer: screen.useTimer,
                  collectedSummaries: screen.collectedSummaries,
                  resumedSession: null,
                });
              }
            }}
          />
        );
      })()}

      {screen.view === 'active_core' && (
        <CoreModule
          key={`core-${activeTest.id}-${screen.scope}-${screen.mode}-${screen.resumedSession ? 'resume' : 'new'}`}
          test={activeTest}
          mode={screen.mode}
          scope={screen.scope}
          timeLimitSeconds={
            screen.useTimer ? getScopeTimeLimitSeconds(activeTest, screen.scope) : null
          }
          initialSession={screen.resumedSession ?? null}
          onProgressSnapshot={buildSnapshotHandler(
            'core',
            screen.mode,
            screen.scope,
            screen.useTimer,
            screen.collectedSummaries,
          )}
          onComplete={(coreSummary) => {
            const nextSummaries = [...screen.collectedSummaries, coreSummary];
            if (screen.mode === 'exam') {
              setScreen({
                view: 'instructions',
                mode: 'exam',
                scope: 'reading-full',
                useTimer: true,
                collectedSummaries: nextSummaries,
              });
            } else {
              const attemptId = recordCompletedAttempt('practice', coreSummary.title, nextSummaries);
              setScreen({
                view: 'result',
                attemptId,
                testTitle: activeTest.title,
                mode: 'practice',
                lastScope: screen.scope,
                lastUseTimer: screen.useTimer,
                summaries: nextSummaries,
              });
            }
          }}
        />
      )}

      {screen.view === 'active_reading' && (
        <ReadingModule
          key={`reading-${activeTest.id}-${screen.scope}-${screen.mode}-${screen.resumedSession ? 'resume' : 'new'}`}
          test={activeTest}
          mode={screen.mode}
          scope={screen.scope}
          timeLimitSeconds={
            screen.useTimer ? getScopeTimeLimitSeconds(activeTest, screen.scope) : null
          }
          initialSession={screen.resumedSession ?? null}
          onProgressSnapshot={buildSnapshotHandler(
            'reading',
            screen.mode,
            screen.scope,
            screen.useTimer,
            screen.collectedSummaries,
          )}
          onComplete={(readingSummary) => {
            const nextSummaries = [...screen.collectedSummaries, readingSummary];
            if (screen.mode === 'exam') {
              setScreen({
                view: 'instructions',
                mode: 'exam',
                scope: 'listening-full',
                useTimer: true,
                collectedSummaries: nextSummaries,
              });
            } else {
              const attemptId = recordCompletedAttempt(
                'practice',
                readingSummary.title,
                nextSummaries,
              );
              setScreen({
                view: 'result',
                attemptId,
                testTitle: activeTest.title,
                mode: 'practice',
                lastScope: screen.scope,
                lastUseTimer: screen.useTimer,
                summaries: nextSummaries,
              });
            }
          }}
        />
      )}

      {screen.view === 'active_listening' && (
        <ListeningModule
          key={`listening-${activeTest.id}-${screen.scope}-${screen.mode}-${screen.resumedSession ? 'resume' : 'new'}`}
          test={activeTest}
          mode={screen.mode}
          scope={screen.scope}
          timeLimitSeconds={
            screen.useTimer ? getScopeTimeLimitSeconds(activeTest, screen.scope) : null
          }
          initialSession={screen.resumedSession ?? null}
          onProgressSnapshot={buildSnapshotHandler(
            'listening',
            screen.mode,
            screen.scope,
            screen.useTimer,
            screen.collectedSummaries,
          )}
          onComplete={(listeningSummary) => {
            const nextSummaries = [...screen.collectedSummaries, listeningSummary];
            if (screen.mode === 'exam') {
              setScreen({
                view: 'instructions',
                mode: 'exam',
                scope: 'writing-full',
                useTimer: true,
                collectedSummaries: nextSummaries,
              });
            } else {
              const attemptId = recordCompletedAttempt(
                'practice',
                listeningSummary.title,
                nextSummaries,
              );
              setScreen({
                view: 'result',
                attemptId,
                testTitle: activeTest.title,
                mode: 'practice',
                lastScope: screen.scope,
                lastUseTimer: screen.useTimer,
                summaries: nextSummaries,
              });
            }
          }}
        />
      )}

      {screen.view === 'active_writing' && (
        <WritingModule
          key={`writing-${activeTest.id}-${screen.scope}-${screen.mode}-${screen.resumedSession ? 'resume' : 'new'}`}
          test={activeTest}
          mode={screen.mode}
          scope={screen.scope}
          timeLimitSeconds={
            screen.useTimer ? getScopeTimeLimitSeconds(activeTest, screen.scope) : null
          }
          initialSession={screen.resumedSession ?? null}
          onProgressSnapshot={buildSnapshotHandler(
            'writing',
            screen.mode,
            screen.scope,
            screen.useTimer,
            screen.collectedSummaries,
          )}
          onComplete={(writingSummary) => {
            const nextSummaries = [...screen.collectedSummaries, writingSummary];
            if (screen.mode === 'exam') {
              setScreen({
                view: 'instructions',
                mode: 'exam',
                scope: 'speaking-full',
                useTimer: true,
                collectedSummaries: nextSummaries,
              });
            } else {
              const attemptId = recordCompletedAttempt(
                'practice',
                writingSummary.title,
                nextSummaries,
              );
              setScreen({
                view: 'result',
                attemptId,
                testTitle: activeTest.title,
                mode: 'practice',
                lastScope: screen.scope,
                lastUseTimer: screen.useTimer,
                summaries: nextSummaries,
              });
            }
          }}
        />
      )}

      {screen.view === 'active_speaking' && (
        <SpeakingModule
          key={`speaking-${activeTest.id}-${screen.scope}-${screen.mode}-${screen.resumedSession ? 'resume' : 'new'}`}
          test={activeTest}
          mode={screen.mode}
          scope={screen.scope}
          initialSession={screen.resumedSession ?? null}
          onProgressSnapshot={buildSnapshotHandler(
            'speaking',
            screen.mode,
            screen.scope,
            screen.useTimer,
            screen.collectedSummaries,
          )}
          onComplete={(speakingSummary) => {
            const allSummaries = [...screen.collectedSummaries, speakingSummary];
            const scopeLabel =
              screen.mode === 'exam'
                ? 'Full Exam (5 Skills: Core–Speaking)'
                : speakingSummary.title;
            const attemptId = recordCompletedAttempt(screen.mode, scopeLabel, allSummaries);
            setScreen({
              view: 'result',
              attemptId,
              testTitle: activeTest.title,
              mode: screen.mode,
              lastScope: screen.mode === 'exam' ? 'core-full' : screen.scope,
              lastUseTimer: screen.useTimer,
              summaries: allSummaries,
            });
          }}
        />
      )}

      {screen.view === 'result' && (
        <ResultScreen
          key={screen.attemptId}
          testTitle={screen.testTitle}
          mode={screen.mode}
          summaries={screen.summaries}
          initialWritingAiEval={screen.writingAiEval ?? null}
          initialSpeakingAiEval={screen.speakingAiEval ?? null}
          onAiEvaluationSaved={(skill, evaluation) => {
            setHistory(updateAttemptAiEvaluation(screen.attemptId, skill, evaluation));
          }}
          onGoHome={() => setScreen({ view: 'home' })}
          onRetry={() => {
            if (screen.mode === 'exam') {
              handleStartExamMode();
            } else {
              handleStartPracticeScope(screen.lastScope, screen.lastUseTimer);
            }
          }}
        />
      )}

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onKeyChanged={(exists) => setHasApiKey(exists)}
      />

      <WrongAnswerBankModal
        isOpen={isWrongBankOpen}
        items={wrongBank}
        onClose={() => setIsWrongBankOpen(false)}
        onMarkMastered={(key) => setWrongBank(removeWrongAnswerItem(key))}
        onClearAll={() => {
          clearWrongAnswerBank();
          setWrongBank([]);
        }}
      />

      <ImportTestModal
        isOpen={isImportModalOpen}
        allTests={allTests}
        onClose={() => setIsImportModalOpen(false)}
        onImportTest={(newTest) => {
          const updated = saveCustomTest(newTest);
          setCustomTests(updated);
          setSelectedTestId(newTest.id);
        }}
        onDeleteCustomTest={(testId) => {
          const updated = deleteCustomTest(testId);
          setCustomTests(updated);
          if (selectedTestId === testId) {
            setSelectedTestId(allTests[0].id);
          }
        }}
      />
    </>
  );
}

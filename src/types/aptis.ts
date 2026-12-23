// ============================================================
// KIỂU DỮ LIỆU CHUẨN HÓA CHO HỆ THỐNG LUYỆN THI APTIS ESOL GENERAL
// Hỗ trợ đầy đủ cả 5 kỹ năng: Core, Reading, Listening, Writing, Speaking
// ============================================================

export type ExamMode = 'exam' | 'practice';

export type SkillKey = 'core' | 'reading' | 'listening' | 'writing' | 'speaking';

export type PracticeScope =
  | 'core-full'
  | 'core-part1'
  | 'core-part2'
  | 'reading-full'
  | 'reading-part1'
  | 'reading-part2'
  | 'reading-part3'
  | 'reading-part4'
  | 'listening-full'
  | 'listening-part1'
  | 'listening-part2'
  | 'listening-part3'
  | 'listening-part4'
  | 'writing-full'
  | 'writing-part1'
  | 'writing-part2'
  | 'writing-part3'
  | 'writing-part4'
  | 'speaking-full'
  | 'speaking-part1'
  | 'speaking-part2'
  | 'speaking-part3'
  | 'speaking-part4';

export interface VocabNote {
  word: string;
  meaningVi: string;
  note?: string;
}

// ---------- MODULE 1: CORE (GRAMMAR & VOCABULARY) ----------

export interface CoreGrammarQuestion {
  id: string;
  number: number;
  prompt: string;
  options: {
    A: string;
    B: string;
    C: string;
  };
  correctAnswer: 'A' | 'B' | 'C';
  grammarPoint: string;
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export type VocabTaskType =
  | 'synonym'
  | 'definition'
  | 'sentence_completion'
  | 'collocation';

export interface CoreVocabItem {
  id: string;
  number: number;
  prompt: string;
  correctAnswer: string;
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface CoreVocabGroup {
  id: string;
  taskNumber: number;
  type: VocabTaskType;
  title: string;
  instructionEn: string;
  instructionVi: string;
  wordBank: string[];
  items: CoreVocabItem[];
}

export interface CoreSectionData {
  timeLimitSeconds: number;
  totalQuestions: number;
  instructions: string[];
  part1Grammar: CoreGrammarQuestion[];
  part2VocabGroups: CoreVocabGroup[];
}

// ---------- MODULE 2: READING ----------

export interface ReadingPart1Blank {
  id: string;
  number: number;
  options: {
    A: string;
    B: string;
    C: string;
  };
  correctAnswer: 'A' | 'B' | 'C';
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface ReadingPart1Data {
  title: string;
  instructionEn: string;
  sender?: string;
  subject?: string;
  segments: string[];
  blanks: ReadingPart1Blank[];
}

export interface ReadingPart2Sentence {
  id: string;
  text: string;
  correctOrder: number;
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface ReadingPart2Task {
  id: string;
  taskLabel: string;
  title: string;
  instructionEn: string;
  questionNumberStart: number;
  fixedOpening: string;
  sentences: ReadingPart2Sentence[];
  initialShuffledIds: string[];
}

export interface ReadingPart3Person {
  id: 'A' | 'B' | 'C' | 'D';
  name: string;
  role?: string;
  opinion: string;
}

export interface ReadingPart3Question {
  id: string;
  number: number;
  questionText: string;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface ReadingPart3Data {
  title: string;
  topic: string;
  instructionEn: string;
  people: ReadingPart3Person[];
  questions: ReadingPart3Question[];
}

export interface ReadingPart4Heading {
  id: string;
  label: string;
}

export interface ReadingPart4Paragraph {
  id: string;
  number: number;
  paragraphIndex: number;
  text: string;
  correctHeadingId: string;
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface ReadingPart4Data {
  title: string;
  subtitle: string;
  instructionEn: string;
  headings: ReadingPart4Heading[];
  paragraphs: ReadingPart4Paragraph[];
}

export interface ReadingSectionData {
  timeLimitSeconds: number;
  totalQuestions: number;
  instructions: string[];
  part1: ReadingPart1Data;
  part2: ReadingPart2Task[];
  part3: ReadingPart3Data;
  part4: ReadingPart4Data;
}

// ---------- MODULE 3: LISTENING ----------

export type VoiceGender = 'male' | 'female';

export interface ScriptLine {
  speaker: string;
  gender: VoiceGender;
  textEn: string;
  textVi: string;
}

export interface ListeningPart1Question {
  id: string;
  number: number;
  contextTitle: string;
  questionText: string;
  script: ScriptLine[];
  options: {
    A: string;
    B: string;
    C: string;
  };
  correctAnswer: 'A' | 'B' | 'C';
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface ListeningPart2Option {
  id: string;
  label: string;
}

export interface ListeningPart2Speaker {
  id: 'A' | 'B' | 'C' | 'D';
  number: number;
  name: string;
  gender: VoiceGender;
  script: ScriptLine[];
  correctOptionId: string;
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface ListeningPart2Data {
  title: string;
  topic: string;
  instructionEn: string;
  options: ListeningPart2Option[];
  speakers: ListeningPart2Speaker[];
}

export interface ListeningPart3Statement {
  id: string;
  number: number;
  statement: string;
  correctAnswer: 'Man' | 'Woman' | 'Both';
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface ListeningPart3Data {
  title: string;
  topic: string;
  instructionEn: string;
  script: ScriptLine[];
  statements: ListeningPart3Statement[];
}

export interface ListeningPart4SubQuestion {
  id: string;
  number: number;
  questionText: string;
  options: {
    A: string;
    B: string;
    C: string;
  };
  correctAnswer: 'A' | 'B' | 'C';
  explanationVi: string;
  keyVocabulary: VocabNote[];
}

export interface ListeningPart4Monologue {
  id: string;
  label: string;
  title: string;
  instructionEn: string;
  script: ScriptLine[];
  questions: ListeningPart4SubQuestion[];
}

export interface ListeningSectionData {
  timeLimitSeconds: number;
  totalTasks: number;
  totalItems: number;
  instructions: string[];
  part1: ListeningPart1Question[];
  part2: ListeningPart2Data;
  part3: ListeningPart3Data;
  part4: ListeningPart4Monologue[];
}

// ---------- MODULE 4: WRITING ----------

export interface WritingSamplePair {
  b1: string;
  b2: string;
  tipsVi: string;
  keyVocabulary: VocabNote[];
}

export interface WritingPart1Item {
  id: string;
  number: number;
  prompt: string;
  minWords: number;
  maxWords: number;
  sampleB1: string;
  sampleB2: string;
}

export interface WritingPart2Data {
  id: string;
  title: string;
  instructionEn: string;
  prompt: string;
  minWords: number;
  maxWords: number;
  sample: WritingSamplePair;
}

export interface WritingPart3Item {
  id: string;
  number: number;
  memberName: string;
  memberRole: string;
  avatarInitials: string;
  question: string;
  minWords: number;
  maxWords: number;
  sample: WritingSamplePair;
}

export interface WritingPart4EmailTask {
  id: string;
  register: 'informal' | 'formal';
  title: string;
  recipientLabel: string;
  instructionEn: string;
  minWords: number;
  maxWords: number;
  sample: WritingSamplePair;
}

export interface WritingSectionData {
  timeLimitSeconds: number;
  clubName: string;
  clubTagline: string;
  instructions: string[];
  part1: {
    title: string;
    instructionEn: string;
    items: WritingPart1Item[];
  };
  part2: WritingPart2Data;
  part3: {
    title: string;
    instructionEn: string;
    items: WritingPart3Item[];
  };
  part4: {
    title: string;
    clubNoticeTitle: string;
    clubNoticeBody: string;
    informalEmail: WritingPart4EmailTask;
    formalEmail: WritingPart4EmailTask;
  };
}

// ---------- MODULE 5: SPEAKING (12 PHÚT — 4 PARTS TỰ ĐỘNG TÍNH GIỜ) ----------

export type SceneKey =
  | 'cafe-remote-work'
  | 'mountain-hiking'
  | 'beach-vacation'
  | 'family-dinner'
  | 'park-photography'
  | 'bicycle-commute'
  | 'city-traffic'
  | 'home-office-tech'
  | 'traditional-library'
  | 'online-learning-desk';

export interface SpeakingQuestionItem {
  id: string;
  partNumber: 1 | 2 | 3 | 4;
  questionNumber: number;
  partLabel: string;
  promptEn: string;
  prepSeconds: number; // 0 cho Part 1-3, 60 cho Part 4
  speakSeconds: number; // 30 cho Part 1, 45 cho Part 2-3, 120 cho Part 4
  scenes?: {
    id: SceneKey;
    caption: string;
  }[];
  /** Riêng Part 4 hiển thị danh sách 3 câu hỏi cùng lúc */
  subPrompts?: string[];
  sampleB1: string;
  sampleB2: string;
  usefulStructures: string[];
  keyVocabulary: VocabNote[];
}

export interface SpeakingSectionData {
  timeLimitSeconds: number; // ~12 phút = 720 giây
  instructions: string[];
  part1: SpeakingQuestionItem[]; // 3 câu x 30s
  part2: SpeakingQuestionItem[]; // 3 câu x 45s (1 bức ảnh)
  part3: SpeakingQuestionItem[]; // 3 câu x 45s (2 bức ảnh cạnh nhau)
  part4: SpeakingQuestionItem; // 1 lượt nói dài: 60s chuẩn bị + 120s nói cho 3 câu hỏi
}

export interface AptisTest {
  id: string;
  code: string;
  title: string;
  level: string;
  descriptionVi: string;
  core: CoreSectionData;
  reading: ReadingSectionData;
  listening: ListeningSectionData;
  writing: WritingSectionData;
  speaking: SpeakingSectionData;
}

// ---------- TRẠNG THÁI LÀM BÀI & KẾT QUẢ ----------

export interface CoreAnswers {
  grammar: Record<string, 'A' | 'B' | 'C'>;
  vocab: Record<string, string>;
}

export interface ReadingAnswers {
  part1: Record<string, 'A' | 'B' | 'C'>;
  part2: Record<string, string[]>;
  part2Touched: Record<string, boolean>;
  part3: Record<string, 'A' | 'B' | 'C' | 'D'>;
  part4: Record<string, string>;
}

export interface ListeningAnswers {
  part1: Record<string, 'A' | 'B' | 'C'>;
  part2: Record<'A' | 'B' | 'C' | 'D', string>;
  part3: Record<string, 'Man' | 'Woman' | 'Both'>;
  part4: Record<string, 'A' | 'B' | 'C'>;
}

export interface WritingAnswers {
  part1: Record<string, string>;
  part2: string;
  part3: Record<string, string>;
  part4Informal: string;
  part4Formal: string;
}

export interface SpeakingRecordedResponse {
  questionId: string;
  partLabel: string;
  promptEn: string;
  subPrompts?: string[];
  transcript: string;
  scratchpadNotes?: string;
  audioUrl: string | null;
  recordedSeconds: number;
  targetSeconds: number;
  sampleB1: string;
  sampleB2: string;
  usefulStructures: string[];
  keyVocabulary: VocabNote[];
}

export interface QuestionReviewItem {
  id: string;
  number: number;
  partLabel: string;
  prompt: string;
  userAnswerLabel: string;
  correctAnswerLabel: string;
  isCorrect: boolean;
  isFlagged: boolean;
  explanationVi: string;
  keyVocabulary: VocabNote[];
  transcriptLines?: ScriptLine[];
}

export interface SectionScoreSummary {
  section: 'core' | 'reading' | 'listening';
  title: string;
  correctCount: number;
  totalCount: number;
  percentage: number;
  cefrEstimate: string;
  timeSpentSeconds: number;
  partBreakdown: {
    partLabel: string;
    correct: number;
    total: number;
  }[];
  reviews: QuestionReviewItem[];
}

export interface WritingReviewTask {
  id: string;
  partLabel: string;
  prompt: string;
  userText: string;
  wordCount: number;
  minWords: number;
  maxWords: number;
  sampleB1: string;
  sampleB2: string;
  tipsVi?: string;
  keyVocabulary: VocabNote[];
}

export interface WritingSubmissionSummary {
  section: 'writing';
  title: string;
  clubName: string;
  timeSpentSeconds: number;
  completedTasks: number;
  totalTasks: number;
  tasks: WritingReviewTask[];
}

export interface SpeakingSubmissionSummary {
  section: 'speaking';
  title: string;
  timeSpentSeconds: number;
  completedTasks: number;
  totalTasks: number;
  responses: SpeakingRecordedResponse[];
}

export type AnySectionSummary =
  | SectionScoreSummary
  | WritingSubmissionSummary
  | SpeakingSubmissionSummary;

// ---------- KẾT QUẢ CHẤM ĐIỂM TỪ GEMINI AI ----------

export interface AiCriterionScore {
  name: string;
  scoreOutOf10: number;
  commentVi: string;
}

export interface AiErrorCorrection {
  partLabel: string;
  original: string;
  corrected: string;
  explanationVi: string;
}

export interface AiPartFeedback {
  partLabel: string;
  strengthsVi: string;
  improvementsVi: string;
  upgradedExampleEn: string;
}

export interface AiEvaluationResult {
  skill: 'writing' | 'speaking';
  scoreOutOf50: number;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C';
  overallSummaryVi: string;
  criteria: AiCriterionScore[];
  partFeedbacks: AiPartFeedback[];
  errorCorrections: AiErrorCorrection[];
  evaluatedAt: string;
  modelUsed: string;
}

export interface AttemptHistoryRecord {
  id: string;
  testId: string;
  testTitle: string;
  mode: ExamMode;
  scopeLabel: string;
  completedAt: string;
  totalCorrect: number;
  totalQuestions: number;
  percentage: number;
  cefrEstimate: string;
  skillScores?: Partial<Record<SkillKey, number>>;
  summaries?: AnySectionSummary[];
  writingAiEval?: AiEvaluationResult | null;
  speakingAiEval?: AiEvaluationResult | null;
}

export interface WrongAnswerItem {
  key: string; // `${testId}::${section}::${questionId}`
  testId: string;
  testCode: string;
  section: 'core' | 'reading' | 'listening';
  questionId: string;
  number: number;
  partLabel: string;
  prompt: string;
  userAnswerLabel: string;
  correctAnswerLabel: string;
  explanationVi: string;
  keyVocabulary: VocabNote[];
  transcriptLines?: ScriptLine[];
  missedCount: number;
  lastMissedAt: string;
}

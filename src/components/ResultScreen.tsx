import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Flag,
  Home,
  Loader2,
  Mic,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  evaluateSpeakingWithGemini,
  evaluateWritingWithGemini,
  SPEAKING_SELF_RUBRIC,
  WRITING_SELF_RUBRIC,
} from '../services/geminiService';
import {
  AiEvaluationResult,
  AnySectionSummary,
  ExamMode,
  SectionScoreSummary,
  SpeakingRecordedResponse,
  SpeakingSubmissionSummary,
  WritingSubmissionSummary,
} from '../types/aptis';
import { ScoreReport } from './ScoreReport';

interface ResultScreenProps {
  testTitle: string;
  mode: ExamMode;
  summaries: AnySectionSummary[];
  initialWritingAiEval?: AiEvaluationResult | null;
  initialSpeakingAiEval?: AiEvaluationResult | null;
  onAiEvaluationSaved?: (skill: 'writing' | 'speaking', evaluation: AiEvaluationResult) => void;
  onGoHome: () => void;
  onRetry: () => void;
}

type ReviewFilter = 'all' | 'wrong' | 'correct' | 'flagged';

function isScoredSummary(s: AnySectionSummary): s is SectionScoreSummary {
  return s.section === 'core' || s.section === 'reading' || s.section === 'listening';
}

function isWritingSummary(s: AnySectionSummary): s is WritingSubmissionSummary {
  return s.section === 'writing';
}

function isSpeakingSummary(s: AnySectionSummary): s is SpeakingSubmissionSummary {
  return s.section === 'speaking';
}

const AiEvaluationPanel: React.FC<{ evaluation: AiEvaluationResult }> = ({ evaluation }) => (
  <div className="space-y-5 rounded-xl border-2 border-blue-200 bg-blue-50/50 p-5 shadow-2xs">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-200 pb-4">
      <div className="flex items-center gap-2.5">
        <Sparkles className="h-5 w-5 text-[#1D4ED8]" />
        <div>
          <h3 className="text-base font-bold text-[#0F2537]">
            Báo cáo Giám khảo AI ({evaluation.modelUsed})
          </h3>
          <p className="text-xs text-slate-600">{evaluation.overallSummaryVi}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="rounded-lg bg-[#0F2537] px-3.5 py-2 font-mono text-lg font-extrabold text-white">
          {evaluation.scoreOutOf50}/50
        </span>
        <span className="rounded-lg bg-emerald-600 px-3.5 py-2 text-lg font-extrabold text-white">
          CEFR {evaluation.cefrLevel}
        </span>
      </div>
    </div>

    {/* Điểm từng tiêu chí */}
    {evaluation.criteria.length > 0 && (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {evaluation.criteria.map((c, idx) => (
          <div key={idx} className="rounded-lg border border-blue-100 bg-white p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0F2537]">{c.name}</span>
              <span className="font-mono text-sm font-extrabold text-[#1D4ED8]">
                {c.scoreOutOf10}/10
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{c.commentVi}</p>
          </div>
        ))}
      </div>
    )}

    {/* Bảng sửa lỗi sai chi tiết */}
    {evaluation.errorCorrections.length > 0 && (
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Các lỗi ngữ pháp / từ vựng cần sửa
        </h4>
        <div className="space-y-2">
          {evaluation.errorCorrections.map((err, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-red-200 bg-white p-3.5 text-xs leading-relaxed"
            >
              <div className="font-bold text-slate-500">{err.partLabel}</div>
              <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded bg-red-50 px-2.5 py-1.5 text-red-900">
                  <strong>Lỗi:</strong> {err.original}
                </div>
                <div className="rounded bg-emerald-50 px-2.5 py-1.5 text-emerald-900">
                  <strong>Sửa đúng:</strong> {err.corrected}
                </div>
              </div>
              <p className="mt-1.5 text-slate-700">{err.explanationVi}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Nhận xét & phiên bản nâng cấp theo từng Part */}
    {evaluation.partFeedbacks.length > 0 && (
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Nhận xét &amp; Gợi ý nâng cấp Band B2 theo từng Part
        </h4>
        <div className="space-y-2.5">
          {evaluation.partFeedbacks.map((pf, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 bg-white p-4 text-xs leading-relaxed"
            >
              <div className="text-sm font-bold text-[#0F2537]">{pf.partLabel}</div>
              <p className="mt-1 text-emerald-800">
                <strong>Điểm tốt:</strong> {pf.strengthsVi}
              </p>
              <p className="mt-1 text-amber-800">
                <strong>Cần cải thiện:</strong> {pf.improvementsVi}
              </p>
              {pf.upgradedExampleEn && (
                <div className="mt-2 rounded bg-blue-50/70 p-2.5 text-slate-800">
                  <strong className="text-[#1D4ED8]">Phiên bản nâng cấp B2:</strong>{' '}
                  <span className="whitespace-pre-line">{pf.upgradedExampleEn}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

export const ResultScreen: React.FC<ResultScreenProps> = ({
  testTitle,
  mode,
  summaries,
  initialWritingAiEval = null,
  initialSpeakingAiEval = null,
  onAiEvaluationSaved,
  onGoHome,
  onRetry,
}) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [sampleBand, setSampleBand] = useState<'b1' | 'b2'>('b2');
  const [expandedTranscripts, setExpandedTranscripts] = useState<Set<string>>(
    () => new Set(),
  );

  // State chấm AI cho Writing & Speaking
  const [writingAiEval, setWritingAiEval] = useState<AiEvaluationResult | null>(initialWritingAiEval);
  const [writingFallbackMsg, setWritingFallbackMsg] = useState<string | null>(null);
  const [writingLoading, setWritingLoading] = useState(false);

  const [speakingAiEval, setSpeakingAiEval] = useState<AiEvaluationResult | null>(initialSpeakingAiEval);
  const [speakingFallbackMsg, setSpeakingFallbackMsg] = useState<string | null>(null);
  const [speakingLoading, setSpeakingLoading] = useState(false);

  // Cho phép chỉnh sửa transcript Speaking trước khi bấm chấm AI
  const initialSpeaking = summaries.find(isSpeakingSummary);
  const [editableTranscripts, setEditableTranscripts] = useState<Record<string, string>>(
    () => {
      const map: Record<string, string> = {};
      if (initialSpeaking) {
        for (const r of initialSpeaking.responses) {
          map[r.questionId] = r.transcript;
        }
      }
      return map;
    },
  );

  // Giải phóng blob URL bản thu Speaking khi rời màn hình kết quả để tránh rò rỉ bộ nhớ
  useEffect(() => {
    return () => {
      for (const s of summaries) {
        if (s.section === 'speaking') {
          for (const r of s.responses) {
            if (r.audioUrl && r.audioUrl.startsWith('blob:')) {
              URL.revokeObjectURL(r.audioUrl);
            }
          }
        }
      }
    };
  }, [summaries]);

  const activeSummary = summaries[activeTabIndex] ?? summaries[0];

  const filteredReviews = useMemo(() => {
    if (!activeSummary || !isScoredSummary(activeSummary)) return [];
    return activeSummary.reviews.filter((item) => {
      if (filter === 'wrong') return !item.isCorrect;
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'flagged') return item.isFlagged;
      return true;
    });
  }, [activeSummary, filter]);

  const toggleTranscript = (id: string) => {
    setExpandedTranscripts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleRunWritingAi = async (writing: WritingSubmissionSummary) => {
    setWritingLoading(true);
    setWritingFallbackMsg(null);
    const outcome = await evaluateWritingWithGemini(writing);
    if (outcome.ok && outcome.result) {
      setWritingAiEval(outcome.result);
      onAiEvaluationSaved?.('writing', outcome.result);
    } else {
      setWritingFallbackMsg(
        outcome.fallbackReason ??
          'Không thể kết nối Gemini AI. Đang hiển thị Rubric tự chấm và bài mẫu.',
      );
    }
    setWritingLoading(false);
  };

  const handleRunSpeakingAi = async (speaking: SpeakingSubmissionSummary) => {
    setSpeakingLoading(true);
    setSpeakingFallbackMsg(null);
    const updatedResponses: SpeakingRecordedResponse[] = speaking.responses.map((r) => ({
      ...r,
      transcript: editableTranscripts[r.questionId] ?? r.transcript,
    }));
    const outcome = await evaluateSpeakingWithGemini({
      ...speaking,
      responses: updatedResponses,
    });
    if (outcome.ok && outcome.result) {
      setSpeakingAiEval(outcome.result);
      onAiEvaluationSaved?.('speaking', outcome.result);
    } else {
      setSpeakingFallbackMsg(
        outcome.fallbackReason ??
          'Không thể kết nối Gemini AI. Đang hiển thị Rubric tự chấm và bài mẫu.',
      );
    }
    setSpeakingLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-12">
      {/* Header */}
      <header className="bg-[#0F2537] text-white shadow print:hidden">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div>
            <h1 className="text-base font-bold sm:text-lg">
              Phiếu điểm Aptis ESOL &amp; Giải thích chi tiết
            </h1>
            <p className="text-xs text-slate-300">
              {testTitle} •{' '}
              {mode === 'exam'
                ? 'Chế độ Thi thử (Exam Mode)'
                : 'Chế độ Luyện tập (Practice Mode)'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Làm lại</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1E40AF] sm:text-sm"
            >
              <Home className="h-4 w-4" />
              <span>Trang chủ</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 pt-6 sm:px-6">
        {/* PHIẾU ĐIỂM TỔNG KẾT APTIS ESOL (SCORE REPORT) */}
        <ScoreReport
          testTitle={testTitle}
          summaries={summaries}
          writingAiEval={writingAiEval}
          speakingAiEval={speakingAiEval}
        />

        {/* Tab chuyển đổi giữa các kỹ năng đã thi */}
        {summaries.length > 1 && (
          <div className="flex flex-wrap gap-2 print:hidden">
            {summaries.map((s, idx) => (
              <button
                key={`${s.section}-${idx}`}
                type="button"
                onClick={() => {
                  setActiveTabIndex(idx);
                  setFilter('all');
                }}
                className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                  activeTabIndex === idx
                    ? 'bg-[#0F2537] text-white shadow'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {isScoredSummary(s)
                  ? `${s.title} (${s.correctCount}/${s.totalCount})`
                  : `${s.title} (${s.completedTasks}/${s.totalTasks})`}
              </button>
            ))}
          </div>
        )}

        {/* ==================== TAB 1-3: CORE / READING / LISTENING ==================== */}
        {activeSummary && isScoredSummary(activeSummary) && (
          <>
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
                Phân tích chi tiết theo từng Part — {activeSummary.title}
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {activeSummary.partBreakdown.map((part) => {
                  const pct =
                    part.total > 0 ? Math.round((part.correct / part.total) * 100) : 0;
                  return (
                    <div
                      key={part.partLabel}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3.5"
                    >
                      <div className="text-xs font-semibold text-slate-600">
                        {part.partLabel}
                      </div>
                      <div className="mt-1.5 flex items-baseline justify-between">
                        <span className="text-lg font-bold text-[#0F2537]">
                          {part.correct}/{part.total}
                        </span>
                        <span
                          className={`text-xs font-bold ${
                            pct >= 70
                              ? 'text-emerald-700'
                              : pct >= 50
                                ? 'text-amber-700'
                                : 'text-red-700'
                          }`}
                        >
                          {pct}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-[#0F2537]">
                  Đáp án, Giải thích tiếng Việt &amp; Từ vựng trọng tâm
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { key: 'all', label: `Tất cả (${activeSummary.reviews.length})` },
                      {
                        key: 'wrong',
                        label: `Câu sai (${activeSummary.reviews.filter((r) => !r.isCorrect).length})`,
                      },
                      {
                        key: 'correct',
                        label: `Câu đúng (${activeSummary.reviews.filter((r) => r.isCorrect).length})`,
                      },
                      {
                        key: 'flagged',
                        label: `Gắn cờ (${activeSummary.reviews.filter((r) => r.isFlagged).length})`,
                      },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.key}
                      type="button"
                      onClick={() => setFilter(btn.key)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        filter === btn.key
                          ? 'bg-[#1D4ED8] text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredReviews.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Không có câu hỏi nào thuộc bộ lọc này.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredReviews.map((item) => {
                    const showScript = expandedTranscripts.has(item.id);
                    return (
                      <article
                        key={item.id}
                        className={`rounded-xl border bg-white p-5 shadow-2xs ${
                          item.isCorrect ? 'border-emerald-200' : 'border-red-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold text-white ${
                                item.isCorrect ? 'bg-emerald-600' : 'bg-red-600'
                              }`}
                            >
                              {item.number}
                            </span>
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                              {item.partLabel}
                            </span>
                            {item.isFlagged && (
                              <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                                <Flag className="h-3 w-3 fill-amber-500" />
                                Flagged
                              </span>
                            )}
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                              item.isCorrect
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {item.isCorrect ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" /> Chính xác
                              </>
                            ) : (
                              <>
                                <XCircle className="h-3.5 w-3.5" /> Chưa đúng
                              </>
                            )}
                          </span>
                        </div>

                        <p className="mt-3 whitespace-pre-line text-sm font-medium text-slate-900">
                          {item.prompt}
                        </p>

                        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <div
                            className={`rounded-lg border px-3.5 py-2 text-xs ${
                              item.isCorrect
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                : 'border-red-200 bg-red-50 text-red-900'
                            }`}
                          >
                            <span className="font-bold">Bạn chọn: </span>
                            {item.userAnswerLabel}
                          </div>
                          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-900">
                            <span className="font-bold">Đáp án đúng: </span>
                            {item.correctAnswerLabel}
                          </div>
                        </div>

                        <div className="mt-3 rounded-lg bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                          <span className="font-bold text-[#0F2537]">Giải thích: </span>
                          {item.explanationVi}
                        </div>

                        {item.keyVocabulary.length > 0 && (
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8]">
                              <BookMarked className="h-3.5 w-3.5" />
                              Từ vựng:
                            </span>
                            {item.keyVocabulary.map((v, idx) => (
                              <span
                                key={idx}
                                className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs text-slate-800"
                              >
                                <strong className="text-[#0F2537]">{v.word}</strong>:{' '}
                                {v.meaningVi}
                              </span>
                            ))}
                          </div>
                        )}

                        {item.transcriptLines && item.transcriptLines.length > 0 && (
                          <div className="mt-3 border-t border-slate-100 pt-3">
                            <button
                              type="button"
                              onClick={() => toggleTranscript(item.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              <span>
                                {showScript
                                  ? 'Ẩn Audio Transcript & Dịch tiếng Việt'
                                  : 'Xem Audio Transcript & Dịch tiếng Việt'}
                              </span>
                            </button>

                            {showScript && (
                              <div className="mt-2.5 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed">
                                {item.transcriptLines.map((line, i) => (
                                  <div key={i}>
                                    <span className="font-bold text-[#0F2537]">
                                      {line.speaker}:{' '}
                                    </span>
                                    <span className="text-slate-800">{line.textEn}</span>
                                    <p className="mt-0.5 italic text-slate-500">
                                      → {line.textVi}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {/* ==================== TAB 4: WRITING + GEMINI 2.5 FLASH + FALLBACK RUBRIC ==================== */}
        {activeSummary && isWritingSummary(activeSummary) && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div>
                <h2 className="text-base font-bold text-[#0F2537]">
                  Đánh giá Writing ({activeSummary.clubName})
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Bấm chấm điểm bằng Gemini 2.5 Flash để nhận điểm quy đổi 0–50 + CEFR, sửa lỗi chi tiết và cập nhật trực tiếp lên Phiếu điểm.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    onClick={() => setSampleBand('b1')}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                      sampleBand === 'b1'
                        ? 'bg-[#0F2537] text-white'
                        : 'text-slate-600 hover:bg-slate-200/60'
                    }`}
                  >
                    Bài mẫu B1
                  </button>
                  <button
                    type="button"
                    onClick={() => setSampleBand('b2')}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                      sampleBand === 'b2'
                        ? 'bg-[#1D4ED8] text-white'
                        : 'text-slate-600 hover:bg-slate-200/60'
                    }`}
                  >
                    Bài mẫu B2
                  </button>
                </div>

                <button
                  type="button"
                  disabled={writingLoading}
                  onClick={() => void handleRunWritingAi(activeSummary)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#1E40AF] disabled:opacity-50"
                >
                  {writingLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>
                    {writingLoading ? 'Đang chấm Writing...' : 'Chấm Writing bằng Gemini AI'}
                  </span>
                </button>
              </div>
            </div>

            {writingAiEval && <AiEvaluationPanel evaluation={writingAiEval} />}

            {/* Chế độ dự phòng (Fallback) khi chưa có API Key hoặc mất mạng */}
            {writingFallbackMsg && (
              <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                <div className="flex items-start gap-2.5 text-sm text-amber-900">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <p className="font-bold">Chế độ tự chấm dự phòng (Offline / No API Key)</p>
                    <p className="mt-0.5 text-xs">{writingFallbackMsg}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WRITING_SELF_RUBRIC.map((r) => (
                    <div
                      key={r.criterion}
                      className="rounded-lg border border-amber-200 bg-white p-3 text-xs"
                    >
                      <div className="flex items-center gap-1.5 font-bold text-[#0F2537]">
                        <ClipboardCheck className="h-3.5 w-3.5 text-[#1D4ED8]" />
                        <span>{r.criterion}</span>
                      </div>
                      <p className="mt-1 text-slate-600">{r.guideVi}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              {activeSummary.tasks.map((task) => {
                const inRange =
                  task.wordCount >= task.minWords && task.wordCount <= task.maxWords;
                return (
                  <article
                    key={task.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <h3 className="text-sm font-bold text-[#0F2537]">{task.partLabel}</h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          task.wordCount === 0
                            ? 'bg-slate-100 text-slate-500'
                            : inRange
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        Bài của bạn: {task.wordCount} từ (Chuẩn: {task.minWords}–{task.maxWords} từ)
                      </span>
                    </div>

                    <p className="mt-3 text-xs font-medium text-slate-500">{task.prompt}</p>

                    <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Bài làm của bạn
                        </div>
                        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
                          {task.userText.trim() || '(Bạn chưa nhập câu trả lời cho mục này)'}
                        </p>
                      </div>

                      <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4">
                        <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                          Bài mẫu chuẩn — Band {sampleBand.toUpperCase()}
                        </div>
                        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-900">
                          {sampleBand === 'b1' ? task.sampleB1 : task.sampleB2}
                        </p>
                      </div>
                    </div>

                    {task.tipsVi && (
                      <div className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                        <strong className="text-[#0F2537]">Lưu ý ăn điểm: </strong>
                        {task.tipsVi}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================== TAB 5: SPEAKING + AUDIO PLAYBACK + GEMINI AI ==================== */}
        {activeSummary && isSpeakingSummary(activeSummary) && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div>
                <h2 className="text-base font-bold text-[#0F2537]">
                  Nghe lại bản thu Speaking &amp; Chấm điểm Gemini AI
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Bạn có thể nghe lại giọng mình, chỉnh sửa lại transcript nếu nhận diện chưa chuẩn, sau đó bấm chấm điểm bằng Gemini 2.5 Flash.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    onClick={() => setSampleBand('b1')}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                      sampleBand === 'b1'
                        ? 'bg-[#0F2537] text-white'
                        : 'text-slate-600 hover:bg-slate-200/60'
                    }`}
                  >
                    Bài mẫu B1
                  </button>
                  <button
                    type="button"
                    onClick={() => setSampleBand('b2')}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                      sampleBand === 'b2'
                        ? 'bg-[#1D4ED8] text-white'
                        : 'text-slate-600 hover:bg-slate-200/60'
                    }`}
                  >
                    Bài mẫu B2
                  </button>
                </div>

                <button
                  type="button"
                  disabled={speakingLoading}
                  onClick={() => void handleRunSpeakingAi(activeSummary)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#1E40AF] disabled:opacity-50"
                >
                  {speakingLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                  <span>
                    {speakingLoading
                      ? 'Đang chấm Speaking...'
                      : 'Chấm Speaking bằng Gemini AI'}
                  </span>
                </button>
              </div>
            </div>

            {speakingAiEval && <AiEvaluationPanel evaluation={speakingAiEval} />}

            {speakingFallbackMsg && (
              <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                <div className="flex items-start gap-2.5 text-sm text-amber-900">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <p className="font-bold">Chế độ tự chấm Speaking dự phòng</p>
                    <p className="mt-0.5 text-xs">{speakingFallbackMsg}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SPEAKING_SELF_RUBRIC.map((r) => (
                    <div
                      key={r.criterion}
                      className="rounded-lg border border-amber-200 bg-white p-3 text-xs"
                    >
                      <div className="flex items-center gap-1.5 font-bold text-[#0F2537]">
                        <ClipboardCheck className="h-3.5 w-3.5 text-[#1D4ED8]" />
                        <span>{r.criterion}</span>
                      </div>
                      <p className="mt-1 text-slate-600">{r.guideVi}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              {activeSummary.responses.map((resp) => (
                <article
                  key={resp.questionId}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Mic className="h-4 w-4 text-[#1D4ED8]" />
                      <h3 className="text-sm font-bold text-[#0F2537]">{resp.partLabel}</h3>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                      Đã ghi: {resp.recordedSeconds}s / {resp.targetSeconds}s
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-slate-800">{resp.promptEn}</p>
                  {resp.subPrompts && (
                    <ul className="mt-1.5 space-y-0.5 text-xs text-slate-600">
                      {resp.subPrompts.map((sp, i) => (
                        <li key={i}>{sp}</li>
                      ))}
                    </ul>
                  )}

                  {/* Nghe lại bản ghi âm của thí sinh */}
                  {resp.audioUrl ? (
                    <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <div className="mb-1.5 text-xs font-bold text-[#0F2537]">
                        Nghe lại giọng nói của bạn:
                      </div>
                      <audio controls src={resp.audioUrl} className="h-9 w-full" />
                    </div>
                  ) : (
                    <div className="mt-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
                      Không có tệp ghi âm cho câu hỏi này.
                    </div>
                  )}

                  <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`edit-tr-${resp.questionId}`}
                        className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500"
                      >
                        Transcript của bạn (có thể sửa trước khi chấm AI)
                      </label>
                      <textarea
                        id={`edit-tr-${resp.questionId}`}
                        rows={5}
                        value={editableTranscripts[resp.questionId] ?? resp.transcript}
                        onChange={(e) =>
                          setEditableTranscripts((prev) => ({
                            ...prev,
                            [resp.questionId]: e.target.value,
                          }))
                        }
                        placeholder="(Chưa có transcript — bạn có thể gõ nội dung đã nói để AI chấm)"
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm leading-relaxed text-slate-800 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-4">
                      <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                        Câu trả lời mẫu — Band {sampleBand.toUpperCase()}
                      </div>
                      <p className="text-sm leading-relaxed text-slate-900">
                        {sampleBand === 'b1' ? resp.sampleB1 : resp.sampleB2}
                      </p>
                      {resp.usefulStructures.length > 0 && (
                        <div className="mt-3 border-t border-blue-100 pt-2 text-xs text-slate-700">
                          <strong className="text-[#0F2537]">Cấu trúc ăn điểm: </strong>
                          {resp.usefulStructures.join(' • ')}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Flame,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Upload,
} from 'lucide-react';
import {
  SkillProgressStat,
  TestProgressStat,
  TrendPoint,
  WeakSpotRecommendation,
} from '../hooks/useStudyProgress';
import { PracticeScope } from '../types/aptis';
import { RestoreBackupResult, StudyProgressMeta } from '../utils/progressStorage';

interface ProgressDashboardProps {
  meta: StudyProgressMeta;
  skillStats: SkillProgressStat[];
  testStats: TestProgressStat[];
  trendPoints: TrendPoint[];
  recommendations: WeakSpotRecommendation[];
  onQuickPractice: (scope: PracticeScope, testId?: string) => void;
  onExportFullBackup: () => void;
  onRestoreFullBackup: (raw: unknown) => RestoreBackupResult;
  onBackupRestored?: () => void;
}

function formatTotalDurationVi(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  if (hours > 0) return `${hours}g ${mins}p`;
  if (mins > 0) return `${mins} phút`;
  return `${safe} giây`;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  meta,
  skillStats,
  testStats,
  trendPoints,
  recommendations,
  onQuickPractice,
  onExportFullBackup,
  onRestoreFullBackup,
  onBackupRestored,
}) => {
  const restoreInputRef = useRef<HTMLInputElement | null>(null);
  const [restoreMsg, setRestoreMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setRestoreMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = onRestoreFullBackup(parsed);
      if (res.ok) {
        setRestoreMsg({
          type: 'ok',
          text: res.summaryVi ?? 'Đã khôi phục toàn bộ dữ liệu tiến trình học thành công!',
        });
        onBackupRestored?.();
      } else {
        setRestoreMsg({
          type: 'err',
          text: res.errors.join(' '),
        });
      }
    } catch {
      setRestoreMsg({
        type: 'err',
        text: 'Không thể đọc tệp JSON sao lưu. Vui lòng kiểm tra lại định dạng tệp.',
      });
    } finally {
      if (restoreInputRef.current) restoreInputRef.current.value = '';
    }
  };

  // Tham số biểu đồ SVG thuần (không dùng thư viện ngoài)
  const svgW = 560;
  const svgH = 190;
  const padL = 38;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const chartCoords = trendPoints.map((pt, i) => {
    const x =
      trendPoints.length === 1
        ? padL + plotW / 2
        : padL + (i / (trendPoints.length - 1)) * plotW;
    const clamped = Math.max(0, Math.min(50, pt.score50));
    const y = padT + plotH - (clamped / 50) * plotH;
    return { ...pt, x, y };
  });

  const linePath = chartCoords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    chartCoords.length > 0
      ? `${linePath} L ${chartCoords[chartCoords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${chartCoords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : '';

  const activePoint = hoveredIdx !== null ? chartCoords[hoveredIdx] : chartCoords[chartCoords.length - 1] ?? null;

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      {/* Header + Nút Sao lưu / Khôi phục Tiến trình */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2537] text-white">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#0F2537] sm:text-lg">
              Bảng Tiến Trình Học Tập (Progress Dashboard)
            </h2>
            <p className="text-xs text-slate-500">
              Theo dõi chuỗi ngày học, xu hướng điểm CEFR và tự động phát hiện kỹ năng cần cải thiện
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportFullBackup}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0F2537] transition hover:bg-slate-50"
            title="Xuất toàn bộ lịch sử, chuỗi ngày học, sổ tay câu sai, đề tự thêm và bài làm dở (không xuất API Key)"
          >
            <Download className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span>Sao lưu Tiến trình (.json)</span>
          </button>

          <button
            type="button"
            onClick={() => restoreInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2537] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#173652]"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Khôi phục (.json)</span>
          </button>
          <input
            ref={restoreInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleRestoreFile}
            className="hidden"
          />
        </div>
      </div>

      {restoreMsg && (
        <div
          className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs ${
            restoreMsg.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {restoreMsg.type === 'ok' ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          )}
          <span className="font-medium">{restoreMsg.text}</span>
        </div>
      )}

      {/* 4 Thẻ chỉ số tổng quan */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
          <div className="flex items-center justify-between text-xs font-bold text-amber-800">
            <span>Chuỗi ngày học</span>
            <Flame className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-black text-[#0F2537]">
              {meta.currentStreak}
            </span>
            <span className="text-xs font-semibold text-amber-800">ngày liên tiếp</span>
          </div>
          <p className="mt-1 text-[11px] text-amber-700/90">
            Kỷ lục: <strong>{meta.longestStreak} ngày</strong> ({meta.studyDates.length} ngày đã học)
          </p>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
          <div className="flex items-center justify-between text-xs font-bold text-[#1D4ED8]">
            <span>Phiên đã hoàn thành</span>
            <Award className="h-4 w-4 text-[#1D4ED8]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-black text-[#0F2537]">
              {meta.totalSessionsCompleted}
            </span>
            <span className="text-xs font-semibold text-slate-600">bài / phần thi</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">Lưu tự động không mất dữ liệu</p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
            <span>Tổng thời gian ôn</span>
            <Clock className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-black text-[#0F2537]">
              {formatTotalDurationVi(meta.totalPracticeSeconds)}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-emerald-700/90">Tính tổng cả 5 kỹ năng Aptis</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Tổng số câu đã làm</span>
            <BookOpen className="h-4 w-4 text-[#0F2537]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-black text-[#0F2537]">
              {meta.totalQuestionsAnswered}
            </span>
            <span className="text-xs font-semibold text-slate-600">câu / nhiệm vụ</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">Bao gồm cả bài viết &amp; nói</p>
        </div>
      </div>

      {/* Hàng giữa: Biểu đồ SVG thuần + Gợi ý ôn tập thông minh */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Biểu đồ xu hướng điểm */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F2537]">
              <TrendingUp className="h-4 w-4 text-[#1D4ED8]" />
              <span>Xu hướng điểm số (Thang 0–50)</span>
            </div>
            {activePoint && (
              <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200">
                {activePoint.dateLabel} • <strong>{activePoint.testCode}</strong>:{' '}
                <strong className="text-[#1D4ED8]">{activePoint.score50}/50</strong>
              </span>
            )}
          </div>

          {chartCoords.length === 0 ? (
            <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center text-xs text-slate-500">
              Hoàn thành ít nhất 1 bài thi hoặc phần luyện tập để xem biểu đồ tiến bộ theo thời gian.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="h-48 w-full min-w-[320px]"
                role="img"
                aria-label="Biểu đồ xu hướng điểm số Aptis ESOL"
              >
                <defs>
                  <linearGradient id="aptisTrendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Các mốc chuẩn CEFR: B2 (35/50), B1 (25/50), 0 và 50 */}
                {[
                  { score: 50, label: '50', color: '#CBD5E1', dash: '' },
                  { score: 35, label: 'B2 (35)', color: '#10B981', dash: '4 4' },
                  { score: 25, label: 'B1 (25)', color: '#F59E0B', dash: '4 4' },
                  { score: 0, label: '0', color: '#CBD5E1', dash: '' },
                ].map((ref) => {
                  const y = padT + plotH - (ref.score / 50) * plotH;
                  return (
                    <g key={ref.score}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={svgW - padR}
                        y2={y}
                        stroke={ref.color}
                        strokeWidth={ref.dash ? 1.2 : 1}
                        strokeDasharray={ref.dash}
                      />
                      <text
                        x={padL - 6}
                        y={y + 3.5}
                        textAnchor="end"
                        fontSize="10"
                        fill="#64748B"
                        fontWeight="600"
                      >
                        {ref.label}
                      </text>
                    </g>
                  );
                })}

                {chartCoords.length > 1 && (
                  <>
                    <path d={areaPath} fill="url(#aptisTrendFill)" />
                    <path
                      d={linePath}
                      fill="none"
                      stroke="#1D4ED8"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                )}

                {chartCoords.map((pt, idx) => {
                  const isActive =
                    hoveredIdx === idx ||
                    (hoveredIdx === null && idx === chartCoords.length - 1);
                  return (
                    <g
                      key={pt.id}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 6 : 4.2}
                        fill={isActive ? '#0F2537' : '#1D4ED8'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill="#0F2537"
                      >
                        {pt.score50}
                      </text>
                      <text
                        x={pt.x}
                        y={svgH - 10}
                        textAnchor="middle"
                        fontSize="9.5"
                        fill="#64748B"
                      >
                        {pt.dateLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        {/* Gợi ý ôn tập thông minh */}
        <div className="flex flex-col justify-between rounded-xl border border-blue-200 bg-blue-50/40 p-4 lg:col-span-5">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              <Target className="h-4 w-4" />
              <span>Gợi ý ôn tập thông minh</span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Hệ thống tự động tìm 1–2 phần có tỉ lệ đúng thấp nhất trong lịch sử để bạn ưu tiên luyện lại.
            </p>

            {recommendations.length === 0 ? (
              <div className="mt-3 rounded-lg border border-dashed border-blue-200 bg-white p-4 text-xs text-slate-500">
                Chưa đủ dữ liệu phân tích. Hãy hoàn thành 1 bài luyện tập (Core, Reading hoặc Listening) để nhận gợi ý cá nhân hóa!
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-lg border border-blue-200/80 bg-white p-3.5 shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-extrabold text-[#0F2537]">{rec.title}</div>
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                          rec.accuracyPercent < 50
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {rec.accuracyPercent}% đúng
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                      {rec.reasonVi}
                    </p>
                    <button
                      type="button"
                      onClick={() => onQuickPractice(rec.recommendedScope, rec.recommendedTestId)}
                      className="mt-2 inline-flex items-center gap-1 rounded-md bg-[#1D4ED8] px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-blue-700"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>Luyện ngay phần này →</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center gap-1.5 border-t border-blue-200/60 pt-2.5 text-[11px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span>File sao lưu tiến trình tuyệt đối KHÔNG xuất kèm Gemini API Key và không lưu audio blob.</span>
          </div>
        </div>
      </div>

      {/* Hàng dưới: Điểm trung bình & CEFR 5 kỹ năng + Thanh tiến độ từng bộ đề */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 5 kỹ năng */}
        <div className="space-y-2.5 lg:col-span-7">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Năng lực hiện tại theo 5 kỹ năng (Thang 0–50 &amp; CEFR)
          </h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {skillStats.map((st) => {
              const pct = st.avgScore50 !== null ? Math.round((st.avgScore50 / 50) * 100) : 0;
              return (
                <div
                  key={st.skill}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#0F2537]">{st.label}</span>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-extrabold ${
                        st.cefr === 'C' || st.cefr === 'B2'
                          ? 'bg-emerald-100 text-emerald-800'
                          : st.cefr === 'B1'
                            ? 'bg-blue-100 text-[#1D4ED8]'
                            : st.cefr !== '—'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      CEFR {st.cefr}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-[#1D4ED8] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-600">
                    <span>
                      TB: <strong>{st.avgScore50 !== null ? `${st.avgScore50}/50` : '--'}</strong>
                    </span>
                    <span>
                      Cao nhất:{' '}
                      <strong className="text-[#1D4ED8]">
                        {st.bestScore50 !== null ? `${st.bestScore50}/50` : '--'}
                      </strong>
                    </span>
                    <span>{st.attempts} lượt</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tiến độ từng bộ đề */}
        <div className="space-y-2.5 lg:col-span-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Tiến độ hoàn thành từng bộ đề ({testStats.length} đề)
          </h3>
          <div className="space-y-2.5">
            {testStats.map((ts) => (
              <div
                key={ts.testId}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-extrabold text-[#0F2537]">{ts.code}</span>
                  <span className="font-mono font-bold text-[#1D4ED8]">
                    {ts.completedSkillsCount}/5 kỹ năng ({ts.completionPercent}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all ${
                      ts.completionPercent === 100 ? 'bg-emerald-600' : 'bg-[#1D4ED8]'
                    }`}
                    style={{ width: `${ts.completionPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

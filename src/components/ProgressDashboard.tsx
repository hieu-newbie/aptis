import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Clock,
  Flame,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  SkillProgressStat,
  TestProgressStat,
  TrendPoint,
  WeakSpotRecommendation,
} from '../hooks/useStudyProgress';
import { PracticeScope } from '../types/aptis';
import { StudyProgressMeta } from '../utils/progressStorage';

interface ProgressDashboardProps {
  meta: StudyProgressMeta;
  skillStats: SkillProgressStat[];
  testStats: TestProgressStat[];
  trendPoints: TrendPoint[];
  recommendations: WeakSpotRecommendation[];
  onQuickPractice: (scope: PracticeScope, testId?: string) => void;
  onGoToExams?: () => void;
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
  onGoToExams,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Trạng thái trống gọn gàng khi chưa có dữ liệu điểm số
  if (meta.totalSessionsCompleted === 0 && trendPoints.length === 0) {
    return (
      <section className="rounded-xl border border-slate-200/80 bg-white px-6 py-10 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
          <BarChart3 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-base font-bold text-[#0F172A]">Chưa có dữ liệu tiến trình</h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
          Hoàn thành một đề thi hoặc phần luyện tập để theo dõi biểu đồ điểm số, chuỗi ngày học và năng lực CEFR theo từng kỹ năng.
        </p>
        {onGoToExams && (
          <button
            type="button"
            onClick={onGoToExams}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <span>Làm đề đầu tiên ngay</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </section>
    );
  }

  // Tham số biểu đồ SVG thuần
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

  const activePoint =
    hoveredIdx !== null ? chartCoords[hoveredIdx] : chartCoords[chartCoords.length - 1] ?? null;

  return (
    <div className="space-y-6">
      {/* 4 Thẻ chỉ số tổng quan — nền trắng đồng nhất */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Chuỗi ngày học</span>
            <Flame className="h-4 w-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-bold text-[#0F172A]">
              {meta.currentStreak}
            </span>
            <span className="text-xs text-slate-500">ngày</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Kỷ lục: {meta.longestStreak} ngày</p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Phiên hoàn thành</span>
            <Award className="h-4 w-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-bold text-[#0F172A]">
              {meta.totalSessionsCompleted}
            </span>
            <span className="text-xs text-slate-500">lượt</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">{meta.studyDates.length} ngày đã luyện</p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Thời gian luyện tập</span>
            <Clock className="h-4 w-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-bold text-[#0F172A]">
              {formatTotalDurationVi(meta.totalPracticeSeconds)}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Tổng cả 5 kỹ năng</p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Số câu đã làm</span>
            <BookOpen className="h-4 w-4 text-[#2563EB]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-bold text-[#0F172A]">
              {meta.totalQuestionsAnswered}
            </span>
            <span className="text-xs text-slate-500">câu</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">Gồm bài viết &amp; nói</p>
        </div>
      </div>

      {/* Biểu đồ xu hướng + Gợi ý ôn tập */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
              <TrendingUp className="h-4 w-4 text-[#2563EB]" />
              <span>Xu hướng điểm số</span>
            </div>
            {activePoint && (
              <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200/80">
                {activePoint.dateLabel} • <strong className="text-[#0F172A]">{activePoint.testCode}</strong>:{' '}
                <strong className="text-[#2563EB]">{activePoint.score50}/50</strong>
              </span>
            )}
          </div>

          {chartCoords.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">
              Hoàn thành một bài Core, Reading hoặc Listening để vẽ biểu đồ điểm số.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="h-48 w-full min-w-[320px]"
                role="img"
                aria-label="Biểu đồ xu hướng điểm số"
              >
                <defs>
                  <linearGradient id="aptisTrendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {[
                  { score: 50, label: '50', color: '#E2E8F0', dash: '' },
                  { score: 35, label: 'B2', color: '#94A3B8', dash: '4 4' },
                  { score: 25, label: 'B1', color: '#CBD5E1', dash: '4 4' },
                  { score: 0, label: '0', color: '#E2E8F0', dash: '' },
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
                        strokeWidth={1}
                        strokeDasharray={ref.dash}
                      />
                      <text
                        x={padL - 8}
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
                      stroke="#2563EB"
                      strokeWidth="2.5"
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
                        r={isActive ? 5.5 : 4}
                        fill={isActive ? '#0F172A' : '#2563EB'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill="#0F172A"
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

        {/* Gợi ý ôn tập */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
            <Target className="h-4 w-4 text-[#2563EB]" />
            <span>Ưu tiên ôn lại</span>
          </div>

          {recommendations.length === 0 ? (
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Hệ thống sẽ tự động gợi ý các phần có độ chính xác thấp nhất sau khi bạn hoàn thành bài luyện tập.
            </p>
          ) : (
            <div className="mt-3.5 space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 transition hover:border-blue-300"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-bold text-[#0F172A]">{rec.title}</div>
                    <span className="shrink-0 rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-[#0F172A] ring-1 ring-slate-200/80">
                      {rec.accuracyPercent}%
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{rec.reasonVi}</p>
                  <button
                    type="button"
                    onClick={() => onQuickPractice(rec.recommendedScope, rec.recommendedTestId)}
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                  >
                    <span>Luyện ngay</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Năng lực 5 kỹ năng + Tiến độ từng bộ đề */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-7">
          <h3 className="text-sm font-bold text-[#0F172A]">Năng lực theo kỹ năng</h3>
          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {skillStats.map((st) => {
              const pct = st.avgScore50 !== null ? Math.round((st.avgScore50 / 50) * 100) : 0;
              return (
                <div
                  key={st.skill}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0F172A]">{st.label}</span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-[#2563EB] ring-1 ring-slate-200/80">
                      {st.cefr !== '—' ? `CEFR ${st.cefr}` : 'Chưa có'}
                    </span>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-[#2563EB] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      TB:{' '}
                      <strong className="text-[#0F172A]">
                        {st.avgScore50 !== null ? `${st.avgScore50}/50` : '--'}
                      </strong>
                    </span>
                    <span>
                      Cao nhất:{' '}
                      <strong className="text-[#2563EB]">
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

        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-5">
          <h3 className="text-sm font-bold text-[#0F172A]">
            Tiến độ bộ đề ({testStats.length})
          </h3>
          <div className="mt-3.5 space-y-3">
            {testStats.map((ts) => (
              <div
                key={ts.testId}
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#0F172A]">{ts.code}</span>
                  <span className="font-mono font-semibold text-[#2563EB]">
                    {ts.completedSkillsCount}/5 kỹ năng
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#2563EB] transition-all"
                    style={{ width: `${ts.completionPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

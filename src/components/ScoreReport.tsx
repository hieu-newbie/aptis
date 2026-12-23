import React from 'react';
import { Award, Printer, ShieldCheck } from 'lucide-react';
import {
  AiEvaluationResult,
  AnySectionSummary,
  SectionScoreSummary,
} from '../types/aptis';
import { scaleTo50, score50ToCefr } from '../utils/scoring';

interface ScoreReportProps {
  testTitle: string;
  summaries: AnySectionSummary[];
  writingAiEval: AiEvaluationResult | null;
  speakingAiEval: AiEvaluationResult | null;
}

interface SkillRow {
  key: string;
  label: string;
  score50: number | null;
  cefr: string;
  detail: string;
}

const CEFR_RANK: Record<string, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C: 5,
};

function computeOverallCefr(rows: SkillRow[]): string {
  const validScores = rows
    .filter((r) => r.key !== 'core' && r.score50 !== null)
    .map((r) => r.score50 as number);

  if (validScores.length === 0) {
    const coreRow = rows.find((r) => r.key === 'core');
    return coreRow?.score50 !== null && coreRow?.score50 !== undefined
      ? score50ToCefr(coreRow.score50)
      : '—';
  }

  const avg = validScores.reduce((a, b) => a + b, 0) / validScores.length;
  return score50ToCefr(Math.round(avg));
}

export const ScoreReport: React.FC<ScoreReportProps> = ({
  testTitle,
  summaries,
  writingAiEval,
  speakingAiEval,
}) => {
  const findScored = (sec: 'core' | 'reading' | 'listening') =>
    summaries.find((s): s is SectionScoreSummary => s.section === sec);

  const core = findScored('core');
  const reading = findScored('reading');
  const listening = findScored('listening');
  const hasWriting = summaries.some((s) => s.section === 'writing');
  const hasSpeaking = summaries.some((s) => s.section === 'speaking');

  const coreScore50 = core ? scaleTo50(core.correctCount, core.totalCount) : null;
  const readingScore50 = reading
    ? scaleTo50(reading.correctCount, reading.totalCount)
    : null;
  const listeningScore50 = listening
    ? scaleTo50(listening.correctCount, listening.totalCount)
    : null;

  const rows: SkillRow[] = [
    {
      key: 'core',
      label: 'Core (Grammar & Vocabulary)',
      score50: coreScore50,
      cefr: coreScore50 !== null ? score50ToCefr(coreScore50) : '—',
      detail: core
        ? `${core.correctCount}/${core.totalCount} câu đúng (${core.percentage}%)`
        : 'Chưa thi phần này',
    },
    {
      key: 'reading',
      label: 'Reading',
      score50: readingScore50,
      cefr: readingScore50 !== null ? score50ToCefr(readingScore50) : '—',
      detail: reading
        ? `${reading.correctCount}/${reading.totalCount} câu đúng (${reading.percentage}%)`
        : 'Chưa thi phần này',
    },
    {
      key: 'listening',
      label: 'Listening',
      score50: listeningScore50,
      cefr: listeningScore50 !== null ? score50ToCefr(listeningScore50) : '—',
      detail: listening
        ? `${listening.correctCount}/${listening.totalCount} câu đúng (${listening.percentage}%)`
        : 'Chưa thi phần này',
    },
    {
      key: 'writing',
      label: 'Writing',
      score50: writingAiEval ? writingAiEval.scoreOutOf50 : null,
      cefr: writingAiEval ? writingAiEval.cefrLevel : hasWriting ? 'Chờ chấm AI' : '—',
      detail: writingAiEval
        ? `Chấm bởi Gemini AI (${writingAiEval.modelUsed})`
        : hasWriting
          ? 'Đã nộp bài — bấm nút Chấm Gemini AI bên dưới để cập nhật điểm'
          : 'Chưa thi phần này',
    },
    {
      key: 'speaking',
      label: 'Speaking',
      score50: speakingAiEval ? speakingAiEval.scoreOutOf50 : null,
      cefr: speakingAiEval ? speakingAiEval.cefrLevel : hasSpeaking ? 'Chờ chấm AI' : '—',
      detail: speakingAiEval
        ? `Chấm bởi Gemini AI (${speakingAiEval.modelUsed})`
        : hasSpeaking
          ? 'Đã thu âm — bấm nút Chấm Gemini AI bên dưới để cập nhật điểm'
          : 'Chưa thi phần này',
    },
  ];

  const overallCefr = computeOverallCefr(rows);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Header phiếu điểm kiểu British Council */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F2537] px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1D4ED8] font-extrabold">
            AE
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold tracking-wide">
                Aptis ESOL General — Candidate Score Report
              </h2>
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="text-xs text-slate-300">
              {testTitle} • Ngày cấp: {new Date().toLocaleDateString('vi-VN')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20 print:hidden"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>In phiếu điểm</span>
        </button>
      </div>

      {/* Nội dung bảng điểm */}
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        {/* Cột trái: Bảng 5 kỹ năng thang 0–50 */}
        <div className="lg:col-span-8">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 pr-4">Kỹ năng (Component)</th>
                  <th className="py-2.5 pr-4">Điểm (0–50)</th>
                  <th className="py-2.5 pr-4">CEFR</th>
                  <th className="py-2.5">Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => {
                  const pct = row.score50 !== null ? (row.score50 / 50) * 100 : 0;
                  const rank = CEFR_RANK[row.cefr] ?? 0;
                  return (
                    <tr key={row.key} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4 font-bold text-[#0F2537]">{row.label}</td>
                      <td className="py-3 pr-4">
                        {row.score50 !== null ? (
                          <div className="flex items-center gap-2.5">
                            <span className="w-12 font-mono font-extrabold text-[#1D4ED8]">
                              {row.score50}/50
                            </span>
                            <div className="hidden h-2 w-24 overflow-hidden rounded-full bg-slate-100 sm:block">
                              <div
                                className="h-full rounded-full bg-[#1D4ED8]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-bold ${
                            rank >= 4
                              ? 'bg-emerald-100 text-emerald-800'
                              : rank === 3
                                ? 'bg-blue-100 text-[#1D4ED8]'
                                : rank > 0
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {row.cefr}
                        </span>
                      </td>
                      <td className="py-3 text-xs text-slate-500">{row.detail}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cột phải: Overall CEFR Level */}
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-[#0F2537]/15 bg-slate-50 p-6 text-center lg:col-span-4">
          <Award className="h-9 w-9 text-[#1D4ED8]" />
          <div className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-500">
            Overall CEFR Level
          </div>
          <div className="mt-2 text-5xl font-black tracking-tight text-[#0F2537]">
            {overallCefr}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Bậc CEFR tổng hợp ước tính theo khung Aptis ESOL General (A1 / A2 / B1 / B2 / C). Chấm thêm Writing &amp; Speaking bằng Gemini AI để hoàn thiện đủ 5 chỉ số.
          </p>
        </div>
      </div>
    </section>
  );
};

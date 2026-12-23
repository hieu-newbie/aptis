import {
  AiEvaluationResult,
  SpeakingSubmissionSummary,
  WritingSubmissionSummary,
} from '../types/aptis';
import { getGeminiApiKey, getGeminiModelConfig } from '../utils/storage';

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

export interface GeminiEvalOutcome {
  ok: boolean;
  result?: AiEvaluationResult;
  fallbackReason?: string;
}

export interface GeminiConnectionTestResult {
  ok: boolean;
  statusCode?: number;
  latencyMs?: number;
  messageVi: string;
}

export const WRITING_SELF_RUBRIC = [
  {
    criterion: 'Task Fulfillment (Hoàn thành yêu cầu)',
    guideVi:
      'Trả lời đủ ý tất cả các câu hỏi, đúng giới hạn từ từng Part (Part 1: 1–5 từ; Part 2: 20–30; Part 3: 30–40; Part 4: 40–50 & 120–150 từ).',
  },
  {
    criterion: 'Register & Tone (Văn phong phù hợp)',
    guideVi:
      'Part 3 & Email 1 (bạn bè) dùng văn phong tự nhiên, thân mật; Email 2 (quản lý CLB) dùng văn phong trang trọng (Dear Mr/Ms..., không viết tắt, Yours sincerely).',
  },
  {
    criterion: 'Grammar Range & Accuracy (Ngữ pháp)',
    guideVi:
      'Band B1 dùng câu đơn/ghép chính xác; Band B2 sử dụng linh hoạt câu phức, mệnh đề quan hệ, câu điều kiện và thì hoàn thành ít lỗi.',
  },
  {
    criterion: 'Vocabulary & Cohesion (Từ vựng & Liên kết)',
    guideVi:
      'Dùng collocations tự nhiên theo chủ đề CLB, dùng từ nối mạch lạc (However, In addition, Consequently, While...).',
  },
];

export const SPEAKING_SELF_RUBRIC = [
  {
    criterion: 'Task Completion (Độ đầy đủ nội dung)',
    guideVi:
      'Nói trọn vẹn thời lượng (30s/45s/120s), mô tả đủ chi tiết tiền cảnh + hậu cảnh (Part 2), so sánh rõ điểm giống & khác (Part 3), trả lời đủ cả 3 câu hỏi (Part 4).',
  },
  {
    criterion: 'Fluency & Coherence (Trôi chảy & Mạch lạc)',
    guideVi:
      'Ít ngập ngừng kéo dài, tổ chức ý có mở bài – thân bài – kết luận bằng từ nối (Firstly, On the other hand, Looking at the bigger picture...).',
  },
  {
    criterion: 'Grammar Range & Accuracy (Ngữ pháp nói)',
    guideVi:
      'Kiểm soát tốt thì hiện tại tiếp diễn khi tả tranh (is wearing, are sitting), quá khứ đơn khi kể trải nghiệm (Part 4) và câu điều kiện khi nêu giả định.',
  },
  {
    criterion: 'Vocabulary Range (Từ vựng)',
    guideVi:
      'Tránh lặp từ đơn giản (good, nice, very); dùng tính từ mô tả cụ thể (lively, serene, rewarding, snow-capped, work-life balance).',
  },
];

function buildGenerateEndpoint(modelId: string, apiKey: string): string {
  const cleanModel = modelId.trim().replace(/^models\//i, '');
  return `${GEMINI_API_BASE}/${encodeURIComponent(cleanModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
}

function describeHttpError(status: number, modelId: string, serverMessage?: string): string {
  const detail = serverMessage ? ` (${serverMessage})` : '';
  if (status === 404) {
    return `Lỗi 404 — Không tìm thấy Model "${modelId}". Vui lòng kiểm tra lại đúng chuỗi Model ID trong Google AI Studio${detail}.`;
  }
  if (status === 400 || status === 403) {
    return `Lỗi ${status} — API Key không hợp lệ, bị vô hiệu hóa hoặc chưa có quyền truy cập Gemini API${detail}.`;
  }
  if (status === 429) {
    return `Lỗi 429 — Model "${modelId}" đang vượt hạn mức lượt gọi miễn phí (RPM/RPD)${detail}.`;
  }
  if (status === 503) {
    return `Lỗi 503 — Máy chủ Google Gemini cho model "${modelId}" đang quá tải tạm thời${detail}.`;
  }
  return `Lỗi HTTP ${status} trên model "${modelId}"${detail}.`;
}

function shouldAutoFallback(status: number): boolean {
  return status === 429 || status === 503 || status === 404;
}

function extractJsonObject(rawText: string): Record<string, unknown> {
  const cleaned = rawText
    .replace(/```(?:json)?/gi, '')
    .replace(/```/g, '')
    .trim();

  const tryParse = (candidate: string): unknown => {
    try {
      return JSON.parse(candidate);
    } catch {
      const withoutTrailingCommas = candidate.replace(/,\s*([}\]])/g, '$1');
      return JSON.parse(withoutTrailingCommas);
    }
  };

  let parsed: unknown;
  try {
    parsed = tryParse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      parsed = tryParse(cleaned.slice(firstBrace, lastBrace + 1));
    } else {
      throw new Error('JSON_PARSE_FAILED');
    }
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('JSON_NOT_OBJECT');
  }
  return parsed as Record<string, unknown>;
}

function parseBoundedNumber(val: unknown, min: number, max: number): number {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return Math.max(min, Math.min(max, Math.round(val)));
  }
  if (typeof val === 'string') {
    const match = val.match(/-?\d+(?:\.\d+)?/);
    if (match) {
      const n = Number(match[0]);
      if (Number.isFinite(n)) {
        return Math.max(min, Math.min(max, Math.round(n)));
      }
    }
  }
  return min;
}

function normalizeCefr(val: unknown, score: number): 'A1' | 'A2' | 'B1' | 'B2' | 'C' {
  const str = String(val ?? '').toUpperCase().trim();
  if (str === 'A1' || str === 'A2' || str === 'B1' || str === 'B2' || str === 'C') {
    return str;
  }
  if (score >= 43) return 'C';
  if (score >= 35) return 'B2';
  if (score >= 25) return 'B1';
  if (score >= 15) return 'A2';
  return 'A1';
}

/**
 * Kiểm tra kết nối thực tế tới một Model ID cụ thể bằng yêu cầu JSON siêu nhẹ.
 */
export async function testGeminiModelConnection(
  apiKey: string,
  modelId: string,
): Promise<GeminiConnectionTestResult> {
  const trimmedKey = apiKey.trim();
  const cleanModel = modelId.trim().replace(/^models\//i, '');

  if (!trimmedKey) {
    return {
      ok: false,
      messageVi: 'Vui lòng nhập Gemini API Key trước khi kiểm tra kết nối.',
    };
  }
  if (!cleanModel) {
    return {
      ok: false,
      messageVi: 'Vui lòng nhập chuỗi Model ID hợp lệ (ví dụ: gemini-3.5-flash-lite hoặc gemini-3.8-flash).',
    };
  }

  const startedAt = performance.now();
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(buildGenerateEndpoint(cleanModel, trimmedKey), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: 'Respond with valid JSON: {"status":"ok"}' }] }],
        generationConfig: {
          temperature: 0,
          maxOutputTokens: 24,
          responseMimeType: 'application/json',
        },
      }),
    });

    const latencyMs = Math.round(performance.now() - startedAt);

    if (response.ok) {
      return {
        ok: true,
        statusCode: response.status,
        latencyMs,
        messageVi: `Model "${cleanModel}" phản hồi JSON ổn định (${latencyMs} ms).`,
      };
    }

    let serverMsg: string | undefined;
    try {
      const errBody = await response.json();
      if (errBody?.error?.message) serverMsg = String(errBody.error.message);
    } catch {
      // Bỏ qua
    }

    return {
      ok: false,
      statusCode: response.status,
      latencyMs,
      messageVi: describeHttpError(response.status, cleanModel, serverMsg),
    };
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    return {
      ok: false,
      messageVi: isAbort
        ? 'Hết thời gian chờ kết nối (15 giây) tới Google Gemini. Vui lòng thử lại.'
        : 'Không thể kết nối tới máy chủ Google Gemini. Vui lòng kiểm tra kết nối Internet của trình duyệt.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

interface SingleCallResult {
  ok: boolean;
  statusCode?: number;
  text?: string;
  errorMessageVi?: string;
}

async function invokeSingleModel(
  apiKey: string,
  modelId: string,
  prompt: string,
): Promise<SingleCallResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 45000);
  try {
    const response = await fetch(buildGenerateEndpoint(modelId, apiKey), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.25,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      let serverMsg: string | undefined;
      try {
        const errBody = await response.json();
        if (errBody?.error?.message) serverMsg = String(errBody.error.message);
      } catch {
        // Bỏ qua
      }
      return {
        ok: false,
        statusCode: response.status,
        errorMessageVi: describeHttpError(response.status, modelId, serverMsg),
      };
    }

    const data = await response.json();
    const text: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    if (!text) {
      return {
        ok: false,
        statusCode: 500,
        errorMessageVi: `Model "${modelId}" trả về phản hồi rỗng.`,
      };
    }

    return { ok: true, statusCode: response.status, text };
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    return {
      ok: false,
      errorMessageVi: isAbort
        ? `Model "${modelId}" phản hồi quá chậm (quá 45 giây).`
        : 'Mất kết nối Internet hoặc không thể truy cập Google Gemini API.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function callGeminiJson(
  prompt: string,
  skill: 'writing' | 'speaking',
): Promise<GeminiEvalOutcome> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return {
      ok: false,
      fallbackReason:
        'Chưa có Gemini API Key. Hệ thống đang hiển thị chế độ dự phòng (Rubric tự chấm + Bài mẫu Band B1 & B2). Hãy vào Cài đặt AI để nhập API Key.',
    };
  }

  const { primaryModel, fallbackModel } = getGeminiModelConfig();
  let usedModelLabel = primaryModel;

  // Bước 1: Gọi Model chính (Primary Model)
  let response = await invokeSingleModel(apiKey, primaryModel, prompt);

  // Bước 2: Auto-Fallback sang Model dự phòng khi gặp 429 / 503 / 404
  if (
    !response.ok &&
    response.statusCode &&
    shouldAutoFallback(response.statusCode) &&
    fallbackModel &&
    fallbackModel.trim() !== primaryModel.trim()
  ) {
    const primaryCode = response.statusCode;
    const fallbackResponse = await invokeSingleModel(apiKey, fallbackModel, prompt);
    if (fallbackResponse.ok) {
      response = fallbackResponse;
      usedModelLabel = `${fallbackModel} (Auto-Fallback từ ${primaryModel} — lỗi ${primaryCode})`;
    } else {
      return {
        ok: false,
        fallbackReason: `Cả Model chính (${primaryModel}: lỗi ${primaryCode}) và Model dự phòng (${fallbackModel}: ${fallbackResponse.errorMessageVi ?? 'lỗi kết nối'}) đều không khả dụng. Đang hiển thị chế độ dự phòng (Rubric tự chấm + Bài mẫu B1–B2).`,
      };
    }
  }

  if (!response.ok || !response.text) {
    return {
      ok: false,
      fallbackReason: `${response.errorMessageVi ?? 'Không thể chấm điểm qua Gemini API.'} Đang hiển thị chế độ dự phòng (Rubric tự chấm + Bài mẫu B1–B2).`,
    };
  }

  try {
    const parsed = extractJsonObject(response.text);
    const scoreOutOf50 = parseBoundedNumber(parsed.scoreOutOf50, 0, 50);

    const result: AiEvaluationResult = {
      skill,
      scoreOutOf50,
      cefrLevel: normalizeCefr(parsed.cefrLevel, scoreOutOf50),
      overallSummaryVi: String(
        parsed.overallSummaryVi ?? 'Đã hoàn tất đánh giá bài làm theo chuẩn Aptis ESOL.',
      ),
      criteria: Array.isArray(parsed.criteria)
        ? parsed.criteria
            .filter((c): c is Record<string, unknown> => Boolean(c && typeof c === 'object'))
            .map((c) => ({
              name: String(c.name ?? 'Tiêu chí'),
              scoreOutOf10: parseBoundedNumber(c.scoreOutOf10, 0, 10),
              commentVi: String(c.commentVi ?? ''),
            }))
        : [],
      partFeedbacks: Array.isArray(parsed.partFeedbacks)
        ? parsed.partFeedbacks
            .filter((p): p is Record<string, unknown> => Boolean(p && typeof p === 'object'))
            .map((p) => ({
              partLabel: String(p.partLabel ?? ''),
              strengthsVi: String(p.strengthsVi ?? ''),
              improvementsVi: String(p.improvementsVi ?? ''),
              upgradedExampleEn: String(p.upgradedExampleEn ?? ''),
            }))
        : [],
      errorCorrections: Array.isArray(parsed.errorCorrections)
        ? parsed.errorCorrections
            .filter((e): e is Record<string, unknown> => Boolean(e && typeof e === 'object'))
            .map((e) => ({
              partLabel: String(e.partLabel ?? ''),
              original: String(e.original ?? ''),
              corrected: String(e.corrected ?? ''),
              explanationVi: String(e.explanationVi ?? ''),
            }))
        : [],
      evaluatedAt: new Date().toISOString(),
      modelUsed: usedModelLabel,
    };

    return { ok: true, result };
  } catch {
    return {
      ok: false,
      fallbackReason:
        'Phản hồi JSON từ Gemini không đúng định dạng mong đợi. Đang hiển thị chế độ dự phòng (Rubric tự chấm + Bài mẫu B1–B2).',
    };
  }
}

export async function evaluateWritingWithGemini(
  summary: WritingSubmissionSummary,
): Promise<GeminiEvalOutcome> {
  const tasksPayload = summary.tasks
    .map(
      (t) =>
        `[${t.partLabel}] (Required: ${t.minWords}-${t.maxWords} words | Candidate wrote: ${t.wordCount} words)\nPrompt: ${t.prompt}\nCandidate Answer:\n${t.userText.trim() || '(NO ANSWER)'}`,
    )
    .join('\n\n---\n\n');

  const prompt = `You are a certified British Council Aptis ESOL General Writing examiner.
Evaluate the candidate's Writing responses strictly according to Aptis ESOL criteria:
1. Task Fulfillment (including word limits)
2. Grammar Range & Accuracy
3. Vocabulary Range & Precision
4. Cohesion & Coherence
5. Register (Informal vs Formal email tone)

If a candidate left answers blank or wrote very little, score honestly (do not inflate scores).
Return ONLY valid JSON matching this exact schema (write all comments/explanations in clear, natural Vietnamese; keep English examples in English):
{
  "scoreOutOf50": <integer 0..50>,
  "cefrLevel": "<A1|A2|B1|B2|C>",
  "overallSummaryVi": "<2-3 câu nhận xét tổng quan năng lực Writing của thí sinh>",
  "criteria": [
    { "name": "Task Fulfillment", "scoreOutOf10": <0..10>, "commentVi": "..." },
    { "name": "Grammar", "scoreOutOf10": <0..10>, "commentVi": "..." },
    { "name": "Vocabulary", "scoreOutOf10": <0..10>, "commentVi": "..." },
    { "name": "Cohesion", "scoreOutOf10": <0..10>, "commentVi": "..." },
    { "name": "Register", "scoreOutOf10": <0..10>, "commentVi": "..." }
  ],
  "errorCorrections": [
    {
      "partLabel": "<tên Part có lỗi>",
      "original": "<câu/cụm sai của thí sinh>",
      "corrected": "<phiên bản sửa đúng>",
      "explanationVi": "<giải thích ngắn gọn bằng tiếng Việt>"
    }
  ],
  "partFeedbacks": [
    {
      "partLabel": "<tên Part>",
      "strengthsVi": "<điểm làm tốt>",
      "improvementsVi": "<cần cải thiện gì>",
      "upgradedExampleEn": "<phiên bản viết lại nâng cấp chuẩn B1/B2 dựa trên ý của thí sinh>"
    }
  ]
}

CANDIDATE WRITING SUBMISSION:
${tasksPayload}`;

  return callGeminiJson(prompt, 'writing');
}

export async function evaluateSpeakingWithGemini(
  summary: SpeakingSubmissionSummary,
): Promise<GeminiEvalOutcome> {
  const responsesPayload = summary.responses
    .map(
      (r) =>
        `[${r.partLabel}] (Recorded: ${r.recordedSeconds}s / ${r.targetSeconds}s)\nQuestion: ${r.promptEn}${
          r.subPrompts ? `\nSub-questions:\n${r.subPrompts.join('\n')}` : ''
        }\nCandidate Transcript:\n${r.transcript.trim() || '(NO TRANSCRIPT / SILENT)'}`,
    )
    .join('\n\n---\n\n');

  const prompt = `You are a certified British Council Aptis ESOL General Speaking examiner.
Evaluate the candidate's Speaking transcripts strictly according to Aptis ESOL criteria:
1. Task Completion (answering all prompts, description & comparison depth)
2. Grammar Range & Accuracy
3. Vocabulary Range & Natural Expressions
4. Fluency & Coherence (linking devices, structure, elaboration)

If the transcript is empty or very short, score honestly (do not inflate scores).
Return ONLY valid JSON matching this exact schema (all feedback/explanations in natural Vietnamese; upgraded sentences in natural British English):
{
  "scoreOutOf50": <integer 0..50>,
  "cefrLevel": "<A1|A2|B1|B2|C>",
  "overallSummaryVi": "<2-3 câu nhận xét tổng quan năng lực Speaking>",
  "criteria": [
    { "name": "Task Completion", "scoreOutOf10": <0..10>, "commentVi": "..." },
    { "name": "Grammar Range & Accuracy", "scoreOutOf10": <0..10>, "commentVi": "..." },
    { "name": "Vocabulary", "scoreOutOf10": <0..10>, "commentVi": "..." },
    { "name": "Fluency & Coherence", "scoreOutOf10": <0..10>, "commentVi": "..." }
  ],
  "errorCorrections": [
    {
      "partLabel": "<tên Part/Câu>",
      "original": "<câu nói chưa chuẩn trong transcript>",
      "corrected": "<câu sửa tự nhiên chuẩn B2>",
      "explanationVi": "<giải thích ngắn gọn bằng tiếng Việt>"
    }
  ],
  "partFeedbacks": [
    {
      "partLabel": "<Part 1 / Part 2 / Part 3 / Part 4>",
      "strengthsVi": "<điểm tốt>",
      "improvementsVi": "<cần bổ sung ý/cấu trúc gì>",
      "upgradedExampleEn": "<gợi ý 2-3 câu ăn điểm chuẩn B2 cho Part này>"
    }
  ]
}

CANDIDATE SPEAKING TRANSCRIPTS:
${responsesPayload}`;

  return callGeminiJson(prompt, 'speaking');
}

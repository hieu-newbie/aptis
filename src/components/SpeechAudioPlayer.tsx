import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  FileText,
  Lock,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import { ExamMode, ScriptLine, VoiceGender } from '../types/aptis';

interface SpeechAudioPlayerProps {
  /** ID duy nhất cho từng đoạn audio (ví dụ "l1-01", "l2-A", "l3", "l4-m1") */
  audioId: string;
  label?: string;
  lines: ScriptLine[];
  mode: ExamMode;
  /** Số lần đã phát (quản lý từ component cha để giữ nguyên khi chuyển qua lại giữa các câu) */
  playsUsed: number;
  maxPlaysExam?: number; // Mặc định 2
  onConsumePlay: (audioId: string) => void;
  /** Ở Practice Mode, chỉ mở khóa Transcript khi người dùng đã chọn đáp án */
  canShowTranscriptInPractice: boolean;
  /** Thông báo khi đang có audio khác phát (tùy chọn) */
  compact?: boolean;
}

const SPEED_OPTIONS = [0.85, 1.0, 1.15] as const;

/**
 * Chọn giọng đọc ưu tiên Anh-Anh (en-GB), phân biệt Nam / Nữ trên Chrome & Edge.
 * Nếu hệ điều hành chỉ có 1 giọng en-GB duy nhất, trả về giọng đó kèm pitch điều chỉnh.
 */
function pickVoiceForGender(
  voices: SpeechSynthesisVoice[],
  gender: VoiceGender,
): { voice: SpeechSynthesisVoice | null; pitch: number } {
  if (!voices.length) {
    return { voice: null, pitch: gender === 'female' ? 1.1 : 0.92 };
  }

  const enGbVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en-gb'));
  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = enGbVoices.length > 0 ? enGbVoices : enVoices.length > 0 ? enVoices : voices;

  const femaleHints = [
    'female',
    'libby',
    'sonia',
    'hazel',
    'susan',
    'serena',
    'martha',
    'kate',
    'stephanie',
    'samantha',
    'victoria',
    'zira',
    'aria',
    'jenny',
  ];
  const maleHints = [
    'male',
    'george',
    'ryan',
    'thomas',
    'daniel',
    'arthur',
    'oliver',
    'david',
    'mark',
    'guy',
    'alex',
  ];

  const hints = gender === 'female' ? femaleHints : maleHints;
  const matched = pool.find((v) =>
    hints.some((h) => v.name.toLowerCase().includes(h)),
  );

  if (matched) {
    return { voice: matched, pitch: 1.0 };
  }

  // Fallback: nếu có từ 2 giọng trở lên trong pool thì chọn khác chỉ số cho nam/nữ
  if (pool.length >= 2) {
    const fallbackVoice = gender === 'female' ? pool[0] : pool[1];
    return { voice: fallbackVoice, pitch: gender === 'female' ? 1.08 : 0.92 };
  }

  return { voice: pool[0] ?? null, pitch: gender === 'female' ? 1.12 : 0.88 };
}

interface SpeechChunk {
  lineIndex: number;
  speaker: string;
  gender: VoiceGender;
  text: string;
  isEndOfLine: boolean;
}

/**
 * Tách một lượt thoại dài (đặc biệt ở Listening Part 4) thành từng câu ngắn theo dấu câu
 * để tránh lỗi trình duyệt nhân Chromium tự ngắt tiếng khi một utterance kéo dài quá ~15 giây.
 * Bảo toàn các cụm viết tắt phổ biến (Mr., Mrs., Dr., a.m., p.m., St.).
 */
function splitTextIntoShortSentences(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  // Tạm bảo vệ các từ viết tắt phổ biến trước khi tách câu
  const protectedText = cleaned.replace(
    /\b(Mr|Mrs|Ms|Dr|Prof|St|a\.m|p\.m)\./gi,
    (match) => match.replace(/\./g, '__DOT__'),
  );

  // Tách theo kết thúc câu (. ? ! ;)
  const rawSentences = protectedText
    .split(/(?<=[.?!;])\s+/)
    .map((s) => s.replace(/__DOT__/g, '.').trim())
    .filter(Boolean);

  // Nếu một câu đơn vẫn quá dài (> 160 ký tự), tách thêm theo dấu phẩy hoặc gạch ngang
  const finalChunks: string[] = [];
  for (const sentence of rawSentences) {
    if (sentence.length <= 160) {
      finalChunks.push(sentence);
      continue;
    }
    const subParts = sentence.split(/(?<=[,—–])\s+/);
    let buffer = '';
    for (const part of subParts) {
      if (buffer && buffer.length + part.length + 1 > 150) {
        finalChunks.push(buffer.trim());
        buffer = part;
      } else {
        buffer = buffer ? `${buffer} ${part}` : part;
      }
    }
    if (buffer.trim()) {
      finalChunks.push(buffer.trim());
    }
  }

  return finalChunks.length > 0 ? finalChunks : [cleaned];
}

function buildSpeechQueue(lines: ScriptLine[]): SpeechChunk[] {
  const queue: SpeechChunk[] = [];
  lines.forEach((line, lineIndex) => {
    const sentences = splitTextIntoShortSentences(line.textEn);
    sentences.forEach((sentence, sIdx) => {
      queue.push({
        lineIndex,
        speaker: line.speaker,
        gender: line.gender,
        text: sentence,
        isEndOfLine: sIdx === sentences.length - 1,
      });
    });
  });
  return queue;
}

export const SpeechAudioPlayer: React.FC<SpeechAudioPlayerProps> = ({
  audioId,
  label,
  lines,
  mode,
  playsUsed,
  maxPlaysExam = 2,
  onConsumePlay,
  canShowTranscriptInPractice,
  compact = false,
}) => {
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speed, setSpeed] = useState<number>(1.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentLineIdx, setCurrentLineIdx] = useState<number>(-1);
  const [currentChunkIdx, setCurrentChunkIdx] = useState<number>(-1);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const speechQueue = React.useMemo(() => buildSpeechQueue(lines), [lines]);

  // Giữ reference tránh Chrome garbage-collect utterance đang chạy
  const activeRunIdRef = useRef<number>(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const keepAliveTimerRef = useRef<number | null>(null);
  const nextChunkTimerRef = useRef<number | null>(null);

  const clearKeepAlive = () => {
    if (keepAliveTimerRef.current !== null) {
      window.clearInterval(keepAliveTimerRef.current);
      keepAliveTimerRef.current = null;
    }
    if (nextChunkTimerRef.current !== null) {
      window.clearTimeout(nextChunkTimerRef.current);
      nextChunkTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) {
        setVoices(list);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  // Dừng phát nếu đổi sang câu hỏi khác hoặc unmount
  useEffect(() => {
    setShowTranscript(false);
    setStatusError(null);
    return () => {
      activeRunIdRef.current += 1;
      clearKeepAlive();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      setCurrentLineIdx(-1);
      setCurrentChunkIdx(-1);
    };
  }, [audioId]);

  const playsRemaining = Math.max(0, maxPlaysExam - playsUsed);
  const isLockedExam = mode === 'exam' && playsRemaining <= 0 && !isPlaying;

  const stopPlayback = () => {
    activeRunIdRef.current += 1;
    clearKeepAlive();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setIsPlaying(false);
    setCurrentLineIdx(-1);
    setCurrentChunkIdx(-1);
  };

  const speakChunkAt = (
    chunkIdx: number,
    runId: number,
    currentRate: number,
    queue: SpeechChunk[],
  ) => {
    if (runId !== activeRunIdRef.current) return;
    if (chunkIdx >= queue.length) {
      clearKeepAlive();
      setIsPlaying(false);
      setCurrentLineIdx(-1);
      setCurrentChunkIdx(-1);
      utteranceRef.current = null;
      return;
    }

    const chunk = queue[chunkIdx];
    setCurrentChunkIdx(chunkIdx);
    setCurrentLineIdx(chunk.lineIndex);

    const utterance = new SpeechSynthesisUtterance(chunk.text);
    const availableVoices =
      voices.length > 0 ? voices : window.speechSynthesis.getVoices();
    const { voice, pitch } = pickVoiceForGender(availableVoices, chunk.gender);

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || 'en-GB';
    } else {
      utterance.lang = 'en-GB';
    }

    utterance.rate = currentRate;
    utterance.pitch = pitch;
    utterance.volume = 1.0;

    utterance.onend = () => {
      if (runId !== activeRunIdRef.current) return;
      // Nghỉ 130ms giữa các câu cùng nhân vật, 350ms khi chuyển nhân vật
      const pauseMs = chunk.isEndOfLine ? 350 : 130;
      nextChunkTimerRef.current = window.setTimeout(() => {
        nextChunkTimerRef.current = null;
        speakChunkAt(chunkIdx + 1, runId, currentRate, queue);
      }, pauseMs);
    };

    utterance.onerror = (event) => {
      if (runId !== activeRunIdRef.current) return;
      // 'interrupted' hoặc 'canceled' là bình thường khi user chuyển câu
      if (event.error !== 'interrupted' && event.error !== 'canceled') {
        setStatusError(
          'Trình duyệt không thể phát giọng đọc lúc này. Hãy thử nhấn Play lại hoặc mở trên Chrome/Edge.',
        );
      }
      clearKeepAlive();
      setIsPlaying(false);
      setCurrentLineIdx(-1);
      setCurrentChunkIdx(-1);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handlePlay = () => {
    if (!isSupported) return;
    if (isPlaying) return;
    if (mode === 'exam' && playsRemaining <= 0) return;

    setStatusError(null);
    clearKeepAlive();
    window.speechSynthesis.cancel();
    onConsumePlay(audioId);

    const runId = activeRunIdRef.current + 1;
    activeRunIdRef.current = runId;
    setIsPlaying(true);

    // Giữ kết nối SpeechSynthesis trên Chromium tránh tự tạm dừng ở đoạn dài
    keepAliveTimerRef.current = window.setInterval(() => {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 8000);

    // Chờ 60ms sau cancel() để tránh lỗi nuốt tiếng trên Chrome
    nextChunkTimerRef.current = window.setTimeout(() => {
      nextChunkTimerRef.current = null;
      speakChunkAt(0, runId, speed, speechQueue);
    }, 60);
  };

  const progressPercent =
    isPlaying && currentChunkIdx >= 0 && speechQueue.length > 0
      ? Math.round(((currentChunkIdx + 1) / speechQueue.length) * 100)
      : 0;

  const currentSpeakerLine =
    isPlaying && currentLineIdx >= 0 ? lines[currentLineIdx] : null;

  const hasEnGbVoice = voices.some((v) => v.lang.toLowerCase().startsWith('en-gb'));

  if (!isSupported) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-bold">Trình duyệt chưa hỗ trợ Web Speech API</p>
            <p className="mt-1 text-xs leading-relaxed">
              Vui lòng mở ứng dụng trên Google Chrome hoặc Microsoft Edge phiên bản mới để nghe giọng đọc Anh-Anh.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border border-slate-200 bg-[#0F2537]/[0.03] ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Nút Play / Stop */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePlay}
            disabled={isPlaying || isLockedExam}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold shadow-sm transition ${
              isLockedExam
                ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                : isPlaying
                  ? 'cursor-wait bg-[#1D4ED8] text-white'
                  : 'bg-[#0F2537] text-white hover:bg-[#173652]'
            }`}
          >
            {isLockedExam ? (
              <>
                <Lock className="h-4 w-4" />
                <span>Đã hết lượt nghe</span>
              </>
            ) : isPlaying ? (
              <>
                <Volume2 className="h-4 w-4 animate-pulse" />
                <span>Đang phát...</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                <span>{playsUsed > 0 ? 'Play Again' : 'Play Audio'}</span>
              </>
            )}
          </button>

          {/* Ở Practice Mode cho phép dừng giữa chừng; Exam Mode không cho tua/dừng tự do */}
          {mode === 'practice' && isPlaying && (
            <button
              type="button"
              onClick={stopPlayback}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              <span>Dừng</span>
            </button>
          )}

          <div>
            {label && (
              <div className="text-xs font-bold text-[#0F2537]">{label}</div>
            )}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              {mode === 'exam' ? (
                <span
                  className={`font-semibold ${
                    playsRemaining === 0
                      ? 'text-red-600'
                      : playsRemaining === 1
                        ? 'text-amber-700'
                        : 'text-[#1D4ED8]'
                  }`}
                >
                  Plays remaining: {playsRemaining}/{maxPlaysExam}
                </span>
              ) : (
                <span className="font-medium text-emerald-700">
                  Practice Mode: Nghe không giới hạn (Đã nghe {playsUsed} lần)
                </span>
              )}
              <span className="hidden text-slate-300 sm:inline">•</span>
              <span className="hidden text-[11px] text-slate-500 sm:inline">
                {hasEnGbVoice ? 'Giọng Anh-Anh (en-GB)' : 'Giọng tiếng Anh hệ thống'}
              </span>
            </div>
          </div>
        </div>

        {/* Bộ chọn tốc độ đọc 0.85x / 1.0x / 1.15x */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Tốc độ:
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
            {SPEED_OPTIONS.map((rate) => (
              <button
                key={rate}
                type="button"
                disabled={isPlaying}
                onClick={() => setSpeed(rate)}
                className={`rounded-md px-2 py-1 text-xs font-bold transition disabled:opacity-50 ${
                  speed === rate
                    ? 'bg-[#1D4ED8] text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Thanh tiến trình theo từng câu thoại (chỉ xem, không cho tua) */}
      <div className="mt-3.5">
        <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-slate-500">
          <span>
            {currentSpeakerLine ? (
              <>
                Đang nói:{' '}
                <strong className="text-[#0F2537]">
                  {currentSpeakerLine.speaker} (
                  {currentSpeakerLine.gender === 'male' ? 'Nam' : 'Nữ'})
                </strong>{' '}
                — Câu {currentLineIdx + 1}/{lines.length}
              </>
            ) : isLockedExam ? (
              'Đã sử dụng hết 2/2 lần nghe theo quy chế phòng thi thật.'
            ) : (
              `Sẵn sàng phát (${lines.length} lượt thoại — không tua tự do)`
            )}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {statusError && (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          {statusError}
        </div>
      )}

      {/* Nút bật/tắt Transcript + Dịch tiếng Việt ở Practice Mode (sau khi chọn đáp án) */}
      {mode === 'practice' && (
        <div className="mt-3 border-t border-slate-200 pt-3">
          {canShowTranscriptInPractice ? (
            <>
              <button
                type="button"
                onClick={() => setShowTranscript((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>
                  {showTranscript
                    ? 'Ẩn Audio Transcript & Dịch tiếng Việt'
                    : 'Xem Audio Transcript & Dịch tiếng Việt'}
                </span>
              </button>

              {showTranscript && (
                <div className="mt-3 space-y-2.5 rounded-lg border border-slate-200 bg-white p-3.5 text-xs leading-relaxed">
                  {lines.map((line, i) => (
                    <div
                      key={i}
                      className={`rounded-md p-2 ${
                        currentLineIdx === i
                          ? 'bg-blue-50 ring-1 ring-blue-200'
                          : 'bg-slate-50/70'
                      }`}
                    >
                      <div className="font-bold text-[#0F2537]">
                        {line.speaker}{' '}
                        <span className="font-normal text-slate-400">
                          ({line.gender === 'male' ? 'Nam' : 'Nữ'})
                        </span>
                      </div>
                      <p className="mt-0.5 text-slate-800">{line.textEn}</p>
                      <p className="mt-1 italic text-slate-500">→ {line.textVi}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p className="text-[11px] text-slate-500">
              Chọn đáp án cho câu hỏi này để mở khóa <strong>Audio Transcript &amp; Dịch tiếng Việt</strong>.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

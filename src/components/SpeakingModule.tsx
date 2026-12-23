import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mic,
  MicOff,
  NotebookPen,
  Play,
  SkipForward,
  Volume2,
} from 'lucide-react';
import {
  AptisTest,
  ExamMode,
  SpeakingQuestionItem,
  SpeakingRecordedResponse,
  SpeakingSubmissionSummary,
} from '../types/aptis';
import { InProgressSession } from '../utils/progressStorage';
import { formatTimeMMSS } from '../utils/scoring';
import { ConfirmModal } from './ConfirmModal';
import { ExamSceneIllustration } from './ExamSceneIllustration';

interface SpeakingModuleProps {
  test: AptisTest;
  mode: ExamMode;
  scope:
    | 'speaking-full'
    | 'speaking-part1'
    | 'speaking-part2'
    | 'speaking-part3'
    | 'speaking-part4';
  initialSession?: InProgressSession | null;
  onProgressSnapshot?: (patch: Partial<InProgressSession>) => void;
  onComplete: (summary: SpeakingSubmissionSummary) => void;
}

type SpeakingPhase = 'mic_check' | 'reading_prompt' | 'prep' | 'recording' | 'transition';

// Khai báo nhẹ cho SpeechRecognition trên Chrome/Edge
interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: {
    resultIndex: number;
    results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
  }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionCtor(): (new () => BrowserSpeechRecognition) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/**
 * Phát tiếng "Bíp" chuẩn phòng thi bằng Web Audio API Oscillator (không cần file mp3)
 */
function playBeepSound(frequency = 880, durationMs = 260) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000 + 0.03);
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, durationMs + 150);
  } catch {
    // Bỏ qua nếu trình duyệt chặn AudioContext
  }
}

export const SpeakingModule: React.FC<SpeakingModuleProps> = ({
  test,
  mode,
  scope,
  initialSession,
  onProgressSnapshot,
  onComplete,
}) => {
  const questions: SpeakingQuestionItem[] = useMemo(() => {
    const list: SpeakingQuestionItem[] = [];
    if (scope === 'speaking-full' || scope === 'speaking-part1') {
      list.push(...test.speaking.part1);
    }
    if (scope === 'speaking-full' || scope === 'speaking-part2') {
      list.push(...test.speaking.part2);
    }
    if (scope === 'speaking-full' || scope === 'speaking-part3') {
      list.push(...test.speaking.part3);
    }
    if (scope === 'speaking-full' || scope === 'speaking-part4') {
      list.push(test.speaking.part4);
    }
    return list;
  }, [test, scope]);

  const startQuestionIdx = Math.min(
    Math.max(0, initialSession?.currentStepIndex ?? 0),
    Math.max(0, questions.length - 1),
  );

  const [phase, setPhase] = useState<SpeakingPhase>('mic_check');
  const [currentIdx, setCurrentIdx] = useState(startQuestionIdx);
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState(0);
  const [isFinishConfirmOpen, setIsFinishConfirmOpen] = useState(false);

  // Trạng thái Micro & sóng âm trực quan
  const [micReady, setMicReady] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [skipMicMode, setSkipMicMode] = useState(false);
  const [waveBars, setWaveBars] = useState<number[]>(() => Array(20).fill(8));
  const [testAudioUrl, setTestAudioUrl] = useState<string | null>(null);
  const [isTestingMicRecord, setIsTestingMicRecord] = useState(false);

  // Transcript & Scratchpad cho câu hiện tại
  const [currentTranscript, setCurrentTranscript] = useState(
    () => initialSession?.speakingCurrentTranscript ?? '',
  );
  const [interimTranscript, setInterimTranscript] = useState('');
  const [scratchpad, setScratchpad] = useState(
    () => initialSession?.speakingScratchpad ?? '',
  );
  const [speechRecSupported] = useState(() => Boolean(getSpeechRecognitionCtor()));

  // Các câu đã lưu (tuyệt đối không nạp/lưu audio blob vào localStorage)
  const responsesRef = useRef<SpeakingRecordedResponse[]>(
    initialSession?.speakingResponses
      ? initialSession.speakingResponses.map((r) => ({ ...r, audioUrl: null }))
      : [],
  );
  const currentTranscriptRef = useRef('');
  currentTranscriptRef.current = currentTranscript;
  const scratchpadRef = useRef('');
  scratchpadRef.current = scratchpad;
  const recordStartTimeRef = useRef<number>(Date.now());
  const examStartTimeRef = useRef<number>(Date.now());
  const submittedRef = useRef(false);
  const isFinalizingRef = useRef(false);
  const promptRunIdRef = useRef(0);
  const transitionTimerRef = useRef<number | null>(null);
  const testRecorderRef = useRef<MediaRecorder | null>(null);
  const testAudioUrlRef = useRef<string | null>(null);
  const hasConsumedResumeDraftRef = useRef(false);

  // Web Audio / MediaRecorder / SpeechRecognition refs
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const speechRecRef = useRef<BrowserSpeechRecognition | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const currentQuestion = questions[currentIdx];

  // Bắt đầu vòng lặp vẽ sóng âm trực quan từ AnalyserNode
  const startWaveformLoop = () => {
    const analyser = analyserRef.current;
    if (!analyser) return;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const tick = () => {
      analyser.getByteFrequencyData(dataArray);
      const bars: number[] = [];
      const step = Math.max(1, Math.floor(dataArray.length / 20));
      for (let i = 0; i < 20; i++) {
        const val = dataArray[i * step] ?? 0;
        bars.push(Math.max(8, Math.min(100, Math.round((val / 255) * 100))));
      }
      setWaveBars(bars);
      rafRef.current = window.requestAnimationFrame(tick);
    };
    tick();
  };

  // Xin quyền Micro cho màn hình kiểm tra
  const initMicrophone = async () => {
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);

      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      setMicReady(true);
      setSkipMicMode(false);
      startWaveformLoop();
    } catch {
      setMicReady(false);
      setMicError(
        'Không thể truy cập Microphone. Vui lòng cấp quyền Micro trên trình duyệt hoặc bấm "Tiếp tục không cần Micro" để luyện tập bằng cách nhập transcript.',
      );
    }
  };

  // Thu thử 3 giây ở màn hình Mic Check
  const handleTestRecord3s = () => {
    if (!streamRef.current || isTestingMicRecord) return;
    if (testAudioUrlRef.current) {
      URL.revokeObjectURL(testAudioUrlRef.current);
      testAudioUrlRef.current = null;
    }
    setTestAudioUrl(null);
    setIsTestingMicRecord(true);
    const chunks: Blob[] = [];
    const rec = new MediaRecorder(streamRef.current);
    testRecorderRef.current = rec;
    rec.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    rec.onstop = () => {
      testRecorderRef.current = null;
      const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      const url = URL.createObjectURL(blob);
      testAudioUrlRef.current = url;
      setTestAudioUrl(url);
      setIsTestingMicRecord(false);
    };
    rec.start();
    window.setTimeout(() => {
      if (rec.state === 'recording') rec.stop();
    }, 3000);
  };

  // Dọn dẹp tài nguyên khi unmount
  useEffect(() => {
    return () => {
      promptRunIdRef.current += 1;
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      try {
        speechRecRef.current?.stop();
      } catch {
        // ignore
      }
      try {
        if (testRecorderRef.current?.state === 'recording') {
          testRecorderRef.current.stop();
        }
      } catch {
        // ignore
      }
      try {
        if (mediaRecorderRef.current?.state === 'recording') {
          mediaRecorderRef.current.stop();
        }
      } catch {
        // ignore
      }
      if (testAudioUrlRef.current) {
        URL.revokeObjectURL(testAudioUrlRef.current);
        testAudioUrlRef.current = null;
      }
      streamRef.current?.getTracks().forEach((t) => t.stop());
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  // Dừng MediaRecorder và trả về URL của bản thu
  const stopRecordingAndGetAudioUrl = (): Promise<string | null> => {
    return new Promise((resolve) => {
      try {
        speechRecRef.current?.stop();
      } catch {
        // ignore
      }
      speechRecRef.current = null;
      setInterimTranscript('');

      const rec = mediaRecorderRef.current;
      if (!rec || rec.state !== 'recording') {
        resolve(null);
        return;
      }

      rec.onstop = () => {
        const blob = new Blob(audioChunksRef.current, {
          type: rec.mimeType || 'audio/webm',
        });
        audioChunksRef.current = [];
        mediaRecorderRef.current = null;
        if (blob.size > 0) {
          resolve(URL.createObjectURL(blob));
        } else {
          resolve(null);
        }
      };

      try {
        rec.stop();
      } catch {
        resolve(null);
      }
    });
  };

  // Bắt đầu ghi âm + nhận diện giọng nói cho câu hiện tại
  const beginRecordingForQuestion = (q: SpeakingQuestionItem) => {
    playBeepSound(880, 260);
    setPhase('recording');
    setPhaseSecondsLeft(q.speakSeconds);
    recordStartTimeRef.current = Date.now();
    audioChunksRef.current = [];

    // 1. MediaRecorder
    if (streamRef.current && !skipMicMode) {
      try {
        const rec = new MediaRecorder(streamRef.current);
        rec.ondataavailable = (e) => {
          if (e.data.size > 0) audioChunksRef.current.push(e.data);
        };
        rec.start(500);
        mediaRecorderRef.current = rec;
      } catch {
        // Fallback nếu không ghi được
      }
    }

    // 2. Web Speech Recognition (live transcript)
    const Ctor = getSpeechRecognitionCtor();
    if (Ctor && !skipMicMode) {
      try {
        const recognition = new Ctor();
        recognition.lang = 'en-GB';
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.onresult = (event) => {
          let finalAddition = '';
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) {
              finalAddition += `${res[0].transcript.trim()} `;
            } else {
              interim += res[0].transcript;
            }
          }
          if (finalAddition) {
            setCurrentTranscript((prev) =>
              prev ? `${prev.trim()} ${finalAddition.trim()}` : finalAddition.trim(),
            );
          }
          setInterimTranscript(interim);
        };
        recognition.onerror = () => {
          // Không chặn người dùng nếu SpeechRecognition gặp lỗi mạng/permission
        };
        recognition.start();
        speechRecRef.current = recognition;
      } catch {
        // Bỏ qua nếu trình duyệt chặn
      }
    }
  };

  // Đọc câu hỏi bằng giọng giám khảo Anh-Anh rồi chuyển sang Prep (Part 4) hoặc Recording (Part 1-3)
  const startQuestionFlow = (qIndex: number) => {
    const q = questions[qIndex];
    if (!q) return;

    const preserveResumedDraft =
      !hasConsumedResumeDraftRef.current &&
      Boolean(initialSession) &&
      qIndex === startQuestionIdx;
    hasConsumedResumeDraftRef.current = true;

    setCurrentIdx(qIndex);
    if (!preserveResumedDraft) {
      setCurrentTranscript('');
      setScratchpad('');
    }
    setInterimTranscript('');
    setPhase('reading_prompt');

    const runId = ++promptRunIdRef.current;
    const afterPromptRead = () => {
      if (runId !== promptRunIdRef.current || submittedRef.current) return;
      if (q.prepSeconds > 0) {
        playBeepSound(660, 200);
        setPhase('prep');
        setPhaseSecondsLeft(q.prepSeconds);
      } else {
        beginRecordingForQuestion(q);
      }
    };

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const fullSpeech = q.subPrompts
        ? `${q.promptEn} ${q.subPrompts.join(' ')}`
        : q.promptEn;
      const utt = new SpeechSynthesisUtterance(fullSpeech);
      const voices = window.speechSynthesis.getVoices();
      const enGb =
        voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ??
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (enGb) utt.voice = enGb;
      utt.lang = 'en-GB';
      utt.rate = 0.98;
      utt.onend = () => {
        utteranceRef.current = null;
        afterPromptRead();
      };
      utt.onerror = () => {
        utteranceRef.current = null;
        afterPromptRead();
      };
      utteranceRef.current = utt;
      window.speechSynthesis.speak(utt);
    } else {
      transitionTimerRef.current = globalThis.setTimeout(() => {
        transitionTimerRef.current = null;
        afterPromptRead();
      }, 900) as unknown as number;
    }
  };

  // Hoàn tất câu hiện tại và tự động chuyển sang câu tiếp theo (hoặc nộp bài)
  const finalizeCurrentQuestionAndAdvance = async (forceFinishNow = false) => {
    if (submittedRef.current || isFinalizingRef.current) return;
    const q = questions[currentIdx];
    if (!q) return;
    isFinalizingRef.current = true;
    promptRunIdRef.current += 1;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    const audioUrl = await stopRecordingAndGetAudioUrl();
    const recordedSeconds =
      phase === 'recording'
        ? Math.min(
            q.speakSeconds,
            Math.max(1, Math.round((Date.now() - recordStartTimeRef.current) / 1000)),
          )
        : 0;

    const savedItem: SpeakingRecordedResponse = {
      questionId: q.id,
      partLabel: q.partLabel,
      promptEn: q.promptEn,
      subPrompts: q.subPrompts,
      transcript: currentTranscriptRef.current.trim(),
      scratchpadNotes: q.prepSeconds > 0 ? scratchpadRef.current.trim() : undefined,
      audioUrl,
      recordedSeconds,
      targetSeconds: q.speakSeconds,
      sampleB1: q.sampleB1,
      sampleB2: q.sampleB2,
      usefulStructures: q.usefulStructures,
      keyVocabulary: q.keyVocabulary,
    };

    const existingIdx = responsesRef.current.findIndex((r) => r.questionId === q.id);
    if (existingIdx >= 0) {
      responsesRef.current[existingIdx] = savedItem;
    } else {
      responsesRef.current.push(savedItem);
    }

    const nextIdx = currentIdx + 1;
    if (forceFinishNow || nextIdx >= questions.length) {
      // Nếu nộp sớm, vẫn điền các câu chưa làm bằng transcript trống để đầy đủ danh sách
      for (let i = nextIdx; i < questions.length; i++) {
        const rem = questions[i];
        if (!responsesRef.current.some((r) => r.questionId === rem.id)) {
          responsesRef.current.push({
            questionId: rem.id,
            partLabel: rem.partLabel,
            promptEn: rem.promptEn,
            subPrompts: rem.subPrompts,
            transcript: '',
            audioUrl: null,
            recordedSeconds: 0,
            targetSeconds: rem.speakSeconds,
            sampleB1: rem.sampleB1,
            sampleB2: rem.sampleB2,
            usefulStructures: rem.usefulStructures,
            keyVocabulary: rem.keyVocabulary,
          });
        }
      }

      submittedRef.current = true;
      const totalElapsed = Math.max(
        1,
        Math.round((Date.now() - examStartTimeRef.current) / 1000),
      );
      const completedTasks = responsesRef.current.filter(
        (r) => r.transcript.length > 0 || Boolean(r.audioUrl),
      ).length;

      const titleMap: Record<typeof scope, string> = {
        'speaking-full': 'Speaking (Full — 4 Parts)',
        'speaking-part1': 'Speaking — Part 1: Personal Questions',
        'speaking-part2': 'Speaking — Part 2: Describe a Picture',
        'speaking-part3': 'Speaking — Part 3: Compare Two Pictures',
        'speaking-part4': 'Speaking — Part 4: Long Turn',
      };

      onComplete({
        section: 'speaking',
        title: titleMap[scope],
        timeSpentSeconds: totalElapsed,
        completedTasks,
        totalTasks: questions.length,
        responses: [...responsesRef.current],
      });
    } else {
      // Lưu tiến trình Speaking (chỉ transcript & scratchpad, không lưu audio blob)
      onProgressSnapshot?.({
        currentStepIndex: nextIdx,
        remainingSeconds: null,
        answeredCount: responsesRef.current.length,
        totalCount: questions.length,
        speakingResponses: responsesRef.current.map((r) => ({ ...r, audioUrl: null })),
        speakingCurrentTranscript: '',
        speakingScratchpad: '',
      });
      setPhase('transition');
      transitionTimerRef.current = window.setTimeout(() => {
        transitionTimerRef.current = null;
        isFinalizingRef.current = false;
        startQuestionFlow(nextIdx);
      }, 650);
    }
  };

  // Bộ đếm ngược tự động cho Phase `prep` (60s) và `recording` (30s / 45s / 120s)
  useEffect(() => {
    if (phase !== 'prep' && phase !== 'recording') return;

    if (phaseSecondsLeft <= 0) {
      if (phase === 'prep' && currentQuestion) {
        beginRecordingForQuestion(currentQuestion);
      } else if (phase === 'recording') {
        void finalizeCurrentQuestionAndAdvance(false);
      }
      return;
    }

    const timer = window.setInterval(() => {
      setPhaseSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, phaseSecondsLeft === 0]);

  const handleSkipExaminerVoice = () => {
    if (phase !== 'reading_prompt' || !currentQuestion) return;
    promptRunIdRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (currentQuestion.prepSeconds > 0) {
      playBeepSound(660, 200);
      setPhase('prep');
      setPhaseSecondsLeft(currentQuestion.prepSeconds);
    } else {
      beginRecordingForQuestion(currentQuestion);
    }
  };

  // ==================== MÀN HÌNH 0: KIỂM TRA MICROPHONE ====================
  if (phase === 'mic_check') {
    return (
      <div className="flex min-h-screen flex-col bg-slate-100">
        <header className="bg-[#0F2537] text-white shadow">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
            <div>
              <h1 className="text-base font-bold">Speaking — Microphone Check</h1>
              <p className="text-xs text-slate-300">
                {test.code} • Kiểm tra thiết bị thu âm trước khi vào phòng thi
              </p>
            </div>
            <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-200 ring-1 ring-blue-400/40">
              {mode === 'exam' ? 'Exam Mode' : 'Practice Mode'}
            </span>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-2xl flex-1 items-center px-4 py-10">
          <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">
              <div className="flex items-center gap-2.5 text-[#0F2537]">
                <Mic className="h-5 w-5 text-[#1D4ED8]" />
                <h2 className="text-lg font-bold">Kiểm tra Microphone &amp; Sóng âm</h2>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Hãy bật micro và nói thử một câu tiếng Anh ngắn để kiểm tra thanh sóng âm hoạt động ổn định trước khi bắt đầu.
              </p>
            </div>

            <div className="space-y-5 p-6">
              {/* Thanh sóng âm trực quan */}
              <div className="flex h-24 items-end justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#0F2537] px-6 py-4">
                {waveBars.map((height, i) => (
                  <div
                    key={i}
                    className={`w-2.5 rounded-full transition-all duration-75 ${
                      micReady ? 'bg-blue-400' : 'bg-slate-600'
                    }`}
                    style={{ height: `${micReady ? height : 12}%` }}
                  />
                ))}
              </div>

              {micError && (
                <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{micError}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                {!micReady ? (
                  <button
                    type="button"
                    onClick={initMicrophone}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1E40AF]"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Bật &amp; Kiểm tra Micro</span>
                  </button>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                      <CheckCircle2 className="h-4 w-4" />
                      Micro đang hoạt động tốt!
                    </span>
                    <button
                      type="button"
                      disabled={isTestingMicRecord}
                      onClick={handleTestRecord3s}
                      className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                      {isTestingMicRecord ? 'Đang thu thử 3 giây...' : 'Thu thử 3 giây & nghe lại'}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => playBeepSound(880, 260)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Volume2 className="h-4 w-4 text-[#1D4ED8]" />
                  <span>Nghe thử tiếng Bíp</span>
                </button>
              </div>

              {testAudioUrl && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="mb-1.5 text-xs font-semibold text-slate-600">
                    Nghe lại đoạn thu thử 3 giây:
                  </p>
                  <audio controls src={testAudioUrl} className="h-9 w-full" />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setSkipMicMode(true);
                    examStartTimeRef.current = Date.now();
                    startQuestionFlow(startQuestionIdx);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  <MicOff className="h-3.5 w-3.5" />
                  <span>Tiếp tục không cần Micro (nhập transcript)</span>
                </button>

                <button
                  type="button"
                  disabled={!micReady}
                  onClick={() => {
                    examStartTimeRef.current = Date.now();
                    startQuestionFlow(startQuestionIdx);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F2537] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#173652] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Bắt đầu thi Speaking</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==================== PHÒNG THI SPEAKING TỰ ĐỘNG ====================
  const isWarning = phase === 'recording' && phaseSecondsLeft <= 10;

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      {/* Header phòng thi Speaking */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0F2537] text-white shadow-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div>
            <h1 className="text-sm font-bold sm:text-base">
              Speaking — {currentQuestion?.partLabel}
            </h1>
            <p className="text-xs text-slate-300">
              {test.code} • Câu {currentIdx + 1}/{questions.length}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {phase === 'reading_prompt' && (
              <div className="flex items-center gap-2 rounded-lg bg-blue-600/30 px-3.5 py-1.5 text-xs font-bold text-blue-200 ring-1 ring-blue-400/40">
                <Volume2 className="h-4 w-4 animate-pulse" />
                <span>Giám khảo đang đọc đề...</span>
              </div>
            )}
            {phase === 'prep' && (
              <div className="flex items-center gap-2 rounded-lg bg-amber-500/25 px-3.5 py-1.5 font-mono text-base font-bold text-amber-200 ring-1 ring-amber-400/50">
                <Clock className="h-4 w-4" />
                <span>PREP {formatTimeMMSS(phaseSecondsLeft)}</span>
              </div>
            )}
            {phase === 'recording' && (
              <div
                className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-base font-bold ${
                  isWarning
                    ? 'timer-warning-pulse bg-red-600 text-white ring-2 ring-red-300'
                    : 'bg-red-600/90 text-white ring-1 ring-red-300/60'
                }`}
              >
                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-white" />
                <span>REC {formatTimeMMSS(phaseSecondsLeft)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsFinishConfirmOpen(true)}
              className="rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] sm:text-sm"
            >
              Finish Speaking
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-5 px-4 py-6 sm:px-6">
        {currentQuestion && (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {/* Thanh trạng thái tiến trình câu */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  {currentQuestion.partLabel}
                </span>
                <h2 className="mt-0.5 text-lg font-bold text-[#0F2537]">
                  {currentQuestion.promptEn}
                </h2>
              </div>

              {phase === 'reading_prompt' && (
                <button
                  type="button"
                  onClick={handleSkipExaminerVoice}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  <span>Bỏ qua giọng đọc</span>
                </button>
              )}
            </div>

            <div className="space-y-5 p-6">
              {/* Tranh minh họa cho Part 2 (1 ảnh) hoặc Part 3 (2 ảnh cạnh nhau) */}
              {currentQuestion.scenes && currentQuestion.scenes.length > 0 && (
                <div
                  className={`grid gap-4 ${
                    currentQuestion.scenes.length === 2
                      ? 'grid-cols-1 md:grid-cols-2'
                      : 'mx-auto max-w-2xl grid-cols-1'
                  }`}
                >
                  {currentQuestion.scenes.map((sc) => (
                    <ExamSceneIllustration
                      key={sc.id}
                      sceneId={sc.id}
                      caption={sc.caption}
                    />
                  ))}
                </div>
              )}

              {/* 3 câu hỏi cùng lúc cho Part 4 */}
              {currentQuestion.subPrompts && (
                <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                    Answer all three questions in your 2-minute talk:
                  </div>
                  <ul className="space-y-1.5 text-sm font-semibold text-[#0F2537]">
                    {currentQuestion.subPrompts.map((sp, i) => (
                      <li key={i}>{sp}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Khung Scratchpad / Ghi chú nháp cho Part 4 (hiện suốt 60s prep + 120s nói) */}
              {currentQuestion.prepSeconds > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
                      <NotebookPen className="h-4 w-4 text-amber-600" />
                      <span>Scratchpad / Ghi chú nháp (không chấm điểm)</span>
                    </div>
                    {phase === 'prep' && (
                      <button
                        type="button"
                        onClick={() => beginRecordingForQuestion(currentQuestion)}
                        className="rounded-md bg-[#1D4ED8] px-3 py-1 text-xs font-bold text-white hover:bg-[#1E40AF]"
                      >
                        Bắt đầu nói ngay
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={scratchpad}
                    onChange={(e) => setScratchpad(e.target.value)}
                    placeholder="Ghi nhanh các ý chính: 1) Kỹ năng đã học... 2) Cảm xúc... 3) Lý do học suốt đời..."
                    className="w-full rounded-lg border border-amber-300 bg-white p-3 text-sm text-slate-800 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              )}

              {/* Thanh sóng âm trực tiếp + Live Transcript & chỉnh sửa */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2537]">
                    <Mic
                      className={`h-4 w-4 ${
                        phase === 'recording' ? 'text-red-600' : 'text-slate-400'
                      }`}
                    />
                    <span>
                      {phase === 'recording'
                        ? skipMicMode
                          ? 'Đang ở chế độ không dùng Micro — nhập nội dung nói bên dưới'
                          : 'Đang ghi âm & nhận diện giọng nói trực tiếp (en-GB)...'
                        : phase === 'prep'
                          ? 'Đang trong thời gian chuẩn bị 60 giây...'
                          : 'Chuẩn bị phát tiếng Bíp để bắt đầu nói...'}
                    </span>
                  </div>

                  {/* Mini waveform */}
                  {phase === 'recording' && !skipMicMode && (
                    <div className="flex h-6 items-end gap-0.5">
                      {waveBars.slice(0, 12).map((h, i) => (
                        <div
                          key={i}
                          className="w-1.5 rounded-full bg-red-500 transition-all duration-75"
                          style={{ height: `${Math.max(15, h)}%` }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <textarea
                  rows={4}
                  value={
                    interimTranscript
                      ? `${currentTranscript}${currentTranscript ? ' ' : ''}${interimTranscript}`
                      : currentTranscript
                  }
                  onChange={(e) => {
                    setInterimTranscript('');
                    setCurrentTranscript(e.target.value);
                  }}
                  placeholder={
                    speechRecSupported && !skipMicMode
                      ? 'Transcript giọng nói sẽ hiện tự động ở đây khi bạn nói (bạn có thể gõ sửa nếu nhận diện chưa chuẩn)...'
                      : 'Nhập hoặc chỉnh sửa transcript câu trả lời của bạn tại đây...'
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-slate-800 focus:border-[#1D4ED8] focus:outline-none"
                />

                {phase === 'recording' && (
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      Hết giờ hệ thống sẽ tự động lưu bản ghi và chuyển câu tiếp theo.
                    </span>
                    <button
                      type="button"
                      onClick={() => void finalizeCurrentQuestionAndAdvance(false)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2537] px-4 py-2 text-xs font-bold text-white hover:bg-[#173652]"
                    >
                      <span>
                        {currentIdx < questions.length - 1
                          ? 'Lưu & Sang câu tiếp theo'
                          : 'Lưu & Hoàn tất Speaking'}
                      </span>
                      <SkipForward className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <ConfirmModal
        isOpen={isFinishConfirmOpen}
        title="Kết thúc sớm phần Speaking?"
        description="Các câu bạn đã thu âm sẽ được lưu lại để nghe lại và gửi sang Giám khảo AI Gemini chấm điểm."
        answeredCount={responsesRef.current.length + (phase === 'recording' ? 1 : 0)}
        totalCount={questions.length}
        flaggedCount={0}
        confirmLabel="Kết thúc & Xem kết quả"
        onCancel={() => setIsFinishConfirmOpen(false)}
        onConfirm={() => {
          setIsFinishConfirmOpen(false);
          void finalizeCurrentQuestionAndAdvance(true);
        }}
      />
    </div>
  );
};

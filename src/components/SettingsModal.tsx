import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Database,
  Download,
  Eye,
  EyeOff,
  FileJson,
  KeyRound,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { testGeminiModelConnection } from '../services/geminiService';
import { RestoreBackupResult } from '../utils/progressStorage';
import {
  clearGeminiApiKey,
  DEFAULT_GEMINI_MODEL_CONFIG,
  getGeminiApiKey,
  getGeminiModelConfig,
  saveGeminiApiKey,
  saveGeminiModelConfig,
} from '../utils/storage';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeyChanged: (hasKey: boolean) => void;
  onOpenImportModal?: () => void;
  onExportFullBackup?: () => void;
  onRestoreFullBackup?: (raw: unknown) => RestoreBackupResult;
  onBackupRestored?: () => void;
}

type TestStatus =
  | { state: 'idle' }
  | { state: 'testing' }
  | { state: 'success'; message: string }
  | { state: 'error'; message: string };

const PRIMARY_PRESETS = [
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash Lite (Mặc định)' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash' },
  { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite' },
];

const FALLBACK_PRESETS = [
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash Lite' },
  { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite' },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onKeyChanged,
  onOpenImportModal,
  onExportFullBackup,
  onRestoreFullBackup,
  onBackupRestored,
}) => {
  const [apiKey, setApiKey] = useState('');
  const [primaryModel, setPrimaryModel] = useState(DEFAULT_GEMINI_MODEL_CONFIG.primaryModel);
  const [fallbackModel, setFallbackModel] = useState(DEFAULT_GEMINI_MODEL_CONFIG.fallbackModel);
  const [showKey, setShowKey] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [testStatus, setTestStatus] = useState<TestStatus>({ state: 'idle' });
  const [restoreMsg, setRestoreMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const restoreInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setApiKey(getGeminiApiKey());
      const cfg = getGeminiModelConfig();
      setPrimaryModel(cfg.primaryModel);
      setFallbackModel(cfg.fallbackModel);
      setSavedNotice(false);
      setTestStatus({ state: 'idle' });
      setRestoreMsg(null);
    }
  }, [isOpen]);

  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!onRestoreFullBackup) return;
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
          text: res.summaryVi ?? 'Đã khôi phục dữ liệu tiến trình học thành công.',
        });
        onBackupRestored?.();
      } else {
        setRestoreMsg({ type: 'err', text: res.errors.join(' ') });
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

  if (!isOpen) return null;

  const handleSave = () => {
    saveGeminiApiKey(apiKey);
    saveGeminiModelConfig({ primaryModel, fallbackModel });
    onKeyChanged(Boolean(apiKey.trim()));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleClear = () => {
    clearGeminiApiKey();
    setApiKey('');
    onKeyChanged(false);
    setTestStatus({ state: 'idle' });
    setSavedNotice(false);
  };

  const handleResetModels = () => {
    setPrimaryModel(DEFAULT_GEMINI_MODEL_CONFIG.primaryModel);
    setFallbackModel(DEFAULT_GEMINI_MODEL_CONFIG.fallbackModel);
    setTestStatus({ state: 'idle' });
  };

  const handleTestConnection = async () => {
    const keyToTest = apiKey.trim();
    if (!keyToTest) {
      setTestStatus({
        state: 'error',
        message: 'Vui lòng nhập Gemini API Key trước khi kiểm tra kết nối.',
      });
      return;
    }

    setTestStatus({ state: 'testing' });

    const primaryRes = await testGeminiModelConnection(keyToTest, primaryModel);
    if (primaryRes.ok) {
      saveGeminiApiKey(keyToTest);
      saveGeminiModelConfig({ primaryModel, fallbackModel });
      onKeyChanged(true);
      setTestStatus({
        state: 'success',
        message: `Kết nối thành công! ${primaryRes.messageVi} Cấu hình đã được lưu tự động.`,
      });
      return;
    }

    // Nếu model chính lỗi 404/429/503, tự động kiểm tra luôn Model dự phòng để báo rõ cho người dùng
    if (
      fallbackModel.trim() &&
      fallbackModel.trim() !== primaryModel.trim() &&
      (primaryRes.statusCode === 404 ||
        primaryRes.statusCode === 429 ||
        primaryRes.statusCode === 503)
    ) {
      const fbRes = await testGeminiModelConnection(keyToTest, fallbackModel);
      if (fbRes.ok) {
        saveGeminiApiKey(keyToTest);
        saveGeminiModelConfig({ primaryModel, fallbackModel });
        onKeyChanged(true);
        setTestStatus({
          state: 'success',
          message: `Model chính gặp sự cố (${primaryRes.messageVi}), nhưng Model dự phòng "${fallbackModel}" hoạt động tốt (${fbRes.latencyMs} ms)! Hệ thống sẽ tự động chuyển sang Model dự phòng khi chấm bài.`,
        });
        return;
      }
      setTestStatus({
        state: 'error',
        message: `Model chính: ${primaryRes.messageVi} | Model dự phòng: ${fbRes.messageVi}`,
      });
      return;
    }

    setTestStatus({
      state: 'error',
      message: primaryRes.messageVi,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#0F172A] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <KeyRound className="h-5 w-5 text-blue-400" />
            <h2 id="settings-modal-title" className="text-base font-semibold tracking-tight">
              Cài đặt &amp; Quản lý dữ liệu
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Đóng cài đặt"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          <div className="rounded-lg border border-blue-100 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
              <p>
                API Key và cấu hình Model chỉ lưu cục bộ trong trình duyệt (<code className="rounded bg-white px-1 py-0.5 font-semibold">localStorage</code>) và chỉ gửi trực tiếp tới Google Gemini API. Khi Model chính gặp lỗi <strong>429</strong> (quá tải), <strong>503</strong> (máy chủ bận) hoặc <strong>404</strong> (sai mã model), hệ thống tự động chuyển sang <strong>Model dự phòng</strong>.
              </p>
            </div>
          </div>

          {/* API Key */}
          <div>
            <label
              htmlFor="gemini-api-key-input"
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Google Gemini API Key
            </label>
            <div className="relative">
              <input
                id="gemini-api-key-input"
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  setTestStatus({ state: 'idle' });
                }}
                placeholder="AIzaSy..."
                autoComplete="off"
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-3.5 pr-11 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <button
                type="button"
                onClick={() => setShowKey((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                title={showKey ? 'Ẩn API Key' : 'Hiện API Key'}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Lấy API Key miễn phí tại Google AI Studio (aistudio.google.com).
            </p>
          </div>

          {/* Cấu hình Model chính & dự phòng */}
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F2537]">
                <Cpu className="h-4 w-4 text-[#1D4ED8]" />
                <span>Cấu hình Model linh hoạt (JSON Mode)</span>
              </div>
              <button
                type="button"
                onClick={handleResetModels}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#1D4ED8]"
              >
                <RotateCcw className="h-3 w-3" />
                Khôi phục mặc định
              </button>
            </div>

            {/* Primary Model */}
            <div>
              <label
                htmlFor="primary-model-input"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Model chính (Primary Model — ưu tiên Flash Lite hạn mức cao)
              </label>
              <input
                id="primary-model-input"
                type="text"
                value={primaryModel}
                onChange={(e) => {
                  setPrimaryModel(e.target.value);
                  setTestStatus({ state: 'idle' });
                }}
                placeholder="gemini-3.5-flash-lite"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {PRIMARY_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPrimaryModel(p.id);
                      setTestStatus({ state: 'idle' });
                    }}
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                      primaryModel === p.id
                        ? 'bg-[#1D4ED8] text-white'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Fallback Model */}
            <div>
              <label
                htmlFor="fallback-model-input"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Model dự phòng (Fallback Model — tự chạy khi Model chính báo 429/503/404)
              </label>
              <input
                id="fallback-model-input"
                type="text"
                value={fallbackModel}
                onChange={(e) => {
                  setFallbackModel(e.target.value);
                  setTestStatus({ state: 'idle' });
                }}
                placeholder="gemini-3.8-flash hoặc mã model từ Google AI Studio"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {FALLBACK_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setFallbackModel(p.id);
                      setTestStatus({ state: 'idle' });
                    }}
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                      fallbackModel === p.id
                        ? 'bg-[#0F2537] text-white'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Trạng thái kiểm tra kết nối */}
          {testStatus.state === 'testing' && (
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
              <Loader2 className="h-4 w-4 animate-spin text-[#1D4ED8]" />
              <span>Đang gửi yêu cầu JSON nhẹ kiểm tra API Key &amp; Model ID...</span>
            </div>
          )}

          {testStatus.state === 'success' && (
            <div className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{testStatus.message}</span>
            </div>
          )}

          {testStatus.state === 'error' && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs leading-relaxed text-red-800">
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{testStatus.message}</span>
            </div>
          )}

          {savedNotice && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Đã lưu API Key và cấu hình Model vào trình duyệt.</span>
            </div>
          )}

          {/* Quản lý dữ liệu: Import/Export JSON & Sao lưu/Khôi phục Tiến trình */}
          {(onOpenImportModal || onExportFullBackup || onRestoreFullBackup) && (
            <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                <Database className="h-4 w-4 text-[#2563EB]" />
                <span>Quản lý dữ liệu &amp; Bộ đề</span>
              </div>
              <p className="text-xs text-slate-600">
                Nhập thêm bộ đề JSON, hoặc sao lưu toàn bộ lịch sử, chuỗi ngày học và sổ câu sai (không bao gồm API Key).
              </p>

              <div className="flex flex-wrap gap-2">
                {onOpenImportModal && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenImportModal();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-blue-300 hover:text-[#2563EB]"
                  >
                    <FileJson className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>Quản lý bộ đề JSON</span>
                  </button>
                )}
                {onExportFullBackup && (
                  <button
                    type="button"
                    onClick={onExportFullBackup}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-blue-300 hover:text-[#2563EB]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>Sao lưu tiến trình</span>
                  </button>
                )}
                {onRestoreFullBackup && (
                  <>
                    <button
                      type="button"
                      onClick={() => restoreInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition hover:border-blue-300 hover:text-[#2563EB]"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span>Khôi phục dữ liệu</span>
                    </button>
                    <input
                      ref={restoreInputRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={handleRestoreFile}
                      className="hidden"
                    />
                  </>
                )}
              </div>

              {restoreMsg && (
                <div
                  className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs ${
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
                  <span>{restoreMsg.text}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={handleClear}
            disabled={!apiKey}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="h-4 w-4" />
            Xóa Key
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testStatus.state === 'testing'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2563EB] bg-white px-3.5 py-2 text-sm font-semibold text-[#2563EB] transition hover:bg-blue-50 disabled:opacity-50"
            >
              {testStatus.state === 'testing' && <Loader2 className="h-4 w-4 animate-spin" />}
              Kiểm tra kết nối
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Lưu cài đặt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

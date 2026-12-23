import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileJson,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { isBuiltinTest } from '../data/tests';
import { AptisTest } from '../types/aptis';
import { triggerJsonDownload, validateAptisTestJson } from '../utils/testValidator';

interface ImportTestModalProps {
  isOpen: boolean;
  allTests: AptisTest[];
  onClose: () => void;
  onImportTest: (test: AptisTest) => void;
  onDeleteCustomTest: (testId: string) => void;
}

export const ImportTestModal: React.FC<ImportTestModalProps> = ({
  isOpen,
  allTests,
  onClose,
  onImportTest,
  onDeleteCustomTest,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const customTests = allTests.filter((t) => !isBuiltinTest(t.id));

  const handleDownloadTemplate = () => {
    const base = allTests[0];
    const nextNum = allTests.length + 1;
    const padded = String(nextNum).padStart(2, '0');
    const template: AptisTest = {
      ...base,
      id: `test-${padded}-custom`,
      code: `TEST ${padded}`,
      title: `Aptis ESOL General — Practice Test ${padded} (Custom Template)`,
      descriptionVi:
        'Tệp JSON mẫu chuẩn cấu trúc 5 kỹ năng Aptis ESOL General. Bạn có thể chỉnh sửa nội dung câu hỏi rồi Import lại vào ứng dụng.',
    };
    triggerJsonDownload(`aptis-template-test-${padded}.json`, template);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrors([]);
    setSuccessMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const check = validateAptisTestJson(parsed);

      if (!check.valid || !check.test) {
        setErrors(check.errors);
        return;
      }

      if (isBuiltinTest(check.test.id)) {
        setErrors([
          `ID "${check.test.id}" trùng với bộ đề tích hợp sẵn. Vui lòng đổi "id" thành mã mới (ví dụ: "test-06").`,
        ]);
        return;
      }

      onImportTest(check.test);
      setSuccessMsg(`Đã nạp thành công bộ đề "${check.test.code} — ${check.test.title}" vào trình duyệt!`);
    } catch {
      setErrors(['Không thể đọc tệp JSON. Vui lòng kiểm tra cú pháp JSON hợp lệ.']);
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#0F2537] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
              <FileJson className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">Import / Export Đề thi JSON</h2>
              <p className="text-xs text-slate-300">
                Tải file JSON mẫu chuẩn cấu trúc hoặc nạp thêm Đề số 6, 7, 8... vào trình duyệt
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Action buttons */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-[#0F2537] hover:bg-slate-50"
            >
              <Download className="h-4 w-4 text-[#1D4ED8]" />
              Tải file JSON mẫu chuẩn
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-3 text-sm font-bold text-white shadow-xs hover:bg-blue-700"
            >
              <Upload className="h-4 w-4" />
              Import Đề thi (.json)
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {successMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span className="font-semibold">{successMsg}</span>
            </div>
          )}

          {errors.length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertCircle className="h-4 w-4 text-red-600" />
                Tệp JSON chưa đúng chuẩn:
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-5">
                {errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Export existing tests */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Xuất đề hiện có ra file JSON ({allTests.length} bộ đề)
            </h3>
            <div className="mt-2 space-y-2">
              {allTests.map((t) => {
                const builtin = isBuiltinTest(t.id);
                return (
                  <div
                    key={t.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-[#0F2537]">{t.code}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            builtin
                              ? 'bg-slate-200 text-slate-700'
                              : 'bg-blue-100 text-[#1D4ED8]'
                          }`}
                        >
                          {builtin ? 'Tích hợp sẵn' : 'Tự thêm (JSON)'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{t.title}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => triggerJsonDownload(`${t.id}.json`, t)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Export
                      </button>
                      {!builtin && (
                        <button
                          type="button"
                          onClick={() => onDeleteCustomTest(t.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                          title="Xóa đề tự thêm"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {customTests.length === 0 && (
            <p className="text-xs text-slate-500">
              Mẹo: Nhấn <strong>Tải file JSON mẫu chuẩn</strong> để lấy cấu trúc đầy đủ 5 kỹ năng, thay đổi câu hỏi và đổi trường <code className="rounded bg-slate-100 px-1 py-0.5">id</code> thành <code className="rounded bg-slate-100 px-1 py-0.5">test-06</code> rồi bấm Import.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

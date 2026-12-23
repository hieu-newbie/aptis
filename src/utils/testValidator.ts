import { AptisTest } from '../types/aptis';

export interface TestValidationResult {
  valid: boolean;
  errors: string[];
  test?: AptisTest;
}

/**
 * Kiểm tra cấu trúc tệp JSON đề thi Aptis ESOL General trước khi nạp vào trình duyệt.
 */
export function validateAptisTestJson(raw: unknown): TestValidationResult {
  const errors: string[] = [];

  if (!raw || typeof raw !== 'object') {
    return { valid: false, errors: ['Tệp JSON phải là một đối tượng (object) đề thi hợp lệ.'] };
  }

  const obj = raw as Record<string, unknown>;

  if (typeof obj.id !== 'string' || !obj.id.trim()) {
    errors.push('Thiếu trường "id" (chuỗi định danh duy nhất, ví dụ: "test-06").');
  }
  if (typeof obj.code !== 'string' || !obj.code.trim()) {
    errors.push('Thiếu trường "code" (ví dụ: "TEST 06").');
  }
  if (typeof obj.title !== 'string' || !obj.title.trim()) {
    errors.push('Thiếu trường "title" (tên bộ đề).');
  }

  // Kiểm tra Core
  const core = obj.core as Record<string, unknown> | undefined;
  if (!core || !Array.isArray(core.part1Grammar) || !Array.isArray(core.part2VocabGroups)) {
    errors.push('Thiếu dữ liệu "core" (cần có part1Grammar và part2VocabGroups).');
  } else {
    if (core.part1Grammar.length === 0) errors.push('core.part1Grammar không được rỗng.');
    if (core.part2VocabGroups.length === 0) errors.push('core.part2VocabGroups không được rỗng.');
  }

  // Kiểm tra Reading
  const reading = obj.reading as Record<string, unknown> | undefined;
  if (!reading || !reading.part1 || !Array.isArray(reading.part2) || !reading.part3 || !reading.part4) {
    errors.push('Thiếu dữ liệu "reading" (cần đủ part1, part2, part3, part4).');
  }

  // Kiểm tra Listening
  const listening = obj.listening as Record<string, unknown> | undefined;
  if (
    !listening ||
    !Array.isArray(listening.part1) ||
    !listening.part2 ||
    !listening.part3 ||
    !Array.isArray(listening.part4)
  ) {
    errors.push('Thiếu dữ liệu "listening" (cần đủ part1, part2, part3, part4).');
  }

  // Kiểm tra Writing
  const writing = obj.writing as Record<string, unknown> | undefined;
  if (!writing || !writing.part1 || !writing.part2 || !writing.part3 || !writing.part4) {
    errors.push('Thiếu dữ liệu "writing" (cần đủ part1, part2, part3, part4).');
  }

  // Kiểm tra Speaking
  const speaking = obj.speaking as Record<string, unknown> | undefined;
  if (
    !speaking ||
    !Array.isArray(speaking.part1) ||
    !Array.isArray(speaking.part2) ||
    !Array.isArray(speaking.part3) ||
    !speaking.part4
  ) {
    errors.push('Thiếu dữ liệu "speaking" (cần đủ part1, part2, part3, part4).');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, errors: [], test: raw as AptisTest };
}

export function triggerJsonDownload(filename: string, data: unknown): void {
  const jsonText = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

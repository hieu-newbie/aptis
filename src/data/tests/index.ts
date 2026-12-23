import { AptisTest } from '../../types/aptis';
import { test01 } from './test01';
import { test02 } from './test02';
import { test03 } from './test03';

/**
 * Danh sách các bộ đề Aptis ESOL General tích hợp sẵn trong mã nguồn.
 * Các bộ đề người dùng tự nạp qua JSON sẽ được ghép thêm động từ localStorage.
 */
export const BUILTIN_APTIS_TESTS: AptisTest[] = [test01, test02, test03];

export const APTIS_TESTS: AptisTest[] = BUILTIN_APTIS_TESTS;

export function isBuiltinTest(testId: string): boolean {
  return BUILTIN_APTIS_TESTS.some((t) => t.id === testId);
}

export function mergeAllTests(customTests: AptisTest[]): AptisTest[] {
  const builtinIds = new Set(BUILTIN_APTIS_TESTS.map((t) => t.id));
  const safeCustom = customTests.filter((t) => !builtinIds.has(t.id));
  return [...BUILTIN_APTIS_TESTS, ...safeCustom];
}

export function getTestById(id: string, allTests: AptisTest[] = APTIS_TESTS): AptisTest {
  return allTests.find((t) => t.id === id) ?? allTests[0];
}

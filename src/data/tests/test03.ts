import { AptisTest } from '../../types/aptis';
import { test03Core } from './test03_core';
import { test03Listening } from './test03_listening';
import { test03Reading } from './test03_reading';
import { test03Speaking } from './test03_speaking';
import { test03Writing } from './test03_writing';

export const test03: AptisTest = {
  id: 'test-03',
  code: 'TEST 03',
  title: 'Aptis ESOL General — Practice Test 03',
  level: 'B1–B2 (CEFR)',
  descriptionVi:
    'Chủ đề Công nghệ trong đời sống, Làm việc từ xa & Câu lạc bộ Công nghệ (FutureTech & Innovation Club) — Đủ 5 kỹ năng: Core (50 câu), Reading (29 câu), Listening (17 audio / 25 câu), Writing (4 Parts) và Speaking (4 Parts + 3 cảnh SVG mới).',
  core: test03Core,
  reading: test03Reading,
  listening: test03Listening,
  writing: test03Writing,
  speaking: test03Speaking,
};

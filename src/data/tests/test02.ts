import { AptisTest } from '../../types/aptis';
import { test02Core } from './test02_core';
import { test02Listening } from './test02_listening';
import { test02Reading } from './test02_reading';
import { test02Speaking } from './test02_speaking';
import { test02Writing } from './test02_writing';

export const test02: AptisTest = {
  id: 'test-02',
  code: 'TEST 02',
  title: 'Aptis ESOL General — Practice Test 02',
  level: 'B1–B2 (CEFR)',
  descriptionVi:
    'Chủ đề Môi trường, Du lịch bền vững & Câu lạc bộ Nhiếp ảnh (Green Lens Photography Club) — Đủ 5 kỹ năng: Core (50 câu), Reading (29 câu), Listening (17 audio / 25 câu), Writing (4 Parts) và Speaking (4 Parts + 3 cảnh SVG mới).',
  core: test02Core,
  reading: test02Reading,
  listening: test02Listening,
  writing: test02Writing,
  speaking: test02Speaking,
};

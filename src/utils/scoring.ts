import {
  AptisTest,
  CoreAnswers,
  ListeningAnswers,
  PracticeScope,
  QuestionReviewItem,
  ReadingAnswers,
  SectionScoreSummary,
  WritingAnswers,
  WritingReviewTask,
  WritingSubmissionSummary,
} from '../types/aptis';

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function estimateCefrBand(percentage: number): string {
  if (percentage >= 86) return 'C (Above B2)';
  if (percentage >= 70) return 'B2';
  if (percentage >= 50) return 'B1';
  if (percentage >= 30) return 'A2';
  return 'A1';
}

export function createInitialCoreAnswers(): CoreAnswers {
  return {
    grammar: {},
    vocab: {},
  };
}

export function createInitialReadingAnswers(test: AptisTest): ReadingAnswers {
  const part2: Record<string, string[]> = {};
  const part2Touched: Record<string, boolean> = {};
  for (const task of test.reading.part2) {
    part2[task.id] = [...task.initialShuffledIds];
    part2Touched[task.id] = false;
  }
  return {
    part1: {},
    part2,
    part2Touched,
    part3: {},
    part4: {},
  };
}

export function createInitialListeningAnswers(): ListeningAnswers {
  return {
    part1: {},
    part2: { A: '', B: '', C: '', D: '' },
    part3: {},
    part4: {},
  };
}

export function createInitialWritingAnswers(): WritingAnswers {
  return {
    part1: {},
    part2: '',
    part3: {},
    part4Informal: '',
    part4Formal: '',
  };
}

export function gradeCoreSection(
  test: AptisTest,
  answers: CoreAnswers,
  flaggedIds: Set<string>,
  timeSpentSeconds: number,
  scope: 'core-full' | 'core-part1' | 'core-part2' = 'core-full',
): SectionScoreSummary {
  const reviews: QuestionReviewItem[] = [];
  const partBreakdown: { partLabel: string; correct: number; total: number }[] = [];

  if (scope === 'core-full' || scope === 'core-part1') {
    let part1Correct = 0;
    for (const q of test.core.part1Grammar) {
      const chosen = answers.grammar[q.id];
      const isCorrect = chosen === q.correctAnswer;
      if (isCorrect) part1Correct++;

      reviews.push({
        id: q.id,
        number: q.number,
        partLabel: 'Part 1: Grammar',
        prompt: q.prompt,
        userAnswerLabel: chosen ? `${chosen}. ${q.options[chosen]}` : 'Chưa trả lời',
        correctAnswerLabel: `${q.correctAnswer}. ${q.options[q.correctAnswer]}`,
        isCorrect,
        isFlagged: flaggedIds.has(q.id),
        explanationVi: `[${q.grammarPoint}] ${q.explanationVi}`,
        keyVocabulary: q.keyVocabulary,
      });
    }
    partBreakdown.push({
      partLabel: 'Part 1: Grammar (Câu 1–25)',
      correct: part1Correct,
      total: test.core.part1Grammar.length,
    });
  }

  if (scope === 'core-full' || scope === 'core-part2') {
    let part2Correct = 0;
    let part2Total = 0;
    for (const group of test.core.part2VocabGroups) {
      for (const item of group.items) {
        part2Total++;
        const chosen = answers.vocab[item.id];
        const isCorrect =
          Boolean(chosen) &&
          chosen.trim().toLowerCase() === item.correctAnswer.trim().toLowerCase();
        if (isCorrect) part2Correct++;

        reviews.push({
          id: item.id,
          number: item.number,
          partLabel: `Part 2: ${group.title}`,
          prompt: item.prompt,
          userAnswerLabel: chosen || 'Chưa trả lời',
          correctAnswerLabel: item.correctAnswer,
          isCorrect,
          isFlagged: flaggedIds.has(item.id),
          explanationVi: item.explanationVi,
          keyVocabulary: item.keyVocabulary,
        });
      }
    }
    partBreakdown.push({
      partLabel: 'Part 2: Vocabulary (Câu 26–50)',
      correct: part2Correct,
      total: part2Total,
    });
  }

  const correctCount = reviews.filter((r) => r.isCorrect).length;
  const totalCount = reviews.length;
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return {
    section: 'core',
    title:
      scope === 'core-full'
        ? 'Core (Grammar & Vocabulary)'
        : scope === 'core-part1'
          ? 'Core — Part 1: Grammar'
          : 'Core — Part 2: Vocabulary',
    correctCount,
    totalCount,
    percentage,
    cefrEstimate: estimateCefrBand(percentage),
    timeSpentSeconds,
    partBreakdown,
    reviews,
  };
}

export function gradeReadingSection(
  test: AptisTest,
  answers: ReadingAnswers,
  flaggedIds: Set<string>,
  timeSpentSeconds: number,
  scope:
    | 'reading-full'
    | 'reading-part1'
    | 'reading-part2'
    | 'reading-part3'
    | 'reading-part4' = 'reading-full',
): SectionScoreSummary {
  const reviews: QuestionReviewItem[] = [];
  const partBreakdown: { partLabel: string; correct: number; total: number }[] = [];

  if (scope === 'reading-full' || scope === 'reading-part1') {
    let p1Correct = 0;
    for (const blank of test.reading.part1.blanks) {
      const chosen = answers.part1[blank.id];
      const isCorrect = chosen === blank.correctAnswer;
      if (isCorrect) p1Correct++;

      reviews.push({
        id: blank.id,
        number: blank.number,
        partLabel: 'Part 1: Sentence Comprehension',
        prompt: `Chỗ trống (${blank.number}) trong "${test.reading.part1.title}"`,
        userAnswerLabel: chosen ? `${chosen}. ${blank.options[chosen]}` : 'Chưa trả lời',
        correctAnswerLabel: `${blank.correctAnswer}. ${blank.options[blank.correctAnswer]}`,
        isCorrect,
        isFlagged: flaggedIds.has(blank.id),
        explanationVi: blank.explanationVi,
        keyVocabulary: blank.keyVocabulary,
      });
    }
    partBreakdown.push({
      partLabel: 'Part 1: Email Gap-fill (5 câu)',
      correct: p1Correct,
      total: test.reading.part1.blanks.length,
    });
  }

  if (scope === 'reading-full' || scope === 'reading-part2') {
    let p2Correct = 0;
    let p2Total = 0;

    for (const task of test.reading.part2) {
      const userOrderIds = answers.part2[task.id] ?? task.initialShuffledIds;
      const sentenceById = new Map(task.sentences.map((s) => [s.id, s]));
      const sortedCorrect = [...task.sentences].sort((a, b) => a.correctOrder - b.correctOrder);

      sortedCorrect.forEach((correctSentence, index) => {
        p2Total++;
        const position = index + 1;
        const qNum = task.questionNumberStart + index;
        const userSentenceId = userOrderIds[index];
        const userSentence = sentenceById.get(userSentenceId);
        const isCorrect = userSentenceId === correctSentence.id;
        if (isCorrect) p2Correct++;

        reviews.push({
          id: `${task.id}-pos-${position}`,
          number: qNum,
          partLabel: `${task.taskLabel}: ${task.title}`,
          prompt: `Vị trí số ${position} (sau câu mở đầu cố định)`,
          userAnswerLabel: userSentence ? userSentence.text : 'Chưa sắp xếp',
          correctAnswerLabel: correctSentence.text,
          isCorrect,
          isFlagged: flaggedIds.has(task.id),
          explanationVi: correctSentence.explanationVi,
          keyVocabulary: correctSentence.keyVocabulary,
        });
      });
    }

    partBreakdown.push({
      partLabel: 'Part 2: Text Cohesion (10 câu)',
      correct: p2Correct,
      total: p2Total,
    });
  }

  if (scope === 'reading-full' || scope === 'reading-part3') {
    let p3Correct = 0;
    for (const q of test.reading.part3.questions) {
      const chosen = answers.part3[q.id];
      const isCorrect = chosen === q.correctAnswer;
      if (isCorrect) p3Correct++;

      reviews.push({
        id: q.id,
        number: q.number,
        partLabel: 'Part 3: Opinion Matching',
        prompt: q.questionText,
        userAnswerLabel: chosen ? `Person ${chosen}` : 'Chưa trả lời',
        correctAnswerLabel: `Person ${q.correctAnswer}`,
        isCorrect,
        isFlagged: flaggedIds.has(q.id),
        explanationVi: q.explanationVi,
        keyVocabulary: q.keyVocabulary,
      });
    }
    partBreakdown.push({
      partLabel: 'Part 3: Opinion Matching (7 câu)',
      correct: p3Correct,
      total: test.reading.part3.questions.length,
    });
  }

  if (scope === 'reading-full' || scope === 'reading-part4') {
    let p4Correct = 0;
    const headingById = new Map(test.reading.part4.headings.map((h) => [h.id, h.label]));

    for (const para of test.reading.part4.paragraphs) {
      const chosen = answers.part4[para.id];
      const isCorrect = chosen === para.correctHeadingId;
      if (isCorrect) p4Correct++;

      reviews.push({
        id: para.id,
        number: para.number,
        partLabel: 'Part 4: Long Text Headings',
        prompt: `Đoạn ${para.paragraphIndex}: "${para.text.slice(0, 110)}..."`,
        userAnswerLabel: chosen ? headingById.get(chosen) ?? chosen : 'Chưa chọn tiêu đề',
        correctAnswerLabel: headingById.get(para.correctHeadingId) ?? para.correctHeadingId,
        isCorrect,
        isFlagged: flaggedIds.has(para.id),
        explanationVi: para.explanationVi,
        keyVocabulary: para.keyVocabulary,
      });
    }
    partBreakdown.push({
      partLabel: 'Part 4: Long Text Comprehension (7 câu)',
      correct: p4Correct,
      total: test.reading.part4.paragraphs.length,
    });
  }

  const correctCount = reviews.filter((r) => r.isCorrect).length;
  const totalCount = reviews.length;
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const titleMap: Record<typeof scope, string> = {
    'reading-full': 'Reading (Full — 4 Parts)',
    'reading-part1': 'Reading — Part 1: Sentence Comprehension',
    'reading-part2': 'Reading — Part 2: Text Cohesion',
    'reading-part3': 'Reading — Part 3: Opinion Matching',
    'reading-part4': 'Reading — Part 4: Long Text Comprehension',
  };

  return {
    section: 'reading',
    title: titleMap[scope],
    correctCount,
    totalCount,
    percentage,
    cefrEstimate: estimateCefrBand(percentage),
    timeSpentSeconds,
    partBreakdown,
    reviews,
  };
}

export function gradeListeningSection(
  test: AptisTest,
  answers: ListeningAnswers,
  flaggedIds: Set<string>,
  timeSpentSeconds: number,
  scope:
    | 'listening-full'
    | 'listening-part1'
    | 'listening-part2'
    | 'listening-part3'
    | 'listening-part4' = 'listening-full',
): SectionScoreSummary {
  const reviews: QuestionReviewItem[] = [];
  const partBreakdown: { partLabel: string; correct: number; total: number }[] = [];

  // PART 1: 13 short recordings
  if (scope === 'listening-full' || scope === 'listening-part1') {
    let p1Correct = 0;
    for (const q of test.listening.part1) {
      const chosen = answers.part1[q.id];
      const isCorrect = chosen === q.correctAnswer;
      if (isCorrect) p1Correct++;

      reviews.push({
        id: q.id,
        number: q.number,
        partLabel: `Part 1: ${q.contextTitle}`,
        prompt: q.questionText,
        userAnswerLabel: chosen ? `${chosen}. ${q.options[chosen]}` : 'Chưa trả lời',
        correctAnswerLabel: `${q.correctAnswer}. ${q.options[q.correctAnswer]}`,
        isCorrect,
        isFlagged: flaggedIds.has(q.id),
        explanationVi: q.explanationVi,
        keyVocabulary: q.keyVocabulary,
        transcriptLines: q.script,
      });
    }
    partBreakdown.push({
      partLabel: 'Part 1: Short Messages (13 câu)',
      correct: p1Correct,
      total: test.listening.part1.length,
    });
  }

  // PART 2: 4 speakers -> 6 options
  if (scope === 'listening-full' || scope === 'listening-part2') {
    let p2Correct = 0;
    const optionMap = new Map(test.listening.part2.options.map((o) => [o.id, o.label]));
    for (const spk of test.listening.part2.speakers) {
      const chosen = answers.part2[spk.id];
      const isCorrect = chosen === spk.correctOptionId;
      if (isCorrect) p2Correct++;

      reviews.push({
        id: `l2-${spk.id}`,
        number: spk.number,
        partLabel: 'Part 2: Information Matching',
        prompt: `${spk.name} — ${test.listening.part2.title}`,
        userAnswerLabel: chosen ? optionMap.get(chosen) ?? chosen : 'Chưa chọn',
        correctAnswerLabel: optionMap.get(spk.correctOptionId) ?? spk.correctOptionId,
        isCorrect,
        isFlagged: flaggedIds.has('listening-part2') || flaggedIds.has(`l2-${spk.id}`),
        explanationVi: spk.explanationVi,
        keyVocabulary: spk.keyVocabulary,
        transcriptLines: spk.script,
      });
    }
    partBreakdown.push({
      partLabel: 'Part 2: 4 Speakers Matching (4 câu)',
      correct: p2Correct,
      total: test.listening.part2.speakers.length,
    });
  }

  // PART 3: Man / Woman / Both (4 statements)
  if (scope === 'listening-full' || scope === 'listening-part3') {
    let p3Correct = 0;
    for (const st of test.listening.part3.statements) {
      const chosen = answers.part3[st.id];
      const isCorrect = chosen === st.correctAnswer;
      if (isCorrect) p3Correct++;

      reviews.push({
        id: st.id,
        number: st.number,
        partLabel: 'Part 3: Opinion Matching (Man / Woman / Both)',
        prompt: st.statement,
        userAnswerLabel: chosen ?? 'Chưa chọn',
        correctAnswerLabel: st.correctAnswer,
        isCorrect,
        isFlagged: flaggedIds.has(st.id) || flaggedIds.has('listening-part3'),
        explanationVi: st.explanationVi,
        keyVocabulary: st.keyVocabulary,
        transcriptLines: test.listening.part3.script,
      });
    }
    partBreakdown.push({
      partLabel: 'Part 3: Dialogue Opinions (4 câu)',
      correct: p3Correct,
      total: test.listening.part3.statements.length,
    });
  }

  // PART 4: 2 Monologues x 2 questions
  if (scope === 'listening-full' || scope === 'listening-part4') {
    let p4Correct = 0;
    let p4Total = 0;
    for (const mono of test.listening.part4) {
      for (const q of mono.questions) {
        p4Total++;
        const chosen = answers.part4[q.id];
        const isCorrect = chosen === q.correctAnswer;
        if (isCorrect) p4Correct++;

        reviews.push({
          id: q.id,
          number: q.number,
          partLabel: `Part 4: ${mono.label} — ${mono.title}`,
          prompt: q.questionText,
          userAnswerLabel: chosen ? `${chosen}. ${q.options[chosen]}` : 'Chưa trả lời',
          correctAnswerLabel: `${q.correctAnswer}. ${q.options[q.correctAnswer]}`,
          isCorrect,
          isFlagged: flaggedIds.has(q.id) || flaggedIds.has(mono.id),
          explanationVi: q.explanationVi,
          keyVocabulary: q.keyVocabulary,
          transcriptLines: mono.script,
        });
      }
    }
    partBreakdown.push({
      partLabel: 'Part 4: Monologues (4 câu)',
      correct: p4Correct,
      total: p4Total,
    });
  }

  const correctCount = reviews.filter((r) => r.isCorrect).length;
  const totalCount = reviews.length;
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  const titleMap: Record<typeof scope, string> = {
    'listening-full': 'Listening (Full — 4 Parts)',
    'listening-part1': 'Listening — Part 1: Short Messages (13 câu)',
    'listening-part2': 'Listening — Part 2: Information Matching (4 câu)',
    'listening-part3': 'Listening — Part 3: Opinion Matching (4 câu)',
    'listening-part4': 'Listening — Part 4: Monologues (4 câu)',
  };

  return {
    section: 'listening',
    title: titleMap[scope],
    correctCount,
    totalCount,
    percentage,
    cefrEstimate: estimateCefrBand(percentage),
    timeSpentSeconds,
    partBreakdown,
    reviews,
  };
}

export function buildWritingSummary(
  test: AptisTest,
  answers: WritingAnswers,
  timeSpentSeconds: number,
  scope:
    | 'writing-full'
    | 'writing-part1'
    | 'writing-part2'
    | 'writing-part3'
    | 'writing-part4' = 'writing-full',
): WritingSubmissionSummary {
  const tasks: WritingReviewTask[] = [];

  if (scope === 'writing-full' || scope === 'writing-part1') {
    for (const item of test.writing.part1.items) {
      const text = answers.part1[item.id] ?? '';
      tasks.push({
        id: item.id,
        partLabel: `Part 1 — Câu ${item.number} (1–5 từ)`,
        prompt: item.prompt,
        userText: text,
        wordCount: countWords(text),
        minWords: item.minWords,
        maxWords: item.maxWords,
        sampleB1: item.sampleB1,
        sampleB2: item.sampleB2,
        tipsVi: 'Trả lời ngắn gọn, đúng trọng tâm câu hỏi trong giới hạn 1–5 từ.',
        keyVocabulary: [],
      });
    }
  }

  if (scope === 'writing-full' || scope === 'writing-part2') {
    const p2 = test.writing.part2;
    tasks.push({
      id: p2.id,
      partLabel: 'Part 2 — Form Registration (20–30 từ)',
      prompt: p2.prompt,
      userText: answers.part2,
      wordCount: countWords(answers.part2),
      minWords: p2.minWords,
      maxWords: p2.maxWords,
      sampleB1: p2.sample.b1,
      sampleB2: p2.sample.b2,
      tipsVi: p2.sample.tipsVi,
      keyVocabulary: p2.sample.keyVocabulary,
    });
  }

  if (scope === 'writing-full' || scope === 'writing-part3') {
    for (const item of test.writing.part3.items) {
      const text = answers.part3[item.id] ?? '';
      tasks.push({
        id: item.id,
        partLabel: `Part 3 — Chat với ${item.memberName} (30–40 từ)`,
        prompt: `${item.memberName}: "${item.question}"`,
        userText: text,
        wordCount: countWords(text),
        minWords: item.minWords,
        maxWords: item.maxWords,
        sampleB1: item.sample.b1,
        sampleB2: item.sample.b2,
        tipsVi: item.sample.tipsVi,
        keyVocabulary: item.sample.keyVocabulary,
      });
    }
  }

  if (scope === 'writing-full' || scope === 'writing-part4') {
    const inf = test.writing.part4.informalEmail;
    const frm = test.writing.part4.formalEmail;

    tasks.push({
      id: inf.id,
      partLabel: 'Part 4 — Email 1: Informal (40–50 từ)',
      prompt: inf.instructionEn,
      userText: answers.part4Informal,
      wordCount: countWords(answers.part4Informal),
      minWords: inf.minWords,
      maxWords: inf.maxWords,
      sampleB1: inf.sample.b1,
      sampleB2: inf.sample.b2,
      tipsVi: inf.sample.tipsVi,
      keyVocabulary: inf.sample.keyVocabulary,
    });

    tasks.push({
      id: frm.id,
      partLabel: 'Part 4 — Email 2: Formal (120–150 từ)',
      prompt: frm.instructionEn,
      userText: answers.part4Formal,
      wordCount: countWords(answers.part4Formal),
      minWords: frm.minWords,
      maxWords: frm.maxWords,
      sampleB1: frm.sample.b1,
      sampleB2: frm.sample.b2,
      tipsVi: frm.sample.tipsVi,
      keyVocabulary: frm.sample.keyVocabulary,
    });
  }

  const completedTasks = tasks.filter((t) => t.wordCount > 0).length;

  const titleMap: Record<typeof scope, string> = {
    'writing-full': 'Writing (Full — 4 Parts)',
    'writing-part1': 'Writing — Part 1: Word-level',
    'writing-part2': 'Writing — Part 2: Short Text',
    'writing-part3': 'Writing — Part 3: Chat Room Responses',
    'writing-part4': 'Writing — Part 4: Informal & Formal Emails',
  };

  return {
    section: 'writing',
    title: titleMap[scope],
    clubName: test.writing.clubName,
    timeSpentSeconds,
    completedTasks,
    totalTasks: tasks.length,
    tasks,
  };
}

export function getScopeTimeLimitSeconds(test: AptisTest, scope: PracticeScope): number {
  switch (scope) {
    case 'core-full':
      return test.core.timeLimitSeconds;
    case 'core-part1':
      return 12 * 60;
    case 'core-part2':
      return 13 * 60;
    case 'reading-full':
      return test.reading.timeLimitSeconds;
    case 'reading-part1':
      return 6 * 60;
    case 'reading-part2':
      return 10 * 60;
    case 'reading-part3':
      return 9 * 60;
    case 'reading-part4':
      return 10 * 60;
    case 'listening-full':
      return test.listening.timeLimitSeconds; // 40m
    case 'listening-part1':
      return 15 * 60;
    case 'listening-part2':
      return 8 * 60;
    case 'listening-part3':
      return 8 * 60;
    case 'listening-part4':
      return 10 * 60;
    case 'writing-full':
      return test.writing.timeLimitSeconds; // 50m
    case 'writing-part1':
      return 5 * 60;
    case 'writing-part2':
      return 7 * 60;
    case 'writing-part3':
      return 12 * 60;
    case 'writing-part4':
      return 26 * 60;
    case 'speaking-full':
      return test.speaking.timeLimitSeconds; // 12m
    case 'speaking-part1':
      return 2 * 60;
    case 'speaking-part2':
      return 3 * 60;
    case 'speaking-part3':
      return 3 * 60;
    case 'speaking-part4':
      return 3 * 60;
  }
}

export function scaleTo50(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 50);
}

export function score50ToCefr(score: number): 'A1' | 'A2' | 'B1' | 'B2' | 'C' {
  if (score >= 43) return 'C';
  if (score >= 35) return 'B2';
  if (score >= 25) return 'B1';
  if (score >= 15) return 'A2';
  return 'A1';
}

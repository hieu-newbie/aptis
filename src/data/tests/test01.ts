import { AptisTest } from '../../types/aptis';
import { test01Listening } from './test01_listening';
import { test01Speaking } from './test01_speaking';
import { test01Writing } from './test01_writing';

export const test01: AptisTest = {
  id: 'test-01',
  code: 'TEST 01',
  title: 'Aptis ESOL General — Practice Test 01',
  level: 'B1–B2 (CEFR)',
  descriptionVi:
    'Bộ đề hoàn chỉnh 5 kỹ năng chuẩn British Council Aptis ESOL General: Core (50 câu), Reading (29 câu), Listening (17 audio / 25 câu), Writing (4 Parts) và Speaking (4 Parts thu âm + giám khảo AI Gemini).',

  // =========================================================================
  // MODULE 1: CORE (GRAMMAR & VOCABULARY) — 25 MINUTES, 50 QUESTIONS
  // =========================================================================
  core: {
    timeLimitSeconds: 25 * 60,
    totalQuestions: 50,
    instructions: [
      'The Core test has two parts: Grammar (25 questions) and Vocabulary (25 questions).',
      'You have 25 minutes to complete all 50 questions.',
      'In Part 1 (Grammar), choose the best word or phrase (A, B, or C) to complete each sentence or short dialogue.',
      'In Part 2 (Vocabulary), select the most suitable word from the drop-down list of 10 words for each item. Each word can only be used once within a group.',
      'You can move back and forth between questions and flag any question to review before finishing.',
    ],
    part1Grammar: [
      {
        id: 'core-g-01',
        number: 1,
        prompt: 'A: Have you finished writing the quarterly report yet?\nB: Not yet, but I ______ it by 5 p.m. today.',
        options: {
          A: 'will have finished',
          B: 'have finished',
          C: 'am finishing',
        },
        correctAnswer: 'A',
        grammarPoint: 'Future Perfect (Tương lai hoàn thành)',
        explanationVi:
          'Cụm "by + mốc thời gian trong tương lai" (by 5 p.m. today) là dấu hiệu của thì Tương lai hoàn thành (will have + V3/ed), diễn tả hành động sẽ hoàn tất trước một thời điểm trong tương lai.',
        keyVocabulary: [
          { word: 'quarterly report', meaningVi: 'báo cáo hàng quý' },
        ],
      },
      {
        id: 'core-g-02',
        number: 2,
        prompt: 'If I ______ you were coming to Hue this weekend, I would have booked a table at that riverside restaurant.',
        options: {
          A: 'knew',
          B: 'had known',
          C: 'would know',
        },
        correctAnswer: 'B',
        grammarPoint: 'Third Conditional (Câu điều kiện loại 3)',
        explanationVi:
          'Mệnh đề chính dùng "would have booked" (giả định trái với quá khứ), nên mệnh đề If phải chia thì Quá khứ hoàn thành (had + V3/ed) → "had known".',
        keyVocabulary: [
          { word: 'book a table', meaningVi: 'đặt bàn trước' },
        ],
      },
      {
        id: 'core-g-03',
        number: 3,
        prompt: 'The new community library, ______ was designed by a local architect, opens next Monday.',
        options: {
          A: 'that',
          B: 'which',
          C: 'where',
        },
        correctAnswer: 'B',
        grammarPoint: 'Non-defining Relative Clause (Mệnh đề quan hệ không xác định)',
        explanationVi:
          'Sau dấu phẩy không được dùng "that". Mệnh đề cần một đại từ quan hệ làm chủ ngữ cho động từ "was designed" chỉ vật (library) → chọn "which" (không dùng "where" vì không đóng vai trò chủ ngữ).',
        keyVocabulary: [
          { word: 'architect', meaningVi: 'kiến trúc sư' },
        ],
      },
      {
        id: 'core-g-04',
        number: 4,
        prompt: 'Despite ______ very tired after the long flight, Anna still attended the morning briefing.',
        options: {
          A: 'she was',
          B: 'being',
          C: 'to be',
        },
        correctAnswer: 'B',
        grammarPoint: 'Concession (Despite + V-ing / Noun)',
        explanationVi:
          'Sau giới từ "Despite" phải là danh từ hoặc V-ing (không dùng mệnh đề S + V như "Although"). Vì hai vế cùng chủ ngữ (Anna), ta rút gọn thành "Despite being very tired".',
        keyVocabulary: [
          { word: 'morning briefing', meaningVi: 'buổi họp giao ban sáng' },
        ],
      },
      {
        id: 'core-g-05',
        number: 5,
        prompt: 'A: Why is Mark not answering his phone?\nB: He ______ be in a meeting right now; his calendar looked completely full.',
        options: {
          A: 'must',
          B: 'can',
          C: 'should',
        },
        correctAnswer: 'A',
        grammarPoint: 'Modal Verb of Deduction (Động từ khuyết thiếu suy đoán)',
        explanationVi:
          'Dùng "must + V nguyên mẫu" để suy đoán chắc chắn ở hiện tại dựa trên bằng chứng rõ ràng (lịch làm việc của anh ấy kín mít).',
        keyVocabulary: [
          { word: 'completely full', meaningVi: 'hoàn toàn kín lịch' },
        ],
      },
      {
        id: 'core-g-06',
        number: 6,
        prompt: 'When I was a teenager, my family ______ spend every summer at my grandparents’ farmhouse.',
        options: {
          A: 'was used to',
          B: 'used to',
          C: 'got used to',
        },
        correctAnswer: 'B',
        grammarPoint: 'Used to + V (Thói quen trong quá khứ)',
        explanationVi:
          '"used to + V nguyên mẫu" diễn tả thói quen lặp đi lặp lại trong quá khứ nay không còn nữa. "be/get used to" phải đi với V-ing/danh từ (mang nghĩa quen với việc gì).',
        keyVocabulary: [
          { word: 'farmhouse', meaningVi: 'nhà ở nông trại' },
        ],
      },
      {
        id: 'core-g-07',
        number: 7,
        prompt: 'She reminded me ______ the front door before leaving the apartment.',
        options: {
          A: 'locking',
          B: 'lock',
          C: 'to lock',
        },
        correctAnswer: 'C',
        grammarPoint: 'Verb Pattern (Remind + O + to-V)',
        explanationVi:
          'Cấu trúc chuẩn là "remind somebody to do something" (nhắc nhở ai làm gì).',
        keyVocabulary: [
          { word: 'remind', meaningVi: 'nhắc nhở' },
        ],
      },
      {
        id: 'core-g-08',
        number: 8,
        prompt: 'You won’t be able to enter the exam room ______ you bring a valid photo ID.',
        options: {
          A: 'unless',
          B: 'if',
          C: 'otherwise',
        },
        correctAnswer: 'A',
        grammarPoint: 'Conditional Conjunction (Unless = If ... not)',
        explanationVi:
          '"unless" có nghĩa là "trừ khi / nếu không". Câu mang nghĩa: Bạn sẽ không thể vào phòng thi trừ khi mang theo giấy tờ tùy thân có ảnh hợp lệ.',
        keyVocabulary: [
          { word: 'valid photo ID', meaningVi: 'giấy tờ tùy thân có ảnh hợp lệ' },
        ],
      },
      {
        id: 'core-g-09',
        number: 9,
        prompt: 'The final decision ______ by the board of directors next Friday.',
        options: {
          A: 'will announce',
          B: 'will be announced',
          C: 'is announcing',
        },
        correctAnswer: 'B',
        grammarPoint: 'Future Simple Passive (Bị động tương lai đơn)',
        explanationVi:
          'Chủ ngữ "The final decision" (quyết định cuối cùng) chịu tác động của hành động công bố (by the board of directors) và có trạng từ "next Friday" → bị động tương lai: will be + V3/ed.',
        keyVocabulary: [
          { word: 'board of directors', meaningVi: 'hội đồng quản trị' },
        ],
      },
      {
        id: 'core-g-10',
        number: 10,
        prompt: 'A: How long ______ in this neighbourhood?\nB: For about six years now.',
        options: {
          A: 'do you live',
          B: 'have you lived',
          C: 'did you live',
        },
        correctAnswer: 'B',
        grammarPoint: 'Present Perfect (Hiện tại hoàn thành với How long)',
        explanationVi:
          'Hỏi về khoảng thời gian kéo dài từ quá khứ đến hiện tại (trả lời "For about six years now") dùng thì Hiện tại hoàn thành: Have you lived.',
        keyVocabulary: [
          { word: 'neighbourhood', meaningVi: 'khu dân cư, khu phố' },
        ],
      },
      {
        id: 'core-g-11',
        number: 11,
        prompt: 'I would rather ______ at home tonight than go out in this heavy rain.',
        options: {
          A: 'stay',
          B: 'to stay',
          C: 'staying',
        },
        correctAnswer: 'A',
        grammarPoint: 'Preference (Would rather + V nguyên mẫu + than + V)',
        explanationVi:
          'Cấu trúc "would rather + V nguyên mẫu (không to) + than + V nguyên mẫu" diễn tả thích làm việc này hơn việc kia.',
        keyVocabulary: [
          { word: 'would rather ... than', meaningVi: 'thà / thích ... hơn là ...' },
        ],
      },
      {
        id: 'core-g-12',
        number: 12,
        prompt: 'The harder you practise speaking English, ______ you will become.',
        options: {
          A: 'more confident',
          B: 'the most confident',
          C: 'the more confident',
        },
        correctAnswer: 'C',
        grammarPoint: 'Double Comparative (So sánh kép: The + comp..., the + comp...)',
        explanationVi:
          'Cấu trúc so sánh càng... càng...: "The + so sánh hơn + S + V, the + so sánh hơn + S + V" → "the more confident".',
        keyVocabulary: [
          { word: 'confident', meaningVi: 'tự tin' },
        ],
      },
      {
        id: 'core-g-13',
        number: 13,
        prompt: 'By the time we arrived at the train station, the express train ______.',
        options: {
          A: 'already left',
          B: 'had already left',
          C: 'has already left',
        },
        correctAnswer: 'B',
        grammarPoint: 'Past Perfect (Quá khứ hoàn thành với By the time)',
        explanationVi:
          'Hành động tàu rời đi xảy ra trước một hành động khác trong quá khứ (we arrived) → chia Quá khứ hoàn thành: "had already left".',
        keyVocabulary: [
          { word: 'express train', meaningVi: 'tàu tốc hành' },
        ],
      },
      {
        id: 'core-g-14',
        number: 14,
        prompt: 'He denied ______ any confidential files from the company server.',
        options: {
          A: 'copying',
          B: 'to copy',
          C: 'copy',
        },
        correctAnswer: 'A',
        grammarPoint: 'Gerund (Deny + V-ing)',
        explanationVi:
          'Động từ "deny" (phủ nhận) luôn đi theo sau bởi danh động từ (V-ing) → "denied copying".',
        keyVocabulary: [
          { word: 'confidential', meaningVi: 'bảo mật, tuyệt mật' },
          { word: 'deny', meaningVi: 'phủ nhận' },
        ],
      },
      {
        id: 'core-g-15',
        number: 15,
        prompt: 'There were ______ people at the outdoor concert that we could barely see the stage.',
        options: {
          A: 'so much',
          B: 'so many',
          C: 'such many',
        },
        correctAnswer: 'B',
        grammarPoint: 'Quantifiers (So many + danh từ đếm được số nhiều)',
        explanationVi:
          '"people" là danh từ đếm được số nhiều nên phải đi với "so many" (không dùng "so much" hay "such many") trong cấu trúc "so many + N + that...".',
        keyVocabulary: [
          { word: 'barely', meaningVi: 'hầu như không, khó khăn lắm mới' },
        ],
      },
      {
        id: 'core-g-16',
        number: 16,
        prompt: 'A: You’ve met our new project manager, ______?\nB: Yes, she introduced herself this morning.',
        options: {
          A: 'didn’t you',
          B: 'haven’t you',
          C: 'aren’t you',
        },
        correctAnswer: 'B',
        grammarPoint: 'Question Tags (Câu hỏi đuôi)',
        explanationVi:
          'Mệnh đề chính dùng thì Hiện tại hoàn thành khẳng định ("You’ve met" = You have met), nên câu hỏi đuôi phải là phủ định của trợ động từ "have" → "haven’t you?".',
        keyVocabulary: [
          { word: 'project manager', meaningVi: 'quản lý dự án' },
        ],
      },
      {
        id: 'core-g-17',
        number: 17,
        prompt: 'I wish I ______ more time to prepare for the presentation, but the deadline is tomorrow.',
        options: {
          A: 'have',
          B: 'had',
          C: 'will have',
        },
        correctAnswer: 'B',
        grammarPoint: 'Wish Clause (Câu ước ở hiện tại)',
        explanationVi:
          'Ước một điều trái ngược với thực tế ở hiện tại dùng "wish + S + V quá khứ đơn" → "wish I had".',
        keyVocabulary: [
          { word: 'deadline', meaningVi: 'hạn chót' },
        ],
      },
      {
        id: 'core-g-18',
        number: 18,
        prompt: 'My laptop is running very slowly; I really need to have it ______.',
        options: {
          A: 'repair',
          B: 'repairing',
          C: 'repaired',
        },
        correctAnswer: 'C',
        grammarPoint: 'Causative Form (Have something done)',
        explanationVi:
          'Cấu trúc nhờ/thuê ai làm gì cho vật của mình: "have + something + V3/ed" → "have it repaired" (mang máy đi sửa).',
        keyVocabulary: [
          { word: 'have something repaired', meaningVi: 'nhờ/thuê sửa cái gì' },
        ],
      },
      {
        id: 'core-g-19',
        number: 19,
        prompt: 'She asked me where ______ my degree in computer science.',
        options: {
          A: 'did I get',
          B: 'I had got',
          C: 'have I got',
        },
        correctAnswer: 'B',
        grammarPoint: 'Reported Speech (Câu hỏi gián tiếp)',
        explanationVi:
          'Trong câu hỏi tường thuật gián tiếp, KHÔNG đảo trợ động từ lên trước chủ ngữ và lùi thì (quá khứ đơn → quá khứ hoàn thành) → "where I had got".',
        keyVocabulary: [
          { word: 'degree', meaningVi: 'bằng cấp đại học' },
        ],
      },
      {
        id: 'core-g-20',
        number: 20,
        prompt: 'Neither the manager nor the assistants ______ aware of the schedule change until this morning.',
        options: {
          A: 'were',
          B: 'was',
          C: 'has been',
        },
        correctAnswer: 'A',
        grammarPoint: 'Subject-Verb Agreement (Neither A nor B)',
        explanationVi:
          'Với cấu trúc "Neither A nor B", động từ chia theo chủ ngữ gần nhất (B = "the assistants" - số nhiều) và mốc quá khứ "until this morning" → chọn "were".',
        keyVocabulary: [
          { word: 'be aware of', meaningVi: 'nhận thức, biết về' },
        ],
      },
      {
        id: 'core-g-21',
        number: 21,
        prompt: 'You ______ have bought so much milk; we already had two full cartons in the fridge.',
        options: {
          A: 'mustn’t',
          B: 'needn’t',
          C: 'couldn’t',
        },
        correctAnswer: 'B',
        grammarPoint: 'Past Modal (Needn’t have + V3/ed)',
        explanationVi:
          '"needn’t have + V3/ed" diễn tả một việc đã làm trong quá khứ nhưng thực ra là không cần thiết (đã mua nhiều sữa dù tủ lạnh vẫn còn 2 hộp đầy).',
        keyVocabulary: [
          { word: 'carton', meaningVi: 'hộp giấy (đựng sữa, nước ép)' },
        ],
      },
      {
        id: 'core-g-22',
        number: 22,
        prompt: 'While I ______ through the park yesterday afternoon, I unexpectedly ran into my old university tutor.',
        options: {
          A: 'walked',
          B: 'was walking',
          C: 'have walked',
        },
        correctAnswer: 'B',
        grammarPoint: 'Past Continuous vs. Past Simple',
        explanationVi:
          'Một hành động đang diễn ra trong quá khứ (was walking) thì có hành động khác cắt ngang (ran into) → mệnh đề sau "While" chia Quá khứ tiếp diễn.',
        keyVocabulary: [
          { word: 'run into someone', meaningVi: 'tình cờ gặp ai đó' },
        ],
      },
      {
        id: 'core-g-23',
        number: 23,
        prompt: 'The museum is well worth ______ if you have a spare afternoon in the city centre.',
        options: {
          A: 'visiting',
          B: 'to visit',
          C: 'visit',
        },
        correctAnswer: 'A',
        grammarPoint: 'Adjective Pattern (Be worth + V-ing)',
        explanationVi:
          'Cấu trúc cố định "be (well) worth + V-ing" mang nghĩa rất đáng để làm gì.',
        keyVocabulary: [
          { word: 'be well worth doing', meaningVi: 'rất đáng để làm gì' },
          { word: 'spare afternoon', meaningVi: 'buổi chiều rảnh rỗi' },
        ],
      },
      {
        id: 'core-g-24',
        number: 24,
        prompt: 'It is the first time he ______ abroad without his parents.',
        options: {
          A: 'travels',
          B: 'travelled',
          C: 'has travelled',
        },
        correctAnswer: 'C',
        grammarPoint: 'Present Perfect (It is the first time + S + have/has + V3)',
        explanationVi:
          'Sau cụm "It is the first/second time + S", ta luôn chia thì Hiện tại hoàn thành → "has travelled".',
        keyVocabulary: [
          { word: 'travel abroad', meaningVi: 'đi du lịch nước ngoài' },
        ],
      },
      {
        id: 'core-g-25',
        number: 25,
        prompt: 'Not only ______ the budget on time, but the team also reduced overall production costs by 12%.',
        options: {
          A: 'the team submitted',
          B: 'did the team submit',
          C: 'submitted the team',
        },
        correctAnswer: 'B',
        grammarPoint: 'Negative Inversion (Đảo ngữ với Not only)',
        explanationVi:
          'Khi "Not only" đứng đầu câu để nhấn mạnh, mệnh đề ngay sau phải đảo ngữ giống câu hỏi: trợ động từ + chủ ngữ + động từ chính → "did the team submit".',
        keyVocabulary: [
          { word: 'submit', meaningVi: 'nộp, đệ trình' },
          { word: 'production costs', meaningVi: 'chi phí sản xuất' },
        ],
      },
    ],

    // -----------------------------------------------------------------------
    // PART 2: VOCABULARY — 5 GROUPS x 5 ITEMS = 25 QUESTIONS (26 -> 50)
    // Mỗi nhóm có ĐÚNG 10 từ trong wordBank (5 đáp án + 5 từ nhiễu)
    // -----------------------------------------------------------------------
    part2VocabGroups: [
      {
        id: 'core-vg-1',
        taskNumber: 1,
        type: 'synonym',
        title: 'Task 1 — Synonyms (Verbs)',
        instructionEn:
          'Select a word from the list that has the most similar meaning to the word on the left.',
        instructionVi:
          'Chọn từ trong danh sách (10 từ) có nghĩa gần giống nhất (từ đồng nghĩa) với mỗi động từ bên trái.',
        wordBank: [
          'assist',
          'cancel',
          'commence',
          'conclude',
          'delay',
          'ignore',
          'obtain',
          'refuse',
          'repeat',
          'select',
        ],
        items: [
          {
            id: 'core-v-26',
            number: 26,
            prompt: 'begin',
            correctAnswer: 'commence',
            explanationVi:
              '"begin" (bắt đầu) đồng nghĩa trang trọng với "commence" (khởi đầu, bắt đầu).',
            keyVocabulary: [
              { word: 'commence', meaningVi: 'bắt đầu, khởi đầu (trang trọng)' },
            ],
          },
          {
            id: 'core-v-27',
            number: 27,
            prompt: 'choose',
            correctAnswer: 'select',
            explanationVi:
              '"choose" (chọn) đồng nghĩa trực tiếp với "select" (lựa chọn).',
            keyVocabulary: [
              { word: 'select', meaningVi: 'lựa chọn, tuyển chọn' },
            ],
          },
          {
            id: 'core-v-28',
            number: 28,
            prompt: 'help',
            correctAnswer: 'assist',
            explanationVi:
              '"help" (giúp đỡ) đồng nghĩa với "assist" (hỗ trợ, trợ giúp).',
            keyVocabulary: [
              { word: 'assist', meaningVi: 'hỗ trợ, giúp đỡ' },
            ],
          },
          {
            id: 'core-v-29',
            number: 29,
            prompt: 'get',
            correctAnswer: 'obtain',
            explanationVi:
              '"get" (có được, lấy được) đồng nghĩa với "obtain" (đạt được, thu được).',
            keyVocabulary: [
              { word: 'obtain', meaningVi: 'đạt được, có được (thường qua nỗ lực/thủ tục)' },
            ],
          },
          {
            id: 'core-v-30',
            number: 30,
            prompt: 'end',
            correctAnswer: 'conclude',
            explanationVi:
              '"end" (kết thúc) đồng nghĩa với "conclude" (kết thúc, khép lại).',
            keyVocabulary: [
              { word: 'conclude', meaningVi: 'kết thúc, kết luận' },
            ],
          },
        ],
      },
      {
        id: 'core-vg-2',
        taskNumber: 2,
        type: 'definition',
        title: 'Task 2 — Matching Definitions',
        instructionEn:
          'Complete each definition using a word from the drop-down list.',
        instructionVi:
          'Chọn từ khớp chính xác với mỗi định nghĩa tiếng Anh bên trái.',
        wordBank: [
          'apologize',
          'approve',
          'arrange',
          'complain',
          'consider',
          'persuade',
          'postpone',
          'predict',
          'relieve',
          'remind',
        ],
        items: [
          {
            id: 'core-v-31',
            number: 31,
            prompt: 'To make pain, worry, or an unpleasant feeling less severe is to ______.',
            correctAnswer: 'relieve',
            explanationVi:
              '"relieve" nghĩa là làm dịu bớt, giảm nhẹ cơn đau hoặc nỗi lo âu.',
            keyVocabulary: [
              { word: 'relieve', meaningVi: 'làm dịu, giảm nhẹ (đau đớn, căng thẳng)' },
            ],
          },
          {
            id: 'core-v-32',
            number: 32,
            prompt: 'To decide that an event will happen at a later date or time is to ______.',
            correctAnswer: 'postpone',
            explanationVi:
              '"postpone" (hoãn lại sang thời điểm muộn hơn) khớp đúng cụm "happen at a later date or time".',
            keyVocabulary: [
              { word: 'postpone', meaningVi: 'trì hoãn sang ngày/giờ khác' },
            ],
          },
          {
            id: 'core-v-33',
            number: 33,
            prompt: 'To think carefully about something before making a decision is to ______.',
            correctAnswer: 'consider',
            explanationVi:
              '"consider" nghĩa là cân nhắc, suy nghĩ kỹ lưỡng trước khi ra quyết định.',
            keyVocabulary: [
              { word: 'consider', meaningVi: 'cân nhắc, xem xét kỹ' },
            ],
          },
          {
            id: 'core-v-34',
            number: 34,
            prompt: 'To tell someone you are sorry for doing something wrong is to ______.',
            correctAnswer: 'apologize',
            explanationVi:
              '"apologize" nghĩa là xin lỗi vì đã làm điều gì sai.',
            keyVocabulary: [
              { word: 'apologize', meaningVi: 'xin lỗi' },
            ],
          },
          {
            id: 'core-v-35',
            number: 35,
            prompt: 'To make someone remember something important is to ______.',
            correctAnswer: 'remind',
            explanationVi:
              '"remind" nghĩa là nhắc nhở để ai đó nhớ một việc quan trọng.',
            keyVocabulary: [
              { word: 'remind', meaningVi: 'nhắc nhớ' },
            ],
          },
        ],
      },
      {
        id: 'core-vg-3',
        taskNumber: 3,
        type: 'sentence_completion',
        title: 'Task 3 — Sentence Completion',
        instructionEn:
          'Complete each sentence by selecting the best word from the drop-down list.',
        instructionVi:
          'Chọn từ phù hợp nhất về ngữ nghĩa và ngữ pháp để điền vào chỗ trống trong câu.',
        wordBank: [
          'afford',
          'attend',
          'budget',
          'commute',
          'deadline',
          'evidence',
          'luggage',
          'receipt',
          'schedule',
          'volunteer',
        ],
        items: [
          {
            id: 'core-v-36',
            number: 36,
            prompt: 'Please keep your ______ in case you need to return or exchange the jacket.',
            correctAnswer: 'receipt',
            explanationVi:
              'Cần giữ "receipt" (hóa đơn mua hàng) để phòng trường hợp đổi trả áo khoác.',
            keyVocabulary: [
              { word: 'receipt', meaningVi: 'hóa đơn, biên lai mua hàng' },
            ],
          },
          {
            id: 'core-v-37',
            number: 37,
            prompt: 'Many office workers ______ for over an hour each morning to reach the city centre.',
            correctAnswer: 'commute',
            explanationVi:
              'Động từ "commute" dùng riêng cho việc di chuyển đi làm/đi học hàng ngày giữa nhà và nơi làm việc.',
            keyVocabulary: [
              { word: 'commute', meaningVi: 'đi làm hàng ngày (giữa nhà và công ty)' },
            ],
          },
          {
            id: 'core-v-38',
            number: 38,
            prompt: 'Because the apartment was too expensive, we could not ______ to rent it.',
            correctAnswer: 'afford',
            explanationVi:
              'Cấu trúc "cannot afford to + V" nghĩa là không đủ khả năng tài chính để làm gì.',
            keyVocabulary: [
              { word: 'afford', meaningVi: 'đủ khả năng chi trả' },
            ],
          },
          {
            id: 'core-v-39',
            number: 39,
            prompt: 'The scientists presented clear ______ that the new filter removes 99% of microplastics.',
            correctAnswer: 'evidence',
            explanationVi:
              'Các nhà khoa học trình bày "evidence" (bằng chứng rõ ràng) cho kết quả nghiên cứu.',
            keyVocabulary: [
              { word: 'evidence', meaningVi: 'bằng chứng, chứng cứ' },
            ],
          },
          {
            id: 'core-v-40',
            number: 40,
            prompt: 'Over forty university students offered to ______ at the weekend charity marathon.',
            correctAnswer: 'volunteer',
            explanationVi:
              'Sau "offered to" cần động từ nguyên mẫu mang nghĩa làm tình nguyện tại giải chạy từ thiện → "volunteer".',
            keyVocabulary: [
              { word: 'volunteer', meaningVi: 'làm tình nguyện, tình nguyện viên' },
            ],
          },
        ],
      },
      {
        id: 'core-vg-4',
        taskNumber: 4,
        type: 'synonym',
        title: 'Task 4 — Synonyms (Adjectives)',
        instructionEn:
          'Select a word from the list that has the most similar meaning to the adjective on the left.',
        instructionVi:
          'Chọn tính từ đồng nghĩa gần nhất với mỗi từ bên trái trong danh sách 10 từ.',
        wordBank: [
          'affluent',
          'distant',
          'essential',
          'fragile',
          'hollow',
          'mild',
          'ordinary',
          'precise',
          'short',
          'uncommon',
        ],
        items: [
          {
            id: 'core-v-41',
            number: 41,
            prompt: 'wealthy',
            correctAnswer: 'affluent',
            explanationVi:
              '"wealthy" (giàu có) đồng nghĩa trình độ B2 với "affluent" (giàu có, sung túc).',
            keyVocabulary: [
              { word: 'affluent', meaningVi: 'giàu có, thịnh vượng' },
            ],
          },
          {
            id: 'core-v-42',
            number: 42,
            prompt: 'accurate',
            correctAnswer: 'precise',
            explanationVi:
              '"accurate" (chính xác) đồng nghĩa với "precise" (chính xác từng chi tiết).',
            keyVocabulary: [
              { word: 'precise', meaningVi: 'chính xác, chuẩn xác' },
            ],
          },
          {
            id: 'core-v-43',
            number: 43,
            prompt: 'brief',
            correctAnswer: 'short',
            explanationVi:
              '"brief" (ngắn gọn, vắn tắt) đồng nghĩa với "short".',
            keyVocabulary: [
              { word: 'brief', meaningVi: 'ngắn gọn, súc tích' },
            ],
          },
          {
            id: 'core-v-44',
            number: 44,
            prompt: 'vital',
            correctAnswer: 'essential',
            explanationVi:
              '"vital" (sống còn, tối quan trọng) đồng nghĩa với "essential" (thiết yếu).',
            keyVocabulary: [
              { word: 'vital / essential', meaningVi: 'thiết yếu, cực kỳ quan trọng' },
            ],
          },
          {
            id: 'core-v-45',
            number: 45,
            prompt: 'rare',
            correctAnswer: 'uncommon',
            explanationVi:
              '"rare" (hiếm gặp) đồng nghĩa với "uncommon" (không phổ biến, hiếm thấy).',
            keyVocabulary: [
              { word: 'uncommon', meaningVi: 'hiếm gặp, khác thường' },
            ],
          },
        ],
      },
      {
        id: 'core-vg-5',
        taskNumber: 5,
        type: 'collocation',
        title: 'Task 5 — Word Pairs (Collocations)',
        instructionEn:
          'Select a word from the list that is most often used with the word on the left.',
        instructionVi:
          'Chọn từ kết hợp tự nhiên nhất (Collocation) đi sau mỗi từ bên trái.',
        wordBank: [
          'accent',
          'carpet',
          'disappointment',
          'ladder',
          'opinion',
          'pocket',
          'sleep',
          'standard',
          'traffic',
          'weather',
        ],
        items: [
          {
            id: 'core-v-46',
            number: 46,
            prompt: 'heavy + ______',
            correctAnswer: 'traffic',
            explanationVi:
              'Collocation cố định: "heavy traffic" (giao thông đông đúc, kẹt xe).',
            keyVocabulary: [
              { word: 'heavy traffic', meaningVi: 'giao thông đông đúc, ùn tắc' },
            ],
          },
          {
            id: 'core-v-47',
            number: 47,
            prompt: 'strong + ______',
            correctAnswer: 'accent',
            explanationVi:
              'Collocation tự nhiên: "a strong accent" (giọng địa phương/giọng ngoại quốc đậm).',
            keyVocabulary: [
              { word: 'strong accent', meaningVi: 'giọng nói mang âm sắc vùng miền/nước ngoài đậm' },
            ],
          },
          {
            id: 'core-v-48',
            number: 48,
            prompt: 'deep + ______',
            correctAnswer: 'sleep',
            explanationVi:
              'Collocation chuẩn: "deep sleep" (giấc ngủ sâu).',
            keyVocabulary: [
              { word: 'deep sleep', meaningVi: 'giấc ngủ sâu' },
            ],
          },
          {
            id: 'core-v-49',
            number: 49,
            prompt: 'high + ______',
            correctAnswer: 'standard',
            explanationVi:
              'Collocation phổ biến: "high standard" (tiêu chuẩn cao, chất lượng cao).',
            keyVocabulary: [
              { word: 'high standard', meaningVi: 'tiêu chuẩn cao' },
            ],
          },
          {
            id: 'core-v-50',
            number: 50,
            prompt: 'bitter + ______',
            correctAnswer: 'disappointment',
            explanationVi:
              'Collocation trình độ B2: "bitter disappointment" (nỗi thất vọng cay đắng / sâu sắc).',
            keyVocabulary: [
              { word: 'bitter disappointment', meaningVi: 'sự thất vọng sâu sắc' },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 2: READING — 35 MINUTES, 4 PARTS (29 QUESTIONS)
  // =========================================================================
  reading: {
    timeLimitSeconds: 35 * 60,
    totalQuestions: 29,
    instructions: [
      'The Reading test has 4 parts and 29 questions in total.',
      'You have 35 minutes to complete all 4 parts.',
      'Part 1 (5 questions): Choose one word (A, B, or C) to complete each gap in a short email.',
      'Part 2 (10 questions): Put the sentences of two short texts into the correct order (1 to 5) after the fixed opening sentence.',
      'Part 3 (7 questions): Read four people’s opinions and match each question to the correct person (A, B, C, or D).',
      'Part 4 (7 questions): Match a suitable heading from a list of 8 headings to each of the 7 paragraphs in a longer article. One heading is extra.',
    ],

    // ---------------- READING PART 1 (5 QUESTIONS: 1 -> 5) ----------------
    part1: {
      title: 'Staff Wellness Day — Update Email',
      instructionEn:
        'Read the email from a team coordinator. Choose one word (A, B, or C) for each gap (1–5).',
      sender: 'Claire Bennett <c.bennett@northstar-office.org>',
      subject: 'Update: Annual Staff Wellness Day this Saturday',
      segments: [
        'Hi everyone,\n\nI am writing to share a few final details about our Staff Wellness Day this Saturday. As you know, we originally planned to hold the outdoor yoga session in the main courtyard, but the weather forecast now ',
        ' light rain in the morning. Because of this, we have moved the session indoors to Conference Hall B.\n\nRegistration opens at 8:30 a.m., so please try to arrive a few minutes ',
        ' to collect your welcome pack and name badge. Comfortable sportswear is strongly recommended, and yoga mats will be ',
        ' at the entrance free of charge.\n\nAfter the morning workshops, a healthy buffet lunch will be served in the cafeteria. If you have any specific dietary requirements that you have not ',
        ' yet, please reply to this message before Thursday afternoon so the catering team can prepare accordingly.\n\nI look forward to ',
        ' you all there for a relaxing day!\n\nBest wishes,\nClaire',
      ],
      blanks: [
        {
          id: 'r1-01',
          number: 1,
          options: {
            A: 'predicts',
            B: 'invents',
            C: 'remembers',
          },
          correctAnswer: 'A',
          explanationVi:
            'Dự báo thời tiết (weather forecast) luôn đi với động từ "predicts" (dự báo). "invents" (phát minh) và "remembers" (nhớ) không hợp ngữ cảnh.',
          keyVocabulary: [
            { word: 'weather forecast', meaningVi: 'dự báo thời tiết' },
            { word: 'predict', meaningVi: 'dự đoán, dự báo' },
          ],
        },
        {
          id: 'r1-02',
          number: 2,
          options: {
            A: 'early',
            B: 'late',
            C: 'soon',
          },
          correctAnswer: 'A',
          explanationVi:
            'Cụm "arrive a few minutes early" nghĩa là đến sớm vài phút để kịp nhận bộ quà chào mừng và thẻ tên.',
          keyVocabulary: [
            { word: 'welcome pack', meaningVi: 'bộ quà/tài liệu chào mừng' },
          ],
        },
        {
          id: 'r1-03',
          number: 3,
          options: {
            A: 'borrowed',
            B: 'provided',
            C: 'charged',
          },
          correctAnswer: 'B',
          explanationVi:
            '"will be provided at the entrance free of charge" = sẽ được cung cấp miễn phí ngay tại lối vào.',
          keyVocabulary: [
            { word: 'free of charge', meaningVi: 'miễn phí' },
          ],
        },
        {
          id: 'r1-04',
          number: 4,
          options: {
            A: 'mentioned',
            B: 'listened',
            C: 'spoken',
          },
          correctAnswer: 'A',
          explanationVi:
            'Ngoại động từ "mention + something" (đề cập đến yêu cầu ăn kiêng nào đó) khớp cấu trúc mệnh đề quan hệ "that you have not mentioned yet". "listen" và "speak" là nội động từ.',
          keyVocabulary: [
            { word: 'dietary requirements', meaningVi: 'yêu cầu về chế độ ăn uống (chay, dị ứng...)' },
          ],
        },
        {
          id: 'r1-05',
          number: 5,
          options: {
            A: 'see',
            B: 'seeing',
            C: 'saw',
          },
          correctAnswer: 'B',
          explanationVi:
            'Cấu trúc cố định cuối email trang trọng: "look forward to + V-ing" → "looking/look forward to seeing you".',
          keyVocabulary: [
            { word: 'look forward to + V-ing', meaningVi: 'mong chờ điều gì' },
          ],
        },
      ],
    },

    // ---------------- READING PART 2 (2 TASKS x 5 = 10 QUESTIONS: 6 -> 15) ----------------
    part2: [
      {
        id: 'r2a',
        taskLabel: 'Part 2A',
        title: 'The Restoration of the Old Riverside Market',
        instructionEn:
          'The first sentence (0) is in the right place. Put the other five sentences into the correct order (1 to 5) by dragging them or selecting their position numbers.',
        questionNumberStart: 6,
        fixedOpening:
          'Built in 1894, the Old Riverside Market was once the busiest trading centre in the town.',
        sentences: [
          {
            id: 'r2a-s1',
            text: 'However, when several large modern supermarkets opened in the suburbs during the 1990s, most of its regular shoppers stopped visiting.',
            correctOrder: 1,
            explanationVi:
              'Vị trí 1: "However" đối lập trực tiếp với câu mở đầu (từng sầm uất nhất → tuy nhiên thập niên 1990 mất khách vì siêu thị mới mở).',
            keyVocabulary: [
              { word: 'suburbs', meaningVi: 'vùng ngoại ô' },
            ],
          },
          {
            id: 'r2a-s2',
            text: 'As a result of this steady decline in visitors, the council finally closed the historic hall in 2008 for safety reasons.',
            correctOrder: 2,
            explanationVi:
              'Vị trí 2: "this steady decline in visitors" quy chiếu thẳng về việc khách hàng ngừng ghé thăm ở câu 1, dẫn đến hệ quả đóng cửa năm 2008.',
            keyVocabulary: [
              { word: 'steady decline', meaningVi: 'sự sụt giảm liên tục' },
            ],
          },
          {
            id: 'r2a-s3',
            text: 'For nearly a decade after that closure, the empty building fell into poor condition until a local heritage group raised funds to restore it.',
            correctOrder: 3,
            explanationVi:
              'Vị trí 3: "after that closure" nối trực tiếp với sự kiện đóng cửa năm 2008 ở câu 2, mở ra bước ngoặt gây quỹ trùng tu.',
            keyVocabulary: [
              { word: 'heritage group', meaningVi: 'nhóm bảo tồn di sản' },
              { word: 'restore', meaningVi: 'trùng tu, khôi phục' },
            ],
          },
          {
            id: 'r2a-s4',
            text: 'Skilled builders then spent eighteen months repairing the original glass roof and painting the iron arches.',
            correctOrder: 4,
            explanationVi:
              'Vị trí 4: "then" miêu tả quá trình thi công trùng tu sau khi đã gây quỹ xong ở câu 3.',
            keyVocabulary: [
              { word: 'iron arches', meaningVi: 'vòm sắt' },
            ],
          },
          {
            id: 'r2a-s5',
            text: 'Today, the newly reopened market attracts thousands of weekend visitors who come for local crafts, street food, and live music.',
            correctOrder: 5,
            explanationVi:
              'Vị trí 5: "Today, the newly reopened market..." khép lại tiến trình thời gian bằng hiện trạng ngày nay sau khi trùng tu xong.',
            keyVocabulary: [
              { word: 'local crafts', meaningVi: 'đồ thủ công mỹ nghệ địa phương' },
            ],
          },
        ],
        initialShuffledIds: ['r2a-s3', 'r2a-s1', 'r2a-s5', 'r2a-s2', 'r2a-s4'],
      },
      {
        id: 'r2b',
        taskLabel: 'Part 2B',
        title: 'How to Register for the City Charity Cycle Ride',
        instructionEn:
          'The first sentence (0) is in the right place. Put the other five sentences into the correct order (1 to 5) by dragging them or selecting their position numbers.',
        questionNumberStart: 11,
        fixedOpening:
          'Thank you for your interest in joining the annual City Charity Cycle Ride this autumn.',
        sentences: [
          {
            id: 'r2b-s1',
            text: 'To begin your application, visit the official event website and select either the 15-kilometre family route or the 45-kilometre challenge.',
            correctOrder: 1,
            explanationVi:
              'Vị trí 1: "To begin your application..." luôn là bước khởi đầu hướng dẫn đăng ký.',
            keyVocabulary: [
              { word: 'route', meaningVi: 'tuyến đường, lộ trình' },
            ],
          },
          {
            id: 'r2b-s2',
            text: 'Once you have chosen your preferred distance, fill in the online registration form with your contact details and emergency phone number.',
            correctOrder: 2,
            explanationVi:
              'Vị trí 2: "Once you have chosen your preferred distance" nối trực tiếp với việc chọn cự ly 15km hay 45km ở câu 1.',
            keyVocabulary: [
              { word: 'preferred distance', meaningVi: 'cự ly mong muốn' },
            ],
          },
          {
            id: 'r2b-s3',
            text: 'After submitting that form, you will need to pay the £20 entry fee online using a debit or credit card.',
            correctOrder: 3,
            explanationVi:
              'Vị trí 3: "After submitting that form" quy chiếu về đơn đăng ký trực tuyến vừa điền ở câu 2, tiếp theo là thanh toán lệ phí.',
            keyVocabulary: [
              { word: 'entry fee', meaningVi: 'lệ phí tham gia' },
            ],
          },
          {
            id: 'r2b-s4',
            text: 'As soon as your payment is confirmed, a digital rider pass and a route map will be emailed to you automatically.',
            correctOrder: 4,
            explanationVi:
              'Vị trí 4: "As soon as your payment is confirmed" nối liền với bước thanh toán £20 ở câu 3.',
            keyVocabulary: [
              { word: 'rider pass', meaningVi: 'thẻ xác nhận người tham gia đạp xe' },
            ],
          },
          {
            id: 'r2b-s5',
            text: 'Finally, bring this pass with you on the morning of the race to collect your numbered bib and free safety helmet check.',
            correctOrder: 5,
            explanationVi:
              'Vị trí 5: "Finally, bring this pass..." dùng từ nối kết thúc và quy chiếu "this pass" tới thẻ điện tử vừa nhận ở câu 4.',
            keyVocabulary: [
              { word: 'numbered bib', meaningVi: 'số báo danh đeo ngực/áo' },
            ],
          },
        ],
        initialShuffledIds: ['r2b-s4', 'r2b-s2', 'r2b-s5', 'r2b-s1', 'r2b-s3'],
      },
    ],

    // ---------------- READING PART 3 (7 QUESTIONS: 16 -> 22) ----------------
    part3: {
      title: 'Opinion Matching: Working from Home vs. Working in an Office',
      topic: 'Four professionals share their views on remote and office work.',
      instructionEn:
        'Read the four opinions carefully. Then answer the 7 questions by choosing the correct person (A, B, C, or D).',
      people: [
        {
          id: 'A',
          name: 'Person A (Hannah)',
          role: 'Financial Analyst',
          opinion:
            'Since my company introduced remote work three years ago, my daily routine has improved enormously. Saving nearly two hours of commuting every day means I can exercise in the morning and cook proper meals instead of buying expensive sandwiches near the office. Because there are no casual desk interruptions, I get through complex spreadsheets much faster. I do occasionally miss chatting over coffee with colleagues, but honestly, the extra time with my family easily outweighs the quieter atmosphere.',
        },
        {
          id: 'B',
          name: 'Person B (Daniel)',
          role: 'Junior Software Developer',
          opinion:
            'When I started my first full-time job from my bedroom, I struggled far more than I expected. Whenever I got stuck on a coding problem, I hesitated to schedule a video call for a five-minute question, whereas in an office I could simply turn around and ask a senior teammate. Being physically around experienced staff teaches you unwritten habits you never learn on Zoom. Now that we come into the office four days a week, my technical skills have grown rapidly.',
        },
        {
          id: 'C',
          name: 'Person C (Priya)',
          role: 'Marketing Director',
          opinion:
            'In my view, forcing everyone into one rigid model makes no sense. Different tasks demand different environments: brainstorming a new campaign works brilliantly face to face around a whiteboard, while writing strategy reports requires uninterrupted silence at home. However, managing a hybrid team does require managers to be very clear about goals and working hours; otherwise, remote employees end up answering emails late at night to prove they are working.',
        },
        {
          id: 'D',
          name: 'Person D (Lucas)',
          role: 'Customer Operations Lead',
          opinion:
            'People often assume working from home is automatically cheaper, yet I noticed my electricity and heating bills jumped noticeably last winter. Even more importantly, sharing a small city flat with two housemates meant I had no quiet space to take client calls, so I often had to work from noisy cafés. Returning to a dedicated office desk has actually helped me switch off mentally when I close my laptop at 5:30 p.m.',
        },
      ],
      questions: [
        {
          id: 'r3-16',
          number: 16,
          questionText: 'Who thinks learning from more experienced colleagues is much easier in person?',
          correctAnswer: 'B',
          explanationVi:
            'Person B (Daniel) nói rằng ở văn phòng có thể quay sang hỏi ngay đồng nghiệp lâu năm ("ask a senior teammate") và học được nhiều thói quen thực tế mà Zoom không dạy được.',
          keyVocabulary: [
            { word: 'in person', meaningVi: 'trực tiếp, gặp mặt ngoài đời' },
          ],
        },
        {
          id: 'r3-17',
          number: 17,
          questionText: 'Who believes the best workspace depends on the type of task you are doing?',
          correctAnswer: 'C',
          explanationVi:
            'Person C (Priya) khẳng định: "Different tasks demand different environments" (brainstorming hợp ở văn phòng, viết báo cáo chiến lược hợp ở nhà).',
          keyVocabulary: [
            { word: 'rigid model', meaningVi: 'mô hình cứng nhắc' },
          ],
        },
        {
          id: 'r3-18',
          number: 18,
          questionText: 'Who mentions that remote work has helped them save money on lunch and stay healthier?',
          correctAnswer: 'A',
          explanationVi:
            'Person A (Hannah) chia sẻ nhờ tiết kiệm 2 tiếng đi lại nên có thể tập thể dục sáng và tự nấu ăn thay vì mua bánh mì đắt tiền gần công ty.',
          keyVocabulary: [
            { word: 'outweigh', meaningVi: 'vượt trội hơn, lớn hơn (về lợi ích)' },
          ],
        },
        {
          id: 'r3-19',
          number: 19,
          questionText: 'Who points out that working at home can lead to higher household utility costs?',
          correctAnswer: 'D',
          explanationVi:
            'Person D (Lucas) nêu rõ hóa đơn điện và sưởi ấm tăng rõ rệt vào mùa đông khi làm việc tại nhà ("electricity and heating bills jumped noticeably").',
          keyVocabulary: [
            { word: 'utility costs', meaningVi: 'chi phí điện, nước, sưởi' },
          ],
        },
        {
          id: 'r3-20',
          number: 20,
          questionText: 'Who warns that remote workers might overwork if expectations are not set clearly?',
          correctAnswer: 'C',
          explanationVi:
            'Person C (Priya) cảnh báo nếu quản lý không nêu rõ mục tiêu và giờ làm việc, nhân viên làm từ xa sẽ trả lời email muộn ban đêm để chứng minh họ đang làm việc.',
          keyVocabulary: [
            { word: 'hybrid team', meaningVi: 'nhóm làm việc kết hợp (tại nhà & văn phòng)' },
          ],
        },
        {
          id: 'r3-21',
          number: 21,
          questionText: 'Who finds it easier to separate work from personal life when using an office?',
          correctAnswer: 'D',
          explanationVi:
            'Person D (Lucas) nói quay lại bàn làm việc ở văn phòng giúp anh dễ dàng "switch off mentally" (ngắt suy nghĩ khỏi công việc) lúc 5:30 chiều.',
          keyVocabulary: [
            { word: 'switch off mentally', meaningVi: 'thả lỏng đầu óc, tách khỏi công việc' },
          ],
        },
        {
          id: 'r3-22',
          number: 22,
          questionText: 'Who says they complete detailed individual work more quickly without office distractions?',
          correctAnswer: 'A',
          explanationVi:
            'Person A (Hannah) nói vì không bị gián đoạn tại bàn làm việc ("no casual desk interruptions"), cô hoàn thành các bảng tính phức tạp nhanh hơn nhiều.',
          keyVocabulary: [
            { word: 'desk interruptions', meaningVi: 'những lần bị gián đoạn khi ngồi làm việc' },
          ],
        },
      ],
    },

    // ---------------- READING PART 4 (7 QUESTIONS: 23 -> 29) ----------------
    part4: {
      title: 'Vertical Farming: Growing Food Inside Our Cities',
      subtitle: 'Read the 7 paragraphs below and match each paragraph with the most suitable heading.',
      instructionEn:
        'Choose the most suitable heading from the list of 8 headings for each paragraph (1–7). There is ONE extra heading that you do not need to use.',
      headings: [
        { id: 'H1', label: 'A. Why traditional agriculture faces growing pressure' },
        { id: 'H2', label: 'B. How indoor stacked farms operate' },
        { id: 'H3', label: 'C. Environmental savings in water and transport' },
        { id: 'H4', label: 'D. High electricity demands and financial hurdles' },
        { id: 'H5', label: 'E. Limits on the varieties of crops that can be grown' },
        { id: 'H6', label: 'F. Turning unused urban spaces into productive farms' },
        { id: 'H7', label: 'G. Balancing indoor innovation with conventional farming' },
        { id: 'H8', label: 'H. Government bans on artificial lighting in agriculture' }, // Tiêu đề gây nhiễu (không dùng)
      ],
      paragraphs: [
        {
          id: 'r4-23',
          number: 23,
          paragraphIndex: 1,
          text: 'By 2050, the global population is expected to approach ten billion, with nearly two-thirds of people living in urban areas. At the same time, conventional outdoor farming is struggling with unpredictable droughts, shrinking areas of fertile soil, and rising fuel prices. Feeding rapidly expanding cities while protecting remaining forests has become one of the defining challenges of the twenty-first century.',
          correctHeadingId: 'H1',
          explanationVi:
            'Đoạn 1 nêu các áp lực ngày càng lớn đối với nông nghiệp truyền thống: dân số tăng, hạn hán thất thường, đất màu mỡ thu hẹp, giá nhiên liệu tăng → khớp tiêu đề A.',
          keyVocabulary: [
            { word: 'fertile soil', meaningVi: 'đất đai màu mỡ' },
            { word: 'drought', meaningVi: 'hạn hán' },
          ],
        },
        {
          id: 'r4-24',
          number: 24,
          paragraphIndex: 2,
          text: 'Vertical farming offers a striking alternative by growing plants indoors in tall layers stacked from floor to ceiling. Instead of soil, roots are suspended in mineral-rich water or fine mist, a technique known as hydroponics or aeroponics. Carefully tuned LED lights replace sunlight, while automated sensors continuously adjust temperature and humidity so crops can be harvested every week of the year.',
          correctHeadingId: 'H2',
          explanationVi:
            'Đoạn 2 mô tả cơ chế vận hành của trang trại thẳng đứng trong nhà (xếp tầng, thủy canh/khí canh, đèn LED, cảm biến tự động) → khớp tiêu đề B.',
          keyVocabulary: [
            { word: 'hydroponics', meaningVi: 'kỹ thuật thủy canh' },
            { word: 'automated sensors', meaningVi: 'cảm biến tự động' },
          ],
        },
        {
          id: 'r4-25',
          number: 25,
          paragraphIndex: 3,
          text: 'Because the growing environment is completely enclosed, vertical farms can recycle water with remarkable efficiency, using up to 95 percent less water than open fields. Furthermore, placing farms directly inside cities eliminates thousands of kilometres of refrigerated lorry journeys, cutting carbon emissions and allowing supermarkets to stock fresher leafy greens that stay crisp for days longer.',
          correctHeadingId: 'H3',
          explanationVi:
            'Đoạn 3 tập trung vào lợi ích môi trường: tiết kiệm tới 95% nước và cắt giảm quãng đường xe tải vận chuyển đông lạnh → khớp tiêu đề C.',
          keyVocabulary: [
            { word: 'carbon emissions', meaningVi: 'khí thải carbon' },
            { word: 'leafy greens', meaningVi: 'rau ăn lá' },
          ],
        },
        {
          id: 'r4-26',
          number: 26,
          paragraphIndex: 4,
          text: 'In several European and Asian metropolises, entrepreneurs have begun converting neglected structures into thriving agricultural hubs. Abandoned warehouses, disused underground air-raid shelters, and even empty shipping containers on office rooftops have been redesigned to grow herbs and salad leaves just minutes away from local restaurants and residential neighbourhoods.',
          correctHeadingId: 'H6',
          explanationVi:
            'Đoạn 4 nói về việc tận dụng các công trình đô thị bỏ hoang (nhà kho cũ, hầm trú ẩn, container trên mái) thành nơi trồng trọt → khớp tiêu đề F.',
          keyVocabulary: [
            { word: 'neglected structures', meaningVi: 'những công trình bị bỏ hoang' },
          ],
        },
        {
          id: 'r4-27',
          number: 27,
          paragraphIndex: 5,
          text: 'Despite these promising achievements, the industry faces serious economic obstacles. Running banks of artificial lights, water pumps, and climate-control units around the clock consumes vast amounts of electricity. Combined with high urban property rents and expensive robotics, many early vertical-farming start-ups have struggled to turn a profit and keep retail prices competitive.',
          correctHeadingId: 'H4',
          explanationVi:
            'Đoạn 5 phân tích rào cản tài chính và lượng điện tiêu thụ khổng lồ khiến nhiều công ty khởi nghiệp khó có lãi → khớp tiêu đề D.',
          keyVocabulary: [
            { word: 'economic obstacles', meaningVi: 'trở ngại về kinh tế' },
            { word: 'turn a profit', meaningVi: 'tạo ra lợi nhuận' },
          ],
        },
        {
          id: 'r4-28',
          number: 28,
          paragraphIndex: 6,
          text: 'Another practical constraint is biological rather than financial. Fast-growing, compact plants such as lettuce, basil, and strawberries flourish indoors, yet staple calorie crops like wheat, rice, and maize require far too much space and light energy to be viable inside buildings. For this reason, vertical farms cannot provide the full range of nutrients a city’s residents need.',
          correctHeadingId: 'H5',
          explanationVi:
            'Đoạn 6 chỉ ra hạn chế về chủng loại cây trồng: chỉ hợp rau thơm, xà lách, dâu tây; không thể trồng lúa mì, gạo, ngô → khớp tiêu đề E.',
          keyVocabulary: [
            { word: 'staple crops', meaningVi: 'cây lương thực chủ lực' },
            { word: 'viable', meaningVi: 'khả thi' },
          ],
        },
        {
          id: 'r4-29',
          number: 29,
          paragraphIndex: 7,
          text: 'Consequently, most agricultural researchers view vertical farming not as a replacement for traditional fields, but as a valuable partner. When powered by renewable solar or wind energy, indoor farms can supply year-round fresh produce locally while rural farms continue producing grains and root vegetables. Combining both approaches may be the smartest path toward resilient food security.',
          correctHeadingId: 'H7',
          explanationVi:
            'Đoạn 7 kết luận cần kết hợp hài hòa giữa nông trại thẳng đứng (cung cấp rau tươi) và nông nghiệp truyền thống (trồng ngũ cốc, củ quả) → khớp tiêu đề G. (Tiêu đề H là phương án nhiễu hoàn toàn không xuất hiện trong bài).',
          keyVocabulary: [
            { word: 'renewable energy', meaningVi: 'năng lượng tái tạo' },
            { word: 'food security', meaningVi: 'an ninh lương thực' },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // MODULE 3 & 4: LISTENING & WRITING (ĐẦY ĐỦ NỘI DUNG ĐỀ SỐ 1)
  // =========================================================================
  listening: test01Listening,
  writing: test01Writing,

  // =========================================================================
  // MODULE 5: SPEAKING (12 PHÚT — 4 PARTS TỰ ĐỘNG TÍNH GIỜ + THU ÂM)
  // =========================================================================
  speaking: test01Speaking,
};

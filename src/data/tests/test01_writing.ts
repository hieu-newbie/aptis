import { WritingSectionData } from '../../types/aptis';

export const test01Writing: WritingSectionData = {
  timeLimitSeconds: 50 * 60,
  clubName: 'Riverside Book & Film Club',
  clubTagline: 'A friendly community for readers, cinema lovers, and lively weekend discussions.',
  instructions: [
    'The Writing test has 4 parts based on a single club theme: Riverside Book & Film Club.',
    'You have 50 minutes to complete all 4 parts.',
    'Part 1: Answer 5 short personal information questions (1–5 words each).',
    'Part 2: Complete a short club registration form answer (20–30 words).',
    'Part 3: Reply to 3 members in the club chat room (30–40 words each).',
    'Part 4: Write two emails responding to a club announcement — an informal email to a friend (40–50 words) and a formal email to the club manager (120–150 words).',
    'Your work is automatically saved to your browser every 5 seconds so you never lose progress.',
  ],

  // =========================================================================
  // PART 1: WORD-LEVEL WRITING (5 QUESTIONS, 1–5 WORDS EACH)
  // =========================================================================
  part1: {
    title: 'Part 1 — Personal Information (Word-level)',
    instructionEn:
      'You are joining the Riverside Book & Film Club. Answer each question below using 1 to 5 words only.',
    items: [
      {
        id: 'w1-1',
        number: 1,
        prompt: 'What is your favourite kind of film?',
        minWords: 1,
        maxWords: 5,
        sampleB1: 'Science fiction and comedy.',
        sampleB2: 'Historical dramas and thrillers.',
      },
      {
        id: 'w1-2',
        number: 2,
        prompt: 'Where do you usually read books?',
        minWords: 1,
        maxWords: 5,
        sampleB1: 'In my bedroom at night.',
        sampleB2: 'At a quiet local café.',
      },
      {
        id: 'w1-3',
        number: 3,
        prompt: 'How often do you go to the cinema?',
        minWords: 1,
        maxWords: 5,
        sampleB1: 'About once a month.',
        sampleB2: 'Twice a month on weekends.',
      },
      {
        id: 'w1-4',
        number: 4,
        prompt: 'Who do you like watching films with?',
        minWords: 1,
        maxWords: 5,
        sampleB1: 'My close university friends.',
        sampleB2: 'My younger sister and friends.',
      },
      {
        id: 'w1-5',
        number: 5,
        prompt: 'What snack do you enjoy while watching a film?',
        minWords: 1,
        maxWords: 5,
        sampleB1: 'Sweet popcorn and iced tea.',
        sampleB2: 'Salted caramel popcorn.',
      },
    ],
  },

  // =========================================================================
  // PART 2: SHORT TEXT WRITING (20–30 WORDS)
  // =========================================================================
  part2: {
    id: 'w2',
    title: 'Part 2 — New Member Registration Form',
    instructionEn:
      'Complete the member profile question below. Write in full sentences using 20 to 30 words.',
    prompt:
      'Please tell us about a book or film you have enjoyed recently and explain why you would recommend it to other club members.',
    minWords: 20,
    maxWords: 30,
    sample: {
      b1: 'I recently watched "The Secret Life of Walter Mitty" and really loved it. The story is very inspiring, and the scenery looks amazing. I think everyone will enjoy it.',
      b2: 'I recently finished reading "Atomic Habits" by James Clear. Its practical advice on building small daily routines is clear and motivating, making it an ideal recommendation for busy club members.',
      tipsVi:
        'Giữ đúng 20–30 từ, dùng câu hoàn chỉnh (tránh viết cụt lủn). Nêu rõ 2 ý: tên sách/phim + lý do cụ thể nên giới thiệu cho CLB.',
      keyVocabulary: [
        { word: 'inspiring / motivating', meaningVi: 'truyền cảm hứng / tạo động lực' },
        { word: 'practical advice', meaningVi: 'lời khuyên thực tế' },
      ],
    },
  },

  // =========================================================================
  // PART 3: CHAT ROOM RESPONSES (3 QUESTIONS, 30–40 WORDS EACH)
  // =========================================================================
  part3: {
    title: 'Part 3 — Club Chat Room Discussions',
    instructionEn:
      'You are chatting online with three fellow members of the Riverside Book & Film Club. Reply to each message using 30 to 40 words.',
    items: [
      {
        id: 'w3-1',
        number: 1,
        memberName: 'Oliver',
        memberRole: 'Club Member',
        avatarInitials: 'OL',
        question:
          'Hi! Welcome to the club! Do you prefer reading a novel first before watching its film adaptation, or the other way round? Why?',
        minWords: 30,
        maxWords: 40,
        sample: {
          b1: 'Hi Oliver! I definitely prefer reading the book first because books give much more detail about the characters and their feelings. When I watch the film afterwards, it is fun to see how the director imagined the story.',
          b2: 'Hi Oliver! I always prefer reading the novel first so my own imagination can picture the setting and characters freely. Film adaptations often cut key subplots, so reading beforehand helps me appreciate the original storyline much more.',
          tipsVi:
            'Giọng văn thân thiện như đang chat (chào tên thành viên). Trả lời trực tiếp lựa chọn + đưa ít nhất 1 lý do rõ ràng trong đúng 30–40 từ.',
          keyVocabulary: [
            { word: 'film adaptation', meaningVi: 'phim chuyển thể từ sách' },
            { word: 'subplots', meaningVi: 'tuyến truyện phụ' },
          ],
        },
      },
      {
        id: 'w3-2',
        number: 2,
        memberName: 'Maya',
        memberRole: 'Event Volunteer',
        avatarInitials: 'MY',
        question:
          'Hey there! Some members think streaming platforms at home are better than going to the cinema. What is your opinion?',
        minWords: 30,
        maxWords: 40,
        sample: {
          b1: 'Hi Maya! Streaming at home is certainly cheaper and very comfortable, especially on rainy evenings. However, I still love going to the cinema for big action films because the huge screen and loud sound create a special atmosphere.',
          b2: 'Hi Maya! While streaming platforms are undeniably convenient and budget-friendly for weekday evenings, nothing truly beats the cinema experience. Watching a visually stunning film on a giant screen with a responsive audience makes the story far more memorable.',
          tipsVi:
            'Trình bày góc nhìn cân bằng (nhắc ưu điểm của streaming lẫn trải nghiệm rạp chiếu) sẽ giúp bài đạt điểm B2 cao hơn.',
          keyVocabulary: [
            { word: 'visually stunning', meaningVi: 'đẹp mãn nhãn về mặt hình ảnh' },
            { word: 'budget-friendly', meaningVi: 'tiết kiệm, hợp túi tiền' },
          ],
        },
      },
      {
        id: 'w3-3',
        number: 3,
        memberName: 'Hannah',
        memberRole: 'Discussion Host',
        avatarInitials: 'HN',
        question:
          'Welcome aboard! We are planning a special event next month—either a local author talk or an outdoor movie night. Which would you choose?',
        minWords: 30,
        maxWords: 40,
        sample: {
          b1: 'Thanks, Hannah! I would choose the outdoor movie night because it sounds really relaxing and social. Sitting under the stars with blankets and snacks would be a wonderful way for new members like me to make friends.',
          b2: 'Thanks, Hannah! Personally, I would vote for the outdoor movie night. Provided the weather stays dry, watching a classic film under the open sky would create a relaxed, memorable atmosphere and encourage new members to mingle easily.',
          tipsVi:
            'Nêu rõ lựa chọn 1 trong 2 sự kiện, thêm điều kiện hoặc lý do thực tế (như kết bạn cho thành viên mới) và kiểm soát độ dài 30–40 từ.',
          keyVocabulary: [
            { word: 'mingle', meaningVi: 'giao lưu, hòa nhập' },
            { word: 'provided that', meaningVi: 'miễn là, với điều kiện là' },
          ],
        },
      },
    ],
  },

  // =========================================================================
  // PART 4: INFORMAL EMAIL (40–50 WORDS) & FORMAL EMAIL (120–150 WORDS)
  // =========================================================================
  part4: {
    title: 'Part 4 — Informal & Formal Emails',
    clubNoticeTitle: 'Official Announcement from the Club Manager',
    clubNoticeBody:
      'Dear Members,\n\nFrom next month, our monthly film screening and book discussion will move from Friday evenings (7:00 p.m.) to Sunday afternoons (2:30 p.m.) due to hall availability. In addition, the annual membership fee will increase from £25 to £35 to help us purchase a higher-quality projector and provide complimentary tea and pastries at every meeting.\n\nPlease let us know if you have any feedback or suggestions.\n\nBest regards,\nMartin Reed — Manager, Riverside Book & Film Club',
    informalEmail: {
      id: 'w4-informal',
      register: 'informal',
      title: 'Email 1 — Informal Email to a Friend',
      recipientLabel: 'To: Sam (your close friend in the club)',
      instructionEn:
        'Write an email to your friend who is also a member of the club. Tell them how you feel about the schedule change and fee increase, and suggest what you could do. Write 40–50 words.',
      minWords: 40,
      maxWords: 50,
      sample: {
        b1: 'Hi Sam,\n\nDid you see Martin’s email about the club changes? I actually like the Sunday afternoon time, though £35 feels a bit pricey for students. Are you still planning to renew? Maybe we should email Martin together and ask for a student discount!\n\nBest,\nAlex',
        b2: 'Hey Sam,\n\nHave you read the club’s latest update? Moving meetings to Sunday afternoons suits me nicely, yet jumping from £25 to £35 seems steep right now. What do you think? Let’s grab coffee tomorrow and draft a joint suggestion asking for a student concession!\n\nCheers,\nAlex',
        tipsVi:
          'Dùng văn phong thân mật (Hi/Hey, viết tắt I’m, Let’s, câu hỏi gần gũi, ký tên Cheers/Best). Đủ 2 ý: cảm nhận về đổi giờ + tăng phí, và đề xuất hành động trong đúng 40–50 từ.',
        keyVocabulary: [
          { word: 'steep (price)', meaningVi: 'giá cao, hơi chát (văn nói)' },
          { word: 'student concession', meaningVi: 'mức giá ưu đãi cho sinh viên' },
        ],
      },
    },
    formalEmail: {
      id: 'w4-formal',
      register: 'formal',
      title: 'Email 2 — Formal Email to the Club Manager',
      recipientLabel: 'To: Mr. Martin Reed (Club Manager)',
      instructionEn:
        'Write a formal email to the club manager. Express your views on the new Sunday schedule and the membership fee increase, and offer constructive suggestions for the club. Write 120–150 words.',
      minWords: 120,
      maxWords: 150,
      sample: {
        b1: 'Dear Mr. Reed,\n\nI am writing to share my feedback regarding the recent announcement about our club’s schedule and membership fee.\n\nFirstly, I am very pleased that the monthly meetings are moving to Sunday afternoons. Friday evenings were often difficult after a tiring week at work, so Sunday at 2:30 p.m. will be much more convenient for me.\n\nHowever, I am somewhat concerned about the £10 increase in the annual fee. While I understand the need for a better projector, £35 may be expensive for university students and retired members. Instead of including refreshments for everyone, could the club keep the fee at £25 and allow members to pay a small amount for tea and pastries if they wish?\n\nThank you for your hard work in running the club. I look forward to hearing from you.\n\nYours sincerely,\nAlex Nguyen',
        b2: 'Dear Mr. Reed,\n\nI am writing in response to your recent announcement concerning the revised meeting schedule and the proposed rise in our annual membership fee.\n\nTo begin with, I strongly welcome the move to Sunday afternoons. Attending on Friday evenings was often challenging due to work commitments, whereas a 2:30 p.m. Sunday slot is far more accessible and relaxed.\n\nNevertheless, I have reservations about increasing the annual fee from £25 to £35. Although upgrading the projector is a worthwhile investment, a 40% price rise could discourage students and lower-income residents from renewing. As a practical compromise, perhaps the club could introduce a £25 student concession or make refreshments optional for a small donation at each session.\n\nThank you for your continued dedication to the club. I look forward to your response.\n\nYours sincerely,\nAlex Nguyen',
        tipsVi:
          'Bắt buộc giữ văn phong trang trọng: Dear Mr. Reed → không viết tắt (I am, cannot) → chia đoạn rõ ràng (Mở bài nêu mục đích → Đoạn khen lịch Chủ nhật → Đoạn góp ý phí + đề xuất giải pháp → Kết bài Yours sincerely). Căn chuẩn 120–150 từ.',
        keyVocabulary: [
          { word: 'have reservations about', meaningVi: 'có chút băn khoăn, e ngại về' },
          { word: 'worthwhile investment', meaningVi: 'khoản đầu tư xứng đáng' },
          { word: 'practical compromise', meaningVi: 'giải pháp dung hòa thực tế' },
        ],
      },
    },
  },
};

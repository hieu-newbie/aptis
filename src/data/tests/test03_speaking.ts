import { SpeakingSectionData } from '../../types/aptis';

export const test03Speaking: SpeakingSectionData = {
  timeLimitSeconds: 12 * 60,
  instructions: [
    'The Speaking test takes about 12 minutes and consists of 4 parts with automatic timers.',
    'Part 1 (3 questions): Personal questions — 30 seconds per answer.',
    'Part 2 (3 questions): Describe 1 home-office technology picture and answer 2 related questions — 45 seconds each.',
    'Part 3 (3 questions): Compare 2 study pictures (traditional library vs. online learning desk) and answer 2 follow-up questions — 45 seconds each.',
    'Part 4 (1 long turn): 60 seconds preparation with Scratchpad + 120 seconds continuous speaking for 3 questions.',
  ],
  part1: [
    {
      id: 't3-sp-1',
      partNumber: 1,
      questionNumber: 1,
      partLabel: 'Part 1 — Question 1',
      promptEn: 'How do you usually use the internet in your free time?',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'In my free time, I mostly use the internet to watch English podcasts, read technology news, and chat with my friends. Sometimes I also follow short cooking tutorials on YouTube at the weekend.',
      sampleB2:
        'Outside of work and study, I primarily use the internet to listen to science podcasts, keep up with software design blogs, and stay connected with family via video calls. I try to set a timer so I do not scroll aimlessly.',
      usefulStructures: ['Outside of work and study, I primarily...', 'keep up with...'],
      keyVocabulary: [{ word: 'scroll aimlessly', meaningVi: 'lướt mạng vô định' }],
    },
    {
      id: 't3-sp-2',
      partNumber: 1,
      questionNumber: 2,
      partLabel: 'Part 1 — Question 2',
      promptEn: 'Tell me about a useful app on your phone.',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'The most useful app on my phone is a vocabulary flashcard app. I spend ten minutes reviewing English words while waiting for the bus, and it reminds me automatically when I am about to forget a word.',
      sampleB2:
        'One app I rely on daily is a spaced-repetition flashcard tool. It syncs across my laptop and mobile, turning short idle moments—like queuing for coffee—into effortless language revision sessions.',
      usefulStructures: ['One app I rely on daily is...', 'turning short idle moments into...'],
      keyVocabulary: [{ word: 'spaced repetition', meaningVi: 'lặp lại ngắt quãng (ghi nhớ sâu)' }],
    },
    {
      id: 't3-sp-3',
      partNumber: 1,
      questionNumber: 3,
      partLabel: 'Part 1 — Question 3',
      promptEn: 'Do you prefer sending text messages or making phone calls?',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'For everyday arrangements, I definitely prefer text messages because people can reply whenever they are free. However, if something is urgent or complicated, a quick two-minute phone call is much faster.',
      sampleB2:
        'It largely depends on urgency. Texting is ideal for routine coordination since it respects the other person’s focus and leaves a written record, whereas a brief phone call clears up complex misunderstandings far more efficiently.',
      usefulStructures: ['It largely depends on...', 'leaves a written record'],
      keyVocabulary: [{ word: 'clear up misunderstandings', meaningVi: 'giải tỏa hiểu lầm' }],
    },
  ],
  part2: [
    {
      id: 't3-sp-4',
      partNumber: 2,
      questionNumber: 4,
      partLabel: 'Part 2 — Question 1 (Describe)',
      promptEn: 'Describe this picture in detail.',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [{ id: 'home-office-tech', caption: 'A remote worker at a dual-monitor home office desk' }],
      sampleB1:
        'In this picture, I can see a person working from home at a tidy wooden desk. They are wearing blue headphones and sitting in a dark office chair facing two large computer screens. On the left monitor, there is a video call with four colleagues, while the right monitor shows coloured lines of computer code. There is a white coffee mug on the right side of the desk, a bright window on the left, and a small bookshelf with a green plant on the wall.',
      sampleB2:
        'This scene illustrates a modern remote-work setup inside a bright, well-organised home office. Seated in an ergonomic chair, a professional wearing over-ear headphones is multitasking across dual monitors: the left display shows a four-person team video conference, whereas the right screen displays colour-coded software code. Natural daylight streams through a large window on the left, complemented by a neat wall shelf holding books and a potted plant, creating a calm yet highly productive workspace.',
      usefulStructures: [
        'This scene illustrates a modern...',
        'Seated in..., the person is multitasking across...',
        'Natural daylight streams through..., creating a...',
      ],
      keyVocabulary: [
        { word: 'dual monitors', meaningVi: 'hai màn hình máy tính song song' },
        { word: 'ergonomic chair', meaningVi: 'ghế công thái học' },
      ],
    },
    {
      id: 't3-sp-5',
      partNumber: 2,
      questionNumber: 5,
      partLabel: 'Part 2 — Question 2 (Experience)',
      promptEn: 'Have you ever had a technical problem during an important online call or class?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [{ id: 'home-office-tech', caption: 'A remote worker at a dual-monitor home office desk' }],
      sampleB1:
        'Yes, last semester my home Wi-Fi suddenly stopped working five minutes before an online group presentation. I felt really panicked at first, but I quickly turned on my mobile hotspot and rejoined the call on time. Since then, I always keep my phone fully charged before important meetings.',
      sampleB2:
        'Unfortunately, yes. Right in the middle of a live project demonstration last year, my home broadband dropped out without warning. Although my heart raced for a moment, I immediately switched to my smartphone’s 4G hotspot and informed the panel via chat. That minor crisis taught me to always test a backup connection beforehand.',
      usefulStructures: ['Right in the middle of..., ... dropped out', 'That minor crisis taught me to...'],
      keyVocabulary: [{ word: 'mobile hotspot', meaningVi: 'điểm phát sóng Wi-Fi từ điện thoại' }],
    },
    {
      id: 't3-sp-6',
      partNumber: 2,
      questionNumber: 6,
      partLabel: 'Part 2 — Question 3 (Opinion)',
      promptEn: 'What makes a good workspace for studying or working at home?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [{ id: 'home-office-tech', caption: 'A remote worker at a dual-monitor home office desk' }],
      sampleB1:
        'A good home workspace needs plenty of natural light, a comfortable chair, and a quiet corner away from the television. Keeping the desk tidy with only a laptop, notebook, and water bottle also helps you concentrate much better.',
      sampleB2:
        'In my view, three elements are essential: proper ergonomics to protect your back and eyes, abundant natural lighting to stay alert, and clear separation from leisure spaces. Adding a small houseplant and minimising cable clutter also reduces visual stress during long workdays.',
      usefulStructures: ['In my view, three elements are essential...', 'minimising clutter reduces...'],
      keyVocabulary: [{ word: 'cable clutter', meaningVi: 'dây cáp bừa bộn' }],
    },
  ],
  part3: [
    {
      id: 't3-sp-7',
      partNumber: 3,
      questionNumber: 7,
      partLabel: 'Part 3 — Question 1 (Compare)',
      promptEn: 'Tell me what you see in these two pictures.',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'traditional-library', caption: 'Picture A: Studying with printed books in a library' },
        { id: 'online-learning-desk', caption: 'Picture B: Studying an online course with laptop & tablet' },
      ],
      sampleB1:
        'Both pictures show people studying, but they use completely different tools and environments. In the first picture, two students are sitting at a long wooden table in a traditional library filled with tall bookshelves and a classic green lamp, reading printed books together. In contrast, the second picture shows one student studying alone at a bright modern desk with headphones, watching a video lesson on a laptop alongside a tablet and sticky notes on the wall.',
      sampleB2:
        'Both illustrations depict focused learning, yet they contrast traditional print-based study with modern digital education. On the left, two learners sit beneath a classic green banker’s lamp in a warm, wood-panelled library surrounded by rows of physical volumes. On the right, a solo student wearing headphones follows an interactive video course on a laptop paired with a digital tablet and colourful wall notes, highlighting the flexibility of self-paced online study.',
      usefulStructures: [
        'Both illustrations depict..., yet they contrast...',
        'On the left..., whereas on the right...',
      ],
      keyVocabulary: [
        { word: 'self-paced', meaningVi: 'tự chủ tốc độ học' },
        { word: 'print-based', meaningVi: 'dựa trên sách in truyền thống' },
      ],
    },
    {
      id: 't3-sp-8',
      partNumber: 3,
      questionNumber: 8,
      partLabel: 'Part 3 — Question 2 (Opinion)',
      promptEn: 'Which way of studying works better for you, and why?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'traditional-library', caption: 'Picture A: Studying with printed books in a library' },
        { id: 'online-learning-desk', caption: 'Picture B: Studying an online course with laptop & tablet' },
      ],
      sampleB1:
        'I actually prefer a mix, though for technical subjects like programming, online learning on a laptop is much better because I can pause video tutorials and practise immediately. For reading long novels or preparing for exams, I still love the quiet atmosphere of a library.',
      sampleB2:
        'For practical skills such as coding or languages, the digital desk setup works far better because I can replay difficult explanations and search references instantly. Nevertheless, whenever I struggle with distractions at home, heading to a traditional library instantly puts me in a disciplined study mindset.',
      usefulStructures: ['For practical skills..., whereas whenever I struggle with...', 'puts me in a disciplined mindset'],
      keyVocabulary: [{ word: 'disciplined mindset', meaningVi: 'tâm thế kỷ luật' }],
    },
    {
      id: 't3-sp-9',
      partNumber: 3,
      questionNumber: 9,
      partLabel: 'Part 3 — Question 3 (Broader Issue)',
      promptEn: 'Do you think physical libraries will disappear in the future?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'traditional-library', caption: 'Picture A: Studying with printed books in a library' },
        { id: 'online-learning-desk', caption: 'Picture B: Studying an online course with laptop & tablet' },
      ],
      sampleB1:
        'No, I do not think physical libraries will disappear. Even though e-books are convenient, many students and elderly people rely on libraries for free Wi-Fi, quiet study tables, and community workshops.',
      sampleB2:
        'I strongly doubt physical libraries will vanish; rather, their role is evolving. Beyond lending printed books, modern libraries serve as inclusive civic hubs offering free high-speed internet, digital literacy classes, and quiet workspaces for anyone who cannot afford a private study room.',
      usefulStructures: ['I strongly doubt ... will vanish; rather, their role is evolving...', 'inclusive civic hubs'],
      keyVocabulary: [{ word: 'civic hub', meaningVi: 'trung tâm sinh hoạt cộng đồng' }],
    },
  ],
  part4: {
    id: 't3-sp-10',
    partNumber: 4,
    questionNumber: 10,
    partLabel: 'Part 4 — Long Turn (60s Prep + 120s Speak)',
    promptEn: 'Look at the three questions below. You have 1 minute to prepare and 2 minutes to answer all three.',
    prepSeconds: 60,
    speakSeconds: 120,
    subPrompts: [
      '1. Tell me about a new piece of technology or software you learned to use recently.',
      '2. Was it easy or difficult to learn at first, and how has it changed your daily routine?',
      '3. How can society help older generations feel more confident using modern technology?',
    ],
    sampleB1:
      'A few months ago, I learned how to use a digital note-taking and task-management app on my laptop and phone. At first, it felt quite complicated because there were dozens of templates, shortcuts, and settings, so I nearly gave up during the first week. However, after watching two short beginner videos, I created a simple dashboard for my university deadlines and daily study goals. Now it has completely changed my routine: I never forget assignments anymore and I spend much less time searching through messy paper notebooks. As for helping older generations, I think patience and clear design are the most important things. Community centres and libraries should run free, small-group workshops where young volunteers teach practical tasks like online banking or video calling step by step, and tech companies should design cleaner apps with larger text.',
    sampleB2:
      'Earlier this year, I decided to learn Git and cloud-based collaborative coding tools for a university software project. Honestly, the initial learning curve was steeper than I expected—command-line instructions felt intimidating, and I worried constantly about accidentally overwriting my teammates’ work. Once I practised on a small sample repository with a friend, everything clicked into place. Today, those tools have transformed my workflow by letting our team build features simultaneously from different cities without emailing confusing file versions back and forth. Turning to the broader question of digital inclusion, helping older generations gain confidence requires both empathetic education and better product design. On the community level, intergenerational workshops at local libraries—where students patiently coach seniors on avoiding online scams and booking medical appointments—make a huge difference. Simultaneously, software developers must stop treating accessibility as an afterthought and build simpler, voice-friendly interfaces that welcome users of every age.',
    usefulStructures: [
      'Honestly, the initial learning curve was steeper than I expected...',
      'Once I practised..., everything clicked into place.',
      'Turning to the broader question of..., this requires both X and Y.',
    ],
    keyVocabulary: [
      { word: 'learning curve', meaningVi: 'quá trình/độ khó khi mới học kỹ năng mới' },
      { word: 'click into place', meaningVi: 'bắt đầu hiểu rõ, thông suốt mọi thứ' },
      { word: 'digital inclusion', meaningVi: 'hòa nhập công nghệ số cho mọi đối tượng' },
    ],
  },
};

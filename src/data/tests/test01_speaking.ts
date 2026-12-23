import { SpeakingSectionData } from '../../types/aptis';

export const test01Speaking: SpeakingSectionData = {
  timeLimitSeconds: 12 * 60,
  instructions: [
    'The Speaking test has 4 parts and takes approximately 12 minutes.',
    'Before starting, you will test your microphone and see a live audio waveform.',
    'An examiner voice (en-GB) will read each question aloud, followed by a "Beep" sound indicating when to start speaking.',
    'Part 1 (3 personal questions): 30 seconds per question.',
    'Part 2 (1 picture + 3 questions): Describe the picture and answer 2 related questions — 45 seconds per question.',
    'Part 3 (2 pictures + 3 questions): Compare the two pictures and answer 2 related questions — 45 seconds per question.',
    'Part 4 (Long turn): 60 seconds to prepare notes on screen (Scratchpad) for 3 questions, followed by 120 seconds of continuous speaking.',
    'When the countdown reaches 00:00, your recording and transcript are saved automatically and the test advances to the next question.',
  ],

  // =========================================================================
  // PART 1: PERSONAL INFORMATION (3 QUESTIONS x 30 SECONDS)
  // =========================================================================
  part1: [
    {
      id: 'sp-p1-q1',
      partNumber: 1,
      questionNumber: 1,
      partLabel: 'Part 1 — Personal Information (Q1/3)',
      promptEn: 'Please tell me about your typical weekday morning.',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'On a typical weekday, I usually wake up around 6:30 a.m. After brushing my teeth and having a quick breakfast like bread and coffee, I check my schedule for the day. Then I ride my motorbike to university for my morning classes, which normally start at 7:30.',
      sampleB2:
        'My weekday mornings are fairly structured. I generally get up at 6:30, stretch for ten minutes, and make myself a strong cup of coffee alongside a light breakfast. Before heading out to university, I glance through my to-do list so I can stay focused throughout the morning.',
      usefulStructures: [
        'On a typical weekday, I usually...',
        'Before heading out, I make sure to...',
      ],
      keyVocabulary: [
        { word: 'fairly structured', meaningVi: 'khá có quy củ, theo lịch trình' },
        { word: 'glance through', meaningVi: 'xem lướt nhanh qua' },
      ],
    },
    {
      id: 'sp-p1-q2',
      partNumber: 1,
      questionNumber: 2,
      partLabel: 'Part 1 — Personal Information (Q2/3)',
      promptEn: 'What kind of music do you enjoy listening to, and when do you listen to it?',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'I really enjoy listening to pop and acoustic music because the melodies are very relaxing. I usually listen to music with my headphones when I am studying in the evening or travelling on the bus, as it helps me feel less stressed.',
      sampleB2:
        'I’m particularly fond of indie acoustic tracks and soft lo-fi playlists. I tend to put them on in the background whenever I’m coding or revising late at night, because instrumental music keeps me calm without distracting me from my work.',
      usefulStructures: [
        'I’m particularly fond of...',
        'I tend to put it on whenever...',
      ],
      keyVocabulary: [
        { word: 'instrumental music', meaningVi: 'nhạc không lời' },
        { word: 'in the background', meaningVi: 'mở nhạc nền nhẹ' },
      ],
    },
    {
      id: 'sp-p1-q3',
      partNumber: 1,
      questionNumber: 3,
      partLabel: 'Part 1 — Personal Information (Q3/3)',
      promptEn: 'Tell me about a favourite meal you like to eat with your family or friends.',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'My favourite meal to share with my family is hotpot on rainy weekends. We prepare fresh vegetables, beef, and noodles, and everyone cooks together at the table. It is delicious and gives us a great chance to talk and laugh.',
      sampleB2:
        'Whenever my family gathers on a rainy evening, nothing beats sharing a big pot of spicy beef hotpot. Everyone helps prepare fresh herbs and dipping sauces, and sitting around the steaming pot creates a warm, lively atmosphere where we can properly catch up.',
      usefulStructures: [
        'Nothing beats sharing...',
        'It creates a warm atmosphere where we can...',
      ],
      keyVocabulary: [
        { word: 'catch up', meaningVi: 'trò chuyện, hỏi thăm tình hình nhau' },
      ],
    },
  ],

  // =========================================================================
  // PART 2: DESCRIBE A PICTURE + 2 QUESTIONS (3 QUESTIONS x 45 SECONDS)
  // =========================================================================
  part2: [
    {
      id: 'sp-p2-q1',
      partNumber: 2,
      questionNumber: 4,
      partLabel: 'Part 2 — Picture Description (Q1/3)',
      promptEn: 'Describe this picture in as much detail as you can.',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        {
          id: 'cafe-remote-work',
          caption: 'Scene: Working in a modern city café',
        },
      ],
      sampleB1:
        'In this picture, I can see a young woman working on her laptop inside a bright, modern café. She is wearing a dark blue sweater and headphones, and she looks very focused. On the wooden table in front of her, there is a hot cup of coffee, a yellow notebook, a pen, and a smartphone. Behind her, two friends are sitting by a large window chatting happily, while a barista is working behind the coffee counter on the right. The café looks very cosy and welcoming.',
      sampleB2:
        'This illustration depicts a lively yet comfortable modern café on a sunny day. In the foreground, a young woman wearing over-ear headphones and a navy jumper is concentrating intently on her silver laptop. Beside her computer sit a steaming cup of cappuccino, a notebook, and her mobile phone. In the background on the left, two customers are catching up beside a wide window overlooking green trees, while on the right a barista stands behind a pastry display and espresso machine. Overall, it captures a relaxed remote-working atmosphere.',
      usefulStructures: [
        'In the foreground, I can see...',
        'In the background on the left/right...',
        'Overall, the scene creates a ... atmosphere.',
      ],
      keyVocabulary: [
        { word: 'concentrating intently', meaningVi: 'tập trung cao độ' },
        { word: 'overlooking', meaningVi: 'nhìn ra (cảnh quan)' },
      ],
    },
    {
      id: 'sp-p2-q2',
      partNumber: 2,
      questionNumber: 5,
      partLabel: 'Part 2 — Picture Opinion (Q2/3)',
      promptEn: 'Do you think cafés are a good place to study or work? Why or why not?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        {
          id: 'cafe-remote-work',
          caption: 'Scene: Working in a modern city café',
        },
      ],
      sampleB1:
        'I think cafés can be a very good place to study or work, especially if you feel bored at home. The light background noise and the smell of coffee often help me stay awake and creative. However, if a café is too crowded or loud, it is hard to focus, and you also have to spend money on drinks. So I prefer cafés for short tasks rather than exam revision.',
      sampleB2:
        'For me, cafés are ideal for moderate, creative work such as brainstorming or answering emails. Changing scenery breaks the monotony of sitting in a bedroom, and gentle ambient chatter can actually boost productivity. That said, cafés are far less suitable for confidential video calls or intense exam study, because unreliable Wi-Fi and noisy customers can easily break your concentration.',
      usefulStructures: [
        'For me, cafés are ideal for..., whereas...',
        'That said, they are less suitable when...',
      ],
      keyVocabulary: [
        { word: 'ambient chatter', meaningVi: 'tiếng trò chuyện râm ran xung quanh' },
        { word: 'break the monotony', meaningVi: 'phá vỡ sự đơn điệu' },
      ],
    },
    {
      id: 'sp-p2-q3',
      partNumber: 2,
      questionNumber: 6,
      partLabel: 'Part 2 — Picture Reflection (Q3/3)',
      promptEn: 'Why do you think working remotely has become so popular in recent years?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        {
          id: 'cafe-remote-work',
          caption: 'Scene: Working in a modern city café',
        },
      ],
      sampleB1:
        'Working remotely has become very popular mainly because technology like fast internet and video calls makes it easy to stay connected anywhere. People also save a lot of time and money because they do not need to commute in heavy traffic every morning. As a result, many workers enjoy a much better work-life balance.',
      sampleB2:
        'There are two main drivers behind the rise of remote work. Firstly, cloud-based tools and high-speed internet mean many office roles no longer depend on a physical desk. Secondly, employees increasingly value flexibility—eliminating a stressful daily commute frees up hours for exercise, family, and personal hobbies, while companies can also cut down on expensive office rent.',
      usefulStructures: [
        'There are two main drivers behind...',
        'Firstly,... Secondly,...',
      ],
      keyVocabulary: [
        { word: 'work-life balance', meaningVi: 'sự cân bằng công việc và cuộc sống' },
        { word: 'cut down on', meaningVi: 'cắt giảm (chi phí)' },
      ],
    },
  ],

  // =========================================================================
  // PART 3: COMPARE TWO PICTURES + 2 QUESTIONS (3 QUESTIONS x 45 SECONDS)
  // =========================================================================
  part3: [
    {
      id: 'sp-p3-q1',
      partNumber: 3,
      questionNumber: 7,
      partLabel: 'Part 3 — Compare Two Pictures (Q1/3)',
      promptEn: 'Tell me what you see in these two pictures and compare them.',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'mountain-hiking', caption: 'Picture A: Mountain hiking & camping' },
        { id: 'beach-vacation', caption: 'Picture B: Relaxing beach holiday' },
      ],
      sampleB1:
        'Both pictures show people enjoying outdoor holidays in sunny weather, but the activities are completely different. In the first picture, two hikers with large backpacks and trekking poles are walking up a green mountain trail near snow-capped peaks and a camping tent. In contrast, the second picture shows people relaxing on a sandy beach under colourful umbrellas, reading books, swimming, and watching a sailboat. The mountain trip looks active and adventurous, while the beach looks peaceful and effortless.',
      sampleB2:
        'Both scenes portray people taking a break in nature under clear blue skies, yet they represent two contrasting styles of travel. On the left, two hikers equipped with backpacks and walking sticks are trekking along a steep mountain path, surrounded by pine trees and a campsite—suggesting physical challenge and adventure. Conversely, the beach scene on the right highlights pure relaxation, with holidaymakers lounging under striped umbrellas, reading, and swimming in calm water.',
      usefulStructures: [
        'Both pictures show..., yet they differ sharply in...',
        'On the left..., whereas / conversely on the right...',
      ],
      keyVocabulary: [
        { word: 'contrasting styles', meaningVi: 'hai phong cách đối lập' },
        { word: 'snow-capped peaks', meaningVi: 'những đỉnh núi phủ tuyết' },
      ],
    },
    {
      id: 'sp-p3-q2',
      partNumber: 3,
      questionNumber: 8,
      partLabel: 'Part 3 — Preference & Reasons (Q2/3)',
      promptEn: 'Which of these two holidays would you prefer to go on, and why?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'mountain-hiking', caption: 'Picture A: Mountain hiking & camping' },
        { id: 'beach-vacation', caption: 'Picture B: Relaxing beach holiday' },
      ],
      sampleB1:
        'Personally, I would prefer the mountain hiking holiday. Although lying on a beach sounds nice for one day, I get bored quite easily if I just sit still. Hiking in the mountains keeps me active, lets me breathe fresh cool air, and gives me a wonderful feeling of achievement when I reach the top.',
      sampleB2:
        'If I had to choose, I would definitely opt for the mountain trekking trip. While a beach resort is tempting after an exhausting exam period, I find active holidays far more rewarding. Walking through pine forests, breathing crisp mountain air, and camping under the stars leaves me feeling genuinely recharged and proud of conquering a physical challenge.',
      usefulStructures: [
        'If I had to choose, I would definitely opt for...',
        'While ... is tempting, I find ... far more rewarding.',
      ],
      keyVocabulary: [
        { word: 'opt for', meaningVi: 'lựa chọn' },
        { word: 'genuinely recharged', meaningVi: 'thực sự được nạp lại năng lượng' },
      ],
    },
    {
      id: 'sp-p3-q3',
      partNumber: 3,
      questionNumber: 9,
      partLabel: 'Part 3 — Wider Discussion (Q3/3)',
      promptEn: 'Why is it important for people to spend time in natural environments?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'mountain-hiking', caption: 'Picture A: Mountain hiking & camping' },
        { id: 'beach-vacation', caption: 'Picture B: Relaxing beach holiday' },
      ],
      sampleB1:
        'I believe spending time in nature is essential for both physical and mental health. Most of us spend hours every day looking at phones and computers in noisy cities. Going to the mountains or the sea helps reduce stress, improves our mood, and reminds us why we need to protect the environment.',
      sampleB2:
        'Spending time outdoors is vital for our overall wellbeing. Modern urban life keeps us glued to screens and surrounded by constant noise, which gradually drains our energy. Immersing ourselves in natural landscapes—whether forests or coastlines—lowers stress levels, encourages physical exercise, and fosters a deeper appreciation for protecting our planet.',
      usefulStructures: [
        'Spending time outdoors is vital for...',
        'Immersing ourselves in natural landscapes helps...',
      ],
      keyVocabulary: [
        { word: 'glued to screens', meaningVi: 'dán mắt vào màn hình' },
        { word: 'wellbeing', meaningVi: 'sức khỏe thể chất & tinh thần' },
      ],
    },
  ],

  // =========================================================================
  // PART 4: LONG TURN (60s PREP WITH SCRATCHPAD + 120s SPEAKING FOR 3 QUESTIONS)
  // =========================================================================
  part4: {
    id: 'sp-p4-long',
    partNumber: 4,
    questionNumber: 10,
    partLabel: 'Part 4 — Long Turn (60s Prep + 120s Speak)',
    promptEn:
      'You have 1 minute to prepare notes for all three questions below, and then 2 minutes to speak continuously.',
    prepSeconds: 60,
    speakSeconds: 120,
    subPrompts: [
      '1. Tell me about a time when you had to learn a difficult new skill.',
      '2. How did you feel while you were learning it?',
      '3. Why is it important for adults to keep learning new skills throughout their lives?',
    ],
    sampleB1:
      'About a year ago, I decided to learn computer programming from scratch when I started university. At first, I found it extremely difficult because the logic and error messages looked like a completely foreign language to me. During the first few weeks, I often felt frustrated and even thought about giving up whenever my code refused to run. However, I started practising for one hour every evening, watching online tutorials, and asking classmates for help. Gradually, things began to make sense, and when I built my first working web application, I felt really proud and confident. Looking at the bigger picture, I think it is very important for adults to keep learning new skills throughout their lives. First, technology and the job market change rapidly, so updating our knowledge helps us stay competitive at work. Second, learning something new—whether a language, cooking, or a digital tool—keeps our brains active and makes everyday life much more interesting and fulfilling.',
    sampleB2:
      'A memorable time when I had to master a challenging new skill was when I began learning web development during my first year at university. Initially, writing code and debugging errors felt overwhelming, as even a single missing semicolon could break an entire programme. Honestly, there were moments when I felt discouraged and doubted whether I had the patience for it. What turned things around was breaking big projects into small daily milestones and celebrating tiny breakthroughs. By the time I launched my first interactive website, that early frustration had transformed into genuine excitement and pride. Speaking more broadly, lifelong learning is indispensable for adults today. In an era of rapid automation and artificial intelligence, relying solely on what we studied in our twenties is no longer enough to maintain career security. Beyond professional advantages, acquiring new skills stimulates cognitive health, broadens our social circles, and builds resilience—reminding us that growth does not stop at any age.',
    usefulStructures: [
      'A memorable time when I had to master... was...',
      'Initially, I felt overwhelmed, but what turned things around was...',
      'Speaking more broadly / Looking at the bigger picture...',
    ],
    keyVocabulary: [
      { word: 'lifelong learning', meaningVi: 'học tập suốt đời' },
      { word: 'indispensable', meaningVi: 'không thể thiếu' },
      { word: 'tiny breakthroughs', meaningVi: 'những bước đột phá nhỏ' },
    ],
  },
};

import { SpeakingSectionData } from '../../types/aptis';

export const test02Speaking: SpeakingSectionData = {
  timeLimitSeconds: 12 * 60,
  instructions: [
    'The Speaking test takes about 12 minutes and consists of 4 parts with automatic timers.',
    'Part 1 (3 questions): Personal questions — 30 seconds per answer.',
    'Part 2 (3 questions): Describe 1 nature photography picture and answer 2 related questions — 45 seconds each.',
    'Part 3 (3 questions): Compare 2 transport pictures (bicycle lane vs. traffic jam) and answer 2 follow-up questions — 45 seconds each.',
    'Part 4 (1 long turn): 60 seconds preparation with Scratchpad + 120 seconds continuous speaking for 3 questions.',
  ],
  part1: [
    {
      id: 't2-sp-1',
      partNumber: 1,
      questionNumber: 1,
      partLabel: 'Part 1 — Question 1',
      promptEn: 'Please tell me about the parks or green spaces near where you live.',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'There is a lovely riverside park about ten minutes on foot from my house. It has tall shady trees, a walking path, and lots of colourful flowers. I often go there in the late afternoon to relax and take photos.',
      sampleB2:
        'I am fortunate to live just a short cycle away from a spacious riverside park lined with mature trees and lotus ponds. Early in the morning it is peaceful and full of birdsong, making it my favourite spot to unwind before starting work.',
      usefulStructures: ['I am fortunate to live near...', 'It is lined with...', 'my favourite spot to unwind'],
      keyVocabulary: [{ word: 'unwind', meaningVi: 'thư giãn, xả hơi' }],
    },
    {
      id: 't2-sp-2',
      partNumber: 1,
      questionNumber: 2,
      partLabel: 'Part 1 — Question 2',
      promptEn: 'What kind of photos do you enjoy taking on your phone or camera?',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'I mostly like taking pictures of landscapes, sunsets, and street food when I travel with my friends. Taking photos helps me remember happy moments, and I sometimes share my favourite ones with my family.',
      sampleB2:
        'I am particularly drawn to candid street scenes and golden-hour landscapes. Rather than posed selfies, I prefer capturing everyday details—like sunlight reflecting on wet pavements or vibrant market stalls—because they tell a much richer story.',
      usefulStructures: ['I am particularly drawn to...', 'Rather than..., I prefer...'],
      keyVocabulary: [{ word: 'candid', meaningVi: 'tự nhiên, chụp khoảnh khắc không sắp đặt' }],
    },
    {
      id: 't2-sp-3',
      partNumber: 1,
      questionNumber: 3,
      partLabel: 'Part 1 — Question 3',
      promptEn: 'What simple things do you do to help protect the environment?',
      prepSeconds: 0,
      speakSeconds: 30,
      sampleB1:
        'I always carry a reusable water bottle and a cloth shopping bag so I do not use plastic bags. At home, I switch off the lights when I leave a room and separate plastic bottles from food waste.',
      sampleB2:
        'I focus on cutting down single-use plastics by bringing my own stainless-steel bottle and canvas tote wherever I go. I also rely on public buses or cycling for short errands and try to buy seasonal produce from local markets.',
      usefulStructures: ['I focus on cutting down...', 'rely on ... for short errands'],
      keyVocabulary: [{ word: 'seasonal produce', meaningVi: 'nông sản theo mùa' }],
    },
  ],
  part2: [
    {
      id: 't2-sp-4',
      partNumber: 2,
      questionNumber: 4,
      partLabel: 'Part 2 — Question 1 (Describe)',
      promptEn: 'Describe this picture in detail.',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [{ id: 'park-photography', caption: 'A nature photographer in a sunny botanical park' }],
      sampleB1:
        'In this picture, I can see a man taking photographs in a bright, sunny park. He is wearing a green jacket, dark trousers, a cap, and a brown backpack. His camera is mounted on a tripod, and he is aiming a long lens towards two small birds sitting on a tree branch. In the background, there is a calm blue lake, green hills, and colourful flower bushes along a stone path. The atmosphere looks very peaceful.',
      sampleB2:
        'This illustration depicts an outdoor wildlife photographer working patiently in a sunlit botanical park. Positioned on the left beside a winding stone pathway, he wears a teal jacket, cap, and hiking rucksack while adjusting a telephoto camera mounted on a sturdy tripod. He appears to be focusing on two brightly coloured birds perched on an overhanging branch to the right. Behind them lies a serene pond framed by lush lawns and blooming flowerbeds, conveying a calm, unhurried connection with nature.',
      usefulStructures: [
        'This illustration depicts...',
        'Positioned on the left..., he appears to be...',
        'Behind them lies... conveying a calm atmosphere',
      ],
      keyVocabulary: [
        { word: 'perched on a branch', meaningVi: 'đậu trên cành cây' },
        { word: 'telephoto lens', meaningVi: 'ống kính chụp xa (tele)' },
      ],
    },
    {
      id: 't2-sp-5',
      partNumber: 2,
      questionNumber: 5,
      partLabel: 'Part 2 — Question 2 (Experience)',
      promptEn: 'Tell me about a memorable photograph you took or saw recently.',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [{ id: 'park-photography', caption: 'A nature photographer in a sunny botanical park' }],
      sampleB1:
        'Last month I visited the coast with my cousin and took a photo of fishermen pulling in their boats just as the sun rose. The sky turned pink and orange, and everyone looked so energetic. I printed it out and put it on my desk.',
      sampleB2:
        'A couple of months ago, while visiting a wetland reserve at dawn, I managed to capture a flock of white herons taking flight through golden mist. What made the shot memorable was the patience required—I had waited quietly for forty minutes before the lighting aligned perfectly.',
      usefulStructures: ['What made the shot memorable was...', 'I managed to capture...'],
      keyVocabulary: [{ word: 'take flight', meaningVi: 'cất cánh bay lên' }],
    },
    {
      id: 't2-sp-6',
      partNumber: 2,
      questionNumber: 6,
      partLabel: 'Part 2 — Question 3 (Opinion)',
      promptEn: 'Why do you think nature photography has become so popular today?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [{ id: 'park-photography', caption: 'A nature photographer in a sunny botanical park' }],
      sampleB1:
        'I think nature photography is popular because almost everyone has a good camera on their phone now. Also, people spend a lot of time indoors looking at screens, so going outside to photograph trees and animals is a great way to relax.',
      sampleB2:
        'There are two main drivers behind its popularity. Firstly, affordable digital cameras and smartphones have lowered the barrier for beginners. Secondly, urban residents increasingly crave a break from stressful screen-heavy routines, and searching for wildlife encourages mindfulness and environmental awareness.',
      usefulStructures: ['There are two main drivers behind...', 'have lowered the barrier for...'],
      keyVocabulary: [{ word: 'mindfulness', meaningVi: 'sự chánh niệm, tập trung vào hiện tại' }],
    },
  ],
  part3: [
    {
      id: 't2-sp-7',
      partNumber: 3,
      questionNumber: 7,
      partLabel: 'Part 3 — Question 1 (Compare)',
      promptEn: 'Tell me what you see in these two pictures.',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'bicycle-commute', caption: 'Picture A: Cycling on a green bike lane' },
        { id: 'city-traffic', caption: 'Picture B: Heavy urban traffic jam' },
      ],
      sampleB1:
        'Both pictures show people travelling in a city, but the experiences look completely different. In the first picture, two cyclists are riding smoothly along a wide green bicycle lane surrounded by trees under a bright blue sky. In contrast, the second picture shows dozens of cars stuck in a heavy traffic jam at a red light, with grey smog and exhaust fumes in the air. Cycling looks much healthier and less stressful.',
      sampleB2:
        'These two scenes present a striking contrast between sustainable and car-dependent urban commuting. On the left, helmeted cyclists glide effortlessly along a dedicated tree-lined green lane beneath clear skies, suggesting fresh air and active mobility. Conversely, the right-hand image depicts bumper-to-bumper cars stalled at a red signal amidst grey smog and exhaust fumes, highlighting the frustration and air pollution caused by rush-hour congestion.',
      usefulStructures: [
        'These two scenes present a striking contrast between...',
        'On the left..., whereas conversely the right-hand image depicts...',
      ],
      keyVocabulary: [
        { word: 'bumper-to-bumper', meaningVi: 'xe nối đuôi sát nhau kẹt cứng' },
        { word: 'exhaust fumes', meaningVi: 'khí thải xe cộ' },
      ],
    },
    {
      id: 't2-sp-8',
      partNumber: 3,
      questionNumber: 8,
      partLabel: 'Part 3 — Question 2 (Opinion)',
      promptEn: 'Which way of travelling to work or school would you prefer, and why?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'bicycle-commute', caption: 'Picture A: Cycling on a green bike lane' },
        { id: 'city-traffic', caption: 'Picture B: Heavy urban traffic jam' },
      ],
      sampleB1:
        'If there were safe bicycle lanes like in the first picture, I would definitely prefer cycling. It saves money on petrol, gives me daily exercise, and I would not waste time sitting angrily in traffic jams.',
      sampleB2:
        'Provided safe, separated bike lanes are available, I would unquestionably choose cycling. It combines daily cardiovascular exercise with zero fuel costs and predictable arrival times—though during heavy storms, reliable electric buses would still be a helpful backup.',
      usefulStructures: ['Provided ... are available, I would unquestionably choose...', 'predictable arrival times'],
      keyVocabulary: [{ word: 'cardiovascular exercise', meaningVi: 'bài tập tốt cho tim mạch' }],
    },
    {
      id: 't2-sp-9',
      partNumber: 3,
      questionNumber: 9,
      partLabel: 'Part 3 — Question 3 (Broader Issue)',
      promptEn: 'What can governments do to encourage more people to use green transport?',
      prepSeconds: 0,
      speakSeconds: 45,
      scenes: [
        { id: 'bicycle-commute', caption: 'Picture A: Cycling on a green bike lane' },
        { id: 'city-traffic', caption: 'Picture B: Heavy urban traffic jam' },
      ],
      sampleB1:
        'Governments should build safer cycling paths separated from cars and make buses and trains cheaper and more punctual. They could also provide secure bike parking near stations so commuters feel confident leaving their bicycles.',
      sampleB2:
        'Authorities need a mix of incentives and infrastructure. Investing in protected cycling networks, affordable electric public transit, and shaded pedestrian walkways makes green travel genuinely convenient, while congestion charges in city centres can discourage unnecessary private car journeys.',
      usefulStructures: ['Authorities need a mix of incentives and infrastructure...', 'discourage unnecessary ...'],
      keyVocabulary: [{ word: 'congestion charge', meaningVi: 'phí chống ùn tắc giao thông' }],
    },
  ],
  part4: {
    id: 't2-sp-10',
    partNumber: 4,
    questionNumber: 10,
    partLabel: 'Part 4 — Long Turn (60s Prep + 120s Speak)',
    promptEn: 'Look at the three questions below. You have 1 minute to prepare and 2 minutes to answer all three.',
    prepSeconds: 60,
    speakSeconds: 120,
    subPrompts: [
      '1. Tell me about a time when you visited a natural place that impressed you.',
      '2. How did you feel during that visit, and what did you notice about how visitors treated the environment?',
      '3. Why is it important to balance tourism development with protecting nature?',
    ],
    sampleB1:
      'Last summer I travelled with my university friends to a national park in the mountains. We woke up early to walk along a wooden trail through an ancient forest and reached a clear waterfall. I felt completely refreshed and amazed by the fresh air and quiet atmosphere. However, I noticed a few plastic bottles left near the picnic benches, which made me quite sad, even though most tourists followed the rules and carried their rubbish home. In my opinion, balancing tourism with nature protection is essential because local people need income from visitors, yet if beaches and forests are damaged by litter and overcrowding, tourists will eventually stop coming. Therefore, strict rules and clear education signs are needed everywhere.',
    sampleB2:
      'A couple of years ago, I spent three days exploring a coastal biosphere reserve known for its mangrove forests and quiet lagoons. Gliding through the narrow waterways by wooden kayak at sunrise was genuinely awe-inspiring; I felt a deep sense of calm that is almost impossible to find in a noisy city. While most visitors respected the wildlife and kept their voices low, I did notice a handful of speedboats travelling too close to nesting birds, which highlighted how fragile these habitats really are. Striking a balance between tourism and conservation is vital for two interconnected reasons. Economically, sustainable tourism provides steady livelihoods for rural communities, giving them a strong incentive to protect local forests rather than clear them. Ecologically, once a reef or wetland is destroyed by uncontrolled construction, it can take decades to recover—if it recovers at all. Capping daily visitor numbers and reinvesting ticket revenue into conservation seems the wisest path forward.',
    usefulStructures: [
      'What struck me most was...',
      'Striking a balance between X and Y is vital for two interconnected reasons...',
      'Economically..., while ecologically...',
    ],
    keyVocabulary: [
      { word: 'biosphere reserve', meaningVi: 'khu dự trữ sinh quyển' },
      { word: 'livelihood', meaningVi: 'sinh kế, kế sinh nhai' },
      { word: 'cap visitor numbers', meaningVi: 'giới hạn số lượng du khách' },
    ],
  },
};

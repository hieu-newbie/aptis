import { ListeningSectionData } from '../../types/aptis';

export const test02Listening: ListeningSectionData = {
  timeLimitSeconds: 40 * 60,
  totalTasks: 17,
  totalItems: 25,
  instructions: [
    'The Listening test has four parts (17 audio recordings, 25 scored questions) and lasts 40 minutes.',
    'In Exam Mode, each recording can be played a maximum of TWO times, just like the real British Council computer-based test.',
    'In Practice Mode, you can replay audio as many times as you like and view the full English transcript with Vietnamese translation after answering.',
    'Part 1: 13 short dialogues or voice messages (A, B, or C).',
    'Part 2: 4 speakers discussing the same topic — match each speaker (A–D) to one of 6 statements.',
    'Part 3: 1 dialogue between a Man and a Woman — decide who holds each of the 4 opinions (Man, Woman, or Both).',
    'Part 4: 2 longer monologues — answer 2 multiple-choice questions for each.',
  ],
  part1: [
    {
      id: 't2-l1-01',
      number: 1,
      contextTitle: 'Voicemail — Train Departure Platform',
      questionText: 'Which platform will the eco-express train to Lake District leave from?',
      script: [
        {
          speaker: 'Station Announcer',
          gender: 'female',
          textEn:
            'Attention passengers. The 9:15 electric service to Windermere was originally scheduled for platform four, but due to track maintenance it will now depart from platform seven. Please do not go to platform two, which is for local stops only.',
          textVi:
            'Xin lưu ý hành khách. Chuyến tàu điện 9:15 đi Windermere ban đầu dự kiến ở sân ga số 4, nhưng do bảo trì đường ray nên giờ sẽ khởi hành từ sân ga số 7. Vui lòng không sang sân ga số 2 vì đó chỉ là tàu địa phương.',
        },
      ],
      options: { A: 'Platform 2', B: 'Platform 4', C: 'Platform 7' },
      correctAnswer: 'C',
      explanationVi: 'Thông báo đính chính rằng do bảo trì đường ray, tàu sẽ khởi hành từ sân ga số 7 ("now depart from platform seven").',
      keyVocabulary: [{ word: 'track maintenance', meaningVi: 'bảo trì đường ray' }],
    },
    {
      id: 't2-l1-02',
      number: 2,
      contextTitle: 'Dialogue — Choosing a Camera Lens',
      questionText: 'Which lens does the woman decide to buy today?',
      script: [
        {
          speaker: 'Shop Assistant',
          gender: 'male',
          textEn: 'Are you looking for the wide-angle lens for landscapes or the heavy zoom lens for wildlife?',
          textVi: 'Chị đang tìm ống kính góc rộng cho ảnh phong cảnh hay ống zoom lớn để chụp động vật hoang dã ạ?',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn:
            'I already own a wide-angle one, and the big zoom is slightly over my budget. Let’s go with the compact 50-millimetre portrait lens instead.',
          textVi:
            'Tôi có sẵn ống góc rộng rồi, còn ống zoom lớn thì hơi vượt ngân sách. Vậy tôi lấy ống kính chân dung 50mm nhỏ gọn vậy.',
        },
      ],
      options: { A: 'A wide-angle landscape lens', B: 'A compact portrait lens', C: 'A heavy wildlife zoom lens' },
      correctAnswer: 'B',
      explanationVi: 'Người phụ nữ chọn ống kính chân dung 50mm nhỏ gọn ("compact 50-millimetre portrait lens").',
      keyVocabulary: [{ word: 'over my budget', meaningVi: 'vượt quá ngân sách' }],
    },
    {
      id: 't2-l1-03',
      number: 3,
      contextTitle: 'Voicemail — Recycling Collection Day',
      questionText: 'When will the green garden waste bins be collected this week?',
      script: [
        {
          speaker: 'Council Officer',
          gender: 'male',
          textEn:
            'Hello, this is a reminder from Riverside Council. Because Monday was a public holiday, all recycling and green garden waste collections have been moved forward by one day. Your usual Wednesday pickup will take place on Thursday morning instead.',
          textVi:
            'Xin chào, đây là lời nhắc từ Hội đồng Riverside. Vì thứ Hai là ngày lễ, toàn bộ lịch thu gom rác tái chế và rác vườn xanh bị lùi một ngày. Lịch thứ Tư thường lệ của bạn sẽ chuyển sang sáng thứ Năm.',
        },
      ],
      options: { A: 'Monday morning', B: 'Wednesday morning', C: 'Thursday morning' },
      correctAnswer: 'C',
      explanationVi: 'Lịch thu gom bị dời sang sáng thứ Năm ("take place on Thursday morning instead").',
      keyVocabulary: [{ word: 'public holiday', meaningVi: 'ngày lễ quốc gia' }],
    },
    {
      id: 't2-l1-04',
      number: 4,
      contextTitle: 'Dialogue — Packing for a Camping Trip',
      questionText: 'What did the man forget to pack?',
      script: [
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'Did you remember the reusable mugs and the solar lantern?',
          textVi: 'Anh có nhớ mang cốc tái sử dụng và đèn lồng năng lượng mặt trời không?',
        },
        {
          speaker: 'Man',
          gender: 'male',
          textEn:
            'Both are in the blue rucksack. Oh wait — I left the spare camera batteries charging on the kitchen counter!',
          textVi:
            'Cả hai đều trong balo xanh rồi. Ồ khoan — anh để quên mấy viên pin máy ảnh dự phòng đang sạc trên bàn bếp mất rồi!',
        },
      ],
      options: { A: 'Spare camera batteries', B: 'A solar lantern', C: 'Reusable mugs' },
      correctAnswer: 'A',
      explanationVi: 'Người đàn ông nói để quên pin máy ảnh dự phòng trên bàn bếp ("left the spare camera batteries").',
      keyVocabulary: [{ word: 'solar lantern', meaningVi: 'đèn lồng năng lượng mặt trời' }],
    },
    {
      id: 't2-l1-05',
      number: 5,
      contextTitle: 'Announcement — Botanical Garden Workshop',
      questionText: 'Where is the afternoon flower photography session being held?',
      script: [
        {
          speaker: 'Guide',
          gender: 'female',
          textEn:
            'Due to light showers expected at two o’clock, our macro photography workshop will move from the rose garden into the glass conservatory. Please leave wet umbrellas outside the visitor café.',
          textVi:
            'Do dự báo có mưa rào nhẹ lúc 2 giờ, buổi thực hành chụp ảnh cận cảnh sẽ chuyển từ vườn hoa hồng vào trong nhà kính. Vui lòng để ô ướt bên ngoài quán cà phê du khách.',
        },
      ],
      options: { A: 'In the rose garden', B: 'Inside the glass conservatory', C: 'At the visitor café' },
      correctAnswer: 'B',
      explanationVi: 'Buổi học chuyển vào trong nhà kính ("into the glass conservatory") vì trời sắp có mưa nhẹ.',
      keyVocabulary: [{ word: 'conservatory', meaningVi: 'nhà kính trồng cây' }],
    },
    {
      id: 't2-l1-06',
      number: 6,
      contextTitle: 'Dialogue — Booking an Eco-Hotel',
      questionText: 'Why does the guest prefer the second hotel?',
      script: [
        {
          speaker: 'Travel Agent',
          gender: 'male',
          textEn: 'Pine Valley Lodge has a heated swimming pool, whereas Harbour Eco-Inn is right beside the cycle path and offers free bike hire.',
          textVi: 'Pine Valley Lodge có bể bơi nước nóng, còn Harbour Eco-Inn nằm ngay cạnh đường xe đạp và cho mượn xe đạp miễn phí.',
        },
        {
          speaker: 'Guest',
          gender: 'female',
          textEn: 'I rarely swim on holidays, so having free bicycles right outside the door sounds ideal.',
          textVi: 'Tôi hiếm khi bơi khi đi du lịch, nên có xe đạp miễn phí ngay trước cửa nghe thật lý tưởng.',
        },
      ],
      options: {
        A: 'It has a heated swimming pool',
        B: 'It provides free bicycle rental',
        C: 'It is cheaper per night',
      },
      correctAnswer: 'B',
      explanationVi: 'Vị khách chọn khách sạn thứ hai vì có xe đạp miễn phí ("free bicycles right outside the door").',
      keyVocabulary: [{ word: 'bike hire', meaningVi: 'thuê xe đạp (Anh-Anh)' }],
    },
    {
      id: 't2-l1-07',
      number: 7,
      contextTitle: 'Voicemail — Photography Exhibition Ticket',
      questionText: 'How much does a student ticket cost on weekdays?',
      script: [
        {
          speaker: 'Gallery Recording',
          gender: 'female',
          textEn:
            'Thank you for calling the City Nature Gallery. Standard adult admission is twelve pounds. Students with a valid card pay eight pounds on weekends, or just five pounds from Tuesday to Friday.',
          textVi:
            'Cảm ơn đã gọi đến Phòng trưng bày Thiên nhiên Thành phố. Vé người lớn là 12 bảng. Sinh viên có thẻ hợp lệ trả 8 bảng vào cuối tuần, hoặc chỉ 5 bảng từ thứ Ba đến thứ Sáu.',
        },
      ],
      options: { A: '£5', B: '£8', C: '£12' },
      correctAnswer: 'A',
      explanationVi: 'Giá vé sinh viên các ngày trong tuần (thứ Ba đến thứ Sáu) là 5 bảng ("just five pounds from Tuesday to Friday").',
      keyVocabulary: [{ word: 'admission', meaningVi: 'vé vào cửa' }],
    },
    {
      id: 't2-l1-08',
      number: 8,
      contextTitle: 'Dialogue — Commuting Change',
      questionText: 'How does Sam travel to work nowadays?',
      script: [
        {
          speaker: 'Colleague',
          gender: 'female',
          textEn: 'Are you still driving your hatchback in the morning rush hour, Sam?',
          textVi: 'Cậu vẫn lái chiếc xe hatchback vào giờ cao điểm buổi sáng à, Sam?',
        },
        {
          speaker: 'Sam',
          gender: 'male',
          textEn:
            'Not anymore. I tried taking the bus for a month, but it was too slow. Now I ride an electric scooter along the riverside path.',
          textVi:
            'Không còn nữa. Mình thử đi xe buýt một tháng nhưng chậm quá. Giờ mình chạy xe điện scooter dọc lối đi ven sông.',
        },
      ],
      options: { A: 'By car', B: 'By bus', C: 'By electric scooter' },
      correctAnswer: 'C',
      explanationVi: 'Hiện tại Sam đi làm bằng xe điện scooter ("Now I ride an electric scooter").',
      keyVocabulary: [{ word: 'rush hour', meaningVi: 'giờ cao điểm' }],
    },
    {
      id: 't2-l1-09',
      number: 9,
      contextTitle: 'Voicemail — Beach Clean-up Meeting Time',
      questionText: 'What time should volunteers arrive at the beach car park?',
      script: [
        {
          speaker: 'Organiser',
          gender: 'male',
          textEn:
            'Hi team, the tide goes out earlier than we thought tomorrow. Our clean-up starts at nine o’clock sharp, so please get to the beach car park by eight thirty to collect your litter pickers and high-visibility vests.',
          textVi:
            'Chào cả đội, ngày mai thủy triều rút sớm hơn dự kiến. Buổi dọn rác bắt đầu đúng 9 giờ, nên mọi người vui lòng có mặt ở bãi đỗ xe bãi biển trước 8 giờ 30 để nhận kẹp gắp rác và áo phản quang.',
        },
      ],
      options: { A: '8:00 a.m.', B: '8:30 a.m.', C: '9:00 a.m.' },
      correctAnswer: 'B',
      explanationVi: 'Tình nguyện viên cần có mặt lúc 8:30 sáng ("by eight thirty") để nhận dụng cụ trước khi bắt đầu lúc 9 giờ.',
      keyVocabulary: [{ word: 'high-visibility vest', meaningVi: 'áo phản quang bảo hộ' }],
    },
    {
      id: 't2-l1-10',
      number: 10,
      contextTitle: 'Dialogue — Repairing a Tripod',
      questionText: 'What is wrong with the woman’s tripod?',
      script: [
        {
          speaker: 'Technician',
          gender: 'male',
          textEn: 'I checked the camera mount and the spirit level; both are completely fine.',
          textVi: 'Tôi đã kiểm tra ngàm gắn máy ảnh và thước cân bằng; cả hai đều hoàn toàn ổn.',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'That’s good to hear. The issue is the lock on the left leg—it slips whenever I attach a heavy lens.',
          textVi: 'Nghe vậy thì tốt rồi. Vấn đề nằm ở khóa chân bên trái—nó cứ bị trượt mỗi khi tôi gắn ống kính nặng.',
        },
      ],
      options: {
        A: 'The camera mount is cracked',
        B: 'A leg lock keeps slipping',
        C: 'The spirit level is broken',
      },
      correctAnswer: 'B',
      explanationVi: 'Khóa chân bên trái bị trượt khi gắn ống kính nặng ("the lock on the left leg—it slips").',
      keyVocabulary: [{ word: 'slip', meaningVi: 'bị trượt, tuột' }],
    },
    {
      id: 't2-l1-11',
      number: 11,
      contextTitle: 'Announcement — Weather Update for Mountain Walk',
      questionText: 'What weather is forecast for the afternoon?',
      script: [
        {
          speaker: 'Weather Presenter',
          gender: 'female',
          textEn:
            'Hikers setting off early will enjoy clear blue skies until midday. However, strong westerly winds will build up after lunch, though rain is not expected until late tonight.',
          textVi:
            'Người leo núi xuất phát sớm sẽ tận hưởng bầu trời trong xanh đến trưa. Tuy nhiên, gió tây mạnh sẽ nổi lên sau bữa trưa, mặc dù mưa phải đến tối muộn mới xuất hiện.',
        },
      ],
      options: { A: 'Heavy rain', B: 'Strong winds', C: 'Clear calm skies' },
      correctAnswer: 'B',
      explanationVi: 'Buổi chiều (sau bữa trưa) dự báo có gió tây mạnh ("strong westerly winds will build up after lunch").',
      keyVocabulary: [{ word: 'westerly wind', meaningVi: 'gió thổi từ hướng tây' }],
    },
    {
      id: 't2-l1-12',
      number: 12,
      contextTitle: 'Dialogue — Choosing a Club Competition Theme',
      questionText: 'What theme do the two club leaders agree on for October?',
      script: [
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'We did "Autumn Forests" last year, so maybe "Urban Wildlife" or "Night Street Markets" this October?',
          textVi: 'Năm ngoái chúng ta làm chủ đề "Rừng mùa thu" rồi, tháng Mười này thử "Động vật hoang dã đô thị" hay "Chợ đêm đường phố" nhé?',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'Night photography is tricky for beginners. Let’s pick "Urban Wildlife"—everyone can photograph birds or squirrels in local parks.',
          textVi: 'Chụp ảnh đêm hơi khó cho người mới. Chọn "Động vật hoang dã đô thị" đi—ai cũng có thể chụp chim hay sóc ở công viên gần nhà.',
        },
      ],
      options: { A: 'Autumn Forests', B: 'Urban Wildlife', C: 'Night Street Markets' },
      correctAnswer: 'B',
      explanationVi: 'Cả hai thống nhất chọn chủ đề "Urban Wildlife" vì phù hợp với cả người mới bắt đầu.',
      keyVocabulary: [{ word: 'tricky', meaningVi: 'khó nhằn, phức tạp' }],
    },
    {
      id: 't2-l1-13',
      number: 13,
      contextTitle: 'Voicemail — Second-hand Bicycle Shop',
      questionText: 'Why is the shop manager calling Mark?',
      script: [
        {
          speaker: 'Shop Manager',
          gender: 'male',
          textEn:
            'Hi Mark, it’s Dan from GreenWheel Cycles. Your refurbished commuter bike passed its safety check this morning, so you can come and collect it any time before six o’clock today. We don’t need any extra payment.',
          textVi:
            'Chào Mark, mình là Dan ở GreenWheel Cycles. Chiếc xe đạp đi làm tân trang của bạn đã qua kiểm tra an toàn sáng nay, nên bạn có thể đến lấy bất cứ lúc nào trước 6 giờ hôm nay. Không cần trả thêm phí gì đâu.',
        },
      ],
      options: {
        A: 'To say his bicycle is ready to collect',
        B: 'To ask for an extra repair fee',
        C: 'To postpone his bike delivery',
      },
      correctAnswer: 'A',
      explanationVi: 'Quản lý gọi báo chiếc xe đạp đã qua kiểm tra an toàn và sẵn sàng để đến lấy trước 6 giờ.',
      keyVocabulary: [{ word: 'refurbished', meaningVi: 'được tân trang, phục hồi như mới' }],
    },
  ],
  part2: {
    title: 'Part 2 — Four Speakers on Reducing Everyday Waste',
    topic: 'Listen to four people (A, B, C, D) describing how they cut down on waste at home.',
    instructionEn:
      'Match each speaker (A–D) with one statement from the list of six options (two statements are not used).',
    options: [
      { id: 'O1', label: 'Repairs broken household electronics instead of replacing them' },
      { id: 'O2', label: 'Buys dry groceries in reusable jars at a refill shop' },
      { id: 'O3', label: 'Swaps clothes with friends rather than buying fast fashion' },
      { id: 'O4', label: 'Plans weekly meals carefully to stop throwing away food' },
      { id: 'O5', label: 'Collects rainwater to wash their family car' }, // Distractor
      { id: 'O6', label: 'Makes handmade soap from used cooking oil' }, // Distractor
    ],
    speakers: [
      {
        id: 'A',
        number: 14,
        name: 'Speaker A — Sophie',
        gender: 'female',
        script: [
          {
            speaker: 'Sophie',
            gender: 'female',
            textEn:
              'I used to throw away half a bag of salad and stale bread every Sunday. Now I write a five-day dinner plan before going to the supermarket and freeze any leftovers immediately. Our kitchen bin is half as full as before.',
            textVi:
              'Trước đây cứ Chủ nhật mình lại phải vứt nửa túi rau xà lách và bánh mì cũ. Giờ mình viết thực đơn 5 ngày trước khi đi siêu thị và cấp đông thức ăn thừa ngay lập tức. Thùng rác bếp chỉ đầy bằng một nửa trước kia.',
          },
        ],
        correctOptionId: 'O4',
        explanationVi: 'Sophie lập thực đơn 5 ngày trước khi mua sắm để tránh vứt bỏ thức ăn → O4.',
        keyVocabulary: [{ word: 'leftovers', meaningVi: 'thức ăn thừa' }],
      },
      {
        id: 'B',
        number: 15,
        name: 'Speaker B — Liam',
        gender: 'male',
        script: [
          {
            speaker: 'Liam',
            gender: 'male',
            textEn:
              'There is a brilliant zero-waste store near my flat. Every Saturday I cycle over with empty glass jars and cotton bags to top up on oats, pasta, and coffee beans. It eliminates almost all plastic packaging from our pantry.',
            textVi:
              'Gần căn hộ mình có một cửa hàng không rác thải rất tuyệt. Cứ thứ Bảy mình lại đạp xe mang theo lọ thủy tinh rỗng và túi vải để đong yến mạch, mì ống và cà phê hạt. Nhờ vậy tủ bếp gần như sạch bóng bao bì nhựa.',
          },
        ],
        correctOptionId: 'O2',
        explanationVi: 'Liam mang lọ thủy tinh rỗng đến cửa hàng zero-waste để mua thực phẩm khô → O2.',
        keyVocabulary: [{ word: 'pantry', meaningVi: 'tủ đựng thực phẩm khô' }],
      },
      {
        id: 'C',
        number: 16,
        name: 'Speaker C — Nadia',
        gender: 'female',
        script: [
          {
            speaker: 'Nadia',
            gender: 'female',
            textEn:
              'Whenever my wardrobe feels boring, I organise an evening exchange with six colleagues instead of ordering cheap tops online. Everyone brings three clean items they no longer wear, and we all go home with something fresh for free.',
            textVi:
              'Mỗi khi thấy tủ đồ nhàm chán, mình lại tổ chức buổi trao đổi đồ buổi tối với sáu đồng nghiệp thay vì đặt mua áo giá rẻ trên mạng. Ai cũng mang 3 món sạch sẽ không mặc nữa và ra về với đồ mới miễn phí.',
          },
        ],
        correctOptionId: 'O3',
        explanationVi: 'Nadia tổ chức trao đổi quần áo với đồng nghiệp thay vì mua thời trang nhanh → O3.',
        keyVocabulary: [{ word: 'wardrobe', meaningVi: 'tủ quần áo' }],
      },
      {
        id: 'D',
        number: 17,
        name: 'Speaker D — George',
        gender: 'male',
        script: [
          {
            speaker: 'George',
            gender: 'male',
            textEn:
              'Last month my toaster and desk lamp stopped working in the same week. Instead of binning them, I took both to a community repair café where volunteers showed me how to solder a loose wire. Both gadgets work like new again.',
            textVi:
              'Tháng trước máy nướng bánh mì và đèn bàn nhà tôi hỏng cùng một tuần. Thay vì vứt đi, tôi mang cả hai tới quán cà phê sửa chữa cộng đồng nơi các tình nguyện viên chỉ cách hàn lại dây lỏng. Cả hai món lại chạy như mới.',
          },
        ],
        correctOptionId: 'O1',
        explanationVi: 'George mang đồ điện tử hỏng đi sửa ở repair café thay vì mua mới → O1.',
        keyVocabulary: [{ word: 'repair café', meaningVi: 'điểm sửa chữa đồ cộng đồng' }],
      },
    ],
  },
  part3: {
    title: 'Part 3 — Smartphone Cameras vs. Dedicated DSLR Cameras',
    topic: 'A man and a woman from the Photography Club debate smartphone photography.',
    instructionEn:
      'Listen to the conversation and decide who expresses each opinion: the Man, the Woman, or Both.',
    script: [
      {
        speaker: 'Woman',
        gender: 'female',
        textEn:
          'Honestly, Jake, for everyday travel I barely touch my heavy DSLR anymore. Modern phone cameras are so light and convenient that I catch spontaneous moments I would otherwise miss.',
        textVi:
          'Thật lòng mà nói Jake ạ, đi du lịch hằng ngày mình hầu như không đụng tới chiếc DSLR nặng nề nữa. Camera điện thoại hiện đại nhẹ và tiện đến mức mình bắt được những khoảnh khắc ngẫu hứng mà bình thường sẽ bỏ lỡ.',
      },
      {
        speaker: 'Man',
        gender: 'male',
        textEn:
          'I completely agree that convenience is a huge advantage—the best camera is the one in your pocket. Still, when you photograph wildlife at sunrise or print large exhibition posters, a dedicated camera with optical zoom still wins easily.',
        textVi:
          'Mình hoàn toàn đồng ý sự tiện lợi là ưu điểm lớn—máy ảnh tốt nhất là chiếc nằm sẵn trong túi. Dù vậy, khi chụp động vật hoang dã lúc bình minh hay in poster triển lãm cỡ lớn, máy ảnh chuyên dụng có zoom quang học vẫn thắng áp đảo.',
      },
      {
        speaker: 'Woman',
        gender: 'female',
        textEn:
          'Fair point about wildlife, though I think many beginners waste money buying expensive lenses before learning basic composition. Good framing matters much more than pricey equipment.',
        textVi:
          'Nói về chụp động vật thì hợp lý, nhưng mình thấy nhiều người mới lãng phí tiền mua ống kính đắt đỏ trước khi học bố cục cơ bản. Căn khung hình tốt quan trọng hơn thiết bị đắt tiền nhiều.',
      },
      {
        speaker: 'Man',
        gender: 'male',
        textEn:
          'True, yet using manual settings on a proper camera forces you to slow down and actually understand light and shutter speed. Phones do too much automatic editing for you.',
        textVi:
          'Đúng vậy, nhưng chỉnh thông số thủ công trên máy ảnh thực thụ buộc bạn phải chậm lại và thực sự hiểu về ánh sáng cũng như tốc độ màn trập. Điện thoại chỉnh sửa tự động hộ nhiều quá.',
      },
      {
        speaker: 'Woman',
        gender: 'female',
        textEn:
          'Maybe our club should run a mixed workshop next month—one hour on phone composition and one hour on manual DSLR control.',
        textVi:
          'Hay là tháng sau câu lạc bộ tổ chức buổi học kết hợp đi—một giờ về bố cục trên điện thoại và một giờ về chỉnh tay trên DSLR.',
      },
      {
        speaker: 'Man',
        gender: 'male',
        textEn: 'That’s a fantastic idea; it will appeal to both new and experienced members.',
        textVi: 'Ý tưởng tuyệt vời đấy; nó sẽ thu hút cả thành viên mới lẫn người có kinh nghiệm.',
      },
    ],
    statements: [
      {
        id: 't2-l3-18',
        number: 18,
        statement: 'Smartphones are much more convenient for capturing spontaneous everyday scenes.',
        correctAnswer: 'Both',
        explanationVi: 'Người phụ nữ nêu ưu điểm tiện lợi bắt khoảnh khắc, và người đàn ông đáp: "I completely agree that convenience is a huge advantage" → Both.',
        keyVocabulary: [{ word: 'spontaneous', meaningVi: 'ngẫu hứng, tự phát' }],
      },
      {
        id: 't2-l3-19',
        number: 19,
        statement: 'Dedicated cameras remain superior for wildlife and large printed posters.',
        correctAnswer: 'Man',
        explanationVi: 'Người đàn ông nhấn mạnh máy ảnh chuyên dụng có zoom quang học vượt trội cho động vật hoang dã và in cỡ lớn → Man.',
        keyVocabulary: [{ word: 'optical zoom', meaningVi: 'thu phóng quang học' }],
      },
      {
        id: 't2-l3-20',
        number: 20,
        statement: 'Beginners often spend too much on lenses before mastering basic composition.',
        correctAnswer: 'Woman',
        explanationVi: 'Người phụ nữ nhận xét: "many beginners waste money buying expensive lenses before learning basic composition" → Woman.',
        keyVocabulary: [{ word: 'composition', meaningVi: 'bố cục ảnh' }],
      },
      {
        id: 't2-l3-21',
        number: 21,
        statement: 'Manual camera controls help photographers better understand lighting and shutter speed.',
        correctAnswer: 'Man',
        explanationVi: 'Người đàn ông cho rằng chỉnh tay giúp bạn chậm lại và thực sự hiểu ánh sáng, tốc độ màn trập → Man.',
        keyVocabulary: [{ word: 'shutter speed', meaningVi: 'tốc độ màn trập' }],
      },
    ],
  },
  part4: [
    {
      id: 't2-l4-a',
      label: 'Part 4 — Monologue 1',
      title: 'A Marine Biologist on Eco-Tourism Reef Projects',
      instructionEn: 'Listen to a marine biologist talking about coral reef tourism and answer questions 22 and 23.',
      script: [
        {
          speaker: 'Dr. Elena Rostova',
          gender: 'female',
          textEn:
            'Ten years ago, I honestly believed that banning tourists from fragile reefs altogether was the only way to save them. Watching how well-managed marine parks operate changed my mind completely. When visitors pay a modest conservation fee and attend a ten-minute briefing on reef-safe sunscreen and floating technique, tourism actually funds patrol boats that stop illegal fishing. My only frustration today is with tour operators who rush huge groups into shallow water without proper guides—that shortsighted approach damages the very attraction their business depends on.',
          textVi:
            'Mười năm trước, tôi thực sự tin rằng cấm hoàn toàn khách du lịch khỏi các rạn san hô mong manh là cách duy nhất để cứu chúng. Chứng kiến cách các công viên biển được quản lý tốt vận hành đã làm tôi đổi ý hoàn toàn. Khi du khách trả một khoản phí bảo tồn nhỏ và nghe hướng dẫn 10 phút về kem chống nắng an toàn cho san hô cùng kỹ thuật nổi, du lịch thực sự tài trợ cho tàu tuần tra ngăn đánh bắt trái phép. Điều duy nhất khiến tôi bức xúc hiện nay là các công ty lữ hành đưa đoàn khách quá đông xuống vùng nước nông mà không có hướng dẫn viên bài bản—cách làm thiển cận đó phá hủy chính điểm thu hút mà doanh nghiệp họ phụ thuộc vào.',
        },
      ],
      questions: [
        {
          id: 't2-l4-22',
          number: 22,
          questionText: 'How has the speaker’s opinion about reef tourism changed over the past decade?',
          options: {
            A: 'She now believes well-managed tourism can help fund reef protection.',
            B: 'She thinks all tourists should still be completely banned from reefs.',
            C: 'She doubts that conservation fees are used honestly by parks.',
          },
          correctAnswer: 'A',
          explanationVi: 'Cô từng muốn cấm hoàn toàn du khách, nhưng giờ đổi ý vì du lịch quản lý tốt mang lại nguồn phí bảo tồn tài trợ tàu tuần tra → A.',
          keyVocabulary: [{ word: 'conservation fee', meaningVi: 'phí bảo tồn' }],
        },
        {
          id: 't2-l4-23',
          number: 23,
          questionText: 'What frustrates the speaker most about certain tour operators?',
          options: {
            A: 'They charge tourists excessively high ticket prices.',
            B: 'They bring overly large, poorly supervised groups into shallow reefs.',
            C: 'They refuse to sell reef-safe sunscreen on their boats.',
          },
          correctAnswer: 'B',
          explanationVi: 'Cô bức xúc với các công ty đưa đoàn quá đông xuống vùng nước nông mà thiếu hướng dẫn viên chuẩn → B.',
          keyVocabulary: [{ word: 'shortsighted', meaningVi: 'thiển cận, chỉ nhìn trước mắt' }],
        },
      ],
    },
    {
      id: 't2-l4-b',
      label: 'Part 4 — Monologue 2',
      title: 'A Documentary Photographer on Slow Travel',
      instructionEn: 'Listen to a documentary photographer describing his approach to travel assignments and answer questions 24 and 25.',
      script: [
        {
          speaker: 'David Mercer',
          gender: 'male',
          textEn:
            'Early in my career, magazines flew me to three countries in ten days, and I returned with hundreds of glossy clichés—sunsets, landmarks, and smiling strangers whose names I barely remembered. Nowadays, I insist on staying in a single town for at least three weeks and travelling by regional bus or bicycle. Spending the first few days without even taking my camera out of the bag lets shopkeepers and farmers recognise me as a neighbour rather than an intruder. It produces far fewer photographs, certainly, yet every single portrait carries genuine trust.',
          textVi:
            'Đầu sự nghiệp, các tạp chí cho tôi bay qua ba quốc gia trong mười ngày, và tôi trở về với hàng trăm bức ảnh sáo mòn bóng bẩy—hoàng hôn, danh thắng, và những người lạ cười mỉm mà tôi chẳng nhớ nổi tên. Ngày nay, tôi nhất quyết ở lại một thị trấn duy nhất ít nhất ba tuần và đi lại bằng xe buýt địa phương hoặc xe đạp. Dành vài ngày đầu thậm chí không lấy máy ảnh ra khỏi túi giúp chủ tiệm và nông dân nhìn nhận tôi như người hàng xóm hơn là kẻ xâm nhập. Chắc chắn số lượng ảnh ít hơn nhiều, nhưng từng bức chân dung đều mang sự tin cậy chân thành.',
        },
      ],
      questions: [
        {
          id: 't2-l4-24',
          number: 24,
          questionText: 'Why does the speaker leave his camera packed away during his first few days in a town?',
          options: {
            A: 'To protect his equipment from bad weather',
            B: 'To build natural familiarity and trust with local residents',
            C: 'To spend more time editing photos from previous trips',
          },
          correctAnswer: 'B',
          explanationVi: 'Anh cất máy ảnh vài ngày đầu để người dân xem mình như hàng xóm thay vì kẻ xâm nhập, tạo dựng sự tin tưởng → B.',
          keyVocabulary: [{ word: 'intruder', meaningVi: 'kẻ xâm nhập, người ngoài gây phiền' }],
        },
        {
          id: 't2-l4-25',
          number: 25,
          questionText: 'How does the speaker feel about taking fewer photographs nowadays?',
          options: {
            A: 'He regrets not having enough images for magazines.',
            B: 'He is satisfied because the emotional quality of each portrait is much higher.',
            C: 'He plans to return to faster multi-country trips next year.',
          },
          correctAnswer: 'B',
          explanationVi: 'Tuy chụp ít ảnh hơn, anh hài lòng vì mỗi bức chân dung đều có sự tin cậy chân thành ("genuine trust") → B.',
          keyVocabulary: [{ word: 'glossy cliché', meaningVi: 'hình ảnh bóng bẩy nhưng sáo mòn' }],
        },
      ],
    },
  ],
};

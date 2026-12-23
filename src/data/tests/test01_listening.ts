import { ListeningSectionData } from '../../types/aptis';

export const test01Listening: ListeningSectionData = {
  timeLimitSeconds: 40 * 60,
  totalTasks: 17,
  totalItems: 25,
  instructions: [
    'The Listening test has 4 parts (17 audio tasks, 25 scoring items) and lasts 40 minutes.',
    'In Exam Mode, you can play each recording a MAXIMUM of TWO times (2/2). Seeking or pausing freely is disabled, just like the official British Council test.',
    'Part 1 (13 questions): Listen to 13 short messages or dialogues and choose A, B, or C.',
    'Part 2 (4 items): Listen to 4 speakers (A, B, C, D) and match each speaker to one of 6 statements (2 extra).',
    'Part 3 (4 items): Listen to a conversation between a man and a woman and decide who expresses each opinion (Man, Woman, or Both).',
    'Part 4 (4 items): Listen to 2 longer monologues and answer 2 multiple-choice questions for each.',
  ],

  // =========================================================================
  // PART 1: 13 SHORT INDEPENDENT RECORDINGS (QUESTIONS 1–13)
  // =========================================================================
  part1: [
    {
      id: 'l1-01',
      number: 1,
      contextTitle: 'Voicemail about a dental appointment',
      questionText: 'What time is the man’s new dental appointment?',
      script: [
        {
          speaker: 'Receptionist',
          gender: 'female',
          textEn:
            'Hello Mr. Carter, this is Oakwood Dental Clinic calling about your appointment tomorrow. You were booked in for 10:30 a.m., but Dr. Patel has an emergency surgery. We can move you to 2:15 p.m. instead, or 4:00 p.m. if you prefer. Actually, I’ve just checked and 4:00 p.m. is already taken, so we’ve reserved 2:15 p.m. for you.',
          textVi:
            'Xin chào ông Carter, đây là Phòng khám Nha khoa Oakwood gọi về lịch hẹn ngày mai của ông. Ông đặt lúc 10:30 sáng nhưng bác sĩ Patel có ca phẫu thuật khẩn cấp. Chúng tôi có thể dời sang 2:15 chiều, hoặc 4:00 chiều nếu ông muốn. À, tôi vừa kiểm tra lại thì 4:00 chiều đã kín lịch, nên chúng tôi đã giữ suất 2:15 chiều cho ông nhé.',
        },
      ],
      options: {
        A: '10:30 a.m.',
        B: '2:15 p.m.',
        C: '4:00 p.m.',
      },
      correctAnswer: 'B',
      explanationVi:
        '10:30 là lịch cũ bị hủy, 4:00 p.m. đã kín lịch ("already taken"), nên lịch mới được chốt là 2:15 p.m.',
      keyVocabulary: [
        { word: 'booked in for', meaningVi: 'đã đặt lịch vào lúc' },
        { word: 'already taken', meaningVi: 'đã có người đặt rồi' },
      ],
    },
    {
      id: 'l1-02',
      number: 2,
      contextTitle: 'Choosing a birthday gift',
      questionText: 'What do the two friends decide to buy for Emma?',
      script: [
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'Should we get Emma that leather handbag she looked at last week?',
          textVi: 'Chúng ta có nên mua cho Emma chiếc túi xách da mà cô ấy xem tuần trước không?',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'It’s lovely, but it’s way over our budget. What about a silk scarf?',
          textVi: 'Nó đẹp đấy nhưng vượt xa ngân sách của tụi mình. Còn khăn lụa thì sao?',
        },
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'She already owns loads of scarves. Remember she just started taking pottery classes? A set of good ceramic tools would be really thoughtful.',
          textVi: 'Cô ấy có cả đống khăn rồi. Cậu nhớ cô ấy mới đi học làm gốm không? Một bộ dụng cụ làm gốm xịn sẽ rất tâm lý đấy.',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'Brilliant idea! Let’s order that online tonight.',
          textVi: 'Ý tưởng tuyệt vời! Tối nay đặt mua online luôn nhé.',
        },
      ],
      options: {
        A: 'A leather handbag',
        B: 'A silk scarf',
        C: 'A set of pottery tools',
      },
      correctAnswer: 'C',
      explanationVi:
        'Túi da quá đắt ("over our budget"), khăn lụa thì Emma có nhiều rồi, nên cả hai thống nhất mua bộ dụng cụ làm gốm ("ceramic/pottery tools").',
      keyVocabulary: [
        { word: 'over our budget', meaningVi: 'vượt quá ngân sách' },
        { word: 'thoughtful', meaningVi: 'chu đáo, tinh tế' },
      ],
    },
    {
      id: 'l1-03',
      number: 3,
      contextTitle: 'Train station announcement',
      questionText: 'Which platform will the 11:20 train to Bristol leave from?',
      script: [
        {
          speaker: 'Announcer',
          gender: 'male',
          textEn:
            'Attention please. This is a platform alteration for the 11:20 service to Bristol Temple Meads. This train was scheduled to depart from Platform 4, which is now being used by the delayed Manchester express. Please make your way to Platform 7 immediately. Passengers for Cardiff should continue waiting at Platform 9.',
          textVi:
            'Xin chú ý. Có thay đổi sân ga cho chuyến tàu 11:20 đi Bristol Temple Meads. Chuyến tàu này dự kiến khởi hành từ Sân ga số 4, nhưng hiện sân ga đó đang dành cho tàu nhanh Manchester bị trễ. Xin quý khách di chuyển ngay sang Sân ga số 7. Hành khách đi Cardiff tiếp tục chờ tại Sân ga số 9.',
        },
      ],
      options: {
        A: 'Platform 4',
        B: 'Platform 7',
        C: 'Platform 9',
      },
      correctAnswer: 'B',
      explanationVi:
        'Sân ga 4 là lịch cũ, Sân ga 9 đi Cardiff; hành khách đi Bristol được yêu cầu chuyển sang Platform 7.',
      keyVocabulary: [
        { word: 'platform alteration', meaningVi: 'sự thay đổi sân ga' },
      ],
    },
    {
      id: 'l1-04',
      number: 4,
      contextTitle: 'Calling about a lost item',
      questionText: 'Where did the woman leave her glasses?',
      script: [
        {
          speaker: 'Woman',
          gender: 'female',
          textEn:
            'Hi, I had lunch at your café about an hour ago and I think I left my reading glasses behind. I sat near the window, next to the bookshelf.',
          textVi:
            'Chào bạn, tôi ăn trưa ở quán bạn khoảng một tiếng trước và hình như để quên kính đọc sách. Tôi ngồi gần cửa sổ, cạnh giá sách.',
        },
        {
          speaker: 'Man',
          gender: 'male',
          textEn:
            'Let me check our lost property box... Nothing from the window table, sorry. Wait—our barista just found a pair of black glasses on the counter by the coffee machine.',
          textVi:
            'Để tôi kiểm tra hộp đồ thất lạc... Không có gì từ bàn gần cửa sổ cả, xin lỗi chị. Khoan đã—bạn pha chế vừa tìm thấy một cặp kính đen trên quầy gần máy pha cà phê.',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'Oh, yes! I took them off when I went up to pay. Thank you so much!',
          textVi: 'Ồ, đúng rồi! Tôi tháo chúng ra lúc lên quầy thanh toán. Cảm ơn bạn nhiều lắm!',
        },
      ],
      options: {
        A: 'On the table near the window',
        B: 'On the counter by the coffee machine',
        C: 'Next to the bookshelf',
      },
      correctAnswer: 'B',
      explanationVi:
        'Nhân viên tìm thấy kính trên quầy gần máy pha cà phê ("on the counter by the coffee machine"), và người phụ nữ xác nhận mình đã tháo ra lúc thanh toán.',
      keyVocabulary: [
        { word: 'lost property box', meaningVi: 'hộp đựng đồ thất lạc' },
      ],
    },
    {
      id: 'l1-05',
      number: 5,
      contextTitle: 'Weekend weather plan',
      questionText: 'What will the couple do on Sunday afternoon?',
      script: [
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'The forecast says heavy thunderstorms are moving in on Sunday afternoon, so hiking up the ridge won’t be safe.',
          textVi: 'Dự báo nói chiều Chủ nhật sẽ có giông lớn, nên leo núi trên sườn đồi sẽ không an toàn đâu.',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'That’s a shame. We could visit that new photography exhibition at the city gallery instead. Or we could just stay home and bake.',
          textVi: 'Tiếc quá. Hay mình đi xem triển lãm nhiếp ảnh mới ở phòng tranh thành phố nhé. Hoặc ở nhà nướng bánh cũng được.',
        },
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'Let’s definitely go to the gallery—it’s the final weekend before the exhibition closes.',
          textVi: 'Chắc chắn đi phòng tranh đi—đây là cuối tuần cuối cùng trước khi triển lãm đóng cửa đấy.',
        },
      ],
      options: {
        A: 'Go hiking up the ridge',
        B: 'Stay home and bake',
        C: 'Visit a photography exhibition',
      },
      correctAnswer: 'C',
      explanationVi:
        'Leo núi bị hủy do mưa giông; người đàn ông chốt đi xem triển lãm nhiếp ảnh ("go to the gallery") vì là cuối tuần cuối cùng.',
      keyVocabulary: [
        { word: 'heavy thunderstorms', meaningVi: 'mưa giông lớn' },
      ],
    },
    {
      id: 'l1-06',
      number: 6,
      contextTitle: 'Gym membership offer',
      questionText: 'How much does the monthly gym membership cost for students?',
      script: [
        {
          speaker: 'Woman',
          gender: 'female',
          textEn:
            'Welcome to Harbour Fitness! Our standard monthly membership is 45 pounds, which gives you access to the gym and swimming pool. If you sign up with a valid university student card, we take 15 pounds off the standard rate, bringing it down to 30 pounds a month. There is also a one-off 10-pound registration fee waived this week.',
          textVi:
            'Chào mừng đến với Harbour Fitness! Gói hội viên tháng tiêu chuẩn là 45 bảng, bao gồm phòng gym và hồ bơi. Nếu bạn đăng ký bằng thẻ sinh viên đại học hợp lệ, chúng tôi giảm 15 bảng, chỉ còn 30 bảng/tháng. Phí đăng ký 10 bảng một lần cũng được miễn trong tuần này.',
        },
      ],
      options: {
        A: '£15',
        B: '£30',
        C: '£45',
      },
      correctAnswer: 'B',
      explanationVi:
        'Giá chuẩn là £45, giảm £15 cho sinh viên nên mức phí sinh viên thực trả là £30/tháng.',
      keyVocabulary: [
        { word: 'waived', meaningVi: 'được miễn (phí)' },
      ],
    },
    {
      id: 'l1-07',
      number: 7,
      contextTitle: 'Choosing a restaurant for dinner',
      questionText: 'Why do they decide NOT to eat at the Italian restaurant?',
      script: [
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'Shall we try Bella Napoli tonight? Their wood-fired pizzas are supposed to be amazing and really affordable.',
          textVi: 'Tối nay mình thử quán Bella Napoli nhé? Nghe nói pizza nướng củi ở đó ngon lắm mà giá lại rất phải chăng.',
        },
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'I actually called them ten minutes ago. They’re fully booked for a private wedding party until 9:30 p.m., and I’m starving already.',
          textVi: 'Thực ra anh vừa gọi họ 10 phút trước. Họ kín bàn cho một tiệc cưới riêng đến tận 9:30 tối, mà giờ anh đói lắm rồi.',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'Oh, fair enough. Let’s walk over to the Thai place on Market Street then.',
          textVi: 'Ồ, vậy thôi. Thế mình đi bộ qua quán Thái ở phố Market nhé.',
        },
      ],
      options: {
        A: 'The food is too expensive',
        B: 'It is booked for a private event',
        C: 'It is too far to walk',
      },
      correctAnswer: 'B',
      explanationVi:
        'Họ không ăn ở quán Ý vì quán đã kín chỗ cho tiệc cưới riêng ("fully booked for a private wedding party").',
      keyVocabulary: [
        { word: 'fully booked', meaningVi: 'đã kín chỗ/hết bàn' },
      ],
    },
    {
      id: 'l1-08',
      number: 8,
      contextTitle: 'Office IT message',
      questionText: 'What must staff do before leaving the office on Friday?',
      script: [
        {
          speaker: 'Man',
          gender: 'male',
          textEn:
            'Hi team, quick reminder from IT support. This Saturday morning we are upgrading the main office network. You do not need to take your laptops home, and please do not unplug the monitors. However, make sure you save all open files to the cloud drive and shut down your computer completely before leaving on Friday.',
          textVi:
            'Chào cả nhóm, lời nhắc nhanh từ bộ phận IT. Sáng thứ Bảy này chúng tôi sẽ nâng cấp mạng văn phòng chính. Mọi người không cần mang laptop về nhà và đừng rút dây màn hình. Tuy nhiên, hãy chắc chắn lưu toàn bộ tệp đang mở lên ổ lưu trữ đám mây và tắt máy tính hoàn toàn trước khi về vào thứ Sáu.',
        },
      ],
      options: {
        A: 'Take their laptops home',
        B: 'Unplug their desk monitors',
        C: 'Save files to the cloud and shut down',
      },
      correctAnswer: 'C',
      explanationVi:
        'IT yêu cầu rõ: KHÔNG cần mang laptop về, KHÔNG rút màn hình, nhưng PHẢI lưu file lên cloud và tắt máy hoàn toàn.',
      keyVocabulary: [
        { word: 'shut down', meaningVi: 'tắt nguồn (máy tính)' },
      ],
    },
    {
      id: 'l1-09',
      number: 9,
      contextTitle: 'Language course inquiry',
      questionText: 'How will the woman attend her Spanish class?',
      script: [
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'Are you still signing up for the evening Spanish course at the college?',
          textVi: 'Cậu vẫn đăng ký khóa tiếng Tây Ban Nha buổi tối ở trường cao đẳng chứ?',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'I wanted to go in person on Tuesdays, but my shift at the hospital finishes too late. Luckily, they run a live online group on Thursday evenings, so I’ve enrolled in that one instead.',
          textVi: 'Mình muốn học trực tiếp tối thứ Ba lắm nhưng ca trực ở bệnh viện tan muộn quá. May là họ có lớp học trực tuyến tối thứ Năm nên mình đã đăng ký lớp đó rồi.',
        },
      ],
      options: {
        A: 'In person on Tuesdays',
        B: 'Online on Thursdays',
        C: 'By studying alone with a textbook',
      },
      correctAnswer: 'B',
      explanationVi:
        'Do ca trực bệnh viện kết thúc muộn nên cô ấy đã đăng ký lớp học trực tuyến vào tối thứ Năm ("live online group on Thursday evenings").',
      keyVocabulary: [
        { word: 'enrol in', meaningVi: 'đăng ký tham gia (khóa học)' },
      ],
    },
    {
      id: 'l1-10',
      number: 10,
      contextTitle: 'Parcel delivery update',
      questionText: 'Where did the delivery driver leave the parcel?',
      script: [
        {
          speaker: 'Man',
          gender: 'male',
          textEn:
            'Hi Sarah, it’s Dan from SwiftPost. I tried ringing your doorbell twice, and I didn’t want to leave your parcel on the front doorstep because it looks like rain. Your next-door neighbour at number 14 wasn’t in either, so I’ve placed it safely inside your back garden shed and locked the latch.',
          textVi:
            'Chào Sarah, tôi là Dan từ SwiftPost. Tôi đã bấm chuông hai lần và không muốn để kiện hàng ngoài bậc cửa trước vì trời sắp mưa. Hàng xóm kế bên số 14 cũng không có nhà, nên tôi đã đặt an toàn bên trong nhà kho vườn sau và gài chốt lại rồi.',
        },
      ],
      options: {
        A: 'On the front doorstep',
        B: 'With the neighbour at number 14',
        C: 'Inside the back garden shed',
      },
      correctAnswer: 'C',
      explanationVi:
        'Tài xế không để ở bậc cửa vì sắp mưa, hàng xóm số 14 vắng nhà, nên đã đặt trong nhà kho vườn sau ("inside your back garden shed").',
      keyVocabulary: [
        { word: 'garden shed', meaningVi: 'nhà kho nhỏ ngoài vườn' },
      ],
    },
    {
      id: 'l1-11',
      number: 11,
      contextTitle: 'Talking about a new apartment',
      questionText: 'What does the man like most about his new flat?',
      script: [
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'How are you settling into your new flat? Is the kitchen as big as you hoped?',
          textVi: 'Cậu ổn định ở căn hộ mới thế nào rồi? Bếp có rộng như mong đợi không?',
        },
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'Honestly, the kitchen is quite tiny, and the hallway is a bit dark. Still, I have a sunny balcony overlooking the canal, and having my morning coffee out there makes up for everything.',
          textVi: 'Thật ra bếp khá nhỏ, hành lang cũng hơi tối. Nhưng bù lại mình có một ban công đầy nắng nhìn ra con kênh, ngồi uống cà phê sáng ngoài đó thấy đáng giá hết cả.',
        },
      ],
      options: {
        A: 'The spacious kitchen',
        B: 'The sunny balcony overlooking the canal',
        C: 'The bright hallway',
      },
      correctAnswer: 'B',
      explanationVi:
        'Bếp nhỏ và hành lang tối, điểm anh ấy thích nhất là ban công đầy nắng nhìn ra con kênh ("sunny balcony overlooking the canal").',
      keyVocabulary: [
        { word: 'make up for', meaningVi: 'bù đắp cho' },
      ],
    },
    {
      id: 'l1-12',
      number: 12,
      contextTitle: 'Museum guided tour',
      questionText: 'Where should visitors meet for the afternoon history tour?',
      script: [
        {
          speaker: 'Woman',
          gender: 'female',
          textEn:
            'Good afternoon, visitors. Our 2:00 p.m. Roman History tour will begin in ten minutes. Normally we gather outside the gift shop, but due to floor repairs there today, your guide will meet you beside the bronze statue in the main courtyard. Please remember to collect a free audio headset from the reception desk first.',
          textVi:
            'Xin chào quý khách. Chuyến tham quan Lịch sử La Mã lúc 2:00 chiều sẽ bắt đầu sau 10 phút nữa. Bình thường chúng ta tập trung bên ngoài cửa hàng lưu niệm, nhưng hôm nay chỗ đó đang sửa sàn nên hướng dẫn viên sẽ đón quý khách bên cạnh bức tượng đồng ở sân chính. Nhớ lấy tai nghe thuyết minh miễn phí ở quầy lễ tân trước nhé.',
        },
      ],
      options: {
        A: 'Outside the gift shop',
        B: 'Beside the bronze statue in the courtyard',
        C: 'At the reception desk',
      },
      correctAnswer: 'B',
      explanationVi:
        'Cửa hàng lưu niệm đang sửa sàn, quầy lễ tân chỉ để lấy tai nghe; điểm tập trung chính thức hôm nay là cạnh bức tượng đồng ở sân chính.',
      keyVocabulary: [
        { word: 'bronze statue', meaningVi: 'bức tượng đồng' },
      ],
    },
    {
      id: 'l1-13',
      number: 13,
      contextTitle: 'Travel packing advice',
      questionText: 'What did the woman forget to pack for her conference trip?',
      script: [
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'Did you get to Edinburgh smoothly? Everything ready for your talk tomorrow?',
          textVi: 'Em đến Edinburgh suôn sẻ chứ? Mọi thứ cho bài thuyết trình ngày mai ổn cả rồi hả?',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'Almost! I remembered my laptop, my presentation clicker, and even a spare blazer. The only annoying thing is I left my phone charger plugged into the wall at home, so I’ll have to buy one at the corner shop.',
          textVi: 'Gần như ổn! Em nhớ mang laptop, bút chiếu slide và cả áo khoác dự phòng. Mỗi tội bực mình là quên rút cục sạc điện thoại ở nhà, nên em phải ra cửa hàng góc phố mua cái mới.',
        },
      ],
      options: {
        A: 'Her presentation clicker',
        B: 'Her spare blazer',
        C: 'Her phone charger',
      },
      correctAnswer: 'C',
      explanationVi:
        'Cô ấy nhớ mang bút chiếu và áo khoác, chỉ quên cục sạc điện thoại ("left my phone charger plugged into the wall at home").',
      keyVocabulary: [
        { word: 'plugged into the wall', meaningVi: 'vẫn đang cắm ở ổ điện trên tường' },
      ],
    },
  ],

  // =========================================================================
  // PART 2: INFORMATION MATCHING — 4 SPEAKERS, 6 OPTIONS (QUESTIONS 14–17)
  // =========================================================================
  part2: {
    title: 'How People Unwind After a Busy Week',
    topic: 'Four people talk about their favourite way to relax at the weekend.',
    instructionEn:
      'Listen to Speakers A, B, C, and D. Match each speaker with the correct statement from the list of 6 options. There are TWO extra options you do not need.',
    options: [
      { id: 'O1', label: 'Enjoys cooking complex dishes for friends and family' },
      { id: 'O2', label: 'Prefers spending time outdoors growing vegetables' },
      { id: 'O3', label: 'Relaxes by playing a musical instrument alone' },
      { id: 'O4', label: 'Clears their mind through long-distance swimming' },
      { id: 'O5', label: 'Likes repairing old bicycles in a local workshop' },
      { id: 'O6', label: 'Switches off by watching classic black-and-white films' },
    ],
    speakers: [
      {
        id: 'A',
        number: 14,
        name: 'Speaker A',
        gender: 'female',
        script: [
          {
            speaker: 'Speaker A',
            gender: 'female',
            textEn:
              'I sit in front of spreadsheets for forty hours a week, so the last thing I want on Saturday is another screen. Instead, I put on my boots and head straight to my small community allotment. Digging the soil, watering my tomatoes, and harvesting fresh herbs completely resets my mood.',
            textVi:
              'Tôi ngồi trước bảng tính suốt 40 tiếng một tuần, nên thứ cuối cùng tôi muốn vào thứ Bảy là một cái màn hình khác. Thay vào đó, tôi xỏ ủng đi thẳng ra mảnh vườn cộng đồng nhỏ. Cuốc đất, tưới cà chua và thu hoạch rau thơm giúp tinh thần tôi hồi phục hoàn toàn.',
          },
        ],
        correctOptionId: 'O2',
        explanationVi:
          'Speaker A thích ra mảnh vườn cộng đồng trồng cà chua, rau thơm → khớp O2 ("spending time outdoors growing vegetables").',
        keyVocabulary: [
          { word: 'allotment', meaningVi: 'mảnh đất nhỏ thuê để trồng rau/cây' },
        ],
      },
      {
        id: 'B',
        number: 15,
        name: 'Speaker B',
        gender: 'male',
        script: [
          {
            speaker: 'Speaker B',
            gender: 'male',
            textEn:
              'People think my hobby sounds exhausting, yet I find it incredibly peaceful. Every Sunday morning at seven, I go to the Olympic pool and swim two kilometres nonstop. Once my head is underwater, I can’t hear phone notifications or traffic—just my own breathing and the rhythm of each stroke.',
            textVi:
              'Mọi người nghĩ sở thích của tôi nghe có vẻ mệt, nhưng tôi lại thấy cực kỳ thư thái. Sáng Chủ nhật nào lúc 7 giờ tôi cũng ra hồ bơi Olympic bơi liền mạch 2 km. Khi ngụp đầu xuống nước, tôi chẳng nghe thấy thông báo điện thoại hay tiếng xe cộ—chỉ có nhịp thở và từng sải tay.',
          },
        ],
        correctOptionId: 'O4',
        explanationVi:
          'Speaker B bơi liền mạch 2 km để không nghe thông báo điện thoại hay tiếng ồn → khớp O4 ("long-distance swimming").',
        keyVocabulary: [
          { word: 'nonstop', meaningVi: 'liên tục, không nghỉ' },
        ],
      },
      {
        id: 'C',
        number: 16,
        name: 'Speaker C',
        gender: 'female',
        script: [
          {
            speaker: 'Speaker C',
            gender: 'female',
            textEn:
              'During weekdays I eat quick microwave meals, so on Saturday afternoons I love inviting four or five close friends over and spending hours in the kitchen. Chopping fresh ingredients, testing a slow-cooked curry, and sharing a warm meal around the dining table is my favourite form of therapy.',
            textVi:
              'Ngày thường tôi toàn ăn đồ hâm lò vi sóng cho nhanh, nên chiều thứ Bảy tôi thích mời 4–5 người bạn thân tới nhà và dành hàng giờ trong bếp. Thái nguyên liệu tươi, thử nấu món cà ri hầm chậm và cùng thưởng thức bữa ăn ấm cúng là liệu pháp thư giãn yêu thích nhất của tôi.',
          },
        ],
        correctOptionId: 'O1',
        explanationVi:
          'Speaker C thích dành hàng giờ nấu các món cầu kỳ như cà ri hầm chậm đãi bạn bè → khớp O1 ("cooking complex dishes for friends and family").',
        keyVocabulary: [
          { word: 'slow-cooked', meaningVi: 'hầm chậm, ninh nhừ' },
        ],
      },
      {
        id: 'D',
        number: 17,
        name: 'Speaker D',
        gender: 'male',
        script: [
          {
            speaker: 'Speaker D',
            gender: 'male',
            textEn:
              'My job in customer service involves talking to people nonstop, so on Friday evenings I crave pure quiet. I close the curtains, sit at my upright piano in the spare room, and practise jazz pieces for an hour by myself. I don’t perform for anyone—it’s purely to unwind.',
            textVi:
              'Công việc chăm sóc khách hàng buộc tôi nói chuyện liên tục, nên tối thứ Sáu tôi chỉ thèm sự yên tĩnh tuyệt đối. Tôi kéo rèm, ngồi bên cây đàn piano trong phòng trống và tự tập vài bản nhạc jazz một mình khoảng một tiếng. Tôi không biểu diễn cho ai cả—thuần túy để thư giãn thôi.',
          },
        ],
        correctOptionId: 'O3',
        explanationVi:
          'Speaker D chơi đàn piano một mình trong phòng trống để thư giãn → khớp O3 ("playing a musical instrument alone"). (O5 và O6 là 2 phương án nhiễu).',
        keyVocabulary: [
          { word: 'crave', meaningVi: 'khao khát, rất thèm muốn' },
        ],
      },
    ],
  },

  // =========================================================================
  // PART 3: OPINION MATCHING — MAN vs. WOMAN DIALOGUE (QUESTIONS 18–21)
  // =========================================================================
  part3: {
    title: 'Debating the Impact of Cashless Payments',
    topic: 'A man and a woman discuss shops that no longer accept cash.',
    instructionEn:
      'Listen to the conversation between a man and a woman. Read the 4 opinions below and decide who expresses each opinion: the Man, the Woman, or Both.',
    script: [
      {
        speaker: 'Woman',
        gender: 'female',
        textEn:
          'Did you notice the bakery on High Street just put up a "Card Only" sign? Honestly, I’m glad. Paying by phone is so much quicker when there’s a morning queue, and I never have to carry heavy coins around.',
        textVi:
          'Anh có để ý tiệm bánh trên phố High Street vừa treo biển "Chỉ nhận thẻ" không? Thật lòng em thấy mừng. Quẹt điện thoại nhanh hơn hẳn lúc xếp hàng buổi sáng, lại khỏi phải mang theo đống tiền xu nặng trịch.',
      },
      {
        speaker: 'Man',
        gender: 'male',
        textEn:
          'I’ll admit tapping a card saves a lot of time at busy checkouts—no argument there. Still, I worry about older residents like my grandad who don’t use banking apps and prefer holding real notes.',
        textVi:
          'Anh công nhận chạm thẻ tiết kiệm được rất nhiều thời gian ở quầy thu ngân đông người—điểm đó không cãi được. Tuy vậy, anh lo cho những người lớn tuổi như ông nội anh, họ không dùng ứng dụng ngân hàng và quen cầm tiền mặt hơn.',
      },
      {
        speaker: 'Woman',
        gender: 'female',
        textEn:
          'That’s a fair point, though most banks offer free training sessions now. What actually bothers me is how easy it is to overspend when you don’t physically see the money leaving your wallet.',
        textVi:
          'Cũng có lý, dù bây giờ đa số ngân hàng đều mở buổi hướng dẫn miễn phí. Điều thực sự làm em bận tâm là rất dễ tiêu quá tay khi mình không trực tiếp nhìn thấy tiền rời khỏi ví.',
      },
      {
        speaker: 'Man',
        gender: 'male',
        textEn:
          'Weirdly, I find the opposite! Because every single purchase pops up instantly in my banking app, I actually track my budget better than when I used cash. On the other hand, what happens if the internet goes down? Shops lose business straight away if card machines stop working.',
        textVi:
          'Lạ nhỉ, anh lại thấy ngược lại! Vì mọi giao dịch đều hiện lên ngay trên ứng dụng ngân hàng nên anh kiểm soát ngân sách tốt hơn hồi dùng tiền mặt. Mặt khác, nếu mạng sập thì sao? Cửa hàng mất khách ngay lập tức nếu máy quẹt thẻ ngừng chạy.',
      },
      {
        speaker: 'Woman',
        gender: 'female',
        textEn:
          'True, technical outages can be chaotic. Still, overall I think small cafés save money because they don’t have to pay staff to count cash or make trips to the bank.',
        textVi:
          'Đúng là sự cố kỹ thuật có thể gây hỗn loạn. Nhưng nhìn chung em nghĩ các quán nhỏ tiết kiệm được chi phí vì khỏi trả công nhân viên đếm tiền hay đi gửi ngân hàng.',
      },
    ],
    statements: [
      {
        id: 'l3-18',
        number: 18,
        statement: 'Card and phone payments speed up queues at busy shops.',
        correctAnswer: 'Both',
        explanationVi:
          'Người phụ nữ khen nhanh hơn hẳn khi xếp hàng buổi sáng; người đàn ông đồng ý ngay ("I’ll admit tapping a card saves a lot of time... no argument there") → Both.',
        keyVocabulary: [
          { word: 'no argument there', meaningVi: 'điểm đó không cần bàn cãi (hoàn toàn đồng ý)' },
        ],
      },
      {
        id: 'l3-19',
        number: 19,
        statement: 'Cashless shops make it harder for some elderly people to manage daily shopping.',
        correctAnswer: 'Man',
        explanationVi:
          'Chỉ người đàn ông lo ngại cho người lớn tuổi như ông nội anh ấy; người phụ nữ cho rằng ngân hàng đã có lớp hướng dẫn miễn phí → Man.',
        keyVocabulary: [
          { word: 'older residents', meaningVi: 'cư dân lớn tuổi' },
        ],
      },
      {
        id: 'l3-20',
        number: 20,
        statement: 'Paying digitally makes people more likely to spend more than planned.',
        correctAnswer: 'Woman',
        explanationVi:
          'Người phụ nữ nói rất dễ "overspend" khi không thấy tiền rời ví; người đàn ông phản bác ngược lại ("I find the opposite!") → Woman.',
        keyVocabulary: [
          { word: 'overspend', meaningVi: 'chi tiêu vượt mức' },
        ],
      },
      {
        id: 'l3-21',
        number: 21,
        statement: 'Network failures can immediately disrupt businesses that refuse cash.',
        correctAnswer: 'Both',
        explanationVi:
          'Người đàn ông nêu vấn đề mạng sập khiến máy quẹt thẻ ngừng chạy và cửa hàng mất khách; người phụ nữ tán thành ("True, technical outages can be chaotic") → Both.',
        keyVocabulary: [
          { word: 'technical outages', meaningVi: 'sự cố gián đoạn kỹ thuật/mất mạng' },
        ],
      },
    ],
  },

  // =========================================================================
  // PART 4: TWO MONOLOGUES x 2 QUESTIONS EACH (QUESTIONS 22–25)
  // =========================================================================
  part4: [
    {
      id: 'l4-m1',
      label: 'Monologue 1',
      title: 'A Literary Critic on the Rise of Audiobooks',
      instructionEn:
        'Listen to a book reviewer talking about audiobooks and answer the two questions below.',
      script: [
        {
          speaker: 'Reviewer',
          gender: 'female',
          textEn:
            'For years, traditional book lovers—myself included—looked down on audiobooks, assuming they were somehow a lazy shortcut compared to reading printed pages. Yet after spending six months listening to classic novels during my daily train commute, I’ve completely changed my tune. A skilled narrator brings subtle humour and emotional pacing to dialogue that you can easily skim past on paper. That said, I still reach for a physical copy whenever I’m reading dense non-fiction or history, because flipping back to check a map or underline a key argument is far clunkier with headphones on. Ultimately, the debate over which format is superior misses the point: anything that invites busy people back into great literature deserves celebration.',
          textVi:
            'Nhiều năm liền, những người yêu sách truyền thống—kể cả tôi—từng xem nhẹ sách nói, cho rằng đó là lối tắt lười biếng so với việc đọc trang giấy. Thế nhưng sau sáu tháng nghe tiểu thuyết kinh điển trên chuyến tàu đi làm hàng ngày, tôi đã hoàn toàn thay đổi quan điểm. Một người đọc truyền cảm có thể làm nổi bật nét hài hước tinh tế và nhịp cảm xúc trong lời thoại mà ta dễ đọc lướt trên giấy. Tuy vậy, tôi vẫn tìm đến sách giấy mỗi khi đọc sách phi hư cấu chuyên sâu hay lịch sử, vì việc lật lại xem bản đồ hay gạch chân lập luận chính khá bất tiện khi đeo tai nghe. Sau cùng, cuộc tranh cãi định dạng nào hơn kém nhau thật ra là lệch trọng tâm: bất cứ thứ gì kéo người bận rộn trở lại với văn chương hay đều đáng được hoan nghênh.',
        },
      ],
      questions: [
        {
          id: 'l4-22',
          number: 22,
          questionText: 'How has the speaker’s attitude toward audiobooks changed?',
          options: {
            A: 'She now values how voice actors enhance fictional storytelling.',
            B: 'She believes audiobooks should replace all printed novels.',
            C: 'She still considers listening to books a lazy habit.',
          },
          correctAnswer: 'A',
          explanationVi:
            'Trước đây cô từng xem nhẹ sách nói, nhưng nay đã đổi hẳn suy nghĩ vì nhận ra người đọc giỏi làm nổi bật sự hài hước và nhịp cảm xúc trong tiểu thuyết ("brings subtle humour and emotional pacing").',
          keyVocabulary: [
            { word: 'change one’s tune', meaningVi: 'thay đổi hoàn toàn thái độ/quan điểm' },
          ],
        },
        {
          id: 'l4-23',
          number: 23,
          questionText: 'Why does the speaker still prefer printed books for non-fiction?',
          options: {
            A: 'Non-fiction audiobooks are usually too expensive.',
            B: 'It is easier to review diagrams and highlight key points on paper.',
            C: 'Narrators speak too quickly when reading historical facts.',
          },
          correctAnswer: 'B',
          explanationVi:
            'Cô chọn sách giấy cho sách lịch sử/phi hư cấu vì dễ lật lại xem bản đồ và gạch chân lập luận chính ("flipping back to check a map or underline a key argument").',
          keyVocabulary: [
            { word: 'dense non-fiction', meaningVi: 'sách phi hư cấu dày đặc kiến thức' },
          ],
        },
      ],
    },
    {
      id: 'l4-m2',
      label: 'Monologue 2',
      title: 'An Urban Planner Discusses Car-Free City Centres',
      instructionEn:
        'Listen to an urban planner talking about banning private cars from city centres and answer the two questions below.',
      script: [
        {
          speaker: 'Urban Planner',
          gender: 'male',
          textEn:
            'Whenever a city council proposes banning private cars from historic streets, local shop owners almost always panic first, predicting a sudden collapse in sales. Interestingly, data from dozens of European towns shows the exact opposite within a year: once noisy traffic disappears and pavements widen for outdoor cafés, foot traffic rises sharply and people linger far longer. However, simply putting up bollards and hoping for the best is a recipe for frustration. Car-free zones only win long-term public support when councils invest upfront in frequent, affordable buses and secure cycle lanes—especially for families and elderly visitors travelling from outer suburbs. Without reliable alternatives, banning cars feels like punishment rather than progress.',
          textVi:
            'Mỗi khi hội đồng thành phố đề xuất cấm ô tô cá nhân ở các tuyến phố cổ, chủ cửa hàng địa phương gần như luôn hoảng loạn đầu tiên, dự đoán doanh thu sẽ sụp đổ đột ngột. Điều thú vị là dữ liệu từ hàng chục đô thị châu Âu cho thấy điều ngược lại chỉ trong vòng một năm: khi tiếng ồn xe cộ biến mất và vỉa hè mở rộng cho quán cà phê ngoài trời, lượng người đi bộ tăng vọt và họ nán lại lâu hơn nhiều. Tuy nhiên, chỉ dựng trụ chắn rồi cầu may chắc chắn sẽ gây bức xúc. Khu vực không ô tô chỉ nhận được sự ủng hộ lâu dài khi chính quyền đầu tư trước vào xe buýt dày chuyến, giá rẻ và làn xe đạp an toàn—nhất là cho gia đình và người lớn tuổi từ ngoại ô. Thiếu phương án thay thế đáng tin cậy, lệnh cấm xe sẽ giống sự trừng phạt hơn là bước tiến.',
        },
      ],
      questions: [
        {
          id: 'l4-24',
          number: 24,
          questionText: 'What usually happens to local shops after streets become car-free?',
          options: {
            A: 'Their sales drop permanently because customers cannot park.',
            B: 'They attract more pedestrians who stay in the area longer.',
            C: 'Most of them relocate to the outer suburbs.',
          },
          correctAnswer: 'B',
          explanationVi:
            'Dữ liệu châu Âu cho thấy điều ngược lại với nỗi lo của chủ tiệm: lượng người đi bộ tăng vọt và họ ở lại lâu hơn ("foot traffic rises sharply and people linger far longer").',
          keyVocabulary: [
            { word: 'foot traffic', meaningVi: 'lượng khách đi bộ qua lại' },
            { word: 'linger', meaningVi: 'nán lại, ở lại lâu hơn' },
          ],
        },
        {
          id: 'l4-25',
          number: 25,
          questionText: 'What does the speaker imply is essential for a car-free policy to succeed?',
          options: {
            A: 'Providing dependable public transport before restricting cars.',
            B: 'Charging high entry fees to visitors from nearby towns.',
            C: 'Closing all city-centre car parks overnight without warning.',
          },
          correctAnswer: 'A',
          explanationVi:
            'Diễn giả nhấn mạnh chính quyền phải đầu tư trước vào xe buýt dày chuyến, giá hợp lý và làn xe đạp an toàn ("invest upfront in frequent, affordable buses..."), nếu không dân sẽ thấy như bị trừng phạt.',
          keyVocabulary: [
            { word: 'invest upfront', meaningVi: 'đầu tư trước ngay từ đầu' },
          ],
        },
      ],
    },
  ],
};

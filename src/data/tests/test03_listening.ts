import { ListeningSectionData } from '../../types/aptis';

export const test03Listening: ListeningSectionData = {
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
      id: 't3-l1-01',
      number: 1,
      contextTitle: 'Voicemail — Rescheduling a Video Call',
      questionText: 'What time will the product design call take place?',
      script: [
        {
          speaker: 'Manager',
          gender: 'female',
          textEn:
            'Hi Ben, sorry for the short notice. Our 10:00 a.m. video call with the London developers clashes with a server maintenance window. Could we push it back to 2:30 p.m.? I’m booked solid at 11:30.',
          textVi:
            'Chào Ben, xin lỗi vì báo gấp. Cuộc gọi video lúc 10 giờ sáng với đội lập trình London bị trùng lịch bảo trì máy chủ. Mình dời sang 2 giờ 30 chiều nhé? Lúc 11:30 mình kín lịch rồi.',
        },
      ],
      options: { A: '10:00 a.m.', B: '11:30 a.m.', C: '2:30 p.m.' },
      correctAnswer: 'C',
      explanationVi: 'Quản lý đề nghị dời cuộc gọi sang 2:30 chiều ("push it back to 2:30 p.m.").',
      keyVocabulary: [{ word: 'booked solid', meaningVi: 'kín lịch hoàn toàn' }],
    },
    {
      id: 't3-l1-02',
      number: 2,
      contextTitle: 'Dialogue — Choosing a New Monitor',
      questionText: 'Which feature matters most to the woman when buying a monitor?',
      script: [
        {
          speaker: 'Salesperson',
          gender: 'male',
          textEn: 'This curved gaming screen has built-in speakers and colourful lights on the back.',
          textVi: 'Màn hình cong chơi game này có sẵn loa và đèn màu phía sau.',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn:
            'I use headphones anyway. What I really need is an adjustable stand so my neck doesn’t ache after eight hours of coding.',
          textVi:
            'Dù sao tôi cũng dùng tai nghe. Thứ tôi thực sự cần là chân đế điều chỉnh được độ cao để cổ không bị mỏi sau tám tiếng lập trình.',
        },
      ],
      options: { A: 'Built-in speakers', B: 'An adjustable stand', C: 'A curved screen' },
      correctAnswer: 'B',
      explanationVi: 'Cô ấy nhấn mạnh điều quan trọng nhất là chân đế điều chỉnh được độ cao ("an adjustable stand").',
      keyVocabulary: [{ word: 'adjustable stand', meaningVi: 'chân đế điều chỉnh được' }],
    },
    {
      id: 't3-l1-03',
      number: 3,
      contextTitle: 'Voicemail — Laptop Repair Status',
      questionText: 'Why will the laptop repair take an extra day?',
      script: [
        {
          speaker: 'IT Technician',
          gender: 'male',
          textEn:
            'Hello Chloe, this is Sam from TechFix. We cleaned the cooling fan and checked your battery, which is still healthy. However, the replacement keyboard key arrived in the wrong colour, so we ordered the correct part for tomorrow morning.',
          textVi:
            'Chào Chloe, mình là Sam ở TechFix. Bên mình đã vệ sinh quạt tản nhiệt và kiểm tra pin, pin vẫn tốt. Tuy nhiên phím bàn phím thay thế gửi nhầm màu, nên bên mình đã đặt lại linh kiện đúng cho sáng mai.',
        },
      ],
      options: {
        A: 'The battery needs replacing',
        B: 'A replacement keyboard part was the wrong colour',
        C: 'The cooling fan is broken',
      },
      correctAnswer: 'B',
      explanationVi: 'Phím bàn phím thay thế giao sai màu nên phải đặt lại cho sáng mai → B.',
      keyVocabulary: [{ word: 'cooling fan', meaningVi: 'quạt tản nhiệt' }],
    },
    {
      id: 't3-l1-04',
      number: 4,
      contextTitle: 'Dialogue — Coding Club Workshop Room',
      questionText: 'Where is tonight’s Python workshop being held?',
      script: [
        {
          speaker: 'Student A',
          gender: 'female',
          textEn: 'Are we meeting in Computer Lab 3 again tonight?',
          textVi: 'Tối nay mình lại học ở Phòng máy 3 hả cậu?',
        },
        {
          speaker: 'Student B',
          gender: 'male',
          textEn:
            'No, the projector in Lab 3 failed this morning, and the main auditorium is hosting a lecture. We’ve moved to Seminar Room B on the second floor.',
          textVi:
            'Không, máy chiếu ở Phòng 3 sáng nay hỏng rồi, còn hội trường chính đang có buổi thuyết trình. Nhóm chuyển sang Phòng hội thảo B ở tầng hai.',
        },
      ],
      options: { A: 'Computer Lab 3', B: 'The main auditorium', C: 'Seminar Room B' },
      correctAnswer: 'C',
      explanationVi: 'Buổi học được chuyển sang Phòng hội thảo B ("Seminar Room B on the second floor").',
      keyVocabulary: [{ word: 'auditorium', meaningVi: 'hội trường lớn' }],
    },
    {
      id: 't3-l1-05',
      number: 5,
      contextTitle: 'Announcement — Office Wi-Fi Maintenance',
      questionText: 'What should staff do before 6:00 p.m. today?',
      script: [
        {
          speaker: 'IT Admin',
          gender: 'female',
          textEn:
            'Reminder to all building staff: we are upgrading the main network switches at 6:00 p.m. tonight. You do not need to shut down desktop PCs, but please save any cloud documents locally before six so no unsaved edits are lost.',
          textVi:
            'Nhắc nhở toàn thể nhân viên: chúng tôi sẽ nâng cấp thiết bị chuyển mạch mạng lúc 6 giờ tối nay. Không cần tắt máy tính bàn, nhưng vui lòng lưu các tài liệu đám mây về máy trước 6 giờ để tránh mất dữ liệu chưa lưu.',
        },
      ],
      options: {
        A: 'Shut down all desktop computers',
        B: 'Save cloud documents locally',
        C: 'Change their Wi-Fi passwords',
      },
      correctAnswer: 'B',
      explanationVi: 'Nhân viên được yêu cầu lưu tài liệu đám mây về máy trước 6 giờ ("save any cloud documents locally").',
      keyVocabulary: [{ word: 'unsaved edits', meaningVi: 'các chỉnh sửa chưa lưu' }],
    },
    {
      id: 't3-l1-06',
      number: 6,
      contextTitle: 'Dialogue — Choosing a Cloud Backup Plan',
      questionText: 'How much will the man pay per month for cloud storage?',
      script: [
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'The basic 200-gigabyte plan is £3 a month, and the 2-terabyte family plan is £8.',
          textVi: 'Gói cơ bản 200GB giá 3 bảng một tháng, còn gói gia đình 2TB là 8 bảng.',
        },
        {
          speaker: 'Man',
          gender: 'male',
          textEn:
            'With all my raw video backups, 200 gigabytes will fill up in a week. I’ll take the 2-terabyte option; £8 split with my brother is great value.',
          textVi:
            'Với đống video gốc sao lưu của mình, 200GB đầy trong một tuần mất. Mình chọn gói 2TB; 8 bảng chia đôi với em trai rất hời.',
        },
      ],
      options: { A: '£3', B: '£8', C: '£12' },
      correctAnswer: 'B',
      explanationVi: 'Người đàn ông chọn gói 2TB giá 8 bảng/tháng ("I’ll take the 2-terabyte option; £8").',
      keyVocabulary: [{ word: 'great value', meaningVi: 'đáng đồng tiền, rất hời' }],
    },
    {
      id: 't3-l1-07',
      number: 7,
      contextTitle: 'Voicemail — Online Course Certificate',
      questionText: 'What must Lena do to unlock her course certificate?',
      script: [
        {
          speaker: 'Course Support',
          gender: 'female',
          textEn:
            'Hi Lena, congratulations on scoring 94% on your final JavaScript exam! You’ve completed all the video lessons, so the only remaining step before your PDF certificate unlocks is submitting the short peer review of one classmate’s project.',
          textVi:
            'Chào Lena, chúc mừng bạn đạt 94% bài thi cuối khóa JavaScript! Bạn đã học xong toàn bộ video, nên bước cuối cùng còn lại trước khi mở khóa chứng chỉ PDF là nộp bài nhận xét ngắn cho dự án của một bạn cùng lớp.',
        },
      ],
      options: {
        A: 'Retake the final exam',
        B: 'Finish watching two video lessons',
        C: 'Submit a peer review of a classmate’s project',
      },
      correctAnswer: 'C',
      explanationVi: 'Bước duy nhất còn lại là nộp bài nhận xét dự án của bạn học ("submitting the short peer review").',
      keyVocabulary: [{ word: 'peer review', meaningVi: 'đánh giá chéo giữa các học viên' }],
    },
    {
      id: 't3-l1-08',
      number: 8,
      contextTitle: 'Dialogue — Fixing a Microphone Issue',
      questionText: 'What caused the echoing sound on the podcast recording?',
      script: [
        {
          speaker: 'Host',
          gender: 'male',
          textEn: 'I thought my USB cable was loose, or maybe the editing software had a glitch.',
          textVi: 'Mình tưởng cáp USB bị lỏng, hay phần mềm dựng âm thanh bị lỗi.',
        },
        {
          speaker: 'Producer',
          gender: 'female',
          textEn: 'Neither—your laptop speakers were still turned on instead of routing sound to your headphones, so the mic picked up its own playback.',
          textVi: 'Không phải cả hai—loa laptop của cậu vẫn đang bật thay vì chuyển tiếng ra tai nghe, nên micro thu lại chính âm thanh phát ra.',
        },
      ],
      options: {
        A: 'A loose USB cable',
        B: 'Laptop speakers being left on',
        C: 'A bug in the editing software',
      },
      correctAnswer: 'B',
      explanationVi: 'Nguyên nhân tiếng vang là do loa laptop vẫn bật ("your laptop speakers were still turned on").',
      keyVocabulary: [{ word: 'glitch', meaningVi: 'lỗi kỹ thuật nhỏ' }],
    },
    {
      id: 't3-l1-09',
      number: 9,
      contextTitle: 'Voicemail — Tech Expo Guest Pass',
      questionText: 'What does the visitor need to bring to collect his badge?',
      script: [
        {
          speaker: 'Event Desk',
          gender: 'male',
          textEn:
            'Welcome to FutureTech Expo! Your digital registration is confirmed. You don’t need a paper invitation, just show the QR confirmation email on your phone along with your photo ID at the express counter.',
          textVi:
            'Chào mừng đến FutureTech Expo! Đăng ký trực tuyến của bạn đã xác nhận. Bạn không cần giấy mời in, chỉ cần xuất trình email mã QR trên điện thoại kèm giấy tờ tùy thân có ảnh tại quầy nhanh.',
        },
      ],
      options: {
        A: 'A printed paper invitation',
        B: 'His QR email and photo ID',
        C: 'A company business card',
      },
      correctAnswer: 'B',
      explanationVi: 'Cần xuất trình email có mã QR và giấy tờ tùy thân có ảnh ("QR confirmation email... along with your photo ID").',
      keyVocabulary: [{ word: 'express counter', meaningVi: 'quầy làm thủ tục nhanh' }],
    },
    {
      id: 't3-l1-10',
      number: 10,
      contextTitle: 'Dialogue — Choosing a Project Management App',
      questionText: 'Why does the team reject the first app?',
      script: [
        {
          speaker: 'Woman',
          gender: 'female',
          textEn: 'TaskBoard looks super clean and integrates nicely with our email.',
          textVi: 'TaskBoard nhìn rất gọn gàng và tích hợp tốt với email của nhóm mình.',
        },
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'I liked it too until I saw it has no offline mode. Half our field engineers work on trains with zero signal.',
          textVi: 'Mình cũng thích cho đến khi thấy nó không có chế độ ngoại tuyến. Một nửa kỹ sư hiện trường của mình làm việc trên tàu không có sóng.',
        },
      ],
      options: {
        A: 'It is too expensive per user',
        B: 'It cannot connect to email',
        C: 'It lacks an offline mode',
      },
      correctAnswer: 'C',
      explanationVi: 'Nhóm loại ứng dụng đầu tiên vì nó không có chế độ ngoại tuyến ("it has no offline mode").',
      keyVocabulary: [{ word: 'field engineer', meaningVi: 'kỹ sư công tác hiện trường' }],
    },
    {
      id: 't3-l1-11',
      number: 11,
      contextTitle: 'Announcement — Smart Parcel Locker',
      questionText: 'How long will the parcel remain in the locker before being returned?',
      script: [
        {
          speaker: 'Automated Voice',
          gender: 'female',
          textEn:
            'Your electronics parcel has arrived at Station Locker 14. Please enter your six-digit PIN within seventy-two hours. After three days, unclaimed items are automatically returned to the central depot.',
          textVi:
            'Kiện hàng điện tử của bạn đã đến Tủ khóa nhà ga số 14. Vui lòng nhập mã PIN 6 số trong vòng 72 giờ. Sau ba ngày, hàng không nhận sẽ tự động hoàn về kho trung tâm.',
        },
      ],
      options: { A: '24 hours', B: '48 hours', C: '72 hours' },
      correctAnswer: 'C',
      explanationVi: 'Kiện hàng được giữ trong tủ 72 giờ / 3 ngày ("within seventy-two hours").',
      keyVocabulary: [{ word: 'unclaimed', meaningVi: 'không có người đến nhận' }],
    },
    {
      id: 't3-l1-12',
      number: 12,
      contextTitle: 'Dialogue — Buying a Smart Thermostat',
      questionText: 'What convinced the couple to install a smart thermostat?',
      script: [
        {
          speaker: 'Man',
          gender: 'male',
          textEn: 'I wasn’t keen on voice assistants, to be honest.',
          textVi: 'Thật lòng thì anh không hào hứng lắm với trợ lý giọng nói.',
        },
        {
          speaker: 'Woman',
          gender: 'female',
          textEn:
            'Same here, we can disable the voice feature. What won me over was seeing our neighbour’s heating bill drop by twenty per cent last winter.',
          textVi:
            'Em cũng vậy, mình có thể tắt tính năng giọng nói. Điều thuyết phục em là thấy hóa đơn sưởi nhà hàng xóm giảm tới 20% mùa đông năm ngoái.',
        },
      ],
      options: {
        A: 'Its voice assistant feature',
        B: 'Lower winter heating bills',
        C: 'A free installation offer',
      },
      correctAnswer: 'B',
      explanationVi: 'Điều thuyết phục họ là hóa đơn sưởi giảm 20% ("heating bill drop by twenty per cent").',
      keyVocabulary: [{ word: 'win someone over', meaningVi: 'thuyết phục được ai đó' }],
    },
    {
      id: 't3-l1-13',
      number: 13,
      contextTitle: 'Voicemail — Hackathon Team Registration',
      questionText: 'What is the maximum number of people allowed in one hackathon team?',
      script: [
        {
          speaker: 'Organiser',
          gender: 'male',
          textEn:
            'Hi Maya, thanks for entering the weekend Civic Tech Hackathon. You currently have five names listed, whereas our rules cap each team at four members—though solo entries and pairs are welcome too. Could you send an updated roster by Friday?',
          textVi:
            'Chào Maya, cảm ơn bạn đã đăng ký Civic Tech Hackathon cuối tuần. Danh sách hiện tại của bạn có 5 tên, trong khi quy định giới hạn mỗi đội tối đa 4 thành viên—dù thi cá nhân hay theo cặp đều được. Bạn gửi lại danh sách cập nhật trước thứ Sáu nhé?',
        },
      ],
      options: { A: 'Two members', B: 'Four members', C: 'Five members' },
      correctAnswer: 'B',
      explanationVi: 'Quy định giới hạn mỗi đội tối đa 4 thành viên ("cap each team at four members").',
      keyVocabulary: [{ word: 'roster', meaningVi: 'danh sách thành viên đội' }],
    },
  ],
  part2: {
    title: 'Part 2 — Four Speakers on Managing Screen Time',
    topic: 'Listen to four people (A, B, C, D) explaining how they keep a healthy balance with technology.',
    instructionEn:
      'Match each speaker (A–D) with one statement from the list of six options (two statements are not used).',
    options: [
      { id: 'O1', label: 'Charges their smartphone outside the bedroom at night' },
      { id: 'O2', label: 'Switches their phone screen to black-and-white during work hours' },
      { id: 'O3', label: 'Deletes all social media apps from Monday to Friday' },
      { id: 'O4', label: 'Takes a phone-free walk outside every lunchtime' },
      { id: 'O5', label: 'Only checks work emails twice a month' }, // Distractor
      { id: 'O6', label: 'Switched permanently to an old button phone without internet' }, // Distractor
    ],
    speakers: [
      {
        id: 'A',
        number: 14,
        name: 'Speaker A — Hannah',
        gender: 'female',
        script: [
          {
            speaker: 'Hannah',
            gender: 'female',
            textEn:
              'I used to scroll news feeds in bed until past midnight. Last month I bought a cheap £10 alarm clock and started plugging my phone in on the hallway shelf every night at ten. My sleep improved within a week.',
            textVi:
              'Trước đây mình cứ nằm trên giường lướt tin đến quá nửa đêm. Tháng trước mình mua chiếc đồng hồ báo thức rẻ 10 bảng và bắt đầu cắm sạc điện thoại ở kệ ngoài hành lang lúc 10 giờ mỗi tối. Giấc ngủ cải thiện ngay sau một tuần.',
          },
        ],
        correctOptionId: 'O1',
        explanationVi: 'Hannah mua đồng hồ báo thức và sạc điện thoại ngoài hành lang thay vì trong phòng ngủ → O1.',
        keyVocabulary: [{ word: 'scroll', meaningVi: 'lướt màn hình' }],
      },
      {
        id: 'B',
        number: 15,
        name: 'Speaker B — Omar',
        gender: 'male',
        script: [
          {
            speaker: 'Omar',
            gender: 'male',
            textEn:
              'Colourful notification badges were constantly pulling me away from coding. Now I schedule greyscale mode automatically from nine to five. Without bright red icons, my phone looks dull enough that I only check urgent messages.',
            textVi:
              'Mấy chấm thông báo sặc sỡ cứ kéo mình rời khỏi việc viết code. Giờ mình hẹn chế độ màn hình đen trắng tự động từ 9 giờ đến 5 giờ. Không có biểu tượng đỏ rực, điện thoại trông chán hẳn nên mình chỉ xem tin khẩn.',
          },
        ],
        correctOptionId: 'O2',
        explanationVi: 'Omar bật chế độ màn hình đen trắng ("greyscale mode") trong giờ làm việc từ 9 đến 5 giờ → O2.',
        keyVocabulary: [{ word: 'greyscale mode', meaningVi: 'chế độ màn hình đen trắng' }],
      },
      {
        id: 'C',
        number: 16,
        name: 'Speaker C — Priya',
        gender: 'female',
        script: [
          {
            speaker: 'Priya',
            gender: 'female',
            textEn:
              'Working on dual monitors all morning leaves my eyes exhausted. So every day at 12:30 I lock my laptop, leave my mobile on my desk, and walk twenty minutes around the block. Looking at real trees resets my concentration completely.',
            textVi:
              'Làm việc trên hai màn hình cả buổi sáng khiến mắt mình mỏi nhừ. Nên cứ 12:30 mỗi ngày mình khóa laptop, để điện thoại lại trên bàn và đi bộ 20 phút quanh khu phố. Nhìn cây cối thật giúp mình lấy lại sự tập trung hoàn toàn.',
          },
        ],
        correctOptionId: 'O4',
        explanationVi: 'Priya để điện thoại lại trên bàn và đi bộ 20 phút ngoài trời mỗi giờ nghỉ trưa → O4.',
        keyVocabulary: [{ word: 'reset concentration', meaningVi: 'tái tạo sự tập trung' }],
      },
      {
        id: 'D',
        number: 17,
        name: 'Speaker D — Toby',
        gender: 'male',
        script: [
          {
            speaker: 'Toby',
            gender: 'male',
            textEn:
              'I didn’t want to quit social media completely because I follow photography groups there. Instead, I uninstall the apps every Sunday evening and only reinstall them on Saturday morning. My weekday productivity has doubled.',
            textVi:
              'Mình không muốn bỏ hẳn mạng xã hội vì vẫn theo dõi mấy nhóm nhiếp ảnh. Thay vào đó, tối Chủ nhật mình gỡ cài đặt các ứng dụng đó và chỉ cài lại sáng thứ Bảy. Năng suất ngày thường của mình tăng gấp đôi.',
          },
        ],
        correctOptionId: 'O3',
        explanationVi: 'Toby gỡ toàn bộ ứng dụng mạng xã hội từ thứ Hai đến thứ Sáu và chỉ cài lại vào cuối tuần → O3.',
        keyVocabulary: [{ word: 'uninstall', meaningVi: 'gỡ cài đặt ứng dụng' }],
      },
    ],
  },
  part3: {
    title: 'Part 3 — AI Coding & Study Assistants',
    topic: 'A man and a woman from the Tech & Innovation Club discuss using AI tools for learning.',
    instructionEn:
      'Listen to the conversation and decide who expresses each opinion: the Man, the Woman, or Both.',
    script: [
      {
        speaker: 'Man',
        gender: 'male',
        textEn:
          'Have you tried using AI study assistants to explain tricky programming errors? Having an instant tutor available at midnight has saved me hours of frustration.',
        textVi:
          'Cậu đã thử dùng trợ lý học tập AI để giải thích các lỗi lập trình khó chưa? Có một gia sư tức thì lúc nửa đêm giúp mình tiết kiệm hàng giờ bực bội.',
      },
      {
        speaker: 'Woman',
        gender: 'female',
        textEn:
          'Definitely—getting instant explanations when you’re stuck is brilliant, and I use it for debugging too. My worry is that beginners copy entire solutions without understanding a single line of logic.',
        textVi:
          'Chắc chắn rồi—được giải thích ngay khi bí thì quá tuyệt, mình cũng dùng để tìm lỗi. Nỗi lo của mình là người mới cứ sao chép nguyên cả lời giải mà chẳng hiểu nổi một dòng logic nào.',
      },
      {
        speaker: 'Man',
        gender: 'male',
        textEn:
          'That’s a real danger, yet universities shouldn’t ban AI tools altogether. Instead, exams should ask students to explain their code aloud so teachers can verify genuine understanding.',
        textVi:
          'Đó đúng là rủi ro thật, nhưng các trường đại học không nên cấm hoàn toàn công cụ AI. Thay vào đó, bài thi nên yêu cầu sinh viên giải thích trực tiếp đoạn code để giảng viên xác minh họ thực sự hiểu.',
      },
      {
        speaker: 'Woman',
        gender: 'female',
        textEn:
          'I actually love the idea of oral code reviews. Still, I also think AI models sometimes invent fake library functions with total confidence, so students must always verify answers against official documentation.',
        textVi:
          'Mình thực sự thích ý tưởng vấn đáp đánh giá code đấy. Dù vậy, mình cũng thấy các mô hình AI đôi khi tự bịa ra hàm thư viện giả một cách đầy tự tin, nên sinh viên luôn phải kiểm chứng lại với tài liệu chính thức.',
      },
      {
        speaker: 'Man',
        gender: 'male',
        textEn: 'Spot on—treating AI as a helpful assistant rather than an unquestionable authority is the key.',
        textVi: 'Chuẩn luôn—xem AI như trợ lý hữu ích thay vì nguồn chân lý tuyệt đối mới là chìa khóa.',
      },
    ],
    statements: [
      {
        id: 't3-l3-18',
        number: 18,
        statement: 'AI assistants are very helpful for getting quick explanations when stuck on coding errors.',
        correctAnswer: 'Both',
        explanationVi: 'Cả hai đều đồng tình: người đàn ông khen tiết kiệm hàng giờ, người phụ nữ đáp "Definitely—getting instant explanations when you’re stuck is brilliant" → Both.',
        keyVocabulary: [{ word: 'stuck on', meaningVi: 'bị kẹt, bí ở một vấn đề' }],
      },
      {
        id: 't3-l3-19',
        number: 19,
        statement: 'Beginners risk copying complete answers without grasping the underlying logic.',
        correctAnswer: 'Woman',
        explanationVi: 'Người phụ nữ bày tỏ lo ngại người mới sao chép nguyên lời giải mà không hiểu logic → Woman.',
        keyVocabulary: [{ word: 'underlying logic', meaningVi: 'tư duy logic cốt lõi' }],
      },
      {
        id: 't3-l3-20',
        number: 20,
        statement: 'Universities should use spoken code explanations to check real comprehension.',
        correctAnswer: 'Both',
        explanationVi: 'Người đàn ông đề xuất thi giải thích code trực tiếp và người phụ nữ tán thành: "I actually love the idea of oral code reviews" → Both.',
        keyVocabulary: [{ word: 'oral code review', meaningVi: 'đánh giá mã nguồn bằng hình thức vấn đáp' }],
      },
      {
        id: 't3-l3-21',
        number: 21,
        statement: 'Students must double-check AI outputs against official documentation because AI can invent functions.',
        correctAnswer: 'Woman',
        explanationVi: 'Người phụ nữ chỉ ra AI có thể tự bịa hàm thư viện giả nên luôn cần đối chiếu tài liệu chính thức → Woman.',
        keyVocabulary: [{ word: 'official documentation', meaningVi: 'tài liệu kỹ thuật chính thức' }],
      },
    ],
  },
  part4: [
    {
      id: 't3-l4-a',
      label: 'Part 4 — Monologue 1',
      title: 'An HR Director on the Four-Day Tech Workweek Trial',
      instructionEn: 'Listen to an HR director talking about a four-day workweek trial and answer questions 22 and 23.',
      script: [
        {
          speaker: 'Claire Bennett',
          gender: 'female',
          textEn:
            'When our software firm announced a six-month trial of a four-day week at full pay, several department heads feared client deadlines would slip immediately. To make the shorter week work, we didn’t simply cram ten-hour shifts into four days—that only causes burnout. Instead, we ruthlessly cut unnecessary status meetings by half and created quiet two-hour coding blocks every morning. By month six, output actually rose slightly while sick leave fell by a third. The trickiest part was coordinating customer support on Fridays, which we solved by rotating teams between Mondays off and Fridays off.',
          textVi:
            'Khi công ty phần mềm của chúng tôi công bố thử nghiệm 6 tháng làm việc 4 ngày/tuần giữ nguyên lương, vài trưởng bộ phận sợ trễ hạn khách hàng ngay lập tức. Để tuần làm việc ngắn hơn hiệu quả, chúng tôi không dồn ca 10 tiếng vào 4 ngày—cách đó chỉ gây kiệt sức. Thay vào đó, chúng tôi mạnh tay cắt một nửa cuộc họp báo cáo không cần thiết và tạo khung giờ 2 tiếng yên tĩnh mỗi sáng. Đến tháng thứ sáu, sản lượng thậm chí tăng nhẹ còn ngày nghỉ ốm giảm một phần ba. Khâu khó nhất là trực hỗ trợ khách hàng vào thứ Sáu, và chúng tôi giải quyết bằng cách luân phiên nhóm nghỉ thứ Hai và nhóm nghỉ thứ Sáu.',
        },
      ],
      questions: [
        {
          id: 't3-l4-22',
          number: 22,
          questionText: 'How did the company maintain productivity during the four-day week trial?',
          options: {
            A: 'By asking employees to work ten-hour days from Monday to Thursday',
            B: 'By cutting unnecessary meetings and protecting quiet focus blocks',
            C: 'By hiring temporary freelance developers every Friday',
          },
          correctAnswer: 'B',
          explanationVi: 'Công ty không dồn ca 10 tiếng mà cắt giảm một nửa cuộc họp không cần thiết và bảo vệ khung giờ tập trung yên tĩnh → B.',
          keyVocabulary: [{ word: 'burnout', meaningVi: 'kiệt sức nghề nghiệp' }],
        },
        {
          id: 't3-l4-23',
          number: 23,
          questionText: 'How did the firm solve Friday customer support coverage?',
          options: {
            A: 'By closing customer support completely on Fridays',
            B: 'By relying solely on automated chatbots on Fridays',
            C: 'By rotating teams so some took Monday off and others took Friday off',
          },
          correctAnswer: 'C',
          explanationVi: 'Họ luân phiên nhóm nghỉ thứ Hai và nhóm nghỉ thứ Sáu để đảm bảo trực hỗ trợ khách hàng → C.',
          keyVocabulary: [{ word: 'rotate teams', meaningVi: 'luân phiên lịch trực giữa các nhóm' }],
        },
      ],
    },
    {
      id: 't3-l4-b',
      label: 'Part 4 — Monologue 2',
      title: 'A Cybersecurity Researcher on Everyday Online Safety',
      instructionEn: 'Listen to a cybersecurity researcher discussing online habits and answer questions 24 and 25.',
      script: [
        {
          speaker: 'Dr. Kenji Sato',
          gender: 'male',
          textEn:
            'Films love showing hackers cracking complex encryption in dark basements, yet over eighty per cent of real-world account takeovers happen for a far less glamorous reason: people reuse the exact same password across shopping sites, forums, and online banking. When one tiny hobby forum suffers a leak, criminals automatically test those stolen credentials on major banks within minutes. You don’t need to memorise fifty complicated codes—using a reputable password manager alongside two-factor authentication eliminates nearly all everyday risk.',
          textVi:
            'Phim ảnh hay chiếu cảnh tin tặc bẻ khóa mã hóa phức tạp trong tầng hầm tối, nhưng hơn 80% vụ chiếm đoạt tài khoản ngoài đời xảy ra vì lý do kém kịch tính hơn nhiều: mọi người dùng lại đúng một mật khẩu cho trang mua sắm, diễn đàn và ngân hàng trực tuyến. Khi một diễn đàn sở thích nhỏ bị rò rỉ, tội phạm tự động thử ngay thông tin bị đánh cắp đó trên các ngân hàng lớn chỉ trong vài phút. Bạn không cần học thuộc năm mươi mã phức tạp—chỉ cần dùng trình quản lý mật khẩu uy tín cùng xác thực hai yếu tố là loại bỏ gần như mọi rủi ro thường ngày.',
        },
      ],
      questions: [
        {
          id: 't3-l4-24',
          number: 24,
          questionText: 'According to the speaker, what causes most real-world account takeovers?',
          options: {
            A: 'Hackers breaking advanced bank encryption systems',
            B: 'Users reusing the same password across multiple websites',
            C: 'People connecting to home fibre-optic routers',
          },
          correctAnswer: 'B',
          explanationVi: 'Hơn 80% vụ chiếm đoạt tài khoản do người dùng tái sử dụng cùng một mật khẩu ở nhiều trang web → B.',
          keyVocabulary: [{ word: 'stolen credentials', meaningVi: 'thông tin đăng nhập bị đánh cắp' }],
        },
        {
          id: 't3-l4-25',
          number: 25,
          questionText: 'What practical solution does the speaker recommend?',
          options: {
            A: 'Memorising fifty different passwords by heart',
            B: 'Avoiding all online shopping websites permanently',
            C: 'Combining a reputable password manager with two-factor authentication',
          },
          correctAnswer: 'C',
          explanationVi: 'Diễn giả khuyên kết hợp trình quản lý mật khẩu uy tín và xác thực hai yếu tố → C.',
          keyVocabulary: [{ word: 'password manager', meaningVi: 'trình quản lý mật khẩu' }],
        },
      ],
    },
  ],
};

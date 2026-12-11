export const chapters = [
  {
    title: 'Bảy ngày trong tuần', place: 'Đảo Bảy Ngày', icon: '☀️', tone: 'sun', lessons: [0, 1, 6],
    intro: 'Thứ Hai đến Chủ nhật rồi lại bắt đầu tuần mới.',
    remember: ['Một tuần có 7 ngày.', 'Sau Chủ nhật là thứ Hai của tuần mới.', 'Hôm qua lùi 1 ngày; ngày mai tiến 1 ngày.', 'Cùng thứ ở tuần trước hoặc tuần sau cách 7 ngày.']
  },
  {
    title: 'Mười hai tháng', place: 'Vườn Mười Hai Tháng', icon: '🌼', tone: 'mint', lessons: [2, 3],
    intro: 'Mỗi tháng có một vị trí và số ngày riêng.',
    remember: ['Một năm có 12 tháng.', 'Tháng 4, 6, 9, 11 có 30 ngày.', 'Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày.', 'Tháng 2 có 28 hoặc 29 ngày.']
  },
  {
    title: 'Đọc tờ lịch', place: 'Thành Phố Lịch', icon: '🗓️', tone: 'sky', lessons: [4, 5],
    intro: 'Tìm ô ngày và nhìn lên đầu cột để biết thứ.',
    remember: ['Mỗi ô có số là một ngày.', 'Các cột từ thứ Hai đến Chủ nhật.', 'Muốn biết thứ của một ngày: tìm số ngày, rồi nhìn lên đầu cột.']
  },
  {
    title: 'Lịch trong cuộc sống', place: 'Bến Tàu Thời Gian', icon: '🚂', tone: 'peach', lessons: [7, 8, 9],
    intro: 'Dùng lịch để chuẩn bị cho những việc của bé.',
    remember: ['Ngày liền sau: tiến 1 ô. Ngày liền trước: lùi 1 ô.', 'Hết tháng thì chuyển sang ngày 1 của tháng mới.', 'Lịch giúp nhớ sinh nhật, ngày học và các hoạt động.']
  }
];

export const lessonDetails = [
  { lead: 'Một tuần có mấy ngày?', observe: 'Chạm vào từng ngày trên vòng tuần. Sau Chủ nhật, con sẽ gặp lại thứ Hai.', remember: 'Một tuần có 7 ngày, từ thứ Hai đến Chủ nhật.', forms: ['week-count','week-next','week-prev','week-cycle'] },
  { lead: 'Hôm nay ở giữa hai người bạn nào?', observe: 'Chọn một ngày bất kỳ. Nhìn ngày hôm qua ở bên trái và ngày mai ở bên phải.', remember: 'Hôm qua là ngày liền trước; ngày mai là ngày liền sau.', forms: ['day-yesterday','day-tomorrow','day-cross-week'] },
  { lead: 'Một năm có bao nhiêu tháng?', observe: 'Chạm vào những bông hoa tháng. Sau tháng 12 là tháng 1 của năm mới.', remember: 'Một năm có 12 tháng, từ tháng 1 đến tháng 12.', forms: ['month-count','month-next','month-prev','month-first','month-last'] },
  { lead: 'Mọi tháng đều dài như nhau?', observe: 'Chạm vào một tháng để xem tháng ấy có bao nhiêu ngày.', remember: 'Tháng có 30 hoặc 31 ngày; tháng 2 có 28 hoặc 29 ngày.', forms: ['month-length','month-30','month-31','february-length'] },
  { lead: 'Một tờ lịch kể cho con điều gì?', observe: 'Mỗi ô là một ngày. Các số đi lần lượt từ ngày đầu đến ngày cuối tháng.', remember: 'Tờ lịch cho biết ngày, thứ, tháng và năm.', forms: ['first-date','last-date','missing-date'] },
  { lead: 'Ngày 15 là thứ mấy?', observe: 'Tìm ô số 15, rồi nhìn thẳng lên tên thứ ở đầu cột.', remember: 'Tìm số ngày → nhìn đầu cột → đọc thứ.', forms: ['read-weekday','first-weekday','last-weekday'] },
  { lead: 'Tuần sau có cùng thứ không?', observe: 'Chọn một ngày rồi nhảy 7 ô lịch. Thứ của ngày ấy vẫn giống nhau.', remember: 'Cùng thứ ở hai tuần liền nhau cách nhau 7 ngày.', forms: ['week-before','week-after'] },
  { lead: 'Con biết nhảy qua các ô ngày?', observe: 'Dùng mũi tên tiến hoặc lùi. Khi hết tháng, lịch sẽ chuyển sang tháng mới.', remember: 'Tiến 1 ô là ngày sau; lùi 1 ô là ngày trước.', forms: ['date-before','date-after','date-cross-month'] },
  { lead: 'Lịch giúp bé chuẩn bị điều gì?', observe: 'Chọn ngày trên lịch để thử lên kế hoạch cho một hoạt động.', remember: 'Xem lịch để nhớ sinh nhật, ngày học và các cuộc hẹn.', forms: ['birthday-plan','school-return'] },
  { lead: 'Con đã trở thành nhà thám hiểm thời gian!', observe: 'Ôn lại bốn vùng kiến thức rồi thử sức với các câu hỏi tổng hợp.', remember: 'Nhớ thứ tự ngày, số ngày trong tháng, cách đọc lịch và cách tiến lùi ngày.', forms: ['week-cycle','month-next','read-weekday','date-after','month-length'] }
];

export const chapterForLesson = id => chapters.findIndex(chapter => chapter.lessons.includes(id));

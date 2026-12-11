# EasyMath 2
Ứng dụng học toán frontend thuần JavaScript ES modules, không cần backend. Module **Bé khám phá lịch** tại `/calendar` sắp xếp 10 bài học thành bốn vùng kiến thức: tuần, tháng, đọc lịch và ứng dụng. Mỗi bài có bước quan sát, ba câu thực hành và điều cần nhớ. Có tờ ghi nhớ tổng hợp, lịch tương tác và luyện tập năm câu theo từng vùng. Tiến độ và sao lưu trên thiết bị bằng LocalStorage. Giọng Việt dùng Web Speech API, phụ thuộc trình duyệt và hệ điều hành.

## Chạy local
`python -m http.server 8080 --directory public` rồi mở http://localhost:8080. Hoặc `npm install` và `npm run dev`.

## Cloudflare
`npm install`, `npx wrangler login`, `npm run deploy`. Không cần build. URL hiện tại: https://easymath2.nguyenmanhkyk54.workers.dev/calendar.

## Thêm module
Module lịch nằm trong `public/modules/calendar/`: `date.js` xử lý ngày theo lịch, `questions.js` sinh và kiểm tra câu hỏi, `curriculum.js` tổ chức kiến thức lớp 2, `progress.js` lưu tiến độ, `ui.js` hiển thị. Thêm module mới cần khai báo trong `public/modules/index.json` và cập nhật cache của `public/sw.js`. Không có CMS hoặc tài khoản.

## Kiểm thử
`npm test` (Node 18+). Test sinh 1.000 câu cho từng dạng. PWA có cache offline sau lần tải thành công, chưa có icon cài đặt riêng. Không có dữ liệu gửi server. Điểm sao là tổng kết quả tốt nhất từng bài và trò chơi.

## Giới hạn hiện tại
Bộ câu hỏi thực hành hiện dùng đáp án trắc nghiệm; các dạng nối cặp và kéo thả chưa được triển khai. Chưa có đồng bộ tài khoản hoặc thống kê thời gian học. Bộ sinh có 47 dạng để mở rộng về sau, còn luồng học chính chỉ chọn các dạng phù hợp với kiến thức trọng tâm lớp 2.

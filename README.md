# EasyMath 2
MVP frontend thuần JavaScript ES modules, không cần backend. Chủ đề lịch gồm 9 bài, lịch tháng thật, câu hỏi ngẫu nhiên, gợi ý, đọc tiếng Việt bằng Web Speech API, lưu điểm tốt nhất tại thiết bị. Giọng Việt phụ thuộc trình duyệt/hệ điều hành.

## Chạy local
`python -m http.server 8080 --directory public` rồi mở http://localhost:8080. Hoặc `npm install` và `npm run dev`.

## Cloudflare
`npm install`, `npx wrangler login`, `npm run deploy`. Không cần build. Chưa deploy thực tế.

## Thêm module
Tạo public/modules/<id>/manifest.json theo mẫu calendar; khai báo id, title, icon, lessons (mảng cặp tiêu đề/nội dung). Tạo engine.js xuất generate(level,year,month) trả {q,a,options,hint,mark} và calendar(year,month,mark) trả HTML minh họa. Thêm id vào modules/index.json. Đây là interface MVP còn thiên về lịch; cần tổng quát hóa renderer và context cho module hình học/đồng hồ. Cập nhật danh sách cache và phiên bản trong sw.js khi thêm module. Chỉ dùng module tin cậy do lập trình viên quản lý. Không có CMS hoặc tài khoản.

## Kiểm thử
`npm test` (Node 18+). PWA có cache offline sau lần tải thành công, chưa có icon cài đặt riêng. Không có dữ liệu gửi server. Điểm sao là tổng điểm tốt nhất từng bài.

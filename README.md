# Pixel Baby Adventure – Thiệp Mời Tiệc Đầy Tháng Online

Website thiệp mời tiệc **Đầy Tháng (1 tháng tuổi)** theo phong cách game nhập vai pixel-art 16-bit ấm áp, hỗ trợ song ngữ **Tiếng Việt / Tiếng Anh**, tối ưu **SEO Next.js App Router**, xác nhận tham dự (**RSVP**) lưu trực tiếp về **Google Sheets**, và sổ lưu bút lời chúc **Real-time** qua **Supabase**.

---

## Tính năng chính

- **Hành trình game 5 màn 16-bit:**
  - `Màn 0 – Thế Giới Của Bé`: Màn hình mở đầu trên nền mây trôi, nhà mây, ánh trăng và em bé đang ngủ.
  - `Màn 1 – Chào Thiên Thần Nhỏ`: Khu vườn cổ tích pastel với ngôi sao vàng sưu tầm.
  - `Màn 2 – 30 Ngày Yêu Thương`: Phòng ngủ ấm áp với 3 kỷ vật tương tác (gấu bông, bình sữa, lục lạc).
  - `Màn 3 – Ngôi Sao Nhỏ Tỏa Sáng`: Bầu trời sao đêm thắp sáng chòm sao trái tim.
  - `Màn 4 – Tiệc Mừng Đầy Tháng`: Vườn tiệc đầy tháng với bóng bay, pháo giấy, bánh kem 1 tháng tuổi và mở khóa **Thiệp Mời Chính Thức**.
- **Nhân vật pixel-art đồng nhất:** Bé 32×32 pixel giữ nguyên nét mặt, chỏm tóc và bộ đồ mint suốt 5 màn với các tư thế ngủ, vẫy tay, bò, ngồi, vui vẻ và đội mũ tiệc.
- **Đa ngôn ngữ VI / EN:** Chuyển đổi tức thì không cần tải lại trang, lưu lựa chọn vào `localStorage`.
- **Nhạc nền & SFX 16-bit:** Bộ tổng hợp khúc ru Web Audio tích hợp sẵn (không tự phát âm thanh khi chưa bật).
- **Thông tin tiệc & Đếm ngược:** Bộ đếm ngược thời gian thực, nút mở **Google Maps**, **Thêm vào Google Calendar** và tải file `.ics`.
- **Album ảnh đầu đời + Lightbox:** Giữ nguyên ảnh thật sắc nét trong khung viền pixel-art.
- **RSVP thông minh (Google Sheets + Supabase):** Chống spam/bot (honeypot + kiểm tra SĐT Việt Nam + lọc từ khóa), gửi qua API route `/api/rsvp` lưu thẳng vào **Google Sheets** và sao lưu sang **Supabase**.
- **Sổ lưu bút Real-time:** Hiển thị lời chúc mới và lượt thả tim ngay lập tức nhờ **Supabase Realtime**, kèm thông báo nổi (`LiveWishToast`) ở màn thiệp mời. Khi chưa cấu hình backend, ứng dụng tự động dùng chế độ xem trước cục bộ (`localStorage`).
- **Tối ưu SEO Next.js:** `Metadata` đầy đủ, Open Graph / Twitter Card cho link chia sẻ Zalo/Facebook, JSON-LD `SocialEvent`, `robots.txt` và `sitemap.xml`.

---

## Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Icons:** Lucide React
- **Realtime Database:** Supabase (`@supabase/supabase-js`)
- **Spreadsheet Integration:** Google Sheets API v4 (`googleapis`)

---

## Cấu hình thông tin bé & buổi tiệc

Toàn bộ thông tin cá nhân hóa nằm tập trung tại một file duy nhất:

- [`src/config/babyConfig.ts`](src/config/babyConfig.ts): Chỉnh sửa tên bé, biệt danh, ngày sinh, tên ba mẹ, ngày tổ chức, địa chỉ, link Google Maps, 6 ảnh gallery (`public/images/baby/`), 3 kỷ niệm Màn 2, thông tin ngân hàng/QR mừng bé và link nhạc tùy chọn.

---

## Cài đặt & chạy ở máy cá nhân (Local)

**Yêu cầu:** Node.js >= 18.18 (khuyến nghị Node 20 hoặc 22)

1. Cài đặt thư viện:
   ```bash
   npm install
   ```

2. Tạo file biến môi trường từ mẫu:
   ```bash
   cp .env.example .env.local
   ```

3. Chạy môi trường phát triển:
   ```bash
   npm run dev
   ```
   Mở trình duyệt tại [http://localhost:3000](http://localhost:3000).

4. Kiểm tra TypeScript & build production:
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## Hướng dẫn kết nối Supabase (Sổ lưu bút Real-time & Backup RSVP)

1. Tạo một project miễn phí tại [Supabase](https://supabase.com/).
2. Vào **SQL Editor** trên Supabase Dashboard, copy toàn bộ nội dung file [`supabase/schema.sql`](supabase/schema.sql) và bấm **Run** để tạo 2 bảng `rsvp_responses`, `baby_wishes`, function thả tim và bật **Realtime**.
3. Vào **Project Settings → API**, lấy **Project URL** và **anon public key**, điền vào `.env.local` (hoặc Environment Variables trên Vercel):
   ```env
   NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-public-key"
   ```

---

## Hướng dẫn kết nối Google Sheets (Lưu RSVP)

1. Vào [Google Cloud Console](https://console.cloud.google.com/), bật **Google Sheets API**.
2. Tạo **Service Account**, tạo key dạng **JSON** và tải về.
3. Tạo một file Google Sheet mới, chia sẻ quyền **Editor** cho email của Service Account (`client_email`).
4. Điền vào `.env.local` (hoặc Environment Variables trên Vercel):
   ```env
   GOOGLE_SERVICE_ACCOUNT_EMAIL="your-service-account@your-project-id.iam.gserviceaccount.com"
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   GOOGLE_SHEET_ID="id-nam-giua-d-va-edit-tren-url-sheet"
   GOOGLE_SHEET_NAME="RSVP"
   ```
   *(Nên tạo sẵn dòng tiêu đề cột A–H ở tab `RSVP`: `Thời gian | Tên khách | SĐT | Tham dự | Số khách | Lời nhắn | Thiết bị | IP`.)*

---

## Deploy lên Vercel

1. Push code lên GitHub và import repository vào [Vercel](https://vercel.com/).
2. Trong **Project Settings → Environment Variables**, thêm các biến từ `.env.example` (tối thiểu `NEXT_PUBLIC_SITE_URL` để link ảnh Open Graph trên Zalo/Facebook hiển thị chuẩn).
3. Vercel sẽ tự động nhận diện Next.js (`npm install`, `npm run build`) và deploy.

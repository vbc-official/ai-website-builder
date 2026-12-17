---
name: ai-website-builder
description: >-
  Designs and scaffolds conversion-focused business websites and landing pages from
  product descriptions and layout requirements, including information architecture,
  wireframes, responsive HTML/Tailwind CSS, Core Web Vitals, and SEO/OpenGraph tags.
  Activate when the user asks to build a website, landing page, company profile, or
  product showcase ("tạo website", "thiết kế landing page", "làm web bán hàng").
metadata:
  code: AI-01
  title: "AI Website Builder"
  group: "Tiềm năng"
  priority: 2
  target_users: "Chủ doanh nghiệp"
  menu_categories:
    - "Trending"
    - "Popular"
    - "Development"
    - "Business"
  version: "1.0.0"
---

# AI Website Builder

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Chuyển đổi mô tả sản phẩm/dịch vụ của chủ doanh nghiệp thành **kiến trúc website hoàn chỉnh**, wireframe tối ưu chuyển đổi, mã nguồn HTML/CSS/Tailwind responsive mobile-first, tối ưu SEO/OpenGraph, Core Web Vitals và tích hợp đầy đủ tín hiệu uy tín doanh nghiệp Việt Nam.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Yêu cầu **tạo mới website doanh nghiệp, landing page bán hàng, trang giới thiệu sản phẩm/dịch vụ** từ mô tả ý tưởng hoặc bố cục mong muốn.
- Cần **wireframe tối ưu chuyển đổi** (Hero, Social Proof, Value Props, Pricing, FAQ, CTA) trước khi lập trình.
- Muốn **mã nguồn HTML/Tailwind CSS sạch, responsive mobile-first**, sẵn sàng chạy thử hoặc tích hợp vào dự án.
- Cần bổ sung **SEO Meta, OpenGraph, Schema cơ bản** và các điểm chạm chuyển đổi phổ biến tại Việt Nam (Zalo OA, Hotline, Form tư vấn, MST).

Không kích hoạt nếu người dùng chỉ cần sửa một lỗi backend API rời rạc hoặc chỉ viết bài blog SEO thuần túy.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa cung cấp đủ chi tiết, hỏi ngắn gọn tối đa **3 câu** hoặc tự động điền theo **Smart Defaults** và ghi chú rõ để người dùng chỉnh sửa sau:

| Tham số | Câu hỏi khai thác | Smart Default (Nếu bỏ trống) |
| :--- | :--- | :--- |
| **Sản phẩm / Ngành hàng** | Doanh nghiệp bán gì, khách hàng mục tiêu là ai? | Suy luận trực tiếp từ mô tả của người dùng |
| **Mục tiêu chuyển đổi chính** | Muốn khách bấm Mua ngay, Đặt lịch hay Nhắn Zalo? | Đặt lịch tư vấn / Nhắn Zalo + Hotline nổi |
| **Phong cách & Màu sắc** | Tối giản hiện đại, sang trọng hay năng động? | Hiện đại tối giản, nền sáng `#FFFFFF`/`#F8FAFC`, accent `#0F172A` hoặc theo ngành |
| **Stack kỹ thuật** | HTML + Tailwind CDN (chạy ngay) hay React/Next.js? | Single-file HTML5 + Tailwind CSS (dễ xem trước & triển khai) |
| **Tín hiệu uy tín VN** | Có SĐT Hotline, Zalo, Địa chỉ, Mã số thuế (MST)? | Dùng placeholder chuẩn `[HOTLINE]`, `[ZALO_LINK]`, `[MST]` để điền sau |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Thiết kế Kiến trúc Thông tin (Information Architecture)**
   - Xác định luồng đọc từ trên xuống: *Nhận diện vấn đề -> Giải pháp & Giá trị -> Bằng chứng uy tín -> Gói giá/Ưu đãi -> Giải đáp thắc mắc -> Hành động (CTA)*.
   - Giữ thanh điều hướng (Navbar) tối giản ≤ 5 mục + 1 nút CTA nổi bật.
2. **Dựng Wireframe Landing Page Tối ưu Chuyển đổi (6 Khối Cốt Lõi)**
   - **Hero Section:** Headline đánh trúng lợi ích (≤ 10 từ), Subheadline giải thích cách làm, 1 Primary CTA + 1 Secondary CTA, hình ảnh/mockup minh họa rõ ràng.
   - **Social Proof:** Logo đối tác, số lượng khách hàng đã phục vụ hoặc đánh giá sao thực tế.
   - **Value Propositions (3-4 cột):** Lợi ích cốt lõi gắn với kết quả đo lường được (không chỉ liệt kê tính năng khô khan).
   - **Pricing / Gói dịch vụ:** So sánh trực quan 2-3 gói, làm nổi bật gói *Phổ biến nhất (Recommended)*.
   - **FAQ (Accordion):** 4-6 câu hỏi xử lý rào cản mua hàng (bảo hành, thời gian giao, chi phí ẩn).
   - **Footer & Sticky Conversion Bar:** Địa chỉ, Hotline, Zalo, Email, Mã số thuế (MST) doanh nghiệp, chính sách bảo mật.
3. **Cài đặt Responsive Mobile-First & Core Web Vitals**
   - Thiết kế ưu tiên màn hình dọc `375px` trước (`grid-cols-1 md:grid-cols-3`), nút bấm cảm ứng tối thiểu `44x44px`.
   - Ngăn **CLS (Cumulative Layout Shift):** Luôn khai báo `width`/`height` hoặc `aspect-ratio` cho ảnh; dùng `font-display: swap`.
   - Tối ưu **LCP (Largest Contentful Paint):** Không lazy-load ảnh Hero (`loading="eager"`), ưu tiên ảnh WebP nhẹ.
4. **Chuẩn hóa SEO Meta, OpenGraph & Trust Signals Việt Nam**
   - Đầy đủ `<title>` (50-60 ký tự), `<meta name="description">` (140-160 ký tự), `og:title`, `og:description`, `og:image`, `canonical`.
   - Tích hợp nút nổi **Zalo + Gọi Hotline** ở góc dưới màn hình mobile và hiển thị **MST / Giấy phép ĐKKD** ở Footer để tăng độ tin cậy với khách Việt.
5. **Xuất Code Sạch & Hướng dẫn Triển khai**
   - Trả về mã nguồn hoàn chỉnh có cấu trúc semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`), không lỗi console và hướng dẫn mở/deploy nhanh.

### Checklist Tín hiệu Uy tín & Kỹ thuật Bắt buộc

| Nhóm kiểm tra | Yêu cầu cụ thể | Lý do |
| :--- | :--- | :--- |
| **Chuyển đổi VN** | Nút **Zalo**, **Hotline**, Form 2-3 trường (Tên + SĐT) | Khách Việt ưu tiên chat/gọi trực tiếp hơn điền form dài |
| **Pháp lý & Tin cậy** | Tên công ty/hộ KD, **MST**, địa chỉ thực tế ở Footer | Tăng độ tin cậy khi chạy quảng cáo Google/Facebook |
| **Core Web Vitals** | Hero `loading="eager"`, ảnh dưới `loading="lazy"`, rõ `width`/`height` | Tránh giật layout (CLS < 0.1) và tăng tốc độ hiển thị (LCP < 2.5s) |
| **Mobile-First** | Touch target ≥ `44x44px`, font body ≥ `16px`, không tràn ngang | Trên 75% traffic Việt Nam đến từ thiết bị di động |
| **SEO & Share** | 1 thẻ `<h1>`, meta description, `og:image` `1200x630px` | Hiển thị đẹp khi gửi link qua Zalo, Messenger, Facebook |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi kết quả trả về cho người dùng gồm 4 phần rõ ràng:

1. **Sơ đồ Kiến trúc & Wireframe (IA Blueprint):** Danh sách các section theo thứ tự chuyển đổi và mục tiêu từng khối.
2. **Copywriting Khung Nội dung:** Headline, Subheadline, USP, Pricing và FAQ viết sẵn bằng tiếng Việt tự nhiên, thuyết phục.
3. **Mã nguồn HTML/Tailwind CSS Hoàn chỉnh:** Đã nhúng sẵn SEO Meta, OpenGraph, responsive mobile-first, tối ưu Core Web Vitals và nút Zalo/Hotline.
4. **Hướng dẫn Tùy biến & Triển khai:** Các chỗ cần thay logo, ảnh, SĐT, MST và cách đưa lên hosting/Vercel/Netlify.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi hoàn tất câu trả lời, tự rà soát các điểm sau:

- [ ] **Đủ 6 khối chuyển đổi:** Có đủ Hero, Social Proof, Value Props, Pricing (hoặc Bảng dịch vụ), FAQ và Footer/CTA.
- [ ] **Mobile-first & Core Web Vitals:** Bố cục không tràn ngang ở `375px`, ảnh có kích thước/tỷ lệ rõ ràng, ảnh Hero không bị `loading="lazy"`.
- [ ] **SEO & OpenGraph:** Có đủ `title`, `meta description`, `og:title`, `og:description`, `og:image`, thẻ `<h1>` duy nhất.
- [ ] **Tín hiệu uy tín Việt Nam:** Có sẵn vị trí/nút bấm **Zalo**, **Hotline**, **Form nhận tư vấn** và **Mã số thuế (MST)** ở Footer.
- [ ] **Code chuẩn mẫu:** Đã đối chiếu cấu trúc wireframe, SEO head và ví dụ thực thi tại [references/templates.md](./references/templates.md).

### Gợi ý Tối ưu Sau Khi Xuất Bản (Post-Launch Quick Wins)
- Nén toàn bộ ảnh sang định dạng `.webp` (dung lượng < 150KB/ảnh) trước khi đưa lên hosting.
- Gắn thẻ theo dõi (Google Analytics 4, Meta Pixel hoặc TikTok Pixel) vào sự kiện bấm nút **Nhắn Zalo** và **Gọi Hotline** để đo lường tỷ lệ chuyển đổi thực tế.
- Kiểm tra lại trang trên PageSpeed Insights để đảm bảo điểm Performance Mobile đạt ≥ 85.

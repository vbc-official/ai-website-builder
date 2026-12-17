# AI Website Builder — Templates & Worked Example

## 1. Template Khung Wireframe Landing Page Chuyển Đổi Cao

```text
[1. NAVBAR]       Logo | 3-4 Links (Lợi ích, Bảng giá, Đánh giá, FAQ) | CTA: [Nhận tư vấn]
[2. HERO]         H1 (Lợi ích chính <=10 từ) + Subheadline + 2 CTA (Chính/Phụ) | Ảnh/Mockup 16:10 (eager)
[3. SOCIAL PROOF] "Tin dùng bởi X+ doanh nghiệp" + 4-5 Logo đối tác / Rating 4.9/5
[4. VALUE PROPS]  3-4 Cards: Icon + Tiêu đề kết quả + Mô tả 2 dòng
[5. PRICING]      3 Gói (Cơ bản | Phổ biến [Highlight] | Doanh nghiệp) + Nút chọn gói
[6. FAQ]          4-6 Câu hỏi dạng Accordion giải quyết băn khoăn giá, bảo hành, triển khai
[7. FOOTER]       Tên công ty | MST | Địa chỉ | Hotline | Zalo OA | Bản quyền
[8. STICKY BAR]   Mobile: Thanh nổi dưới cùng [Gọi Hotline] | [Chat Zalo ngay]
```

## 2. Template HTML5 Head (SEO, OpenGraph & Core Web Vitals)

```html
<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>[TÊN_THƯƠNG_HIỆU] — [GIÁ_TRỊ_CỐT_LÕI_55_KÝ_TỰ]</title>
  <meta name="description" content="[MÔ_TẢ_NGẮN_150_KÝ_TỰ_CÓ_TỪ_KHÓA_CHÍNH_VÀ_CTA]" />
  <link rel="canonical" href="https://[DOMAIN_CUA_BAN]/" />

  <!-- OpenGraph / Zalo / Facebook Share -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="[TÊN_THƯƠNG_HIỆU] — [TIÊU_ĐỀ_CHIA_SẺ]" />
  <meta property="og:description" content="[MÔ_TẢ_CHIA_SẺ_NGẮN_GỌN]" />
  <meta property="og:image" content="https://[DOMAIN_CUA_BAN]/og-cover.webp" />
  <meta property="og:locale" content="vi_VN" />

  <script src="https://cdn.tailwindcss.com"></script>
</head>
```

## 3. Worked Vietnamese Example: Landing Page "Xưởng Nội Thất An Gia"

**Yêu cầu đầu vào:** Chủ doanh nghiệp cần landing page nhận thiết kế & thi công nội thất căn hộ trọn gói tại TP.HCM, muốn khách để lại SĐT hoặc nhắn Zalo nhận báo giá.

### Bản Thiết Kế Khung Nội Dung & Code Mẫu
- **H1 (Hero):** *"Nội thất căn hộ chuẩn thiết kế — Bàn giao đúng hẹn 25 ngày"*
- **Subheadline:** *"Xưởng sản xuất trực tiếp tại Bình Chánh, không qua trung gian, bảo hành gỗ công nghiệp An Cường 5 năm."*
- **CTA chính:** *"Nhận báo giá qua Zalo"* | **CTA phụ:** *"Xem 20+ công trình thực tế"*
- **Social Proof:** `350+ căn hộ đã bàn giao` • `4.9/5 đánh giá từ cư dân Vinhomes, Masteri`
- **Pricing (3 Gói tham khảo):**
  - *Căn hộ 1PN (Từ 65 triệu)* — Tủ bếp, giường, tủ áo, bàn ăn.
  - *Căn hộ 2PN — Phổ biến (Từ 98 triệu)* — Trọn gói 2 phòng ngủ + phòng khách + miễn phí 3D.
  - *Căn hộ 3PN / Penthouse (Báo giá riêng)* — Đo đạc tận nơi, vật liệu tùy chọn.

```html
<!-- Khối Hero & Trust Signals Việt Nam (Tailwind CSS) -->
<section class="bg-slate-50 py-12 md:py-20 px-4">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
    <div>
      <span class="inline-block bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
        Xưởng sản xuất trực tiếp • Bảo hành 5 năm
      </span>
      <h1 class="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-4">
        Nội thất căn hộ chuẩn thiết kế — Bàn giao đúng 25 ngày
      </h1>
      <p class="text-slate-600 text-base md:text-lg mb-6">
        Thi công trọn gói bằng gỗ An Cường chính hãng, cam kết không phát sinh chi phí ngoài hợp đồng.
      </p>
      <div class="flex flex-col sm:flex-row gap-3">
        <a href="https://zalo.me/0909123456" class="min-h-[44px] inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg">
          Nhận báo giá qua Zalo
        </a>
        <a href="tel:0909123456" class="min-h-[44px] inline-flex items-center justify-center border border-slate-300 bg-white text-slate-800 font-semibold px-6 py-3 rounded-lg">
          Gọi Hotline: 0909 123 456
        </a>
      </div>
    </div>
    <div>
      <img src="/assets/hero-livingroom.webp" width="800" height="500" loading="eager"
           alt="Phòng khách căn hộ thi công thực tế bởi An Gia"
           class="w-full aspect-[16/10] object-cover rounded-2xl shadow-lg" />
    </div>
  </div>
</section>
<footer class="bg-slate-900 text-slate-300 py-8 px-4 text-sm">
  <div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-4">
    <p><strong>Công ty TNHH Nội Thất An Gia</strong> • MST: 031xxxxxxx • Xưởng: Bình Chánh, TP.HCM</p>
    <p>Hotline: 0909 123 456 • Email: lienhe@noithatangia.vn</p>
  </div>
</footer>
```

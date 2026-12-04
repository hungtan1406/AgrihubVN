# Báo Cáo Đối Chiếu Giao Diện: Bản Vercel (`8e129cd`) vs. Phiên Bản Cải Tiến

**Cơ sở đối chiếu:** So sánh trực tiếp giữa bản triển khai trên `https://agrihubvn.vercel.app/vi` (commit `8e129cd`) và phiên bản giao diện cải tiến (**67 file chỉnh sửa/xóa** cùng **12 file/tài nguyên mới**).

---

## Tổng Quan Định Hướng Cải Tiến

Giao diện được nâng cấp toàn diện từ phong cách **"Warm Cream / Organic Bo Tròn"** (nền kem vàng `#faf7ee`, nút và thanh điều hướng dạng viên thuốc `rounded-full`, nhiều khung bo lớn `rounded-3xl` và hiệu ứng chuyển động nặng) sang phong cách **"Clean Botanical-White Enterprise B2B"** (nền trắng tinh khiết `#ffffff` xen kẽ xanh lá nhạt `#f5faf6`, đường kẻ phân tách mảnh kiểu kiến trúc `border-surface-border`, bo góc chuẩn công nghiệp `8px–14px`, ưu tiên tốc độ tải và dữ liệu kỹ thuật B2B).

| Tiêu chí | Bản trên Vercel (`8e129cd`) | Phiên bản Cải tiến |
| :--- | :--- | :--- |
| **Bảng màu nền & chữ** | Nền kem ấm (`#faf7ee`), chữ xanh đậm toàn trang | Nền trắng `#ffffff` xen kẽ `surface-tint` (`#f5faf6`), chữ nội dung `neutral-700`, tiêu đề xanh rừng `#1b5e2e` (tương phản AAA) |
| **Hình khối & Bo góc** | Bo tròn mạnh (`rounded-full`, `24px–32px`), đổ bóng dày | Bo góc chuẩn B2B (`rounded-lg` đến `rounded-xl`, `8px–14px`), khung lưới kẻ viền mảnh (`divide-x`, `divide-y`) |
| **Hiệu ứng & Bundle JS** | Phụ thuộc `framer-motion` (`MotionProvider`, `FadeIn`, `StaggerContainer`, `AnimatePresence`) | Gỡ bỏ hoàn toàn các wrapper animation JS nặng, chuyển sang CSS transitions nhẹ, tuân thủ `prefers-reduced-motion` |
| **Hệ thống Icon** | Dùng lẫn emoji (`✨`, `🌾`, `🍓`, `📦`, `⏳`, `🌡️`, `📅`, `📍`, `📰`) và SVG rời rạc | Bộ vector icon công nghiệp đồng bộ nét `1.5px` trong [B2bIcons.tsx](../components/icons/B2bIcons.tsx) |
| **Luồng xin mẫu R&D** | Chỉ dẫn link cuộn xuống `#bao-gia` hoặc sang `/contact` | Mở trực tiếp **Modal đăng ký mẫu thử R&D** cho phép chọn/tìm kiếm **nhiều SKU cùng lúc** ngay trên mọi thẻ và trang sản phẩm |

---

## 1. Hệ Thống Thiết Kế (Design System), Layout & Tài Nguyên Tĩnh

- **Chuẩn hóa Token màu sắc & Bo góc ([tailwind.config.ts](../tailwind.config.ts), [globals.css](../app/globals.css)):**
  - Bổ sung bộ token `surface` (`base`, `tint`, `muted`, `border`, `card`) và `accent.mangoHover`, tinh chỉnh lại dải màu `primary` tươi và sắc nét hơn trên nền trắng.
  - Thu gọn thang `borderRadius` (`sm: 4px`, `md: 10px`, `lg: 12px`, `xl: 14px`) thay cho kiểu bo tròn quá mức trước đây.
- **Loại bỏ thư viện Animation dư thừa ([app/[lang]/layout.tsx](../app/%5Blang%5D/layout.tsx)):**
  - Xóa bỏ `MotionProvider`, `FadeIn.tsx`, `StaggerContainer.tsx`, `ScrollProgress.tsx` giúp giảm JS hydration trên toàn bộ các trang Server Components.
- **Chuẩn hóa Nút bấm & Vùng chạm WCAG ([Button.tsx](../components/Button.tsx)):**
  - Đổi từ `rounded-full` sang `rounded-lg`, bổ sung chiều cao tối thiểu chuẩn cảm ứng (`min-h-[40px]`, `min-h-[44px]`, `min-h-[48px]`).
  - Biến thể `pill` đổi từ màu lúa mạch trầm (`bg-cream-300`) sang sắc xanh thực vật sáng (`bg-primary-50` + viền `border-primary-200/90`); biến thể `outline` dùng viền `border-primary-leaf` sắc nét trên nền trắng.
- **Nâng cấp Tiêu đề Phân khu ([SectionTitle.tsx](../components/SectionTitle.tsx)):**
  - Nhãn phụ (badge) căn trái chuyển sang thanh nhấn dọc biên tập (`border-l-2 border-primary-leaf pl-2.5`) thay cho khung viên thuốc.
  - Bổ sung prop `action` cho phép gắn nút điều hướng nằm ngang hàng bên phải tiêu đề kèm đường gạch chân phân tách (`border-b border-surface-border`).
- **Tối ưu Assets, Favicon & Trang 404 ([app/layout.tsx](../app/layout.tsx), [not-found.tsx](../app/not-found.tsx)):**
  - Thêm bộ icon chuẩn kích thước (`favicon-32.png`, `icon-192.png`, `apple-touch-icon.png`) và ảnh chia sẻ mạng xã hội `og-default.jpg` (`1200x630`) thay vì dùng chung file logo gốc.
  - Xóa ~6.8 MB ảnh PNG cũ không còn sử dụng (`Banner1–3.png`, `logo-raw.png`, `logo-transparent.png`, `logo.png`).
  - Thêm trang [not-found.tsx](../app/not-found.tsx) chuyên biệt với điều hướng về Danh mục sản phẩm và Báo giá B2B.

---

## 2. Header, Thanh Điều Hướng & Chuyển Đổi Ngôn Ngữ

- **Header phong cách doanh nghiệp ([Header.tsx](../components/Header.tsx)):**
  - Thay thanh menu viên thuốc màu kem (`bg-cream-300/90 rounded-full` + hiệu ứng trượt `layoutId` của Framer Motion) bằng thanh Header nền trắng trong suốt (`bg-white/95 backdrop-blur-md border-b border-surface-border`), đánh dấu trang đang mở bằng gạch chân xanh lá tinh gọn (`h-0.5 bg-primary-leaf`).
  - Nút mở menu trên mobile nâng lên kích thước chuẩn `44x44px` (`w-11 h-11`), bổ sung đầy đủ `aria-expanded` và nhãn trợ năng đa ngôn ngữ (`primaryNavLabel`, `mobileNavLabel`, `toggleMenuLabel`).
- **Bộ chọn ngôn ngữ thông minh hơn ([LanguageSelect.tsx](../components/LanguageSelect.tsx)):**
  - Hiển thị **cả Quốc kỳ + Tên ngôn ngữ** (`Tiếng Việt` / `English` / `中文`) trên nút bấm thay vì chỉ hiện mỗi lá cờ nhỏ như bản cũ.
  - Giữ nguyên query string (`?category=...`, `?product=...`) và anchor hash (`#...`) khi người dùng đổi ngôn ngữ.
  - Hỗ trợ đóng bằng phím `Escape` và dùng `useId()` cho `clipPath` cờ Anh để tránh trùng lặp ID SVG trong DOM.
- **Tinh chỉnh Footer ([Footer.tsx](../components/Footer.tsx)):**
  - Đổi vạch nhấn tiêu đề cột sang màu vàng hổ phách (`border-accent-mango`), đổi nút CTA cuối trang sang màu `amber` nổi bật trên nền xanh đậm, và xử lý dấu hai chấm (`：`) cho tiếng Trung.

---

## 3. Trang Chủ (`/vi`) — Đối Chiếu Chi Tiết 8 Phân Khu

1. **Hero Banner & Background Slider ([HomeHero.tsx](../components/home/HomeHero.tsx), [HeroBackgroundSlider.tsx](../components/HeroBackgroundSlider.tsx)):**
   - **Đảo thứ tự ưu tiên CTA:** Đưa nút chuyển đổi chính **"Tư vấn báo giá"** (`variant="amber"`) lên vị trí đầu tiên bên trái, nút **"Đăng ký mẫu thử"** (`variant="primary"`) sang bên phải.
   - **Tối ưu khung nhìn mobile:** Áp dụng tỷ lệ `aspect-[4/5]` trên màn hình nhỏ và căn ảnh `object-right sm:object-center` để chủ thể sản phẩm không bị cắt khuất.
   - **Nâng cấp Slider:** Thêm hiệu ứng zoom chậm tinh tế (`scale-[1.035]` trong 6 giây), hỗ trợ **vuốt cảm ứng (touch swipe)** trên điện thoại, điều hướng phím mũi tên trái/phải, và tự động tạm dừng slideshow khi cuộn khuất tầm nhìn (`IntersectionObserver`) hoặc chuyển tab trình duyệt (`visibilitychange`).
2. **Về Agrihub ([HomeAboutSection.tsx](../components/home/HomeAboutSection.tsx)):**
   - Bỏ khung thẻ bo tròn lồng nhau, trình bày dạng bố cục biên tập 5/7 thoáng đãng trực tiếp trên nền trắng.
   - Bổ sung **2 khối chỉ số xác thực (Verified Proof)** ngăn cách bởi đường viền mảnh: hệ thống quản lý chất lượng (`HACCP · FSSC 22000 · ISO 22000`) và vùng nguyên liệu trái cây nhiệt đới.
3. **Danh Mục Nguyên Liệu Nổi Bật ([HomeProductsSection.tsx](../components/home/HomeProductsSection.tsx), [HomeProductShowcase.tsx](../components/HomeProductShowcase.tsx)):**
   - Đưa nút "Xem toàn bộ danh mục" lên góc phải tiêu đề trên desktop (tự động gắn tham số `?category=...` theo tab đang chọn).
   - Thay thanh tab viên thuốc màu kem bằng thanh `tablist` chuẩn ARIA trên nền trắng.
   - **Hiển thị đầy đủ cả link "Xem TDS Spec" lẫn nút "Xin mẫu test"** trên từng thẻ sản phẩm trang chủ (thay vì ẩn TDS trên trang chủ như trước), đồng thời bấm "Xin mẫu test" sẽ mở ngay `SampleRequestModal`.
4. **Chuỗi Cung Ứng & Gia Công OEM/ODM ([HomeOemSection.tsx](../components/home/HomeOemSection.tsx)):**
   - Bổ sung `SectionTitle` đầy đủ và đánh số thứ tự công đoạn `01` – `02` – `03` kiểu công nghiệp bên dưới từng ảnh.
   - Chuyển banner kêu gọi OEM/ODM từ khối nền tối nặng nề sang dải callout sáng (`bg-surface-tint`) đồng bộ kiến trúc trang.
5. **Sự Kiện & Triển Lãm Quốc Tế ([HomeEventsSection.tsx](../components/home/HomeEventsSection.tsx)):**
   - **Thay đổi bố cục đột phá:** Bỏ lưới 3 thẻ dọc có khung ảnh giả 16:9 trống (`Agrihub Event`) khi sự kiện chưa có ảnh; thay bằng **Bảng lịch trình triển lãm quốc tế (Trade Show Schedule Ledger)** 3 cột ngang chuyên nghiệp (Thời gian & Địa điểm | Tên triển lãm & Tóm tắt | Ảnh thực tế thu nhỏ nếu có + Link chi tiết).
6. **Tiêu Chuẩn Chất Lượng & Chứng Nhận ([HomeQualitySection.tsx](../components/home/HomeQualitySection.tsx)):**
   - Hợp nhất 3 thẻ rời thành khung lưới chứng nhận liền mạch (`divide-x`), căn chỉnh tỷ lệ hiển thị logo FSSC 22000 (`mix-blend-multiply`).
   - **Thêm mới Dải cam kết kiểm nghiệm COA theo lô (Batch COA Verification Strip)** gồm 3 hạng mục rõ ràng: *Chỉ tiêu Hóa lý*, *Kiểm soát Vi sinh*, và *Dư lượng & Kim loại nặng*.
7. **Tin Tức & Hoạt Động ([HomeNewsSection.tsx](../components/home/HomeNewsSection.tsx), [NewsCoverImage.tsx](../components/home/NewsCoverImage.tsx)):**
   - Bố cục lưới tự thích ứng thông minh theo số lượng bài (1 bài dạng ngang 12 cột, 3 bài có bài dẫn đầu rộng trên tablet).
   - Thêm component mới [NewsCoverImage.tsx](../components/home/NewsCoverImage.tsx): tự động quét 4 góc ảnh bằng Canvas để nhận diện ảnh thiết kế nền trắng (hiển thị `object-contain` không bị cắt chữ) so với ảnh chụp thực tế (`object-cover`), kèm khung bìa typographic sang trọng khi bài viết không có ảnh.
   - Bổ sung bài viết mặc định thứ 3 về chuẩn hóa hồ sơ COA để lưới 3 cột luôn cân đối.
8. **Khu Vực Báo Giá & Mẫu Thử Cuối Trang ([HomeQuoteSection.tsx](../components/home/HomeQuoteSection.tsx)):**
   - Chuyển từ khối nền xanh đậm căn giữa sang **bố cục Bàn tiếp nhận thương mại & Lab R&D 2 cột (5/7)**: cột trái nêu rõ các cam kết SLA định lượng (thời gian phản hồi báo giá, gửi mẫu R&D, hồ sơ chứng từ), cột phải là Form cấu trúc sẵn danh mục sản phẩm.

---

## 4. Thẻ Sản Phẩm, Trang Danh Mục (`/vi/products`) & Modal Mẫu Thử Đa SKU

- **Thiết kế lại Thẻ Sản Phẩm ([ProductCard.tsx](../components/ProductCard.tsx)):**
  - Khung ảnh tỷ lệ `1:1` nền trắng studio tràn viền trên, đưa nhãn phương pháp chế biến (ví dụ: *Bột sấy phun*, *Sấy thăng hoa*) lên góc trái trên của khung ảnh với chấm tròn xanh nhận diện thống nhất (thay cho nhiều màu xanh/đỏ/cam/tím lộn xộn trước đây).
  - **Thêm đoạn mô tả ngắn 2 dòng (`description`)** cho từng nguyên liệu nhờ hàm `resolveProductCardDescription` trong [product-tech-data.ts](../lib/i18n/product-tech-data.ts).
  - Xử lý fallback tự động khi ảnh lỗi (`onError`) bằng khung mẫu chuẩn `PackageDrumIcon`.
- **Phân trang & Đồng bộ URL trên Trang Danh Mục ([ProductsFilterGrid.tsx](../components/ProductsFilterGrid.tsx), [Pagination.tsx](../components/Pagination.tsx)):**
  - **Thêm mới phân trang ([Pagination.tsx](../components/Pagination.tsx))** hiển thị 9 sản phẩm/trang kèm bộ đếm *"Hiển thị X–Y trong tổng số Z nguyên liệu"* và tự động cuộn mượt lên đầu danh mục khi sang trang.
  - **Đồng bộ 2 chiều với URL (`?category=...&page=...`):** Hỗ trợ nút Back/Forward trình duyệt (`popstate`) và chia sẻ link lọc danh mục trực tiếp.
- **Hệ thống Chọn & Đăng Ký Mẫu Thử Đa Sản Phẩm Mới ([SampleRequestModal.tsx](../components/SampleRequestModal.tsx), [SampleProductPicker.tsx](../components/SampleProductPicker.tsx), [sample-catalog.ts](../lib/sample-catalog.ts)):**
  - Cho phép khách mua B2B bấm **"Xin mẫu test"** để mở popup ngay tại chỗ, tìm kiếm và **thêm nhiều nguyên liệu (multi-SKU) vào cùng một yêu cầu mẫu thử**, chọn khối lượng mẫu (`100g`, `500g`, `1kg–2kg`) và tự động suy luận nhóm danh mục gửi về hệ thống.
  - Tích hợp cùng bộ chọn `SampleProductPicker` này vào bên trong [ContactForm.tsx](../components/ContactForm.tsx).

---

## 5. Trang Chi Tiết Sản Phẩm (`/vi/products/[slug]`)

Toàn bộ 7 phân khu kỹ thuật trên trang chi tiết ([app/[lang]/products/[slug]/page.tsx](../app/%5Blang%5D/products/%5Bslug%5D/page.tsx)) được chuyển từ các hộp thẻ rời rạc sang cấu trúc **Datasheet Kỹ Thuật Công Nghiệp** liền mạch:

- **Khối đầu trang ([ProductHeroSection.tsx](../components/product/ProductHeroSection.tsx)):** Bố cục 5/7 cân đối; hiển thị thêm tên tiếng Anh quốc tế phía trên tên tiếng Việt ở bản `/vi`; thay các thẻ highlight viên thuốc bằng danh sách 3 cột có icon xác nhận `CheckBadgeIcon`; nút *"Nhận mẫu thử R&D"* mở trực tiếp `SampleRequestModal` có sẵn sản phẩm hiện tại. (Đã xóa file `ProductDetailActions.tsx` dư thừa).
- **Quy trình 5 công đoạn ([ProductProcessStepper.tsx](../components/product/ProductProcessStepper.tsx)):** Chuyển sang thanh timeline 5 cột nối liền (`<ol>` với `divide-x`), loại bỏ các vòng tròn màu mè và icon khóa emoji.
- **Lợi thế cung ứng ([ProductValueGrid.tsx](../components/product/ProductValueGrid.tsx)):** Chuyển sang ma trận `2x2` kẻ đường mảnh kiến trúc với `CheckBadgeIcon`.
- **Ma trận ứng dụng F&B ([ProductApplicationsMatrix.tsx](../components/product/ProductApplicationsMatrix.tsx)):** Thay toàn bộ emoji (`🥤`, `🥛`, `🥐`, `🥣`, `🍯`, `ℹ️`) bằng vector icon chuyên ngành `ApplicationCategoryIcon` và `InfoCircleIcon`.
- **Quy cách đóng gói & Bảo quản ([ProductLogisticsStrip.tsx](../components/product/ProductLogisticsStrip.tsx)):** Đổi từ 3 hộp thẻ cảm tính sang **Bảng thông số kỹ thuật 3 cột (`<dl>`)** gồm *Hạng mục quy cách* – *Tiêu chuẩn áp dụng* – *Đối chiếu lô hàng*, dùng bộ icon `PackageDrumIcon`, `ShelfLifeIcon`, `ThermometerSnowIcon`.
- **Tư vấn đối tác & FAQ kỹ thuật ([ProductPartnerAdvisory.tsx](../components/product/ProductPartnerAdvisory.tsx), [ProductTechnicalFaq.tsx](../components/product/ProductTechnicalFaq.tsx)):** Chuẩn hóa đa ngôn ngữ cho toàn bộ nhãn phụ thông qua `getProductDetailUiLabels`; FAQ chuyển sang dạng accordion kẻ dòng đánh số `01`, `02` gọn gàng.

---

## 6. Các Trang Giới Thiệu, Tin Tức & Liên Hệ

- **Trang Giới Thiệu (`/vi/about-us` — [about-us/page.tsx](../app/%5Blang%5D/about-us/page.tsx), [PartnerCarousel.tsx](../components/PartnerCarousel.tsx)):**
  - Phần Tầm nhìn thiết kế lại dạng 2 cột biên tập (5/7); các trụ cột đánh số `01–04` trong khung lưới liền mạch.
  - **Logo đối tác ([PartnerCarousel.tsx](../components/PartnerCarousel.tsx)):** Thay dải băng chuyền cuộn vô tận (`animate-marquee` nhân bản 4 lần mảng logo) bằng **Lưới 5 cột cố định chuẩn mực**, giúp người mua B2B quan sát rõ từng đối tác ngay lập tức.
  - **Thêm mới khối Thị trường Xuất khẩu & Hội chợ Quốc tế (`globalFootprint`)** liệt kê rõ các thị trường và triển lãm tham gia.
  - Phần *"Tại sao chọn Agrihub"* bổ sung **chỉ số định lượng (`metric`)** trên mỗi trụ cột và thay emoji bằng `WhyChooseIcon`.
- **Trang Danh Sách & Chi Tiết Tin Tức (`/vi/news`, `/vi/news/[slug]` — [news/page.tsx](../app/%5Blang%5D/news/page.tsx), [news/[slug]/page.tsx](../app/%5Blang%5D/news/%5Bslug%5D/page.tsx)):**
  - Danh sách tin: không còn hiển thị khung trống có emoji `📰` khi bài viết không có ảnh; thẻ sự kiện có hộp lịch trình riêng với `TradeFairIcon`; dải CTA cuối trang chuyển sang bố cục ngang thoáng mắt.
  - Chi tiết bài viết: thu gọn độ rộng bài đọc về chuẩn biên tập `max-w-3xl` (`< 75ch` dễ đọc hơn hẳn khung tràn toàn chiều ngang cũ), đưa ảnh đại diện `16:9` vào bên trong phần mở đầu bài viết thay vì banner cắt ngang màn hình.
  - **Làm sạch dữ liệu CMS ([wordpress.ts](../lib/wordpress.ts)):** Thêm `normalizeNewsTitle` và `extractCleanNewsExcerpt` tự động cắt bỏ hậu tố `| Agrihub`, loại bỏ lỗi lặp lại tiêu đề hoặc dính đề mục in đậm (`1. Tổng quan...`) ở đầu đoạn tóm tắt bài viết WordPress.
- **Trang Liên Hệ (`/vi/contact` — [contact/page.tsx](../app/%5Blang%5D/contact/page.tsx)):**
  - Chuyển sang lưới 12 cột (`4/8`), phân biệt rõ icon Trụ sở chính (`HeadquartersIcon`) và Nhà máy sản xuất (`FactoryPlantIcon`), làm mới thẻ cam kết dịch vụ SLA và tích hợp bộ chọn nhiều sản phẩm vào Form.

---

## 7. Form B2B, Bảo Mật API & Chuẩn Hóa SEO Đa Ngôn Ngữ

- **Tinh gọn Form & Modal Tài liệu ([ContactForm.tsx](../components/ContactForm.tsx), [SpecSheetModal.tsx](../components/SpecSheetModal.tsx)):**
  - Gắn `useId()` liên kết đầy đủ `htmlFor` / `id` cho toàn bộ ô nhập liệu (chuẩn Accessibility), lược bỏ dãy nút chọn tài liệu nội bộ rườm rà trong form mẫu thử để tăng tỷ lệ điền form, và chuẩn hóa toàn bộ chuỗi văn bản đa ngôn ngữ.
  - [SpecSheetModal.tsx](../components/SpecSheetModal.tsx) loại bỏ `framer-motion`, hỗ trợ đóng bằng phím `Escape`, chuẩn hóa `aria-modal` và `aria-labelledby`.
- **Bảo vệ API Báo giá ([app/api/quote/route.ts](../app/api/quote/route.ts)):**
  - Bổ sung **Rate Limiting theo IP** (tối đa 6 yêu cầu/phút), giới hạn độ dài từng trường dữ liệu (`cleanField`), timeout `8000ms` cho Google Sheets Webhook và trả thông báo lỗi đúng theo ngôn ngữ `vi` / `en` / `zh`.
- **SEO, Sitemap & Điều hướng Locale ([seo.ts](../lib/seo.ts), [sitemap.ts](../app/sitemap.ts), [proxy.ts](../proxy.ts), [JsonLdOrganization.tsx](../components/JsonLdOrganization.tsx), [DocumentLangSync.tsx](../components/DocumentLangSync.tsx)):**
  - Sửa mã ngôn ngữ hreflang tiếng Trung thành chuẩn `zh-CN` trên cả Metadata, Sitemap và thuộc tính `<html lang="zh-CN">`.
  - Chạy song song `Promise.all` khi lấy danh sách slug trong `sitemap.ts` và dữ liệu sản phẩm trong các trang Server Component để tăng tốc độ build/render.
  - Cập nhật địa chỉ trụ sở chính xác (`91 Dang Dung, Tan Dinh Ward, Ho Chi Minh City`) và danh mục năng lực IQF / FSSC 22000 trong dữ liệu có cấu trúc JSON-LD.
  - Trong [proxy.ts](../proxy.ts), khi request không gửi header `accept-language`, mặc định điều hướng về `vi` (`defaultLocale`) khớp với `x-default`.

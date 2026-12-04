# Thiết kế website Agrihub – Tiêu chí đánh giá và nghiệm thu

**Mục tiêu:** cải tiến hình ảnh, layout chuyên nghiệp, đáng tin cậy, có năng lực cung ứng, đạt tiêu chuẩn quốc tế.

## Cách sử dụng file này

- Dùng sau khi hoàn thành từng trang hoặc từng giai đoạn để kiểm tra, không dùng làm hướng dẫn viết code.
- Mỗi hạng mục đánh giá: **Đạt** / **Chưa đạt** / **Không áp dụng** (kèm lý do).
- Trang trọng yếu cần kiểm tra: xem danh sách SITEMAP trong `.agent/rules/agrihub.md`
  (Trang chủ, Về chúng tôi, Danh mục sản phẩm, Chi tiết sản phẩm, Tin tức & Sự kiện, Liên hệ & Báo giá).
- Ma trận kiểm thử bắt buộc cho mỗi trang trọng yếu:

| | Mobile (375px) | Tablet (768px) | Desktop (1280px) |
|---|---|---|---|
| Tiếng Việt (/vi) | | | |
| Tiếng Anh (/en) | | | |
| Tiếng Trung giản thể (/zh) | | | |

## Phần 1. Bảng tiêu chí đánh giá và nghiệm thu

### 1. Nhận diện thương hiệu
- **Mục tiêu:** Agrihub là doanh nghiệp cung cấp và xuất khẩu nguyên liệu nông sản chế biến chuyên nghiệp.
- **Tiêu chí đo lường:**
  - [ ] Logo, màu sắc, font chữ và phong cách hình ảnh nhất quán trên 100% trang chính
  - [ ] Nhận diện rõ lĩnh vực B2B nông sản
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 2. Bố cục tổng thể (Layout)
- **Mục tiêu:** Giao diện có thứ bậc thông tin rõ ràng, khách hàng dễ tìm sản phẩm và năng lực cung ứng.
- **Tiêu chí đo lường:**
  - [ ] 100% trang chính có cấu trúc thống nhất
  - [ ] Tiêu đề, nội dung, hình ảnh và CTA được phân cấp rõ
  - [ ] Không có phần tử chồng lấn hoặc lệch bố cục
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 3. Hình ảnh, banner
- **Mục tiêu:** Ngay khi vào trang chủ, khách hàng hiểu Agrihub cung cấp sản phẩm gì và phục vụ đối tượng nào.
- **Tiêu chí đo lường:**
  - [ ] Banner thể hiện đúng nguyên liệu nông sản chế biến
  - [ ] Có tiêu đề định vị, thông điệp chính và CTA
  - [ ] Hình ảnh rõ nét, không vỡ hoặc méo (định dạng `.webp` tối ưu kèm lớp phủ đọc rõ chữ)
  - [ ] Tỷ lệ banner đúng chuẩn hiện hành: `4:5` trên mobile, slider chiều cao linh hoạt tối thiểu `520px–580px` trên tablet/desktop
  - [ ] Hiển thị tốt trên desktop và mobile, tôn trọng `prefers-reduced-motion`
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 4. Hình ảnh sản phẩm
- **Mục tiêu:** Thể hiện sản phẩm chân thực, rõ đặc tính và phù hợp nhu cầu đánh giá nguyên liệu của nhà máy.
- **Tiêu chí đo lường:**
  - [ ] 100% hình ảnh rõ nét, đúng sản phẩm (hoặc hiển thị khung fallback B2B chuẩn khi SKU chưa có ảnh)
  - [ ] Thể hiện được màu sắc, kết cấu trên nền trắng sạch
  - [ ] Tỷ lệ khung hình và cách trình bày đồng nhất (khung vuông `1:1` nền trắng `object-contain`, hiển thị qua `next/image` WebP/AVIF)
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 5. Layout danh mục sản phẩm
- **Mục tiêu:** Giúp khách hàng nhanh chóng tìm thấy nhóm bột trái cây, trái cây sấy, trái cây đông lạnh (IQF), nước cốt/nước ép cô đặc và các nguyên liệu liên quan.
- **Tiêu chí đo lường:**
  - [ ] Bộ lọc nhóm danh mục và thanh tìm kiếm hoạt động rõ ràng
  - [ ] Tên sản phẩm dễ đọc, được bản địa hóa đúng theo từng ngôn ngữ (`vi`, `en`, `zh`)
  - [ ] Khung ảnh `1:1` nền trắng, badge phân loại, tên sản phẩm và bộ đôi hành động ("Xem TDS Spec" & "Xin mẫu test") được bố trí nhất quán
  - [ ] Không để danh mục quan trọng bị khuất
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 6. Khu vực chứng minh năng lực
- **Mục tiêu:** Tạo niềm tin thông qua hình ảnh vùng trồng, nhà máy, quy trình sản xuất, chứng nhận và sự kiện quốc tế.
- **Tiêu chí đo lường:**
  - [ ] Có khu vực riêng cho từng nhóm bằng chứng
  - [ ] Sử dụng ảnh thực tế hoặc tài liệu xác thực
  - [ ] Chứng nhận hiển thị đủ rõ để nhận diện
  - [ ] Không sử dụng hình ảnh minh họa gây hiểu nhầm về năng lực thực tế
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 7. Typography và khả năng đọc
- **Mục tiêu:** Tạo cảm giác chuyên nghiệp, dễ đọc, phù hợp khách hàng doanh nghiệp trong nước và quốc tế.
- **Tiêu chí đo lường:**
  - [ ] Hệ thống font, kích thước tiêu đề, nội dung và chú thích thống nhất
  - [ ] Độ tương phản đủ tốt (WCAG AA: tối thiểu 4.5:1 chữ thường)
  - [ ] Không bị cắt chữ, lỗi font hoặc tràn dòng bất thường trên các thiết bị
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 8. Màu sắc và khoảng trắng
- **Mục tiêu:** Tạo cảm giác sạch sẽ, hiện đại, gắn với nông sản nhưng không quá nhiều màu hoặc rối mắt.
- **Tiêu chí đo lường:**
  - [ ] Màu thương hiệu được sử dụng nhất quán
  - [ ] Màu CTA nổi bật có chủ đích
  - [ ] Khoảng cách giữa các section hợp lý
  - [ ] Không có vùng nội dung quá dày đặc hoặc quá trống
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 9. Layout trang chi tiết sản phẩm
- **Mục tiêu:** Cho phép khách hàng đánh giá sản phẩm theo cấu trúc thông tin rõ ràng, không phải tìm kiếm qua nhiều trang.
- **Tiêu chí đo lường:**
  - [ ] Có đủ khối Hero sản phẩm (ảnh `1:1` nền trắng, badge công nghệ, chứng nhận `ISO 22000 • HACCP • FDA COMPLIANT`, điểm nổi bật, 3 nút CTA Báo giá / Tư vấn kỹ thuật / Mẫu thử R&D), quy trình sản xuất, giá trị kỹ thuật, ma trận ứng dụng F&B, quy cách đóng gói/bảo quản và FAQ kỹ thuật
  - [ ] Các thông tin quan trọng (công nghệ chế biến, điểm nổi bật, CTA chuyển đổi) được ưu tiên hiển thị ngay phía trên
  - [ ] Bố cục nhất quán giữa các trang sản phẩm
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 10. Nút CTA và khu vực liên hệ
- **Mục tiêu:** Làm nổi bật các hành động như Request a Quote, Request a Sample và Contact Us.
- **Tiêu chí đo lường:**
  - [ ] CTA dễ nhận diện, có vị trí hợp lý và thiết kế đồng nhất theo 3 cấp kích thước (`sm`/`md`/`lg`)
  - [ ] Liên kết hoạt động chính xác (dẫn về `#bao-gia` hoặc `/[lang]/contact`, tự điền sản phẩm/loại yêu cầu khi đi từ trang sản phẩm)
  - [ ] Form hoặc thông tin liên hệ không bị che khuất, gửi dữ liệu thành công qua `/api/quote`
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 11. Giao diện đa ngôn ngữ
- **Mục tiêu:** Đảm bảo trải nghiệm nhất quán trên tiếng Việt, tiếng Anh và tiếng Trung giản thể.
- **Tiêu chí đo lường:**
  - [ ] 100% trang trọng yếu được kiểm tra ở cả ba ngôn ngữ (`/vi`, `/en`, `/zh`)
  - [ ] Không lỗi font tiếng Trung (fallback CJK hoạt động tốt)
  - [ ] Không tràn chữ, lệch nút hoặc vỡ layout khi nội dung dài/ngắn khác nhau
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 12. Responsive trên các thiết bị
- **Mục tiêu:** Website dễ sử dụng trên desktop, tablet và điện thoại.
- **Tiêu chí đo lường:**
  - [ ] Kiểm thử đầy đủ các trang trọng yếu ở ba nhóm kích thước màn hình (375px / 768px / 1280px)
  - [ ] Menu, hình ảnh, văn bản, danh mục và form không bị vỡ hoặc tràn ngang
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 13. Nội dung & Thông điệp
- **Mục tiêu:** Mỗi trang truyền tải đúng thông điệp thương hiệu, đúng nhóm khách hàng, không có thông tin giả mạo.
- **Tiêu chí đo lường:**
  - [ ] Ba trụ cột thông điệp xuất hiện rõ trên Trang chủ (bao gồm các section Giới thiệu, OEM/ODM, Chất lượng & Chứng nhận) và trang Về chúng tôi (`/about-us`)
  - [ ] CTA mỗi trang gắn đúng nhóm khách hàng theo bảng "Khách hàng B2B" trong `BRIEF.md`
  - [ ] Không có số liệu, chứng nhận hoặc tên đối tác tự bịa (không có nguồn xác thực)
  - [ ] Giọng điệu chuyên nghiệp, rõ số liệu; không có lời hứa chung chung
  - [ ] Không còn placeholder `[CẦN BỔ SUNG]` hoặc `[ẢNH THẬT CẦN BỔ SUNG]` trước khi đưa lên production
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

### 14. SEO kỹ thuật
- **Mục tiêu:** Đảm bảo website có thể được Google index đúng cách cho cả ba phiên bản ngôn ngữ.
- **Tiêu chí đo lường:**
  - [ ] Mỗi trang có `<title>`, `<meta name="description">` và `canonical` riêng biệt theo từng ngôn ngữ
  - [ ] Khai báo đủ `hreflang` cho `vi`, `en`, `zh-CN` (kèm `x-default`) trên mọi trang
  - [ ] Các trang trọng yếu có thẻ Open Graph (`og:title`, `og:description`, `og:image`), Twitter Card và Schema `Organization` JSON-LD
  - [ ] Có `sitemap.xml` động và `robots.txt` hợp lệ trước go-live
- **Đánh giá:** ☐ Đạt ☐ Chưa đạt  **Ghi chú:**

## Phần 2. Quy chuẩn thiết kế đề xuất để nghiệm thu

| Yếu tố thiết kế | Quy chuẩn đề xuất |
|---|---|
| Hệ thống màu sắc | Hệ màu xanh lá thực vật chủ đạo (`primary`); nền trắng xen kẽ nền xanh nhạt (`surface-tint`) và Footer xanh rừng đậm (`primary-900`/`950`); màu cam vàng sáng (`accent-mango`) dành riêng cho CTA chính |
| Typography | Font chính `Be Vietnam Pro` không chân kèm fallback CJK (`Noto Sans SC`, `PingFang SC`, `Microsoft YaHei`); hệ thống cấp độ rõ cho tiêu đề và nội dung |
| Lưới layout | Container chuẩn `1240px`; căn lề và khoảng cách thống nhất giữa các trang |
| Hình ảnh | Banner Hero: `4:5` mobile / slider `min-h-[520px–580px]` desktop (`.webp`); sản phẩm khung vuông `1:1` nền trắng (`object-contain`); tối ưu qua `next/image` WebP/AVIF |
| Card sản phẩm | Đồng nhất khung ảnh `1:1` nền trắng, badge phân loại, tên sản phẩm bản địa hóa và bộ đôi hành động ("Xem TDS Spec" & "Xin mẫu test") |
| CTA | Nút chính: nền cam vàng sáng (`accent-mango`), chữ tối (`primary-950`); nút phụ: tông xanh lá; 3 kích thước chuẩn (`sm`/`md`/`lg`), trạng thái nhất quán; đều dẫn về form B2B |
| Responsive | Không vỡ bố cục tại 375px / 768px / 1280px |
| Đa ngôn ngữ | Kiểm tra riêng từng phiên bản tiếng Việt (`/vi`), Anh (`/en`), Trung (`/zh`) |
| Tính dễ đọc | Tương phản màu chữ/nền ≥ 4.5:1 (WCAG AA); khoảng cách dòng và cỡ chữ phù hợp (`:lang(zh)` `line-height: 1.75`) |
| Chất lượng hiển thị | Không có ảnh lỗi, font lỗi, khoảng trắng bất thường hoặc phần tử chồng lấn |
| SEO kỹ thuật | `title`/`meta description`/`canonical` theo ngôn ngữ; `hreflang`; OG tags & JSON-LD; `sitemap.xml`; `robots.txt` |

## Phần 3. Tiêu chí kỹ thuật bổ sung (từ BRIEF.md)

- [ ] Tải trang dưới 2 giây, Lighthouse Performance ≥ 80 (do IT phụ trách)
- [ ] Có đủ 6 trang chính thức theo SITEMAP trong `agrihub.md`; cả 3 phiên bản ngôn ngữ (`/vi`, `/en`, `/zh`) hoạt động đầy đủ
- [ ] Mỗi nhóm khách hàng có CTA và mục đích liên hệ đúng theo bảng "Khách hàng B2B" trong `BRIEF.md`

## Phần 4. Tổng kết nghiệm thu

| Trang | Ngôn ngữ | Số hạng mục Đạt / Tổng | Vấn đề còn tồn tại | Người kiểm tra | Ngày |
|---|---|---|---|---|---|
| | vi | | | | |
| | en | | | | |
| | zh | | | | |

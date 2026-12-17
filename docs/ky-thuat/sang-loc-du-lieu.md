---
title: Sàng lọc AI, Kiểm soát chất lượng & Đầu ra
aside: true
---

# Phần 4 · Kiểm soát Chất lượng, Sàng lọc AI & Chuẩn Đầu ra

> **Trọng tâm của nhà tài trợ:** Làm thế nào để bảo đảm dữ liệu mạng xã hội vốn nhiều nhiễu và thay đổi tiếng lóng liên tục vẫn đạt **độ tin cậy khoa học**, so sánh được xuyên suốt 18 tháng, và biến thành **bằng chứng hành động** cho cơ quan quản lý?

## 1. Giữ so sánh dọc 18 tháng: 4 nhóm cố định & hai danh sách từ khóa

Khi từ lóng và hashtag trên mạng xã hội thay đổi theo từng tuần (`#vape → #p0d`, `'kẹo khói'`), việc so sánh từng từ khóa riêng lẻ giữa các tháng sẽ mất ý nghĩa thống kê. Hệ thống giải quyết bằng thiết kế hai tầng:

1. **4 nhóm phân tích cố định suốt 18 tháng (đơn vị của phân tích ITS):**
   - **Tiếp thị trực tiếp (`COMMERCIAL`):** chào bán, báo giá, nhận giao hàng, tuyển cộng tác viên bán hàng.
   - **Lối sống & quảng bá trá hình (`LIFESTYLE`):** trình diễn sản phẩm, tạo hình ảnh sành điệu (theo định nghĩa quảng cáo gián tiếp của Công ước **FCTC** Điều 13).
   - **Từ lóng & lách luật (`EVASION`):** mã hóa tên sản phẩm, viết sai chính tả, dùng biểu tượng thay chữ, ngụy trang "pass đồ / thanh lý".
   - **Cai thuốc & Cảnh báo (`WARNING`):** nội dung cảnh báo tác hại, tin tức chính sách, chia sẻ cai thuốc (nhóm đối chứng).
2. **Tách biệt Track 1 (Cố định) và Track 2 (Thích ứng):**
   - **Track 1:** 20 từ khóa cốt lõi giữ nguyên từ Tháng 1 đến Tháng 18 để làm thước đo chuẩn.
   - **Track 2:** Các từ lóng mới do sinh viên CLB và nhóm tỉnh phát hiện hằng tuần chỉ **bổ sung thêm** (không thay thế Track 1), được gắn vào 1 trong 4 nhóm trên và chỉ kích hoạt sau khi Ban Nghiên cứu đo thử mẫu (~50 bài) kiểm tra tỷ lệ bài liên quan.

## 2. Cơ chế sàng lọc 3 tầng: Quy tắc → AI → Con người

Quét theo hashtag thường kéo theo nhiều bài không liên quan (trùng từ khóa với podcast, sản phẩm khác hoặc bài nước ngoài). Hệ thống áp dụng 3 tầng sàng lọc trong vòng **24 giờ** kể từ khi phát hiện bài:

| Tầng sàng lọc | Cơ chế vận hành | Nguyên tắc bảo đảm chất lượng & đạo đức |
| --- | --- | --- |
| **Tầng 1 · Quy tắc tự động** | Bộ lọc ngôn ngữ tiếng Việt và khử trùng lặp 3 lớp (mã bài viết, nguồn phát hiện, cụm nội dung trùng lặp / seeding). | Chi phí 0; không xóa bài trùng lặp mà gán mã cụm để nhận diện mạng lưới đăng bài hàng loạt. |
| **Tầng 2 · Sàng lọc bằng AI** | Đọc nội dung văn bản theo đúng bảng mã (**codebook**) của dự án, phân loại: *Liên quan / Không liên quan / Chưa rõ*. | **Chỉ gửi chữ đã che** số điện thoại, đường dẫn, email và tên tài khoản (không gửi ảnh). Chi phí dưới `1 USD/tháng`. Ghi rõ phiên bản bảng mã & mô hình AI; nếu đổi mô hình sẽ gắn nhãn lại toàn bộ dữ liệu cũ để không gây "nhảy bậc" giả tạo trong chuỗi 18 tháng. |
| **Tầng 3 · Nghiên cứu viên xác minh** | Xử lý theo hàng đợi ưu tiên: **(1) 100% bài sắp chuyển tuyến** → (2) Bài AI xếp *chưa rõ* → (3) **Mẫu chấm mù** (~10% bài AI giữ và ~10% bài AI loại trộn lẫn, ẩn kết luận AI). | **Nhãn của người luôn thắng nhãn AI.** Việc chấm mù tránh tâm lý "neo" theo gợi ý máy, giúp đo khách quan tỷ lệ AI giữ đúng (**độ nhạy**) và loại đúng (**độ đặc hiệu**). |

### Quy tắc "Ba tiêu chí" & Thước đo độ tin cậy (Chuẩn Y tế công cộng)

Để sinh viên, nghiên cứu viên và AI cùng dùng **một thước đo thống nhất**, dự án áp dụng quy tắc **"Ba tiêu chí"** (*Nhìn hình – Nhìn chữ – Nhìn giao dịch*): bài đạt từ **2/3 tiêu chí** trở lên được xác định là **ca nghi ngờ** (riêng tín hiệu cơ sở sản xuất/pha chế được gắn cờ báo cáo ưu tiên ngay).

- **Hiệu chuẩn đầu kỳ và định kỳ (8–12 tuần/lần):** Tất cả thành viên nòng cốt và AI cùng được kiểm tra trên **bộ 50 bài mô phỏng có đáp án độc lập** (không do hệ thống tự chấm mình).
- **Chỉ tiêu chất lượng cam kết trong hồ sơ:**
  - **Độ nhạy (Sensitivity) ≥ 0,85** — giữ đúng ít nhất 85% bài liên quan thật (ưu tiên không bỏ sót).
  - **Độ đặc hiệu (Specificity) ≥ 0,80** — loại đúng ít nhất 80% bài không liên quan.
  - **Hệ số đồng thuận Kappa ≥ 0,61** — mức đồng thuận từ "khá" trở lên sau khi đã trừ yếu tố trùng khớp ngẫu nhiên (kèm kiểm tra độc lập ~50 bài/tháng giữa 2 nghiên cứu viên).

## 3. Phân định rạch ròi: Hệ thống làm gì vs. Con người làm gì?

Một điểm mạnh trong thiết kế của VPHA là **không bắt phần mềm làm thay phán đoán chuyên môn** — chỉ đưa vào hệ thống những việc có quy tắc rõ, lặp lại được và đo được sai số:

| Đầu ra của hệ thống phần mềm | Hoạt động chuyên môn bên ngoài hệ thống | Đơn vị chịu trách nhiệm |
| --- | --- | --- |
| Danh mục hashtag & **tỷ lệ bài liên quan** của từng hashtag | Trinh sát thực địa, họp duyệt từ khóa mới / tắt từ khóa nhiễu | CLB sinh viên, Nhóm tỉnh, Ban Nghiên cứu |
| Bài đã sàng lọc 3 tầng & bảng **độ tin cậy AI hằng tháng** | Phiên **hội chẩn định kỳ**: gắn nhãn sắc thái, đối tượng thanh thiếu niên, đo đồng thuận Kappa | Ban Nghiên cứu VPHA |
| Danh sách **ca nghi ngờ** & bài tăng tương tác bất thường kèm URL | Thẩm định 100%, biên soạn **12 bản tin tháng & ~4 cảnh báo sớm** chuyển Cục Phòng bệnh (VADP) | Trưởng dự án & Ban Nghiên cứu |
| Đề **50 bài mô phỏng** + kết quả chạy thử của AI | **Buổi hiệu chuẩn học viên** bằng bộ đáp án độc lập của giảng viên | Giảng viên 2 trường CĐYT |
| **Bộ dữ liệu phẳng (CSV/Excel)** kèm từ điển dữ liệu | Phân tích thống kê **ITS**, phân tích sống còn, báo cáo 4 vòng (T6, T10, T14, T18) | Chuyên viên phân tích dữ liệu (R, Stata, SPSS) |
| **Dashboard tổng quan** (6 câu hỏi nghiên cứu) | 6 cuộc họp liên tịch cùng Sở Y tế, báo cáo nhà tài trợ, trình diễn tại Hội thảo quốc gia T18 | Lãnh đạo dự án & Sở Y tế 2 tỉnh |
| **Nhật ký hoạt động** quét thử & tỷ lệ sạch của đề xuất | Xét chi trả phụ cấp CLB **theo chất lượng đóng góp** (không theo số lượng) | Nhóm trường & Nghiên cứu viên địa phương |

## 4. Đầu ra phục vụ 6 câu hỏi nghiên cứu & Bộ dữ liệu phẳng

Mỗi biểu đồ trên Dashboard được thiết kế để trả lời trực tiếp **một câu hỏi quản lý và chính sách**, luôn hiển thị kèm phạm vi và lưu ý diễn giải:

| # | Câu hỏi nghiên cứu / chính sách | Chỉ số đo trên hệ thống | Hình thức thể hiện |
| --- | --- | --- | --- |
| **1** | Thị trường trực tuyến thích ứng thế nào trước và sau từng mốc pháp lý? | Số bài liên quan mới mỗi tuần theo 4 nhóm hashtag cố định + nỗ lực quét | Biểu đồ đường theo tuần, đánh dấu dọc các mốc NQ 173, NĐ 371, NĐ 90, Luật 01/07/2027 |
| **2** | Thủ đoạn ngôn ngữ và tiếng lóng dịch chuyển ra sao? | Vòng đời hashtag từ lúc đề xuất → duyệt → tăng/giảm số bài | Biểu đồ vòng đời hashtag (từ khóa cũ giảm, từ lóng thay thế xuất hiện) |
| **3** | Bài đăng nào đang lan truyền bất thường cần cảnh báo sớm? | Tốc độ tăng tương tác theo tuổi bài (chỉ bài liên quan còn tồn tại) | Top bài tăng nhanh + hàng đợi xác minh chuyển tuyến *(chỉ Nghiên cứu viên thấy link)* |
| **4** | Bài vi phạm tồn tại bao lâu, có biến mất sau mốc chính sách không? | Thời gian từ ngày phát hiện đến ngày ghi nhận biến mất | Đường tỷ lệ bài còn tồn tại theo thời gian |
| **5** | Công cụ sàng lọc AI tiếng Việt đáng tin cậy đến mức nào? | So sánh nhãn AI với nhãn chấm mù của nghiên cứu viên | Bảng độ nhạy, độ đặc hiệu và Kappa hằng tháng (công khai trong báo cáo) |
| **6** | Bối cảnh thực địa giữa Hưng Yên và Đồng Tháp khác nhau thế nào? | Số phiếu đề xuất được duyệt và nhóm tiếng lóng mới theo từng tỉnh | Bảng so sánh đóng góp & đặc thù ngôn ngữ hai địa phương |

### Bộ dữ liệu phẳng cho phân tích chuyên sâu

Để phục vụ 4 vòng phân tích định kỳ (T6, T10, T14, T18) và kiểm tra chất lượng dữ liệu độc lập, hệ thống xuất trọn gói **6 bảng dữ liệu phẳng (CSV/Excel)** kèm từ điển biến số và thông tin phiên bản (ngày xuất, phiên bản bảng mã, công cụ quét):
1. **Bảng Bài viết** (nền tảng, nhóm hashtag, ngày đăng/phát hiện, giai đoạn so với mốc chính sách, trạng thái sàng lọc, ngày biến mất)
2. **Bảng Lần đo tương tác** (thời điểm đo, tuổi bài, lượt thích, bình luận, chia sẻ, lượt xem — chỉ thêm mới)
3. **Bảng Chuỗi thời gian theo tuần** (số bài mới đã sàng lọc, nỗ lực quét, tỷ lệ bài mới — đầu vào trực tiếp cho hồi quy **ITS**)
4. **Bảng Cặp Bài – Hashtag** (phục vụ phân tích mạng lưới đồng xuất hiện tiếng lóng)
5. **Bảng Lịch sử gắn nhãn** (so sánh AI và người chấm để kiểm toán độ tin cậy)
6. **Bảng Mẫu hội chẩn ẩn danh** (văn bản đã che thông tin để Ban Nghiên cứu chấm độc lập)

::: warning Nguyên tắc xuất dữ liệu
Mọi tệp xuất chuẩn đều **không chứa tên tài khoản, ảnh, bình luận hay đường dẫn bài viết** (chỉ giữ mã băm SHA256 của tác giả); mọi lượt xuất dữ liệu đều được ghi nhật ký truy vết (ai xuất, khi nào, bảng nào).
:::

👉 Xem tiếp: [Bảo mật dữ liệu, Phân quyền, Rủi ro & Hiện trạng MVP](/ky-thuat/bao-mat-quan-tri)

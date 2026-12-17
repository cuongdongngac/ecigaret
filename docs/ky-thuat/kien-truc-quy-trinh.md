---
title: Kiến trúc hệ thống & Quy trình 7 khâu
aside: true
---

# Phần 4 · Đặc tả Kỹ thuật: Kiến trúc & Quy trình Vận hành

> **Mục tiêu trang này:** Giúp nhà tài trợ và đối tác nắm nhanh **hệ thống giám sát trực tuyến của VPHA vận hành như thế nào**, vì sao kiến trúc này **tiết kiệm chi phí, bền vững sau dự án**, và cách tách bạch rạch ròi giữa **tự động hóa bằng công nghệ** với **phán đoán chuyên môn của con người**.

::: info Triết lý thiết kế cốt lõi (được thiết kế riêng cho giám sát M&E y tế công cộng)
1. **Chỉ quét theo hashtag/từ khóa công khai:** Không theo dõi tài khoản cá nhân, không xâm nhập nhóm kín, không lưu bình luận chi tiết.
2. **Việc nào ra việc đó — thay được từng khâu:** Mỗi khâu (tìm bài, sàng lọc, đo biến động) dùng một công cụ chuyên biệt, có nhật ký lỗi và định mức chi phí riêng; khi một nền tảng đổi chính sách hoặc giá, chỉ thay đúng khâu đó mà không làm gãy chuỗi số liệu 18 tháng.
3. **Máy làm phần lặp lại có quy tắc — Con người quyết định phần chuyên môn:** Hệ thống thu thập, khử trùng lặp, sàng lọc sơ bộ và đo lường; **con người** duyệt từ khóa, thẩm định ca nghi ngờ, hiệu chuẩn chất lượng và ra kết luận khoa học.
4. **Kiến trúc lai (Cloud + NAS tại VPHA):** Tận dụng công cụ đám mây chi phí thấp để thu thập/hiển thị, đồng thời sở hữu hạ tầng lưu trữ và đào tạo (NAS + LMS) đặt tại Việt Nam để tuân thủ *Nghị định 13/2023/NĐ-CP* và vận hành độc lập sau dự án.
:::

## 1. Tổng quan kiến trúc 4 lớp & Vòng đời bài viết

<TechSystemOverview />

## 2. Sơ đồ quy trình vận hành 7 khâu

<div style="border:1px solid var(--vp-c-divider); border-radius:10px; padding:12px; background:#ffffff; margin:14px 0 20px;">
  <a href="/images/quy-trinh-giam-sat-7-khau.svg" target="_blank" title="Nhấn để mở sơ đồ cỡ lớn trong tab mới">
    <img src="/images/quy-trinh-giam-sat-7-khau.svg" alt="Sơ đồ quy trình vận hành 7 khâu hệ thống giám sát VPHA" style="width:100%; height:auto; display:block;" />
  </a>
  <div style="font-size:12.5px; color:#4a5568; margin-top:8px; text-align:center;">
    Nhấn vào sơ đồ để phóng to · Mọi lần chạy hệ thống (DISCOVERY, MEASURE, TREND) đều ghi nhật ký và chi phí thực riêng biệt.
  </div>
</div>

| Khâu | Đơn vị / Công cụ phụ trách | Nhiệm vụ chính | Đầu ra ghi nhận |
| --- | --- | --- | --- |
| **1. Trinh sát từ khóa** | Sinh viên CLB & Nhóm tỉnh · Quét thử (key cá nhân) | Phát hiện tiếng lóng, hashtag mới trên mạng xã hội & kênh Zalo/Telegram công khai | Phiếu đề xuất hashtag kèm minh chứng (không lưu bài vào kho chính) |
| **2. Duyệt từ khóa** | Ban Nghiên cứu VPHA | Thử mẫu nhỏ (~50 bài) kiểm tra tỷ lệ bài liên quan, duyệt hoặc từ chối, xếp vào 4 nhóm cố định | Danh mục từ khóa chính thức (Track 1 + Track 2) |
| **3. Phát hiện bài mới** | Hệ thống tự động · Apify (luồng `DISCOVERY`) | Quét hằng đêm theo từ khóa đã duyệt (TikTok, Facebook), ẩn danh tác giả SHA256 | Bài đăng công khai mới + lần đo Ngày 0 |
| **4. Sàng lọc 3 tầng** | Quy tắc → AI → Nghiên cứu viên (trong 24 giờ) | Tách bài liên quan khỏi bài nhiễu trùng hashtag (trước khi tốn chi phí đo tiếp) | Nhãn: *liên quan / không liên quan / chưa rõ* |
| **5. Đo biến động** | Hệ thống tự động · Social Fetch (luồng `MEASURE`) | Đo lại lượt thích, bình luận, chia sẻ, lượt xem theo lịch bậc thang cho bài liên quan | Chuỗi số liệu không ghi đè + ghi nhận ngày bài biến mất |
| **6. Nhiệt kế từ khóa** | Hệ thống tự động · Social Fetch (luồng `TREND`) | Đo hằng tuần mức độ sôi động của từng từ khóa trên TikTok tại Việt Nam | Chỉ số đối chiếu độc lập với mẫu bài thu thập |
| **7. Tổng hợp & Chuyển tuyến** | Dashboard · Bộ xuất dữ liệu phẳng · Ban Nghiên cứu | Biểu đồ 6 câu hỏi nghiên cứu; xuất dữ liệu CSV/Excel; bản tin/cảnh báo gửi VADP | 12 bản tin tháng, ~4 cảnh báo sớm, 4 báo cáo ITS |

## 3. Tách biệt hai chế độ quét & hai luồng đo lường

### 3.1. Quét thử (Trinh sát) vs. Quét chính thức (Nghiên cứu)

| Tiêu chí | Quét thử (Trinh sát từ lóng) | Quét chính thức (Số liệu nghiên cứu) |
| --- | --- | --- |
| **Người thực hiện** | Sinh viên CLB / Cộng tác viên địa phương | Hệ thống tự chạy theo lịch Cron hằng đêm |
| **Khóa dịch vụ (API key)** | Khóa Apify cá nhân (hệ thống không lưu trữ) | Khóa hệ thống do Quản trị viên cấu hình & khóa trần |
| **Lưu vào kho nghiên cứu** | **Không** (chỉ xem trực tiếp và xuất Excel kiểm tra) | **Có** (qua khử trùng lặp 3 lớp và ẩn danh SHA256) |
| **Mục đích** | Nghe ngóng thị trường, lập phiếu đề xuất Track 2 | Bảo đảm chuỗi thời gian chuẩn hóa, ổn định cho phân tích ITS |

### 3.2. Vì sao tách luồng Phát hiện (`DISCOVERY`) và luồng Đo biến động (`MEASURE`)?

Cách tiếp cận thông thường (quét lại hashtag nhiều lần để cập nhật lượt thích) gặp ba điểm yếu lớn: **tốn kém** do tải lặp lại bài cũ, **mất dấu bài** khi bài rơi khỏi trang tìm kiếm hashtag, và **số liệu đo không đều**.

Hệ thống của VPHA giải quyết triệt để bằng cách tách hai luồng với **lịch đo bậc thang**:

| Giai đoạn của bài viết (chỉ áp dụng cho bài liên quan) | Tần suất đo (`MEASURE`) | Ý nghĩa nghiên cứu & tối ưu chi phí |
| --- | --- | --- |
| **30 ngày đầu từ khi phát hiện** | Ngày 0 (lúc tìm bài), **Ngày 3, 7, 14 và 30** | Bắt trọn đường cong lan truyền ngắn hạn của bài quảng bá |
| **Bài cũ (>60 ngày tuổi lúc phát hiện)** | Chỉ đo **Ngày 0 và Ngày 30** | Xác nhận bài còn tồn tại hay đã tăng trưởng thêm |
| **Sau 30 ngày — bài còn tăng (≥5%)** | Kiểm kê **hằng tháng** | Theo dõi các bài bán hàng tồn tại dai dẳng |
| **Sau 30 ngày — bài đã nguội (<5%)** | Kiểm kê trước **4 đợt phân tích** (T6, T10, T14, T18) & sau mốc chính sách | Biết bài còn tồn tại hay đã biến mất quanh mốc Luật sửa đổi |
| **Bài không còn thấy (2 lần đo cách nhau ≥24h)** | Ghi nhận **ngày biến mất** và ngừng đo | Phục vụ phân tích vòng đời tồn tại của bài đăng; không tốn chi phí đo tiếp |

::: tip Hiệu quả kinh tế rõ rệt
Sau 18 tháng, hệ thống dự kiến tích lũy khoảng 10.000–14.000 bài đăng. Nếu đo toàn bộ mỗi đêm, chi phí sẽ lên tới hàng trăm USD/tháng. Nhờ **lọc bài không liên quan trước mốc Ngày 3** (giảm ~30% khối lượng đo) và áp dụng **lịch đo bậc thang**, chi phí đo biến động thực tế chỉ khoảng **12–15 USD/tháng** (nằm trọn trong trần `70 USD/tháng` của mục vận hành thu thập dữ liệu).
:::

👉 Xem tiếp: [Sàng lọc AI, Kiểm soát chất lượng & Đầu ra](/ky-thuat/sang-loc-du-lieu) · [Bảo mật dữ liệu, Phân quyền & Hiện trạng MVP](/ky-thuat/bao-mat-quan-tri)

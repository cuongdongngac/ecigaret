---
title: Bảo mật dữ liệu, Phân quyền, Rủi ro & Hiện trạng MVP
aside: true
---

# Phần 4 · Bảo mật, Phân quyền, Quản trị Rủi ro & Hiện trạng MVP

> **Trọng tâm của nhà tài trợ:** Tính tuân thủ pháp luật Việt Nam (*Nghị định 13/2023/NĐ-CP*), an toàn cho sinh viên tham gia, kiểm soát trần chi phí, sự trung thực khoa học về giới hạn phương pháp và **mức độ sẵn sàng thực tế của sản phẩm MVP** trước khi khởi động dự án.

## 1. Tuân thủ Đạo đức Dữ liệu & Nghị định 13/2023/NĐ-CP

Hệ thống áp dụng nguyên tắc **"Tối thiểu hóa dữ liệu ngay từ thiết kế"** (*Privacy by Design*):

| Quy định bảo vệ dữ liệu | Cơ chế kỹ thuật triển khai trong hệ thống |
| --- | --- |
| **Chỉ thu thập dữ liệu công khai** | Chỉ quét theo danh mục hashtag đã duyệt trên nguồn công khai; loại trừ nhóm kín/tin nhắn riêng tư; không quét theo danh sách cá nhân. |
| **Không thu thập dữ liệu vị thành niên & bình luận** | **Không lưu bảng bình luận chi tiết** (chỉ lưu con số tổng lượt bình luận), không lưu danh sách người thích/chia sẻ, không lưu ảnh đại diện hay tải video về máy chủ. |
| **Ẩn danh ngay tại cửa ngõ nhập liệu** | Tên tài khoản người đăng được mã hóa băm một chiều bằng thuật toán **SHA256** (không thể giải mã ngược về tên gốc) ngay khi nạp vào cơ sở dữ liệu. |
| **Che thông tin trước khi đưa qua AI** | Trước khi AI sàng lọc văn bản, hệ thống tự động che toàn bộ số điện thoại, đường dẫn, địa chỉ email và tên tài khoản xuất hiện trong nội dung. |
| **Lưu trữ trong nước theo NĐ 13/2023** | Mọi dữ liệu có khả năng liên kết và bản sao lưu toàn hệ thống được đồng bộ về thiết bị **NAS Synology DS923+** đặt tại văn phòng VPHA (Hà Nội) qua kết nối **VPN** mã hóa, sao lưu gương **RAID1** và có bộ lưu điện **UPS**. |
| **An toàn thực địa ("Ba Không")** | Sinh viên CLB chỉ quan sát thụ động: *không tương tác/mua thử, không tự đi xác minh kho hàng, không làm một mình*. |

## 2. Ma trận phân quyền 3 vai trò (Tách vận hành khỏi dữ liệu)

Để giảm tối đa số người tiếp cận dữ liệu thô, hệ thống tách biệt **Quản trị kỹ thuật** khỏi **Nghiên cứu chuyên môn** — giống quản trị tòa nhà: người vận hành hạ tầng giữ hệ thống chạy đúng và trong ngân sách, còn người nghiên cứu chịu trách nhiệm về nội dung dữ liệu và kết luận.

| Quyền hạn / Chức năng trên hệ thống | Cộng tác viên (Sinh viên CLB) | Nghiên cứu viên (Ban Nghiên cứu) | Quản trị viên (Nhóm IT VPHA) |
| --- | :---: | :---: | :---: |
| Quét thử bằng khóa API cá nhân (không lưu kho) & gửi phiếu đề xuất hashtag | ✓ | ✓ | ✓ |
| Xem Dashboard tổng hợp số liệu (không chứa danh tính/link bài) | ✓ | ✓ | ✓ |
| Duyệt phiếu đề xuất, bật/tắt hashtag trong 4 nhóm cố định | — | ✓ | — |
| Chạy AI sàng lọc, xác minh nhãn (chấm mù), xem bảng độ tin cậy AI | — | ✓ | — |
| Xem danh sách bài tăng tương tác kèm đường dẫn (URL) & chốt chuyển tuyến VADP | — | ✓ | — |
| Quản lý tài khoản, cấp vai trò, khóa API, **trần chi phí tháng** & lịch chạy Cron | — | — | ✓ |

::: info Điểm bảo mật quan trọng
- **Quản trị viên IT không mặc định xem nội dung và đường dẫn bài viết**; quyền xem chỉ mở cho vai trò Nghiên cứu viên có thẩm quyền.
- **Cộng tác viên không xác minh bài trong kho hệ thống**, tránh tiếp xúc không cần thiết với dữ liệu thô và giữ thước đo gắn nhãn nhất quán.
:::

## 3. Quản trị chi phí & Khả năng chống gián đoạn kỹ thuật

### Khóa trần chi phí cứng khớp 100% dự toán 3.090 USD (18 tháng)

| Hạng mục kỹ thuật | Dự toán 18 tháng | Cơ chế kiểm soát tự động trong phần mềm |
| --- | ---: | --- |
| Thu thập & Đo lường (`Apify` + `Social Fetch` + `AI`) | **1.260 USD** *(70 USD/tháng)* | Ghi nhận chi phí thật sau từng lần chạy (`DISCOVERY`, `MEASURE`, `TREND`, `AI`); **tự động tạm dừng** nếu chạm trần tháng; khi chạm trần ưu tiên bảo vệ mốc đo 30 ngày đầu. |
| Cơ sở dữ liệu trung tâm (`Supabase Pro`, Singapore) | **450 USD** *(25 USD/tháng)* | Gói cố định hằng tháng, tự động sao lưu hằng ngày và đồng bộ về NAS VPHA. |
| Giao diện Dashboard & Lịch chạy (`Vercel Pro`) | **360 USD** *(20 USD/tháng)* | Gói cố định hằng tháng, điều phối lịch Cron 03:00 sáng; có thể chuyển sang chạy trực tiếp trên NAS khi cần. |
| Đường truyền cáp quang doanh nghiệp **FTTH** (IP tĩnh) + Tên miền / **SSL** / **VPN** | **1.020 USD** | Phục vụ truy cập ổn định vào NAS & hệ thống đào tạo LMS đặt tại VPHA. |
| **Tổng vận hành IT (Mục E trong Dự toán)** | **3.090 USD** | Toàn bộ chi phí vận hành hằng tháng thấp (~172 USD/tháng), dễ duy trì sau dự án. |

### Dự phòng thay thế công cụ & Ngưỡng cảnh báo sớm

- **Kiến trúc Adapter độc lập:** Mọi công cụ thu thập (Apify actor, Social Fetch) đều đi qua lớp chuyển đổi trung gian (Adapter) về một chuẩn dữ liệu duy nhất. Nếu một nhà cung cấp đổi giá, lỗi kỹ thuật hoặc ngừng hoạt động, nhóm IT chỉ cần chuyển sang phương án dự phòng đã kiểm thử sẵn (**Bright Data** hoặc các actor Apify dự phòng) và **đánh dấu ngày chuyển đổi trên biểu đồ** để nhóm phân tích ITS kiểm soát sai lệch.
- **Đảm bảo vận hành liên tục (`uptime ≥ 95%`):** Có nhân sự **IT dự phòng (20%)**, bộ quy trình chuẩn (**SOP**) ghi chép đầy đủ và lịch rà soát kỹ thuật tại mốc **Giữa kỳ (Tháng 9)**.

## 4. Tính trung thực khoa học: Các giới hạn đã nhận diện

Việc công bố rõ giới hạn phương pháp giúp cơ quan quản lý và nhà tài trợ sử dụng bằng chứng một cách chính xác, tránh diễn giải quá mức:

1. **Phản ánh phần công khai qua hashtag, không phải toàn bộ thị trường ngầm:** Hệ thống đo lường sự hiện diện công khai của thị trường qua hashtag; các giao dịch thực tế trong nhóm kín hoặc tin nhắn riêng nằm ngoài phạm vi quan sát (được bổ trợ một phần qua khảo sát ẩn danh tại 2 trường CĐYT).
2. **Mô tả xu hướng, không khẳng định nhân quả đơn tuyến:** Phân tích **ITS** đo sự thay đổi mức độ và độ dốc xu hướng quanh các mốc chính sách (NQ 173, NĐ 371, NĐ 90, Luật 01/07/2027), nhưng không quy kết toàn bộ biến động chỉ do một văn bản đơn lẻ khi nhiều yếu tố cùng tác động.
3. **"Bài biến mất" không đồng nghĩa chắc chắn "bị cơ quan chức năng gỡ":** Hệ thống không phân biệt được bài biến mất là do nền tảng gỡ bỏ hay người bán tự xóa/đặt chế độ riêng tư — báo cáo luôn ghi chú rõ điều này.
4. **So sánh xu hướng giữa các nền tảng thay vì số tuyệt đối:** TikTok và Facebook có cơ chế tính lượt xem và hiển thị kết quả tìm kiếm khác nhau, nên hệ thống chỉ so sánh xu hướng tăng/giảm theo thời gian của từng nền tảng.
5. **Không có định vị địa lý tự động trên bài đăng:** Dữ liệu mạng xã hội công khai không gắn tọa độ tỉnh; việc đối chiếu giữa Hưng Yên và Đồng Tháp dựa vào nguồn phiếu đề xuất tiếng lóng từ thực địa và kết quả thí điểm tại 2 trường, 2 xã.

## 5. Hiện trạng phát triển sản phẩm MVP (Tính sẵn sàng triển khai)

Trước khi dự án chính thức khởi động (Tháng 1 — 04/2027), nhóm kỹ thuật của VPHA đã chủ động xây dựng và chạy thử nhiều cấu phần cốt lõi của hệ thống **MVP** nhằm giảm tối đa rủi ro trễ tiến độ trong Quý 1:

| Cấu phần hệ thống | Hiện trạng MVP | Kế hoạch hoàn thiện trong dự án (Q1–Q2) |
| --- | --- | --- |
| **Quét thử, phiếu đề xuất & duyệt hashtag** | ✅ Đã xây dựng và chạy thử nghiệm | Mở rộng cho 2 CLB sinh viên sau khóa tập huấn Tháng 1 |
| **Cơ chế phân quyền 3 vai trò & Nhật ký hoạt động** | ✅ Đã tách vai trò Nghiên cứu viên / Quản trị viên / Cộng tác viên | Bổ sung quy trình xét phụ cấp theo chất lượng đề xuất |
| **Luồng Đo biến động bậc thang (Social Fetch + Cron)** | 🟡 Đã chạy thử nghiệm lịch 3/7/14/30 ngày và khóa trần chi phí | Kiểm thử đầy đủ bài tiếng Việt & nối đồng bộ tự động với Apify từ Tháng 4 |
| **Màn hình Sàng lọc AI & Hàng đợi chấm mù** | 🟡 Đã có chạy AI theo lô, chấm mù & bảng độ tin cậy AI | Chốt bảng mã v1 cùng Ban Nghiên cứu; nạp bộ đề 50 bài hiệu chuẩn của giảng viên |
| **Dashboard tổng quan (6 câu hỏi nghiên cứu)** | 🟡 Đã dựng mẫu giao diện 18 tháng trên dữ liệu mô phỏng (Câu hỏi 1, 3 & quản trị chi phí) | Hoàn thiện Câu hỏi 2, 4, 5, 6, nhiệt kế từ khóa & chuyển sang dữ liệu thật từ Tháng 4 |
| **Bộ xuất dữ liệu phẳng (CSV/Excel) & Hạ tầng NAS/LMS** | ⏳ Đã hoàn tất thiết kế đặc tả bảng phẳng | Lắp đặt NAS Synology tại VPHA, cài đặt LMS + H5P và chạy kiểm thử phục hồi trong Q1 |

👉 Quay lại: [Tóm tắt trọng tâm](/trinh-bay-nhanh) · [Chi tiết Dự toán Vận hành IT & Thiết bị](/du-toan/chi-tiet) · [Tiến độ 18 tháng](/tien-do)

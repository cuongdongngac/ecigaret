<script setup>
import { ref } from 'vue'
import { annotateHtml } from '../acronyms.js'

const kpis = [
  {
    label: 'Phạm vi thu thập',
    value: 'Chỉ công khai',
    sub: '100% theo hashtag/từ khóa · Không quét trang cá nhân, không lưu bình luận'
  },
  {
    label: 'Kiến trúc lai (Hybrid)',
    value: '3 lớp Cloud + NAS',
    sub: 'Apify/Social Fetch → Supabase → Vercel + NAS Synology & LMS tại VPHA'
  },
  {
    label: 'Kiểm soát chi phí',
    value: '3.090 USD / 18T',
    sub: 'Khóa trần chi phí cứng từng khâu · Sàng lọc AI < 1 USD/tháng'
  },
  {
    label: 'Kiểm soát chất lượng',
    value: 'AI gợi ý · Người chốt',
    sub: '100% bài chuyển tuyến qua người · Chấm mù định kỳ (Kappa ≥ 0,61)'
  }
]

const activeLayer = ref(0)

const layers = [
  {
    id: 'collect',
    badge: 'Lớp 1 · Thu thập & Đo lường',
    title: 'Apify + Social Fetch (kiến trúc Adapter thay thế được)',
    cost: 'Trần 70 USD/tháng (1.260 USD / 18 tháng)',
    summary: 'Tách riêng khâu tìm bài mới (DISCOVERY) và khâu đo tương tác định kỳ (MEASURE) để tối ưu chi phí và bảo toàn chuỗi thời gian.',
    points: [
      'Luồng DISCOVERY (Apify): chạy tự động hằng đêm theo danh mục hashtag đã duyệt trên TikTok và Facebook, ghi nhận bài mới kèm lần đo Ngày 0.',
      'Luồng MEASURE (Social Fetch): chỉ đo lại bài đã xác định liên quan theo lịch bậc thang (Ngày 3, 7, 14, 30 và kiểm kê định kỳ), ghi nhận cả ngày bài biến mất.',
      'Luồng TREND (Nhiệt kế từ khóa): chạy hằng tuần trên TikTok tại Việt Nam để có chỉ số độ nóng độc lập đặt cạnh mẫu bài thu thập.',
      'Trinh sát thực địa Track 2 (CLB & Nhóm tỉnh): quét thử bằng khóa API cá nhân (không lưu vào kho chính) và theo dõi kênh Zalo/Telegram công khai để đề xuất từ lóng mới.',
      'Dự phòng linh hoạt: mỗi công cụ viết tách qua lớp trung gian (Adapter) — khi nền tảng đổi chính sách hoặc đổi giá, có thể chuyển ngay sang Bright Data hoặc actor Apify dự phòng mà không ảnh hưởng dữ liệu.'
    ]
  },
  {
    id: 'screen',
    badge: 'Lớp 2 · Làm sạch & Sàng lọc 3 tầng',
    title: 'Quy tắc tiếng Việt → AI (văn bản đã che danh tính) → Nghiên cứu viên',
    cost: 'Dưới 1 USD/tháng (nằm trong trần thu thập)',
    summary: 'Loại bỏ bài nhiễu trùng hashtag (ví dụ podcast, tin nước ngoài) trước mốc đo Ngày 3 nhằm giảm ~30% chi phí đo và giữ dữ liệu sạch.',
    points: [
      'Tầng 1 (Quy tắc miễn phí): tự động lọc ngôn ngữ tiếng Việt và khử trùng lặp 3 lớp (mã bài viết, nguồn phát hiện, cụm nội dung seeding).',
      'Tầng 2 (AI hỗ trợ trong 24 giờ): chỉ đọc phần văn bản đã che số điện thoại, đường dẫn, email và tên tài khoản (không gửi ảnh); gắn nhãn liên quan / không liên quan / chưa rõ theo đúng codebook của con người.',
      'Tầng 3 (Nghiên cứu viên xác minh): xem 100% bài sắp chuyển tuyến, xem bài "chưa rõ", và chấm mù ~10% mẫu ngẫu nhiên để kiểm toán độ chính xác của AI hằng tháng.',
      'Bảo toàn kiểm chứng: không xóa bài không liên quan (chỉ đánh dấu ngừng đo), giúp kiểm toán lại toàn bộ quá trình sàng lọc.'
    ]
  },
  {
    id: 'core',
    badge: 'Lớp 3 · Dữ liệu trung tâm & Giao diện',
    title: 'Supabase (PostgreSQL, Singapore) + Vercel (Next.js Dashboard)',
    cost: 'Supabase 25 USD/tháng + Vercel 20 USD/tháng',
    summary: 'Lưu trữ dữ liệu đã ẩn danh theo cấu trúc chuỗi thời gian không ghi đè, điều phối lịch chạy Cron hằng đêm và hiển thị Dashboard trực tuyến.',
    points: [
      'Ẩn danh ngay khi nhập: tên tài khoản tác giả được băm một chiều bằng SHA256; không lưu ảnh, không lưu bình luận chi tiết, không lập hồ sơ cá nhân.',
      'Số liệu tương tác chỉ thêm mới (không ghi đè): mỗi lần đo là một bản ghi riêng gắn thời điểm và nguồn đo, phục vụ vẽ đường cong tương tác và phân tích ITS.',
      'Dashboard trả lời 6 câu hỏi nghiên cứu: tự động đánh dấu các mốc pháp lý (NQ 173, NĐ 371, NĐ 90, Luật sửa đổi 01/07/2027) và xuất bộ dữ liệu phẳng CSV/Excel cho R, Stata, SPSS.',
      'Tự động hóa lịch chạy (Cron): chạy hằng đêm lúc 03:00 (giờ Việt Nam) kèm nhật ký uptime (mục tiêu ≥95%) và cảnh báo trần chi phí.'
    ]
  },
  {
    id: 'local',
    badge: 'Lớp 4 · Hạ tầng tại VPHA (Tuân thủ & Đào tạo)',
    title: 'NAS Synology DS923+ (RAID1 + UPS) & Hệ thống LMS',
    cost: 'Thiết bị NAS 2.800 USD + LMS 3.000 USD + FTTH/VPN',
    summary: 'Bảo đảm tuân thủ lưu trữ dữ liệu trong nước theo Nghị định 13/2023/NĐ-CP và duy trì nền tảng đào tạo chứng chỉ CME thuộc sở hữu lâu dài của VPHA.',
    points: [
      'Tuân thủ Nghị định 13/2023: dữ liệu có khả năng liên kết và bản sao lưu toàn bộ kho dữ liệu được đồng bộ về NAS đặt tại văn phòng VPHA qua đường hầm VPN mã hóa.',
      'An toàn phần cứng: 4 ổ cứng 8TB chạy chế độ sao lưu gương RAID1 kết hợp bộ lưu điện UPS 1500VA giúp chống mất dữ liệu khi hỏng ổ cứng hoặc mất điện.',
      'Nền tảng LMS bền vững: cài đặt WordPress + Tutor LMS (mã nguồn mở miễn phí) ngay trên NAS cùng đường truyền cáp quang FTTH có IP tĩnh, chạy bài giảng video hỗ trợ AI và nội dung tương tác H5P cho 2 trường CĐYT và các trường nhân rộng.'
    ]
  }
]

const lifecycle = [
  {
    step: 'Ngày 0 · 02:00',
    title: 'Phát hiện bài mới (DISCOVERY)',
    desc: 'Apify quét danh mục hashtag đã duyệt, thu thập bài đăng công khai mới, mã hóa băm SHA256 tên tác giả và ghi nhận lần đo đầu tiên (Ngày 0).'
  },
  {
    step: 'Trong 24 giờ',
    title: 'Sàng lọc 3 tầng (Quy tắc → AI → Người)',
    desc: 'Hệ thống che thông tin liên hệ trong văn bản, AI sàng lọc sơ bộ theo codebook. Bài "chưa rõ" vào hàng đợi nghiên cứu viên; bài không liên quan ngừng đo để tiết kiệm chi phí.'
  },
  {
    step: 'Ngày 3 · 7 · 14 · 30',
    title: 'Đo biến động bậc thang (MEASURE)',
    desc: 'Social Fetch tự động đo lại lượt thích, bình luận, chia sẻ, lượt xem của các bài liên quan theo lịch bậc thang; mỗi lần đo lưu thành một dòng mới không ghi đè.'
  },
  {
    step: 'Sau 30 ngày',
    title: 'Theo dõi dài hạn & Kiểm kê mốc chính sách',
    desc: 'Bài còn tăng tương tác (≥5%) tiếp tục đo hằng tháng; bài đã nguội được kiểm kê trước 4 vòng phân tích (T6, T10, T14, T18) và ngay sau mỗi mốc chính sách. Nếu 2 lần đo liền không thấy → ghi nhận ngày biến mất.'
  },
  {
    step: 'Khi tăng đột biến',
    title: 'Xác minh 100% & Chuyển tuyến VADP',
    desc: 'Bài đạt quy tắc "ba tiêu chí" (≥2/3) hoặc tăng tương tác bất thường vào danh sách xem xét. Nghiên cứu viên thẩm định 100% trước khi đưa URL công khai vào bản tin tháng hoặc cảnh báo sớm gửi Cục Phòng bệnh (VADP).'
  }
]
</script>

<template>
  <div data-vpha-vue>
    <div class="vpha-kpi-grid">
      <div v-for="k in kpis" :key="k.label" class="vpha-kpi-card">
        <div class="vpha-kpi-label">{{ k.label }}</div>
        <div class="vpha-kpi-value" style="font-size:21px;">{{ k.value }}</div>
        <div class="vpha-kpi-sub" v-html="annotateHtml(k.sub)"></div>
      </div>
    </div>

    <h3>Kiến trúc 4 lớp tích hợp (chọn từng lớp để xem chi tiết)</h3>
    <div class="vpha-pill-row" style="margin: 10px 0 14px;">
      <button
        v-for="(l, idx) in layers"
        :key="l.id"
        type="button"
        class="vpha-pill"
        :class="{ active: activeLayer === idx }"
        @click="activeLayer = idx"
      >
        {{ l.badge }}
      </button>
    </div>

    <div class="vpha-card" style="border-left: 4px solid var(--vp-c-brand-1);">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
        <div style="font-weight:700; font-size:16px; color:var(--vp-c-brand-1);" v-html="annotateHtml(layers[activeLayer].title)"></div>
        <span class="vpha-badge vpha-badge-gold">{{ layers[activeLayer].cost }}</span>
      </div>
      <p style="margin:0 0 10px; font-size:14px; color:var(--vp-c-text-1);" v-html="annotateHtml(layers[activeLayer].summary)"></p>
      <ul style="margin:0; padding-left:18px; font-size:13.5px; line-height:1.6;">
        <li v-for="pt in layers[activeLayer].points" :key="pt" style="margin-bottom:5px;" v-html="annotateHtml(pt)"></li>
      </ul>
    </div>

    <h3>Vòng đời của một bài viết trong hệ thống</h3>
    <div class="vpha-tier-grid" style="grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));">
      <div v-for="(item, i) in lifecycle" :key="item.step" class="vpha-tier" style="border-left-width:3px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:6px;">
          <span class="vpha-badge">{{ item.step }}</span>
          <span style="font-size:12px; font-weight:700; color:var(--vp-c-text-2);">Bước {{ i + 1 }}/5</span>
        </div>
        <h4 style="font-size:14.5px; margin-bottom:6px;" v-html="annotateHtml(item.title)"></h4>
        <p style="font-size:13px; color:var(--vp-c-text-2);" v-html="annotateHtml(item.desc)"></p>
      </div>
    </div>
  </div>
</template>

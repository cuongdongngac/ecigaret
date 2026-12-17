<script setup>
import { annotateHtml } from '../acronyms.js'
const kpis = [
  { label: 'Tổng ngân sách', value: '120.000 USD', sub: '~3.120 triệu VNĐ (26.000 đ/USD) · 0% gián tiếp' },
  { label: 'Thời gian triển khai', value: '18 tháng', sub: '04/2027 – 09/2028 (6 quý · 4 đợt giải ngân)' },
  { label: 'Phạm vi thí điểm', value: '2 tỉnh · 2 trường · 2 xã', sub: 'Hưng Yên (CĐYT Thái Bình) & Đồng Tháp (~5,8 triệu dân)' },
  { label: 'Cơ cấu nhân sự', value: '47,0% ngân sách', sub: '56.390 USD nhân sự (A+B) + 10.100 USD phụ cấp (C)' },
]

const tiers = [
  {
    tier: 'Tầng 1 · Trung ương (VPHA)',
    lead: '5 vị trí · 26.690 USD',
    points: [
      'Trưởng dự án kiêm Quản lý dự án (GS.TS. Lê Vũ Anh)',
      'Trưởng nhóm IT (Phạm Việt Cường) + IT dự phòng',
      'Chuyên viên phân tích dữ liệu + Kế toán VPHA kiêm nhiệm (30%)',
      'Sở hữu hệ thống 3 lớp, NAS & LMS; duyệt từ khóa, bản tin & kết luận'
    ]
  },
  {
    tier: 'Tầng 2 · Trường CĐYT tỉnh',
    lead: '2 tỉnh · 29.700 USD + 9.200 USD CLB',
    points: [
      '2 Nghiên cứu viên chính địa phương (TS. Trần Quang Trung; TS. Nguyễn Công Cừu)',
      '2 Phụ trách Truyền thông & Đào tạo cấp tỉnh (2 Hiệu trưởng CĐYT)',
      '2 Nhóm trường (3 người/trường) + 2 CLB sinh viên (15–20 nòng cốt / TOT)',
      'Xây dựng module đủ điều kiện CME & tập huấn lại 200–300 sinh viên'
    ]
  },
  {
    tier: 'Tầng 3 · Xã thí điểm (Trạm Y tế)',
    lead: '2 xã lớn · 3.800 USD + 900 USD phụ cấp',
    points: [
      '2 Trạm Y tế xã lớn (1 Hưng Yên, 1 Đồng Tháp; ~32.000–72.000 dân)',
      'Mỗi xã 3 cán bộ (1 bác sĩ, 1 điều dưỡng, 1 nhân viên y tế thôn bản)',
      'CLB làm cầu nối đưa dữ liệu trực tuyến hằng tháng về Trạm Y tế',
      'Bản đồ "Xã không khói thuốc" & Kế hoạch hành động theo Nghị quyết 72'
    ]
  }
]

const objectives = [
  {
    code: 'Mục tiêu 1',
    title: 'Hệ thống giám sát trực tuyến 3 lớp + NAS/LMS',
    desc: 'Apify → Supabase → Vercel, thu thập hằng đêm từ tháng 4 (uptime ≥95%), Track 1 (20 từ khóa cố định) + Track 2 (cập nhật hằng tuần kể cả Zalo/Telegram công khai), ẩn danh SHA256, NAS 2.800 USD tuân thủ Nghị định 13/2023.',
    link: '/thuyet-minh/hoat-dong#muc-tieu-1'
  },
  {
    code: 'Mục tiêu 2',
    title: 'Bằng chứng cho thực thi & chính sách',
    desc: '4 vòng phân tích (T6, T10, T14, T18) so sánh 2 tỉnh, 12 bản tin tháng + ~4 cảnh báo sớm gửi Cục Phòng bệnh (VADP), 10 câu chuyện tuân thủ, 2 tóm tắt chính sách, bộ công cụ mã nguồn mở, 6 cuộc họp liên tịch & 1 hội thảo quốc gia nửa ngày.',
    link: '/thuyet-minh/hoat-dong#muc-tieu-2'
  },
  {
    code: 'Mục tiêu 3',
    title: 'Trường CĐYT là Trung tâm Đào tạo (TTĐT) & CME',
    desc: 'Thành lập 2 CLB mới tại CĐYT Thái Bình & Đồng Tháp, 15–20 thành viên nòng cốt / TOT (độ nhạy ≥0,85, đặc hiệu ≥0,80, kappa ≥0,61), 1 module đủ điều kiện CME (hậu kiểm), tập huấn lại 200–300 sinh viên & 2 khảo sát ẩn danh nhỏ.',
    link: '/thuyet-minh/hoat-dong#muc-tieu-3'
  },
  {
    code: 'Mục tiêu 4',
    title: 'Thí điểm "Xã không khói thuốc" theo Nghị quyết 72',
    desc: 'Kết nối giám sát số với chăm sóc sức khỏe ban đầu tại 2 xã lớn: 2 MOU, chia sẻ dữ liệu hằng tháng CLB → Trạm Y tế, tập huấn 6 cán bộ nhóm xã (2 buổi/xã), 2 bản đồ hộ cam kết & 2 kế hoạch hành động.',
    link: '/thuyet-minh/hoat-dong#muc-tieu-4'
  }
]
</script>

<template>
  <div data-vpha-vue>
    <div class="vpha-kpi-grid">
      <div v-for="k in kpis" :key="k.label" class="vpha-kpi-card">
        <div class="vpha-kpi-label">{{ k.label }}</div>
        <div class="vpha-kpi-value">{{ k.value }}</div>
        <div class="vpha-kpi-sub">{{ k.sub }}</div>
      </div>
    </div>

    <h2>Mô hình triển khai 3 tầng &amp; 6 cuộc họp liên tịch</h2>
    <div class="vpha-tier-grid">
      <div v-for="t in tiers" :key="t.tier" class="vpha-tier">
        <h4>{{ t.tier }}</h4>
        <div style="margin-bottom:8px;"><span class="vpha-badge">{{ t.lead }}</span></div>
        <ul>
          <li v-for="pt in t.points" :key="pt" v-html="annotateHtml(pt)"></li>
        </ul>
      </div>
    </div>

    <h2>4 Mục tiêu gắn kết của dự án</h2>
    <div class="vpha-tier-grid" style="grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));">
      <div v-for="o in objectives" :key="o.code" class="vpha-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="vpha-badge">{{ o.code }}</span>
          <div style="display:flex; gap:10px; align-items:center;">
            <a v-if="o.code === 'Mục tiêu 1'" href="/ky-thuat/kien-truc-quy-trinh" style="font-size:12.5px; font-weight:600;">Đặc tả kỹ thuật →</a>
            <a :href="o.link" style="font-size:12.5px; font-weight:600;">Xem hoạt động →</a>
          </div>
        </div>
        <div style="font-weight:700; font-size:15px; margin-bottom:6px;" v-html="annotateHtml(o.title)"></div>
        <div style="font-size:13.5px; color:var(--vp-c-text-2); line-height:1.55;" v-html="annotateHtml(o.desc)"></div>
      </div>
    </div>
  </div>
</template>

import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'vi-VN',
  title: 'Hồ sơ Dự án VPHA',
  description: 'Hỗ trợ thực thi lệnh cấm thuốc lá điện tử và thuốc lá nung nóng thông qua giám sát tuân thủ trực tuyến tại Việt Nam (120.000 USD · 18 tháng)',
  lastUpdated: false,
  cleanUrls: true,
  head: [
    ['meta', { name: 'theme-color', content: '#1F4E78' }],
  ],
  themeConfig: {
    siteTitle: 'VPHA · Hồ sơ Dự án',
    nav: [
      { text: 'Tóm tắt trọng tâm', link: '/trinh-bay-nhanh' },
      { text: 'Thuyết minh', link: '/thuyet-minh/tom-tat' },
      { text: 'Dự toán (120k)', link: '/du-toan/tong-quan' },
      { text: 'Nhân sự & Nhiệm vụ', link: '/nhan-su/nhiem-vu' },
      { text: 'Đặc tả kỹ thuật', link: '/ky-thuat/kien-truc-quy-trinh' },
      { text: 'Tiến độ 18T', link: '/tien-do' },
      { text: 'Chữ viết tắt', link: '/chu-viet-tat' },
    ],
    sidebar: [
      {
        text: 'Tổng quan & Tra cứu nhanh',
        items: [
          { text: 'Tổng quan dự án', link: '/' },
          { text: 'Tóm tắt trọng tâm', link: '/trinh-bay-nhanh' },
          { text: 'Bảng chữ viết tắt (Tra cứu nhanh)', link: '/chu-viet-tat' },
          { text: 'Tiến độ & 14 mốc theo tháng', link: '/tien-do' },
        ]
      },
      {
        text: 'Phần 1 · Thuyết minh đề xuất',
        collapsed: false,
        items: [
          { text: 'Thông tin chung & Tóm tắt dự án', link: '/thuyet-minh/tom-tat' },
          { text: 'Mục tiêu, Bối cảnh & Đối tác', link: '/thuyet-minh/muc-tieu-boi-canh' },
          { text: 'Chiến lược, Hoạt động & Đánh giá', link: '/thuyet-minh/hoat-dong' },
          { text: 'Trở ngại & 6 trụ cột Bền vững', link: '/thuyet-minh/tro-ngai-ben-vung' },
          { text: 'Tổ chức, Nhân sự & Thuật ngữ', link: '/thuyet-minh/to-chuc-nhan-su' },
        ]
      },
      {
        text: 'Phần 2 · Dự toán kinh phí (120k USD)',
        collapsed: false,
        items: [
          { text: 'Tổng hợp, Biểu đồ & Giả định', link: '/du-toan/tong-quan' },
          { text: 'Dự toán chi tiết theo quý', link: '/du-toan/chi-tiet' },
          { text: 'Kế hoạch Giải ngân 4 đợt', link: '/du-toan/giai-ngan' },
        ]
      },
      {
        text: 'Phần 3 · Nhân sự & Nhiệm vụ',
        collapsed: false,
        items: [
          { text: 'Danh sách 10 vị trí nhân sự', link: '/nhan-su/tong-quan' },
          { text: 'Mô tả công việc (10 vị trí)', link: '/nhan-su/mo-ta-cong-viec' },
          { text: 'Ma trận 28 Nhiệm vụ', link: '/nhan-su/nhiem-vu' },
        ]
      },
      {
        text: 'Phần 4 · Đặc tả kỹ thuật hệ thống',
        collapsed: false,
        items: [
          { text: 'Kiến trúc & Quy trình 7 khâu', link: '/ky-thuat/kien-truc-quy-trinh' },
          { text: 'Sàng lọc AI, Chất lượng & Đầu ra', link: '/ky-thuat/sang-loc-du-lieu' },
          { text: 'Bảo mật, Phân quyền & MVP', link: '/ky-thuat/bao-mat-quan-tri' },
        ]
      }
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm nhanh (NAS, Q1, CME...)',
            buttonAriaLabel: 'Tìm kiếm trong hồ sơ'
          },
          modal: {
            noResultsText: 'Không tìm thấy nội dung phù hợp',
            resetButtonTitle: 'Xóa từ khóa',
            footer: {
              selectText: 'mở',
              navigateText: 'chuyển',
              closeText: 'đóng'
            }
          }
        }
      }
    },
    outline: {
      level: [2, 3],
      label: 'Mục lục trang này'
    },
    docFooter: {
      prev: 'Trang trước',
      next: 'Trang tiếp theo'
    },
    darkModeSwitchLabel: 'Giao diện',
    sidebarMenuLabel: 'Danh mục',
    returnToTopLabel: 'Lên đầu trang',
    footer: {
      message: 'Hội Y tế Công cộng Việt Nam (VPHA) · Hồ sơ đề xuất tài trợ (Bản tiếng Việt – 26/10/2026)',
      copyright: 'Tổng ngân sách: 120.000 USD · Thời gian: 04/2027 – 09/2028 (18 tháng)'
    }
  }
})

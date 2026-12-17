// Shared acronym dictionary & safe HTML/DOM annotator (single source of truth)
// Covers all English & Vietnamese project acronyms (excluding ubiquitous USD/VNĐ to keep tables crisp)

export const ACRONYM_MAP = {
  // 1. Công nghệ, Dữ liệu & Hạ tầng (Tiếng Anh)
  IT: {
    full: 'Information Technology / IT Lead',
    meaning: 'Công nghệ thông tin · Trong bảng nhiệm vụ: Trưởng nhóm IT / Kỹ sư dữ liệu (Phạm Việt Cường).'
  },
  NAS: {
    full: 'Network Attached Storage',
    meaning: 'Thiết bị lưu trữ gắn mạng đặt tại VPHA (Synology DS923+), lưu dữ liệu tuân thủ NĐ 13/2023 và chạy LMS.'
  },
  LMS: {
    full: 'Learning Management System',
    meaning: 'Hệ thống quản lý học tập trực tuyến (WordPress + Tutor LMS cài trên NAS) để giảng dạy & cập nhật bài giảng.'
  },
  H5P: {
    full: 'HTML5 Package',
    meaning: 'Định dạng mã nguồn mở tạo bài học tương tác (video, câu hỏi, tình huống) để các trường CĐYT khác dùng lại.'
  },
  MVP: {
    full: 'Minimum Viable Product',
    meaning: 'Phiên bản sản phẩm tối thiểu đã chạy được (hệ thống 3 lớp VPHA đã xây dựng và đang thu thập nền).'
  },
  SOP: {
    full: 'Standard Operating Procedure',
    meaning: 'Quy trình thao tác chuẩn (cho 3 bước: Trinh sát → Phê duyệt → Thu thập chính thức).'
  },
  SHA256: {
    full: 'Secure Hash Algorithm 256-bit',
    meaning: 'Thuật toán mã hóa băm một chiều (không giải ngược được) dùng để ẩn danh tên tài khoản ngay khi nhập.'
  },
  AI: {
    full: 'Artificial Intelligence',
    meaning: 'Trí tuệ nhân tạo: hỗ trợ sàng lọc sơ bộ văn bản đã che danh tính (<1 USD/tháng, người xác minh) và tạo video bài giảng/giọng đọc cho LMS.'
  },
  RAID1: {
    full: 'Redundant Array of Independent Disks – Level 1',
    meaning: 'Cơ chế ghi song song (soi gương) trên cặp ổ cứng NAS: hỏng 1 ổ, dữ liệu vẫn nguyên vẹn trên ổ còn lại.'
  },
  UPS: {
    full: 'Uninterruptible Power Supply',
    meaning: 'Bộ lưu điện dự phòng (1500VA) giúp NAS không bị sập nguồn đột ngột khi mất điện.'
  },
  FTTH: {
    full: 'Fiber To The Home',
    meaning: 'Đường truyền Internet cáp quang doanh nghiệp có IP tĩnh phục vụ LMS và video đào tạo đặt trên NAS.'
  },
  IP: {
    full: 'Internet Protocol (Static IP)',
    meaning: 'Địa chỉ định danh cố định của đường truyền mạng (IP tĩnh) giúp truy cập ổn định vào hệ thống LMS.'
  },
  SSL: {
    full: 'Secure Sockets Layer',
    meaning: 'Chứng chỉ bảo mật mã hóa kết nối web (HTTPS) giúp truyền tải dữ liệu an toàn.'
  },
  VPN: {
    full: 'Virtual Private Network',
    meaning: 'Mạng riêng ảo — đường hầm mã hóa để cán bộ dự án truy cập an toàn từ xa vào NAS đặt tại VPHA.'
  },
  HDD: {
    full: 'Hard Disk Drive',
    meaning: 'Ổ đĩa cứng lưu trữ dữ liệu (NAS trang bị 4×8TB IronWolf + ổ sao lưu bổ sung).'
  },
  RAM: {
    full: 'Random Access Memory',
    meaning: 'Bộ nhớ tạm của thiết bị NAS (nâng cấp lên 16GB để chạy mượt LMS và lưu trữ).'
  },
  URL: {
    full: 'Uniform Resource Locator',
    meaning: 'Đường dẫn (link) trực tiếp tới bài đăng công khai đã kiểm chứng gửi kèm trong bản tin cho Cục Phòng bệnh.'
  },
  MP4: {
    full: 'MPEG-4 Part 14',
    meaning: 'Định dạng tệp video phổ biến cho bài giảng trên LMS (phát mượt trên điện thoại và máy tính).'
  },
  eCDS: {
    full: 'electronic Communicable Disease Surveillance',
    meaning: 'Hệ thống báo cáo giám sát bệnh truyền nhiễm điện tử của Bộ Y tế (kinh nghiệm dự án sốt rét của VPHA).'
  },
  Apify: {
    full: 'Apify (Web Scraping Platform)',
    meaning: 'Nền tảng đám mây thu thập dữ liệu công khai tự động hằng đêm (TikTok, Facebook, Zalo/Telegram công khai; trần 70 USD/tháng).'
  },
  Supabase: {
    full: 'Supabase (PostgreSQL Cloud Database)',
    meaning: 'Cơ sở dữ liệu trung tâm lưu trữ dữ liệu đã ẩn danh (máy chủ đặt tại Singapore, gói Pro 25 USD/tháng).'
  },
  Vercel: {
    full: 'Vercel (Web Hosting Platform)',
    meaning: 'Nền tảng chạy giao diện bảng điều khiển (dashboard) giám sát trực tuyến (gói Pro 20 USD/tháng).'
  },
  'Track 1': {
    full: 'Fixed Core Keyword List',
    meaning: 'Danh sách 20 từ khóa cốt lõi giữ cố định suốt 18 tháng để đảm bảo so sánh được xu hướng giữa các vòng phân tích.'
  },
  'Track 2': {
    full: 'Adaptive Weekly Keyword List',
    meaning: 'Danh sách từ khóa/tiếng lóng mới cập nhật bổ sung hằng tuần từ trinh sát thực địa (không thay thế Track 1).'
  },
  codebook: {
    full: 'Codebook (Bộ quy tắc mã hóa)',
    meaning: 'Bộ tiêu chí phân loại bài đăng theo "ba tiêu chí" (hình ảnh – lời văn – giao dịch) để sinh viên và NCV đánh giá thống nhất.'
  },
  uptime: {
    full: 'System Uptime (Thời gian hoạt động liên tục)',
    meaning: 'Tỷ lệ thời gian hệ thống thu thập tự động vận hành ổn định không gián đoạn (mục tiêu ≥95%).'
  },
  API: {
    full: 'Application Programming Interface',
    meaning: 'Giao diện kết nối tự động giữa phần mềm VPHA với các dịch vụ thu thập/đo lường (Apify, Social Fetch) qua khóa có khóa trần chi phí.'
  },
  CSV: {
    full: 'Comma-Separated Values',
    meaning: 'Định dạng tệp dữ liệu dạng bảng phẳng tiêu chuẩn, mở trực tiếp trên Excel, R, Stata, SPSS để phân tích thống kê chuyên sâu.'
  },
  Cron: {
    full: 'Scheduled Cron Job (Lịch chạy tự động)',
    meaning: 'Cơ chế hẹn giờ tự động chạy quét bài, sàng lọc AI và đo biến động lúc 03:00 sáng hằng ngày (giờ Việt Nam) không cần thao tác thủ công.'
  },
  'Social Fetch': {
    full: 'Social Fetch (Dịch vụ đo tương tác theo link)',
    meaning: 'Dịch vụ chuyên biệt đo lại lượt thích, bình luận, chia sẻ, lượt xem theo lịch bậc thang và "nhiệt kế" từ khóa (~12–15 USD/tháng, có dự phòng).'
  },
  DISCOVERY: {
    full: 'Discovery Run (Luồng phát hiện bài mới)',
    meaning: 'Lần chạy hằng đêm bằng Apify theo danh mục hashtag đã duyệt để tìm bài đăng công khai mới và ghi nhận lần đo Ngày 0.'
  },
  MEASURE: {
    full: 'Measurement Run (Luồng đo biến động)',
    meaning: 'Lần chạy theo lịch bậc thang (Ngày 3, 7, 14, 30 và kiểm kê định kỳ) bằng Social Fetch để ghi chuỗi tương tác không ghi đè.'
  },
  TREND: {
    full: 'Trend Run (Luồng nhiệt kế từ khóa)',
    meaning: 'Lần chạy hằng tuần trên TikTok tại Việt Nam đo mức độ sôi động tương đối của từ khóa làm góc nhìn đối chiếu độc lập.'
  },
  Adapter: {
    full: 'Adapter Pattern (Lớp kết nối thay thế được)',
    meaning: 'Thiết kế tách riêng từng công cụ thu thập/đo lường: khi một nhà cung cấp đổi giá hoặc lỗi, có thể thay riêng khâu đó mà không gãy dữ liệu.'
  },
  Kappa: {
    full: "Cohen's / Fleiss' Kappa (Hệ số đồng thuận)",
    meaning: 'Chỉ số thống kê đo mức thống nhất giữa hai người chấm hoặc giữa AI và người sau khi trừ trùng khớp ngẫu nhiên (mục tiêu ≥0,61).'
  },

  // 2. Mã vị trí nhân sự (Tiếng Anh)
  PL: {
    full: 'Project Leader (also Project Manager)',
    meaning: 'Trưởng dự án kiêm Quản lý dự án (GS.TS. Lê Vũ Anh – Chủ tịch VPHA).'
  },
  BIT: {
    full: 'Backup IT',
    meaning: 'Cán bộ IT dự phòng (20% thời gian), hỗ trợ vận hành và thay thế khi Trưởng nhóm IT vắng.'
  },
  DA: {
    full: 'Data Analyst / Statistician',
    meaning: 'Chuyên viên phân tích dữ liệu / Thống kê (phân tích xu hướng, chuỗi thời gian ITS, so sánh 2 tỉnh, làm bản tin).'
  },
  ACC: {
    full: 'Accounting and Administration Assistant',
    meaning: 'Trợ lý kế toán và hành chính (kế toán VPHA kiêm nhiệm 30%, mở sổ sách riêng, lo mua sắm & hậu cần).'
  },
  LPR: {
    full: 'Local Principal Researcher',
    meaning: 'Nghiên cứu viên chính địa phương tại 2 tỉnh (TS. Trần Quang Trung – Hưng Yên; TS. Nguyễn Công Cừu – Đồng Tháp).'
  },
  PLCT: {
    full: 'Provincial Lead for Communication and Training',
    meaning: 'Phụ trách Truyền thông & Đào tạo cấp tỉnh — chính là 2 Hiệu trưởng trường CĐYT (TS. Nguyễn Thu Dung & BSCKII Nguyễn Tấn Hưng).'
  },
  CT: {
    full: 'College Team',
    meaning: 'Nhóm trường (3 người/trường: 1 giảng viên chính, 1 cán bộ truyền thông, 1 nhân viên hỗ trợ).'
  },
  COM: {
    full: 'Commune Team',
    meaning: 'Nhóm xã thí điểm (3 người/xã tại Trạm Y tế: 1 bác sĩ, 1 điều dưỡng, 1 nhân viên y tế thôn bản).'
  },

  // 3. Y tế công cộng, Chính sách & Tổ chức (Tiếng Anh)
  VPHA: {
    full: 'Viet Nam Public Health Association',
    meaning: 'Hội Y tế Công cộng Việt Nam — đơn vị đề xuất và chủ trì dự án.'
  },
  CTFK: {
    full: 'Campaign for Tobacco-Free Kids',
    meaning: 'Tổ chức Chiến dịch vì Trẻ em Không thuốc lá (đơn vị tài trợ dự kiến).'
  },
  VADP: {
    full: 'Viet Nam Administration of Disease Prevention',
    meaning: 'Cục Phòng bệnh, Bộ Y tế — đối tác kỹ thuật chính, đơn vị nhận bản tin/cảnh báo sớm và thẩm định module CME.'
  },
  CME: {
    full: 'Continuing Medical Education',
    meaning: 'Đào tạo y khoa liên tục / Chứng chỉ đào tạo liên tục (theo cơ chế hậu kiểm hiện hành).'
  },
  TOT: {
    full: 'Training of Trainers',
    meaning: 'Đào tạo giảng viên nguồn (15–20 thành viên nòng cốt CLB được huấn luyện để tập huấn lại cho 200–300 sinh viên).'
  },
  MOU: {
    full: 'Memorandum of Understanding',
    meaning: 'Biên bản ghi nhớ hợp tác (ký với 2 Trạm Y tế xã thí điểm "Xã không khói thuốc").'
  },
  IEC: {
    full: 'Information, Education and Communication',
    meaning: 'Tài liệu Thông tin – Giáo dục – Truyền thông (băng rôn, áp phích, thông điệp phản bác cho giới trẻ và Trạm Y tế).'
  },
  TAPS: {
    full: 'Tobacco Advertising, Promotion and Sponsorship',
    meaning: 'Quảng cáo, khuyến mại và tài trợ thuốc lá.'
  },
  ITS: {
    full: 'Interrupted Time Series',
    meaning: 'Phân tích chuỗi thời gian ngắt quãng — phương pháp thống kê so sánh xu hướng trước và sau từng mốc chính sách.'
  },
  SMART: {
    full: 'Specific, Measurable, Achievable, Relevant, Time-bound',
    meaning: 'Tiêu chí thiết kế mục tiêu: Cụ thể, Đo lường được, Khả thi, Phù hợp và Có thời hạn.'
  },
  EC: {
    full: 'E-cigarette',
    meaning: 'Thuốc lá điện tử (TLĐT).'
  },
  HTP: {
    full: 'Heated Tobacco Product',
    meaning: 'Thuốc lá nung nóng (TLNN).'
  },
  PHC: {
    full: 'Primary Health Care',
    meaning: 'Chăm sóc sức khỏe ban đầu (CSSKBĐ).'
  },
  CHS: {
    full: 'Commune Health Station',
    meaning: 'Trạm Y tế xã (TYT).'
  },
  CDC: {
    full: 'Center for Disease Control',
    meaning: 'Trung tâm Kiểm soát bệnh tật tuyến tỉnh (Hưng Yên và Đồng Tháp).'
  },
  'M&E': {
    full: 'Monitoring and Evaluation',
    meaning: 'Giám sát và Đánh giá — theo dõi tiến độ thực thi lệnh cấm và đánh giá xu hướng thích ứng của thị trường theo thời gian.'
  },
  FCTC: {
    full: 'Framework Convention on Tobacco Control',
    meaning: 'Công ước Khung về Kiểm soát Thuốc lá của WHO (Điều 13 quy định cấm quảng cáo, khuyến mại và tài trợ thuốc lá, kể cả gián tiếp).'
  },
  WHO: {
    full: 'World Health Organization',
    meaning: 'Tổ chức Y tế Thế giới.'
  },
  WFPHA: {
    full: 'World Federation of Public Health Associations',
    meaning: 'Liên đoàn các Hội Y tế Công cộng Thế giới (VPHA là thành viên).'
  },
  UNOPS: {
    full: 'United Nations Office for Project Services',
    meaning: 'Văn phòng Dịch vụ Dự án Liên Hợp Quốc (nhà tài trợ các dự án sốt rét trước đây của VPHA).'
  },
  PSP: {
    full: 'Private Sector Providers',
    meaning: 'Các cơ sở y tế tư nhân (nêu trong phần kinh nghiệm dự án loại trừ sốt rét của VPHA).'
  },

  // 4. Chữ viết tắt Tiếng Việt
  'TLĐT': {
    full: 'Thuốc lá điện tử',
    meaning: 'Sản phẩm thuốc lá mới bị cấm theo Nghị quyết 173/2024/QH15.'
  },
  'TLNN': {
    full: 'Thuốc lá nung nóng',
    meaning: 'Sản phẩm thuốc lá mới bị cấm theo Nghị quyết 173/2024/QH15.'
  },
  'CĐYT': {
    full: 'Cao đẳng Y tế',
    meaning: 'Trường Cao đẳng Y tế tỉnh (Thái Bình và Đồng Tháp) — đơn vị đồng thực hiện dự án.'
  },
  'TTĐT': {
    full: 'Trung tâm Đào tạo',
    meaning: 'Mô hình trường CĐYT tỉnh làm Trung tâm Đào tạo nhân lực y tế bền vững của tỉnh.'
  },
  'PCTHTL': {
    full: 'Phòng chống tác hại thuốc lá',
    meaning: 'Lĩnh vực trọng tâm của dự án và tên 2 Câu lạc bộ sinh viên thành lập mới.'
  },
  'CSSKBĐ': {
    full: 'Chăm sóc sức khỏe ban đầu',
    meaning: 'Nguyên tắc chỉ đạo ở cấp xã theo Nghị quyết 72-NQ/TW.'
  },
  'TYT': {
    full: 'Trạm Y tế xã',
    meaning: 'Đối tác triển khai thí điểm "Xã không khói thuốc" tại 2 xã lớn.'
  },
  'CLB': {
    full: 'Câu lạc bộ Phòng chống tác hại thuốc lá',
    meaning: '2 CLB sinh viên thành lập mới tại CĐYT Thái Bình và CĐYT Đồng Tháp (15–20 thành viên nòng cốt).'
  },
  'KHCN&ĐT': {
    full: 'Cục Khoa học công nghệ và Đào tạo (Bộ Y tế)',
    meaning: 'Đơn vị thuộc Bộ Y tế phối hợp thẩm định điều kiện cấp chứng chỉ CME theo cơ chế hậu kiểm.'
  },
  'NCV': {
    full: 'Nghiên cứu viên',
    meaning: 'Nghiên cứu viên chính địa phương tại 2 tỉnh.'
  },
  'YTCC': {
    full: 'Y tế Công cộng',
    meaning: 'Hội Y tế Công cộng Việt Nam (VPHA) / Trường Đại học Y tế Công cộng.'
  }
}

// Sort keys longest-first so "KHCN&ĐT", "Track 1", "SHA256", "PLCT", "CSSKBĐ" match before shorter substrings
const SORTED_KEYS = Object.keys(ACRONYM_MAP).sort((a, b) => b.length - a.length)

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// Unicode-safe boundary check (avoids matching inside Vietnamese/Latin words or URLs)
export const ACRONYM_REGEX = new RegExp(
  `(?<![\\p{L}\\p{N}_])(${SORTED_KEYS.map(escapeRegExp).join('|')})(?![\\p{L}\\p{N}_])`,
  'gu'
)

export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function annotateHtml(text) {
  const safe = escapeHtml(text)
  return safe.replace(ACRONYM_REGEX, (match) => {
    return `<abbr class="vpha-abbr" tabindex="0" data-acr="${match}">${match}</abbr>`
  })
}

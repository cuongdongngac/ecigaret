# Cổng Trình bày & Thảo luận Hồ sơ Dự án VPHA (VitePress)

Chuyển thể toàn bộ 3 tài liệu gốc (**Thuyết minh đề xuất**, **Dự toán kinh phí 120.000 USD**, **Mô tả công việc & Nhiệm vụ dự án**) sang dạng web tương tác bằng **VitePress** để trình chiếu, tra cứu và thảo luận nhanh trong các cuộc họp.

## Cách mở xem ngay trên máy

Mở PowerShell/Terminal trong thư mục này và chạy:

```bash
npm run dev
```

Sau đó mở trình duyệt tại địa chỉ hiển thị (mặc định `http://localhost:5173`).

Hoặc xem bản đã build tĩnh (`docs/.vitepress/dist`):

```bash
npm run preview
```

## Cách chia sẻ link online cho sếp / đối tác (miễn phí, 1 phút)

Thư mục đã build sẵn tại `docs/.vitepress/dist` là 100% web tĩnh (không cần server/database, tìm kiếm `Ctrl+K` hoạt động ngay cả offline):

- **Netlify Drop:** Kéo thả thư mục `docs/.vitepress/dist` vào https://app.netlify.com/drop là có link HTTPS ngay lập tức.
- **Vercel / Cloudflare Pages:** Trỏ vào thư mục `proposal-web`, Build command: `npm run build`, Output directory: `docs/.vitepress/dist`.

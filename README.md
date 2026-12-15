# PawHome – Nhận nuôi thú cưng (LAB2 – Thiết kế Web)

Sinh viên: **Phan Tấn Quân** · MSSV **6651071057**

## Biến thể cá nhân hóa
| Mục | Tính toán | Kết quả |
|---|---|---|
| S | 6+6+5+1+0+7+1+0+5+7 | **38** |
| D | 38 mod 15 = 8 | **Nhận nuôi thú cưng** (tự tạo `data.json`, 24 mục) |
| F | 57 mod 10 = 7 | **Tìm kiếm + lọc nâng cao · CRUD cục bộ hoàn chỉnh · Modal chi tiết** |
| C | 6 mod 5 = 1 | **Emerald #059669** |

## Chạy dự án
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit + vite build
npm run test       # 6 test case của utils.test.ts
npx tsc --noEmit
npx eslint .
```

## Ba tính năng bắt buộc nằm ở đâu
| Tính năng | File chính |
|---|---|
| Tìm kiếm + lọc nâng cao (debounce 300ms, bỏ dấu tiếng Việt; lọc loài, giới tính, kích cỡ, độ tuổi, phí, khu vực, trạng thái, đã tiêm; sắp xếp) | `src/filters.ts`, `src/components/FilterPanel.tsx`, `src/pages/ListPage.tsx` |
| CRUD cục bộ hoàn chỉnh (thêm/sửa/xóa có xác nhận, validate, lưu localStorage, khôi phục dữ liệu mẫu) | `src/context/PetsProvider.tsx`, `src/components/PetFormModal.tsx`, `src/components/ConfirmDialog.tsx` |
| Modal chi tiết (Esc đóng, bẫy focus, trả focus, aria-modal) | `src/components/Modal.tsx`, `src/components/PetDetailContent.tsx` |

## Routing
`/` danh sách · `/item/:id` chi tiết · `*` 404 (React Router v6, điều hướng nội bộ bằng `<Link>`).

## Responsive (đúng 3 khoảng)
Cấu hình trong `tailwind.config.js`: `tablet` ≥ 640px, `desktop` ≥ 1025px.
< 640px: 1 cột · 640–1024px: 2 cột · > 1024px: 3 cột + thanh lọc bên trái.

## Màu chủ đạo
`brand` = Emerald `#059669`. Chữ trắng trên `#059669` chỉ đạt 3,8:1 (chưa đủ AA), nên nút và chữ dùng `brand-dark #047857` (5,5:1); `#059669` dùng cho viền, biểu tượng, vòng focus.

## Triển khai
- **Vercel** (khuyến nghị): import repo, framework Vite, build `npm run build`, output `dist`. `vercel.json` đã có rewrite cho `/item/:id`.
- **Netlify**: `public/_redirects` đã có sẵn.
- **GitHub Pages**: đổi `base` trong `vite.config.ts` thành `'/<ten-repo>/'` và thay `BrowserRouter` bằng `HashRouter` trong `src/main.tsx`.

## Hình ảnh
Mỗi bé có trường `imageTitle` trong `data.json` (tên bài Wikipedia của giống). `src/photos.ts` gọi Wikipedia REST API (miễn phí, không cần key) để lấy ảnh đại diện của giống đó từ Wikimedia Commons (giấy phép CC/phạm vi công cộng), cache vào localStorage; nếu lỗi mạng thì tự dùng ảnh SVG theo loài trong `src/assets/`. Ảnh chỉ minh họa đúng giống, không phải ảnh của chính bé đó.

## Ghi chú
- `src/utils.test.ts` được giữ nguyên văn theo đề; `debounce` buộc phải có chữ ký `any[]` nên có một dòng `eslint-disable-next-line` ghi rõ lý do.
- 2 rule ESLint bổ sung (đề tham chiếu mục III.4 nhưng mục đó không liệt kê rule): `@typescript-eslint/no-explicit-any` và `eqeqeq`. Đổi trong `eslint.config.js` nếu giảng viên yêu cầu rule khác.
- Thư mục `design/` dành cho ảnh wireframe (vẽ tay hoặc Figma) do bạn tự chụp/xuất.

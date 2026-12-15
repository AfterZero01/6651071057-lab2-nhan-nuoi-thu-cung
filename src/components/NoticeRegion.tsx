import { usePets } from '../hooks/usePets';

/** Vùng thông báo (aria-live) luôn có mặt trong DOM để trình đọc màn hình đọc được nội dung mới */
export default function NoticeRegion() {
  const { notice } = usePets();
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4">
      {notice && (
        <p key={notice.id} className="pointer-events-auto rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
          {notice.text}
        </p>
      )}
    </div>
  );
}

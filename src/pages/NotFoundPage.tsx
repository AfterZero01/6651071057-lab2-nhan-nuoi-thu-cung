import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Không tìm thấy trang – PawHome';
  }, []);

  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-extrabold text-slate-900">Không tìm thấy trang</h1>
      <p className="mt-2 text-slate-700">Đường dẫn bạn truy cập không tồn tại.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Về danh sách thú cưng
      </Link>
    </div>
  );
}

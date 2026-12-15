import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import NoticeRegion from './NoticeRegion';

export default function Layout() {
  const { pathname } = useLocation();

  // Đổi trang thì cuộn lên đầu
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <button
        type="button"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[70] focus:rounded-lg focus:bg-brand-dark focus:px-4 focus:py-2 focus:text-white"
        onClick={() => document.getElementById('main')?.focus()}
      >
        Bỏ qua điều hướng, tới nội dung chính
      </button>
      <Header />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <NoticeRegion />
    </div>
  );
}

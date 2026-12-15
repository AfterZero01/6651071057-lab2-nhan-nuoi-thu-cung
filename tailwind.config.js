/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Đúng 3 khoảng responsive: < 640px (mobile) · 640–1024px (tablet) · > 1024px (desktop)
    screens: {
      tablet: '640px',
      desktop: '1025px',
    },
    extend: {
      colors: {
        // Biến thể C = 1 → Emerald #059669.
        // DEFAULT dùng cho viền/biểu tượng/vòng focus; "dark" (#047857) dùng cho nền nút và chữ để đạt tương phản AA với chữ trắng.
        brand: {
          DEFAULT: '#059669',
          dark: '#047857',
          darker: '#065f46',
          soft: '#d1fae5',
          softer: '#ecfdf5',
        },
      },
    },
  },
  plugins: [],
};

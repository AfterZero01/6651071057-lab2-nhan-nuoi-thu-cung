import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base '/' dùng cho Vercel / Netlify. Nếu deploy GitHub Pages: đặt base '/<ten-repo>/' và đổi sang HashRouter (xem README).
export default defineConfig({
  base: '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
});

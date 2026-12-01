import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site under /bayram-bochra-project/
export default defineConfig({
  plugins: [react()],
  base: '/bayram-bochra-project/',
});

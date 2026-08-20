import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/taskmaster-elite/',
  build: {
    outDir: 'dist',
  },
});
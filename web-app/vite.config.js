import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/Social-Media-AI-Video-Generation-Study/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
});

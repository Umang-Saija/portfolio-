import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// PREVIEW=1 builds a single JS chunk with fonts inlined, for hosting as one self-contained page.
const preview = Boolean(process.env.PREVIEW);

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, host: '127.0.0.1', open: false },
  preview: { port: 4173, host: '127.0.0.1' },
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    chunkSizeWarningLimit: 400,
    assetsInlineLimit: preview ? 1_000_000 : 4096,
    rollupOptions: {
      output: {
        manualChunks: preview
          ? undefined
          : { gsap: ['gsap', 'gsap/ScrollTrigger', '@gsap/react'], react: ['react', 'react-dom'] },
      },
    },
  },
});

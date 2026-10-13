import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// PREVIEW=1 builds a single JS chunk with fonts inlined, for hosting as one self-contained page.
const preview = Boolean(process.env.PREVIEW);

// Every HTML page the site serves. Blog pages are static HTML that mount their widgets from src/blog/main.jsx.
// A new field note is a new folder under blog/ with an index.html, plus a line here.
const pages = {
  main: resolve(__dirname, 'index.html'),
  blog: resolve(__dirname, 'blog/index.html'),
  'blog-cent': resolve(__dirname, 'blog/where-did-the-cent-go/index.html'),
  'blog-agents': resolve(__dirname, 'blog/testing-ai-agents/index.html'),
};

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, host: '127.0.0.1', open: false },
  preview: { port: 4173, host: '127.0.0.1' },
  build: {
    target: 'es2020',
    // Per-entry CSS, so the home page never downloads the blog's styles and the other way round.
    cssCodeSplit: true,
    chunkSizeWarningLimit: 400,
    assetsInlineLimit: preview ? 1_000_000 : 4096,
    rollupOptions: {
      input: preview ? undefined : pages,
      output: {
        // A function, not a list, so Rollup's shared CommonJS helper lands with React (which needs it) instead of
        // in the GSAP chunk, which would make every blog page download GSAP for nothing.
        manualChunks: preview
          ? undefined
          : (id) => {
              if (/node_modules\/(gsap|@gsap)\//.test(id) && !id.includes('InertiaPlugin')) return 'gsap'; // Inertia stays lazy (Credentials)
              if (/node_modules\/(react|react-dom|scheduler)\//.test(id) || id.includes('commonjsHelpers')) return 'react';
              return undefined;
            },
      },
    },
  },
});

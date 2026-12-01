import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { resolve } from 'node:path';
import optimizeLocales from '@react-aria/optimize-locales-plugin';

// `vite build`               → normal static site in dist/ (deploy to Vercel, Netlify, GitHub Pages…)
// `vite build --mode single` → one self-contained HTML file (used for the shareable preview)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    // React Aria ships translations for ~34 languages; keep only Arabic and English.
    // Language-only codes keep every regional file (React Aria's Arabic file is ar-AE).
    { ...optimizeLocales.vite({ locales: ['ar', 'en'] }), enforce: 'pre' as const },
    react(),
    ...(mode === 'single' ? [viteSingleFile()] : []),
  ],
  resolve: {
    alias: {
      // Docs always render the current component source, no library build needed.
      '@meayar/react': resolve(__dirname, '../../packages/react/src/index.ts'),
    },
  },
  css: {
    modules: { generateScopedName: '[name]-[local]-[hash:base64:4]' },
  },
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    chunkSizeWarningLimit: 2000,
  },
}));

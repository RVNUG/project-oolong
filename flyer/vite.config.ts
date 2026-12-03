import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

const repoRoot = resolve(import.meta.dirname, '..');

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@site-data': resolve(repoRoot, 'public/data'),
      '@site-images': resolve(repoRoot, 'public/images'),
    },
  },
  server: {
    fs: {
      allow: [repoRoot],
    },
  },
});

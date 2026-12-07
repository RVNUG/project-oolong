import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

const repoRoot = resolve(import.meta.dirname, '..');

export default defineConfig({
  resolve: {
    alias: {
      '@site-data': resolve(repoRoot, 'public/data'),
      '@site-images': resolve(repoRoot, 'public/images'),
    },
  },
  test: {
    environment: 'node',
    globals: true,
    include: ['src/**/*.test.ts'],
  },
});

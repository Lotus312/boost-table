import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';

export default defineConfig({
  plugins: [vue()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: 'output/performance-standalone',
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(__dirname, 'performance.html'),
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 5194,
    strictPort: true,
  },
});

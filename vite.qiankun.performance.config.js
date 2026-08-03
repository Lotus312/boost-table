import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';

export default defineConfig({
  plugins: [vue()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  publicDir: resolve(__dirname, 'tests/fixtures/qiankun-micro-public'),
  build: {
    outDir: 'output/qiankun-performance',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: resolve(__dirname, 'src/performance-main.js'),
      name: 'boostTablePerformance',
      formats: ['umd'],
      fileName: () => 'boost-table-performance.umd.js',
    },
    rollupOptions: {
      output: {
        assetFileNames: 'style.[ext]',
      },
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 5193,
    strictPort: true,
    cors: true,
  },
});

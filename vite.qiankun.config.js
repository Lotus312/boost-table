import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';

export default defineConfig({
  plugins: [vue()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  publicDir: resolve(__dirname, 'tests/fixtures/qiankun-micro-public'),
  preview: {
    host: '127.0.0.1',
    port: 5191,
    strictPort: true,
    cors: true,
  },
  build: {
    outDir: 'output/qiankun-micro',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: resolve(__dirname, 'src/main.js'),
      name: 'boostTablePrototype',
      formats: ['umd'],
      fileName: () => 'boost-table-prototype.umd.js',
    },
    rollupOptions: {
      output: {
        assetFileNames: 'style.[ext]',
      },
    },
  },
});

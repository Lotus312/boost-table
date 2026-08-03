// BoostTable UMD 构建（发布用）：浏览器 <script> 直引，自动注册到 window.Vue
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';
import path from 'path';

export default defineConfig({
  plugins: [vue()],
  publicDir: false,
  build: {
    // 不清空 dist，避免覆盖 ESM 构建（build:lib 中 UMD 构建在 ESM 之后执行）
    emptyOutDir: false,
    // 现代浏览器（browserslist: defaults），与 Vue 2.7 支持范围一致
    target: 'es2018',
    lib: {
      entry: path.resolve(__dirname, 'src/index.umd.js'),
      name: 'BoostTable',
      formats: ['umd'],
      fileName: () => 'boost-table.umd.js',
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: { vue: 'Vue' },
        exports: 'named',
      },
    },
    // UMD 产物自包含 CSS 提取（内容与 ESM 构建一致，同名覆盖后由 build:lib 统一改名）
    cssCodeSplit: false,
    sourcemap: true,
    minify: 'esbuild',
  },
});

// BoostTable 组件库构建（发布用）：ESM（按模块拆分，支持摇树）+ UMD + CSS
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';
import path from 'path';

export default defineConfig({
  plugins: [vue()],
  // lib 构建不需要复制 public/ 下的测试 fixture 到 dist/
  publicDir: false,
  build: {
    // 现代浏览器（browserslist: defaults），与 Vue 2.7 支持范围一致
    target: 'es2018',
    lib: {
      entry: path.resolve(__dirname, 'src/index.js'),
      name: 'BoostTable',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      // Vue 由使用方提供，不打进包里
      external: ['vue'],
      output: {
        // 按源码模块拆分输出，保留模块边界，webpack/rollup/esbuild 才能按需摇树
        dir: 'dist/es',
        preserveModules: true,
        exports: 'named',
      },
    },
    cssCodeSplit: false,
    sourcemap: true,
    minify: 'esbuild',
  },
});

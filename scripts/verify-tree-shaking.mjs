// 验证 dist/es（按模块拆分的 ESM）的 tree-shaking 效果：
// 1. 只引入 normalizeColumn 工具函数时，组件渲染模块应被摇掉
// 2. 引入 BoostTable 组件时，组件代码应完整保留
// 用法：node scripts/verify-tree-shaking.mjs（在 build:lib 之后运行）
import { build } from 'esbuild';
import path from 'path';
import fs from 'fs';

const CWD = process.cwd();
const ENTRY_DIR = path.join(CWD, 'dist', '__tree-shaking-entry__');
fs.mkdirSync(ENTRY_DIR, { recursive: true });

// 组件特有的标记字符串（工具函数路径不应包含）
const COMPONENT_MARKERS = ['boost-table-tooltip', 'boost-table-filter', 'virtual'];

const bundle = async (relEntry) => {
  const result = await build({
    entryPoints: [path.join(ENTRY_DIR, relEntry)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'browser',
    minify: true,
    logLevel: 'silent',
  });
  return result.outputFiles[0].text;
};

try {
  // 入口与 dist/es 同级（dist/__tree-shaking-entry__），用相对路径导入多文件 ESM 入口
  fs.writeFileSync(
    path.join(ENTRY_DIR, 'only-utils.mjs'),
    "export { normalizeColumn } from '../es/index.js';\n"
  );
  fs.writeFileSync(
    path.join(ENTRY_DIR, 'full-table.mjs'),
    "export { BoostTable } from '../es/index.js';\n"
  );

  const onlyUtils = await bundle('only-utils.mjs');
  const fullTable = await bundle('full-table.mjs');

  const ratio = ((onlyUtils.length / fullTable.length) * 100).toFixed(1);
  console.log(`full-table   : ${(fullTable.length / 1024).toFixed(1)} KB`);
  console.log(`only-utils   : ${(onlyUtils.length / 1024).toFixed(1)} KB (${ratio}% of full)`);

  // 断言 1：只引工具函数时组件代码被摇掉
  const leaked = COMPONENT_MARKERS.filter((m) => onlyUtils.includes(m));
  if (leaked.length > 0) {
    console.error(`FAIL: 工具函数路径泄漏组件代码标记: ${leaked.join(', ')}`);
    process.exit(1);
  }

  // 断言 2：引组件时组件代码完整保留
  const missing = COMPONENT_MARKERS.filter((m) => !fullTable.includes(m));
  if (missing.length > 0) {
    console.error(`FAIL: 组件路径缺少组件代码标记: ${missing.join(', ')}`);
    process.exit(1);
  }

  // 断言 3：摇树有明显收益（工具函数应显著小于全量组件）
  if (ratio > 40) {
    console.error(`FAIL: 摇树收益不明显（工具函数占比 ${ratio}%，预期 < 40%）`);
    process.exit(1);
  }

  console.log('PASS: tree-shaking 生效，组件代码被正确摇除');
} finally {
  fs.rmSync(ENTRY_DIR, { recursive: true, force: true });
}

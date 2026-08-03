// 包体积门禁：dist 产物 gzip 基线 + 阈值断言
// 用法：node scripts/verify-bundle-size.mjs（在 build:lib 之后运行）
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const DIST = path.resolve(process.cwd(), 'dist');
const THRESHOLDS_KB = {
  esTotalGzip: 60, // dist/es/**/*.js 合计 gzip（不含 map）
  umdGzip: 60, // UMD 单文件 gzip
  cssGzip: 15, // boost-table.css gzip
};

function walk(dir) {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function gzipSize(file) {
  return zlib.gzipSync(fs.readFileSync(file)).length;
}

const esFiles = walk(path.join(DIST, 'es')).filter((f) => f.endsWith('.js') && !f.endsWith('.map'));
const esTotalGzip = esFiles.reduce((s, f) => s + gzipSize(f), 0);
const umdPath = path.join(DIST, 'boost-table.umd.js');
const cssPath = path.join(DIST, 'boost-table.css');

const report = {
  esModules: esFiles.length,
  esTotalGzipKB: (esTotalGzip / 1024).toFixed(1),
  umdGzipKB: (gzipSize(umdPath) / 1024).toFixed(1),
  cssGzipKB: (gzipSize(cssPath) / 1024).toFixed(1),
  thresholdsKB: THRESHOLDS_KB,
};

console.log('=== 包体积门禁（gzip）===');
console.log(`  ESM 模块数 : ${report.esModules}`);
console.log(`  dist/es    : ${report.esTotalGzipKB} KB (≤${THRESHOLDS_KB.esTotalGzip} KB)`);
console.log(`  UMD        : ${report.umdGzipKB} KB (≤${THRESHOLDS_KB.umdGzip} KB)`);
console.log(`  CSS        : ${report.cssGzipKB} KB (≤${THRESHOLDS_KB.cssGzip} KB)`);

const failed = [];
if (esTotalGzip / 1024 > THRESHOLDS_KB.esTotalGzip) failed.push('dist/es');
if (gzipSize(umdPath) / 1024 > THRESHOLDS_KB.umdGzip) failed.push('UMD');
if (gzipSize(cssPath) / 1024 > THRESHOLDS_KB.cssGzip) failed.push('CSS');

if (failed.length > 0) {
  console.error(`\nFAIL: 体积超阈值: ${failed.join(', ')}`);
  process.exit(1);
}
console.log('\nPASS: 包体积在预算内');

// 供 README 体积表 / 报告使用
fs.writeFileSync(
  path.join(process.cwd(), 'bundle-size-report.json'),
  JSON.stringify({ timestamp: new Date().toISOString(), ...report }, null, 2)
);

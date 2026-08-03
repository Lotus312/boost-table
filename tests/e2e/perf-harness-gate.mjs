/**
 * L2 全场景性能门禁驱动（Harness 页面内建 runGate）
 *
 * 用法：
 *   node tests/e2e/perf-harness-gate.mjs <BASE_URL> [method] [report.json]
 *
 * method 默认 runGate；其他可选：runVirtualRender20Col
 *
 * 支持两种部署形态：
 *   - standalone：直接访问 performance.html，走 window.__EFS_PERFORMANCE__
 *   - qiankun：访问 host 页面，微应用挂载后走 window.__QIANKUN_PERFORMANCE__.api
 *
 * 退出码：0 = 门禁全部通过；1 = 失败/错误
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BASE = process.argv[2];
const METHOD = process.argv[3] || 'runGate';
const OUT = process.argv[4] || null;
if (!BASE) {
  console.error('用法: node perf-harness-gate.mjs <BASE_URL> [method] [report.json]');
  process.exit(1);
}

const browser = await chromium.launch({ headless: true });
const page = await browser
  .newContext({ viewport: { width: 1280, height: 720 } })
  .then((c) => c.newPage());
await page.bringToFront();

try {
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });

  // 等待性能 API 就绪（standalone 或 qiankun 任一形态）
  await page.waitForFunction(
    () => {
      const api =
        window.__EFS_PERFORMANCE__ ||
        (window.__QIANKUN_PERFORMANCE__ && window.__QIANKUN_PERFORMANCE__.api);
      return Boolean(api && typeof api.getStatus === 'function' && api.getStatus() === 'READY');
    },
    null,
    { timeout: 60000 }
  );

  // 门禁/专项方法串行执行，预留充足超时
  const result = await page.evaluate(
    async (method) => {
      const api =
        window.__EFS_PERFORMANCE__ ||
        window.__QIANKUN_PERFORMANCE__.api;
      if (typeof api[method] !== 'function') {
        throw new Error(`未知方法: ${method}`);
      }
      await api[method]();
      return api.getResult();
    },
    METHOD,
    { timeout: 180000 }
  );

  const summary = summarize(result);
  console.log(`=== L2 性能门禁（${METHOD}） ===`);
  console.log(`模式: ${result.mode}`);
  for (const line of summary.lines) console.log(line);
  console.log(summary.pass ? '\nPASS: 门禁通过' : '\nFAIL: 存在未达标项');
  console.log(`耗时: ${elapsed(result.startedAt, result.finishedAt)}`);

  if (OUT) {
    fs.writeFileSync(path.resolve(__dirname, OUT), JSON.stringify(result, null, 2));
    console.log(`报告: ${path.resolve(__dirname, OUT)}`);
  }
  await browser.close();
  process.exit(summary.pass ? 0 : 1);
} catch (err) {
  console.error('PERF-HARNESS-GATE ERROR:', err.message);
  await browser.close();
  process.exit(1);
}

function elapsed(startedAt, finishedAt) {
  try {
    const ms = new Date(finishedAt).getTime() - new Date(startedAt).getTime();
    return `${(ms / 1000).toFixed(1)}s`;
  } catch {
    return 'N/A';
  }
}

function summarize(r) {
  const lines = [];
  const checks = [];
  if (r.error) {
    return { pass: false, lines: [`ERROR: ${r.error}`] };
  }
  if (r.normalSelection && r.normalPagination) {
    const n = r.normalSelection;
    lines.push(`normal-100 行选择 p95: ${n.rowSelection.p95Ms}ms (≤50) ${ok(n.rowSelection.p95Ms <= 50)}`);
    lines.push(`normal-100 全选   p95: ${n.selectAll.p95Ms}ms (≤50) ${ok(n.selectAll.p95Ms <= 50)}`);
    lines.push(`normal-100 Long Tasks: ${n.longTasks.length} (应=0) ${ok(n.longTasks.length === 0)}`);
    const p = r.normalPagination;
    lines.push(`normal-100 分页   p95: ${p.pageChange.p95Ms}ms (≤50) ${ok(p.pageChange.p95Ms <= 50)}`);
    lines.push(`normal-100 分页 Long Tasks: ${p.longTasks.length} (应=0) ${ok(p.longTasks.length === 0)}`);
  }
  const v = r.virtual || r;
  if (v.updateCost) {
    lines.push(`virtual(${v.scenario || '?'}) updateCost p95: ${v.updateCost.p95Ms}ms (≤10) ${ok(v.updateCost.p95Ms <= 10)}`);
    lines.push(`virtual(${v.scenario || '?'}) scrollToFrame p95: ${v.scrollToFrame.p95Ms}ms`);
    lines.push(`virtual(${v.scenario || '?'}) blankFrames: ${v.blankFrames} (应=0) ${ok(v.blankFrames === 0)}`);
    lines.push(`virtual(${v.scenario || '?'}) DOM 节点: ${v.domNodes} (<${v.domThreshold || 300}) ${ok(v.domNodes < (v.domThreshold || 300))}`);
    lines.push(`virtual(${v.scenario || '?'}) 固定列偏移: ${v.fixedColumnsMaxDeltaPx}px (≤1) ${ok(v.fixedColumnsMaxDeltaPx <= 1)}`);
    lines.push(`virtual(${v.scenario || '?'}) Summary 对齐: ${v.summaryAligned} ${ok(v.summaryAligned)}`);
    lines.push(`virtual(${v.scenario || '?'}) hidden 恢复: ${v.hiddenRestore.pass} ${ok(v.hiddenRestore.pass)}`);
    lines.push(`virtual(${v.scenario || '?'}) Long Tasks: ${v.longTasks.length} (应=0) ${ok(v.longTasks.length === 0)}`);
    checks.push(v.pass);
  }
  if (r.pass !== undefined) checks.push(r.pass);
  return { pass: checks.length > 0 && checks.every(Boolean), lines };
}

function ok(condition) {
  return condition ? '✅' : '❌';
}

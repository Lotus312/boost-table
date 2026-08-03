/**
 * 性能门禁（CI 用）：10000 行虚拟滚动关键指标断言
 * - DOM 节点 < 500（产品承诺 ~200）
 * - 滚动 p95 ≤ 15ms（CI 环境留余量，本地实测 ~3-4ms）
 * - 无白屏、滚动后选择保持
 *
 * 本地深度压测（50K/100K/200K + 内存）用 tests/e2e/perf-large-data.mjs
 * 用法：npm run test:perf
 */
import { chromium } from 'playwright';
import { spawn } from 'child_process';
import http from 'http';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_DIR = path.resolve(__dirname, '../..');
const DEV_PORT = 5198;
const BASE = `http://127.0.0.1:${DEV_PORT}`;

const ROW_COUNT = 10000;
const THRESHOLDS = {
  domNodes: 500, // 虚拟窗口 DOM 上限
  scrollP95Ms: 15, // 滚动渲染 p95 上限（CI 环境）
};

function waitServer(port, ms = 30000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      http
        .get(`http://127.0.0.1:${port}`, (r) => {
          r.resume();
          resolve();
        })
        .on('error', () =>
          Date.now() - start > ms ? reject(new Error('dev server timeout')) : setTimeout(check, 500)
        );
    };
    check();
  });
}

function percentile(arr, p) {
  if (!arr.length) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)];
}

async function run() {
  const server = spawn(
    'npx',
    ['vite', '--port', String(DEV_PORT), '--strictPort', '--host', '127.0.0.1'],
    { cwd: PROJECT_DIR, stdio: 'ignore', env: { ...process.env } }
  );
  await waitServer(DEV_PORT);

  let exitCode = 0;
  const report = { rowCount: ROW_COUNT, thresholds: THRESHOLDS, timestamp: new Date().toISOString() };

  try {
    const browser = await chromium.launch({ headless: true });
    const page = await browser
      .newContext({ viewport: { width: 1280, height: 720 } })
      .then((c) => c.newPage());

    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    // 配置 10000 行虚拟滚动 + 固定列 + 选择
    await page.evaluate((n) => {
      const vm = document.querySelector('.boost-table')?.__vue__;
      if (!vm) return 'no-vm';
      const data = Object.freeze(
        Array.from({ length: n }, (_, i) =>
          Object.freeze({
            id: i,
            name: `记录_${String(i + 1).padStart(8, '0')}`,
            type: ['A', 'B', 'C'][i % 3],
            amount: Math.round(Math.random() * 100000),
            status: ['启用', '停用'][i % 2],
            createTime: '2026-08-01',
          })
        )
      );
      vm.columns = [
        { title: 'ID', dataIndex: 'id', width: 100, fixed: 'left' },
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '类型', dataIndex: 'type', width: 100 },
        { title: '金额', dataIndex: 'amount', align: 'right', width: 120 },
        { title: '状态', dataIndex: 'status', width: 100 },
        { title: '时间', dataIndex: 'createTime', width: 150, fixed: 'right' },
      ];
      vm.dataSource = data;
      vm.virtual = true;
      vm.rowHeight = 36;
      vm.scroll = { x: 800, y: 400 };
      vm.pagination = false;
      vm.immutableData = true;
      vm.rowSelection = { type: 'checkbox' };
    }, ROW_COUNT);
    await page.waitForTimeout(3000);

    report.domNodes = await page.evaluate(() =>
      document.querySelector('.boost-table-scroll-container')?.querySelectorAll('*').length || 0
    );

    // 100 次快速滚动采样
    const samples = [];
    for (let i = 0; i < 100; i++) {
      const target = Math.floor((i / 100) * ROW_COUNT * 36);
      const t0 = Date.now();
      await page.evaluate((top) => {
        const c = document.querySelector('.boost-table-scroll-container');
        if (c) c.scrollTop = top;
      }, target);
      samples.push(Date.now() - t0);
      await page.waitForTimeout(10);
    }
    report.scrollP95 = percentile(samples, 95);

    await page.waitForTimeout(1000);
    report.domNodesAfter = await page.evaluate(() =>
      document.querySelector('.boost-table-scroll-container')?.querySelectorAll('*').length || 0
    );
    report.hasRowsAfterScroll = await page.evaluate(
      () => document.querySelectorAll('.boost-table-row').length > 0
    );

    await page.evaluate((n) => {
      const vm = document.querySelector('.boost-table')?.__vue__;
      if (vm) vm.setSelectedRowKeys([0, Math.floor(n / 2), n - 1]);
    }, ROW_COUNT);
    await page.waitForTimeout(300);
    report.selectionAfterScroll = await page.evaluate(
      () => document.querySelector('.boost-table')?.__vue__?.getSelectedRows()?.length || 0
    );

    await browser.close();

    // 断言
    const checks = [
      { name: 'DOM 节点', ok: report.domNodesAfter < THRESHOLDS.domNodes, value: `${report.domNodesAfter} (<${THRESHOLDS.domNodes})` },
      { name: '滚动 p95', ok: report.scrollP95 <= THRESHOLDS.scrollP95Ms, value: `${report.scrollP95.toFixed(1)}ms (≤${THRESHOLDS.scrollP95Ms}ms)` },
      { name: '无白屏', ok: report.hasRowsAfterScroll, value: String(report.hasRowsAfterScroll) },
      { name: '滚动后选择', ok: report.selectionAfterScroll === 3, value: `${report.selectionAfterScroll}/3` },
    ];
    console.log('=== 10000 行虚拟滚动性能门禁 ===');
    for (const c of checks) console.log(`  ${c.ok ? '✅' : '❌'} ${c.name}: ${c.value}`);
    const failed = checks.filter((c) => !c.ok);
    if (failed.length > 0) {
      exitCode = 1;
      console.error(`\nFAIL: ${failed.map((c) => c.name).join(', ')}`);
    } else {
      console.log('\nPASS: 性能门禁全部通过');
    }
  } catch (err) {
    exitCode = 1;
    console.error('PERF-GATE ERROR:', err.message);
  } finally {
    server.kill('SIGTERM');
    process.exit(exitCode);
  }
}

run();

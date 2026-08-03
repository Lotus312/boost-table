/**
 * 大数据量虚拟滚动性能/内存压测
 * 测试: 50k, 100k, 200k 三种规模下的内存、渲染、滚动性能
 */
import { chromium } from 'playwright';
import { spawn } from 'child_process';
import http from 'http';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_DIR = path.resolve(__dirname, '../..');
const DEV_PORT = 5198;
const BASE = `http://127.0.0.1:${DEV_PORT}`;
const EXEC_PATH = '/Users/youhandan/Library/Caches/ms-playwright/chromium_headless_shell-1223/chrome-headless-shell-mac-arm64/chrome-headless-shell';

function waitServer(port, ms = 30000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      http.get(`http://127.0.0.1:${port}`, r => { r.resume(); resolve(); })
        .on('error', () => Date.now() - start > ms ? reject(new Error('timeout')) : setTimeout(check, 500));
    };
    check();
  });
}

async function testScale(label, count) {
  const browser = await chromium.launch({ headless: true, executablePath: EXEC_PATH });
  const page = await browser.newContext({ viewport: { width: 1280, height: 720 } }).then(c => c.newPage());

  const result = { label, count, timestamp: new Date().toISOString() };

  try {
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    // Create a test table with the specified data count
    // Fix: pass count directly as argument to evaluate
    await page.evaluate((n) => {
      // Access the first table's VM and reconfigure for large virtual scroll
      const vm = document.querySelector('.boost-table')?.__vue__;
      if (!vm) return 'no-vm';
      
      // Generate data
      const data = Object.freeze(
        Array.from({ length: n }, (_, i) => Object.freeze({
          id: i,
          name: `记录_${String(i + 1).padStart(8, '0')}`,
          type: ['A', 'B', 'C'][i % 3],
          amount: Math.round(Math.random() * 100000),
          status: ['启用', '停用'][i % 2],
          createTime: '2026-08-01',
        }))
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
    }, count);
    console.log('  Data generated, waiting for render...');

    // Wait for virtual scroll to render
    await page.waitForTimeout(3000);

    // Measure: DOM node count
    result.domNodes = await page.evaluate(() => {
      return document.querySelector('.boost-table-scroll-container')?.querySelectorAll('*').length || 0;
    });

    // Measure: initial memory
    const memBefore = await page.evaluate(() => {
      return performance.memory ? performance.memory.usedJSHeapSize : 0;
    });

    // Scroll test: 100 rapid scrolls
    const scrollSamples = [];
    for (let i = 0; i < 100; i++) {
      const target = Math.floor((i / 100) * count * 36);
      const t0 = Date.now();
      await page.evaluate((top) => {
        const c = document.querySelector('.boost-table-scroll-container');
        if (c) c.scrollTop = top;
      }, target);
      scrollSamples.push(Date.now() - t0);
      await page.waitForTimeout(10);
    }

    result.scrollP50 = percentile(scrollSamples, 50);
    result.scrollP95 = percentile(scrollSamples, 95);
    result.scrollMax = Math.max(...scrollSamples);

    // Measure: memory after scroll
    await page.waitForTimeout(1000);
    const memAfter = await page.evaluate(() => {
      return performance.memory ? performance.memory.usedJSHeapSize : 0;
    });

    result.memBeforeMB = memBefore ? (memBefore / 1024 / 1024).toFixed(1) : 'N/A';
    result.memAfterMB = memAfter ? (memAfter / 1024 / 1024).toFixed(1) : 'N/A';
    result.memDeltaMB = memBefore && memAfter ? ((memAfter - memBefore) / 1024 / 1024).toFixed(1) : 'N/A';

    // Final DOM count after scrolling
    result.domNodesAfter = await page.evaluate(() => {
      return document.querySelector('.boost-table-scroll-container')?.querySelectorAll('*').length || 0;
    });

    // Check: blank frames (rough check — did any row disappear during rapid scroll?)
    result.hasRowsAfterScroll = await page.evaluate(() => {
      return document.querySelectorAll('.boost-table-row').length > 0;
    });

    // Check selection works after scroll
    await page.evaluate(() => {
      const vm = document.querySelector('.boost-table')?.__vue__;
      const total = vm?.dataSource?.length || 0;
      if (vm && total > 0) vm.setSelectedRowKeys([0, Math.floor(total / 2), total - 1]);
    });
    await page.waitForTimeout(300);
    result.selectionAfterScroll = await page.evaluate(() => {
      return document.querySelector('.boost-table')?.__vue__?.getSelectedRows()?.length || 0;
    });

    // Compute threshold assessment
    result.domNodesOk = result.domNodesAfter < 500;
    result.blankFree = result.hasRowsAfterScroll;
    result.selectionOk = result.selectionAfterScroll === 3;

    console.log(`  ${label} (${count.toLocaleString()} 行):`);
    console.log(`    DOM节点: ${result.domNodes} → ${result.domNodesAfter} (阈值<500: ${result.domNodesOk ? '✅' : '❌'})`);
    console.log(`    滚动 p50/p95/max: ${result.scrollP50}/${result.scrollP95}/${result.scrollMax}ms`);
    console.log(`    内存前后: ${result.memBeforeMB}MB → ${result.memAfterMB}MB (Δ${result.memDeltaMB}MB)`);
    console.log(`    无白屏: ${result.blankFree ? '✅' : '❌'}  选择保持: ${result.selectionOk ? '✅' : '❌'}`);

  } catch (err) {
    console.error(`  ${label} ERROR:`, err.message);
    result.error = err.message;
  } finally {
    await browser.close();
  }

  return result;
}

function percentile(arr, p) {
  if (!arr.length) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)];
}

async function main() {
  console.log('=== 大数据量虚拟滚动性能压测 ===\n');

  const server = spawn('npx', ['vite', '--port', String(DEV_PORT), '--strictPort', '--host', '127.0.0.1'], {
    cwd: PROJECT_DIR, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env },
  });
  await waitServer(DEV_PORT);
  console.log('Dev server ready\n');

  const results = [];

  for (const [label, count] of [['50K', 50000], ['100K', 100000], ['200K', 200000]]) {
    results.push(await testScale(label, count));
  }

  server.kill('SIGTERM');

  // Summary
  console.log('\n========================================');
  console.log('        大数据量压测总结');
  console.log('========================================');
  console.log('| 规模 | DOM | 滚动p95 | 内存Δ | 白屏 | 选择 |');
  console.log('|------|-----|---------|-------|------|------|');
  for (const r of results) {
    console.log(`| ${r.label} | ${r.domNodesAfter || '?'} | ${r.scrollP95 || '?'}ms | ${r.memDeltaMB || '?'}MB | ${r.blankFree ? '✅' : '❌'} | ${r.selectionOk ? '✅' : '❌'} |`);
  }

  // Save report
  const reportPath = path.join(PROJECT_DIR, 'large-data-perf-report.json');
  fs.writeFileSync(reportPath, JSON.stringify({
    timestamp: new Date().toISOString(),
    results,
  }, null, 2));
  console.log(`\n报告: ${reportPath}`);
}

main().catch(console.error);

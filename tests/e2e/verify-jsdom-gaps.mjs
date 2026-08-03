import { chromium } from 'playwright';
import { spawn } from 'child_process';
import http from 'http';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_DIR = path.resolve(__dirname, '../..');
const DEV_PORT = 5197;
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

let p = 0, f = 0;
function ok(label, cond) { if (cond) { p++; console.log('  ✅ ' + label); } else { f++; console.log('  ❌ ' + label); } }

async function main() {
  console.log('=== Playwright E2E — jsdom 受限用例验证 ===\n');

  const srv = spawn('npx', ['vite', '--port', String(DEV_PORT), '--strictPort', '--host', '127.0.0.1'], {
    cwd: PROJECT_DIR, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env },
  });
  await waitServer(DEV_PORT);

  const br = await chromium.launch({ headless: true, executablePath: EXEC_PATH });
  const pg = await br.newContext({ viewport: { width: 1280, height: 720 } }).then(c => c.newPage());

  try {
    await pg.goto(`${BASE}/e2e-fixture.html`, { waitUntil: 'networkidle' });
    await pg.waitForTimeout(2000);

    // Test 1: showHeader
    console.log('--- Test 1: showHeader ---');
    let hasThead = await pg.evaluate(() => {
      const t1 = document.querySelector('#t1');
      return !!t1?.querySelector('thead');
    });
    ok('showHeader=true → thead 存在', hasThead);

    await pg.evaluate(() => {
      const app = document.querySelector('#app').__vue__;
      app.sh = false;
    });
    await pg.waitForTimeout(500);
    hasThead = await pg.evaluate(() => {
      const t1 = document.querySelector('#t1');
      return !!t1?.querySelector('thead');
    });
    ok('showHeader=false → thead 移除', !hasThead);

    // Test 2: selectedRowKeys
    console.log('\n--- Test 2: selectedRowKeys ---');
    const sel = await pg.evaluate(() => {
      const vm = document.querySelector('#t2 .boost-table')?.__vue__;
      const rows = vm?.getSelectedRows?.() || [];
      const cbs = document.querySelectorAll('#t2 input[type="checkbox"]');
      let chk = 0;
      cbs.forEach((cb, i) => { if (i > 0 && cb.checked) chk++; });
      return { cnt: rows.length, k0: rows[0]?.key, domChk: chk };
    });
    ok('getSelectedRows() = 3', sel.cnt === 3);
    ok('rows[0].key = 0', sel.k0 === 0);
    ok('DOM checked = 3', sel.domChk === 3);

    // Test 3: getCheckboxProps
    console.log('\n--- Test 3: getCheckboxProps ---');
    const dis = await pg.evaluate(() => {
      const cbs = document.querySelectorAll('#t3 input[type="checkbox"]');
      return { r0: cbs[1]?.disabled ?? 'no', r1: cbs[2]?.disabled ?? 'no' };
    });
    ok('key=0 → disabled=true', dis.r0 === true);
    ok('key=1 → disabled=false', dis.r1 === false);

    // Test 4: change 事件
    console.log('\n--- Test 4: change 事件 ---');
    // BoostPagination 使用 boost-pagination__next (BEM 命名)
    const nextBtn = pg.locator('#t4 .boost-pagination__next');
    const btnCount = await nextBtn.count();
    console.log('  NextBtn count:', btnCount);
    if (btnCount > 0) {
      await nextBtn.first().click().catch(() => {});
      await pg.waitForTimeout(800);
    }
    // 验证翻页后 currentPage 变化
    const afterPg = await pg.evaluate(() => {
      const vm = document.querySelector('#t4 .boost-table')?.__vue__;
      return {
        currentPage: vm?.currentPage,
        firstRowName: vm?.displayData?.[0]?.name,
      };
    });
    console.log('  After click:', JSON.stringify(afterPg));
    // 从 Vue data 读取 chAct（DOM textContent 可能有渲染延迟）
    const act = await pg.evaluate(() => {
      const app = document.querySelector('#app').__vue__;
      return app?.chAct || document.querySelector('#ch-act')?.textContent || '';
    });
    ok('翻页后 currentPage=2', afterPg.currentPage === 2);
    ok('翻页后首行=Item 11', afterPg.firstRowName === 'Item 11');
    ok('change 事件触发 (chAct=paginate)', act === 'paginate');

  } catch (err) {
    console.error('ERROR:', err.message);
    f++;
  } finally {
    await br.close();
    srv.kill('SIGTERM');
  }

  console.log(`\n========================================`);
  console.log(`结果: ${p} passed, ${f} failed`);
  console.log(`========================================`);
  process.exitCode = f > 0 ? 1 : 0;
}

main();

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('qiankun 生命周期入口', () => {
  beforeEach(() => {
    vi.resetModules();
    window.__POWERED_BY_QIANKUN__ = true;
    document.body.innerHTML = '<div id="micro-container"><div id="app"></div></div>';
  });

  afterEach(() => {
    delete window.__POWERED_BY_QIANKUN__;
    document.body.innerHTML = '';
  });

  it('在宿主容器内挂载，并在 unmount 时完整清理', async () => {
    const entry = await import('../../src/main.js');
    const container = document.querySelector('#micro-container');

    expect(typeof entry.bootstrap).toBe('function');
    expect(typeof entry.mount).toBe('function');
    expect(typeof entry.unmount).toBe('function');

    await entry.bootstrap();
    await entry.mount({ container });

    // 检查稳定的当前组件选择器，不绑定演示标题文字
    expect(container.querySelector('.boost-table')).not.toBeNull();

    await entry.unmount();

    expect(container.querySelector('.boost-table')).toBeNull();
    expect(container.querySelector('#app').innerHTML).toBe('');
  });
});

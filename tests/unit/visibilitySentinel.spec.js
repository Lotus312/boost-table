import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createVisibilitySentinel } from '../../src/utils/visibilitySentinel';

// Mock ResizeObserver
class MockResizeObserver {
  constructor(callback) {
    this.callback = callback;
    this.elements = [];
    MockResizeObserver.instances.push(this);
  }
  observe(el) {
    this.elements.push(el);
  }
  unobserve(el) {
    this.elements = this.elements.filter((e) => e !== el);
  }
  disconnect() {
    this.elements = [];
  }
  // 测试辅助：模拟尺寸变化
  trigger(entry) {
    this.callback([entry]);
  }
}
MockResizeObserver.instances = [];

describe('createVisibilitySentinel', () => {
  let originalResizeObserver;

  beforeEach(() => {
    originalResizeObserver = global.ResizeObserver;
    MockResizeObserver.instances = [];
    global.ResizeObserver = MockResizeObserver;
  });

  afterEach(() => {
    global.ResizeObserver = originalResizeObserver;
  });

  it('创建后返回 observe / disconnect 方法', () => {
    const sentinel = createVisibilitySentinel({
      onVisible: () => {},
      onHidden: () => {},
    });
    expect(typeof sentinel.observe).toBe('function');
    expect(typeof sentinel.disconnect).toBe('function');
  });

  it('尺寸从非 0 变为 0 时触发 onHidden', () => {
    const onHidden = vi.fn();
    const sentinel = createVisibilitySentinel({ onHidden });
    const el = document.createElement('div');
    sentinel.observe(el);

    const observer = MockResizeObserver.instances[0];
    observer.trigger({
      target: el,
      contentRect: { width: 0, height: 0 },
    });

    expect(onHidden).toHaveBeenCalledTimes(1);
  });

  it('尺寸从 0 变为非 0 时触发 onVisible', () => {
    const onVisible = vi.fn();
    const sentinel = createVisibilitySentinel({ onVisible });
    const el = document.createElement('div');
    sentinel.observe(el);

    const observer = MockResizeObserver.instances[0];

    // 先隐藏
    observer.trigger({ target: el, contentRect: { width: 0, height: 0 } });
    expect(onVisible).not.toHaveBeenCalled();

    // 再显示
    observer.trigger({ target: el, contentRect: { width: 400, height: 300 } });
    expect(onVisible).toHaveBeenCalledTimes(1);
  });

  it('尺寸非 0 之间变化不触发回调', () => {
    const onVisible = vi.fn();
    const onHidden = vi.fn();
    const sentinel = createVisibilitySentinel({ onVisible, onHidden });
    const el = document.createElement('div');
    sentinel.observe(el);

    const observer = MockResizeObserver.instances[0];
    observer.trigger({ target: el, contentRect: { width: 400, height: 300 } });
    observer.trigger({ target: el, contentRect: { width: 500, height: 200 } });

    expect(onVisible).not.toHaveBeenCalled();
    expect(onHidden).not.toHaveBeenCalled();
  });

  it('连续隐藏只触发一次 onHidden', () => {
    const onHidden = vi.fn();
    const sentinel = createVisibilitySentinel({ onHidden });
    const el = document.createElement('div');
    sentinel.observe(el);

    const observer = MockResizeObserver.instances[0];
    observer.trigger({ target: el, contentRect: { width: 0, height: 0 } });
    observer.trigger({ target: el, contentRect: { width: 0, height: 0 } });

    expect(onHidden).toHaveBeenCalledTimes(1);
  });

  it('disconnect 后不再触发回调', () => {
    const onHidden = vi.fn();
    const sentinel = createVisibilitySentinel({ onHidden });
    const el = document.createElement('div');
    sentinel.observe(el);

    sentinel.disconnect();

    const observer = MockResizeObserver.instances[0];
    observer.trigger({ target: el, contentRect: { width: 0, height: 0 } });

    expect(onHidden).not.toHaveBeenCalled();
  });

  it('isHidden 返回当前可见状态', () => {
    const sentinel = createVisibilitySentinel({
      onVisible: () => {},
      onHidden: () => {},
    });
    const el = document.createElement('div');
    sentinel.observe(el);

    expect(sentinel.isHidden()).toBe(false);

    const observer = MockResizeObserver.instances[0];
    observer.trigger({ target: el, contentRect: { width: 0, height: 0 } });
    expect(sentinel.isHidden()).toBe(true);

    observer.trigger({ target: el, contentRect: { width: 400, height: 300 } });
    expect(sentinel.isHidden()).toBe(false);
  });
});

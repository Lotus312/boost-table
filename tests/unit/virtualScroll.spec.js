import { describe, it, expect } from 'vitest';
import { computeVisibleRange } from '../../src/utils/virtualScroll';

describe('computeVisibleRange', () => {
  // 基础参数：10000 行，行高 36，容器高 400，overscan 5
  const baseOpts = {
    total: 10000,
    rowHeight: 36,
    viewportHeight: 400,
    overscan: 5,
  };

  it('scrollTop=0 时，startIndex=0，endIndex 为可见行数+overscan', () => {
    const range = computeVisibleRange({ ...baseOpts, scrollTop: 0 });
    expect(range.startIndex).toBe(0);
    // 可见行数 = ceil(400/36) = 12，加 overscan 上下各 5 = 22
    // endIndex 是 exclusive 上界
    expect(range.endIndex).toBe(17); // 12 可见 + 5 下缓冲，上缓冲 0（已在顶部）
  });

  it('scrollTop=360 时，startIndex 上移到第 10 行附近，减去 overscan 上缓冲', () => {
    const range = computeVisibleRange({ ...baseOpts, scrollTop: 360 });
    // 360 / 36 = 10，startIndex = 10 - 5(overscan) = 5
    expect(range.startIndex).toBe(5);
    // endIndex = 10 + 12(可见) + 5(overscan) = 27
    expect(range.endIndex).toBe(27);
  });

  it('startIndex 不会小于 0', () => {
    const range = computeVisibleRange({ ...baseOpts, scrollTop: 36 });
    // 36/36=1, 1-5=-4, clamp 到 0
    expect(range.startIndex).toBe(0);
  });

  it('endIndex 不会超过 total', () => {
    const range = computeVisibleRange({
      ...baseOpts,
      scrollTop: (10000 - 1) * 36, // 滚动到底部
    });
    expect(range.endIndex).toBeLessThanOrEqual(10000);
  });

  it('返回 offsetY（占位层 padding-top）和 totalHeight（总撑高）', () => {
    const range = computeVisibleRange({ ...baseOpts, scrollTop: 720 });
    // 720/36=20, startIndex=20-5=15, offsetY=15*36=540
    expect(range.offsetY).toBe(540);
    expect(range.totalHeight).toBe(10000 * 36); // 360000
  });

  it('scrollTop 超过总高度时 clamp 到底部', () => {
    const range = computeVisibleRange({
      ...baseOpts,
      scrollTop: 999999,
    });
    expect(range.endIndex).toBe(10000);
    expect(range.startIndex).toBe(10000 - 17); // 底部可见行 + overscan
  });

  it('total 小于可见行数时返回全部行', () => {
    const range = computeVisibleRange({
      total: 5,
      rowHeight: 36,
      viewportHeight: 400,
      overscan: 5,
      scrollTop: 0,
    });
    expect(range.startIndex).toBe(0);
    expect(range.endIndex).toBe(5);
  });

  it('overscan=0 时只返回可见行', () => {
    const range = computeVisibleRange({
      ...baseOpts,
      scrollTop: 360,
      overscan: 0,
    });
    // 360/36=10, 可见 12 行
    expect(range.startIndex).toBe(10);
    expect(range.endIndex).toBe(22); // 10 + 12
  });
});

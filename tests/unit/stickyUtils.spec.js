import { describe, it, expect } from 'vitest';
import { computeStickyOffsets } from '../../src/utils/stickyUtils';

describe('computeStickyOffsets', () => {
  it('无固定列时返回空 offset 对象', () => {
    const columns = [
      { dataIndex: 'a', width: 100 },
      { dataIndex: 'b', width: 200 },
    ];
    const result = computeStickyOffsets(columns);
    expect(result.leftOffsets).toEqual([0, 0]);
    expect(result.rightOffsets).toEqual([0, 0]);
  });

  it('单个左固定列 offset 为 0（无前序左固定列）', () => {
    const columns = [
      { dataIndex: 'a', width: 100, fixed: 'left' },
      { dataIndex: 'b', width: 200 },
    ];
    const result = computeStickyOffsets(columns);
    expect(result.leftOffsets).toEqual([0, 0]);
  });

  it('两个左固定列，第二个 offset 为第一个的 width', () => {
    const columns = [
      { dataIndex: 'a', width: 100, fixed: 'left' },
      { dataIndex: 'b', width: 200, fixed: 'left' },
      { dataIndex: 'c', width: 300 },
    ];
    const result = computeStickyOffsets(columns);
    expect(result.leftOffsets[0]).toBe(0);
    expect(result.leftOffsets[1]).toBe(100);
    expect(result.leftOffsets[2]).toBe(0);
  });

  it('三个左固定列，offset 依次累加', () => {
    const columns = [
      { dataIndex: 'a', width: 100, fixed: 'left' },
      { dataIndex: 'b', width: 200, fixed: 'left' },
      { dataIndex: 'c', width: 50, fixed: 'left' },
      { dataIndex: 'd', width: 300 },
    ];
    const result = computeStickyOffsets(columns);
    expect(result.leftOffsets[0]).toBe(0);
    expect(result.leftOffsets[1]).toBe(100);
    expect(result.leftOffsets[2]).toBe(300); // 100 + 200
    expect(result.leftOffsets[3]).toBe(0);
  });

  it('单个右固定列 offset 为自身 width（从右往左算）', () => {
    const columns = [
      { dataIndex: 'a', width: 100 },
      { dataIndex: 'b', width: 200, fixed: 'right' },
    ];
    const result = computeStickyOffsets(columns);
    expect(result.rightOffsets[0]).toBe(0);
    expect(result.rightOffsets[1]).toBe(0); // 最右边的列，offset=0
  });

  it('两个右固定列，靠左的 offset 为右边列的 width', () => {
    const columns = [
      { dataIndex: 'a', width: 100 },
      { dataIndex: 'b', width: 200, fixed: 'right' },
      { dataIndex: 'c', width: 80, fixed: 'right' },
    ];
    const result = computeStickyOffsets(columns);
    expect(result.rightOffsets[0]).toBe(0);
    // c 是最右，offset=0；b 在 c 左边，offset=c.width=80
    expect(result.rightOffsets[1]).toBe(80);
    expect(result.rightOffsets[2]).toBe(0);
  });

  it('同时有左右固定列时独立计算', () => {
    const columns = [
      { dataIndex: 'a', width: 100, fixed: 'left' },
      { dataIndex: 'b', width: 200, fixed: 'left' },
      { dataIndex: 'c', width: 300 },
      { dataIndex: 'd', width: 150, fixed: 'right' },
      { dataIndex: 'e', width: 80, fixed: 'right' },
    ];
    const result = computeStickyOffsets(columns);
    expect(result.leftOffsets[0]).toBe(0);
    expect(result.leftOffsets[1]).toBe(100);
    expect(result.leftOffsets[2]).toBe(0);
    expect(result.rightOffsets[3]).toBe(80); // d 在 e 左边，offset=e.width
    expect(result.rightOffsets[4]).toBe(0);
  });

  it('选择列作为左固定列参与 offset 计算', () => {
    const columns = [
      { dataIndex: 'a', width: 48, fixed: 'left' }, // 选择列
      { dataIndex: 'b', width: 200, fixed: 'left' },
      { dataIndex: 'c', width: 300 },
    ];
    const result = computeStickyOffsets(columns);
    expect(result.leftOffsets[0]).toBe(0);
    expect(result.leftOffsets[1]).toBe(48);
    expect(result.leftOffsets[2]).toBe(0);
  });
});

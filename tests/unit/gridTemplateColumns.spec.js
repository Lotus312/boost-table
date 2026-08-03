import { describe, it, expect, vi, beforeEach } from 'vitest';
import { buildGridTemplate, validateColumnsForVirtual } from '../../src/utils/gridTemplateColumns';

describe('buildGridTemplate', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  it('所有列都有 width 时，返回拼接的 grid-template-columns 字符串', () => {
    const columns = [
      { dataIndex: 'name', width: 120 },
      { dataIndex: 'age', width: 100 },
      { dataIndex: 'address', width: 300 },
    ];
    const result = buildGridTemplate(columns);
    expect(result).toBe('120px 100px 300px');
  });

  it('包含选择列时，选择列宽度参与拼接', () => {
    const columns = [
      { dataIndex: 'name', width: 120 },
      { dataIndex: 'age', width: 100 },
    ];
    const selectionWidth = 48;
    const result = buildGridTemplate(columns, { selectionColumnWidth: selectionWidth });
    expect(result).toBe('48px 120px 100px');
  });

  it('选择列未指定宽度时使用默认 48px', () => {
    const columns = [{ dataIndex: 'name', width: 120 }];
    const result = buildGridTemplate(columns, { selectionColumnWidth: undefined });
    expect(result).toBe('48px 120px');
  });

  it('宽屏时由右固定列前的最后一个滚动列吸收多余宽度', () => {
    const columns = [
      { dataIndex: 'name', width: 180, fixed: 'left' },
      { dataIndex: 'status', width: 100 },
      { dataIndex: 'createdAt', width: 180 },
      { dataIndex: 'action', width: 120, fixed: 'right' },
    ];
    const result = buildGridTemplate(columns, {
      selectionColumnWidth: 48,
      fillBeforeFixedRight: true,
    });
    expect(result).toBe('48px 180px 100px minmax(180px, 1fr) 120px');
  });
});

describe('validateColumnsForVirtual', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  it('所有列都有 width 时返回 true', () => {
    const columns = [
      { dataIndex: 'name', width: 120 },
      { dataIndex: 'age', width: 100 },
    ];
    expect(validateColumnsForVirtual(columns)).toBe(true);
    expect(console.warn).not.toHaveBeenCalled();
  });

  it('存在无 width 的列时返回 false 并输出警告', () => {
    const columns = [
      { dataIndex: 'name', width: 120 },
      { dataIndex: 'age' },
      { dataIndex: 'address', width: 300 },
    ];
    expect(validateColumnsForVirtual(columns)).toBe(false);
    expect(console.warn).toHaveBeenCalledWith(
      expect.stringContaining('虚拟模式要求所有列必须设置 width'),
      expect.anything()
    );
  });

  it('空数组返回 true（无列需要校验）', () => {
    expect(validateColumnsForVirtual([])).toBe(true);
  });
});

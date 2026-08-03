import { describe, expect, it } from 'vitest';
import {
  isColumnFixedLeft,
  isColumnFixedRight,
  isColumnFixed,
  getColumnKey,
  formatColumnWidth,
  buildColumnBaseStyle,
  getFixedClass,
} from '../../src/utils/columnUtils';

describe('columnUtils', () => {
  // ============ 列固定判断 ============
  describe('isColumnFixedLeft', () => {
    it('fixed="left" → true', () => {
      expect(isColumnFixedLeft({ fixed: 'left' })).toBe(true);
    });
    it('fixed=true → true', () => {
      expect(isColumnFixedLeft({ fixed: true })).toBe(true);
    });
    it('fixed="right" → false', () => {
      expect(isColumnFixedLeft({ fixed: 'right' })).toBe(false);
    });
    it('fixed 未设置 → false', () => {
      expect(isColumnFixedLeft({})).toBe(false);
    });
    it('fixed=false → false', () => {
      expect(isColumnFixedLeft({ fixed: false })).toBe(false);
    });
  });

  describe('isColumnFixedRight', () => {
    it('fixed="right" → true', () => {
      expect(isColumnFixedRight({ fixed: 'right' })).toBe(true);
    });
    it('fixed="left" → false', () => {
      expect(isColumnFixedRight({ fixed: 'left' })).toBe(false);
    });
    it('fixed=true → false', () => {
      expect(isColumnFixedRight({ fixed: true })).toBe(false);
    });
  });

  describe('isColumnFixed', () => {
    it('fixed="left" → true', () => {
      expect(isColumnFixed({ fixed: 'left' })).toBe(true);
    });
    it('fixed=true → true', () => {
      expect(isColumnFixed({ fixed: true })).toBe(true);
    });
    it('fixed="right" → true', () => {
      expect(isColumnFixed({ fixed: 'right' })).toBe(true);
    });
    it('未设置 → false', () => {
      expect(isColumnFixed({})).toBe(false);
    });
  });

  // ============ 列 key 提取 ============
  describe('getColumnKey', () => {
    it('有 key → 返回 key', () => {
      expect(getColumnKey({ key: 'col1', dataIndex: 'name' })).toBe('col1');
    });
    it('无 key 有 dataIndex → 返回 dataIndex', () => {
      expect(getColumnKey({ dataIndex: 'name' })).toBe('name');
    });
    it('都无 → 返回 undefined', () => {
      expect(getColumnKey({})).toBeUndefined();
    });
  });

  // ============ 列宽格式化 ============
  describe('formatColumnWidth', () => {
    it('数字 → 加 px', () => {
      expect(formatColumnWidth(100)).toBe('100px');
    });
    it('字符串 → 原样返回', () => {
      expect(formatColumnWidth('100px')).toBe('100px');
    });
    it('百分比字符串 → 原样返回', () => {
      expect(formatColumnWidth('50%')).toBe('50%');
    });
    it('null → undefined', () => {
      expect(formatColumnWidth(null)).toBeUndefined();
    });
    it('undefined → undefined', () => {
      expect(formatColumnWidth(undefined)).toBeUndefined();
    });
  });

  // ============ 列基础样式（宽度 + 对齐）============
  describe('buildColumnBaseStyle', () => {
    it('有 width 数字 → 转为 px', () => {
      expect(buildColumnBaseStyle({ width: 100 })).toEqual({ width: '100px' });
    });
    it('有 width 字符串 → 原样', () => {
      expect(buildColumnBaseStyle({ width: '200px' })).toEqual({ width: '200px' });
    });
    it('有 align → 设置 textAlign', () => {
      expect(buildColumnBaseStyle({ align: 'center' })).toEqual({ textAlign: 'center' });
    });
    it('width + align', () => {
      expect(buildColumnBaseStyle({ width: 100, align: 'right' })).toEqual({
        width: '100px',
        textAlign: 'right',
      });
    });
    it('都无 → 空对象', () => {
      expect(buildColumnBaseStyle({})).toEqual({});
    });
  });

  // ============ 固定列 class ============
  describe('getFixedClass', () => {
    it('fixed="left" → boost-table-cell--fixed-left', () => {
      expect(getFixedClass({ fixed: 'left' })).toBe('boost-table-cell--fixed-left');
    });
    it('fixed=true → boost-table-cell--fixed-left', () => {
      expect(getFixedClass({ fixed: true })).toBe('boost-table-cell--fixed-left');
    });
    it('fixed="right" → boost-table-cell--fixed-right', () => {
      expect(getFixedClass({ fixed: 'right' })).toBe('boost-table-cell--fixed-right');
    });
    it('未设置 → 空字符串', () => {
      expect(getFixedClass({})).toBe('');
    });
  });
});

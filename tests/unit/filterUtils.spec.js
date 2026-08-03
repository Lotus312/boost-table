import { describe, it, expect } from 'vitest';
import {
  getDefaultFilters,
  isFilterControlled,
  applyFilters,
  hasFilterDropdown,
  buildFilterPayload,
  flattenFilters,
} from '../../src/utils/filterUtils';

describe('filterUtils', () => {
  // ============================================================
  // getDefaultFilters: 从 columns 提取初始筛选状态
  // ============================================================
  describe('getDefaultFilters', () => {
    it('有 filteredValue（受控）→ 提取', () => {
      const columns = [
        { dataIndex: 'name', filteredValue: ['boy'] },
      ];
      const result = getDefaultFilters(columns);
      expect(result).toEqual({ name: ['boy'] });
    });

    it('无 filteredValue，有 defaultFilteredValue → 使用', () => {
      const columns = [
        { dataIndex: 'name', defaultFilteredValue: ['boy', 'girl'] },
      ];
      const result = getDefaultFilters(columns);
      expect(result).toEqual({ name: ['boy', 'girl'] });
    });

    it('filteredValue 优先于 defaultFilteredValue', () => {
      const columns = [
        {
          dataIndex: 'name',
          filteredValue: ['boy'],
          defaultFilteredValue: ['girl'],
        },
      ];
      const result = getDefaultFilters(columns);
      expect(result).toEqual({ name: ['boy'] });
    });

    it('多列筛选合并', () => {
      const columns = [
        { dataIndex: 'name', filteredValue: ['boy'] },
        { dataIndex: 'age', filteredValue: ['20'] },
      ];
      const result = getDefaultFilters(columns);
      expect(result).toEqual({ name: ['boy'], age: ['20'] });
    });

    it('无筛选列 → 空对象', () => {
      const columns = [{ dataIndex: 'name' }];
      const result = getDefaultFilters(columns);
      expect(result).toEqual({});
    });
  });

  // ============================================================
  // isFilterControlled: 判断是否受控
  // ============================================================
  describe('isFilterControlled', () => {
    it('有 filteredValue 的列 → 受控', () => {
      const columns = [{ dataIndex: 'name', filteredValue: ['boy'] }];
      expect(isFilterControlled(columns)).toBe(true);
    });

    it('无 filteredValue → 非受控', () => {
      const columns = [{ dataIndex: 'name', filters: [{ text: 'Boy', value: 'boy' }] }];
      expect(isFilterControlled(columns)).toBe(false);
    });

    it('空 columns → 非受控', () => {
      expect(isFilterControlled([])).toBe(false);
    });
  });

  // ============================================================
  // applyFilters: 对数据应用筛选
  // ============================================================
  describe('applyFilters', () => {
    const data = [
      { key: 0, name: 'Jack', age: 20 },
      { key: 1, name: 'Lucy', age: 22 },
      { key: 2, name: 'Tom', age: 20 },
      { key: 3, name: 'Jerry', age: 22 },
    ];

    const columns = [
      {
        dataIndex: 'name',
        onFilter: (value, record) => record.name.indexOf(value) !== -1,
      },
      {
        dataIndex: 'age',
        onFilter: (value, record) => record.age === Number(value),
      },
    ];

    it('无筛选 → 返回原数据', () => {
      const result = applyFilters(data, {}, columns);
      expect(result).toHaveLength(4);
    });

    it('单列单值筛选', () => {
      const filters = { name: ['Jack'] };
      const result = applyFilters(data, filters, columns);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Jack');
    });

    it('单列多值筛选（OR 逻辑）', () => {
      const filters = { name: ['Jack', 'Tom'] };
      const result = applyFilters(data, filters, columns);
      expect(result).toHaveLength(2);
    });

    it('多列筛选（AND 逻辑）', () => {
      const filters = { name: ['Jack', 'Tom'], age: ['20'] };
      const result = applyFilters(data, filters, columns);
      expect(result).toHaveLength(2);
      expect(result.every((r) => r.age === 20)).toBe(true);
    });

    it('空数组筛选值 → 跳过该列', () => {
      const filters = { name: [] };
      const result = applyFilters(data, filters, columns);
      expect(result).toHaveLength(4);
    });

    it('列无 onFilter → 跳过', () => {
      const cols = [{ dataIndex: 'name' }];
      const filters = { name: ['Jack'] };
      const result = applyFilters(data, filters, cols);
      expect(result).toHaveLength(4);
    });

    it('找不到列 → 跳过', () => {
      const filters = { nonexistent: ['value'] };
      const result = applyFilters(data, filters, columns);
      expect(result).toHaveLength(4);
    });

    it('使用 key 作为 columnKey 查找列', () => {
      const cols = [
        {
          key: 'name-key',
          dataIndex: 'name',
          onFilter: (value, record) => record.name === value,
        },
      ];
      const filters = { 'name-key': ['Jack'] };
      const result = applyFilters(data, filters, cols);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Jack');
    });
  });

  // ============================================================
  // hasFilterDropdown: 判断列是否有筛选
  // ============================================================
  describe('hasFilterDropdown', () => {
    it('有 filters 且非空 → true', () => {
      expect(hasFilterDropdown({ filters: [{ text: 'A', value: 'a' }] })).toBe(true);
    });

    it('有 filterDropdown → true', () => {
      expect(hasFilterDropdown({ filterDropdown: {} })).toBe(true);
    });

    it('空 filters → false', () => {
      expect(hasFilterDropdown({ filters: [] })).toBe(false);
    });

    it('无 filters 无 filterDropdown → false', () => {
      expect(hasFilterDropdown({ dataIndex: 'name' })).toBe(false);
    });
  });

  // ============================================================
  // buildFilterPayload: 构建 change 事件的 filters 参数
  // ============================================================
  describe('buildFilterPayload', () => {
    it('返回完整筛选状态（包含受控列）', () => {
      const columns = [
        { dataIndex: 'name', filteredValue: ['boy'] },
        { dataIndex: 'age' },
      ];
      const sFilters = { name: ['boy'], age: ['20'] };
      const result = buildFilterPayload(sFilters, columns);
      expect(result.name).toEqual(['boy']);
      expect(result.age).toEqual(['20']);
    });

    it('仅受控列时仍保留该列', () => {
      const columns = [
        { dataIndex: 'name', filteredValue: ['boy'] },
      ];
      const sFilters = { name: ['boy'] };
      const result = buildFilterPayload(sFilters, columns);
      expect(result).toEqual({ name: ['boy'] });
    });

    it('移除当前 columns 中已不存在的筛选键', () => {
      const columns = [{ dataIndex: 'name' }];
      const result = buildFilterPayload(
        { name: ['Jack'], removed: ['stale'] },
        columns,
      );
      expect(result).toEqual({ name: ['Jack'] });
    });

    it('空 filters → 空对象', () => {
      const result = buildFilterPayload({}, []);
      expect(result).toEqual({});
    });
  });

  // ============================================================
  // flattenFilters: 扁平化树形 filters（C 级支持）
  // ============================================================
  describe('flattenFilters', () => {
    it('扁平结构 → 原样返回', () => {
      const filters = [
        { text: 'Boy', value: 'boy' },
        { text: 'Girl', value: 'girl' },
      ];
      const result = flattenFilters(filters);
      expect(result).toHaveLength(2);
      expect(result.map((f) => f.value)).toEqual(['boy', 'girl']);
    });

    it('树形结构 → 扁平化（含子项）', () => {
      const filters = [
        { text: 'Title', value: 'title', children: [
          { text: 'Designer', value: 'designer' },
          { text: 'Coder', value: 'coder' },
        ] },
        { text: 'Boy', value: 'boy' },
      ];
      const result = flattenFilters(filters);
      expect(result).toHaveLength(4);
      expect(result.map((f) => f.value)).toEqual(['title', 'designer', 'coder', 'boy']);
    });

    it('深层嵌套 → 递归扁平化', () => {
      const filters = [
        { text: 'A', value: 'a', children: [
          { text: 'B', value: 'b', children: [
            { text: 'C', value: 'c' },
          ] },
        ] },
      ];
      const result = flattenFilters(filters);
      expect(result).toHaveLength(3);
      expect(result.map((f) => f.value)).toEqual(['a', 'b', 'c']);
    });

    it('空数组 → 空数组', () => {
      expect(flattenFilters([])).toEqual([]);
    });

    it('null/undefined → 空数组', () => {
      expect(flattenFilters(null)).toEqual([]);
      expect(flattenFilters(undefined)).toEqual([]);
    });
  });
});

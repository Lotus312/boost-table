import { describe, it, expect } from 'vitest';
import {
  toggleSortOrder,
  getSortStateFromColumns,
  getDefaultSortOrder,
  isSortControlled,
  createSorterFn,
  buildSorterPayload,
} from '../../src/utils/sortUtils';

describe('sortUtils', () => {
  // ============================================================
  // toggleSortOrder: 排序状态循环
  // ============================================================
  describe('toggleSortOrder', () => {
    it('无当前排序 → 取 sortDirections[0]', () => {
      const column = { dataIndex: 'name', sorter: () => 0 };
      const result = toggleSortOrder({
        column,
        currentSortColumn: null,
        currentSortOrder: undefined,
        sortDirections: ['ascend', 'descend'],
      });
      expect(result.sortOrder).toBe('ascend');
      expect(result.sortColumn).toBe(column);
    });

    it('ascend → descend（默认 sortDirections）', () => {
      const column = { dataIndex: 'name', sorter: () => 0 };
      const result = toggleSortOrder({
        column,
        currentSortColumn: column,
        currentSortOrder: 'ascend',
        sortDirections: ['ascend', 'descend'],
      });
      expect(result.sortOrder).toBe('descend');
      expect(result.sortColumn).toBe(column);
    });

    it('列对象重建但 key 相同时仍按同一列继续切换', () => {
      const currentColumn = { key: 'name', dataIndex: 'name', sorter: () => 0 };
      const nextColumn = { key: 'name', dataIndex: 'name', sorter: () => 0 };
      const result = toggleSortOrder({
        column: nextColumn,
        currentSortColumn: currentColumn,
        currentSortOrder: 'ascend',
        sortDirections: ['ascend', 'descend'],
      });
      expect(result.sortOrder).toBe('descend');
      expect(result.sortColumn).toBe(nextColumn);
    });

    it('descend → undefined（取消排序，默认 sortDirections）', () => {
      const column = { dataIndex: 'name', sorter: () => 0 };
      const result = toggleSortOrder({
        column,
        currentSortColumn: column,
        currentSortOrder: 'descend',
        sortDirections: ['ascend', 'descend'],
      });
      expect(result.sortOrder).toBeUndefined();
      expect(result.sortColumn).toBeNull();
    });

    it('切换到另一列时丢弃 sortOrder，取 sortDirections[0]', () => {
      const colA = { dataIndex: 'name', sorter: () => 0 };
      const colB = { dataIndex: 'age', sorter: () => 0 };
      const result = toggleSortOrder({
        column: colB,
        currentSortColumn: colA,
        currentSortOrder: 'descend',
        sortDirections: ['ascend', 'descend'],
      });
      expect(result.sortOrder).toBe('ascend');
      expect(result.sortColumn).toBe(colB);
    });

    it('自定义 sortDirections: ["descend","ascend"] → descend 先', () => {
      const column = { dataIndex: 'name', sorter: () => 0 };
      const result = toggleSortOrder({
        column,
        currentSortColumn: null,
        currentSortOrder: undefined,
        sortDirections: ['descend', 'ascend'],
      });
      expect(result.sortOrder).toBe('descend');
    });

    it('使用 column 自定义 sortDirections 覆盖全局', () => {
      const column = {
        dataIndex: 'name',
        sorter: () => 0,
        sortDirections: ['descend'],
      };
      const result = toggleSortOrder({
        column,
        currentSortColumn: null,
        currentSortOrder: undefined,
        sortDirections: ['ascend', 'descend'],
      });
      expect(result.sortOrder).toBe('descend');
    });

    it('空 sortDirections → 不排序', () => {
      const column = { dataIndex: 'name', sorter: () => 0 };
      const result = toggleSortOrder({
        column,
        currentSortColumn: null,
        currentSortOrder: undefined,
        sortDirections: [],
      });
      expect(result.sortOrder).toBeUndefined();
      expect(result.sortColumn).toBeNull();
    });
  });

  // ============================================================
  // getSortStateFromColumns: 从 columns 提取受控排序状态
  // ============================================================
  describe('getSortStateFromColumns', () => {
    it('无排序列 → null 状态', () => {
      const columns = [{ dataIndex: 'name' }, { dataIndex: 'age' }];
      const result = getSortStateFromColumns(columns);
      expect(result.sortColumn).toBeNull();
      expect(result.sortOrder).toBeNull();
    });

    it('找到第一个 sortOrder 列', () => {
      const columns = [
        { dataIndex: 'name', sorter: () => 0, sortOrder: 'ascend' },
        { dataIndex: 'age', sorter: () => 0, sortOrder: 'descend' },
      ];
      const result = getSortStateFromColumns(columns);
      expect(result.sortColumn).toBe(columns[0]);
      expect(result.sortOrder).toBe('ascend');
    });

    it('sortOrder 为 undefined 的列被跳过', () => {
      const columns = [
        { dataIndex: 'name', sorter: () => 0, sortOrder: undefined },
        { dataIndex: 'age', sorter: () => 0, sortOrder: 'descend' },
      ];
      const result = getSortStateFromColumns(columns);
      expect(result.sortColumn).toBe(columns[1]);
      expect(result.sortOrder).toBe('descend');
    });
  });

  // ============================================================
  // getDefaultSortOrder: 从 columns 提取默认排序
  // ============================================================
  describe('getDefaultSortOrder', () => {
    it('有 sortOrder（受控）→ 优先使用', () => {
      const columns = [
        { dataIndex: 'name', sorter: () => 0, sortOrder: 'ascend' },
      ];
      const result = getDefaultSortOrder(columns);
      expect(result.sortColumn).toBe(columns[0]);
      expect(result.sortOrder).toBe('ascend');
    });

    it('无 sortOrder，有 defaultSortOrder → 使用 defaultSortOrder', () => {
      const columns = [
        { dataIndex: 'name', sorter: () => 0, defaultSortOrder: 'descend' },
      ];
      const result = getDefaultSortOrder(columns);
      expect(result.sortColumn).toBe(columns[0]);
      expect(result.sortOrder).toBe('descend');
    });

    it('sortOrder 优先于 defaultSortOrder', () => {
      const columns = [
        {
          dataIndex: 'name',
          sorter: () => 0,
          sortOrder: 'ascend',
          defaultSortOrder: 'descend',
        },
      ];
      const result = getDefaultSortOrder(columns);
      expect(result.sortOrder).toBe('ascend');
    });

    it('取第一个有 defaultSortOrder 的列', () => {
      const columns = [
        { dataIndex: 'name' },
        { dataIndex: 'age', sorter: () => 0, defaultSortOrder: 'descend' },
        { dataIndex: 'addr', sorter: () => 0, defaultSortOrder: 'ascend' },
      ];
      const result = getDefaultSortOrder(columns);
      expect(result.sortColumn).toBe(columns[1]);
      expect(result.sortOrder).toBe('descend');
    });

    it('无 sorter 无 defaultSortOrder → null', () => {
      const columns = [{ dataIndex: 'name' }];
      const result = getDefaultSortOrder(columns);
      expect(result.sortColumn).toBeNull();
      expect(result.sortOrder).toBeNull();
    });
  });

  // ============================================================
  // isSortControlled: 判断是否受控
  // ============================================================
  describe('isSortControlled', () => {
    it('有 sortOrder 的列 → 受控', () => {
      const columns = [{ dataIndex: 'name', sortOrder: 'ascend' }];
      expect(isSortControlled(columns)).toBe(true);
    });

    it('无 sortOrder → 非受控', () => {
      const columns = [{ dataIndex: 'name', sorter: () => 0 }];
      expect(isSortControlled(columns)).toBe(false);
    });

    it('空 columns → 非受控', () => {
      expect(isSortControlled([])).toBe(false);
    });
  });

  // ============================================================
  // createSorterFn: 创建排序比较函数
  // ============================================================
  describe('createSorterFn', () => {
    it('无 sortOrder → 返回 null', () => {
      const column = { dataIndex: 'name', sorter: (a, b) => a - b };
      expect(createSorterFn(column, undefined)).toBeNull();
    });

    it('无 sorter 函数 → 返回 null', () => {
      expect(createSorterFn({ dataIndex: 'name' }, 'ascend')).toBeNull();
    });

    it('sorter: Boolean(true) → 返回 null（C 级，不实际排序）', () => {
      expect(createSorterFn({ dataIndex: 'name', sorter: true }, 'ascend')).toBeNull();
    });

    it('ascend → 正向比较', () => {
      const column = { dataIndex: 'age', sorter: (a, b) => a.age - b.age };
      const fn = createSorterFn(column, 'ascend');
      expect(fn({ age: 3 }, { age: 1 })).toBe(2);
    });

    it('descend → 反向比较', () => {
      const column = { dataIndex: 'age', sorter: (a, b) => a.age - b.age };
      const fn = createSorterFn(column, 'descend');
      expect(fn({ age: 3 }, { age: 1 })).toBe(-2);
    });

    it('sorter 接收 sortOrder 参数（antd-vue 2.x 行为）', () => {
      const sorterMock = (a, b, sortOrder) => (sortOrder === 'descend' ? b - a : a - b);
      const column = { dataIndex: 'age', sorter: sorterMock };
      const fnAscend = createSorterFn(column, 'ascend');
      const fnDescend = createSorterFn(column, 'descend');
      expect(fnAscend(1, 3)).toBe(-2);
      expect(fnDescend(1, 3)).toBe(-2);
    });

    it('result === 0 → 返回 0（稳定排序）', () => {
      const column = { dataIndex: 'age', sorter: () => 0 };
      const fn = createSorterFn(column, 'ascend');
      expect(fn({ age: 1 }, { age: 2 })).toBe(0);
    });
  });

  // ============================================================
  // buildSorterPayload: 构建 change 事件的 sorter 参数
  // ============================================================
  describe('buildSorterPayload', () => {
    it('有排序列 → 完整 payload', () => {
      const column = { dataIndex: 'name', key: 'name-key', sorter: () => 0 };
      const payload = buildSorterPayload(column, 'ascend');
      expect(payload).toEqual({
        column,
        order: 'ascend',
        field: 'name',
        columnKey: 'name-key',
      });
    });

    it('无 key → columnKey 回退到 dataIndex', () => {
      const column = { dataIndex: 'name', sorter: () => 0 };
      const payload = buildSorterPayload(column, 'descend');
      expect(payload.columnKey).toBe('name');
    });

    it('无 dataIndex 无 key → columnKey 为 undefined', () => {
      const column = { sorter: () => 0 };
      const payload = buildSorterPayload(column, 'ascend');
      expect(payload.columnKey).toBeUndefined();
      expect(payload.field).toBeUndefined();
    });

    it('sortColumn 为 truthy 但 sortOrder 为 undefined 且无 clickedColumn → 仅 field/columnKey 从 sortColumn 保留', () => {
      // 边界场景：sortColumn 存在但 sortOrder 为 undefined（理论上不会出现，但需安全处理）
      const column = { dataIndex: 'name', key: 'name-key', sorter: () => 0 };
      const payload = buildSorterPayload(column, undefined);
      expect(payload.column).toBeUndefined();
      expect(payload.order).toBeUndefined();
    });

    it('sortColumn 为 null 且无 clickedColumn → 全部 undefined', () => {
      const payload = buildSorterPayload(null, undefined);
      expect(payload.column).toBeUndefined();
      expect(payload.order).toBeUndefined();
      expect(payload.field).toBeUndefined();
      expect(payload.columnKey).toBeUndefined();
    });

    it('取消排序时 clickedColumn 回退保留 field/columnKey', () => {
      const clickedColumn = { dataIndex: 'name', key: 'name-key', sorter: () => 0 };
      const payload = buildSorterPayload(null, undefined, clickedColumn);
      expect(payload.column).toBeUndefined();
      expect(payload.order).toBeUndefined();
      expect(payload.field).toBe('name');
      expect(payload.columnKey).toBe('name-key');
    });

    it('取消排序时 clickedColumn 无 key → columnKey 回退 dataIndex', () => {
      const clickedColumn = { dataIndex: 'age', sorter: () => 0 };
      const payload = buildSorterPayload(null, undefined, clickedColumn);
      expect(payload.field).toBe('age');
      expect(payload.columnKey).toBe('age');
    });
  });
});

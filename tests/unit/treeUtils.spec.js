import { describe, it, expect } from 'vitest';
import {
  hasChildren,
  needIndentSpaced,
  isExpandControlled,
  getAllKeys,
  getExpandedKeys,
  flattenTreeData,
  flattenTreeRecords,
  sortTreeData,
  toggleExpandKey,
  resolveExpandIconColumnIndex,
  DEFAULT_CHILDREN_COLUMN_NAME,
  DEFAULT_INDENT_SIZE,
} from '../../src/utils/treeUtils';

describe('treeUtils', () => {
  const treeData = [
    { key: 1, name: 'parent1', children: [
      { key: 11, name: 'child1-1', children: [
        { key: 111, name: 'grandchild1-1-1' },
      ]},
      { key: 12, name: 'child1-2' },
    ]},
    { key: 2, name: 'parent2', children: [
      { key: 21, name: 'child2-1' },
    ]},
    { key: 3, name: 'leaf3' },
  ];

  // ============================================================
  // 常量
  // ============================================================
  describe('常量', () => {
    it('DEFAULT_CHILDREN_COLUMN_NAME 为 "children"', () => {
      expect(DEFAULT_CHILDREN_COLUMN_NAME).toBe('children');
    });

    it('DEFAULT_INDENT_SIZE 为 20', () => {
      expect(DEFAULT_INDENT_SIZE).toBe(20);
    });
  });

  // ============================================================
  // hasChildren
  // ============================================================
  describe('hasChildren', () => {
    it('有 children 数组 → true', () => {
      expect(hasChildren({ children: [{ key: 1 }] })).toBe(true);
    });

    it('children 为空数组 → false', () => {
      expect(hasChildren({ children: [] })).toBe(false);
    });

    it('无 children 字段 → false', () => {
      expect(hasChildren({ name: 'leaf' })).toBe(false);
    });

    it('record 为 null → false', () => {
      expect(hasChildren(null)).toBe(false);
    });

    it('自定义 childrenColumnName', () => {
      expect(hasChildren({ sub: [{ key: 1 }] }, 'sub')).toBe(true);
      expect(hasChildren({ children: [{ key: 1 }] }, 'sub')).toBe(false);
    });
  });

  // ============================================================
  // needIndentSpaced
  // ============================================================
  describe('needIndentSpaced', () => {
    it('任一记录有子节点 → true', () => {
      expect(needIndentSpaced([{ name: 'a' }, { name: 'b', children: [{ key: 1 }] }])).toBe(true);
    });

    it('全部为叶子 → false', () => {
      expect(needIndentSpaced([{ name: 'a' }, { name: 'b' }])).toBe(false);
    });

    it('空数组 → false', () => {
      expect(needIndentSpaced([])).toBe(false);
    });

    it('非数组 → false', () => {
      expect(needIndentSpaced(null)).toBe(false);
    });

    it('自定义 childrenColumnName', () => {
      expect(needIndentSpaced([{ name: 'a', sub: [{ key: 1 }] }], 'sub')).toBe(true);
    });
  });

  // ============================================================
  // isExpandControlled
  // ============================================================
  describe('isExpandControlled', () => {
    it('传数组 → true（受控）', () => {
      expect(isExpandControlled([1, 2])).toBe(true);
    });

    it('传 undefined → false（非受控）', () => {
      expect(isExpandControlled(undefined)).toBe(false);
    });

    it('传 null → false', () => {
      expect(isExpandControlled(null)).toBe(false);
    });
  });

  // ============================================================
  // getAllKeys
  // ============================================================
  describe('getAllKeys', () => {
    it('递归收集所有层级行 key（BFS 顺序，对齐 antd-vue 2.x）', () => {
      const keys = getAllKeys(treeData, 'key');
      expect(keys).toEqual([1, 2, 3, 11, 12, 21, 111]);
    });

    it('空数组 → []', () => {
      expect(getAllKeys([], 'key')).toEqual([]);
    });

    it('非数组 → []', () => {
      expect(getAllKeys(null, 'key')).toEqual([]);
    });

    it('自定义 childrenColumnName', () => {
      const data = [{ key: 1, sub: [{ key: 11 }] }];
      expect(getAllKeys(data, 'key', 'sub')).toEqual([1, 11]);
    });

    it('rowKey 为函数', () => {
      const keys = getAllKeys(treeData, (record) => `r-${record.key}`);
      expect(keys).toEqual(['r-1', 'r-2', 'r-3', 'r-11', 'r-12', 'r-21', 'r-111']);
    });

    it('记录无 key 字段 → 回退到 index', () => {
      const data = [{ name: 'a', children: [{ name: 'b' }] }];
      const keys = getAllKeys(data, 'key');
      expect(keys).toEqual([0, 1]);
    });
  });

  // ============================================================
  // getExpandedKeys
  // ============================================================
  describe('getExpandedKeys', () => {
    it('受控模式 → 直接返回 expandedRowKeys', () => {
      const keys = getExpandedKeys(treeData, 'key', {
        expandedRowKeys: [1, 2],
        defaultExpandAllRows: true, // 应被忽略
        defaultExpandedRowKeys: [3], // 应被忽略
      });
      expect(keys).toEqual([1, 2]);
    });

    it('defaultExpandAllRows → 递归收集所有 key（BFS 顺序）', () => {
      const keys = getExpandedKeys(treeData, 'key', {
        defaultExpandAllRows: true,
      });
      expect(keys).toEqual([1, 2, 3, 11, 12, 21, 111]);
    });

    it('非受控默认值 → defaultExpandedRowKeys', () => {
      const keys = getExpandedKeys(treeData, 'key', {
        defaultExpandedRowKeys: [1],
      });
      expect(keys).toEqual([1]);
    });

    it('无任何展开配置 → 空数组', () => {
      const keys = getExpandedKeys(treeData, 'key', {});
      expect(keys).toEqual([]);
    });

    it('defaultExpandedRowKeys 为 null → 空数组', () => {
      const keys = getExpandedKeys(treeData, 'key', {
        defaultExpandedRowKeys: null,
      });
      expect(keys).toEqual([]);
    });
  });

  // ============================================================
  // flattenTreeData
  // ============================================================
  describe('flattenTreeData', () => {
    it('无展开 → 只渲染根节点', () => {
      const flat = flattenTreeData(treeData, [], 'key');
      expect(flat).toHaveLength(3);
      expect(flat.map((r) => r.key)).toEqual([1, 2, 3]);
    });

    it('展开 parent1 → 渲染根 + parent1 的子节点', () => {
      const flat = flattenTreeData(treeData, [1], 'key');
      expect(flat.map((r) => r.key)).toEqual([1, 11, 12, 2, 3]);
    });

    it('展开 parent1 和 child1-1 → 渲染到孙节点', () => {
      const flat = flattenTreeData(treeData, [1, 11], 'key');
      expect(flat.map((r) => r.key)).toEqual([1, 11, 111, 12, 2, 3]);
    });

    it('level 正确递增', () => {
      const flat = flattenTreeData(treeData, [1, 11], 'key');
      const levelMap = {};
      flat.forEach((r) => { levelMap[r.key] = r.level; });
      expect(levelMap[1]).toBe(0);
      expect(levelMap[11]).toBe(1);
      expect(levelMap[111]).toBe(2);
      expect(levelMap[12]).toBe(1);
      expect(levelMap[2]).toBe(0);
    });

    it('ancestorKeys 正确累积', () => {
      const flat = flattenTreeData(treeData, [1, 11], 'key');
      const grandchild = flat.find((r) => r.key === 111);
      expect(grandchild.ancestorKeys).toEqual([1, 11]);
    });

    it('hasChildren 正确标识', () => {
      const flat = flattenTreeData(treeData, [1], 'key');
      const parent1 = flat.find((r) => r.key === 1);
      const child1 = flat.find((r) => r.key === 11);
      const leaf = flat.find((r) => r.key === 12);
      expect(parent1.hasChildren).toBe(true);
      expect(child1.hasChildren).toBe(true);
      expect(leaf.hasChildren).toBe(false);
    });

    it('isExpanded 反映展开状态', () => {
      const flat = flattenTreeData(treeData, [1], 'key');
      const parent1 = flat.find((r) => r.key === 1);
      const parent2 = flat.find((r) => r.key === 2);
      expect(parent1.isExpanded).toBe(true);
      expect(parent2.isExpanded).toBe(false);
    });

    it('空数据 → []', () => {
      expect(flattenTreeData([], [], 'key')).toEqual([]);
      expect(flattenTreeData(null, [], 'key')).toEqual([]);
    });

    it('自定义 childrenColumnName', () => {
      const data = [{ key: 1, sub: [{ key: 11 }] }];
      const flat = flattenTreeData(data, [1], 'key', { childrenColumnName: 'sub' });
      expect(flat.map((r) => r.key)).toEqual([1, 11]);
    });

    it('rowKey 为函数', () => {
      const flat = flattenTreeData(treeData, ['r-1'], (record) => `r-${record.key}`);
      expect(flat.map((r) => r.key)).toEqual(['r-1', 'r-11', 'r-12', 'r-2', 'r-3']);
    });
  });

  describe('flattenTreeRecords', () => {
    it('无论展开状态都按 DFS 返回全部层级 record', () => {
      const records = flattenTreeRecords(treeData);
      expect(records.map((record) => record.key)).toEqual([1, 11, 111, 12, 2, 21, 3]);
    });

    it('支持自定义 childrenColumnName', () => {
      const records = flattenTreeRecords([{ key: 1, sub: [{ key: 11 }] }], 'sub');
      expect(records.map((record) => record.key)).toEqual([1, 11]);
    });
  });

  describe('sortTreeData', () => {
    it('递归排序每一层兄弟节点且不修改原数据', () => {
      const data = [
        {
          key: 2,
          name: 'B',
          children: [
            { key: 22, name: 'D' },
            { key: 21, name: 'C' },
          ],
        },
        { key: 1, name: 'A' },
      ];
      const sorted = sortTreeData(
        data,
        (a, b) => a.name.localeCompare(b.name),
      );
      expect(sorted.map((record) => record.name)).toEqual(['A', 'B']);
      expect(sorted[1].children.map((record) => record.name)).toEqual(['C', 'D']);
      expect(data[0].children.map((record) => record.name)).toEqual(['D', 'C']);
    });

    it('无 sorter 时返回原数组', () => {
      expect(sortTreeData(treeData, null)).toBe(treeData);
    });
  });

  // ============================================================
  // toggleExpandKey
  // ============================================================
  describe('toggleExpandKey', () => {
    it('展开 → 添加 key', () => {
      const result = toggleExpandKey([1, 2], 3, true);
      expect(result).toEqual([1, 2, 3]);
    });

    it('展开已存在的 key → 不变', () => {
      const result = toggleExpandKey([1, 2], 1, true);
      expect(result).toEqual([1, 2]);
    });

    it('收起 → 移除 key', () => {
      const result = toggleExpandKey([1, 2, 3], 2, false);
      expect(result).toEqual([1, 3]);
    });

    it('收起不存在的 key → 不变', () => {
      const result = toggleExpandKey([1, 2], 3, false);
      expect(result).toEqual([1, 2]);
    });

    it('expandedRowKeys 为 null → 返回新数组', () => {
      const result = toggleExpandKey(null, 1, true);
      expect(result).toEqual([1]);
    });
  });

  // ============================================================
  // resolveExpandIconColumnIndex
  // ============================================================
  describe('resolveExpandIconColumnIndex', () => {
    it('无选择列 + 无显式指定 → 0', () => {
      expect(resolveExpandIconColumnIndex(false, undefined)).toBe(0);
    });

    it('有选择列 + 无显式指定 → 1', () => {
      expect(resolveExpandIconColumnIndex(true, undefined)).toBe(1);
    });

    it('显式指定 → 优先使用指定值', () => {
      expect(resolveExpandIconColumnIndex(true, 2)).toBe(2);
      expect(resolveExpandIconColumnIndex(false, 3)).toBe(3);
    });
  });
});

/**
 * 树形数据工具函数
 * 行为对齐 antd-vue 2.x ExpandableTable.jsx + BaseTable.jsx
 */

import {
  DEFAULT_CHILDREN_COLUMN_NAME,
  DEFAULT_INDENT_SIZE,
} from './constants';

export {
  DEFAULT_CHILDREN_COLUMN_NAME,
  DEFAULT_INDENT_SIZE,
};

/**
 * 判断记录是否有子节点
 * @param {Object} record
 * @param {string} [childrenColumnName='children']
 * @returns {boolean}
 */
export function hasChildren(record, childrenColumnName = DEFAULT_CHILDREN_COLUMN_NAME) {
  if (!record) return false;
  const children = record[childrenColumnName];
  return Array.isArray(children) && children.length > 0;
}

/**
 * 判断整表是否存在树形数据（任一记录有子节点）
 * 对齐 antd-vue 2.x needIndentSpaced
 * @param {Array} data
 * @param {string} [childrenColumnName='children']
 * @returns {boolean}
 */
export function needIndentSpaced(data, childrenColumnName = DEFAULT_CHILDREN_COLUMN_NAME) {
  if (!Array.isArray(data) || data.length === 0) return false;
  return data.some((record) => hasChildren(record, childrenColumnName));
}

/**
 * 判断展开状态是否受控（传了 expandedRowKeys prop）
 * @param {Array|undefined} expandedRowKeys
 * @returns {boolean}
 */
export function isExpandControlled(expandedRowKeys) {
  return Array.isArray(expandedRowKeys);
}

/**
 * 递归收集所有层级行 key（用于 defaultExpandAllRows）
 * 对齐 antd-vue 2.x ExpandableTable setup 中的 BFS 收集逻辑
 * @param {Array} data
 * @param {string|Function} rowKey
 * @param {string} [childrenColumnName='children']
 * @returns {Array}
 */
export function getAllKeys(data, rowKey, childrenColumnName = DEFAULT_CHILDREN_COLUMN_NAME) {
  if (!Array.isArray(data)) return [];
  const keys = [];
  const queue = [...data];
  for (let queueIndex = 0; queueIndex < queue.length; queueIndex += 1) {
    const record = queue[queueIndex];
    const key = resolveRowKey(record, rowKey, keys.length);
    keys.push(key);
    const children = record[childrenColumnName];
    if (Array.isArray(children) && children.length > 0) {
      queue.push(...children);
    }
  }
  return keys;
}

/**
 * 计算初始展开行 keys
 * 优先级：expandedRowKeys（受控） > defaultExpandAllRows > defaultExpandedRowKeys
 * 对齐 antd-vue 2.x ExpandableTable setup 初始化逻辑
 * @param {Array} data
 * @param {string|Function} rowKey
 * @param {Object} options
 * @param {boolean} [options.defaultExpandAllRows=false]
 * @param {Array} [options.defaultExpandedRowKeys=[]]
 * @param {Array} [options.expandedRowKeys]
 * @param {string} [options.childrenColumnName='children']
 * @returns {Array}
 */
export function getExpandedKeys(data, rowKey, options = {}) {
  const {
    defaultExpandAllRows = false,
    defaultExpandedRowKeys = [],
    expandedRowKeys,
    childrenColumnName = DEFAULT_CHILDREN_COLUMN_NAME,
  } = options;

  // 受控模式直接返回
  if (isExpandControlled(expandedRowKeys)) {
    return [...expandedRowKeys];
  }

  // defaultExpandAllRows：递归收集所有 key
  if (defaultExpandAllRows) {
    return getAllKeys(data, rowKey, childrenColumnName);
  }

  // 非受控默认值
  return [...(defaultExpandedRowKeys || [])];
}

/**
 * 扁平化树形数据为可见行列表
 * 只包含展开行的子节点（未展开的子节点不渲染）
 * 对齐 antd-vue 2.x BaseTable.renderRows 递归逻辑，但优化为只渲染可见行
 *
 * @param {Array} data - 原始树形数据
 * @param {Array} expandedRowKeys - 当前展开行 keys
 * @param {string|Function} rowKey - rowKey prop
 * @param {Object} [options]
 * @param {string} [options.childrenColumnName='children']
 * @returns {Array<{ record: Object, key: string|number, level: number, ancestorKeys: Array, hasChildren: boolean, isExpanded: boolean }>}
 */
export function flattenTreeData(data, expandedRowKeys, rowKey, options = {}) {
  const { childrenColumnName = DEFAULT_CHILDREN_COLUMN_NAME } = options;
  if (!Array.isArray(data)) return [];

  const expandedSet = new Set(expandedRowKeys || []);
  const result = [];
  let index = 0;

  function walk(records, level, ancestorKeys) {
    for (const record of records) {
      const key = resolveRowKey(record, rowKey, index);
      index += 1;
      const children = record[childrenColumnName];
      const recordHasChildren = Array.isArray(children) && children.length > 0;
      const isExpanded = expandedSet.has(key);

      result.push({
        record,
        key,
        level,
        ancestorKeys,
        hasChildren: recordHasChildren,
        isExpanded,
      });

      // 只递归展开的行
      if (recordHasChildren && isExpanded) {
        walk(children, level + 1, [...ancestorKeys, key]);
      }
    }
  }

  walk(data, 0, []);
  return result;
}

/**
 * 按 DFS 顺序返回所有层级 record，不受展开状态影响。
 * 用于选择态 selectedRows 回查，避免折叠后已选子节点丢失。
 */
export function flattenTreeRecords(
  data,
  childrenColumnName = DEFAULT_CHILDREN_COLUMN_NAME,
) {
  if (!Array.isArray(data)) return [];
  const result = [];
  const walk = (records) => {
    records.forEach((record) => {
      result.push(record);
      const children = record && record[childrenColumnName];
      if (Array.isArray(children) && children.length > 0) {
        walk(children);
      }
    });
  };
  walk(data);
  return result;
}

/**
 * 递归排序每一层兄弟节点，并保持原数据及 children 数组不变。
 * 对齐 antd-vue 2.x Table.recursiveSort。
 */
export function sortTreeData(
  data,
  sorterFn,
  childrenColumnName = DEFAULT_CHILDREN_COLUMN_NAME,
) {
  if (!Array.isArray(data) || typeof sorterFn !== 'function') return data;
  return [...data].sort(sorterFn).map((record) => {
    const children = record && record[childrenColumnName];
    if (!Array.isArray(children) || children.length === 0) return record;
    return {
      ...record,
      [childrenColumnName]: sortTreeData(children, sorterFn, childrenColumnName),
    };
  });
}

/**
 * 切换单行展开状态，返回新的 expandedRowKeys 数组
 * 对齐 antd-vue 2.x handleExpandChange
 *
 * @param {Array} expandedRowKeys - 当前展开 keys
 * @param {string|number} rowKey - 目标行 key
 * @param {boolean} expanded - true=展开，false=收起
 * @returns {Array}
 */
export function toggleExpandKey(expandedRowKeys, rowKey, expanded) {
  const current = expandedRowKeys || [];
  if (expanded) {
    return current.includes(rowKey) ? current : [...current, rowKey];
  }
  return current.filter((k) => k !== rowKey);
}

/**
 * 解析行 key
 * @param {Object} record
 * @param {string|Function} rowKey
 * @param {number} index
 * @returns {string|number}
 */
function resolveRowKey(record, rowKey, index) {
  if (typeof rowKey === 'function') {
    return rowKey(record, index);
  }
  if (rowKey && record[rowKey] != null) {
    return record[rowKey];
  }
  return record.key != null ? record.key : index;
}

/**
 * 计算展开图标所在列索引
 * 对齐 antd-vue 2.x Table.tsx 的 expandIconColumnIndex 计算逻辑
 * - 有选择列时默认 1，否则默认 0
 * - 用户显式指定时优先
 *
 * @param {boolean} hasSelection - 是否有选择列
 * @param {number|undefined} expandIconColumnIndex - 用户指定的索引
 * @returns {number}
 */
export function resolveExpandIconColumnIndex(hasSelection, expandIconColumnIndex) {
  if (typeof expandIconColumnIndex === 'number') {
    return expandIconColumnIndex;
  }
  return hasSelection ? 1 : 0;
}

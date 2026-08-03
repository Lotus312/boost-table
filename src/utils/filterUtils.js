/**
 * 筛选工具函数
 * 兼容 antd-vue 2.x Table.tsx 筛选行为
 */

/**
 * 获取列的 columnKey（对齐 getColumnKey: key || dataIndex || index）
 */
function getColumnKey(column) {
  if (column.key != null) return column.key;
  return column.dataIndex;
}

/**
 * 从 columns 提取初始筛选状态
 * 行为对齐 antd-vue 2.x getDefaultFilters:
 * - filteredValue（受控）优先
 * - 无受控时使用 defaultFilteredValue
 *
 * @param {Array} columns
 * @returns {Object} { [columnKey]: values[] }
 */
export function getDefaultFilters(columns) {
  const filters = {};

  (columns || []).forEach((col) => {
    const colKey = getColumnKey(col);

    // filteredValue 优先
    if (typeof col.filteredValue !== 'undefined') {
      filters[colKey] = col.filteredValue;
      return;
    }

    // defaultFilteredValue
    if (typeof col.defaultFilteredValue !== 'undefined') {
      filters[colKey] = col.defaultFilteredValue;
    }
  });

  return filters;
}

/**
 * 判断是否受控筛选（任一列有 filteredValue 属性）
 *
 * @param {Array} columns
 * @returns {boolean}
 */
export function isFilterControlled(columns) {
  return (columns || []).some((col) => typeof col.filteredValue !== 'undefined');
}

/**
 * 对数据应用筛选
 * 行为对齐 antd-vue 2.x getLocalData 的筛选部分:
 * - 多列 AND 逻辑
 * - 单列多值 OR 逻辑（values.some(v => onFilter(v, record))）
 * - 空数组筛选值跳过
 * - 无 onFilter 的列跳过
 *
 * @param {Array} data - 原始数据
 * @param {Object} filters - { [columnKey]: values[] }
 * @param {Array} columns - 列配置
 * @returns {Array} 筛选后数据
 */
export function applyFilters(data, filters, columns) {
  if (!filters || !data) return data;

  const filterEntries = Object.entries(filters).filter(
    ([, values]) => values && values.length > 0,
  );

  if (filterEntries.length === 0) return data;

  // 构建 columnKey → column 映射
  const columnMap = {};
  (columns || []).forEach((col) => {
    const key = getColumnKey(col);
    if (key != null) {
      columnMap[key] = col;
    }
  });

  return data.filter((record) =>
    filterEntries.every(([colKey, values]) => {
      const col = columnMap[colKey];
      if (!col || typeof col.onFilter !== 'function') return true;

      return values.some((value) => col.onFilter(value, record));
    }),
  );
}

/**
 * 判断列是否有筛选下拉
 * 行为对齐 antd-vue 2.x renderColumnsDropdown:
 * - (filters && filters.length > 0) || filterDropdown
 *
 * @param {Object} column
 * @returns {boolean}
 */
export function hasFilterDropdown(column) {
  if (!column) return false;
  if (column.filterDropdown) return true;
  if (column.filters && column.filters.length > 0) return true;
  return false;
}

/**
 * 构建 change 事件的 filters 参数
 * 行为对齐 antd-vue 2.x handleFilter / prepareParamsArguments:
 * - change 事件包含受控与非受控列的完整下一状态
 * - 移除当前 columns 中已不存在的筛选键
 *
 * @param {Object} sFilters - 内部筛选状态
 * @param {Array} columns - 列配置
 * @returns {Object} { [columnKey]: values[] }
 */
export function buildFilterPayload(sFilters, columns) {
  const result = {};
  const currentColumnKeys = new Set(
    (columns || [])
      .map((col) => getColumnKey(col))
      .filter((key) => key != null)
      .map((key) => String(key)),
  );
  Object.keys(sFilters || {}).forEach((key) => {
    if (currentColumnKeys.has(key)) {
      result[key] = sFilters[key];
    }
  });
  return result;
}

/**
 * 扁平化树形 filters（C 级，树形筛选支持）
 * 将 {text, value, children} 递归展开为一维数组
 *
 * @param {Array|null} filters
 * @returns {Array} 扁平化后的 filter 项
 */
export function flattenFilters(filters) {
  if (!filters || !Array.isArray(filters)) return [];

  const result = [];

  const walk = (items) => {
    items.forEach((item) => {
      result.push(item);
      if (item.children && item.children.length > 0) {
        walk(item.children);
      }
    });
  };

  walk(filters);
  return result;
}

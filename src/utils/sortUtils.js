/**
 * 排序工具函数
 * 兼容 antd-vue 2.x Table.tsx 排序行为
 */

const DEFAULT_SORT_DIRECTIONS = ['descend', 'ascend'];

/**
 * 获取列的 sortDirections（列级覆盖全局）
 */
function resolveSortDirections(column, globalSortDirections) {
  const dirs = column.sortDirections || globalSortDirections || DEFAULT_SORT_DIRECTIONS;
  return Array.isArray(dirs) ? dirs : DEFAULT_SORT_DIRECTIONS;
}

function isSameSortColumn(currentColumn, nextColumn) {
  if (!currentColumn || !nextColumn) return false;
  if (
    currentColumn.key != null
    && nextColumn.key != null
    && currentColumn.key === nextColumn.key
  ) {
    return true;
  }
  if (
    currentColumn.dataIndex != null
    && nextColumn.dataIndex != null
    && currentColumn.dataIndex === nextColumn.dataIndex
  ) {
    return true;
  }
  return currentColumn === nextColumn;
}

/**
 * 切换排序状态
 * 行为对齐 antd-vue 2.x toggleSortOrder:
 * - 同列切换: 按sortDirections顺序循环，末尾后取消
 * - 切换列: 丢弃旧sortOrder，取sortDirections[0]
 * - 空 sortDirections: 不排序
 *
 * @param {Object} params
 * @param {Object} params.column - 当前点击列
 * @param {Object|null} params.currentSortColumn - 当前排序列
 * @param {string|undefined} params.currentSortOrder - 当前排序方向
 * @param {Array} params.sortDirections - 全局默认排序方向
 * @returns {{ sortOrder: string|undefined, sortColumn: Object|null }}
 */
export function toggleSortOrder({ column, currentSortColumn, currentSortOrder, sortDirections }) {
  const directions = resolveSortDirections(column, sortDirections);
  let newSortOrder;

  if (isSameSortColumn(currentSortColumn, column) && currentSortOrder !== undefined) {
    const methodIndex = directions.indexOf(currentSortOrder) + 1;
    newSortOrder = methodIndex === directions.length ? undefined : directions[methodIndex];
  } else {
    newSortOrder = directions[0];
  }

  return {
    sortOrder: newSortOrder,
    sortColumn: newSortOrder ? column : null,
  };
}

/**
 * 从 columns 提取受控排序状态
 * 行为对齐 antd-vue 2.x getSortStateFromColumns:
 * - 找第一个 sortOrder 不为 falsy 的列
 *
 * @param {Array} columns
 * @returns {{ sortColumn: Object|null, sortOrder: string|null }}
 */
export function getSortStateFromColumns(columns) {
  const sortedColumn = (columns || []).find((col) => 'sortOrder' in col && col.sortOrder);

  if (sortedColumn) {
    return {
      sortColumn: sortedColumn,
      sortOrder: sortedColumn.sortOrder,
    };
  }

  return {
    sortColumn: null,
    sortOrder: null,
  };
}

/**
 * 从 columns 提取默认排序状态
 * 行为对齐 antd-vue 2.x getDefaultSortOrder:
 * - 受控 sortOrder 优先
 * - 无受控时取第一个有 defaultSortOrder 的列
 *
 * @param {Array} columns
 * @returns {{ sortColumn: Object|null, sortOrder: string|null }}
 */
export function getDefaultSortOrder(columns) {
  const definedState = getSortStateFromColumns(columns);
  if (definedState.sortColumn) {
    return definedState;
  }

  const defaultSortedColumn = (columns || []).find(
    (col) => col.defaultSortOrder != null,
  );

  if (defaultSortedColumn) {
    return {
      sortColumn: defaultSortedColumn,
      sortOrder: defaultSortedColumn.defaultSortOrder,
    };
  }

  return {
    sortColumn: null,
    sortOrder: null,
  };
}

/**
 * 判断是否受控排序（任一列有 sortOrder 属性）
 *
 * @param {Array} columns
 * @returns {boolean}
 */
export function isSortControlled(columns) {
  return (columns || []).some((col) => 'sortOrder' in col);
}

/**
 * 创建排序比较函数
 * 行为对齐 antd-vue 2.x getSorterFn:
 * - sorter 为 Boolean 时返回 null（C 级，仅展示图标）
 * - sorter 接收 sortOrder 参数
 * - descend 时反转结果
 *
 * @param {Object} column - 列配置
 * @param {string|undefined} sortOrder - 排序方向
 * @returns {Function|null}
 */
export function createSorterFn(column, sortOrder) {
  if (!sortOrder || !column || typeof column.sorter !== 'function') {
    return null;
  }

  return (a, b) => {
    const result = column.sorter(a, b, sortOrder);
    if (result !== 0) {
      return sortOrder === 'descend' ? -result : result;
    }
    return 0;
  };
}

/**
 * 构建 change 事件的 sorter 参数
 * 行为对齐 antd-vue 2.x prepareParamsArguments(state, column):
 * - 有排序: { column, order, field, columnKey }（currentColumn = sortColumn）
 * - 取消排序（via toggleSortOrder）: column/order 为 undefined，
 *   field/columnKey 从 clickedColumn 回退保留
 * - 无列: 全部 undefined
 *
 * @param {Object|null} sortColumn - 当前生效的排序列（取消时为 null）
 * @param {string|undefined} sortOrder - 当前排序方向
 * @param {Object} [clickedColumn] - 被点击的列（仅 sort action 传入）
 * @returns {{ column?: Object, order?: string, field?: string, columnKey?: string }}
 */
export function buildSorterPayload(sortColumn, sortOrder, clickedColumn) {
  const payload = {};
  let currentColumn = clickedColumn;

  if (sortColumn && sortOrder) {
    currentColumn = sortColumn;
    payload.column = sortColumn;
    payload.order = sortOrder;
  }

  if (currentColumn) {
    payload.field = currentColumn.dataIndex;
    payload.columnKey = currentColumn.key != null ? currentColumn.key : currentColumn.dataIndex;
  }

  return payload;
}

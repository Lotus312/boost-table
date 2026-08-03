/**
 * 列配置处理工具函数
 * 抽取自 BoostTable 组件内散落的列相关纯函数，统一复用与测试
 */

/**
 * 判断列是否左固定
 * @param {Object} col - 列配置
 * @returns {boolean}
 */
export function isColumnFixedLeft(col) {
  return col.fixed === 'left' || col.fixed === true;
}

/**
 * 判断列是否右固定
 * @param {Object} col - 列配置
 * @returns {boolean}
 */
export function isColumnFixedRight(col) {
  return col.fixed === 'right';
}

/**
 * 判断列是否固定（左或右）
 * @param {Object} col - 列配置
 * @returns {boolean}
 */
export function isColumnFixed(col) {
  return isColumnFixedLeft(col) || isColumnFixedRight(col);
}

/**
 * 提取列的唯一标识（优先 key，其次 dataIndex）
 * @param {Object} col - 列配置
 * @returns {string|undefined}
 */
export function getColumnKey(col) {
  if (col.key != null) return col.key;
  if (col.dataIndex != null) return col.dataIndex;
  return undefined;
}

/**
 * 格式化列宽为 CSS 值
 * @param {number|string|null|undefined} width
 * @returns {string|undefined}
 */
export function formatColumnWidth(width) {
  if (width == null) return undefined;
  if (typeof width === 'number') return `${width}px`;
  return width;
}

/**
 * 构建列基础样式（宽度 + 对齐）
 * @param {Object} col - 列配置
 * @returns {Object} 样式对象
 */
export function buildColumnBaseStyle(col) {
  const style = {};
  const width = formatColumnWidth(col.width);
  if (width != null) style.width = width;
  if (col.align) style.textAlign = col.align;
  return style;
}

/**
 * 获取固定列的 class 名（仅返回 fixed 基础类，不含 shadow，shadow 由组件侧结合位置信息判断）
 * @param {Object} col - 列配置
 * @returns {string}
 */
export function getFixedClass(col) {
  if (isColumnFixedLeft(col)) return 'boost-table-cell--fixed-left';
  if (isColumnFixedRight(col)) return 'boost-table-cell--fixed-right';
  return '';
}

/**
 * 获取最后一个左固定列的 dataIndex/key（用于判断是否加右阴影）
 * 若无左固定列返回 null
 * @param {Array} columns - 列配置数组
 * @returns {string|null}
 */
export function getLastFixedLeftKey(columns) {
  let last = null;
  for (let i = 0; i < columns.length; i++) {
    if (isColumnFixedLeft(columns[i])) {
      last = getColumnKey(columns[i]);
    }
  }
  return last;
}

/**
 * 获取第一个右固定列的 dataIndex/key（用于判断是否加左阴影）
 * 若无右固定列返回 null
 * @param {Array} columns - 列配置数组
 * @returns {string|null}
 */
export function getFirstFixedRightKey(columns) {
  for (let i = 0; i < columns.length; i++) {
    if (isColumnFixedRight(columns[i])) {
      return getColumnKey(columns[i]);
    }
  }
  return null;
}

/**
 * 生成虚拟模式的 grid-template-columns 字符串
 * 虚拟模式下所有列必须设置明确 width，否则降级为普通渲染器
 */

const DEFAULT_SELECTION_COLUMN_WIDTH = 48;

/**
 * 校验 columns 是否满足虚拟模式要求（所有列必须有 width）
 * @param {Array} columns - 列配置
 * @returns {boolean} true 表示通过校验
 */
export function validateColumnsForVirtual(columns) {
  if (!columns || columns.length === 0) {
    return true;
  }
  const missingWidthCols = columns.filter((col) => col.width == null);
  if (missingWidthCols.length > 0) {
    const missingKeys = missingWidthCols
      .map((col) => col.dataIndex || col.key || '<unknown>')
      .join(', ');
    console.warn(
      `[BoostTable] 虚拟模式要求所有列必须设置 width，以下列缺失 width: ${missingKeys}。将降级为普通渲染器。`,
      missingWidthCols
    );
    return false;
  }
  return true;
}

/**
 * 根据 columns 生成 grid-template-columns 字符串
 * @param {Array} columns - 列配置
 * @param {Object} [options] - 选项
 * @param {number} [options.selectionColumnWidth] - 选择列宽度（不传则不生成选择列）
 * @param {boolean} [options.fillBeforeFixedRight] - 让右固定列前的最后一个滚动列吸收多余宽度
 * @returns {string} grid-template-columns 值，如 "120px 100px 300px"
 */
export function buildGridTemplate(columns, options = {}) {
  const parts = [];
  let fillColumnIndex = -1;
  if (options.fillBeforeFixedRight) {
    const firstFixedRightIndex = columns.findIndex((col) => col.fixed === 'right');
    if (firstFixedRightIndex >= 0) {
      for (let i = firstFixedRightIndex - 1; i >= 0; i--) {
        const fixed = columns[i].fixed;
        if (fixed !== 'left' && fixed !== 'right' && fixed !== true) {
          fillColumnIndex = i;
          break;
        }
      }
    } else {
      // 无右固定列时，最后一个非左固定列填满空余
      for (let i = columns.length - 1; i >= 0; i--) {
        const fixed = columns[i].fixed;
        if (fixed !== 'left' && fixed !== true) {
          fillColumnIndex = i;
          break;
        }
      }
    }
  }
  if ('selectionColumnWidth' in options) {
    parts.push(`${options.selectionColumnWidth ?? DEFAULT_SELECTION_COLUMN_WIDTH}px`);
  }
  columns.forEach((col, index) => {
    const width = typeof col.width === 'number' ? `${col.width}px` : col.width;
    parts.push(index === fillColumnIndex ? `minmax(${width}, 1fr)` : width);
  });
  return parts.join(' ');
}

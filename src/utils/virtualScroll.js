/**
 * 虚拟滚动可见行范围计算
 * 纯函数，不依赖 DOM，便于单元测试
 */

/**
 * 根据 scrollTop 计算可见行范围
 * @param {Object} options
 * @param {number} options.total - 总行数
 * @param {number} options.rowHeight - 固定行高（px）
 * @param {number} options.viewportHeight - 可视区高度（px）
 * @param {number} options.scrollTop - 当前滚动位置（px）
 * @param {number} [options.overscan=5] - 上下缓冲行数
 * @returns {{startIndex: number, endIndex: number, offsetY: number, totalHeight: number}}
 */
export function computeVisibleRange(options) {
  const { total, rowHeight, viewportHeight, scrollTop, overscan = 5 } = options;

  const totalHeight = total * rowHeight;

  // 数据量小于可视区时返回全部
  if (totalHeight <= viewportHeight) {
    return {
      startIndex: 0,
      endIndex: total,
      offsetY: 0,
      totalHeight,
    };
  }

  // scrollTop clamp，防止超出范围
  const maxScrollTop = Math.max(0, totalHeight - viewportHeight);
  const clampedScrollTop = Math.max(0, Math.min(scrollTop, maxScrollTop));

  // 可见行数（向上取整）
  const visibleCount = Math.ceil(viewportHeight / rowHeight);

  // 基础起始行（不含 overscan）
  const baseStartIndex = Math.floor(clampedScrollTop / rowHeight);

  // 应用 overscan 上缓冲，clamp 到 0
  const startIndex = Math.max(0, baseStartIndex - overscan);

  // 应用 overscan 下缓冲，clamp 到 total
  const endIndex = Math.min(total, baseStartIndex + visibleCount + overscan);

  // 占位层 padding-top（实际渲染起始行的偏移）
  const offsetY = startIndex * rowHeight;

  return {
    startIndex,
    endIndex,
    offsetY,
    totalHeight,
  };
}

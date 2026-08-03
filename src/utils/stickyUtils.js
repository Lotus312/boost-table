/**
 * 固定列 sticky offset 计算
 * 左固定列 offset = 前序左固定列 width 之和
 * 右固定列 offset = 后序右固定列 width 之和
 */

/**
 * 计算每列的 sticky offset
 * @param {Array} columns - 列配置
 * @returns {{leftOffsets: number[], rightOffsets: number[]}}
 */
export function computeStickyOffsets(columns) {
  const len = columns.length;
  const leftOffsets = new Array(len).fill(0);
  const rightOffsets = new Array(len).fill(0);

  // 左固定列：从左到右累加
  let leftAccumulator = 0;
  for (let i = 0; i < len; i++) {
    if (columns[i].fixed === 'left' || columns[i].fixed === true) {
      leftOffsets[i] = leftAccumulator;
      leftAccumulator += columns[i].width;
    }
  }

  // 右固定列：从右到左累加
  let rightAccumulator = 0;
  for (let i = len - 1; i >= 0; i--) {
    if (columns[i].fixed === 'right') {
      rightOffsets[i] = rightAccumulator;
      rightAccumulator += columns[i].width;
    }
  }

  return { leftOffsets, rightOffsets };
}

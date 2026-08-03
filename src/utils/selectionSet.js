/**
 * 非响应式 Set 作为行选择的唯一状态源
 * 不使用 Vue 响应式（避免全表 re-render），通过按 key 发布更新
 */

/**
 * 创建选择状态集合
 * @param {Array<string|number>} [initialKeys] - 初始选中 key 数组
 * @returns {Object} 选择集合操作接口
 */
export function createSelectionSet(initialKeys = []) {
  // 原生 Set，不进入 Vue 响应式系统
  const rawSet = new Set(initialKeys);

  return {
    rawSet,

    has(key) {
      return rawSet.has(key);
    },

    add(key) {
      rawSet.add(key);
    },

    remove(key) {
      rawSet.delete(key);
    },

    selectAll(keys) {
      keys.forEach((key) => rawSet.add(key));
    },

    invert(keys) {
      keys.forEach((key) => {
        if (rawSet.has(key)) {
          rawSet.delete(key);
        } else {
          rawSet.add(key);
        }
      });
    },

    clear() {
      rawSet.clear();
    },

    getKeys() {
      return Array.from(rawSet);
    },

    diff(newKeys) {
      const newKeySet = new Set(newKeys);
      const added = [];
      const removed = [];
      // 新增：在新集合中但不在旧集合
      newKeys.forEach((key) => {
        if (!rawSet.has(key)) {
          added.push(key);
        }
      });
      // 删除：在旧集合中但不在新集合
      rawSet.forEach((key) => {
        if (!newKeySet.has(key)) {
          removed.push(key);
        }
      });
      return { added, removed };
    },

    setKeys(newKeys) {
      const result = this.diff(newKeys);
      rawSet.clear();
      newKeys.forEach((key) => rawSet.add(key));
      return result;
    },

    get size() {
      return rawSet.size;
    },
  };
}

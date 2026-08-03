/**
 * 迁移兼容层：antd-vue 1.x column 配置 → boost-table column 配置
 *
 * 处理 B 级适配兼容项：
 * 1. customRender → render（字段名变更，签名一致）
 * 2. column.scopedSlots = { customRender: 'slotName' } → 从 scopedSlots 获取函数作为 render
 * 3. column.slots = { customRender: 'slotName' } → 兼容早期迁移配置
 *
 * 优先级：column.render > column.customRender
 * > column.scopedSlots.customRender > column.slots.customRender
 *
 * 注意：scopedSlots → #bodyCell 是模板语法变更，无法通过 JS 自动适配，需业务侧手动改写。
 */

/**
 * 解析单个列配置的 render 函数
 * 优先级：render > customRender > slots.customRender（从 scopedSlots 获取）
 *
 * @param {Object} col - 列配置
 * @param {Object} [scopedSlots] - 组件的 $scopedSlots（用于 slots.customRender 适配）
 * @returns {Function|undefined} render 函数
 */
export function resolveColumnRender(col, scopedSlots) {
  if (!col || typeof col !== 'object') return undefined;
  // 1. render 优先
  if (typeof col.render === 'function') return col.render;
  // 2. customRender 兼容（antd-vue 1.x 字段名变更）
  if (typeof col.customRender === 'function') return col.customRender;
  // 3. scopedSlots.customRender 兼容（antd-vue 1.x 标准列配置）
  const scopedSlotName = col.scopedSlots
    && typeof col.scopedSlots.customRender === 'string'
    ? col.scopedSlots.customRender
    : undefined;
  if (scopedSlotName && scopedSlots) {
    const slotFn = scopedSlots[scopedSlotName];
    if (typeof slotFn === 'function') return slotFn;
  }
  // 4. slots.customRender 保留兼容（早期 BoostTable 迁移文档曾推荐）
  const legacySlotName = col.slots && typeof col.slots.customRender === 'string'
    ? col.slots.customRender
    : undefined;
  if (legacySlotName && scopedSlots) {
    const slotFn = scopedSlots[legacySlotName];
    if (typeof slotFn === 'function') return slotFn;
  }
  return undefined;
}

/**
 * 适配单个列配置，返回包含 render 的新列对象（不修改原对象）
 *
 * @param {Object} col - 原始列配置
 * @param {Object} [scopedSlots] - 组件的 $scopedSlots
 * @returns {Object} 适配后的列配置
 */
export function normalizeColumn(col, scopedSlots) {
  if (!col || typeof col !== 'object') return col;
  const render = resolveColumnRender(col, scopedSlots);
  // 无需适配时保留引用，避免破坏受控排序列的身份比较。
  if (render === undefined || render === col.render) return col;
  return { ...col, render };
}

/**
 * 批量适配列配置数组
 *
 * @param {Array} columns - 列配置数组
 * @param {Object} [scopedSlots] - 组件的 $scopedSlots
 * @returns {Array} 适配后的列配置数组
 */
export function normalizeColumns(columns, scopedSlots) {
  if (!Array.isArray(columns)) return [];
  return columns.map((col) => normalizeColumn(col, scopedSlots));
}

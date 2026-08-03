/**
 * compatLayer 迁移兼容层测试
 *
 * 覆盖 antd-vue 1.x → boost-table 的列配置适配：
 * 1. customRender → render（字段名变更，签名一致）
 * 2. column.scopedSlots = { customRender: 'slotName' } → 从 scopedSlots 获取函数作为 render
 * 3. column.slots.customRender 保留早期 BoostTable 配置兼容
 * 4. 同时存在 customRender 和 render 时，render 优先
 */
import { describe, it, expect } from 'vitest';
import { normalizeColumn, normalizeColumns } from '../../src/utils/compatLayer';

describe('compatLayer', () => {
  // ============================================================
  // normalizeColumn: customRender → render
  // ============================================================
  describe('normalizeColumn - customRender 兼容', () => {
    it('customRender 存在但 render 不存在时，将 customRender 赋值给 render', () => {
      const customRender = ({ text, record, index, column }) => text;
      const col = { dataIndex: 'name', customRender };
      const result = normalizeColumn(col);
      expect(result.render).toBe(customRender);
    });

    it('同时存在 customRender 和 render 时，render 优先（不被覆盖）', () => {
      const customRender = () => 'from-customRender';
      const render = () => 'from-render';
      const col = { dataIndex: 'name', customRender, render };
      const result = normalizeColumn(col);
      expect(result.render).toBe(render);
    });

    it('customRender 和 render 都不存在时，render 为 undefined', () => {
      const col = { dataIndex: 'name' };
      const result = normalizeColumn(col);
      expect(result.render).toBeUndefined();
    });

    it('适配后保留原始列属性', () => {
      const customRender = () => 'custom';
      const col = {
        dataIndex: 'name',
        title: '姓名',
        width: 200,
        fixed: 'left',
        customRender,
      };
      const result = normalizeColumn(col);
      expect(result.dataIndex).toBe('name');
      expect(result.title).toBe('姓名');
      expect(result.width).toBe(200);
      expect(result.fixed).toBe('left');
      expect(result.render).toBe(customRender);
    });
  });

  // ============================================================
  // normalizeColumn: column.scopedSlots.customRender → render
  // ============================================================
  describe('normalizeColumn - scopedSlots.customRender 兼容', () => {
    it('按 antd-vue 1.x 标准字段从作用域插槽获取 render', () => {
      const slotFn = ({ text }) => `scoped-${text}`;
      const col = {
        dataIndex: 'name',
        scopedSlots: { customRender: 'nameSlot' },
      };
      const result = normalizeColumn(col, { nameSlot: slotFn });
      expect(result.render).toBe(slotFn);
    });

    it('scopedSlots.customRender 优先于早期 slots.customRender', () => {
      const scopedSlotFn = () => 'scoped';
      const legacySlotFn = () => 'legacy';
      const col = {
        dataIndex: 'name',
        scopedSlots: { customRender: 'scopedSlot' },
        slots: { customRender: 'legacySlot' },
      };
      const result = normalizeColumn(col, {
        scopedSlot: scopedSlotFn,
        legacySlot: legacySlotFn,
      });
      expect(result.render).toBe(scopedSlotFn);
    });

    it('标准作用域插槽缺失时继续尝试早期映射', () => {
      const legacySlotFn = () => 'legacy';
      const col = {
        dataIndex: 'name',
        scopedSlots: { customRender: 'missingSlot' },
        slots: { customRender: 'legacySlot' },
      };
      const result = normalizeColumn(col, { legacySlot: legacySlotFn });
      expect(result.render).toBe(legacySlotFn);
    });
  });

  // ============================================================
  // normalizeColumn: column.slots.customRender → render
  // ============================================================
  describe('normalizeColumn - slots.customRender 兼容', () => {
    it('column.slots.customRender 指定插槽名时，从 scopedSlots 获取对应函数作为 render', () => {
      const slotFn = ({ text }) => `slot-${text}`;
      const col = { dataIndex: 'name', slots: { customRender: 'nameSlot' } };
      const scopedSlots = { nameSlot: slotFn };
      const result = normalizeColumn(col, scopedSlots);
      expect(result.render).toBe(slotFn);
    });

    it('scopedSlots 中找不到对应插槽名时，render 为 undefined', () => {
      const col = { dataIndex: 'name', slots: { customRender: 'nonExistent' } };
      const scopedSlots = {};
      const result = normalizeColumn(col, scopedSlots);
      expect(result.render).toBeUndefined();
    });

    it('column.slots.customRender 和 customRender 同时存在时，customRender 优先', () => {
      const customRender = () => 'from-customRender';
      const slotFn = () => 'from-slot';
      const col = {
        dataIndex: 'name',
        customRender,
        slots: { customRender: 'nameSlot' },
      };
      const scopedSlots = { nameSlot: slotFn };
      const result = normalizeColumn(col, scopedSlots);
      expect(result.render).toBe(customRender);
    });

    it('column.render 优先级最高，覆盖 slots.customRender 和 customRender', () => {
      const render = () => 'from-render';
      const customRender = () => 'from-customRender';
      const slotFn = () => 'from-slot';
      const col = {
        dataIndex: 'name',
        render,
        customRender,
        slots: { customRender: 'nameSlot' },
      };
      const scopedSlots = { nameSlot: slotFn };
      const result = normalizeColumn(col, scopedSlots);
      expect(result.render).toBe(render);
    });

    it('column.slots 不含 customRender 字段时，不影响 render', () => {
      const col = { dataIndex: 'name', slots: { title: 'titleSlot' } };
      const result = normalizeColumn(col, {});
      expect(result.render).toBeUndefined();
    });
  });

  // ============================================================
  // normalizeColumn: 不可变性与副作用
  // ============================================================
  describe('normalizeColumn - 不可变性', () => {
    it('不修改原始列对象', () => {
      const customRender = () => 'custom';
      const col = { dataIndex: 'name', customRender };
      const original = { ...col };
      normalizeColumn(col);
      expect(col).toEqual(original);
      expect(col.render).toBeUndefined();
    });

    it('无需适配时保留原对象引用，避免破坏受控列状态', () => {
      const col = { dataIndex: 'name' };
      const result = normalizeColumn(col);
      expect(result).toBe(col);
    });

    it('已有 render 时保留原对象引用', () => {
      const col = { dataIndex: 'name', render: () => 'name' };
      const result = normalizeColumn(col);
      expect(result).toBe(col);
    });
  });

  // ============================================================
  // normalizeColumns: 批量处理
  // ============================================================
  describe('normalizeColumns', () => {
    it('批量适配列数组', () => {
      const customRender1 = () => 'a';
      const slotFn2 = () => 'b';
      const cols = [
        { dataIndex: 'name', customRender: customRender1 },
        { dataIndex: 'age', slots: { customRender: 'ageSlot' } },
        { dataIndex: 'status' },
      ];
      const scopedSlots = { ageSlot: slotFn2 };
      const result = normalizeColumns(cols, scopedSlots);
      expect(result).toHaveLength(3);
      expect(result[0].render).toBe(customRender1);
      expect(result[1].render).toBe(slotFn2);
      expect(result[2].render).toBeUndefined();
    });

    it('空数组返回空数组', () => {
      expect(normalizeColumns([])).toEqual([]);
    });

    it('null/undefined 返回空数组', () => {
      expect(normalizeColumns(null)).toEqual([]);
      expect(normalizeColumns(undefined)).toEqual([]);
    });

    it('不修改原始列数组', () => {
      const customRender = () => 'custom';
      const cols = [{ dataIndex: 'name', customRender }];
      normalizeColumns(cols);
      expect(cols[0].render).toBeUndefined();
    });
  });
});

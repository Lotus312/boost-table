import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

/**
 * 选择态契约测试（阶段 1 收口）
 * 覆盖：rowKey 契约、选择列 fixed、disabled 行、受控模式、全选范围、回调
 */
describe('BoostTable 选择态契约', () => {
  const baseColumns = [
    { title: '姓名', dataIndex: 'name', width: 150 },
    { title: '年龄', dataIndex: 'age', width: 100 },
  ];

  // ============ fix2: 虚拟模式 rowKey 契约 ============
  describe('rowKey 契约', () => {
    it('虚拟模式自定义 rowKey（函数）→ key/data-row-key/选择均使用 getRowKey', () => {
      const data = Array.from({ length: 100 }).map((_, i) => ({
        id: `row-${i}`, // 注意：没有 key 字段
        name: `用户${i}`,
        age: 20 + i,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowKey: (record) => record.id,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          rowSelection: { type: 'checkbox' },
        },
      });
      const rows = wrapper.findAll('.boost-table-row--virtual');
      // 第一行 data-row-key 应为 'row-0'，而非 undefined
      expect(rows.at(0).attributes('data-row-key')).toBe('row-0');
      expect(rows.at(1).attributes('data-row-key')).toBe('row-1');
    });

    it('虚拟模式 rowKey 为字符串字段 → 使用该字段作为 key', () => {
      const data = Array.from({ length: 100 }).map((_, i) => ({
        uid: 1000 + i,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowKey: 'uid',
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          rowSelection: { type: 'checkbox' },
        },
      });
      const rows = wrapper.findAll('.boost-table-row--virtual');
      expect(rows.at(0).attributes('data-row-key')).toBe('1000');
      expect(rows.at(1).attributes('data-row-key')).toBe('1001');
    });

    it('虚拟模式点击行 checkbox → emit 的 key 为 getRowKey 结果', async () => {
      const data = Array.from({ length: 100 }).map((_, i) => ({
        id: `id-${i}`,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowKey: 'id',
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          rowSelection: { type: 'checkbox' },
        },
      });
      const firstCheckbox = wrapper.findAll('input[type="checkbox"]').at(1);
      await firstCheckbox.setChecked();
      const emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted).toBeTruthy();
      expect(emitted[emitted.length - 1][0]).toContain('id-0');
    });

    it('数据没有 key 时，全选使用每行索引作为唯一 key', async () => {
      const onChange = vi.fn();
      const data = [
        { name: '张三', age: 20 },
        { name: '李四', age: 25 },
        { name: '王五', age: 30 },
      ];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: { type: 'checkbox', onChange },
        },
      });

      await wrapper.find('thead input[type="checkbox"]').setChecked();

      const emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted[emitted.length - 1][0]).toEqual([0, 1, 2]);
      expect(onChange.mock.calls[0][1]).toEqual(data);
    });
  });

  // ============ fix3: 选择列 fixed ============
  describe('选择列 fixed', () => {
    it('rowSelection.fixed 未设置 → 选择列不固定（无 sticky）', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: [{ key: 1, name: 'A', age: 1 }],
          rowSelection: { type: 'checkbox' },
        },
      });
      const selectionTh = wrapper.find('.boost-table-cell--selection');
      expect(selectionTh.element.style.position).not.toBe('sticky');
    });

    it('rowSelection.fixed = true → 选择列固定（sticky left:0）', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: [{ key: 1, name: 'A', age: 1 }],
          rowSelection: { type: 'checkbox', fixed: true },
        },
      });
      const selectionTh = wrapper.find('.boost-table-cell--selection');
      expect(selectionTh.element.style.position).toBe('sticky');
      expect(selectionTh.element.style.left).toBe('0px');
    });

    it('虚拟模式 rowSelection.fixed = true → 选择列 sticky', () => {
      const data = Array.from({ length: 100 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          rowSelection: { type: 'checkbox', fixed: true },
        },
      });
      const selectionHeader = wrapper.find('.boost-table-header .boost-table-cell--selection');
      expect(selectionHeader.element.style.position).toBe('sticky');
      expect(selectionHeader.element.style.left).toBe('0px');
    });

    it('虚拟模式 rowSelection.fixed 未设置 → 选择列不固定', () => {
      const data = Array.from({ length: 100 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          rowSelection: { type: 'checkbox' },
        },
      });
      const selectionHeader = wrapper.find('.boost-table-header .boost-table-cell--selection');
      expect(selectionHeader.element.style.position).not.toBe('sticky');
    });
  });

  // ============ fix4: disabled 行 ============
  describe('disabled 行', () => {
    const data = [
      { key: 1, name: '张三', age: 20, disabled: false },
      { key: 2, name: '李四', age: 25, disabled: true },
      { key: 3, name: '王五', age: 30, disabled: false },
    ];

    it('getCheckboxProps(record).disabled = true → checkbox 禁用', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: {
            type: 'checkbox',
            getCheckboxProps: (record) => ({ disabled: record.disabled }),
          },
        },
      });
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      // 索引 0=表头, 1=张三, 2=李四(disabled), 3=王五
      expect(checkboxes.at(2).element.disabled).toBe(true);
      expect(checkboxes.at(1).element.disabled).toBe(false);
      expect(checkboxes.at(3).element.disabled).toBe(false);
    });

    it('disabled 行点击 checkbox 不生效', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: {
            type: 'checkbox',
            getCheckboxProps: (record) => ({ disabled: record.disabled }),
          },
        },
      });
      const disabledCheckbox = wrapper.findAll('input[type="checkbox"]').at(2);
      await disabledCheckbox.trigger('change');
      const emitted = wrapper.emitted('update:selectedRowKeys');
      // 不应 emit 任何变化
      expect(emitted).toBeFalsy();
    });
  });

  // ============ fix6: 全选范围（跳过 disabled） ============
  describe('全选范围', () => {
    const data = [
      { key: 1, name: '张三', age: 20, disabled: false },
      { key: 2, name: '李四', age: 25, disabled: true },
      { key: 3, name: '王五', age: 30, disabled: false },
    ];

    it('全选时跳过 disabled 行', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: {
            type: 'checkbox',
            getCheckboxProps: (record) => ({ disabled: record.disabled }),
          },
        },
      });
      const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
      await headerCheckbox.setChecked();
      const emitted = wrapper.emitted('update:selectedRowKeys');
      const keys = emitted[emitted.length - 1][0];
      // 只选中 key 1 和 3，不选 2
      expect(keys).toHaveLength(2);
      expect(keys).toEqual(expect.arrayContaining([1, 3]));
      expect(keys).not.toContain(2);
    });

    it('取消全选时清空所有选中', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: {
            type: 'checkbox',
            getCheckboxProps: (record) => ({ disabled: record.disabled }),
          },
        },
      });
      const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
      await headerCheckbox.setChecked();
      await headerCheckbox.setChecked(false);
      const emitted = wrapper.emitted('update:selectedRowKeys');
      const keys = emitted[emitted.length - 1][0];
      expect(keys).toHaveLength(0);
    });

    it('全选后 isAllSelected = true（仅可选行全选）', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: {
            type: 'checkbox',
            getCheckboxProps: (record) => ({ disabled: record.disabled }),
          },
        },
      });
      const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
      await headerCheckbox.setChecked();
      expect(headerCheckbox.element.checked).toBe(true);
    });
  });

  // ============ fix5: 受控模式 + 回调 ============
  describe('受控模式', () => {
    it('传入 selectedRowKeys → 受控模式，点击后 emit 但 Set 由 Prop 驱动', async () => {
      const data = [
        { key: 1, name: '张三', age: 20 },
        { key: 2, name: '李四', age: 25 },
      ];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: {
            type: 'checkbox',
            selectedRowKeys: [1],
          },
        },
      });
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      // 初始 key=1 选中
      expect(checkboxes.at(1).element.checked).toBe(true);

      // 点击 key=2 选中
      await checkboxes.at(2).setChecked();
      const emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted).toBeTruthy();
      const lastEmit = emitted[emitted.length - 1][0];
      expect(lastEmit).toEqual(expect.arrayContaining([1, 2]));

      // 受控模式：Prop 未变化时，UI 应回滚到 Prop 状态（key=2 不应保持选中）
      // 因为 Prop selectedRowKeys 仍是 [1]
      await wrapper.vm.$nextTick();
      expect(checkboxes.at(2).element.checked).toBe(false);
    });

    it('未传入 selectedRowKeys → 非受控模式，点击直接修改内部 Set', async () => {
      const data = [
        { key: 1, name: '张三', age: 20 },
        { key: 2, name: '李四', age: 25 },
      ];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: { type: 'checkbox' },
        },
      });
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      await checkboxes.at(2).setChecked();
      // 非受控：内部 Set 立即生效
      expect(checkboxes.at(2).element.checked).toBe(true);
    });
  });

  describe('选择回调', () => {
    const data = [
      { key: 1, name: '张三', age: 20 },
      { key: 2, name: '李四', age: 25 },
    ];

    it('点击行 checkbox → 调用 onSelect(record, selected, selectedRows, nativeEvent)', async () => {
      const onSelect = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: { type: 'checkbox', onSelect },
        },
      });
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      await checkboxes.at(1).setChecked();
      expect(onSelect).toHaveBeenCalledTimes(1);
      const args = onSelect.mock.calls[0];
      expect(args[0]).toEqual({ key: 1, name: '张三', age: 20 }); // record
      expect(args[1]).toBe(true); // selected
      expect(Array.isArray(args[2])).toBe(true); // selectedRows
      expect(args[3]).toBeInstanceOf(Event); // nativeEvent
    });

    it('点击全选 → 调用 onSelectAll(selected, selectedRows, changeRows)', async () => {
      const onSelectAll = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: { type: 'checkbox', onSelectAll },
        },
      });
      const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
      await headerCheckbox.setChecked();
      expect(onSelectAll).toHaveBeenCalledTimes(1);
      const args = onSelectAll.mock.calls[0];
      expect(args[0]).toBe(true); // selected
      expect(args[1]).toHaveLength(2); // selectedRows
      expect(args[2]).toHaveLength(2); // changeRows
    });

    it('onChange 回调接收 (selectedRowKeys, selectedRows)', async () => {
      const onChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: { type: 'checkbox', onChange },
        },
      });
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      await checkboxes.at(1).setChecked();
      expect(onChange).toHaveBeenCalledTimes(1);
      const args = onChange.mock.calls[0];
      expect(args[0]).toEqual(expect.arrayContaining([1])); // keys
      expect(args[1]).toEqual(expect.arrayContaining([data[0]])); // rows
    });
  });

  describe('radio 单选', () => {
    const data = [
      { key: 1, name: '张三', age: 20 },
      { key: 2, name: '李四', age: 25 },
    ];

    it('每行渲染 radio，表头不渲染选择控件', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: { type: 'radio' },
        },
      });

      expect(wrapper.find('thead input').exists()).toBe(false);
      expect(wrapper.findAll('tbody input[type="radio"]')).toHaveLength(2);
    });

    it('选择另一行时仅保留一个 key', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: baseColumns,
          dataSource: data,
          rowSelection: { type: 'radio' },
        },
      });
      const radios = wrapper.findAll('tbody input[type="radio"]');

      await radios.at(0).setChecked();
      await radios.at(1).setChecked();

      const emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted[emitted.length - 1][0]).toEqual([2]);
      expect(radios.at(0).element.checked).toBe(false);
      expect(radios.at(1).element.checked).toBe(true);
    });
  });
});

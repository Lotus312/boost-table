import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';
import {
  toggleFilterItem,
  confirmFilter,
} from '../helpers/popover';

/**
 * Step 24-5: 树形数据 + 排序/筛选/选择态组合集成测试
 */

describe('Step 24-5: 树形数据组合集成', () => {
  const treeData = [
    { key: 1, name: 'Jack', age: 30, gender: 'boy', children: [
      { key: 11, name: 'Lucy', age: 10, gender: 'girl' },
      { key: 12, name: 'Tom', age: 12, gender: 'boy' },
    ]},
    { key: 2, name: 'Jerry', age: 25, gender: 'boy', children: [
      { key: 21, name: 'Anna', age: 8, gender: 'girl' },
    ]},
    { key: 3, name: 'Bob', age: 40, gender: 'boy' },
  ];

  const columns = [
    {
      dataIndex: 'name',
      title: '姓名',
      width: 200,
      sorter: (a, b) => a.name.localeCompare(b.name),
      filters: [
        { text: 'Jack', value: 'Jack' },
        { text: 'Lucy', value: 'Lucy' },
        { text: 'Tom', value: 'Tom' },
      ],
      onFilter: (value, record) => record.name === value,
    },
    { dataIndex: 'age', title: '年龄', width: 100 },
    { dataIndex: 'gender', title: '性别', width: 100 },
  ];

  // ============================================================
  // 场景 1：树形 + 排序
  // ============================================================
  describe('场景 1：树形 + 排序', () => {
    it('排序作用于根节点，子节点跟随', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: treeData,
          defaultExpandedRowKeys: [1],
        },
      });

      // 排序 name 列
      await wrapper.find('.boost-table-column-sorters').trigger('click');

      const rows = wrapper.findAll('.boost-table-row');
      // 排序后根节点顺序：Jerry, Jack(+children), Bob
      expect(rows.at(0).text()).toContain('Jerry');
      expect(rows.at(1).text()).toContain('Jack');
      // Jack 的子节点跟随
      expect(rows.at(2).text()).toContain('Tom');
      expect(rows.at(3).text()).toContain('Lucy');
      expect(rows.at(4).text()).toContain('Bob');
    });
  });

  // ============================================================
  // 场景 2：树形 + 筛选
  // ============================================================
  describe('场景 2：树形 + 筛选', () => {
    it('筛选作用于根节点并保留匹配父行的子树', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: treeData },
      });

      // 筛选 name = Jack
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // Jack
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const rows = wrapper.findAll('.boost-table-row');
      // 筛选后只剩 Jack（根节点）
      expect(rows.length).toBe(1);
      expect(rows.at(0).text()).toContain('Jack');
    });
  });

  // ============================================================
  // 场景 3：树形 + 选择态
  // ============================================================
  describe('场景 3：树形 + 选择态', () => {
    it('展开后选择子节点 → 选择回调包含子节点', async () => {
      const onChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: treeData,
          rowSelection: { type: 'checkbox', onChange },
        },
      });

      // 展开 parent1
      await wrapper.find('.boost-table-row-collapsed').trigger('click');

      // 选择第二行（child1-1 = Lucy）
      const checkboxes = wrapper.findAll('.boost-table-row input[type="checkbox"]');
      await checkboxes.at(1).setChecked(true);

      expect(onChange).toHaveBeenCalled();
      const [selectedKeys, selectedRows] = onChange.mock.calls[0];
      expect(selectedKeys).toContain(11);
      expect(selectedRows.some((r) => r.name === 'Lucy')).toBe(true);
    });

    it('全选 → 包含所有可见行（展开的子节点）', async () => {
      const onChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: treeData,
          rowSelection: { type: 'checkbox', onChange },
          defaultExpandedRowKeys: [1],
        },
      });

      // 全选
      const selectAllCheckbox = wrapper.find('.boost-table-cell--selection input[type="checkbox"]');
      await selectAllCheckbox.setChecked(true);

      expect(onChange).toHaveBeenCalled();
      const [selectedKeys] = onChange.mock.calls[0];
      // 应包含所有可见行：1, 11, 12, 2, 3
      expect(selectedKeys).toHaveLength(5);
    });

    it('子节点折叠后继续选择其他行，selectedRows 保留已选子节点', async () => {
      const onChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: treeData,
          rowSelection: { type: 'checkbox', onChange },
          defaultExpandedRowKeys: [1],
        },
      });

      const checkboxes = wrapper.findAll('.boost-table-row input[type="checkbox"]');
      await checkboxes.at(1).setChecked(true); // Lucy
      await wrapper.find('.boost-table-row-expanded').trigger('click'); // 折叠 Jack

      const collapsedCheckboxes = wrapper.findAll('.boost-table-row input[type="checkbox"]');
      await collapsedCheckboxes.at(1).setChecked(true); // Jerry

      const [selectedKeys, selectedRows] = onChange.mock.calls[onChange.mock.calls.length - 1];
      expect(selectedKeys).toEqual([11, 2]);
      expect(selectedRows.map((record) => record.name)).toEqual(['Lucy', 'Jerry']);
    });
  });

  // ============================================================
  // 场景 4：树形 + 受控展开 + 排序
  // ============================================================
  describe('场景 4：树形 + 受控展开 + 排序', () => {
    it('受控展开 + 排序正常工作', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: treeData,
          expandedRowKeys: [1],
        },
      });

      // 初始展开 parent1
      expect(wrapper.findAll('.boost-table-row').length).toBe(5);

      // 排序
      await wrapper.find('.boost-table-column-sorters').trigger('click');

      // 排序后 parent1 仍然展开
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(5);
      // 排序后根节点顺序：Jerry, Jack(+children), Bob
      expect(rows.at(1).text()).toContain('Jack');
      // Jack 的子节点跟随
      expect(rows.at(2).text()).toContain('Tom');
    });
  });

  // ============================================================
  // 场景 5：树形 + expandRowByClick + 选择态
  // ============================================================
  describe('场景 5：树形 + expandRowByClick + 选择态', () => {
    it('点击行展开不影响选择框', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: treeData,
          expandRowByClick: true,
          rowSelection: { type: 'checkbox' },
        },
      });

      // 点击 parent1 行展开
      const rows = wrapper.findAll('.boost-table-row');
      await rows.at(0).trigger('click');

      // 展开后 5 行
      expect(wrapper.findAll('.boost-table-row').length).toBe(5);

      // 选择框未被触发（因为点击的是行，不是 checkbox）
      const checkedBoxes = wrapper.findAll('.boost-table-row input[type="checkbox"]:checked');
      expect(checkedBoxes.length).toBe(0);
    });
  });

  // ============================================================
  // 场景 6：树形 + 分页
  // ============================================================
  describe('场景 6：树形 + 分页', () => {
    it('树形数据 + client 分页 → 分页作用于根节点', () => {
      const bigTreeData = Array.from({ length: 15 }).map((_, i) => ({
        key: i + 1,
        name: `parent${i + 1}`,
        age: 20 + i,
        children: [
          { key: `${i + 1}-1`, name: `child${i + 1}-1`, age: 5 },
        ],
      }));

      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: bigTreeData,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });

      // 第 1 页：10 个根节点
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(10);
    });
  });

  // ============================================================
  // 场景 7：多级树形展开
  // ============================================================
  describe('场景 7：多级树形展开', () => {
    it('三级树形数据逐级展开', async () => {
      const deepTree = [
        { key: 1, name: 'L1', children: [
          { key: 11, name: 'L2', children: [
            { key: 111, name: 'L3', children: [
              { key: 1111, name: 'L4' },
            ]},
          ]},
        ]},
      ];

      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: deepTree },
      });

      // 初始 1 行
      expect(wrapper.findAll('.boost-table-row').length).toBe(1);

      // 展开 L1
      await wrapper.find('.boost-table-row-collapsed').trigger('click');
      expect(wrapper.findAll('.boost-table-row').length).toBe(2);

      // 展开 L2
      await wrapper.find('.boost-table-row-collapsed').trigger('click');
      expect(wrapper.findAll('.boost-table-row').length).toBe(3);

      // 展开 L3
      await wrapper.find('.boost-table-row-collapsed').trigger('click');
      expect(wrapper.findAll('.boost-table-row').length).toBe(4);

      // 验证缩进
      const indents = wrapper.findAll('.boost-table-row-indent');
      expect(indents.at(0).attributes('style')).toContain('padding-left: 0px');  // L1
      expect(indents.at(1).attributes('style')).toContain('padding-left: 20px'); // L2
      expect(indents.at(2).attributes('style')).toContain('padding-left: 40px'); // L3
      expect(indents.at(3).attributes('style')).toContain('padding-left: 60px'); // L4
    });
  });
});

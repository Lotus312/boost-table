import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';
import {
  toggleFilterItem,
  confirmFilter,
} from '../helpers/popover';

describe('BoostTable 展开行组合集成测试', () => {
  const data = [
    { key: 1, name: 'Alice', age: 28, status: 'active' },
    { key: 2, name: 'Bob', age: 34, status: 'inactive' },
    { key: 3, name: 'Cathy', age: 22, status: 'active' },
  ];

  const columns = [
    { dataIndex: 'name', title: '姓名', width: 200 },
    { dataIndex: 'age', title: '年龄', width: 100, sorter: (a, b) => a.age - b.age },
    { dataIndex: 'status', title: '状态', width: 100, filters: [{ text: 'active', value: 'active' }], onFilter: (value, record) => record.status === value },
  ];

  const expandedRowRender = (record) => `详情：${record.name}（${record.status}）`;

  // ============================================================
  // 展开行 + 选择态
  // ============================================================
  describe('展开行 + 选择态', () => {
    it('展开行不影响选择态', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          expandedRowRender,
          rowSelection: { type: 'checkbox' },
        },
      });

      // 选择第一行
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      // 第一个 checkbox 是全选，第二个是第一行
      await checkboxes.at(1).setChecked();

      // 展开第一行
      const expandIcon = wrapper.find('.boost-table-row-collapsed');
      await expandIcon.trigger('click');

      // 选择态保持
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(1);
      expect(checkboxes.at(1).element.checked).toBe(true);
    });
  });

  // ============================================================
  // 展开行 + 排序
  // ============================================================
  describe('展开行 + 排序', () => {
    it('排序后展开行内容正确', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          expandedRowRender,
        },
      });

      // 展开第一行（Alice）
      let expandIcons = wrapper.findAll('.boost-table-row-collapsed');
      await expandIcons.at(0).trigger('click');
      expect(wrapper.find('.boost-table-expanded-row').text()).toContain('详情：Alice');

      // 收起
      await wrapper.find('.boost-table-row-expanded').trigger('click');

      // 排序：按年龄降序（Bob 34, Alice 28, Cathy 22）
      const sortTrigger = wrapper.find('.boost-table-column-sorters');
      await sortTrigger.trigger('click');

      // 展开第一行（现在是 Bob）
      expandIcons = wrapper.findAll('.boost-table-row-collapsed');
      await expandIcons.at(0).trigger('click');
      expect(wrapper.find('.boost-table-expanded-row').text()).toContain('详情：Bob');
    });
  });

  // ============================================================
  // 展开行 + 筛选
  // ============================================================
  describe('展开行 + 筛选', () => {
    it('筛选后展开行内容正确', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          expandedRowRender,
        },
      });

      // 筛选 active（Alice, Cathy）
      const filterTrigger = wrapper.find('.boost-table-filter-trigger');
      await filterTrigger.trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // 2 行（Alice, Cathy）
      expect(wrapper.findAll('.boost-table-row').length).toBe(2);

      // 展开第一行（Alice）
      const expandIcon = wrapper.find('.boost-table-row-collapsed');
      await expandIcon.trigger('click');
      expect(wrapper.find('.boost-table-expanded-row').text()).toContain('详情：Alice');
    });
  });

  // ============================================================
  // 展开行 + 分页
  // ============================================================
  describe('展开行 + 分页', () => {
    it('切换到其他页后展开行不显示', async () => {
      const largeData = Array.from({ length: 15 }, (_, i) => ({
        key: i + 1,
        name: `User${i + 1}`,
        age: 20 + i,
      }));
      const simpleColumns = [
        { dataIndex: 'name', title: '姓名', width: 200 },
        { dataIndex: 'age', title: '年龄', width: 100 },
      ];

      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: largeData,
          expandedRowRender,
          pagination: { pageSize: 10, current: 1 },
        },
      });

      // 展开第一页第一行
      const expandIcon = wrapper.find('.boost-table-row-collapsed');
      await expandIcon.trigger('click');
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(1);

      // 切换到第二页（受控分页）
      await wrapper.setProps({ pagination: { pageSize: 10, current: 2 } });

      // 第二页无展开行（key=1 不在第二页）
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(0);
    });
  });

  // ============================================================
  // 展开行 + expandRowByClick + 选择态
  // ============================================================
  describe('展开行 + expandRowByClick + 选择态', () => {
    it('点击选择 checkbox 不触发展开', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          expandedRowRender,
          expandRowByClick: true,
          rowSelection: { type: 'checkbox' },
        },
      });

      // 点击 checkbox 不应触发展开
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      await checkboxes.at(1).setChecked();

      // 无展开行
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(0);
      // 选择态生效
      expect(checkboxes.at(1).element.checked).toBe(true);
    });
  });

  // ============================================================
  // 多行展开
  // ============================================================
  describe('多行展开', () => {
    it('可同时展开多行', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          expandedRowRender,
        },
      });

      // 展开第一行和第三行
      const expandIcons = wrapper.findAll('.boost-table-row-collapsed');
      await expandIcons.at(0).trigger('click');
      await expandIcons.at(2).trigger('click');

      // 2 个展开行
      const expandedRows = wrapper.findAll('.boost-table-expanded-row');
      expect(expandedRows.length).toBe(2);
      expect(expandedRows.at(0).text()).toContain('详情：Alice');
      expect(expandedRows.at(1).text()).toContain('详情：Cathy');
    });
  });
});

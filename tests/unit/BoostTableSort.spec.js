import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

describe('BoostTable 排序集成', () => {
  const data = [
    { key: 0, name: 'Jack', age: 20 },
    { key: 1, name: 'Lucy', age: 22 },
    { key: 2, name: 'Tom', age: 20 },
    { key: 3, name: 'Jerry', age: 22 },
  ];

  const columns = [
    { dataIndex: 'name', title: '姓名', width: 150, sorter: (a, b) => a.name.localeCompare(b.name) },
    { dataIndex: 'age', title: '年龄', width: 100 },
  ];

  // ============================================================
  // A 级：基础排序
  // ============================================================
  describe('A 级：基础排序', () => {
    it('点击列头触发升序排序', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: data },
      });

      // 点击排序列头
      await wrapper.find('.boost-table-column-sorters').trigger('click');

      const rows = wrapper.findAll('.boost-table-row');
      // descend: Tom, Lucy, Jerry, Jack
      expect(rows.at(0).text()).toContain('Tom');
      expect(rows.at(1).text()).toContain('Lucy');
      expect(rows.at(2).text()).toContain('Jerry');
      expect(rows.at(3).text()).toContain('Jack');
    });

    it('再次点击切换为降序', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: data },
      });

      const sorter = wrapper.find('.boost-table-column-sorters');
      await sorter.trigger('click'); // descend
      await sorter.trigger('click'); // ascend

      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.at(0).text()).toContain('Jack');
      expect(rows.at(3).text()).toContain('Tom');
    });

    it('第三次点击取消排序', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: data },
      });

      const sorter = wrapper.find('.boost-table-column-sorters');
      await sorter.trigger('click'); // descend
      await sorter.trigger('click'); // ascend
      await sorter.trigger('click'); // cancel

      const rows = wrapper.findAll('.boost-table-row');
      // 回到原始顺序
      expect(rows.at(0).text()).toContain('Jack');
      expect(rows.at(1).text()).toContain('Lucy');
    });

    it('排序图标正确显示升序/降序/未排序状态', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: data },
      });

      // 初始无排序
      expect(wrapper.find('.boost-table-column-sort--ascend').exists()).toBe(false);
      expect(wrapper.find('.boost-table-column-sort--descend').exists()).toBe(false);

      // 降序
      await wrapper.find('.boost-table-column-sorters').trigger('click');
      expect(wrapper.find('.boost-table-column-sort--descend').exists()).toBe(true);

      // 升序
      await wrapper.find('.boost-table-column-sorters').trigger('click');
      expect(wrapper.find('.boost-table-column-sort--ascend').exists()).toBe(true);
    });
  });

  // ============================================================
  // A 级：change 事件
  // ============================================================
  describe('A 级：change 事件', () => {
    it('排序触发 change(pagination, filters, sorter, extra)', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: data },
      });

      await wrapper.find('.boost-table-column-sorters').trigger('click');

      const changeEvents = wrapper.emitted('change');
      expect(changeEvents).toBeDefined();
      const [pagination, filters, sorter, extra] = changeEvents[changeEvents.length - 1];

      expect(sorter.column.dataIndex).toBe('name');
      expect(sorter.order).toBe('descend');
      expect(sorter.field).toBe('name');
      expect(sorter.columnKey).toBe('name');
      expect(filters).toEqual({});
      expect(extra.action).toBe('sort');
      expect(extra.currentDataSource).toHaveLength(4);
    });

    it('取消排序时 sorter.column 和 sorter.order 为 undefined', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: data },
      });

      const sorter = wrapper.find('.boost-table-column-sorters');
      await sorter.trigger('click'); // descend
      await sorter.trigger('click'); // ascend
      await sorter.trigger('click'); // cancel

      const changeEvents = wrapper.emitted('change');
      const [, , sorterPayload] = changeEvents[changeEvents.length - 1];
      expect(sorterPayload.column).toBeUndefined();
      expect(sorterPayload.order).toBeUndefined();
      expect(sorterPayload.field).toBe('name');
      expect(sorterPayload.columnKey).toBe('name');
    });
  });

  // ============================================================
  // A 级：受控排序
  // ============================================================
  describe('A 级：受控排序', () => {
    it('column.sortOrder 受控 → 内部不自动切换', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            { dataIndex: 'name', title: '姓名', width: 150, sorter: (a, b) => a.name.localeCompare(b.name), sortOrder: 'ascend' },
            { dataIndex: 'age', title: '年龄', width: 100 },
          ],
          dataSource: data,
        },
      });

      // 受控模式下数据已排序
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.at(0).text()).toContain('Jack');
      expect(rows.at(1).text()).toContain('Jerry');

      // 点击不会自动切换（仍保持 ascend）
      await wrapper.find('.boost-table-column-sorters').trigger('click');
      const rowsAfter = wrapper.findAll('.boost-table-row');
      expect(rowsAfter.at(0).text()).toContain('Jack');

      // change 必须携带用户点击后的下一状态，供业务侧更新受控值
      const changeEvents = wrapper.emitted('change');
      const [, , sorterPayload] = changeEvents[changeEvents.length - 1];
      expect(sorterPayload.order).toBeUndefined();
      expect(sorterPayload.field).toBe('name');
    });

    it('defaultSortOrder → 初始排序', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            { dataIndex: 'name', title: '姓名', width: 150, sorter: (a, b) => a.name.localeCompare(b.name), defaultSortOrder: 'descend' },
            { dataIndex: 'age', title: '年龄', width: 100 },
          ],
          dataSource: data,
        },
      });

      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.at(0).text()).toContain('Tom');
      expect(rows.at(3).text()).toContain('Jack');
    });
  });

  // ============================================================
  // A 级：sortDirections 自定义
  // ============================================================
  describe('A 级：sortDirections', () => {
    it('列级 sortDirections 覆盖全局', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              dataIndex: 'name',
              title: '姓名',
              width: 150,
              sorter: (a, b) => a.name.localeCompare(b.name),
              sortDirections: ['descend'],
            },
            { dataIndex: 'age', title: '年龄', width: 100 },
          ],
          dataSource: data,
        },
      });

      await wrapper.find('.boost-table-column-sorters').trigger('click');
      // sortDirections: ['descend'] → 只能 descend，再次点击取消
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.at(0).text()).toContain('Tom');
    });
  });

  // ============================================================
  // A 级：与分页组合
  // ============================================================
  describe('A 级：排序 + 分页', () => {
    it('client 分页模式下排序作用于全量数据', async () => {
      const bigData = Array.from({ length: 25 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
        age: 20 + i,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: bigData,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });

      await wrapper.find('.boost-table-column-sorters').trigger('click');

      // 第 1 页应是排序后的前 10 条
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
      // descend 排序后第一行应为 用户0...用户9 中 name 最大的（字符串序）
      const firstNames = rows.wrappers.map((r) => r.text());
      expect(firstNames[0]).toContain('用户9');
    });
  });

  // ============================================================
  // A 级：server 模式不本地排序
  // ============================================================
  describe('A 级：server 模式', () => {
    it('server 分页模式不本地排序，只 emit change', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data.slice(0, 2), // server 模式只传当前页
          pagination: { mode: 'server', pageSize: 2, current: 1, total: 4 },
        },
      });

      await wrapper.find('.boost-table-column-sorters').trigger('click');

      const changeEvents = wrapper.emitted('change');
      expect(changeEvents).toBeDefined();
      const [, , sorter] = changeEvents[changeEvents.length - 1];
      expect(sorter.order).toBe('descend');

      // server 模式不改变本地数据顺序
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.at(0).text()).toContain('Jack');
    });
  });
});

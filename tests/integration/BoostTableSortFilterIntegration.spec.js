import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';
import {
  toggleFilterItem,
  confirmFilter,
} from '../helpers/popover';

/**
 * Step 23-5: 排序+筛选+分页+虚拟滚动组合集成测试
 * 覆盖多特性交叉场景
 */

function generateData(count) {
  return Array.from({ length: count }).map((_, i) => ({
    key: i,
    name: ['Jack', 'Lucy', 'Tom', 'Jerry'][i % 4],
    age: 20 + (i % 10),
    gender: i % 2 === 0 ? 'boy' : 'girl',
    score: Math.floor(Math.random() * 100),
  }));
}

const sortFilterColumns = [
  {
    dataIndex: 'name',
    title: '姓名',
    width: 150,
    sorter: (a, b) => a.name.localeCompare(b.name),
    filters: [
      { text: 'Jack', value: 'Jack' },
      { text: 'Lucy', value: 'Lucy' },
      { text: 'Tom', value: 'Tom' },
      { text: 'Jerry', value: 'Jerry' },
    ],
    onFilter: (value, record) => record.name === value,
  },
  {
    dataIndex: 'age',
    title: '年龄',
    width: 100,
    sorter: (a, b) => a.age - b.age,
  },
  {
    dataIndex: 'gender',
    title: '性别',
    width: 100,
    filters: [
      { text: '男', value: 'boy' },
      { text: '女', value: 'girl' },
    ],
    onFilter: (value, record) => record.gender === value,
  },
  { dataIndex: 'score', title: '分数', width: 100 },
];

describe('Step 23-5: 排序+筛选+分页+虚拟滚动组合', () => {
  // ============================================================
  // 场景 1：排序 + 筛选（无分页）
  // ============================================================
  describe('场景 1：排序 + 筛选', () => {
    it('先筛选再排序 → 排序作用于筛选后的数据', async () => {
      const data = generateData(8);
      const wrapper = mount(BoostTable, {
        propsData: { columns: sortFilterColumns, dataSource: data },
      });

      // 筛选 name = Jack
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // Jack
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // 排序 name 列（ascend）
      const sorters = wrapper.findAll('.boost-table-column-sorters');
      await sorters.at(0).trigger('click'); // name 列排序

      const rows = wrapper.findAll('.boost-table-row');
      // 筛选后只有 Jack 行（8 条中 2 条是 Jack）
      expect(rows.length).toBe(2);
      rows.wrappers.forEach((r) => {
        expect(r.text()).toContain('Jack');
      });
    });

    it('先排序再筛选 → 筛选作用于排序后的数据', async () => {
      const data = generateData(8);
      const wrapper = mount(BoostTable, {
        propsData: { columns: sortFilterColumns, dataSource: data },
      });

      // 排序 age 列（ascend）
      const sorters = wrapper.findAll('.boost-table-column-sorters');
      await sorters.at(1).trigger('click'); // age 列排序

      // 筛选 gender = boy
      const triggers = wrapper.findAll('.boost-table-filter-trigger');
      await triggers.at(1).trigger('click'); // gender 列
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // boy
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const rows = wrapper.findAll('.boost-table-row');
      // 筛选后只有 boy 行（4 条）
      expect(rows.length).toBe(4);
      rows.wrappers.forEach((r) => {
        expect(r.text()).toContain('boy');
      });

      // 验证排序生效（age 升序）
      const ages = rows.wrappers.map((r) => {
        const text = r.text();
        const match = text.match(/\b(\d{2})\b/);
        return match ? parseInt(match[1]) : 0;
      });
      expect(ages).toEqual([...ages].sort((a, b) => a - b));
    });
  });

  // ============================================================
  // 场景 2：排序 + 筛选 + 分页
  // ============================================================
  describe('场景 2：排序 + 筛选 + 分页', () => {
    it('三特性组合：筛选后排序后分页', async () => {
      const data = generateData(20);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: sortFilterColumns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 5, current: 1 },
        },
      });

      // 筛选 gender = boy（10 条）
      const triggers = wrapper.findAll('.boost-table-filter-trigger');
      await triggers.at(1).trigger('click'); // gender 列
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // boy
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // 排序 age 列（descend）
      const sorters = wrapper.findAll('.boost-table-column-sorters');
      await sorters.at(1).trigger('click'); // age 列排序

      // 验证分页
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(5); // pageSize=5

      // 验证筛选生效
      rows.wrappers.forEach((r) => {
        expect(r.text()).toContain('boy');
      });

      // 验证 change 事件包含完整状态
      const changeEvents = wrapper.emitted('change');
      const [pagination, filters, sorter, extra] = changeEvents[changeEvents.length - 1];
      expect(filters.gender).toEqual(['boy']);
      expect(sorter.field).toBe('age');
      expect(sorter.order).toBe('descend');
      expect(pagination.current).toBe(1);
      expect(pagination.pageSize).toBe(5);
    });

    it('筛选重置分页到第 1 页', async () => {
      const data = generateData(20);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: sortFilterColumns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 5, current: 2 },
        },
      });

      // 在第 2 页时筛选
      const triggers = wrapper.findAll('.boost-table-filter-trigger');
      await triggers.at(1).trigger('click'); // gender 列
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // boy
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // change 事件应包含 current: 1
      const changeEvents = wrapper.emitted('change');
      const [pagination] = changeEvents[changeEvents.length - 1];
      expect(pagination.current).toBe(1);
    });
  });

  // ============================================================
  // 场景 3：排序 + 虚拟滚动
  // ============================================================
  describe('场景 3：排序 + 虚拟滚动', () => {
    it('虚拟模式下排序正常工作', async () => {
      const data = generateData(100);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: sortFilterColumns,
          dataSource: Object.freeze(data),
          virtual: true,
          rowHeight: 40,
          scroll: { y: 200 },
          pagination: false,
        },
      });

      // 验证虚拟模式启用
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(true);

      // 排序 name 列
      await wrapper.find('.boost-table-column-sorters').trigger('click');

      // 验证可见行是排序后的
      const visibleRows = wrapper.findAll('.boost-table-row--virtual');
      expect(visibleRows.length).toBeGreaterThan(0);

      // 第一行应为 Tom（降序）
      expect(visibleRows.at(0).text()).toContain('Tom');
    });
  });

  // ============================================================
  // 场景 4：筛选 + 虚拟滚动
  // ============================================================
  describe('场景 4：筛选 + 虚拟滚动', () => {
    it('虚拟模式下筛选正常工作', async () => {
      const data = generateData(100);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: sortFilterColumns,
          dataSource: Object.freeze(data),
          virtual: true,
          rowHeight: 40,
          scroll: { y: 200 },
          pagination: false,
        },
      });

      // 筛选 name = Jack
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // Jack
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // 验证可见行均为 Jack
      const visibleRows = wrapper.findAll('.boost-table-row--virtual');
      expect(visibleRows.length).toBeGreaterThan(0);
      visibleRows.wrappers.forEach((r) => {
        expect(r.text()).toContain('Jack');
      });
    });
  });

  // ============================================================
  // 场景 5：全特性组合（排序 + 筛选 + 虚拟滚动）
  // ============================================================
  describe('场景 5：排序 + 筛选 + 虚拟滚动', () => {
    it('三特性组合：虚拟模式下筛选+排序', async () => {
      const data = generateData(100);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: sortFilterColumns,
          dataSource: Object.freeze(data),
          virtual: true,
          rowHeight: 40,
          scroll: { y: 200 },
          pagination: false,
        },
      });

      // 筛选 gender = boy
      const triggers = wrapper.findAll('.boost-table-filter-trigger');
      await triggers.at(1).trigger('click'); // gender 列
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // boy
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // 排序 age 列
      const sorters = wrapper.findAll('.boost-table-column-sorters');
      await sorters.at(1).trigger('click'); // age 列排序

      // 验证可见行均为 boy
      const visibleRows = wrapper.findAll('.boost-table-row--virtual');
      expect(visibleRows.length).toBeGreaterThan(0);
      visibleRows.wrappers.forEach((r) => {
        expect(r.text()).toContain('boy');
      });

      // 验证 change 事件
      const changeEvents = wrapper.emitted('change');
      const [, filters, sorter] = changeEvents[changeEvents.length - 1];
      expect(filters.gender).toEqual(['boy']);
      expect(sorter.field).toBe('age');
      expect(sorter.order).toBe('descend');
    });
  });

  // ============================================================
  // 场景 6：受控排序 + 受控筛选
  // ============================================================
  describe('场景 6：受控排序 + 受控筛选', () => {
    it('column.sortOrder + filteredValue 同时受控', () => {
      const data = generateData(8);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...sortFilterColumns[0],
              sortOrder: 'ascend',
              filteredValue: ['Lucy'],
            },
            sortFilterColumns[1],
            sortFilterColumns[2],
          ],
          dataSource: data,
        },
      });

      const rows = wrapper.findAll('.boost-table-row');
      // 筛选 Lucy + 排序 ascend
      expect(rows.length).toBe(2); // 8 条中 2 条 Lucy
      rows.wrappers.forEach((r) => {
        expect(r.text()).toContain('Lucy');
      });
    });
  });

  // ============================================================
  // 场景 7：server 模式（排序 + 筛选不本地处理）
  // ============================================================
  describe('场景 7：server 模式', () => {
    it('server 模式排序+筛选只 emit change，不改变本地数据', async () => {
      const data = generateData(4);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: sortFilterColumns,
          dataSource: data,
          pagination: { mode: 'server', pageSize: 4, current: 1, total: 100 },
        },
      });

      // 排序
      await wrapper.find('.boost-table-column-sorters').trigger('click');

      // 筛选
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const changeEvents = wrapper.emitted('change');
      const lastChange = changeEvents[changeEvents.length - 1];
      const [pagination, filters, sorter, extra] = lastChange;

      expect(sorter.order).toBe('descend');
      expect(filters.name).toEqual(['Jack']);
      expect(extra.action).toBe('filter');

      // 本地数据不变
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(4);
    });
  });

  // ============================================================
  // 场景 8：change 事件 extra.currentDataSource 正确性
  // ============================================================
  describe('场景 8：currentDataSource 正确性', () => {
    it('排序+筛选后 extra.currentDataSource 反映最终数据', async () => {
      const data = generateData(8);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: sortFilterColumns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });

      // 筛选 boy（4 条）
      const triggers = wrapper.findAll('.boost-table-filter-trigger');
      await triggers.at(1).trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const filterChangeEvents = wrapper.emitted('change');
      const filterChange = filterChangeEvents[filterChangeEvents.length - 1];
      expect(filterChange[3].currentDataSource).toHaveLength(4);

      // 排序
      const sorters = wrapper.findAll('.boost-table-column-sorters');
      await sorters.at(1).trigger('click'); // age 排序

      const sortChangeEvents = wrapper.emitted('change');
      const sortChange = sortChangeEvents[sortChangeEvents.length - 1];
      // 排序不改数据量，仍为筛选后的 4 条
      expect(sortChange[3].currentDataSource).toHaveLength(4);
    });
  });

  // ============================================================
  // 场景 9：排序 + 筛选 + 选择态组合
  // ============================================================
  describe('场景 9：排序 + 筛选 + 选择态', () => {
    it('筛选后选择行，再排序，选中态保持', async () => {
      const data = generateData(8);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: sortFilterColumns,
          dataSource: data,
          rowSelection: { type: 'checkbox' },
        },
      });

      // 筛选 boy
      const triggers = wrapper.findAll('.boost-table-filter-trigger');
      await triggers.at(1).trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // 选择第一行
      const rowCheckboxes = wrapper.findAll('.boost-table-row input[type="checkbox"]');
      await rowCheckboxes.at(0).setChecked(true);

      // 排序
      const sorters = wrapper.findAll('.boost-table-column-sorters');
      await sorters.at(1).trigger('click'); // age 排序

      // 选中态保持（选中行可能位置变化，但选中数不变）
      const selectedCheckboxes = wrapper.findAll('.boost-table-row input[type="checkbox"]:checked');
      expect(selectedCheckboxes.length).toBe(1);
    });
  });
});

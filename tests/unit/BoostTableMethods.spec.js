import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';
import {
  toggleFilterItem,
  confirmFilter,
} from '../helpers/popover';

describe('BoostTable Methods 实例方法', () => {
  const plainData = [
    { key: 1, name: 'Alice', age: 28, status: 'active' },
    { key: 2, name: 'Bob', age: 34, status: 'inactive' },
    { key: 3, name: 'Cathy', age: 22, status: 'active' },
    { key: 4, name: 'David', age: 45, status: 'active' },
    { key: 5, name: 'Eva', age: 31, status: 'inactive' },
  ];

  const plainColumns = [
    { dataIndex: 'name', title: '姓名', width: 200 },
    { dataIndex: 'age', title: '年龄', width: 100 },
    { dataIndex: 'status', title: '状态', width: 100 },
  ];

  // ============================================================
  // 27-1 数据查询方法
  // ============================================================
  describe('27-1 数据查询方法', () => {
    describe('getPageData()', () => {
      it('无分页时返回全部渲染数据', () => {
        const wrapper = mount(BoostTable, {
          propsData: { columns: plainColumns, dataSource: plainData },
        });

        const pageData = wrapper.vm.getPageData();
        expect(pageData).toHaveLength(5);
        expect(pageData[0].name).toBe('Alice');
        expect(pageData[4].name).toBe('Eva');
      });

      it('client 分页时返回当前页数据', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: plainData,
            pagination: { pageSize: 2, current: 1 },
          },
        });

        let pageData = wrapper.vm.getPageData();
        expect(pageData).toHaveLength(2);
        expect(pageData[0].name).toBe('Alice');
        expect(pageData[1].name).toBe('Bob');

        // 切换到第 3 页
        await wrapper.setProps({ pagination: { pageSize: 2, current: 3 } });
        pageData = wrapper.vm.getPageData();
        expect(pageData).toHaveLength(1);
        expect(pageData[0].name).toBe('Eva');
      });

      it('排序后返回排序后的数据', async () => {
        const columns = [
          { ...plainColumns[0] },
          { ...plainColumns[1], sorter: (a, b) => a.age - b.age },
          { ...plainColumns[2] },
        ];
        const wrapper = mount(BoostTable, {
          propsData: { columns, dataSource: plainData },
        });

        // 点击排序（降序）
        await wrapper.find('.boost-table-column-sorters').trigger('click');

        const pageData = wrapper.vm.getPageData();
        // 降序：David(45) > Bob(34) > Eva(31) > Alice(28) > Cathy(22)
        expect(pageData[0].name).toBe('David');
        expect(pageData[4].name).toBe('Cathy');
      });
    });

    describe('getFilteredData()', () => {
      it('无筛选时返回全部数据', () => {
        const wrapper = mount(BoostTable, {
          propsData: { columns: plainColumns, dataSource: plainData },
        });

        const filteredData = wrapper.vm.getFilteredData();
        expect(filteredData).toHaveLength(5);
      });

      it('筛选后返回过滤后的全量数据', async () => {
        const columns = [
          ...plainColumns.slice(0, 2),
          {
            ...plainColumns[2],
            filters: [
              { text: 'active', value: 'active' },
              { text: 'inactive', value: 'inactive' },
            ],
            onFilter: (value, record) => record.status === value,
          },
        ];
        const wrapper = mount(BoostTable, {
          propsData: { columns, dataSource: plainData },
        });

        // 打开筛选下拉
        await wrapper.find('.boost-table-filter-trigger').trigger('click');
        await wrapper.vm.$nextTick();
        // 勾选 active
        toggleFilterItem(0);
        await wrapper.vm.$nextTick();
        // 确认
        confirmFilter();
        await wrapper.vm.$nextTick();

        const filteredData = wrapper.vm.getFilteredData();
        // active: Alice, Cathy, David
        expect(filteredData).toHaveLength(3);
        expect(filteredData.map((r) => r.name)).toEqual(['Alice', 'Cathy', 'David']);
      });
    });
  });

  // ============================================================
  // 27-2 选择方法
  // ============================================================
  describe('27-2 选择方法', () => {
    describe('getSelectedRows()', () => {
      it('返回当前选中的行数据', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: plainData,
            rowSelection: { type: 'checkbox' },
          },
        });

        // 选择第一行和第三行
        const checkboxes = wrapper.findAll('input[type="checkbox"]');
        await checkboxes.at(1).setChecked(); // Alice
        await checkboxes.at(3).setChecked(); // Cathy

        const selectedRows = wrapper.vm.getSelectedRows();
        expect(selectedRows).toHaveLength(2);
        expect(selectedRows[0].name).toBe('Alice');
        expect(selectedRows[1].name).toBe('Cathy');
      });

      it('无选中时返回空数组', () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: plainData,
            rowSelection: { type: 'checkbox' },
          },
        });

        const selectedRows = wrapper.vm.getSelectedRows();
        expect(selectedRows).toEqual([]);
      });
    });

    describe('setSelectedRowKeys(keys)', () => {
      it('设置选中行（程序化）', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: plainData,
            rowSelection: { type: 'checkbox' },
          },
        });

        wrapper.vm.setSelectedRowKeys([2, 4]);
        await wrapper.vm.$nextTick();

        const selectedRows = wrapper.vm.getSelectedRows();
        expect(selectedRows).toHaveLength(2);
        expect(selectedRows[0].name).toBe('Bob');
        expect(selectedRows[1].name).toBe('David');
      });

      it('设置后 emit update:selectedRowKeys', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: plainData,
            rowSelection: { type: 'checkbox' },
          },
        });

        wrapper.vm.setSelectedRowKeys([1, 3]);
        await wrapper.vm.$nextTick();

        const events = wrapper.emitted('update:selectedRowKeys');
        expect(events).toBeTruthy();
        expect(events[events.length - 1][0]).toEqual([1, 3]);
      });

      it('受控模式只发布变更，不越权改写 selectedRowKeys 最终状态', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: plainData,
            rowSelection: {
              type: 'checkbox',
              selectedRowKeys: [1],
            },
          },
        });

        wrapper.vm.setSelectedRowKeys([2]);
        await wrapper.vm.$nextTick();

        expect(wrapper.vm.getSelectedRows().map((row) => row.key)).toEqual([1]);
        expect(wrapper.emitted('update:selectedRowKeys').at(-1)[0]).toEqual([2]);
      });
    });

    describe('clearSelected()', () => {
      it('清空选中状态', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: plainData,
            rowSelection: { type: 'checkbox' },
          },
        });

        // 先选中
        const checkboxes = wrapper.findAll('input[type="checkbox"]');
        await checkboxes.at(1).setChecked();

        // 清空
        wrapper.vm.clearSelected();
        await wrapper.vm.$nextTick();

        expect(wrapper.vm.getSelectedRows()).toEqual([]);
      });
    });
  });

  // ============================================================
  // 27-3 展开方法
  // ============================================================
  describe('27-3 展开方法', () => {
    const treeData = [
      { key: 1, name: 'Jack', children: [
        { key: 11, name: 'Jerry' },
        { key: 12, name: 'Tom' },
      ]},
      { key: 2, name: 'Lucy', children: [
        { key: 21, name: 'Lily' },
      ]},
      { key: 3, name: 'Bob' },
    ];

    describe('setExpandedRowKeys(keys)', () => {
      it('设置展开行（程序化）', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: treeData,
          },
        });

        wrapper.vm.setExpandedRowKeys([2]);
        await wrapper.vm.$nextTick();

        // Lucy 展开后的子节点 Lily 可见
        const rows = wrapper.findAll('.boost-table-row');
        const names = rows.wrappers.map((w) => w.text());
        expect(names.some((n) => n.includes('Lily'))).toBe(true);
      });

      it('受控模式只发布变更，不越权改写 expandedRowKeys 最终状态', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: treeData,
            expandedRowKeys: [1],
          },
        });

        wrapper.vm.setExpandedRowKeys([2]);
        await wrapper.vm.$nextTick();

        const names = wrapper.findAll('.boost-table-row').wrappers.map((w) => w.text());
        expect(names.some((name) => name.includes('Jerry'))).toBe(true);
        expect(names.some((name) => name.includes('Lily'))).toBe(false);
        expect(wrapper.emitted('update:expandedRowKeys').at(-1)[0]).toEqual([2]);
      });
    });

    describe('toggleRowExpanded(key, expanded?)', () => {
      it('展开指定行', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: treeData,
          },
        });

        wrapper.vm.toggleRowExpanded(1, true);
        await wrapper.vm.$nextTick();

        const rows = wrapper.findAll('.boost-table-row');
        const names = rows.wrappers.map((w) => w.text());
        expect(names.some((n) => n.includes('Jerry'))).toBe(true);
      });

      it('收起指定行', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: treeData,
            defaultExpandedRowKeys: [1],
          },
        });

        // 初始 Jerry 可见
        let rows = wrapper.findAll('.boost-table-row');
        let names = rows.wrappers.map((w) => w.text());
        expect(names.some((n) => n.includes('Jerry'))).toBe(true);

        wrapper.vm.toggleRowExpanded(1, false);
        await wrapper.vm.$nextTick();

        rows = wrapper.findAll('.boost-table-row');
        names = rows.wrappers.map((w) => w.text());
        expect(names.some((n) => n.includes('Jerry'))).toBe(false);
      });

      it('不传 expanded 参数则切换状态', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: treeData,
          },
        });

        // 展开
        wrapper.vm.toggleRowExpanded(1);
        await wrapper.vm.$nextTick();
        let rows = wrapper.findAll('.boost-table-row');
        expect(rows.wrappers.some((w) => w.text().includes('Jerry'))).toBe(true);

        // 收起
        wrapper.vm.toggleRowExpanded(1);
        await wrapper.vm.$nextTick();
        rows = wrapper.findAll('.boost-table-row');
        expect(rows.wrappers.some((w) => w.text().includes('Jerry'))).toBe(false);
      });
    });

    describe('expandAll()', () => {
      it('展开所有树形行', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: treeData,
          },
        });

        wrapper.vm.expandAll();
        await wrapper.vm.$nextTick();

        const rows = wrapper.findAll('.boost-table-row');
        const names = rows.wrappers.map((w) => w.text());
        // 所有节点可见
        expect(names.some((n) => n.includes('Jerry'))).toBe(true);
        expect(names.some((n) => n.includes('Lily'))).toBe(true);
      });
    });

    describe('collapseAll()', () => {
      it('收起所有树形行', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: plainColumns,
            dataSource: treeData,
            defaultExpandAllRows: true,
          },
        });

        // 初始所有展开
        let rows = wrapper.findAll('.boost-table-row');
        expect(rows.wrappers.some((w) => w.text().includes('Jerry'))).toBe(true);

        wrapper.vm.collapseAll();
        await wrapper.vm.$nextTick();

        rows = wrapper.findAll('.boost-table-row');
        expect(rows.wrappers.some((w) => w.text().includes('Jerry'))).toBe(false);
      });
    });
  });

  // ============================================================
  // 27-4 滚动方法
  // ============================================================
  describe('27-4 滚动方法', () => {
    const largeData = Array.from({ length: 100 }, (_, i) => ({
      key: i + 1,
      name: `User${i + 1}`,
      age: 20 + i,
    }));

    const virtualColumns = [
      { dataIndex: 'name', title: '姓名', width: 200 },
      { dataIndex: 'age', title: '年龄', width: 100 },
    ];

    describe('getScroll()', () => {
      it('返回当前滚动位置 { top, left }', () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: virtualColumns,
            dataSource: largeData,
            virtual: true,
            rowHeight: 40,
            scroll: { y: 200 },
            immutableData: true,
          },
        });

        const scroll = wrapper.vm.getScroll();
        expect(scroll).toHaveProperty('top');
        expect(scroll).toHaveProperty('left');
        expect(typeof scroll.top).toBe('number');
        expect(typeof scroll.left).toBe('number');
      });
    });

    describe('scrollTo(scrollOptions)', () => {
      it('scrollTo({ top }) 设置 scrollTop', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: virtualColumns,
            dataSource: largeData,
            virtual: true,
            rowHeight: 40,
            scroll: { y: 200 },
            immutableData: true,
          },
        });

        wrapper.vm.scrollTo({ top: 500 });
        await wrapper.vm.$nextTick();

        const scroll = wrapper.vm.getScroll();
        expect(scroll.top).toBe(500);
      });

      it('scrollTo({ left }) 设置 scrollLeft', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: [
              ...virtualColumns,
              { dataIndex: 'col3', title: '列3', width: 200 },
              { dataIndex: 'col4', title: '列4', width: 200 },
            ],
            dataSource: largeData,
            virtual: true,
            rowHeight: 40,
            scroll: { y: 200, x: 600 },
            immutableData: true,
          },
        });

        wrapper.vm.scrollTo({ left: 100 });
        await wrapper.vm.$nextTick();

        const scroll = wrapper.vm.getScroll();
        expect(scroll.left).toBe(100);
      });

      it('scrollTo({ key }) 按当前渲染数据定位虚拟行', async () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: virtualColumns,
            dataSource: largeData,
            virtual: true,
            rowHeight: 40,
            scroll: { y: 200 },
            immutableData: true,
          },
        });

        wrapper.vm.scrollTo({ key: 51 });
        await wrapper.vm.$nextTick();

        expect(wrapper.vm.getScroll().top).toBe(2000);
        expect(wrapper.vm.scrollTop).toBe(2000);
      });

      it('smooth 模式直接调用原生平滑滚动，不先瞬移到目标位置', () => {
        const wrapper = mount(BoostTable, {
          propsData: {
            columns: virtualColumns,
            dataSource: largeData,
            virtual: true,
            rowHeight: 40,
            scroll: { y: 200 },
            immutableData: true,
          },
        });
        const container = wrapper.vm.getScrollContainer();
        container.scrollTop = 120;
        const nativeScrollTo = vi.fn();
        container.scrollTo = nativeScrollTo;

        wrapper.vm.scrollTo({ top: 500, behavior: 'smooth' });

        expect(nativeScrollTo).toHaveBeenCalledWith({
          top: 500,
          left: 0,
          behavior: 'smooth',
        });
        expect(container.scrollTop).toBe(120);
      });
    });

    describe('focus()', () => {
      it('让滚动容器实际获得焦点', () => {
        const wrapper = mount(BoostTable, {
          attachTo: document.body,
          propsData: {
            columns: virtualColumns,
            dataSource: largeData,
            virtual: true,
            rowHeight: 40,
            scroll: { y: 200 },
            immutableData: true,
          },
        });

        wrapper.vm.focus();

        expect(document.activeElement).toBe(wrapper.vm.getScrollContainer());
        wrapper.destroy();
      });
    });
  });
});

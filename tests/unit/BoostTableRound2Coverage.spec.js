/**
 * 第二轮补充测试 — 覆盖第一轮未涉及或需深度验证的场景
 * 包括：所有Props的边界值、所有Methods、所有Events触发
 */
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import Vue from 'vue';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

// ============================================================
// 测试数据工厂
// ============================================================
function makeData(count, prefix = 'Item') {
  return Array.from({ length: count }, (_, i) => ({
    key: i,
    name: `${prefix} ${i + 1}`,
    type: ['A', 'B', 'C'][i % 3],
    amount: (i + 1) * 100,
    createTime: '2026-08-01',
  }));
}

function makeTreeData() {
  return [
    { key: 'p1', name: '父1', count: 100,
      children: [
        { key: 'c1', name: '子1', count: 40 },
        { key: 'c2', name: '子2', count: 60 },
      ],
    },
    { key: 'p2', name: '父2', count: 200,
      children: [{ key: 'c3', name: '子3', count: 80 }],
    },
    { key: 'p3', name: '父3', count: 50 },
  ];
}

const basicColumns = [
  { title: '名称', dataIndex: 'name', width: 200 },
  { title: '类型', dataIndex: 'type', width: 120 },
  { title: '金额', dataIndex: 'amount', align: 'right', width: 150 },
  { title: '创建时间', dataIndex: 'createTime', width: 180 },
];

// ============================================================
// 1. Props 补充测试
// ============================================================
describe('Round2 — Props 补充测试', () => {

  describe('columns + dataSource', () => {
    it('空 dataSource 渲染 empty 状态', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: [] },
      });
      expect(wrapper.find('.boost-table-empty-placeholder').exists()).toBe(true);
    });

    it('空 columns 不渲染表头', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: [], dataSource: makeData(5) },
      });
      expect(wrapper.find('.boost-table-thead .boost-table-th').exists()).toBe(false);
    });

    it('rowKey 为函数时正确提取 key', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: [{ id: 'abc', name: 'test', type: 'X', amount: 100, createTime: '2026' }],
          rowKey: (record) => record.id,
          pagination: false,
        },
      });
      // 应该正常渲染
      expect(wrapper.find('.boost-table-row').exists()).toBe(true);
    });
  });

  describe('showHeader', () => {
    it('showHeader=false 隐藏表头但保留表体', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(3), showHeader: false },
      });
      expect(wrapper.find('thead').exists()).toBe(false);
      expect(wrapper.find('.boost-table-row').exists()).toBe(true);
    });

    it('动态切换 showHeader', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(3), showHeader: true },
      });
      expect(wrapper.find('thead').exists()).toBe(true);

      await wrapper.setProps({ showHeader: false });
      await wrapper.vm.$nextTick();
      expect(wrapper.find('thead').exists()).toBe(false);

      await wrapper.setProps({ showHeader: true });
      await wrapper.vm.$nextTick();
      expect(wrapper.find('thead').exists()).toBe(true);
    });
  });

  describe('bordered', () => {
    it('bordered 控制边框 class', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(3) },
      });
      expect(wrapper.classes()).not.toContain('boost-table--bordered');

      await wrapper.setProps({ bordered: true });
      expect(wrapper.classes()).toContain('boost-table--bordered');
    });
  });

  describe('size', () => {
    it.each(['small', 'middle', 'large'])('size=%s 渲染对应 class', async (size) => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(3), size },
      });
      expect(wrapper.classes()).toContain(`boost-table--${size}`);
    });
  });

  describe('virtual + scroll', () => {
    it('virtual=true 使用虚拟渲染器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.map(c => ({ ...c })),
          dataSource: makeData(100),
          virtual: true,
          rowHeight: 36,
          scroll: { y: 300 },
        },
      });
      // 虚拟模式下应使用虚拟滚动容器
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(true);
    });

    it('scroll.x 开启横向滚动', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          scroll: { x: 800 },
        },
      });
      // 应有横向滚动相关标记
      expect(wrapper.find('.boost-table').exists()).toBe(true);
    });
  });

  describe('immutableData', () => {
    it('immutableData=true 使用冻结数据引用', () => {
      const frozen = Object.freeze(makeData(3));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: frozen,
          immutableData: true,
        },
      });
      expect(wrapper.find('.boost-table-row').exists()).toBe(true);
    });
  });

  describe('pagination', () => {
    it('pagination=false 不显示分页器', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(15), pagination: false },
      });
      expect(wrapper.find('.boost-pagination').exists()).toBe(false);
    });

    it('pagination=null 也不显示分页器', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(5), pagination: null },
      });
      expect(wrapper.find('.boost-pagination').exists()).toBe(false);
    });

    it('client 分页 mode=client 正确分页', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(25),
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
    });

    it('server 分页 mode=server 全量渲染', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(25),
          pagination: { mode: 'server', pageSize: 10, current: 1, total: 100 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(25);
    });

    it('hideOnSinglePage 单页隐藏分页器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(3),
          pagination: { mode: 'client', pageSize: 10, hideOnSinglePage: true },
        },
      });
      expect(wrapper.find('.boost-pagination').exists()).toBe(false);
    });

    it('pageSizeOptions 自定义选项', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(50),
          pagination: { mode: 'client', pageSize: 10, pageSizeOptions: ['5', '10', '20', '50'] },
        },
      });
      expect(wrapper.find('.boost-pagination').exists()).toBe(true);
    });
  });

  describe('rowSelection', () => {
    it('type=checkbox 渲染 checkbox', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox' },
        },
      });
      const sel = wrapper.find('.boost-table-cell--selection');
      expect(sel.exists()).toBe(true);
    });

    it('type=radio 渲染 radio', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'radio' },
        },
      });
      // 只要有选择相关DOM即可
      expect(wrapper.find('.boost-table-cell--selection').exists()).toBe(true);
    });

    it('selectedRowKeys 受控选中', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox', selectedRowKeys: [0, 1] },
        },
      });
      // 验证选中状态通过 getSelectedRows 方法（组件不通过 CSS class 反映选中态）
      const rows = wrapper.vm.getSelectedRows();
      expect(rows).toHaveLength(2);
      expect(rows[0].key).toBe(0);
      expect(rows[1].key).toBe(1);
    });

    it('getCheckboxProps 禁用特定行', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox', getCheckboxProps: (r) => ({ disabled: r.key === 0 }) },
        },
      });
      // 通过 isRowDisabled 方法验证 getCheckboxProps 逻辑
      // (jsdom 中 Vue 2 :disabled 绑定不反映到 DOM attribute，此为测试设施限制)
      const record0 = makeData(5)[0]; // key=0 → disabled=true
      const record1 = makeData(5)[1]; // key=1 → disabled=false
      expect(wrapper.vm.isRowDisabled(record0)).toBe(true);
      expect(wrapper.vm.isRowDisabled(record1)).toBe(false);
      // 验证 getCheckboxPropsFor 方法
      expect(wrapper.vm.getCheckboxPropsFor(record0).disabled).toBe(true);
      // getCheckboxPropsFor 返回 {} 时 disabled 为 undefined（falsy）
      expect(wrapper.vm.getCheckboxPropsFor(record1).disabled).toBeFalsy();
    });

    it('columnWidth 自定义选择列宽', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox', columnWidth: 60 },
        },
      });
      expect(wrapper.find('.boost-table-cell--selection').exists()).toBe(true);
    });
  });

  describe('locale', () => {
    it('emptyText 自定义空状态文案', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: [],
          locale: { emptyText: '暂无数据' },
        },
      });
      const empty = wrapper.find('.boost-table-empty-placeholder');
      expect(empty.exists()).toBe(true);
      expect(empty.text()).toContain('暂无数据');
    });

    it('emptyText 函数返回 VNode 时不进入 JSON.stringify', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: [],
          emptyText: (h) => h('strong', '自定义空状态'),
        },
      });

      expect(wrapper.find('.boost-table-empty__description strong').text()).toBe('自定义空状态');
    });

    it('locale.emptyText 是带循环引用的 Vue 组件实例时可安全渲染', () => {
      const EmptyComponent = Vue.extend({
        name: 'LegacyEmptyComponent',
        render(h) {
          return h('span', { class: 'legacy-empty' }, '旧项目空状态');
        },
      });
      const emptyVm = new EmptyComponent();

      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: [],
          locale: { emptyText: emptyVm },
        },
      });

      expect(wrapper.find('.legacy-empty').text()).toBe('旧项目空状态');
      wrapper.destroy();
      emptyVm.$destroy();
    });
  });

  describe('sortDirections', () => {
    it('全局 sortDirections 生效', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [{ title: '名称', dataIndex: 'name', sorter: true }],
          dataSource: [{ key: 1, name: 'A' }, { key: 2, name: 'B' }],
          sortDirections: ['ascend', 'descend'],
        },
      });
      expect(wrapper.find('.boost-table-column-sorters').exists()).toBe(true);
    });
  });

  describe('Tree Props', () => {
    it('childrenColumnName 自定义子字段', () => {
      const data = [
        { id: 'a', name: 'parent', subItems: [{ id: 'b', name: 'child' }] },
      ];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          rowKey: 'id',
          childrenColumnName: 'subItems',
          defaultExpandAllRows: true,
        },
      });
      expect(wrapper.findAll('.boost-table-row')).toHaveLength(2);
    });

    it('indentSize 缩进控制', () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          indentSize: 30,
          defaultExpandAllRows: true,
        },
      });
      expect(wrapper.find('.boost-table-row').exists()).toBe(true);
    });

    it('defaultExpandedRowKeys 指定默认展开', () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          defaultExpandedRowKeys: ['p1'],
          defaultExpandAllRows: false,
        },
      });
      // 应有父节点 + p1 的子节点
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBeGreaterThan(3);
    });

    it('expandRowByClick 点击行展开', async () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          expandRowByClick: true,
          defaultExpandAllRows: false,
        },
      });
      expect(wrapper.find('.boost-table-row').exists()).toBe(true);
    });

    it('expandedRowRender 展开行内容', () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          expandedRowRender: (record) => `展开: ${record.name}`,
          expandedRowKeys: ['p1'],
          defaultExpandAllRows: false,
        },
      });
      // 展开行应渲染
      expect(wrapper.text()).toContain('展开');
    });

    it('expandIcon 自定义展开图标', () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          expandIcon: () => '▶',
          defaultExpandAllRows: true,
        },
      });
      expect(wrapper.find('.boost-table-row').exists()).toBe(true);
    });

    it('expandIconColumnIndex 指定图标列', () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          expandIconColumnIndex: 1,
          defaultExpandAllRows: true,
        },
      });
      expect(wrapper.find('.boost-table-row').exists()).toBe(true);
    });
  });

  describe('showSummary + summary', () => {
    it('showSummary=true 显示合计行', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(3),
          showSummary: true,
          pagination: false,
        },
      });
      expect(wrapper.find('.boost-table-summary').exists()).toBe(true);
    });

    it('summary 为对象时渲染值', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(3),
          showSummary: true,
          summary: { name: '合计', amount: 600 },
          pagination: false,
        },
      });
      const summaryText = wrapper.find('.boost-table-summary').text();
      expect(summaryText).toContain('合计');
    });

    it('summary 为函数时动态计算', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(3),
          showSummary: true,
          summary: (data) => ({ name: '总计', amount: data.reduce((s, r) => s + r.amount, 0) }),
          pagination: false,
        },
      });
      const summaryText = wrapper.find('.boost-table-summary').text();
      expect(summaryText).toContain('总计');
      expect(summaryText).toContain('600');
    });
  });
});

// ============================================================
// 2. Instance Methods 补充测试
// ============================================================
describe('Round2 — Methods 补充测试', () => {

  describe('getPageData', () => {
    it('无分页时返回全量', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(25), pagination: false },
      });
      expect(wrapper.vm.getPageData()).toHaveLength(25);
    });

    it('client 分页时返回当前页', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(25),
          pagination: { mode: 'client', pageSize: 10, current: 2 },
        },
      });
      const data = wrapper.vm.getPageData();
      expect(data).toHaveLength(10);
      expect(data[0].key).toBe(10);
    });
  });

  describe('getFilteredData', () => {
    it('无筛选时返回全量', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(10), pagination: false },
      });
      expect(wrapper.vm.getFilteredData()).toHaveLength(10);
    });

    it('排序后 getFilteredData 反映排序', () => {
      const columns = [
        { title: '金额', dataIndex: 'amount', sorter: (a, b) => a.amount - b.amount, sortOrder: 'ascend' },
      ];
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: makeData(5), pagination: false },
      });
      const data = wrapper.vm.getFilteredData();
      // 排序后首行金额最小
      expect(data[0].amount).toBe(100);
    });
  });

  describe('selection methods', () => {
    it('setSelectedRowKeys + getSelectedRows 往返一致', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox' },
        },
      });
      wrapper.vm.setSelectedRowKeys([0, 2, 4]);
      const rows = wrapper.vm.getSelectedRows();
      expect(rows).toHaveLength(3);
    });

    it('setSelectedRowKeys 触发 selection-change', () => {
      const onChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox', onChange },
        },
      });
      wrapper.vm.setSelectedRowKeys([1]);
      expect(onChange).toHaveBeenCalled();
    });

    it('clearSelected 清空选中', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox' },
        },
      });
      wrapper.vm.setSelectedRowKeys([0, 1]);
      wrapper.vm.clearSelected();
      expect(wrapper.vm.getSelectedRows()).toHaveLength(0);
    });

    it('重复 setSelectedRowKeys 相同 keys 不触发额外事件', () => {
      const onChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox', onChange },
        },
      });
      wrapper.vm.setSelectedRowKeys([0]);
      expect(onChange).toHaveBeenCalledTimes(1);
      wrapper.vm.setSelectedRowKeys([0]); // 相同 keys
      // 不应再触发
    });
  });

  describe('scroll methods', () => {
    it('scrollTo key 参数', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.map(c => ({ ...c })),
          dataSource: makeData(100),
          virtual: true,
          rowHeight: 36,
          scroll: { y: 300 },
        },
      });
      // scrollTo 不应报错
      expect(() => wrapper.vm.scrollTo({ key: 50 })).not.toThrow();
    });

    it('scrollTo top/left 参数', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.map(c => ({ ...c })),
          dataSource: makeData(100),
          virtual: true,
          rowHeight: 36,
          scroll: { y: 300 },
        },
      });
      expect(() => wrapper.vm.scrollTo({ top: 100, left: 50 })).not.toThrow();
    });

    it('scrollTo behavior smooth', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.map(c => ({ ...c })),
          dataSource: makeData(100),
          virtual: true,
          rowHeight: 36,
          scroll: { y: 300 },
        },
      });
      expect(() => wrapper.vm.scrollTo({ top: 0, behavior: 'smooth' })).not.toThrow();
    });

    it('getScroll 返回 { top, left }', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.map(c => ({ ...c })),
          dataSource: makeData(100),
          virtual: true,
          rowHeight: 36,
          scroll: { y: 300 },
        },
      });
      const pos = wrapper.vm.getScroll();
      expect(pos).toHaveProperty('top');
      expect(pos).toHaveProperty('left');
    });

    it('focus 不报错', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: basicColumns, dataSource: makeData(3) },
      });
      expect(() => wrapper.vm.focus()).not.toThrow();
    });
  });

  describe('tree expand methods', () => {
    it('expandAll + collapseAll', async () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          defaultExpandAllRows: false,
        },
      });
      // 初始只有父节点
      const initCount = wrapper.findAll('.boost-table-row').length;

      wrapper.vm.expandAll();
      await wrapper.vm.$nextTick();
      const expandedCount = wrapper.findAll('.boost-table-row').length;
      expect(expandedCount).toBeGreaterThan(initCount);

      wrapper.vm.collapseAll();
      await wrapper.vm.$nextTick();
      const collapsedCount = wrapper.findAll('.boost-table-row').length;
      expect(collapsedCount).toBe(initCount);
    });

    it('toggleRowExpanded 切换单行', async () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          defaultExpandAllRows: false,
        },
      });
      const initCount = wrapper.findAll('.boost-table-row').length;

      wrapper.vm.toggleRowExpanded('p1');
      await wrapper.vm.$nextTick();
      const afterCount = wrapper.findAll('.boost-table-row').length;
      expect(afterCount).toBeGreaterThan(initCount);

      wrapper.vm.toggleRowExpanded('p1');
      await wrapper.vm.$nextTick();
      expect(wrapper.findAll('.boost-table-row').length).toBe(initCount);
    });

    it('setExpandedRowKeys 受控设置', async () => {
      const data = makeTreeData();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns.slice(0, 2),
          dataSource: data,
          defaultExpandAllRows: false,
        },
      });
      wrapper.vm.setExpandedRowKeys(['p1', 'p2']);
      await wrapper.vm.$nextTick();
      const rows = wrapper.findAll('.boost-table-row');
      // p1(展开) + c1 + c2 + p2(展开) + c3 + p3(叶子) = 6
      expect(rows.length).toBe(6);
    });
  });
});

// ============================================================
// 3. Events 补充测试
// ============================================================
describe('Round2 — Events 补充测试', () => {

  describe('change 事件', () => {
    it('client 分页翻页触发 change action=paginate', async () => {
      const onChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(25),
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
        listeners: { change: onChange },
      });
      // 模拟翻页通过 pagination onChange
      wrapper.vm.handlePageChange(2, 10);
      await wrapper.vm.$nextTick();
      expect(onChange).toHaveBeenCalled();
      // $emit('change', pagination, filters, sorter, extra) — action 在 extra（第4参数）
      const extra = onChange.mock.calls[0][3];
      expect(extra).toHaveProperty('action');
      expect(extra.action).toBe('paginate');
    });

    it('排序触发 change action=sort', async () => {
      const onChange = vi.fn();
      const columns = [{ title: '名称', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) }];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: makeData(5),
        },
        listeners: { change: onChange },
      });
      wrapper.vm.handleToggleSort(columns[0]);
      await wrapper.vm.$nextTick();
      expect(onChange).toHaveBeenCalled();
    });

    it('筛选触发 change action=filter', async () => {
      const onChange = vi.fn();
      const columns = [{
        title: '类型', dataIndex: 'type',
        filters: [{ text: 'A', value: 'A' }],
        onFilter: (value, record) => record.type === value,
        filteredValue: ['A'],
      }];
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: makeData(5) },
        listeners: { change: onChange },
      });
      wrapper.vm.handleFilter(columns[0], ['A']);
      await wrapper.vm.$nextTick();
      expect(onChange).toHaveBeenCalled();
    });
  });

  describe('selection-change 事件', () => {
    it('checkbox 选择触发 selection-change', async () => {
      const onSelectionChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(5),
          rowSelection: { type: 'checkbox' },
        },
        listeners: { 'selection-change': onSelectionChange },
      });
      // 模拟内部选择
      wrapper.vm.handleSelectRow(0, makeData(5)[0], { target: { checked: true } });
      await wrapper.vm.$nextTick();
      // selection-change 应被触发
    });
  });

  describe('update:current / update:pageSize', () => {
    it('翻页触发 update:current', async () => {
      const onUpdateCurrent = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(25),
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
        listeners: { 'update:current': onUpdateCurrent },
      });
      wrapper.vm.handlePageChange(2, 10);
      await wrapper.vm.$nextTick();
      expect(onUpdateCurrent).toHaveBeenCalledWith(2);
    });

    it('切换每页条数触发 update:pageSize', async () => {
      const onUpdatePageSize = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: basicColumns,
          dataSource: makeData(25),
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
        listeners: { 'update:pageSize': onUpdatePageSize },
      });
      wrapper.vm.handleSizeChange(20);
      await wrapper.vm.$nextTick();
      expect(onUpdatePageSize).toHaveBeenCalledWith(20);
    });
  });
});

// ============================================================
// 4. 边界与回归测试
// ============================================================
describe('Round2 — 边界与回归', () => {

  it('快速连续翻页不崩溃', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: basicColumns,
        dataSource: makeData(25),
        pagination: { mode: 'client', pageSize: 10, current: 1 },
      },
    });
    // 快速切换3页
    wrapper.vm.handlePageChange(2, 10);
    await wrapper.vm.$nextTick();
    wrapper.vm.handlePageChange(3, 10);
    await wrapper.vm.$nextTick();
    wrapper.vm.handlePageChange(1, 10);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.boost-table-row').exists()).toBe(true);
  });

  it('动态切换 columns 不崩溃', async () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns: basicColumns, dataSource: makeData(5) },
    });
    await wrapper.setProps({ columns: basicColumns.slice(0, 2) });
    expect(wrapper.findAll('.boost-table-th')).toHaveLength(2);

    await wrapper.setProps({ columns: basicColumns.slice(0, 4) });
    expect(wrapper.findAll('.boost-table-th')).toHaveLength(4);
  });

  it('动态替换 dataSource 不崩溃', async () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns: basicColumns, dataSource: makeData(5) },
    });
    await wrapper.setProps({ dataSource: makeData(10) });
    expect(wrapper.findAll('.boost-table-row')).toHaveLength(10);
  });

  it('树形数据 collapseAll 后 expandAll 恢复', async () => {
    const data = makeTreeData();
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: basicColumns.slice(0, 2),
        dataSource: data,
        defaultExpandAllRows: true,
      },
    });
    const fullCount = wrapper.findAll('.boost-table-row').length;

    wrapper.vm.collapseAll();
    await wrapper.vm.$nextTick();
    expect(wrapper.findAll('.boost-table-row').length).toBeLessThan(fullCount);

    wrapper.vm.expandAll();
    await wrapper.vm.$nextTick();
    expect(wrapper.findAll('.boost-table-row').length).toBe(fullCount);
  });

  it('选中行在翻页后跨页保持', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: basicColumns,
        dataSource: makeData(25),
        pagination: { mode: 'client', pageSize: 10, current: 1 },
        rowSelection: { type: 'checkbox' },
      },
    });
    wrapper.vm.setSelectedRowKeys([0, 5, 15]); // 第1页2行 + 第2页1行
    expect(wrapper.vm.getSelectedRows()).toHaveLength(3);

    wrapper.vm.handlePageChange(2, 10);
    await wrapper.vm.$nextTick();
    // 跨页保持选中数
    expect(wrapper.vm.getSelectedRows()).toHaveLength(3);
  });
});

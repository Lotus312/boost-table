import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import PrototypeTable from '../../src/components/BoostTablePrototype/PrototypeTable.vue';

// 生成测试数据
function generateData(count) {
  return Array.from({ length: count }).map((_, i) => ({
    key: i,
    name: `张三 ${i}`,
    age: 20 + (i % 50),
    address: `北京市朝阳区 ${i} 号`,
    amount: (Math.random() * 10000).toFixed(2),
  }));
}

const columns = [
  { dataIndex: 'name', title: '姓名', width: 150, fixed: 'left' },
  { dataIndex: 'age', title: '年龄', width: 100 },
  { dataIndex: 'address', title: '地址', width: 300 },
  { dataIndex: 'amount', title: '金额', width: 150, fixed: 'right' },
];

describe('PrototypeTable', () => {
  it('挂载成功并渲染表头', () => {
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: generateData(100),
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: true,
        rowSelection: { type: 'checkbox' },
      },
    });
    // 表头存在
    expect(wrapper.find('.boost-table-header').exists()).toBe(true);
    // 表头包含列标题
    expect(wrapper.text()).toContain('姓名');
    expect(wrapper.text()).toContain('年龄');
  });

  it('虚拟模式下只渲染可见行 + overscan，不是全部 100 行', () => {
    const data = generateData(100);
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: data,
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: true,
      },
    });
    const rows = wrapper.findAll('.boost-table-row');
    // 可见行数 ceil(400/36)=12 + overscan 上下各 5 = 22，应远小于 100
    expect(rows.length).toBeLessThan(30);
    expect(rows.length).toBeGreaterThan(10);
  });

  it('非虚拟模式渲染全部行', () => {
    const data = generateData(20);
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: data,
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: false,
      },
    });
    const rows = wrapper.findAll('.boost-table-row');
    expect(rows.length).toBe(20);
  });

  it('点击 checkbox 更新选中态', async () => {
    const data = generateData(5);
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: data,
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: false,
        rowSelection: { type: 'checkbox' },
      },
    });
    const checkboxes = wrapper.findAll('input[type="checkbox"]');
    // 第一个 checkbox 是表头全选，后续是各行
    expect(checkboxes.length).toBeGreaterThan(1);
    await checkboxes.at(1).setChecked();
    expect(checkboxes.at(1).element.checked).toBe(true);
    expect(wrapper.emitted('selection-change')).toEqual([[[0]]]);
  });

  it('固定列单元格包含 sticky 样式', () => {
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: generateData(5),
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: false,
      },
    });
    const fixedCells = wrapper.findAll('.boost-table-cell--fixed-left');
    expect(fixedCells.length).toBeGreaterThan(0);
  });

  it('选择列未固定时，首个左固定数据列 offset 为 0', () => {
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: generateData(5),
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: true,
        rowSelection: { type: 'checkbox' },
      },
    });

    const fixedHeader = wrapper.find('.boost-table-header__cell.boost-table-cell--fixed-left');
    expect(fixedHeader.element.style.left).toBe('0px');
  });

  it('选择列固定时，选择列固定在 0 且数据列 offset 包含选择列宽度', () => {
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: generateData(5),
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: true,
        rowSelection: { type: 'checkbox', fixed: true, columnWidth: 48 },
      },
    });

    const selectionHeader = wrapper.find(
      '.boost-table-header__cell.boost-table-cell--selection'
    );
    const fixedHeaders = wrapper.findAll(
      '.boost-table-header__cell.boost-table-cell--fixed-left'
    );
    const fixedDataHeader = fixedHeaders.at(1);

    expect(selectionHeader.classes()).toContain('boost-table-cell--fixed-left');
    expect(selectionHeader.element.style.left).toBe('0px');
    expect(fixedDataHeader.element.style.left).toBe('48px');
  });

  it('Summary 与表头和表体共用 Grid 列宽，并固定在滚动视口底部', () => {
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: generateData(100),
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: true,
        rowSelection: { type: 'checkbox' },
        summary: {
          name: '合计',
          amount: '100,000.00',
        },
      },
    });

    const header = wrapper.find('.boost-table-header');
    const row = wrapper.find('.boost-table-row');
    const summary = wrapper.find('.boost-table-summary');

    expect(summary.exists()).toBe(true);
    expect(summary.text()).toContain('合计');
    expect(summary.text()).toContain('100,000.00');
    expect(summary.element.style.gridTemplateColumns).toBe(
      header.element.style.gridTemplateColumns
    );
    expect(summary.element.style.gridTemplateColumns).toBe(
      row.element.style.gridTemplateColumns
    );
    expect(summary.element.style.position).toBe('sticky');
    expect(summary.element.style.bottom).toBe('0px');
  });

  it('占位层撑起总高度', () => {
    const data = generateData(100);
    const wrapper = mount(PrototypeTable, {
      propsData: {
        columns,
        dataSource: data,
        rowHeight: 36,
        scroll: { y: 400 },
        virtual: true,
      },
    });
    const placeholder = wrapper.find('.boost-table-placeholder');
    expect(placeholder.exists()).toBe(true);
    // 总高度 = 100 * 36 = 3600px
    expect(placeholder.element.style.height).toBe('3600px');
  });
});

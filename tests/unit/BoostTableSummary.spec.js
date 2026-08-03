import Vue from 'vue';
import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';
import {
  toggleFilterItem,
  confirmFilter,
} from '../helpers/popover';

describe('BoostTable Summary 双渲染器', () => {
  const data = [
    { key: 1, name: 'Alice', age: 28, amount: 1000 },
    { key: 2, name: 'Bob', age: 34, amount: 2000 },
    { key: 3, name: 'Cathy', age: 22, amount: 3000 },
  ];

  const columns = [
    { dataIndex: 'name', title: '姓名', width: 200, fixed: 'left' },
    { dataIndex: 'age', title: '年龄', width: 100 },
    { dataIndex: 'amount', title: '金额', width: 120, fixed: 'right' },
  ];

  const summary = {
    name: '合计',
    amount: '6,000.00',
  };

  it('普通模式使用语义化 tfoot，并按列渲染汇总值', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns, dataSource: data, summary },
    });

    const table = wrapper.find('.boost-table-content');
    const tfoot = table.find('tfoot.boost-table-summary');
    expect(tfoot.exists()).toBe(true);
    expect(tfoot.element.parentElement).toBe(table.element);
    expect(tfoot.findAll('.boost-table-summary__cell')).toHaveLength(3);
    expect(tfoot.text()).toContain('合计');
    expect(tfoot.text()).toContain('6,000.00');
  });

  it('普通模式选择列包含空汇总单元格，总计单元格数与列数保持一致', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        summary,
        rowSelection: { type: 'checkbox', fixed: true },
      },
    });

    const cells = wrapper.findAll('tfoot .boost-table-summary__cell');
    expect(cells).toHaveLength(4);
    expect(cells.at(0).classes()).toContain('boost-table-cell--selection');
    expect(cells.at(0).text()).toBe('');
  });

  it('summary 函数接收排序筛选后的完整数据并返回列值对象', async () => {
    let received;
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: [
          columns[0],
          columns[1],
          {
            ...columns[2],
            filters: [{ text: '大于 1000', value: 'large' }],
            onFilter: (_, record) => record.amount > 1000,
          },
        ],
        dataSource: data,
        summary: (currentData) => {
          received = currentData;
          return {
            name: '筛选合计',
            amount: currentData.reduce((sum, row) => sum + row.amount, 0),
          };
        },
      },
    });

    expect(received).toHaveLength(3);
    const filterTrigger = wrapper.find('.boost-table-filter-trigger');
    await filterTrigger.trigger('click');
    await wrapper.vm.$nextTick();
    toggleFilterItem(0);
    await wrapper.vm.$nextTick();
    confirmFilter();
    await wrapper.vm.$nextTick();

    expect(received).toHaveLength(2);
    expect(wrapper.find('tfoot').text()).toContain('5000');
  });

  it('summary 函数返回 VNode 时在跨列单元格中渲染', () => {
    const vm = new Vue();
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        summary: () => vm.$createElement('strong', { class: 'full-summary' }, '交易总额 6000'),
      },
    });

    const fullCell = wrapper.find('tfoot .boost-table-summary__full-cell');
    expect(fullCell.attributes('colspan')).toBe('3');
    expect(fullCell.find('.full-summary').text()).toBe('交易总额 6000');
  });

  it('summary 作用域插槽优先于 summary Prop，并按列接收上下文', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns, dataSource: data, summary },
      scopedSlots: {
        summary({ column, text }) {
          return column
            ? `${column.dataIndex}:${text == null ? '-' : text}`
            : '';
        },
      },
    });

    const cells = wrapper.findAll('tfoot .boost-table-summary__cell');
    expect(cells.at(0).text()).toBe('name:合计');
    expect(cells.at(1).text()).toBe('age:-');
    expect(cells.at(2).text()).toBe('amount:6,000.00');
  });

  it('虚拟模式使用独立 Summary Grid，并与表头/行共用列模板', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: Object.freeze(data.map(record => Object.freeze(record))),
        summary,
        virtual: true,
        immutableData: true,
        rowHeight: 36,
        scroll: { x: 420, y: 180 },
      },
    });

    const container = wrapper.find('.boost-table-scroll-container');
    const summaryGrid = wrapper.find('.boost-table-summary--virtual');
    const header = wrapper.find('.boost-table-header');
    const row = wrapper.find('.boost-table-row--virtual');
    const placeholder = wrapper.find('.boost-table-placeholder');

    expect(summaryGrid.exists()).toBe(true);
    expect(summaryGrid.element.parentElement).toBe(container.element);
    expect(placeholder.element.compareDocumentPosition(summaryGrid.element) & 4).toBeTruthy();
    expect(summaryGrid.element.style.gridTemplateColumns)
      .toBe(header.element.style.gridTemplateColumns);
    expect(summaryGrid.element.style.gridTemplateColumns)
      .toBe(row.element.style.gridTemplateColumns);
    expect(summaryGrid.element.style.position).toBe('sticky');
    expect(summaryGrid.element.style.bottom).toBe('0px');
  });

  it('虚拟 Summary 固定列复用表体 sticky class 与 offset', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        summary,
        rowSelection: { type: 'checkbox', fixed: true },
        virtual: true,
        rowHeight: 36,
        scroll: { x: 420, y: 180 },
      },
    });

    const cells = wrapper.findAll('.boost-table-summary--virtual .boost-table-summary__cell');
    expect(cells).toHaveLength(4);
    expect(cells.at(0).classes()).toContain('boost-table-cell--fixed-left');
    expect(cells.at(1).classes()).toContain('boost-table-cell--fixed-left');
    expect(cells.at(3).classes()).toContain('boost-table-cell--fixed-right');
    expect(cells.at(1).element.style.left).toBe('48px');
    expect(cells.at(3).element.style.right).toBe('0px');
  });

  it('summary 插槽可响应选择态变化', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        summary,
        rowSelection: { type: 'checkbox' },
      },
      scopedSlots: {
        summary({ column, selectedRowKeys }) {
          return column && column.dataIndex === 'name'
            ? `已选 ${selectedRowKeys.length} 笔`
            : '';
        },
      },
    });

    await wrapper.findAll('tbody input[type="checkbox"]').at(0).setChecked();
    expect(wrapper.find('tfoot').text()).toContain('已选 1 笔');
  });

  it('showSummary=true 可显式渲染空总计行', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        showSummary: true,
      },
    });

    expect(wrapper.find('tfoot.boost-table-summary').exists()).toBe(true);
    expect(wrapper.findAll('tfoot .boost-table-summary__cell')).toHaveLength(3);
  });

  it('未配置 showSummary、summary 或 summary 插槽时不渲染 Summary', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns, dataSource: data },
    });

    expect(wrapper.find('.boost-table-summary').exists()).toBe(false);
  });
});

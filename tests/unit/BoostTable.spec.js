import { mount } from '@vue/test-utils';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

describe('BoostTable 主组件', () => {
  const baseColumns = [
    { title: '姓名', dataIndex: 'name' },
    { title: '年龄', dataIndex: 'age' },
  ];
  const baseData = [
    { key: 1, name: '张三', age: 20 },
    { key: 2, name: '李四', age: 25 },
  ];

  it('普通模式渲染表头和表体（语义化 <table> 结构）', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns: baseColumns, dataSource: baseData },
    });
    expect(wrapper.find('.boost-table').exists()).toBe(true);
    expect(wrapper.findAll('thead th')).toHaveLength(2);
    expect(wrapper.findAll('tbody tr')).toHaveLength(2);
    expect(wrapper.text()).toContain('张三');
    expect(wrapper.text()).toContain('李四');
  });

  it('默认 show-header 为 true，显示表头', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns: baseColumns, dataSource: baseData },
    });
    expect(wrapper.find('thead').exists()).toBe(true);
  });

  it('show-header=false 时不渲染 thead', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns: baseColumns, dataSource: baseData, showHeader: false },
    });
    expect(wrapper.find('thead').exists()).toBe(false);
  });

  it('空数据显示空状态', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns: baseColumns, dataSource: [] },
    });
    expect(wrapper.find('.boost-table-empty-placeholder').exists()).toBe(true);
    expect(wrapper.findAll('tbody tr')).toHaveLength(0);
  });

  it('row-key 支持字符串字段名', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: baseColumns,
        dataSource: [{ id: 'a', name: '张三', age: 20 }],
        rowKey: 'id',
      },
    });
    expect(wrapper.find('tbody tr').attributes('data-row-key')).toBe('a');
  });

  it('bordered 属性添加边框类名', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns: baseColumns, dataSource: baseData, bordered: true },
    });
    expect(wrapper.find('.boost-table').classes()).toContain('boost-table--bordered');
  });

  it('size 属性应用尺寸类名', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns: baseColumns, dataSource: baseData, size: 'middle' },
    });
    expect(wrapper.find('.boost-table').classes()).toContain('boost-table--middle');
  });
});

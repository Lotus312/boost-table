import { mount } from '@vue/test-utils';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

describe('BoostTable 行选择', () => {
  const columns = [
    { title: '姓名', dataIndex: 'name', width: 150 },
    { title: '年龄', dataIndex: 'age', width: 100 },
  ];
  const dataSource = [
    { key: 1, name: '张三', age: 20 },
    { key: 2, name: '李四', age: 25 },
    { key: 3, name: '王五', age: 30 },
  ];

  it('rowSelection.type=checkbox → 表头和每行渲染 checkbox', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        rowSelection: { type: 'checkbox' },
      },
    });
    // 表头全选 checkbox + 每行 checkbox = 4
    expect(wrapper.findAll('input[type="checkbox"]')).toHaveLength(4);
  });

  it('点击行 checkbox 切换选中态并 emit update:selectedRowKeys', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        rowSelection: { type: 'checkbox' },
      },
    });
    const checkboxes = wrapper.findAll('input[type="checkbox"]');
    // 点击第一行 checkbox（索引 1，0 是表头）
    await checkboxes.at(1).setChecked();
    expect(checkboxes.at(1).element.checked).toBe(true);
    // emit update:selectedRowKeys
    const emitted = wrapper.emitted('update:selectedRowKeys');
    expect(emitted).toBeTruthy();
    expect(emitted[emitted.length - 1][0]).toContain(1);
  });

  it('点击表头 checkbox 全选', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        rowSelection: { type: 'checkbox' },
      },
    });
    const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
    await headerCheckbox.setChecked();
    // 所有行都被选中
    const emitted = wrapper.emitted('update:selectedRowKeys');
    expect(emitted).toBeTruthy();
    const lastEmit = emitted[emitted.length - 1][0];
    expect(lastEmit).toHaveLength(3);
    expect(lastEmit).toEqual(expect.arrayContaining([1, 2, 3]));
  });

  it('点击表头 checkbox 再次点击取消全选', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        rowSelection: { type: 'checkbox' },
      },
    });
    const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
    await headerCheckbox.setChecked();
    await headerCheckbox.setChecked(false);
    const emitted = wrapper.emitted('update:selectedRowKeys');
    const lastEmit = emitted[emitted.length - 1][0];
    expect(lastEmit).toHaveLength(0);
  });

  it('selectedRowKeys 受控模式 → 初始选中态正确', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        rowSelection: { type: 'checkbox', selectedRowKeys: [2] },
      },
    });
    const checkboxes = wrapper.findAll('input[type="checkbox"]');
    // 第二行（key=2）应被选中
    expect(checkboxes.at(2).element.checked).toBe(true);
  });

  it('未设置 rowSelection → 不渲染选择列', () => {
    const wrapper = mount(BoostTable, {
      propsData: { columns, dataSource },
    });
    expect(wrapper.findAll('input[type="checkbox"]')).toHaveLength(0);
  });

  it('虚拟模式下也渲染选择列', () => {
    const bigData = Array.from({ length: 1000 }).map((_, i) => ({
      key: i,
      name: `用户${i}`,
      age: 20 + (i % 50),
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: bigData,
        rowSelection: { type: 'checkbox' },
        virtual: true,
        rowHeight: 36,
        scroll: { y: 400 },
      },
    });
    // 表头全选 + 可见行 checkbox
    const checkboxes = wrapper.findAll('input[type="checkbox"]');
    expect(checkboxes.length).toBeGreaterThan(1);
    expect(wrapper.find('table').exists()).toBe(false);
  });

  it('rowSelection.columnWidth 自定义选择列宽度', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        rowSelection: { type: 'checkbox', columnWidth: 60 },
      },
    });
    // 选择列 th 宽度应为 60px
    const firstTh = wrapper.find('th');
    expect(firstTh.element.style.width).toBe('60px');
    expect(firstTh.element.style.boxSizing).toBe('border-box');
  });
});

import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

describe('BoostTable 分页契约收口', () => {
  const columns = [{ title: '姓名', dataIndex: 'name', width: 150 }];

  it('mode 未设置且 total 大于当前 dataSource 长度时按 server 模式处理', () => {
    const pageData = Array.from({ length: 10 }, (_, index) => ({
      key: index,
      name: `用户${index}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: pageData,
        pagination: { pageSize: 5, current: 1, total: 100 },
      },
    });

    expect(wrapper.findAll('tbody tr')).toHaveLength(10);
    expect(wrapper.vm.paginationMode).toBe('server');
  });

  it('client 模式的总页数只由 dataSource 决定，不使用外部 total', () => {
    const data = Array.from({ length: 25 }, (_, index) => ({
      key: index,
      name: `用户${index}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        pagination: {
          mode: 'client',
          pageSize: 10,
          current: 1,
          total: 100,
        },
      },
    });

    expect(wrapper.vm.paginationTotal).toBe(25);
    expect(wrapper.vm.totalPages).toBe(3);
  });

  it('client 分页无显式 rowKey 时使用全量数据索引，跨页 key 不冲突', async () => {
    const data = Array.from({ length: 25 }, (_, index) => ({
      name: `用户${index}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        pagination: { mode: 'client', pageSize: 10, current: 2 },
        rowSelection: { type: 'checkbox' },
      },
    });

    const firstRow = wrapper.find('tbody tr');
    expect(firstRow.attributes('data-row-key')).toBe('10');

    await wrapper.findAll('tbody input[type="checkbox"]').at(0).setChecked();
    const emitted = wrapper.emitted('update:selectedRowKeys');
    expect(emitted[emitted.length - 1][0]).toEqual([10]);
  });

  it('showTotal 接收当前页展示范围', () => {
    const showTotal = vi.fn((total, range) => `共 ${total} 条，${range.join('-')}`);
    const data = Array.from({ length: 25 }, (_, index) => ({
      key: index,
      name: `用户${index}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        pagination: {
          mode: 'client',
          pageSize: 10,
          current: 2,
          showTotal,
        },
      },
    });

    expect(showTotal).toHaveBeenCalledWith(25, [11, 20]);
    expect(wrapper.find('.boost-pagination__total').text()).toContain('11-20');
  });

  it('position 同时包含 topRight 和 bottomRight 时渲染两个分页器', () => {
    const data = Array.from({ length: 25 }, (_, index) => ({
      key: index,
      name: `用户${index}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        pagination: {
          mode: 'client',
          pageSize: 10,
          current: 1,
          position: ['topRight', 'bottomRight'],
        },
      },
    });

    const pagers = wrapper.findAll('.boost-pagination');
    expect(pagers).toHaveLength(2);
    expect(pagers.at(0).classes()).toContain('boost-pagination--top-right');
    expect(pagers.at(1).classes()).toContain('boost-pagination--bottom-right');
  });

  it('current 超过总页数时，分页 UI 与展示数据都回退到末页', () => {
    const data = Array.from({ length: 25 }, (_, index) => ({
      key: index,
      name: `用户${index}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        pagination: { mode: 'client', pageSize: 10, current: 99 },
      },
    });

    expect(wrapper.vm.currentPage).toBe(3);
    expect(wrapper.find('.boost-pagination__item--active').text()).toBe('3');
    expect(wrapper.find('tbody tr').text()).toContain('用户20');
  });

  it('client 分页跨页选择时 selectedRows 从全量 dataSource 生成', async () => {
    const onChange = vi.fn();
    const data = Array.from({ length: 25 }, (_, index) => ({
      key: index,
      name: `用户${index}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        pagination: { mode: 'client', pageSize: 10, current: 1 },
        rowSelection: { type: 'checkbox', onChange },
      },
    });

    await wrapper.findAll('tbody input[type="checkbox"]').at(0).setChecked();
    await wrapper.setProps({
      pagination: { mode: 'client', pageSize: 10, current: 2 },
    });
    await wrapper.findAll('tbody input[type="checkbox"]').at(0).setChecked();

    const [, selectedRows] = onChange.mock.calls[onChange.mock.calls.length - 1];
    expect(selectedRows).toEqual([data[0], data[10]]);
  });

  it('取消当前页全选时保留其他页已选 key', async () => {
    const data = Array.from({ length: 25 }, (_, index) => ({
      key: index,
      name: `用户${index}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource: data,
        pagination: { mode: 'client', pageSize: 10, current: 1 },
        rowSelection: { type: 'checkbox' },
      },
    });

    await wrapper.findAll('tbody input[type="checkbox"]').at(0).setChecked();
    await wrapper.setProps({
      pagination: { mode: 'client', pageSize: 10, current: 2 },
    });

    const headerCheckbox = wrapper.find('thead input[type="checkbox"]');
    await headerCheckbox.setChecked();
    await headerCheckbox.setChecked(false);

    const emitted = wrapper.emitted('update:selectedRowKeys');
    expect(emitted[emitted.length - 1][0]).toEqual([0]);
  });
});

import { mount } from '@vue/test-utils';
import { vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

describe('BoostTable 虚拟渲染器切换', () => {
  const virtualColumns = [
    { title: '姓名', dataIndex: 'name', width: 150 },
    { title: '年龄', dataIndex: 'age', width: 100 },
    { title: '地址', dataIndex: 'address', width: 300 },
  ];

  function generateData(count) {
    return Array.from({ length: count }).map((_, i) => ({
      key: i,
      name: `张三 ${i}`,
      age: 20 + (i % 50),
      address: `北京市朝阳区 ${i} 号`,
    }));
  }

  it('virtual=true + rowHeight + scroll.y + 全列 width → 使用虚拟渲染器，只渲染可见行', () => {
    const data = generateData(1000);
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: virtualColumns,
        dataSource: data,
        virtual: true,
        rowHeight: 36,
        scroll: { y: 400 },
      },
    });
    // 虚拟渲染器不渲染 <table>
    expect(wrapper.find('table').exists()).toBe(false);
    // 渲染 Grid 结构
    expect(wrapper.find('.boost-table-header').exists()).toBe(true);
    // 可见行数远小于总数据量
    const rows = wrapper.findAll('.boost-table-row');
    expect(rows.length).toBeLessThan(50);
    expect(rows.length).toBeGreaterThan(5);
  });

  it('virtual=true 但缺 rowHeight → 降级为普通渲染器', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: virtualColumns,
        dataSource: generateData(10),
        virtual: true,
        scroll: { y: 400 },
      },
    });
    expect(wrapper.find('table').exists()).toBe(true);
  });

  it('virtual=true 但缺 scroll.y → 降级为普通渲染器', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: virtualColumns,
        dataSource: generateData(10),
        virtual: true,
        rowHeight: 36,
      },
    });
    expect(wrapper.find('table').exists()).toBe(true);
  });

  it('virtual=true 但列缺 width → 降级并 console.warn', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: [
          { title: '姓名', dataIndex: 'name', width: 150 },
          { title: '年龄', dataIndex: 'age' }, // 无 width
        ],
        dataSource: generateData(10),
        virtual: true,
        rowHeight: 36,
        scroll: { y: 400 },
      },
    });
    expect(wrapper.find('table').exists()).toBe(true);
    expect(warnSpy).toHaveBeenCalled();
    expect(warnSpy.mock.calls[0][0]).toContain('width');
    warnSpy.mockRestore();
  });

  it('virtual=false（默认）→ 使用普通渲染器', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: virtualColumns,
        dataSource: generateData(10),
        rowHeight: 36,
        scroll: { y: 400 },
      },
    });
    expect(wrapper.find('table').exists()).toBe(true);
  });

  it('虚拟模式渲染正确的单元格内容', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: virtualColumns,
        dataSource: [
          { key: 0, name: '测试用户', age: 30, address: '测试地址' },
        ],
        virtual: true,
        rowHeight: 36,
        scroll: { y: 400 },
      },
    });
    expect(wrapper.text()).toContain('测试用户');
    expect(wrapper.text()).toContain('测试地址');
  });

  it('虚拟模式表头显示列标题', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: virtualColumns,
        dataSource: generateData(10),
        virtual: true,
        rowHeight: 36,
        scroll: { y: 400 },
      },
    });
    expect(wrapper.find('.boost-table-header').text()).toContain('姓名');
    expect(wrapper.find('.boost-table-header').text()).toContain('年龄');
    expect(wrapper.find('.boost-table-header').text()).toContain('地址');
  });

  it('大跨度滚动时同步更新可见区，避免首帧仍停留在旧数据窗口', async () => {
    const wrapper = mount(BoostTable, {
      attachTo: document.body,
      propsData: {
        columns: virtualColumns,
        dataSource: generateData(10000),
        virtual: true,
        rowHeight: 36,
        scroll: { y: 400 },
      },
    });
    const container = wrapper.find('.boost-table-scroll-container');
    container.element.scrollTop = 36000;

    await container.trigger('scroll');
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.scrollTop).toBe(36000);
    expect(wrapper.find('.boost-table-row--virtual').attributes('data-row-key')).toBe('995');
    wrapper.destroy();
  });
});

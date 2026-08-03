import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

/**
 * Step 18-2: 分页器 UI
 * 页码按钮、上一页/下一页、change 事件、showTotal、hideOnSinglePage
 */
describe('BoostTable 分页器 UI', () => {
  const columns = [{ title: '姓名', dataIndex: 'name', width: 150 }];
  const dataSource = Array.from({ length: 25 }).map((_, i) => ({
    key: i,
    name: `用户${i}`,
  }));

  describe('基础渲染', () => {
    it('启用分页 → 渲染 .boost-pagination 分页器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      expect(wrapper.find('.boost-pagination').exists()).toBe(true);
    });

    it('分页器位于表格底部', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      const pagination = wrapper.find('.boost-pagination');
      expect(pagination.exists()).toBe(true);
      // 分页器在表格内容之后
      const table = wrapper.find('.boost-table-content');
      expect(table.exists()).toBe(true);
      // 验证 DOM 顺序：分页器在 table 之后
      const allChildren = wrapper.element.children;
      const tableIdx = Array.from(allChildren).indexOf(table.element);
      const paginationIdx = Array.from(allChildren).indexOf(pagination.element);
      expect(paginationIdx).toBeGreaterThan(tableIdx);
    });

    it('显示当前页码和总页数', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 2 },
        },
      });
      const pagination = wrapper.find('.boost-pagination');
      // 25 条 / 10 = 3 页，当前第 2 页
      expect(pagination.text()).toContain('2');
      expect(pagination.text()).toContain('3');
    });

    it('总页数较多时按设计稿展示开头 5 页、省略号和末页', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'server', pageSize: 10, current: 1, total: 100,
          },
        },
      });
      const labels = wrapper.findAll('.boost-pagination__item').wrappers.map((item) => item.text());
      expect(labels).toEqual(['1', '2', '3', '4', '5', '…', '10']);
    });

    it('当前页处于中段时展示相邻页与两侧省略号', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'server', pageSize: 10, current: 5, total: 100,
          },
        },
      });
      const labels = wrapper.findAll('.boost-pagination__item').wrappers.map((item) => item.text());
      expect(labels).toEqual(['1', '…', '4', '5', '6', '…', '10']);
    });
  });

  describe('上一页/下一页按钮', () => {
    it('current=1 → 上一页按钮禁用', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      const prevBtn = wrapper.find('.boost-pagination__prev');
      expect(prevBtn.exists()).toBe(true);
      expect(prevBtn.element.disabled).toBe(true);
    });

    it('current=2 → 上一页按钮可用', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 2 },
        },
      });
      const prevBtn = wrapper.find('.boost-pagination__prev');
      expect(prevBtn.element.disabled).toBe(false);
    });

    it('current=末页 → 下一页按钮禁用', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 3 },
        },
      });
      const nextBtn = wrapper.find('.boost-pagination__next');
      expect(nextBtn.exists()).toBe(true);
      expect(nextBtn.element.disabled).toBe(true);
    });

    it('current=1 → 下一页按钮可用', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      const nextBtn = wrapper.find('.boost-pagination__next');
      expect(nextBtn.element.disabled).toBe(false);
    });
  });

  describe('翻页事件', () => {
    it('点击下一页 → emit update:current(2) + change', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      const nextBtn = wrapper.find('.boost-pagination__next');
      await nextBtn.trigger('click');

      const updateEmitted = wrapper.emitted('update:current');
      expect(updateEmitted).toBeTruthy();
      expect(updateEmitted[updateEmitted.length - 1][0]).toBe(2);

      const changeEmitted = wrapper.emitted('change');
      expect(changeEmitted).toBeTruthy();
      // change(pagination, filters, sorter, extra)
      const changeArgs = changeEmitted[changeEmitted.length - 1];
      expect(changeArgs[0].current).toBe(2);
      expect(changeArgs[0].pageSize).toBe(10);
    });

    it('点击上一页 → emit update:current(1)', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 2 },
        },
      });
      const prevBtn = wrapper.find('.boost-pagination__prev');
      await prevBtn.trigger('click');

      const updateEmitted = wrapper.emitted('update:current');
      expect(updateEmitted).toBeTruthy();
      expect(updateEmitted[updateEmitted.length - 1][0]).toBe(1);
    });

    it('点击页码 → emit update:current', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      // 点击页码 3
      const pageItems = wrapper.findAll('.boost-pagination__item');
      const page3 = pageItems.filter((w) => w.text() === '3').at(0);
      await page3.trigger('click');

      const updateEmitted = wrapper.emitted('update:current');
      expect(updateEmitted).toBeTruthy();
      expect(updateEmitted[updateEmitted.length - 1][0]).toBe(3);
    });

    it('onChange 回调被调用', async () => {
      const onChange = vi.fn();
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1, onChange },
        },
      });
      const nextBtn = wrapper.find('.boost-pagination__next');
      await nextBtn.trigger('click');
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange.mock.calls[0][0]).toBe(2); // page
      expect(onChange.mock.calls[0][1]).toBe(10); // pageSize
    });
  });

  describe('showTotal', () => {
    it('showTotal 自定义总数显示', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 1,
            showTotal: (total) => `共 ${total} 条`,
          },
        },
      });
      expect(wrapper.find('.boost-pagination').text()).toContain('共 25 条');
    });

    it('无 showTotal → 不显示总数', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      expect(wrapper.find('.boost-pagination').text()).not.toContain('共 25 条');
    });
  });

  describe('hideOnSinglePage', () => {
    it('hideOnSinglePage=true + 只有一页 → 隐藏分页器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: [{ key: 1, name: 'A' }],
          pagination: { mode: 'client', pageSize: 10, current: 1, hideOnSinglePage: true },
        },
      });
      expect(wrapper.find('.boost-pagination').exists()).toBe(false);
    });

    it('hideOnSinglePage=false + 只有一页 → 显示分页器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: [{ key: 1, name: 'A' }],
          pagination: { mode: 'client', pageSize: 10, current: 1, hideOnSinglePage: false },
        },
      });
      expect(wrapper.find('.boost-pagination').exists()).toBe(true);
    });

    it('hideOnSinglePage 默认 false + 只有一页 → 显示分页器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: [{ key: 1, name: 'A' }],
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      expect(wrapper.find('.boost-pagination').exists()).toBe(true);
    });
  });
});

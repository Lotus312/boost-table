import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

/**
 * Step 18-4+5: showQuickJumper + position
 */
describe('BoostTable 分页 - 快速跳转与位置', () => {
  const columns = [{ title: '姓名', dataIndex: 'name', width: 150 }];
  const dataSource = Array.from({ length: 100 }).map((_, i) => ({
    key: i,
    name: `用户${i}`,
  }));

  describe('showQuickJumper', () => {
    it('showQuickJumper=false（默认）→ 不渲染跳转输入框', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      expect(wrapper.find('.boost-pagination__quick-jumper').exists()).toBe(false);
    });

    it('showQuickJumper=true → 渲染跳转输入框', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 1,
            showQuickJumper: true,
          },
        },
      });
      expect(wrapper.find('.boost-pagination__quick-jumper').exists()).toBe(true);
      expect(wrapper.find('.boost-pagination__quick-jumper input').exists()).toBe(true);
    });

    it('输入页码 + Enter → emit update:current', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 1,
            showQuickJumper: true,
          },
        },
      });
      const input = wrapper.find('.boost-pagination__quick-jumper input');
      await input.setValue('5');
      await input.trigger('keydown.enter');

      const emitted = wrapper.emitted('update:current');
      expect(emitted).toBeTruthy();
      expect(emitted[emitted.length - 1][0]).toBe(5);
    });

    it('输入超出范围的页码 → 回退到最后一页', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 1,
            showQuickJumper: true,
          },
        },
      });
      const input = wrapper.find('.boost-pagination__quick-jumper input');
      await input.setValue('999');
      await input.trigger('keydown.enter');

      const emitted = wrapper.emitted('update:current');
      expect(emitted).toBeTruthy();
      // 100条/10 = 10页，回退到第10页
      expect(emitted[emitted.length - 1][0]).toBe(10);
    });

    it('输入非数字 → 不跳转', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 3,
            showQuickJumper: true,
          },
        },
      });
      const input = wrapper.find('.boost-pagination__quick-jumper input');
      await input.setValue('abc');
      await input.trigger('keydown.enter');

      const emitted = wrapper.emitted('update:current');
      // 不应 emit
      expect(emitted).toBeFalsy();
    });
  });

  describe('position', () => {
    it('position 默认 bottomRight → 分页器在表格底部右对齐', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      const pagination = wrapper.find('.boost-pagination');
      expect(pagination.exists()).toBe(true);
      expect(pagination.classes()).toContain('boost-pagination--bottom-right');
    });

    it('position=["topRight"] → 分页器在表格顶部', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 1,
            position: ['topRight'],
          },
        },
      });
      const pagination = wrapper.find('.boost-pagination');
      expect(pagination.exists()).toBe(true);
      expect(pagination.classes()).toContain('boost-pagination--top-right');
      // 验证 DOM 顺序：分页器在承载 table 的滚动壳层之前
      const tableShell = wrapper.find('.boost-table-scroll-shell');
      const allChildren = wrapper.element.children;
      const paginationIdx = Array.from(allChildren).indexOf(pagination.element);
      const tableShellIdx = Array.from(allChildren).indexOf(tableShell.element);
      expect(paginationIdx).toBeLessThan(tableShellIdx);
    });

    it('position=["bottomLeft"] → 分页器底部左对齐', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 1,
            position: ['bottomLeft'],
          },
        },
      });
      const pagination = wrapper.find('.boost-pagination');
      expect(pagination.classes()).toContain('boost-pagination--bottom-left');
    });
  });
});

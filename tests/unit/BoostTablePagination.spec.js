import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

/**
 * Step 18: 分页集成测试
 * pagination.mode='client' → 组件内切片渲染
 */
describe('BoostTable 分页 - client 模式', () => {
  const columns = [
    { title: '姓名', dataIndex: 'name', width: 150 },
    { title: '年龄', dataIndex: 'age', width: 100 },
  ];
  // 25 条数据
  const dataSource = Array.from({ length: 25 }).map((_, i) => ({
    key: i,
    name: `用户${i}`,
    age: 20 + i,
  }));

  describe('切片渲染', () => {
    it('mode=client + pageSize=10 + current=1 → 只渲染前 10 行', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
      // 第一行是用户0
      expect(rows.at(0).text()).toContain('用户0');
      // 第十行是用户9
      expect(rows.at(9).text()).toContain('用户9');
    });

    it('mode=client + current=2 → 渲染第 11-20 行', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 2 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
      expect(rows.at(0).text()).toContain('用户10');
      expect(rows.at(9).text()).toContain('用户19');
    });

    it('mode=client + current=3（末页）→ 渲染剩余 5 行', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 3 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(5);
      expect(rows.at(0).text()).toContain('用户20');
      expect(rows.at(4).text()).toContain('用户24');
    });

    it('mode=client + current 超出总页数 → 渲染最后一页', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 99 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      // 超出时回退到最后一页（第3页，5条）
      expect(rows).toHaveLength(5);
    });

    it('mode=client + current=0 → 当作第 1 页', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10, current: 0 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
      expect(rows.at(0).text()).toContain('用户0');
    });
  });

  describe('默认值与边界', () => {
    it('pagination 无 mode → 默认 client（前端切片）', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { pageSize: 10 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
    });

    it('pagination 无 pageSize → 默认 10', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client' },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
    });

    it('pagination 无 current → 默认 1', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: { mode: 'client', pageSize: 10 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.at(0).text()).toContain('用户0');
    });

    it('pagination=false → 不分页，渲染全部', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          pagination: false,
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(25);
    });

    it('pagination 未传 → 不分页，渲染全部', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(25);
    });

    it('空数据 + pagination=client → 不崩溃，渲染空状态', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: [],
          pagination: { mode: 'client', pageSize: 10 },
        },
      });
      expect(wrapper.find('.boost-table-empty-placeholder').exists()).toBe(true);
    });
  });
});

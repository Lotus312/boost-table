import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';
import { clickSizeOptionByText } from '../helpers/popover';

/**
 * Step 18-6: server 分页
 * Step 18-7: 组合验证（分页 + 虚拟滚动 + 全选范围）
 */
describe('BoostTable server 分页', () => {
  const columns = [{ title: '姓名', dataIndex: 'name', width: 150 }];

  describe('mode=server 不切片', () => {
    it('server 模式 → 直接渲染 dataSource（业务侧已切片）', () => {
      // 业务侧只传入当前页的 10 条数据
      const pageData = Array.from({ length: 10 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: pageData,
          pagination: { mode: 'server', pageSize: 10, current: 1, total: 100 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
    });

    it('server 模式 + total=100 → 分页器显示 10 页', () => {
      const pageData = Array.from({ length: 10 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: pageData,
          pagination: { mode: 'server', pageSize: 10, current: 1, total: 100 },
        },
      });
      const pagination = wrapper.find('.boost-pagination');
      expect(pagination.exists()).toBe(true);
      // 100/10 = 10 页
      expect(pagination.text()).toContain('10');
    });

    it('server 模式翻页 → emit change 但不切片 dataSource', async () => {
      const pageData = Array.from({ length: 10 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: pageData,
          pagination: { mode: 'server', pageSize: 10, current: 1, total: 100 },
        },
      });
      const nextBtn = wrapper.find('.boost-pagination__next');
      await nextBtn.trigger('click');

      const updateEmitted = wrapper.emitted('update:current');
      expect(updateEmitted).toBeTruthy();
      expect(updateEmitted[updateEmitted.length - 1][0]).toBe(2);

      // change 事件
      const changeEmitted = wrapper.emitted('change');
      expect(changeEmitted).toBeTruthy();
      expect(changeEmitted[changeEmitted.length - 1][0].current).toBe(2);

      // 数据不切片：仍然渲染 10 行（业务侧负责更新 dataSource）
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(10);
    });

    it('server 模式切换 pageSize → emit change + current 回到 1', async () => {
      const pageData = Array.from({ length: 10 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: pageData,
          pagination: {
            mode: 'server',
            pageSize: 10,
            current: 3,
            total: 100,
            showSizeChanger: true,
          },
        },
      });
      await wrapper.find('.boost-pagination__size-changer').trigger('click');
      await wrapper.vm.$nextTick();
      clickSizeOptionByText('20');
      await wrapper.vm.$nextTick();

      const sizeEmitted = wrapper.emitted('update:pageSize');
      expect(sizeEmitted).toBeTruthy();
      expect(sizeEmitted[sizeEmitted.length - 1][0]).toBe(20);

      const currentEmitted = wrapper.emitted('update:current');
      expect(currentEmitted).toBeTruthy();
      expect(currentEmitted[currentEmitted.length - 1][0]).toBe(1);
    });
  });
});

describe('BoostTable 组合验证 - 分页 + 虚拟滚动 + 全选', () => {
  const columns = [
    { title: '姓名', dataIndex: 'name', width: 150 },
    { title: '年龄', dataIndex: 'age', width: 100 },
  ];

  describe('分页 + 虚拟滚动', () => {
    it('client 分页 + 虚拟滚动 → 虚拟滚动在当前页内工作', () => {
      const data = Array.from({ length: 100 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
        age: 20 + i,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          pagination: { mode: 'client', pageSize: 20, current: 1 },
        },
      });
      // 当前页 20 条，虚拟滚动只渲染可见行
      const rows = wrapper.findAll('.boost-table-row--virtual');
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.length).toBeLessThanOrEqual(20);
      // 第一行是用户0
      expect(rows.at(0).text()).toContain('用户0');
    });

    it('client 分页 current=2 + 虚拟滚动 → 渲染第 2 页数据', () => {
      const data = Array.from({ length: 100 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
        age: 20 + i,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          pagination: { mode: 'client', pageSize: 20, current: 2 },
        },
      });
      const rows = wrapper.findAll('.boost-table-row--virtual');
      expect(rows.length).toBeGreaterThan(0);
      // 第 2 页从用户20 开始
      expect(rows.at(0).text()).toContain('用户20');
    });
  });

  describe('分页 + 全选范围', () => {
    it('client 分页 + 全选 → 只选当前页的行', async () => {
      const data = Array.from({ length: 25 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
        age: 20 + i,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
          rowSelection: { type: 'checkbox' },
        },
      });
      const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
      await headerCheckbox.setChecked();

      const emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted).toBeTruthy();
      const keys = emitted[emitted.length - 1][0];
      // 只选当前页 10 行（key 0-9）
      expect(keys).toHaveLength(10);
      expect(keys).toEqual(expect.arrayContaining([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]));
    });

    it('client 分页 current=2 + 全选 → 只选第 2 页的行', async () => {
      const data = Array.from({ length: 25 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
        age: 20 + i,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 10, current: 2 },
          rowSelection: { type: 'checkbox' },
        },
      });
      const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
      await headerCheckbox.setChecked();

      const emitted = wrapper.emitted('update:selectedRowKeys');
      const keys = emitted[emitted.length - 1][0];
      // 只选第 2 页 10 行（key 10-19）
      expect(keys).toHaveLength(10);
      expect(keys).toEqual(expect.arrayContaining([10, 11, 12, 13, 14, 15, 16, 17, 18, 19]));
    });
  });

  describe('分页 + 选择态保持', () => {
    it('翻页后选择态不丢失（非受控模式）', async () => {
      const data = Array.from({ length: 25 }).map((_, i) => ({
        key: i,
        name: `用户${i}`,
        age: 20 + i,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
          rowSelection: { type: 'checkbox' },
        },
      });
      // 第 1 页选中 key=0
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      await checkboxes.at(1).setChecked(); // key=0

      // 模拟业务侧更新 current=2（受控 prop 更新）
      await wrapper.setProps({
        pagination: { mode: 'client', pageSize: 10, current: 2 },
      });

      // 第 2 页没有选中行
      const page2Checkboxes = wrapper.findAll('input[type="checkbox"]');
      page2Checkboxes.wrappers.slice(1).forEach((cb) => {
        expect(cb.element.checked).toBe(false);
      });

      // 翻回第 1 页
      await wrapper.setProps({
        pagination: { mode: 'client', pageSize: 10, current: 1 },
      });
      const page1Checkboxes = wrapper.findAll('input[type="checkbox"]');
      expect(page1Checkboxes.at(1).element.checked).toBe(true);
    });
  });
});

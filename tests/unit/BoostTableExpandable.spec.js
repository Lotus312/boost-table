import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

describe('BoostTable 展开行（expandedRowRender）', () => {
  const plainData = [
    { key: 1, name: 'Alice', age: 28 },
    { key: 2, name: 'Bob', age: 34 },
    { key: 3, name: 'Cathy', age: 22 },
  ];

  const plainColumns = [
    { dataIndex: 'name', title: '姓名', width: 200 },
    { dataIndex: 'age', title: '年龄', width: 100 },
  ];

  const expandedRowRender = (record) => `详情：${record.name}`;

  // ============================================================
  // 25-1 基础渲染
  // ============================================================
  describe('25-1 基础渲染', () => {
    it('传入 expandedRowRender 时每行显示展开图标（collapsed 状态）', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
        },
      });

      const collapsedIcons = wrapper.findAll('.boost-table-row-collapsed');
      expect(collapsedIcons.length).toBe(3);
    });

    it('点击展开图标 → 该行下方出现展开行内容', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
        },
      });

      // 初始无展开行
      let expandedRows = wrapper.findAll('.boost-table-expanded-row');
      expect(expandedRows.length).toBe(0);

      // 点击第一行的展开图标
      const firstExpandIcon = wrapper.find('.boost-table-row-collapsed');
      await firstExpandIcon.trigger('click');

      // 出现展开行
      expandedRows = wrapper.findAll('.boost-table-expanded-row');
      expect(expandedRows.length).toBe(1);
      expect(expandedRows.at(0).text()).toContain('详情：Alice');
    });

    it('展开后图标变为 expanded 状态', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
        },
      });

      const firstExpandIcon = wrapper.find('.boost-table-row-collapsed');
      await firstExpandIcon.trigger('click');

      // 第一行图标变为 expanded
      const expandedIcons = wrapper.findAll('.boost-table-row-expanded');
      expect(expandedIcons.length).toBe(1);
    });

    it('再次点击展开图标 → 收起展开行', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
        },
      });

      // 展开
      const firstExpandIcon = wrapper.find('.boost-table-row-collapsed');
      await firstExpandIcon.trigger('click');
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(1);

      // 收起
      const expandedIcon = wrapper.find('.boost-table-row-expanded');
      await expandedIcon.trigger('click');
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(0);
    });

    it('不传 expandedRowRender 时不显示展开图标', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
        },
      });

      const expandIcons = wrapper.findAll('.boost-table-row-expand-icon');
      expect(expandIcons.length).toBe(0);
    });

    it('自定义 expandIcon 接收到 expandable=true 并可展开详情', async () => {
      const payloads = [];
      const Host = {
        render(h) {
          return h(BoostTable, {
            props: {
              columns: plainColumns,
              dataSource: plainData,
              expandedRowRender,
              expandIcon: (payload) => {
                payloads.push(payload);
                return h('button', {
                  class: 'custom-expand-icon',
                  on: {
                    click: (event) => payload.onExpand(payload.record, event),
                  },
                }, payload.expanded ? '-' : '+');
              },
            },
          });
        },
      };
      const wrapper = mount(Host);

      expect(payloads.find(({ record }) => record.key === 1).expandable).toBe(true);
      await wrapper.find('.custom-expand-icon').trigger('click');
      expect(wrapper.find('.boost-table-expanded-row').text()).toContain('详情：Alice');
    });

    it('树形数据同时配置 expandedRowRender 时叶子行也可展开详情', async () => {
      const treeData = [
        {
          key: 1,
          name: 'Parent',
          age: 40,
          children: [{ key: 11, name: 'Leaf', age: 18 }],
        },
      ];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: treeData,
          expandedRowRender,
          defaultExpandedRowKeys: [1],
        },
      });

      const leafRow = wrapper.find('[data-row-key="11"]');
      expect(leafRow.find('.boost-table-row-collapsed').exists()).toBe(true);
      await leafRow.find('.boost-table-row-collapsed').trigger('click');

      const expandedRows = wrapper.findAll('.boost-table-expanded-row');
      expect(expandedRows.length).toBe(2);
      expect(expandedRows.at(1).text()).toContain('详情：Leaf');
    });
  });

  // ============================================================
  // 25-2 受控展开
  // ============================================================
  describe('25-2 受控展开（expandedRowKeys prop）', () => {
    it('expandedRowKeys 指定的行初始为展开状态', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
          expandedRowKeys: [2],
        },
      });

      // 第二行展开
      const expandedRows = wrapper.findAll('.boost-table-expanded-row');
      expect(expandedRows.length).toBe(1);
      expect(expandedRows.at(0).text()).toContain('详情：Bob');
    });

    it('受控模式下点击展开图标不改变内部状态，仅 emit 事件', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
          expandedRowKeys: [],
        },
      });

      const firstExpandIcon = wrapper.find('.boost-table-row-collapsed');
      await firstExpandIcon.trigger('click');

      // 受控模式：内部状态不变，展开行不出现（需业务侧更新 expandedRowKeys）
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(0);

      // 但 emit 了 update:expandedRowKeys
      const updateEvents = wrapper.emitted('update:expandedRowKeys');
      expect(updateEvents).toBeTruthy();
      expect(updateEvents[0][0]).toEqual([1]);
    });
  });

  // ============================================================
  // 25-3 expandRowByClick
  // ============================================================
  describe('25-3 expandRowByClick', () => {
    it('expandRowByClick 时点击行切换展开/收起', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
          expandRowByClick: true,
        },
      });

      // 点击第一行
      const rows = wrapper.findAll('.boost-table-row');
      await rows.at(0).trigger('click');

      // 出现展开行
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(1);
      expect(wrapper.findAll('.boost-table-expanded-row').at(0).text()).toContain('详情：Alice');

      // 再次点击收起
      await rows.at(0).trigger('click');
      expect(wrapper.findAll('.boost-table-expanded-row').length).toBe(0);
    });
  });

  // ============================================================
  // 25-4 默认展开
  // ============================================================
  describe('25-4 defaultExpandAllRows / defaultExpandedRowKeys', () => {
    it('defaultExpandAllRows 时所有行初始展开', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
          defaultExpandAllRows: true,
        },
      });

      const expandedRows = wrapper.findAll('.boost-table-expanded-row');
      expect(expandedRows.length).toBe(3);
    });

    it('defaultExpandedRowKeys 指定的行初始展开', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
          defaultExpandedRowKeys: [1, 3],
        },
      });

      const expandedRows = wrapper.findAll('.boost-table-expanded-row');
      expect(expandedRows.length).toBe(2);
      expect(expandedRows.at(0).text()).toContain('详情：Alice');
      expect(expandedRows.at(1).text()).toContain('详情：Cathy');
    });
  });

  // ============================================================
  // 25-5 虚拟模式互斥降级
  // ============================================================
  describe('25-5 虚拟模式互斥降级', () => {
    it('expandedRowRender + 虚拟模式时降级为普通渲染器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
          virtual: true,
          rowHeight: 40,
          scroll: { y: 200 },
        },
      });

      // 不使用虚拟渲染器
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(false);
      // 使用普通渲染器
      expect(wrapper.find('.boost-table-content').exists()).toBe(true);
    });
  });

  // ============================================================
  // 25-6 事件回调
  // ============================================================
  describe('25-6 事件回调', () => {
    it('点击展开图标时 emit expand 事件', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
        },
      });

      const firstExpandIcon = wrapper.find('.boost-table-row-collapsed');
      await firstExpandIcon.trigger('click');

      const expandEvents = wrapper.emitted('expand');
      expect(expandEvents).toBeTruthy();
      expect(expandEvents[0][0]).toBe(true); // expanded = true
      expect(expandEvents[0][1]).toEqual(plainData[0]); // record
    });

    it('点击收起时 emit expand 事件 with expanded=false', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
          defaultExpandedRowKeys: [1],
        },
      });

      const expandedIcon = wrapper.find('.boost-table-row-expanded');
      await expandedIcon.trigger('click');

      const expandEvents = wrapper.emitted('expand');
      expect(expandEvents).toBeTruthy();
      expect(expandEvents[0][0]).toBe(false); // expanded = false
      expect(expandEvents[0][1]).toEqual(plainData[0]); // record
    });

    it('同时 emit camelCase 与 kebab-case 展开变化事件', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: plainColumns,
          dataSource: plainData,
          expandedRowRender,
        },
      });

      const firstExpandIcon = wrapper.find('.boost-table-row-collapsed');
      await firstExpandIcon.trigger('click');

      const changeEvents = wrapper.emitted('expandedRowsChange');
      expect(changeEvents).toBeTruthy();
      expect(changeEvents[0][0]).toEqual([1]);
      const compatEvents = wrapper.emitted('expanded-rows-change');
      expect(compatEvents).toBeTruthy();
      expect(compatEvents[0][0]).toEqual([1]);
    });
  });
});

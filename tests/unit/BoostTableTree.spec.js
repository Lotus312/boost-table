import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

describe('BoostTable 树形数据集成', () => {
  const treeData = [
    { key: 1, name: 'parent1', age: 30, children: [
      { key: 11, name: 'child1-1', age: 10, children: [
        { key: 111, name: 'grandchild1-1-1', age: 5 },
      ]},
      { key: 12, name: 'child1-2', age: 12 },
    ]},
    { key: 2, name: 'parent2', age: 25, children: [
      { key: 21, name: 'child2-1', age: 8 },
    ]},
    { key: 3, name: 'leaf3', age: 40 },
  ];

  const treeColumns = [
    { dataIndex: 'name', title: '姓名', width: 200 },
    { dataIndex: 'age', title: '年龄', width: 100 },
  ];

  // ============================================================
  // A 级：基础树形渲染
  // ============================================================
  describe('A 级：基础树形渲染', () => {
    it('默认只渲染根节点（未展开）', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(3); // 3 个根节点
    });

    it('有子节点的行显示展开图标（collapsed 状态）', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      const expandIcons = wrapper.findAll('.boost-table-row-collapsed');
      expect(expandIcons.length).toBe(2); // parent1 和 parent2
    });

    it('叶子行显示占位图标（spaced）', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      const spacedIcons = wrapper.findAll('.boost-table-row-spaced');
      expect(spacedIcons.length).toBe(1); // leaf3
    });

    it('点击展开图标 → 展开子节点', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      // 初始 3 行
      expect(wrapper.findAll('.boost-table-row').length).toBe(3);

      // 点击 parent1 的展开图标
      const expandIcon = wrapper.find('.boost-table-row-collapsed');
      await expandIcon.trigger('click');

      // 展开 parent1 后：parent1 + child1-1 + child1-2 + parent2 + leaf3 = 5 行
      expect(wrapper.findAll('.boost-table-row').length).toBe(5);
    });

    it('展开后再点击 → 收起子节点', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      // 展开 parent1
      await wrapper.find('.boost-table-row-collapsed').trigger('click');
      expect(wrapper.findAll('.boost-table-row').length).toBe(5);

      // 收起 parent1（此时图标变为 expanded 状态）
      await wrapper.find('.boost-table-row-expanded').trigger('click');
      expect(wrapper.findAll('.boost-table-row').length).toBe(3);
    });

    it('多级展开 → 渲染孙节点', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      // 展开 parent1
      const expandIcons = wrapper.findAll('.boost-table-row-collapsed');
      await expandIcons.at(0).trigger('click'); // parent1

      // 展开 child1-1
      const childExpandIcons = wrapper.findAll('.boost-table-row-collapsed');
      await childExpandIcons.at(0).trigger('click'); // child1-1

      // parent1 + child1-1 + grandchild1-1-1 + child1-2 + parent2 + leaf3 = 6 行
      expect(wrapper.findAll('.boost-table-row').length).toBe(6);
    });
  });

  // ============================================================
  // A 级：缩进计算
  // ============================================================
  describe('A 级：缩进计算', () => {
    it('默认 indentSize=20 → 子节点缩进 20px', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      await wrapper.find('.boost-table-row-collapsed').trigger('click');

      const indents = wrapper.findAll('.boost-table-row-indent');
      // 第一行（parent1, level=0）indent=0px
      // 第二行（child1-1, level=1）indent=20px
      expect(indents.at(1).attributes('style')).toContain('padding-left: 20px');
    });

    it('自定义 indentSize=40 → 子节点缩进 40px', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          indentSize: 40,
        },
      });

      await wrapper.find('.boost-table-row-collapsed').trigger('click');

      const indents = wrapper.findAll('.boost-table-row-indent');
      expect(indents.at(1).attributes('style')).toContain('padding-left: 40px');
    });

    it('孙节点缩进 = indentSize * 2', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      // 展开 parent1 和 child1-1
      await wrapper.find('.boost-table-row-collapsed').trigger('click');
      const childExpandIcons = wrapper.findAll('.boost-table-row-collapsed');
      await childExpandIcons.at(0).trigger('click');

      // grandchild1-1-1 在第 3 行（index=2），level=2
      const indents = wrapper.findAll('.boost-table-row-indent');
      expect(indents.at(2).attributes('style')).toContain('padding-left: 40px');
    });
  });

  // ============================================================
  // A 级：defaultExpandAllRows
  // ============================================================
  describe('A 级：defaultExpandAllRows', () => {
    it('defaultExpandAllRows=true → 初始展开全部', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          defaultExpandAllRows: true,
        },
      });

      // 全部展开：parent1 + child1-1 + grandchild1-1-1 + child1-2 + parent2 + child2-1 + leaf3 = 7 行
      expect(wrapper.findAll('.boost-table-row').length).toBe(7);
    });
  });

  // ============================================================
  // A 级：defaultExpandedRowKeys
  // ============================================================
  describe('A 级：defaultExpandedRowKeys', () => {
    it('defaultExpandedRowKeys 指定初始展开行', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          defaultExpandedRowKeys: [2],
        },
      });

      // 展开 parent2：parent1 + parent2 + child2-1 + leaf3 = 4 行
      expect(wrapper.findAll('.boost-table-row').length).toBe(4);
    });
  });

  // ============================================================
  // A 级：受控展开
  // ============================================================
  describe('A 级：受控展开', () => {
    it('expandedRowKeys 受控 → 内部不自动展开', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          expandedRowKeys: [1],
        },
      });

      // 受控展开 parent1
      expect(wrapper.findAll('.boost-table-row').length).toBe(5);
    });

    it('受控模式下点击展开图标不修改内部状态', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          expandedRowKeys: [1],
        },
      });

      // 点击 parent2 的展开图标
      await wrapper
        .find('.boost-table-row[data-row-key="2"] .boost-table-row-collapsed')
        .trigger('click');

      // 受控模式：行数不变（parent2 不会展开）
      expect(wrapper.findAll('.boost-table-row').length).toBe(5);

      // 但 expandedRowsChange 事件已触发
      const events = wrapper.emitted('expandedRowsChange');
      expect(events).toBeDefined();
      expect(events[0][0]).toEqual([1, 2]);
      expect(wrapper.emitted('update:expandedRowKeys')[0][0]).toEqual([1, 2]);
    });

    it('受控模式下 expandedRowKeys prop 变化 → 同步展开状态', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          expandedRowKeys: [1],
        },
      });

      expect(wrapper.findAll('.boost-table-row').length).toBe(5);

      await wrapper.setProps({ expandedRowKeys: [1, 2] });

      // 同时展开 parent1 和 parent2
      expect(wrapper.findAll('.boost-table-row').length).toBe(6);
    });
  });

  // ============================================================
  // A 级：expand / expandedRowsChange 事件
  // ============================================================
  describe('A 级：事件', () => {
    it('展开触发 expand(expanded, record) 事件', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      await wrapper.find('.boost-table-row-collapsed').trigger('click');

      const expandEvents = wrapper.emitted('expand');
      expect(expandEvents).toBeDefined();
      expect(expandEvents[0][0]).toBe(true); // expanded=true
      expect(expandEvents[0][1].key).toBe(1); // record=parent1
    });

    it('收起触发 expand(false, record) 事件', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      // 先展开
      await wrapper.find('.boost-table-row-collapsed').trigger('click');
      // 再收起
      await wrapper.find('.boost-table-row-expanded').trigger('click');

      const expandEvents = wrapper.emitted('expand');
      expect(expandEvents[1][0]).toBe(false); // expanded=false
    });

    it('展开触发 expandedRowsChange(keys) 事件', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: treeColumns, dataSource: treeData },
      });

      await wrapper.find('.boost-table-row-collapsed').trigger('click');

      const changeEvents = wrapper.emitted('expandedRowsChange');
      expect(changeEvents).toBeDefined();
      expect(changeEvents[0][0]).toEqual([1]);
    });
  });

  // ============================================================
  // A 级：expandRowByClick
  // ============================================================
  describe('A 级：expandRowByClick', () => {
    it('expandRowByClick=true → 点击行切换展开', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          expandRowByClick: true,
        },
      });

      // 点击 parent1 行（非展开图标）
      const rows = wrapper.findAll('.boost-table-row');
      await rows.at(0).trigger('click');

      // 展开后 5 行
      expect(wrapper.findAll('.boost-table-row').length).toBe(5);
    });

    it('expandRowByClick=true → 叶子行点击不展开', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          expandRowByClick: true,
        },
      });

      const rows = wrapper.findAll('.boost-table-row');
      await rows.at(2).trigger('click'); // leaf3

      // 行数不变
      expect(wrapper.findAll('.boost-table-row').length).toBe(3);
    });

    it('expandRowByClick=true 且无自定义图标时不渲染默认图标', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          expandRowByClick: true,
        },
      });
      expect(wrapper.find('.boost-table-row-expand-icon').exists()).toBe(false);
    });

    it('点击选择框不会同时触发行展开', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          expandRowByClick: true,
          rowSelection: { type: 'checkbox' },
        },
      });
      const checkbox = wrapper.find('.boost-table-row input[type="checkbox"]');
      await checkbox.trigger('click');
      await checkbox.trigger('change');
      expect(wrapper.findAll('.boost-table-row')).toHaveLength(3);
    });
  });

  describe('A 级：自定义 expandIcon', () => {
    it('按契约渲染并通过 onExpand 切换展开', async () => {
      const received = [];
      const Host = {
        render(h) {
          return h(BoostTable, {
            props: {
              columns: treeColumns,
              dataSource: treeData,
              expandIcon: (payload) => {
                received.push(payload);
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
      expect(wrapper.find('.custom-expand-icon').exists()).toBe(true);
      const parentPayload = received.find((payload) => payload.record.key === 1);
      expect(parentPayload.expandable).toBe(true);
      expect(parentPayload.expanded).toBe(false);
      expect(parentPayload.needIndentSpaced).toBe(true);

      await wrapper.find('.custom-expand-icon').trigger('click');
      expect(wrapper.findAll('.boost-table-row')).toHaveLength(5);
    });
  });

  // ============================================================
  // A 级：自定义 childrenColumnName
  // ============================================================
  describe('A 级：自定义 childrenColumnName', () => {
    it('childrenColumnName="sub" → 从 sub 字段读取子节点', () => {
      const customData = [
        { key: 1, name: 'parent', sub: [
          { key: 11, name: 'child' },
        ]},
      ];

      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: customData,
          childrenColumnName: 'sub',
          defaultExpandedRowKeys: [1],
        },
      });

      expect(wrapper.findAll('.boost-table-row').length).toBe(2);
    });
  });

  // ============================================================
  // A 级：虚拟模式互斥降级
  // ============================================================
  describe('A 级：虚拟模式互斥降级', () => {
    it('树形数据 + virtual=true → 降级为普通渲染器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          virtual: true,
          rowHeight: 40,
          scroll: { y: 200 },
        },
      });

      // 应使用普通渲染器（<table>），不是虚拟容器
      expect(wrapper.find('.boost-table-content').exists()).toBe(true);
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(false);
    });
  });

  // ============================================================
  // B 级：expandIconColumnIndex
  // ============================================================
  describe('B 级：expandIconColumnIndex', () => {
    it('expandIconColumnIndex=1 → 展开图标在第 2 列', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          expandIconColumnIndex: 1,
        },
      });

      // 第 1 列不应有展开图标
      const firstCol = wrapper.findAll('.boost-table-td').at(0);
      expect(firstCol.find('.boost-table-row-expand-icon').exists()).toBe(false);

      // 第 2 列应有展开图标
      const secondCol = wrapper.findAll('.boost-table-td').at(1);
      expect(secondCol.find('.boost-table-row-expand-icon').exists()).toBe(true);
    });

    it('有选择列时默认 expandIconColumnIndex=1', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          rowSelection: { type: 'checkbox' },
        },
      });

      // 选择列在第 1 列，展开图标应在第 2 列（数据列的第 1 列）
      const dataCols = wrapper.findAll('.boost-table-td:not(.boost-table-cell--selection)');
      const firstDataCol = dataCols.at(0);
      expect(firstDataCol.find('.boost-table-row-expand-icon').exists()).toBe(true);
    });
  });

  // ============================================================
  // B 级：树形 + 选择态组合
  // ============================================================
  describe('B 级：树形 + 选择态', () => {
    it('树形数据 + 选择列 → 正确渲染选择框和展开图标', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          rowSelection: { type: 'checkbox' },
        },
      });

      // 选择框数量 = 行数
      const checkboxes = wrapper.findAll('.boost-table-row input[type="checkbox"]');
      expect(checkboxes.length).toBe(3);

      // 展开图标数量 = 有子节点的行数
      const expandIcons = wrapper.findAll('.boost-table-row-collapsed');
      expect(expandIcons.length).toBe(2);
    });

    it('展开后选择框数量增加', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: treeColumns,
          dataSource: treeData,
          rowSelection: { type: 'checkbox' },
        },
      });

      await wrapper.find('.boost-table-row-collapsed').trigger('click');

      const checkboxes = wrapper.findAll('.boost-table-row input[type="checkbox"]');
      expect(checkboxes.length).toBe(5); // parent1 + child1-1 + child1-2 + parent2 + leaf3
    });
  });

  // ============================================================
  // B 级：树形 + 排序组合
  // ============================================================
  describe('B 级：树形 + 排序', () => {
    it('树形数据 + 排序 → 排序作用于根节点', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            { ...treeColumns[0], sorter: (a, b) => a.name.localeCompare(b.name) },
            treeColumns[1],
          ],
          dataSource: treeData,
          defaultExpandedRowKeys: [1],
        },
      });

      // 点击排序
      await wrapper.find('.boost-table-column-sorters').trigger('click');

      // 排序后根节点应按 name 降序：parent2, parent1(+children), leaf3
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.at(0).text()).toContain('parent2');
      expect(rows.at(1).text()).toContain('parent1');
    });

    it('排序递归作用于展开的子节点', async () => {
      const data = [
        {
          key: 1,
          name: 'parent',
          children: [
            { key: 12, name: 'Tom' },
            { key: 11, name: 'Lucy' },
          ],
        },
      ];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            { ...treeColumns[0], sorter: (a, b) => a.name.localeCompare(b.name) },
            treeColumns[1],
          ],
          dataSource: data,
          defaultExpandedRowKeys: [1],
        },
      });
      await wrapper.find('.boost-table-column-sorters').trigger('click');
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.at(1).text()).toContain('Tom');
      expect(rows.at(2).text()).toContain('Lucy');
    });
  });
});

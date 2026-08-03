/**
 * BoostTable 迁移兼容层集成测试
 *
 * 验证 antd-vue 1.x 旧 API 在 boost-table 组件中的实际渲染效果：
 * 1. column.customRender 旧字段能正确渲染单元格
 * 2. column.scopedSlots.customRender 按 antd-vue 1.x 标准配置渲染
 * 3. column.slots.title 可渲染 VNode/VNode[] 且不发生循环序列化
 * 4. column.slots.customRender 保留早期 BoostTable 配置兼容
 */
import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

const plainData = [
  { key: 1, name: 'Alice', age: 28 },
  { key: 2, name: 'Bob', age: 32 },
  { key: 3, name: 'Charlie', age: 25 },
];

describe('BoostTable 迁移兼容层集成测试', () => {
  // ============================================================
  // customRender 旧字段渲染
  // ============================================================
  describe('customRender 旧字段兼容', () => {
    it('column.customRender 能正确渲染单元格内容', () => {
      const columns = [
        { dataIndex: 'name', title: '姓名' },
        {
          dataIndex: 'age',
          title: '年龄',
          customRender: ({ text }) => `${text}岁`,
        },
      ];
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: plainData },
      });
      const cells = wrapper.findAll('.boost-table-td');
      // 第 1 行第 2 列应为 "28岁"
      const ageCell = cells.at(1);
      expect(ageCell.text()).toBe('28岁');
      const ageCell2 = cells.at(3);
      expect(ageCell2.text()).toBe('32岁');
    });

    it('customRender 的 record/index/column 参数能拿到完整行数据', () => {
      const columns = [
        { dataIndex: 'name', title: '姓名' },
        {
          dataIndex: 'age',
          title: '年龄',
          customRender: ({ text, record, index, column }) =>
            `${record.name}-${text}-${index}-${column.dataIndex}`,
        },
      ];
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: plainData },
      });
      const cells = wrapper.findAll('.boost-table-td');
      // 第 1 行第 2 列：record.name=Alice, text=28, index=0, column.dataIndex=age
      expect(cells.at(1).text()).toBe('Alice-28-0-age');
      // 第 2 行第 2 列：record.name=Bob, text=32, index=1
      expect(cells.at(3).text()).toBe('Bob-32-1-age');
    });

    it('column.render 优先于 customRender', () => {
      const columns = [
        {
          dataIndex: 'name',
          title: '姓名',
          render: ({ text }) => `new-${text}`,
          customRender: ({ text }) => `old-${text}`,
        },
      ];
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: plainData },
      });
      const cells = wrapper.findAll('.boost-table-td');
      expect(cells.at(0).text()).toBe('new-Alice');
      expect(cells.at(1).text()).toBe('new-Bob');
    });

    it('受控排序列使用 customRender 时仍保持原列引用和激活态', () => {
      const ageColumn = {
        dataIndex: 'age',
        title: '年龄',
        sorter: (a, b) => a.age - b.age,
        sortOrder: 'ascend',
        customRender: ({ text }) => `${text}岁`,
      };
      const wrapper = mount(BoostTable, {
        propsData: { columns: [ageColumn], dataSource: plainData },
      });

      expect(wrapper.vm.currentSortColumn).toBe(ageColumn);
      expect(wrapper.find('.boost-table-column-sorter-up').classes()).toContain('on');
      expect(wrapper.find('.boost-table-td').text()).toBe('25岁');
    });
  });

  // ============================================================
  // antd-vue 1.x scopedSlots.customRender + slots.title
  // ============================================================
  describe('antd-vue 1.x 标准列插槽兼容', () => {
    it('支持 slots.title 与 scopedSlots.customRender 指向同一作用域插槽', () => {
      const columns = [
        {
          dataIndex: 'name',
          title: '收款户名',
          slots: { title: 'recAccountName' },
          scopedSlots: { customRender: 'recAccountName' },
        },
      ];
      const Host = {
        render(h) {
          return h(BoostTable, {
            props: { columns, dataSource: plainData },
            scopedSlots: {
              recAccountName: (scope) => {
                if (Object.prototype.hasOwnProperty.call(scope, 'title')) {
                  return [
                    h('span', { class: 'legacy-required-title' }, [
                      h('b', { class: 'required-mark' }, '*'),
                      scope.title,
                    ]),
                  ];
                }
                return [h('a', { class: 'legacy-account-cell' }, scope.text)];
              },
            },
          });
        },
      };

      const wrapper = mount(Host);
      expect(wrapper.find('.legacy-required-title').text()).toBe('*收款户名');
      expect(wrapper.find('.legacy-account-cell').text()).toBe('Alice');
      expect(wrapper.findAll('.legacy-account-cell')).toHaveLength(3);
    });

    it('slots.title 支持普通命名插槽返回的 VNode 数组', () => {
      const columns = [
        { dataIndex: 'name', title: '姓名', slots: { title: 'nameTitle' } },
      ];
      const Host = {
        render(h) {
          return h(BoostTable, {
            props: { columns, dataSource: plainData },
          }, [
            h('span', { slot: 'nameTitle', class: 'normal-title-slot' }, '自定义姓名'),
          ]);
        },
      };

      const wrapper = mount(Host);
      expect(wrapper.find('.normal-title-slot').text()).toBe('自定义姓名');
      expect(wrapper.find('.boost-table-th').text()).not.toContain('[object Object]');
    });

    it('scopedSlots.customRender 获取完整单元格作用域参数', () => {
      const columns = [
        {
          dataIndex: 'age',
          title: '年龄',
          scopedSlots: { customRender: 'ageSlot' },
        },
      ];
      const scopedSlots = {
        ageSlot: ({ text, record, index, column }) =>
          `${record.name}-${text}-${index}-${column.dataIndex}`,
      };
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: plainData },
        scopedSlots,
      });

      expect(wrapper.find('.boost-table-td').text()).toBe('Alice-28-0-age');
    });
  });

  // ============================================================
  // column.slots.customRender 旧写法兼容
  // ============================================================
  describe('column.slots.customRender 旧写法兼容', () => {
    it('从 scopedSlots 获取对应函数渲染单元格', () => {
      const columns = [
        { dataIndex: 'name', title: '姓名' },
        { dataIndex: 'age', title: '年龄', slots: { customRender: 'ageSlot' } },
      ];
      const scopedSlots = {
        ageSlot: ({ text }) => `年龄:${text}`,
      };
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: plainData },
        scopedSlots,
      });
      const cells = wrapper.findAll('.boost-table-td');
      expect(cells.at(1).text()).toBe('年龄:28');
      expect(cells.at(3).text()).toBe('年龄:32');
    });

    it('column.slots.customRender 找不到对应插槽时回退为原始 text', () => {
      const columns = [
        { dataIndex: 'name', title: '姓名' },
        { dataIndex: 'age', title: '年龄', slots: { customRender: 'nonExistent' } },
      ];
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: plainData },
      });
      const cells = wrapper.findAll('.boost-table-td');
      expect(cells.at(1).text()).toBe('28');
    });

    it('customRender 优先于 slots.customRender', () => {
      const columns = [
        {
          dataIndex: 'age',
          title: '年龄',
          customRender: ({ text }) => `custom:${text}`,
          slots: { customRender: 'ageSlot' },
        },
      ];
      const scopedSlots = {
        ageSlot: ({ text }) => `slot:${text}`,
      };
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: plainData },
        scopedSlots,
      });
      const cells = wrapper.findAll('.boost-table-td');
      expect(cells.at(0).text()).toBe('custom:28');
    });

    it('父组件替换旧插槽函数后使用最新函数渲染', async () => {
      const columns = [
        { dataIndex: 'age', title: '年龄', slots: { customRender: 'ageSlot' } },
      ];
      const Host = {
        data: () => ({ prefix: 'first' }),
        render(h) {
          const currentPrefix = this.prefix;
          return h(BoostTable, {
            props: { columns, dataSource: plainData },
            scopedSlots: {
              ageSlot: ({ text }) => `${currentPrefix}:${text}`,
            },
          });
        },
      };
      const wrapper = mount(Host);
      expect(wrapper.find('.boost-table-td').text()).toBe('first:28');

      await wrapper.setData({ prefix: 'second' });

      expect(wrapper.find('.boost-table-td').text()).toBe('second:28');
    });
  });

  // ============================================================
  // 虚拟模式下兼容层
  // ============================================================
  describe('虚拟模式下兼容层', () => {
    it('虚拟模式下 customRender 同样生效', () => {
      const virtualData = Array.from({ length: 100 }, (_, i) => ({
        key: i,
        name: `User${i}`,
        age: 20 + i,
      }));
      const columns = [
        { dataIndex: 'name', title: '姓名', width: 200 },
        {
          dataIndex: 'age',
          title: '年龄',
          width: 150,
          customRender: ({ text }) => `${text}岁`,
        },
      ];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource: virtualData,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
        },
      });
      const ageCells = wrapper.findAll('.boost-table-row__cell').filter((cell) => {
        const text = cell.text();
        return text.includes('岁');
      });
      expect(ageCells.length).toBeGreaterThan(0);
      ageCells.wrappers.forEach((cell) => {
        expect(cell.text()).toMatch(/^\d+岁$/);
      });
    });
  });

  // ============================================================
  // 不修改原始 columns prop
  // ============================================================
  describe('不可变性', () => {
    it('兼容层不修改原始 columns prop 对象', () => {
      const columns = [
        { dataIndex: 'name', title: '姓名' },
        {
          dataIndex: 'age',
          title: '年龄',
          customRender: ({ text }) => `${text}岁`,
        },
      ];
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource: plainData },
      });
      // 原始 columns 不应被添加 render 字段
      expect(columns[1].render).toBeUndefined();
      expect(columns[1].customRender).toBeDefined();
      // 组件应正常渲染
      const cells = wrapper.findAll('.boost-table-td');
      expect(cells.at(1).text()).toBe('28岁');
    });
  });
});

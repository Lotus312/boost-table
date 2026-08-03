import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';
import {
  getFilterDropdown,
  getFilterItems,
  toggleFilterItem,
  confirmFilter,
  resetFilter,
} from '../helpers/popover';

describe('BoostTable 筛选集成', () => {
  const data = [
    { key: 0, name: 'Jack', age: 20, gender: 'boy' },
    { key: 1, name: 'Lucy', age: 22, gender: 'girl' },
    { key: 2, name: 'Tom', age: 20, gender: 'boy' },
    { key: 3, name: 'Jerry', age: 22, gender: 'girl' },
  ];

  const filterColumns = [
    {
      dataIndex: 'name',
      title: '姓名',
      width: 150,
      filters: [
        { text: 'Jack', value: 'Jack' },
        { text: 'Lucy', value: 'Lucy' },
        { text: 'Tom', value: 'Tom' },
        { text: 'Jerry', value: 'Jerry' },
      ],
      onFilter: (value, record) => record.name.indexOf(value) !== -1,
    },
    { dataIndex: 'age', title: '年龄', width: 100 },
    {
      dataIndex: 'gender',
      title: '性别',
      width: 100,
      filters: [
        { text: '男', value: 'boy' },
        { text: '女', value: 'girl' },
      ],
      onFilter: (value, record) => record.gender === value,
    },
  ];

  // ============================================================
  // A 级：基础筛选
  // ============================================================
  describe('A 级：基础筛选', () => {
    it('筛选图标在有 filters 的列上渲染', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      // name 列和 gender 列应有筛选图标，age 列不应有
      const filters = wrapper.findAll('.boost-table-filter');
      expect(filters.length).toBe(2);
    });

    it('点击筛选图标展开下拉菜单', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      // 初始无下拉
      expect(getFilterDropdown()).toBeNull();

      // 点击第一个筛选图标
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();

      // 下拉通过 DOM teleport 挂载到 <body>
      expect(getFilterDropdown()).not.toBeNull();
      expect(getFilterItems()).toHaveLength(4); // Jack, Lucy, Tom, Jerry
      expect(wrapper.find('.boost-table-filter').classes()).toContain('boost-table-filter--open');
    });

    it('操作区按设计稿使用“重置、确定”顺序', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      const buttons = Array.from(
        getFilterDropdown().querySelectorAll('.boost-table-filter-btn'),
      );

      expect(buttons[0].classList.contains('boost-table-filter-reset')).toBe(true);
      expect(buttons[1].classList.contains('boost-table-filter-confirm')).toBe(true);
    });

    it('选项的一次 change 只切换一次', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);

      const dropdown = wrapper.findComponent({ name: 'BoostFilterDropdown' });
      expect(dropdown.vm.tempSelectedKeys).toEqual(['Jack']);
    });

    it('未点确定就关闭时丢弃本次临时选择', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      const trigger = wrapper.find('.boost-table-filter-trigger');
      await trigger.trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      await trigger.trigger('click'); // 关闭
      await wrapper.vm.$nextTick();
      await trigger.trigger('click'); // 重新打开
      await wrapper.vm.$nextTick();

      expect(getFilterItems()[0].checked).toBe(false);
    });

    it('选择筛选项并确认 → 数据被筛选', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      // 打开筛选下拉
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();

      // 勾选第一项（Jack）
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();

      // 点击确定
      confirmFilter();
      await wrapper.vm.$nextTick();

      // 仅剩 Jack 一行
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(1);
      expect(rows.at(0).text()).toContain('Jack');
    });

    it('多选筛选 → OR 逻辑', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();

      toggleFilterItem(0); // Jack
      toggleFilterItem(1); // Lucy
      await wrapper.vm.$nextTick();

      confirmFilter();
      await wrapper.vm.$nextTick();

      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(2);
      expect(rows.at(0).text()).toContain('Jack');
      expect(rows.at(1).text()).toContain('Lucy');
    });

    it('重置按钮清空筛选', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      // 先筛选
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();
      expect(wrapper.findAll('.boost-table-row').length).toBe(1);

      // 再次打开下拉并重置
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      resetFilter();
      await wrapper.vm.$nextTick();

      // 恢复全量数据
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(4);
    });

    it('筛选后筛选图标高亮', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      // 初始不高亮
      expect(wrapper.find('.boost-table-filter--selected').exists()).toBe(false);

      // 筛选后高亮
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      expect(wrapper.find('.boost-table-filter--selected').exists()).toBe(true);
    });
  });

  // ============================================================
  // A 级：change 事件
  // ============================================================
  describe('A 级：change 事件', () => {
    it('筛选触发 change(pagination, filters, sorter, extra)', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // Jack
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const changeEvents = wrapper.emitted('change');
      expect(changeEvents).toBeDefined();
      const [pagination, filters, sorter, extra] = changeEvents[changeEvents.length - 1];

      expect(filters.name).toEqual(['Jack']);
      expect(extra.action).toBe('filter');
      expect(extra.currentDataSource).toHaveLength(1);
    });

    it('多列筛选 → change 事件包含所有筛选列', async () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns: filterColumns, dataSource: data },
      });

      // 筛选 name 列
      const triggers = wrapper.findAll('.boost-table-filter-trigger');
      await triggers.at(0).trigger('click'); // name 列
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // Jack
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // 筛选 gender 列
      await triggers.at(1).trigger('click'); // gender 列
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // boy
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const changeEvents = wrapper.emitted('change');
      const [, filters] = changeEvents[changeEvents.length - 1];
      expect(filters.name).toEqual(['Jack']);
      expect(filters.gender).toEqual(['boy']);

      // AND 逻辑：Jack 且 boy → 1 行（Jack 是 boy）
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(1);
      expect(rows.at(0).text()).toContain('Jack');
    });
  });

  // ============================================================
  // A 级：受控筛选
  // ============================================================
  describe('A 级：受控筛选', () => {
    it('filteredValue 受控 → 内部不自动筛选', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              filteredValue: ['Lucy'],
            },
            filterColumns[1],
            filterColumns[2],
          ],
          dataSource: data,
        },
      });

      // 受控筛选初始生效
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(1);
      expect(rows.at(0).text()).toContain('Lucy');
    });

    it('filteredValue 为 null → 不筛选', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              filteredValue: null,
            },
            filterColumns[1],
            filterColumns[2],
          ],
          dataSource: data,
        },
      });

      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(4);
    });

    it('defaultFilteredValue → 初始筛选', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              defaultFilteredValue: ['Tom'],
            },
            filterColumns[1],
            filterColumns[2],
          ],
          dataSource: data,
        },
      });

      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(1);
      expect(rows.at(0).text()).toContain('Tom');
    });

    it('受控筛选交互发出下一筛选值和对应 currentDataSource', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              filteredValue: ['Lucy'],
            },
            filterColumns[1],
          ],
          dataSource: data,
        },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(2); // Tom
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const changeEvents = wrapper.emitted('change');
      const [, filters, , extra] = changeEvents[changeEvents.length - 1];
      expect(filters.name).toEqual(['Lucy', 'Tom']);
      expect(extra.currentDataSource.map((item) => item.name)).toEqual(['Lucy', 'Tom']);

      // 受控 prop 未更新前，表格展示仍由 filteredValue 决定
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows).toHaveLength(1);
      expect(rows.at(0).text()).toContain('Lucy');
    });

    it('混合受控与非受控列时，非受控列仍可更新', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              filteredValue: ['Jack'],
            },
            filterColumns[1],
            filterColumns[2],
          ],
          dataSource: data,
        },
      });

      const triggers = wrapper.findAll('.boost-table-filter-trigger');
      await triggers.at(1).trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0); // boy
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const changeEvents = wrapper.emitted('change');
      const [, filters] = changeEvents[changeEvents.length - 1];
      expect(filters).toEqual({ name: ['Jack'], gender: ['boy'] });
      expect(wrapper.findAll('.boost-table-row')).toHaveLength(1);
      expect(wrapper.vm.sFilters.gender).toEqual(['boy']);
    });
  });

  // ============================================================
  // A 级：filterMultiple
  // ============================================================
  describe('A 级：filterMultiple', () => {
    it('filterMultiple: false → radio 单选', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              filterMultiple: false,
            },
            filterColumns[1],
          ],
          dataSource: data,
        },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();

      // 应渲染 radio 而非 checkbox
      const radios = getFilterDropdown().querySelectorAll('.boost-table-filter-item input[type="radio"]');
      const checkboxes = getFilterDropdown().querySelectorAll('.boost-table-filter-item input[type="checkbox"]');
      expect(radios.length).toBe(4);
      expect(checkboxes.length).toBe(0);

      // 选择第一项
      radios[0].checked = true;
      radios[0].dispatchEvent(new Event('change', { bubbles: true }));
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(1);
      expect(rows.at(0).text()).toContain('Jack');
    });

    it('radio 重复选择同一项时保持选中', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              filterMultiple: false,
            },
            filterColumns[1],
          ],
          dataSource: data,
        },
      });
      const dropdown = wrapper.findComponent({ name: 'BoostFilterDropdown' });
      dropdown.vm.tempSelectedKeys = ['Jack'];
      dropdown.vm.selectSingle('Jack');
      expect(dropdown.vm.tempSelectedKeys).toEqual(['Jack']);
    });
  });

  // ============================================================
  // A 级：筛选 + 分页
  // ============================================================
  describe('A 级：筛选 + 分页', () => {
    it('筛选后重置到第 1 页', async () => {
      const pageChanges = [];
      const bigData = Array.from({ length: 25 }).map((_, i) => ({
        key: i,
        name: i < 5 ? `Jack${i}` : `User${i}`,
        age: 20 + i,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              dataIndex: 'name',
              title: '姓名',
              width: 150,
              filters: [{ text: 'Jack', value: 'Jack' }],
              onFilter: (value, record) => record.name.indexOf(value) !== -1,
            },
            { dataIndex: 'age', title: '年龄', width: 100 },
          ],
          dataSource: bigData,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 2,
            onChange: (page, pageSize) => pageChanges.push([page, pageSize]),
          },
        },
      });

      // 在第 2 页时筛选
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      // change 事件应包含 current: 1
      const changeEvents = wrapper.emitted('change');
      const [pagination] = changeEvents[changeEvents.length - 1];
      expect(pagination.current).toBe(1);
      expect(pagination.total).toBe(5);
      expect(wrapper.emitted('update:current')).toEqual([[1]]);
      expect(pageChanges).toEqual([[1, 10]]);
    });
  });

  // ============================================================
  // A 级：server 模式不本地筛选
  // ============================================================
  describe('A 级：server 模式', () => {
    it('server 分页模式不本地筛选，只 emit change', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: filterColumns,
          dataSource: data.slice(0, 2),
          pagination: { mode: 'server', pageSize: 2, current: 1, total: 4 },
        },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();

      const changeEvents = wrapper.emitted('change');
      expect(changeEvents).toBeDefined();
      const [, filters, , extra] = changeEvents[changeEvents.length - 1];
      expect(filters.name).toEqual(['Jack']);
      expect(extra.action).toBe('filter');

      // server 模式不改变本地数据
      const rows = wrapper.findAll('.boost-table-row');
      expect(rows.length).toBe(2);
    });
  });

  // ============================================================
  // B 级：自定义 filterDropdown
  // ============================================================
  describe('B 级：自定义 filterDropdown', () => {
    it('filterDropdown 组件对象渲染', async () => {
      const CustomDropdown = {
        name: 'CustomFilterDropdown',
        props: ['selectedKeys', 'confirm', 'clearFilters', 'filters', 'column'],
        render(h) {
          return h('div', { class: 'custom-filter' }, [
            h('button', {
              class: 'custom-filter-btn',
              on: { click: () => { this.confirm(); } },
            }, '自定义筛选'),
          ]);
        },
      };

      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              dataIndex: 'name',
              title: '姓名',
              width: 150,
              filterDropdown: CustomDropdown,
              onFilter: (value, record) => record.name === value,
            },
            { dataIndex: 'age', title: '年龄', width: 100 },
          ],
          dataSource: data,
        },
      });

      // 打开自定义筛选下拉
      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      const customDropdown = getFilterDropdown();

      // 应渲染自定义组件（下拉内容挂载在 <body>）
      expect(customDropdown.querySelector('.custom-filter')).not.toBeNull();
      expect(customDropdown.querySelector('.custom-filter-btn')).not.toBeNull();

      // 点击自定义按钮触发 confirm
      customDropdown.querySelector('.custom-filter-btn').dispatchEvent(
        new MouseEvent('click', { bubbles: true }),
      );
      await wrapper.vm.$nextTick();

      // 确认后下拉关闭
      expect(getFilterDropdown()).toBeNull();
    });

    it('filterDropdown 函数接收契约参数并渲染返回 VNode', async () => {
      let received;
      const Host = {
        render(h) {
          const column = {
            dataIndex: 'name',
            title: '姓名',
            width: 150,
            filters: [{ text: 'Jack', value: 'Jack' }],
            onFilter: (value, record) => record.name === value,
            filterDropdown: (payload) => {
              received = payload;
              return h('div', { class: 'function-filter-dropdown' }, '函数筛选');
            },
          };
          return h(BoostTable, {
            props: {
              columns: [column, filterColumns[1]],
              dataSource: data,
            },
          });
        },
      };
      const wrapper = mount(Host);

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();
      expect(getFilterDropdown().querySelector('.function-filter-dropdown')).not.toBeNull();
      expect(received.column.dataIndex).toBe('name');
      expect(received.visible).toBe(true);
      expect(received.selectedKeys).toEqual([]);
      expect(typeof received.setSelectedKeys).toBe('function');
      expect(typeof received.confirm).toBe('function');
      expect(typeof received.clearFilters).toBe('function');
    });
  });

  // ============================================================
  // B 级：filterDropdownVisible 受控
  // ============================================================
  describe('B 级：filterDropdownVisible 受控', () => {
    it('filterDropdownVisible 控制下拉可见性', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              filterDropdownVisible: true,
            },
            filterColumns[1],
          ],
          dataSource: data,
        },
      });

      // 初始即为可见（挂载在 <body>）
      await wrapper.vm.$nextTick();
      expect(getFilterDropdown()).not.toBeNull();
    });

    it('onFilterDropdownVisibleChange 回调被调用', async () => {
      let visibleChanges = [];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              onFilterDropdownVisibleChange: (visible) => {
                visibleChanges.push(visible);
              },
            },
            filterColumns[1],
          ],
          dataSource: data,
        },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      expect(visibleChanges).toContain(true);
    });

    it('受控面板确认时请求关闭', async () => {
      const visibleChanges = [];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              ...filterColumns[0],
              filterDropdownVisible: true,
              onFilterDropdownVisibleChange: (visible) => visibleChanges.push(visible),
            },
            filterColumns[1],
          ],
          dataSource: data,
        },
      });

      await wrapper.vm.$nextTick();
      toggleFilterItem(0);
      await wrapper.vm.$nextTick();
      confirmFilter();
      await wrapper.vm.$nextTick();
      expect(visibleChanges).toContain(false);
    });
  });

  describe('B 级：filterIcon', () => {
    it('函数按 { filtered, column } 契约调用并渲染返回 VNode', () => {
      let received;
      const Host = {
        render(h) {
          const column = {
            ...filterColumns[0],
            filteredValue: ['Jack'],
            filterIcon: (payload) => {
              received = payload;
              return h('span', { class: 'custom-filter-icon' }, 'F');
            },
          };
          return h(BoostTable, {
            props: {
              columns: [column, filterColumns[1]],
              dataSource: data,
            },
          });
        },
      };

      const wrapper = mount(Host);
      expect(wrapper.find('.custom-filter-icon').exists()).toBe(true);
      expect(received.filtered).toBe(true);
      expect(received.column.dataIndex).toBe('name');
    });
  });

  // ============================================================
  // C 级：树形 filters
  // ============================================================
  describe('C 级：树形 filters', () => {
    it('树形 filters 扁平化渲染并支持子级筛选', async () => {
      const treeFilters = [
        { text: 'Jack', value: 'Jack' },
        {
          text: 'L开头的名字',
          value: 'L-group',
          children: [
            { text: 'Lucy', value: 'Lucy' },
          ],
        },
      ];

      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [
            {
              dataIndex: 'name',
              title: '姓名',
              width: 150,
              filters: treeFilters,
              onFilter: (value, record) => record.name === value,
            },
            { dataIndex: 'age', title: '年龄', width: 100 },
          ],
          dataSource: data,
        },
      });

      await wrapper.find('.boost-table-filter-trigger').trigger('click');
      await wrapper.vm.$nextTick();

      // 树形扁平化后应渲染 2 项（Jack 和 Lucy，L-group 父节点不作为筛选项）
      const items = getFilterDropdown().querySelectorAll('.boost-table-filter-item');
      expect(items.length).toBe(2);

      // Lucy 应有缩进
      const lucyItem = items[1];
      expect(lucyItem.textContent).toContain('Lucy');
    });
  });
});

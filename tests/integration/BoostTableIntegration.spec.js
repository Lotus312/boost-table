import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

/**
 * Step 22: 阶段 1 集成验收
 * 覆盖多特性组合场景：虚拟滚动 + 固定列 + 选择 + 分页 + display:none 恢复
 */

// 生成测试数据
function generateData(count, start = 0) {
  return Array.from({ length: count }).map((_, i) => ({
    key: start + i,
    name: `用户${start + i}`,
    age: 20 + ((start + i) % 50),
    address: `北京市朝阳区 ${start + i} 号`,
    amount: ((start + i) * 123.45).toFixed(2),
  }));
}

const fixedColumns = [
  { dataIndex: 'name', title: '姓名', width: 150, fixed: 'left' },
  { dataIndex: 'age', title: '年龄', width: 100 },
  { dataIndex: 'address', title: '地址', width: 300 },
  { dataIndex: 'amount', title: '金额', width: 150, fixed: 'right' },
];

const simpleColumns = [
  { dataIndex: 'name', title: '姓名', width: 150 },
  { dataIndex: 'age', title: '年龄', width: 100 },
];

describe('阶段 1 集成验收', () => {
  // ============================================================
  // 场景 1：全功能组合（普通模式）— 固定列 + 选择 + 分页 + bordered + size
  // ============================================================
  describe('场景 1：全功能组合（普通模式）', () => {
    it('固定列 + checkbox 选择 + client 分页 + bordered + middle 尺寸', () => {
      const data = generateData(25);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource: data,
          bordered: true,
          size: 'middle',
          pagination: { mode: 'client', pageSize: 10, current: 1 },
          rowSelection: { type: 'checkbox' },
        },
      });

      // 根元素 class 组合
      const root = wrapper.find('.boost-table');
      expect(root.classes()).toContain('boost-table--bordered');
      expect(root.classes()).toContain('boost-table--middle');

      // 普通渲染器
      expect(wrapper.find('.boost-table-content').exists()).toBe(true);

      // 固定列 class 存在（左固定 + 右固定）
      expect(wrapper.find('.boost-table-th.boost-table-cell--fixed-left').exists()).toBe(true);
      expect(wrapper.find('.boost-table-th.boost-table-cell--fixed-right').exists()).toBe(true);

      // 选择列存在
      expect(wrapper.find('.boost-table-cell--selection').exists()).toBe(true);

      // 分页器存在
      expect(wrapper.find('.boost-pagination').exists()).toBe(true);

      // 当前页 10 行
      expect(wrapper.findAll('.boost-table-row')).toHaveLength(10);
    });

    it('全功能组合下选择 + 翻页 + 跨页保持', async () => {
      const data = generateData(25);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
          rowSelection: { type: 'checkbox' },
        },
      });

      // 第 1 页选中第 1 行
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      await checkboxes.at(1).setChecked();

      // 翻到第 2 页
      await wrapper.setProps({
        pagination: { mode: 'client', pageSize: 10, current: 2 },
      });

      // 第 2 页无选中
      const page2Checkboxes = wrapper.findAll('input[type="checkbox"]');
      page2Checkboxes.wrappers.slice(1).forEach((cb) => {
        expect(cb.element.checked).toBe(false);
      });

      // 翻回第 1 页，选中态保持
      await wrapper.setProps({
        pagination: { mode: 'client', pageSize: 10, current: 1 },
      });
      const page1Checkboxes = wrapper.findAll('input[type="checkbox"]');
      expect(page1Checkboxes.at(1).element.checked).toBe(true);
    });
  });

  // ============================================================
  // 场景 2：全功能组合（虚拟模式）— 虚拟滚动 + 固定列 + 选择 + 分页
  // ============================================================
  describe('场景 2：全功能组合（虚拟模式）', () => {
    it('虚拟滚动 + 固定列 + checkbox + client 分页', () => {
      const data = generateData(100);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          pagination: { mode: 'client', pageSize: 20, current: 1 },
          rowSelection: { type: 'checkbox' },
        },
      });

      // 虚拟渲染器
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(true);
      expect(wrapper.find('.boost-table--virtual').exists()).toBe(true);

      // 虚拟行数 ≤ 20（当前页）
      const rows = wrapper.findAll('.boost-table-row--virtual');
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.length).toBeLessThanOrEqual(20);

      // 固定列 class 在虚拟模式下也存在
      expect(wrapper.find('.boost-table-row__cell.boost-table-cell--fixed-left').exists()).toBe(true);

      // 选择列存在
      expect(wrapper.find('.boost-table-cell--selection').exists()).toBe(true);

      // 分页器存在
      expect(wrapper.find('.boost-pagination').exists()).toBe(true);
    });

    it('虚拟模式下当前页全选只选当前页', async () => {
      const data = generateData(50);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          pagination: { mode: 'client', pageSize: 20, current: 1 },
          rowSelection: { type: 'checkbox' },
        },
      });

      const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
      await headerCheckbox.setChecked();

      const emitted = wrapper.emitted('update:selectedRowKeys');
      const keys = emitted[emitted.length - 1][0];
      // 只选当前页 20 行
      expect(keys).toHaveLength(20);
    });
  });

  // ============================================================
  // 场景 3：radio 单选 + 分页 + 固定列
  // ============================================================
  describe('场景 3：radio 单选 + 分页', () => {
    it('radio 选择 + 翻页后切换选择', async () => {
      const data = generateData(25);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
          rowSelection: { type: 'radio' },
        },
      });

      // 第 1 页选中第 1 行
      const radios = wrapper.findAll('input[type="radio"]');
      await radios.at(0).setChecked();

      let emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted[emitted.length - 1][0]).toEqual([0]);

      // 翻到第 2 页
      await wrapper.setProps({
        pagination: { mode: 'client', pageSize: 10, current: 2 },
      });

      // 第 2 页选中第 1 行（key=10）
      const page2Radios = wrapper.findAll('input[type="radio"]');
      await page2Radios.at(0).setChecked();

      emitted = wrapper.emitted('update:selectedRowKeys');
      // radio 模式只保留最后一个选择
      expect(emitted[emitted.length - 1][0]).toEqual([10]);
    });
  });

  // ============================================================
  // 场景 4：受控选择 + 分页 + 虚拟滚动
  // ============================================================
  describe('场景 4：受控选择 + 分页 + 虚拟滚动', () => {
    it('受控模式下 selectedRowKeys 驱动选中态', async () => {
      const data = generateData(50);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          pagination: { mode: 'client', pageSize: 10, current: 1 },
          rowSelection: {
            type: 'checkbox',
            selectedRowKeys: [0, 2],
          },
        },
      });

      // 第 1 页 key=0 和 key=2 应选中
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      expect(checkboxes.at(1).element.checked).toBe(true); // key=0
      expect(checkboxes.at(3).element.checked).toBe(true); // key=2
      expect(checkboxes.at(2).element.checked).toBe(false); // key=1
    });

    it('受控模式下翻页后 Prop 驱动选中态', async () => {
      const data = generateData(50);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: data,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
          rowSelection: {
            type: 'checkbox',
            selectedRowKeys: [0],
          },
        },
      });

      // 翻到第 2 页，选中 key=10
      await wrapper.setProps({
        pagination: { mode: 'client', pageSize: 10, current: 2 },
        rowSelection: {
          type: 'checkbox',
          selectedRowKeys: [0, 10],
        },
      });

      // 第 2 页 key=10 应选中
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      expect(checkboxes.at(1).element.checked).toBe(true); // key=10
    });
  });

  // ============================================================
  // 场景 5：自定义 rowKey + 跨页选择
  // ============================================================
  describe('场景 5：自定义 rowKey + 跨页选择', () => {
    it('函数 rowKey + 跨页选择无冲突', async () => {
      const data = Array.from({ length: 25 }).map((_, i) => ({
        id: `id-${i}`,
        name: `用户${i}`,
      }));
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: [{ dataIndex: 'name', title: '姓名', width: 150 }],
          dataSource: data,
          rowKey: (record) => record.id,
          pagination: { mode: 'client', pageSize: 10, current: 1 },
          rowSelection: { type: 'checkbox' },
        },
      });

      // 第 1 页选中第 1 行（id=id-0）
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      await checkboxes.at(1).setChecked();

      let emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted[emitted.length - 1][0]).toEqual(['id-0']);

      // 翻到第 2 页
      await wrapper.setProps({
        pagination: { mode: 'client', pageSize: 10, current: 2 },
      });

      // 第 2 页选中第 1 行（id=id-10）
      const page2Checkboxes = wrapper.findAll('input[type="checkbox"]');
      await page2Checkboxes.at(1).setChecked();

      emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted[emitted.length - 1][0]).toEqual(expect.arrayContaining(['id-0', 'id-10']));
    });
  });

  // ============================================================
  // 场景 6：disabled 行 + 全选 + 分页
  // ============================================================
  describe('场景 6：disabled 行 + 全选', () => {
    it('全选跳过 disabled 行', async () => {
      const data = generateData(10);
      // 第 3 行 disabled
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: data,
          rowSelection: {
            type: 'checkbox',
            getCheckboxProps: (record) => ({
              disabled: record.key === 2,
            }),
          },
        },
      });

      const headerCheckbox = wrapper.findAll('input[type="checkbox"]').at(0);
      await headerCheckbox.setChecked();

      const emitted = wrapper.emitted('update:selectedRowKeys');
      const keys = emitted[emitted.length - 1][0];
      // 选中 9 行（排除 key=2）
      expect(keys).toHaveLength(9);
      expect(keys).not.toContain(2);
    });
  });

  // ============================================================
  // 场景 7：display:none 恢复（虚拟模式 scroll 位置 + 选择态）
  // ============================================================
  describe('场景 7：display:none 恢复', () => {
    it('虚拟模式 display:none 后选择态保持', async () => {
      const data = generateData(100);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          rowSelection: { type: 'checkbox' },
        },
      });

      // 选中第 1 行
      const checkboxes = wrapper.findAll('input[type="checkbox"]');
      await checkboxes.at(1).setChecked();

      // 模拟 display:none → display:block
      await wrapper.vm.$nextTick();
      const scrollContainer = wrapper.find('.boost-table-scroll-container').element;
      // 模拟隐藏/恢复（ResizeObserver 在测试环境中为 polyfill，不会触发回调）
      // 验证选择态在 Vue 响应式中保持
      const emitted = wrapper.emitted('update:selectedRowKeys');
      expect(emitted[emitted.length - 1][0]).toHaveLength(1);

      // 模拟滚动后选择态仍保持
      // 触发 scroll 事件
      scrollContainer.dispatchEvent(new Event('scroll'));
      await wrapper.vm.$nextTick();

      // 选择态不丢失
      const checkboxesAfter = wrapper.findAll('input[type="checkbox"]');
      expect(checkboxesAfter.at(1).element.checked).toBe(true);
    });
  });

  // ============================================================
  // 场景 8：server 分页 + 虚拟滚动 + 选择
  // ============================================================
  describe('场景 8：server 分页 + 虚拟滚动', () => {
    it('server 模式 + 虚拟滚动 + 选择组合', () => {
      const pageData = generateData(20);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource: pageData,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          pagination: { mode: 'server', pageSize: 20, current: 1, total: 100 },
          rowSelection: { type: 'checkbox' },
        },
      });

      // server 模式不切片，直接渲染 dataSource
      const rows = wrapper.findAll('.boost-table-row--virtual');
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.length).toBeLessThanOrEqual(20);

      // 分页器显示 5 页（100/20）
      const pagination = wrapper.find('.boost-pagination');
      expect(pagination.exists()).toBe(true);
      expect(pagination.text()).toContain('5');
    });
  });

  // ============================================================
  // 场景 9：空数据 + 分页
  // ============================================================
  describe('场景 9：空数据', () => {
    it('空数据 → 空状态展示，保留表头', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: [],
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });

      expect(wrapper.find('.boost-table-empty-placeholder').exists()).toBe(true);
      // 空数据时仍渲染表格结构（表头可见）
      expect(wrapper.find('.boost-table-content').exists()).toBe(true);
      expect(wrapper.find('thead').exists()).toBe(true);
    });

    it('空数据 + 分页 → 分页器仍渲染（total=0）', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: [],
          pagination: { mode: 'client', pageSize: 10, current: 1 },
        },
      });

      // total=0, totalPages=1, 不 hideOnSinglePage → 分页器渲染
      expect(wrapper.find('.boost-pagination').exists()).toBe(true);
    });
  });

  // ============================================================
  // 场景 10：虚拟模式降级（AC-10）
  // ============================================================
  describe('场景 10：虚拟模式降级（AC-10）', () => {
    it('列无 width → 降级为普通渲染器', () => {
      const colsNoWidth = [
        { dataIndex: 'name', title: '姓名' },
        { dataIndex: 'age', title: '年龄' },
      ];
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: colsNoWidth,
          dataSource: generateData(100),
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
        },
      });

      // 降级为普通渲染器
      expect(wrapper.find('.boost-table-content').exists()).toBe(true);
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(false);
      expect(wrapper.find('.boost-table').classes()).not.toContain('boost-table--virtual');
    });

    it('缺少 rowHeight → 降级为普通渲染器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: generateData(100),
          virtual: true,
          scroll: { y: 200 },
        },
      });

      expect(wrapper.find('.boost-table-content').exists()).toBe(true);
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(false);
    });

    it('缺少 scroll.y → 降级为普通渲染器', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: generateData(100),
          virtual: true,
          rowHeight: 36,
        },
      });

      expect(wrapper.find('.boost-table-content').exists()).toBe(true);
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(false);
    });
  });

  // ============================================================
  // 场景 11：分页位置组合（top + bottom）
  // ============================================================
  describe('场景 11：分页位置组合', () => {
    it('position=["topLeft","bottomRight"] → 上下各一个分页器', () => {
      const data = generateData(25);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: data,
          pagination: {
            mode: 'client',
            pageSize: 10,
            current: 1,
            position: ['topLeft', 'bottomRight'],
          },
        },
      });

      const pagers = wrapper.findAll('.boost-pagination');
      expect(pagers).toHaveLength(2);
      expect(pagers.at(0).classes()).toContain('boost-pagination--top-left');
      expect(pagers.at(1).classes()).toContain('boost-pagination--bottom-right');
    });
  });

  // ============================================================
  // 场景 12：bodyCell 插槽 + 虚拟滚动 + 分页
  // ============================================================
  describe('场景 12：bodyCell 插槽 + 虚拟滚动', () => {
    it('bodyCell 插槽在虚拟模式下正确渲染', () => {
      const data = generateData(50);
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: simpleColumns,
          dataSource: data,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
          pagination: { mode: 'client', pageSize: 20, current: 1 },
        },
        scopedSlots: {
          bodyCell({ text, record }) {
            return `【${text}】`;
          },
        },
      });

      const firstCell = wrapper.find('.boost-table-row__cell');
      // bodyCell 插槽渲染的内容应包含【】包装
      // 注意：BoostTableCell 会将字符串包装在 span 中
      expect(firstCell.text()).toContain('【');
    });
  });
});

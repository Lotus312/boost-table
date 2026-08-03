import { mount } from '@vue/test-utils';
import { describe, expect, it, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

/**
 * Step 20: 样式系统测试
 * 验证 class 命名规范、CSS 变量主题机制、设计规范色板对齐
 */
describe('BoostTable 样式系统', () => {
  const columns = [{ title: '姓名', dataIndex: 'name', width: 150 }];
  const dataSource = [{ key: 1, name: '张三' }];

  // ============ 尺寸变体 class ============
  describe('尺寸变体 class', () => {
    it('size="small" → boost-table--small', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource, size: 'small' },
      });
      expect(wrapper.find('.boost-table').classes()).toContain('boost-table--small');
    });

    it('size="middle" → boost-table--middle', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource, size: 'middle' },
      });
      expect(wrapper.find('.boost-table').classes()).toContain('boost-table--middle');
    });

    it('size="large" → boost-table--large', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource, size: 'large' },
      });
      expect(wrapper.find('.boost-table').classes()).toContain('boost-table--large');
    });

    it('默认 size → boost-table--small', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource },
      });
      expect(wrapper.find('.boost-table').classes()).toContain('boost-table--small');
    });
  });

  // ============ bordered class ============
  describe('bordered class', () => {
    it('bordered=true → boost-table--bordered', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource, bordered: true },
      });
      expect(wrapper.find('.boost-table').classes()).toContain('boost-table--bordered');
    });

    it('bordered=false → 无 boost-table--bordered', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource, bordered: false },
      });
      expect(wrapper.find('.boost-table').classes()).not.toContain('boost-table--bordered');
    });
  });

  // ============ virtual class ============
  describe('virtual class', () => {
    it('virtual=true + 完整配置 → boost-table--virtual', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
        },
      });
      expect(wrapper.find('.boost-table').classes()).toContain('boost-table--virtual');
    });

    it('virtual=false → 无 boost-table--virtual', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource, virtual: false },
      });
      expect(wrapper.find('.boost-table').classes()).not.toContain('boost-table--virtual');
    });
  });

  // ============ 渲染器 class ============
  describe('渲染器 class', () => {
    it('普通渲染器 → boost-table-content', () => {
      const wrapper = mount(BoostTable, {
        propsData: { columns, dataSource },
      });
      expect(wrapper.find('.boost-table-content').exists()).toBe(true);
    });

    it('虚拟渲染器 → boost-table-scroll-container', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns,
          dataSource,
          virtual: true,
          rowHeight: 36,
          scroll: { y: 200 },
        },
      });
      expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(true);
    });
  });

  describe('固定列滚动边界', () => {
    const fixedColumns = [
      { title: '名称', dataIndex: 'name', width: 180, fixed: 'left' },
      { title: '类型', dataIndex: 'type', width: 240 },
      { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
    ];

    it('滚动壳层暴露左右固定区宽度，供横向滚动条轨道避让', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource,
          rowSelection: { fixed: true, columnWidth: 48 },
          scroll: { x: 800 },
        },
      });

      const shellStyle = wrapper.find('.boost-table-scroll-shell').attributes('style');
      expect(shellStyle).toContain('--boost-fixed-left-width: 228px');
      expect(shellStyle).toContain('--boost-fixed-right-width: 120px');
      expect(shellStyle).toContain('--boost-horizontal-scrollbar-height: 4px');
      expect(shellStyle).toContain('--boost-vertical-scrollbar-width: 0px');
      expect(
        wrapper.find('.boost-table-scroll-wrapper').attributes('style'),
      ).toContain('overflow-x: hidden');
    });

    it('左右固定列各使用一个整表级连续阴影', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource,
          scroll: { x: 800 },
        },
      });

      expect(wrapper.findAll('.boost-table-fixed-shadow--left')).toHaveLength(1);
      expect(wrapper.findAll('.boost-table-fixed-shadow--right')).toHaveLength(1);
    });

    it('独立横向滚动条只承载非固定列宽度', () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource,
          rowSelection: { fixed: true, columnWidth: 48 },
          scroll: { x: 800 },
        },
      });

      expect(wrapper.find('.boost-table-horizontal-scrollbar').exists()).toBe(true);
      expect(
        wrapper.find('.boost-table-horizontal-scrollbar__spacer').attributes('style'),
      ).toContain('width: 452px');
    });

    it('主容器隐藏原生横向条后，触控板横滑仍同步自定义滚动条', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource,
          scroll: { x: 800 },
        },
      });
      const scroller = wrapper.find('.boost-table-scroll-wrapper');
      const scrollbar = wrapper.find('.boost-table-horizontal-scrollbar').element;
      Object.defineProperty(scroller.element, 'scrollWidth', { value: 800 });
      Object.defineProperty(scroller.element, 'clientWidth', { value: 400 });

      await scroller.trigger('wheel', { deltaX: 120 });

      expect(scroller.element.scrollLeft).toBe(120);
      expect(scrollbar.scrollLeft).toBe(120);
    });

    it('纵向滚动条使用表格内 4px 自定义轨道并双向同步', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource,
          scroll: { x: 800, y: 200 },
          size: 'middle',
        },
      });
      const shellStyle = wrapper.find('.boost-table-scroll-shell').attributes('style');
      const scroller = wrapper.find('.boost-table-scroll-wrapper');
      const verticalScrollbar = wrapper.find('.boost-table-vertical-scrollbar');

      expect(shellStyle).toContain('--boost-vertical-scrollbar-width: 4px');
      expect(shellStyle).toContain('--boost-fixed-top-height: 40px');
      expect(verticalScrollbar.exists()).toBe(true);

      scroller.element.scrollTop = 80;
      await scroller.trigger('scroll');
      expect(verticalScrollbar.element.scrollTop).toBe(80);

      verticalScrollbar.element.scrollTop = 120;
      await verticalScrollbar.trigger('scroll');
      expect(scroller.element.scrollTop).toBe(120);
    });

    it('滚动条度量直接更新 DOM，不写回响应式状态触发整表二次更新', async () => {
      const wrapper = mount(BoostTable, {
        propsData: {
          columns: fixedColumns,
          dataSource,
          scroll: { x: 1000, y: 200 },
        },
      });
      const scroller = wrapper.find('.boost-table-scroll-wrapper').element;
      const horizontalScrollbar = wrapper.find('.boost-table-horizontal-scrollbar').element;
      const verticalScrollbar = wrapper.find('.boost-table-vertical-scrollbar').element;
      const shell = wrapper.find('.boost-table-scroll-shell').element;
      const header = wrapper.find('thead').element;

      Object.defineProperties(scroller, {
        scrollWidth: { configurable: true, value: 1000 },
        clientWidth: { configurable: true, value: 400 },
        scrollHeight: { configurable: true, value: 500 },
        clientHeight: { configurable: true, value: 200 },
      });
      Object.defineProperty(horizontalScrollbar, 'clientWidth', {
        configurable: true,
        value: 400,
      });
      Object.defineProperty(verticalScrollbar, 'clientHeight', {
        configurable: true,
        value: 200,
      });
      shell.getBoundingClientRect = () => ({ top: 0 });
      header.getBoundingClientRect = () => ({ bottom: 40 });

      wrapper.vm.updateCustomScrollbarMetrics();

      expect(horizontalScrollbar.firstElementChild.style.width).toBe('1000px');
      expect(verticalScrollbar.firstElementChild.style.height).toBe('500px');
      expect(shell.style.getPropertyValue('--boost-fixed-top-height')).toBe('40px');
      expect(wrapper.vm.horizontalScrollbarContentWidth).toBeUndefined();
      expect(wrapper.vm.verticalScrollbarContentHeight).toBeUndefined();
      expect(wrapper.vm.verticalScrollbarTopOffset).toBeUndefined();

      // 无关响应式更新不应把已测量的内联尺寸重置为初始 fallback。
      await wrapper.setProps({ bordered: true });
      expect(horizontalScrollbar.firstElementChild.style.width).toBe('1000px');
      expect(verticalScrollbar.firstElementChild.style.height).toBe('500px');
    });
  });

  // ============ SCSS 文件内容验证 ============
  describe('SCSS 文件内容', () => {
    const scssPath = resolve(__dirname, '../../src/styles/boost-table.scss');
    let scssContent;

    beforeAll(() => {
      scssContent = readFileSync(scssPath, 'utf-8');
    });

    it('文件存在且非空', () => {
      expect(scssContent.length).toBeGreaterThan(0);
    });

    // CSS 自定义属性定义
    it('定义 --boost-brand-color 变量', () => {
      expect(scssContent).toContain('--boost-brand-color');
    });

    it('定义 --boost-bg-grey-color 变量', () => {
      expect(scssContent).toContain('--boost-bg-grey-color');
    });

    it('定义 --boost-text-main-color 变量', () => {
      expect(scssContent).toContain('--boost-text-main-color');
    });

    it('定义 --boost-border-color 变量', () => {
      expect(scssContent).toContain('--boost-border-color');
    });

    it('定义 --boost-header-height 变量', () => {
      expect(scssContent).toContain('--boost-header-height');
    });

    it('定义 --boost-row-height 变量', () => {
      expect(scssContent).toContain('--boost-row-height');
    });

    // 设计规范色板对齐
    it('品牌色 = #165DFF（设计规范）', () => {
      expect(scssContent).toContain('#165DFF');
    });

    it('表头背景色 = #f7f8fa（设计规范 6.2.1.x）', () => {
      expect(scssContent).toContain('#f7f8fa');
    });

    it('主文本色 = #242933（设计规范 6.2.1.x）', () => {
      expect(scssContent).toContain('#242933');
    });

    it('筛选默认色、激活色及弹层尺寸对齐设计稿', () => {
      expect(scssContent).toMatch(
        /\.boost-table-filter-trigger[\s\S]*?color:\s*var\(--boost-text-minor-color\)/,
      );
      expect(scssContent).toMatch(
        /\.boost-table-filter--open \.boost-table-filter-icon[\s\S]*?color:\s*var\(--boost-brand-color\)/,
      );
      expect(scssContent).toMatch(
        /\.boost-table-filter-dropdown[\s\S]*?width:\s*132px/,
      );
    });

    it('筛选选项使用设计稿的 PingFang SC 14px 常规字重', () => {
      expect(scssContent).toMatch(
        /\.boost-table-filter-dropdown[\s\S]*?font-family:\s*"PingFang SC"[\s\S]*?font-weight:\s*400/,
      );
      expect(scssContent).toMatch(
        /\.boost-table-filter-label[\s\S]*?font-size:\s*var\(--boost-font-size\)[\s\S]*?font-weight:\s*400[\s\S]*?line-height:\s*22px/,
      );
    });

    it('表头文字与筛选图标使用同一垂直中线', () => {
      expect(scssContent).toMatch(
        /\.boost-table-column-title[\s\S]*?height:\s*22px[\s\S]*?line-height:\s*22px[\s\S]*?vertical-align:\s*middle/,
      );
      expect(scssContent).toMatch(
        /\.boost-table-filter\s*\{[\s\S]*?vertical-align:\s*middle/,
      );
    });

    it('次要文本色 = #3f485a（设计规范 6.2.1.x）', () => {
      expect(scssContent).toContain('#3f485a');
    });

    it('边框色 = #e5e5e5（设计规范 6.2.1.x）', () => {
      expect(scssContent).toContain('#e5e5e5');
    });

    it('悬停背景 = rgba(208, 223, 255, 0.5)（设计规范 6.2.1.x）', () => {
      expect(scssContent).toContain('rgba(208, 223, 255, 0.5)');
    });

    // 尺寸变体覆盖
    it('middle 尺寸覆盖 header-height 为 40px', () => {
      expect(scssContent).toContain('40px');
    });

    it('large 尺寸覆盖 header-height 为 48px', () => {
      expect(scssContent).toContain('48px');
    });

    // class 命名规范
    it('使用 boost-table-* 前缀', () => {
      expect(scssContent).toContain('.boost-table--bordered');
      expect(scssContent).toContain('.boost-table-th');
      expect(scssContent).toContain('.boost-table-td');
      expect(scssContent).toContain('.boost-table-row');
    });

    it('固定列连续阴影不与边界线叠加', () => {
      expect(scssContent).toMatch(
        /\.boost-table--has-horizontal-scroll[\s\S]*?\.boost-table-th\.boost-table-cell--shadow-right,[\s\S]*?border-right-color:\s*transparent/,
      );
      expect(scssContent).toMatch(
        /\.boost-table-fixed-shadow--left[\s\S]*?rgba\(77, 108, 160, 0\.12\)/,
      );
    });

    it('仅无表头时为首行补顶部边框，避免表头底部出现双线', () => {
      expect(scssContent).toMatch(
        /&\.boost-table--without-header \.boost-table-row:first-child \.boost-table-td[\s\S]*?border-top:\s*1px solid/,
      );
      expect(scssContent).not.toMatch(
        /^\s*\.boost-table-row:first-child \.boost-table-td\s*\{/m,
      );
    });

    it('使用 boost-pagination-* 前缀', () => {
      expect(scssContent).toContain('.boost-pagination');
      expect(scssContent).toContain('.boost-pagination__item');
    });

    it('页码匹配设计稿的 32px 尺寸、2px 圆角和 4px 间距', () => {
      expect(scssContent).toMatch(
        /\.boost-pagination\s*\{[\s\S]*?gap:\s*4px/,
      );
      expect(scssContent).toMatch(
        /\.boost-pagination__prev,[\s\S]*?width:\s*32px[\s\S]*?height:\s*32px[\s\S]*?border-radius:\s*2px/,
      );
    });

    it('当前页使用品牌色实心底与白字', () => {
      expect(scssContent).toMatch(
        /\.boost-pagination__item--active\s*\{[\s\S]*?color:\s*var\(--boost-bg-white-color\)[\s\S]*?background:\s*var\(--boost-brand-color\)/,
      );
    });

    it('不使用属性选择器（适配 qiankun）', () => {
      // 不应包含 [data- 或 [type= 等属性选择器（伪类除外）
      const attributeSelectors = scssContent.match(/\[data-|\[type=/g);
      expect(attributeSelectors).toBeNull();
    });

    // 行状态
    it('包含悬停状态样式', () => {
      expect(scssContent).toContain(':hover');
    });

    it('包含选中行样式 boost-table-row--selected', () => {
      expect(scssContent).toContain('boost-table-row--selected');
    });

    it('包含斑马纹样式 boost-table--striped', () => {
      expect(scssContent).toContain('boost-table--striped');
    });
  });

  // ============ scoped 样式移除验证 ============
  describe('scoped 样式移除', () => {
    it('BoostTable.vue 无 <style scoped> 块', () => {
      const vuePath = resolve(__dirname, '../../src/components/BoostTable/BoostTable.vue');
      const content = readFileSync(vuePath, 'utf-8');
      expect(content).not.toContain('<style scoped>');
    });

    it('BoostPagination.vue 无 <style scoped> 块', () => {
      const vuePath = resolve(__dirname, '../../src/components/BoostTable/BoostPagination.vue');
      const content = readFileSync(vuePath, 'utf-8');
      expect(content).not.toContain('<style scoped>');
    });
  });
});

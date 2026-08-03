<template>
  <span
    ref="triggerRef"
    class="boost-table-filter"
    :class="{
      'boost-table-filter--selected': isFiltered,
      'boost-table-filter--open': isVisible,
    }"
  >
    <!-- 筛选触发图标：原生 <button> 语义化，获得键盘焦点、Enter/Space 原生触发、屏幕阅读器识别 -->
    <button
      type="button"
      class="boost-table-filter-trigger"
      :aria-expanded="String(isVisible)"
      :aria-label="`筛选${column && column.title ? ' ' + column.title : ''}`"
      @click="toggleDropdown"
    >
      <template v-if="customFilterIcon">
        <component :is="customFilterIcon" :filtered="isFiltered" :column="column" />
      </template>
      <svg
        v-else
        class="boost-table-filter-icon"
        viewBox="0 0 12 12"
        width="12"
        height="12"
      >
        <path
          d="M10,0 L2,0 L1.91466211,0.00685481401 C1.53078182,0.0698042302 1.35408805,0.551793755 1.64084427,0.847860832 L4.358,4.686 L4.35806558,11.5 C4.35806558,11.891229 4.78711418,12.130893 5.12024477,11.9257488 L7.4041136,10.5193261 L7.4730492,10.4682402 C7.57941955,10.3742461 7.64193442,10.2382237 7.64193442,10.0935772 L7.641,4.686 L10.3591557,0.847860832 C10.6663945,0.530646106 10.4416117,0 10,0 Z M8.819,1 L6.78277868,4.13547461 L6.72266194,4.21091597 C6.67034621,4.29143568 6.64193442,4.38595338 6.64193442,4.48333544 L6.641,9.814 L5.358,10.604 L5.35806558,4.48333544 L5.34876194,4.38732052 C5.33032162,4.29308511 5.28497213,4.20542525 5.21722132,4.13547461 L3.18,1 L8.819,1 Z"
          fill="currentColor"
        />
      </svg>
    </button>
  </span>
</template>

<script>
import Vue from 'vue';
import { flattenFilters } from '../../utils/filterUtils';

const DROPDOWN_WIDTH = 132;
const DROPDOWN_OFFSET = 4;

// 独立的下拉框内容组件（通过 Vue.extend 挂载到 body）
const FilterDropdownContent = {
  name: 'BoostFilterDropdownContent',
  props: {
    column: { type: Object, required: true },
    tempSelectedKeys: { type: Array, required: true },
    filterMultiple: { type: Boolean, default: true },
    filterRadioName: { type: String, default: '' },
    filterItems: { type: Array, default: () => [] },
    isFiltered: { type: Boolean, default: false },
    customFilterDropdown: { type: [Object, Function], default: null },
    dropUp: { type: Boolean, default: false },
    dropdownPos: { type: Object, default: () => ({ left: 0, top: 0 }) },
  },
  computed: {
    dropdownStyle() {
      const style = {
        left: `${this.dropdownPos.left}px`,
        zIndex: 1050,
      };
      if (this.dropUp) {
        style.bottom = `${this.dropdownPos.top}px`;
      } else {
        style.top = `${this.dropdownPos.top}px`;
      }
      return style;
    },
    customFd() {
      const fd = this.customFilterDropdown;
      if (!fd) return null;
      if (typeof fd === 'object' && (fd.tag || fd.componentOptions || fd.text)) {
        return {
          functional: true,
          render: () => fd,
        };
      }
      if (typeof fd === 'object') return fd;
      if (typeof fd === 'function') {
        return {
          functional: true,
          render: (h, ctx) => fd({
            prefixCls: 'boost-table-filter-custom',
            setSelectedKeys: ctx.props.setSelectedKeys,
            selectedKeys: ctx.props.selectedKeys,
            confirm: ctx.props.confirm,
            clearFilters: ctx.props.clearFilters,
            filters: ctx.props.filters,
            visible: true,
            column: ctx.props.column,
          }),
        };
      }
      return null;
    },
  },
  methods: {
    handleLabelClick(event, value) {
      if (event && event.target && event.target.tagName === 'INPUT') return;
      if (event && typeof event.preventDefault === 'function') event.preventDefault();
      this.$emit('toggle-item', value);
    },
    handleInputChange(value) {
      if (this.filterMultiple) {
        this.$emit('toggle-item', value);
      } else {
        this.$emit('select-single', value);
      }
    },
  },
  render(h) {
    const { dropdownStyle, dropUp, customFd, column, filterItems, tempSelectedKeys, filterMultiple, filterRadioName } = this;

    return h('div', {
      class: ['boost-table-filter-dropdown', { 'boost-table-filter-dropdown--drop-up': dropUp }],
      style: dropdownStyle,
      on: { click: (e) => e.stopPropagation() },
    }, customFd ? [
      h('div', { class: 'boost-table-filter-custom' }, [
        h(customFd, {
          props: {
            prefixCls: 'boost-table-filter-custom',
            setSelectedKeys: (keys) => this.$emit('set-selected-keys', keys),
            selectedKeys: tempSelectedKeys,
            confirm: () => this.$emit('confirm'),
            clearFilters: () => this.$emit('reset'),
            filters: column.filters,
            visible: true,
            column: column,
          },
        }),
      ]),
    ] : [
      h('ul', { class: 'boost-table-filter-menu' }, filterItems.map((item) => {
        return h('li', {
          key: String(item.value),
          class: 'boost-table-filter-item',
          style: { paddingLeft: `${16 + item._depth * 20}px` },
        }, [
          h('label', {
            class: 'boost-table-filter-label',
            on: { click: (e) => this.handleLabelClick(e, item.value) },
          }, [
            h('input', {
              attrs: {
                type: filterMultiple ? 'checkbox' : 'radio',
                name: filterMultiple ? undefined : filterRadioName,
                checked: tempSelectedKeys.includes(item.value),
              },
              on: { change: () => this.handleInputChange(item.value) },
            }),
            h('span', { class: 'boost-table-filter-text' }, item.text),
          ]),
        ]);
      })),
      h('div', { class: 'boost-table-filter-btns' }, [
        h('button', {
          class: 'boost-table-filter-btn boost-table-filter-reset',
          on: { click: () => this.$emit('reset') },
        }, '重置'),
        h('button', {
          class: 'boost-table-filter-btn boost-table-filter-confirm',
          attrs: { disabled: !tempSelectedKeys.length },
          on: { click: () => this.$emit('confirm') },
        }, '确定'),
      ]),
    ]);
  },
};

const DropdownConstructor = Vue.extend(FilterDropdownContent);

export default {
  name: 'BoostFilterDropdown',
  props: {
    column: { type: Object, required: true },
    selectedKeys: { type: Array, default: () => [] },
    getPopupContainer: { type: Function, default: null },
  },
  data() {
    return {
      sVisible: false,
      tempSelectedKeys: [...(this.selectedKeys || [])],
      dropUp: false,
      dropdownPos: { left: 0, top: 0 },
      dropdownVm: null,
    };
  },
  computed: {
    visibleControlled() {
      return this.column && 'filterDropdownVisible' in this.column;
    },
    isVisible() {
      if (this.visibleControlled) {
        return Boolean(this.column.filterDropdownVisible);
      }
      return this.sVisible;
    },
    filterMultiple() {
      return this.column && 'filterMultiple' in this.column
        ? this.column.filterMultiple
        : true;
    },
    filterRadioName() {
      return `boost-filter-${this.column && this.column.dataIndex ? this.column.dataIndex : 'default'}`;
    },
    filterItems() {
      const filters = (this.column && this.column.filters) || [];
      const flat = flattenFilters(filters);
      return flat
        .filter((item) => !item.children || item.children.length === 0)
        .map((item) => {
          const depth = this.findDepth(filters, item.value);
          return { ...item, _depth: depth };
        });
    },
    isFiltered() {
      if (!this.column) return false;
      if ('filtered' in this.column) return Boolean(this.column.filtered);
      return this.selectedKeys && this.selectedKeys.length > 0;
    },
    customFilterDropdown() {
      const fd = this.column && this.column.filterDropdown;
      if (!fd) return null;
      return fd;
    },
    customFilterIcon() {
      const fi = this.column && this.column.filterIcon;
      if (!fi) return null;
      if (typeof fi === 'function') {
        return {
          functional: true,
          render: (h, { props }) => fi({
            filtered: props.filtered,
            column: props.column,
          }),
        };
      }
      if (typeof fi === 'object' && (fi.tag || fi.componentOptions || fi.text)) {
        return {
          functional: true,
          render: () => fi,
        };
      }
      return fi;
    },
  },
  watch: {
    selectedKeys(newKeys) {
      this.tempSelectedKeys = [...(newKeys || [])];
      this.syncDropdownProps();
    },
    tempSelectedKeys() {
      this.syncDropdownProps();
    },
    dropUp() {
      this.syncDropdownProps();
    },
    dropdownPos() {
      this.syncDropdownProps();
    },
    isVisible: {
      immediate: true,
      handler(visible) {
        if (visible) {
          this.tempSelectedKeys = [...(this.selectedKeys || [])];
          this.$nextTick(() => {
            this.mountDropdown();
            this.updatePosition();
            this.bindOutsideClick();
            this.bindScrollListeners();
          });
        } else {
          this.unmountDropdown();
          this.unbindOutsideClick();
          this.unbindScrollListeners();
        }
      },
    },
  },
  beforeDestroy() {
    this.unmountDropdown();
    this.unbindOutsideClick();
    this.unbindScrollListeners();
  },
  methods: {
    findDepth(filters, value, depth = 0) {
      if (!filters) return 0;
      for (const item of filters) {
        if (item.value === value) return depth;
        if (item.children && item.children.length > 0) {
          const d = this.findDepth(item.children, value, depth + 1);
          if (d >= 0) return d;
        }
      }
      return -1;
    },
    mountDropdown() {
      if (this.dropdownVm) return;
      if (typeof document === 'undefined') return;

      // qiankun experimentalStyleIsolation 会把子应用样式 scope 为
      // [data-qiankun="app"] 后代选择器；挂到 body 会失配导致下拉无样式。
      // 优先挂载到子应用根元素内，回退 document.body。
      const mountRoot = (this.$el && this.$el.closest('[data-qiankun]')) || document.body;
      const mountNode = document.createElement('div');
      mountRoot.appendChild(mountNode);

      this.dropdownVm = new DropdownConstructor({
        propsData: {
          column: this.column,
          tempSelectedKeys: this.tempSelectedKeys,
          filterMultiple: this.filterMultiple,
          filterRadioName: this.filterRadioName,
          filterItems: this.filterItems,
          isFiltered: this.isFiltered,
          customFilterDropdown: this.customFilterDropdown,
          dropUp: this.dropUp,
          dropdownPos: this.dropdownPos,
        },
      });

      this.dropdownVm.$on('toggle-item', (value) => this.toggleItem(value));
      this.dropdownVm.$on('select-single', (value) => this.selectSingle(value));
      this.dropdownVm.$on('set-selected-keys', (keys) => this.setSelectedKeys(keys));
      this.dropdownVm.$on('confirm', () => this.handleConfirm());
      this.dropdownVm.$on('reset', () => this.handleReset());

      this.dropdownVm.$mount(mountNode);

      // $mount 会把 mountNode 替换为 $el，需要把 CSS 变量同步到实际渲染的 $el 上；
      // 配合 .boost-table-filter-btn 的 var() fallback，确保按钮首帧不因变量缺失回退黑框
      const tableEl = this.$el.closest('.boost-table');
      if (tableEl && this.dropdownVm.$el) {
        const computedStyle = window.getComputedStyle(tableEl);
        const vars = [
          '--boost-brand-color', '--boost-brand-hover-color', '--boost-brand-click-color',
          '--boost-bg-grey-color', '--boost-bg-white-color', '--boost-bg-hover-color', '--boost-bg-hover-solid-color',
          '--boost-text-main-color', '--boost-text-minor-color', '--boost-text-explain-color', '--boost-text-weak-color',
          '--boost-border-color', '--boost-font-size', '--boost-header-font-size', '--boost-header-font-weight',
        ];
        vars.forEach((v) => {
          const val = computedStyle.getPropertyValue(v);
          if (val) this.dropdownVm.$el.style.setProperty(v, val);
        });
      }
    },
    unmountDropdown() {
      if (this.dropdownVm) {
        this.dropdownVm.$destroy();
        if (this.dropdownVm.$el && this.dropdownVm.$el.parentNode) {
          this.dropdownVm.$el.parentNode.removeChild(this.dropdownVm.$el);
        }
        this.dropdownVm = null;
      }
    },
    syncDropdownProps() {
      if (this.dropdownVm) {
        this.dropdownVm.tempSelectedKeys = this.tempSelectedKeys;
        this.dropdownVm.filterItems = this.filterItems;
        this.dropdownVm.dropUp = this.dropUp;
        this.dropdownVm.dropdownPos = this.dropdownPos;
        // 触发重新渲染
        this.dropdownVm.$forceUpdate();
      }
    },
    updatePosition() {
      const trigger = this.$refs.triggerRef;
      if (!trigger || typeof window === 'undefined') return;

      const rect = trigger.getBoundingClientRect();
      const dropdown = this.dropdownVm && this.dropdownVm.$el;
      const dropdownH = dropdown
        ? dropdown.offsetHeight
        : Math.max(200, this.filterItems.length * 28 + 44);
      const viewportH = window.innerHeight;
      const spaceBelow = viewportH - rect.bottom;
      const spaceAbove = rect.top;

      this.dropUp = spaceBelow < dropdownH + DROPDOWN_OFFSET && spaceAbove > spaceBelow;

      let left = rect.right - DROPDOWN_WIDTH + 28;
      left = Math.max(8, left);
      if (left + DROPDOWN_WIDTH > window.innerWidth - 8) {
        left = window.innerWidth - DROPDOWN_WIDTH - 8;
      }

      if (this.dropUp) {
        this.dropdownPos = {
          left,
          top: viewportH - rect.top + DROPDOWN_OFFSET,
        };
      } else {
        this.dropdownPos = {
          left,
          top: rect.bottom + DROPDOWN_OFFSET,
        };
      }

      this.syncDropdownProps();

      // 挂载后再次检查实际高度，必要时翻转方向
      if (dropdown) {
        this.$nextTick(() => {
          const actualH = dropdown.offsetHeight;
          if (actualH && !this.dropUp && actualH > dropdownH) {
            const newSpaceBelow = viewportH - rect.bottom;
            if (newSpaceBelow < actualH + DROPDOWN_OFFSET && spaceAbove > newSpaceBelow) {
              this.dropUp = true;
              this.dropdownPos = {
                left,
                top: viewportH - rect.top + DROPDOWN_OFFSET,
              };
              this.syncDropdownProps();
            }
          }
        });
      }
    },
    bindScrollListeners() {
      if (typeof window === 'undefined') return;
      this._rafId = null;
      const rafUpdate = () => {
        if (this._rafId != null) return;
        this._rafId = requestAnimationFrame(() => {
          this._rafId = null;
          this.updatePosition();
        });
      };
      this._scrollHandler = rafUpdate;
      this._resizeHandler = rafUpdate;
      window.addEventListener('scroll', this._scrollHandler, true);
      window.addEventListener('resize', this._resizeHandler);
    },
    unbindScrollListeners() {
      if (this._rafId != null) {
        cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
      if (this._scrollHandler) {
        window.removeEventListener('scroll', this._scrollHandler, true);
        this._scrollHandler = null;
      }
      if (this._resizeHandler) {
        window.removeEventListener('resize', this._resizeHandler);
        this._resizeHandler = null;
      }
    },
    toggleDropdown(e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const nextVisible = !this.isVisible;

      if (nextVisible) {
        this.tempSelectedKeys = [...(this.selectedKeys || [])];
      } else {
        this.restoreSelectedKeys();
      }

      if (this.visibleControlled) {
        this.emitVisibleChange(nextVisible);
      } else {
        this.sVisible = nextVisible;
        this.emitVisibleChange(this.sVisible);
      }
    },
    handleDocumentClick(event) {
      if (!this.isVisible) return;
      const trigger = this.$refs.triggerRef;
      const dropdown = this.dropdownVm && this.dropdownVm.$el;
      if (trigger && trigger.contains(event.target)) return;
      if (dropdown && dropdown.contains(event.target)) return;

      this.restoreSelectedKeys();
      if (!this.visibleControlled) this.sVisible = false;
      this.emitVisibleChange(false);
    },
    bindOutsideClick() {
      document.addEventListener('pointerdown', this.handleDocumentClick, true);
    },
    unbindOutsideClick() {
      document.removeEventListener('pointerdown', this.handleDocumentClick, true);
    },
    restoreSelectedKeys() {
      this.tempSelectedKeys = [...(this.selectedKeys || [])];
    },
    emitVisibleChange(visible) {
      if (this.column && typeof this.column.onFilterDropdownVisibleChange === 'function') {
        this.column.onFilterDropdownVisibleChange(visible);
      }
      this.$emit('visible-change', this.column, visible);
    },
    setSelectedKeys(keys) {
      this.tempSelectedKeys = [...(keys || [])];
    },
    toggleItem(value) {
      if (!this.filterMultiple) {
        this.selectSingle(value);
        return;
      }
      const idx = this.tempSelectedKeys.indexOf(value);
      if (idx >= 0) {
        this.tempSelectedKeys.splice(idx, 1);
      } else {
        this.tempSelectedKeys.push(value);
      }
    },
    selectSingle(value) {
      this.tempSelectedKeys = [value];
    },
    handleConfirm() {
      if (!this.visibleControlled) {
        this.sVisible = false;
      }
      this.emitVisibleChange(false);
      this.$emit('confirm', this.column, [...this.tempSelectedKeys]);
    },
    handleReset() {
      this.tempSelectedKeys = [];
      if (!this.visibleControlled) {
        this.sVisible = false;
      }
      this.emitVisibleChange(false);
      this.$emit('confirm', this.column, []);
    },
  },
};
</script>

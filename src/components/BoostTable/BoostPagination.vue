<template>
  <div v-if="shouldRender" class="boost-pagination" :class="positionClass">
    <!-- 总数与每页条数按设计稿组合展示在页码前 -->
    <span
      v-if="showTotalText || showSizeChanger"
      class="boost-pagination__info"
    >
      <span v-if="showTotalText" class="boost-pagination__total">{{ showTotalText }}</span>
      <template v-if="showSizeChanger">
        <span class="boost-pagination__size-label">{{ showTotalText ? '，每页' : '每页' }}</span>
        <span ref="sizeSelect" class="boost-pagination__size-select">
          <button
            type="button"
            class="boost-pagination__size-changer"
            :class="{ 'boost-pagination__size-changer--open': sizeMenuOpen }"
            aria-label="每页条数"
            aria-haspopup="listbox"
            :aria-expanded="String(sizeMenuOpen)"
            @click="toggleSizeMenu"
            @keydown="handleSizeKeydown"
          >
            <span>{{ pageSize }}</span>
            <img
              class="boost-pagination__size-icon"
              :class="{ 'boost-pagination__size-icon--open': sizeMenuOpen }"
              :src="icDownIcon"
              alt=""
              aria-hidden="true"
            />
          </button>
        </span>
        <span class="boost-pagination__size-unit">条</span>
      </template>
    </span>

    <!-- 上一页 -->
    <button
      type="button"
      class="boost-pagination__prev"
      :disabled="current <= 1"
      aria-label="上一页"
      @click="goTo(current - 1)"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M10 3.5 5.5 8 10 12.5" />
      </svg>
    </button>

    <!-- 页码 -->
    <button
      v-for="(page, index) in displayPages"
      :key="`${page}-${index}`"
      type="button"
      class="boost-pagination__item"
      :class="{
        'boost-pagination__item--active': page === current,
        'boost-pagination__item--ellipsis': page === '...',
      }"
      :disabled="page === '...'"
      @click="goTo(page)"
    >
      {{ page === '...' ? '…' : page }}
    </button>

    <!-- 下一页 -->
    <button
      type="button"
      class="boost-pagination__next"
      :disabled="current >= totalPages"
      aria-label="下一页"
      @click="goTo(current + 1)"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="m6 3.5 4.5 4.5L6 12.5" />
      </svg>
    </button>

    <!-- 快速跳转 -->
    <span v-if="showQuickJumper" class="boost-pagination__quick-jumper">
      跳至 <input type="text" :value="jumpValue" @keydown.enter="handleJump" @input="jumpValue = $event.target.value" /> 页
    </span>
  </div>
</template>

<script>
import Vue from 'vue';
import icDownIcon from '../../assets/ic_down.svg';

const MAX_VISIBLE_PAGES = 7;
const SIZE_MENU_WIDTH = 56;
const SIZE_MENU_OFFSET = 4;

// 独立的 size-menu 组件（挂载到 body）
const SizeMenuContent = {
  name: 'BoostSizeMenuContent',
  props: {
    sizeOptions: { type: Array, required: true },
    pageSize: { type: Number, required: true },
    highlightedSizeIndex: { type: Number, default: -1 },
    dropUp: { type: Boolean, default: false },
    sizeMenuPos: { type: Object, default: () => ({ left: 0, top: 0 }) },
  },
  computed: {
    menuStyle() {
      const style = {
        left: `${this.sizeMenuPos.left}px`,
        zIndex: 1060,
      };
      if (this.dropUp) {
        style.bottom = `${this.sizeMenuPos.top}px`;
      } else {
        style.top = `${this.sizeMenuPos.top}px`;
      }
      return style;
    },
  },
  render(h) {
    const { sizeOptions, pageSize, highlightedSizeIndex, dropUp, menuStyle } = this;
    return h('ul', {
      class: ['boost-pagination__size-menu', { 'boost-pagination__size-menu--drop-up': dropUp }],
      style: menuStyle,
      attrs: {
        role: 'listbox',
        'aria-label': '每页条数选项',
      },
    }, sizeOptions.map((size, index) => {
      return h('li', {
        key: size,
        attrs: { role: 'presentation' },
      }, [
        h('button', {
          class: [
            'boost-pagination__size-option',
            {
              'boost-pagination__size-option--selected': size === pageSize,
              'boost-pagination__size-option--highlighted': index === highlightedSizeIndex,
            },
          ],
          attrs: {
            type: 'button',
            role: 'option',
            'aria-selected': String(size === pageSize),
          },
          on: {
            mouseenter: () => this.$emit('highlight', index),
            click: () => this.$emit('select', size),
          },
        }, [String(size)]),
      ]);
    }));
  },
};

const SizeMenuConstructor = Vue.extend(SizeMenuContent);

export default {
  name: 'BoostPagination',
  props: {
    current: { type: Number, default: 1 },
    pageSize: { type: Number, default: 10 },
    total: { type: Number, default: 0 },
    totalPages: { type: Number, default: 1 },
    showTotal: { type: Function, default: null },
    hideOnSinglePage: { type: Boolean, default: false },
    showSizeChanger: { type: Boolean, default: false },
    pageSizeOptions: { type: Array, default: () => ['10', '20', '50', '100'] },
    showQuickJumper: { type: Boolean, default: false },
    position: { type: Array, default: () => ['bottomRight'] },
  },
  data() {
    return {
      jumpValue: '',
      sizeMenuOpen: false,
      dropUp: false,
      highlightedSizeIndex: -1,
      sizeMenuPos: { left: 0, top: 0 },
      sizeMenuVm: null,
      icDownIcon,
    };
  },
  computed: {
    shouldRender() {
      if (this.hideOnSinglePage && this.totalPages <= 1) return false;
      return true;
    },
    positionClass() {
      const pos = this.position && this.position[0];
      if (!pos) return 'boost-pagination--bottom-right';
      const kebab = pos.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `boost-pagination--${kebab}`;
    },
    showTotalText() {
      if (typeof this.showTotal !== 'function') return '';
      const start = this.total === 0 ? 0 : (this.current - 1) * this.pageSize + 1;
      const end = Math.min(this.current * this.pageSize, this.total);
      return this.showTotal(this.total, [start, end]);
    },
    sizeOptions() {
      return this.pageSizeOptions.map((s) => Number(s));
    },
    displayPages() {
      const total = this.totalPages;
      if (total <= MAX_VISIBLE_PAGES) {
        return Array.from({ length: total }, (_, i) => i + 1);
      }
      const current = this.current;
      if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
      if (current >= total - 3) {
        return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
      }
      return [1, '...', current - 1, current, current + 1, '...', total];
    },
  },
  watch: {
    sizeMenuOpen: {
      immediate: true,
      handler(open) {
        if (typeof document === 'undefined') return;
        if (open) {
          this.highlightCurrentSize();
          this.$nextTick(() => {
            this.mountSizeMenu();
            this.updateSizeMenuPosition();
            this.bindSizeMenuScrollListeners();
          });
          document.addEventListener('pointerdown', this.handleSizeOutsidePointerDown, true);
        } else {
          this.unmountSizeMenu();
          this.unbindSizeMenuScrollListeners();
          document.removeEventListener('pointerdown', this.handleSizeOutsidePointerDown, true);
        }
      },
    },
    pageSize() {
      if (this.sizeMenuOpen) this.highlightCurrentSize();
      this.syncSizeMenuProps();
    },
    highlightedSizeIndex() {
      this.syncSizeMenuProps();
    },
    dropUp() {
      this.syncSizeMenuProps();
    },
    sizeMenuPos() {
      this.syncSizeMenuProps();
    },
    showSizeChanger(show) {
      if (!show) this.closeSizeMenu();
    },
  },
  beforeDestroy() {
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', this.handleSizeOutsidePointerDown, true);
    }
    this.unmountSizeMenu();
    this.unbindSizeMenuScrollListeners();
  },
  methods: {
    goTo(page) {
      if (page === '...') return;
      page = Math.max(1, Math.min(this.totalPages, page));
      if (page === this.current) return;
      this.$emit('page-change', page, this.pageSize);
    },
    highlightCurrentSize() {
      const index = this.sizeOptions.indexOf(Number(this.pageSize));
      this.highlightedSizeIndex = index >= 0 ? index : 0;
    },
    mountSizeMenu() {
      if (this.sizeMenuVm) return;
      if (typeof document === 'undefined') return;

      // qiankun experimentalStyleIsolation 会把子应用样式 scope 为
      // [data-qiankun="app"] 后代选择器；挂到 body 会失配导致菜单无样式。
      // 优先挂载到子应用根元素内，回退 document.body。
      const mountRoot = (this.$el && this.$el.closest('[data-qiankun]')) || document.body;
      const mountNode = document.createElement('div');
      mountRoot.appendChild(mountNode);

      this.sizeMenuVm = new SizeMenuConstructor({
        propsData: {
          sizeOptions: this.sizeOptions,
          pageSize: this.pageSize,
          highlightedSizeIndex: this.highlightedSizeIndex,
          dropUp: this.dropUp,
          sizeMenuPos: this.sizeMenuPos,
        },
      });

      this.sizeMenuVm.$on('highlight', (index) => {
        this.highlightedSizeIndex = index;
      });
      this.sizeMenuVm.$on('select', (size) => {
        this.selectPageSize(size);
      });

      this.sizeMenuVm.$mount(mountNode);

      // $mount 会替换 mountNode，把 CSS 变量设置到实际的 $el 上
      const tableEl = this.$el.closest('.boost-table');
      if (tableEl && this.sizeMenuVm.$el) {
        const computedStyle = window.getComputedStyle(tableEl);
        const vars = [
          '--boost-brand-color', '--boost-brand-hover-color', '--boost-brand-click-color',
          '--boost-bg-grey-color', '--boost-bg-white-color', '--boost-bg-hover-color', '--boost-bg-hover-solid-color',
          '--boost-text-main-color', '--boost-text-minor-color', '--boost-text-explain-color', '--boost-text-weak-color',
          '--boost-border-color', '--boost-font-size', '--boost-header-font-size', '--boost-header-font-weight',
        ];
        vars.forEach((v) => {
          const val = computedStyle.getPropertyValue(v);
          if (val) this.sizeMenuVm.$el.style.setProperty(v, val);
        });
      }
    },
    unmountSizeMenu() {
      if (this.sizeMenuVm) {
        this.sizeMenuVm.$destroy();
        if (this.sizeMenuVm.$el && this.sizeMenuVm.$el.parentNode) {
          this.sizeMenuVm.$el.parentNode.removeChild(this.sizeMenuVm.$el);
        }
        this.sizeMenuVm = null;
      }
    },
    syncSizeMenuProps() {
      if (this.sizeMenuVm) {
        this.sizeMenuVm.pageSize = this.pageSize;
        this.sizeMenuVm.highlightedSizeIndex = this.highlightedSizeIndex;
        this.sizeMenuVm.dropUp = this.dropUp;
        this.sizeMenuVm.sizeMenuPos = this.sizeMenuPos;
        this.sizeMenuVm.$forceUpdate();
      }
    },
    updateSizeMenuPosition() {
      const trigger = this.$refs.sizeSelect;
      if (!trigger || typeof window === 'undefined') return;

      const rect = trigger.getBoundingClientRect();
      const menu = this.sizeMenuVm && this.sizeMenuVm.$el;
      const menuH = menu
        ? menu.offsetHeight
        : this.sizeOptions.length * 28 + 8;
      const viewportH = window.innerHeight;
      const spaceBelow = viewportH - rect.bottom;
      const spaceAbove = rect.top;

      this.dropUp = spaceBelow < menuH + SIZE_MENU_OFFSET && spaceAbove > spaceBelow;

      let left = rect.left;
      if (left + SIZE_MENU_WIDTH > window.innerWidth - 8) {
        left = window.innerWidth - SIZE_MENU_WIDTH - 8;
      }
      left = Math.max(8, left);

      if (this.dropUp) {
        this.sizeMenuPos = {
          left,
          top: viewportH - rect.top + SIZE_MENU_OFFSET,
        };
      } else {
        this.sizeMenuPos = {
          left,
          top: rect.bottom + SIZE_MENU_OFFSET,
        };
      }

      this.syncSizeMenuProps();

      // 挂载后检查实际高度，必要时翻转
      if (menu) {
        this.$nextTick(() => {
          const actualH = menu.offsetHeight;
          if (actualH && !this.dropUp && actualH > menuH) {
            const newSpaceBelow = viewportH - rect.bottom;
            if (newSpaceBelow < actualH + SIZE_MENU_OFFSET && spaceAbove > newSpaceBelow) {
              this.dropUp = true;
              this.sizeMenuPos = {
                left,
                top: viewportH - rect.top + SIZE_MENU_OFFSET,
              };
              this.syncSizeMenuProps();
            }
          }
        });
      }
    },
    bindSizeMenuScrollListeners() {
      if (typeof window === 'undefined') return;
      this._sizeRafId = null;
      const rafUpdate = () => {
        if (this._sizeRafId != null) return;
        this._sizeRafId = requestAnimationFrame(() => {
          this._sizeRafId = null;
          this.updateSizeMenuPosition();
        });
      };
      this._sizeScrollHandler = rafUpdate;
      this._sizeResizeHandler = rafUpdate;
      window.addEventListener('scroll', this._sizeScrollHandler, true);
      window.addEventListener('resize', this._sizeResizeHandler);
    },
    unbindSizeMenuScrollListeners() {
      if (this._sizeRafId != null) {
        cancelAnimationFrame(this._sizeRafId);
        this._sizeRafId = null;
      }
      if (this._sizeScrollHandler) {
        window.removeEventListener('scroll', this._sizeScrollHandler, true);
        this._sizeScrollHandler = null;
      }
      if (this._sizeResizeHandler) {
        window.removeEventListener('resize', this._sizeResizeHandler);
        this._sizeResizeHandler = null;
      }
    },
    openSizeMenu() {
      this.sizeMenuOpen = true;
    },
    closeSizeMenu() {
      this.sizeMenuOpen = false;
      this.dropUp = false;
      this.highlightedSizeIndex = -1;
    },
    toggleSizeMenu() {
      if (this.sizeMenuOpen) this.closeSizeMenu();
      else this.openSizeMenu();
    },
    moveSizeHighlight(offset) {
      if (!this.sizeMenuOpen) {
        this.openSizeMenu();
        return;
      }
      const length = this.sizeOptions.length;
      if (!length) return;
      const current = this.highlightedSizeIndex < 0 ? 0 : this.highlightedSizeIndex;
      this.highlightedSizeIndex = (current + offset + length) % length;
    },
    handleSizeKeydown(event) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        this.moveSizeHighlight(event.key === 'ArrowDown' ? 1 : -1);
        return;
      }
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (!this.sizeMenuOpen) {
          this.openSizeMenu();
          return;
        }
        const size = this.sizeOptions[this.highlightedSizeIndex];
        if (size !== undefined) this.selectPageSize(size);
        return;
      }
      if (event.key === 'Escape' && this.sizeMenuOpen) {
        event.preventDefault();
        this.closeSizeMenu();
      }
    },
    handleSizeOutsidePointerDown(event) {
      const root = this.$refs.sizeSelect;
      const menu = this.sizeMenuVm && this.sizeMenuVm.$el;
      if (root && root.contains(event.target)) return;
      if (menu && menu.contains(event.target)) return;
      this.closeSizeMenu();
    },
    selectPageSize(size) {
      const nextSize = Number(size);
      this.closeSizeMenu();
      if (nextSize !== this.pageSize) this.$emit('size-change', nextSize);
    },
    handleJump() {
      const page = parseInt(this.jumpValue, 10);
      if (isNaN(page) || page < 1) return;
      const clamped = Math.max(1, Math.min(this.totalPages, page));
      this.jumpValue = '';
      if (clamped !== this.current) {
        this.$emit('page-change', clamped, this.pageSize);
      }
    },
  },
};
</script>

<!-- 样式已提取至 src/styles/boost-table.scss，通过 class-based 隔离适配 qiankun -->

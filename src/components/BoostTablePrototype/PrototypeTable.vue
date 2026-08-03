<template>
  <div
    ref="bodyRef"
    class="boost-table-prototype"
    :style="containerStyle"
    @scroll="handleScroll"
  >
    <!-- 表头 -->
    <div
      class="boost-table-header"
      :style="headerStyle"
    >
      <div
        v-if="rowSelection"
        class="boost-table-header__cell boost-table-cell--selection"
        :class="{ 'boost-table-cell--fixed-left': isSelectionFixed }"
        :style="selectionCellStyle"
      >
        <input
          v-if="rowSelection.type === 'checkbox'"
          type="checkbox"
          :checked="isAllSelected"
          @change="handleSelectAll"
        />
      </div>
      <div
        v-for="(col, i) in columns"
        :key="col.dataIndex"
        class="boost-table-header__cell"
        :class="getFixedClass(col)"
        :style="getCellStyle(col, i)"
      >
        {{ col.title }}
      </div>
    </div>

    <!-- 表体占位层撑起总高度 -->
    <div
      class="boost-table-placeholder"
      :style="placeholderStyle"
    >
      <!-- 可见行 -->
      <div
        v-for="item in visibleData"
        :key="item.key"
        class="boost-table-row"
        :style="rowStyle"
      >
        <div
          v-if="rowSelection"
          class="boost-table-row__cell boost-table-cell--selection"
          :class="{ 'boost-table-cell--fixed-left': isSelectionFixed }"
          :style="selectionCellStyle"
        >
          <input
            v-if="rowSelection.type === 'checkbox'"
            type="checkbox"
            :checked="selectionSet.has(item.key)"
            @change="handleSelectRow(item.key)"
          />
        </div>
        <div
          v-for="(col, i) in columns"
          :key="col.dataIndex"
          class="boost-table-row__cell"
          :class="getFixedClass(col)"
          :style="getCellStyle(col, i)"
        >
          {{ item[col.dataIndex] }}
        </div>
      </div>
    </div>

    <!-- 位于占位层之后，sticky bottom 使其始终贴在同一滚动视口底部 -->
    <div
      v-if="summary"
      class="boost-table-summary"
      :style="summaryStyle"
    >
      <div
        v-if="rowSelection"
        class="boost-table-summary__cell boost-table-cell--selection"
        :class="{ 'boost-table-cell--fixed-left': isSelectionFixed }"
        :style="selectionCellStyle"
      />
      <div
        v-for="(col, i) in columns"
        :key="col.dataIndex"
        class="boost-table-summary__cell"
        :class="getFixedClass(col)"
        :style="getCellStyle(col, i)"
      >
        {{ summary[col.dataIndex] }}
      </div>
    </div>
  </div>
</template>

<script>
import { computeVisibleRange } from '../../utils/virtualScroll';
import { buildGridTemplate, validateColumnsForVirtual } from '../../utils/gridTemplateColumns';
import { computeStickyOffsets } from '../../utils/stickyUtils';
import { createSelectionSet } from '../../utils/selectionSet';
import { createVisibilitySentinel } from '../../utils/visibilitySentinel';

const OVERSCAN = 5;
const DEFAULT_SELECTION_WIDTH = 48;

export default {
  name: 'PrototypeTable',
  props: {
    columns: { type: Array, default: () => [] },
    dataSource: { type: Array, default: () => [] },
    rowHeight: { type: Number, default: 36 },
    scroll: { type: Object, default: () => ({}) },
    virtual: { type: Boolean, default: false },
    rowSelection: { type: Object, default: null },
    summary: { type: Object, default: null },
  },
  data() {
    return {
      scrollTop: 0,
      viewportHeight: 0,
      // 非响应式选中态集合
      selectionSet: createSelectionSet(),
      // 响应式触发器（用于强制更新 checkbox UI）
      selectionVersion: 0,
    };
  },
  computed: {
    // 虚拟模式降级判断
    useVirtual() {
      if (!this.virtual) return false;
      if (!this.rowHeight || !this.scroll || !this.scroll.y) return false;
      if (!validateColumnsForVirtual(this.columns)) return false;
      return true;
    },
    // 可见行范围
    visibleRange() {
      if (!this.useVirtual) {
        return {
          startIndex: 0,
          endIndex: this.dataSource.length,
          offsetY: 0,
          totalHeight: this.dataSource.length * this.rowHeight,
        };
      }
      return computeVisibleRange({
        total: this.dataSource.length,
        rowHeight: this.rowHeight,
        viewportHeight: this.scroll.y,
        scrollTop: this.scrollTop,
        overscan: OVERSCAN,
      });
    },
    visibleData() {
      return this.dataSource.slice(this.visibleRange.startIndex, this.visibleRange.endIndex);
    },
    // Grid 列宽
    gridTemplate() {
      const options = {};
      if (this.rowSelection) {
        const selCol = this.rowSelection.columnWidth || DEFAULT_SELECTION_WIDTH;
        options.selectionColumnWidth = selCol;
      }
      return buildGridTemplate(this.columns, options);
    },
    // sticky offset
    stickyOffsets() {
      const cols = this.rowSelection
        ? [
            {
              width: this.rowSelection.columnWidth || DEFAULT_SELECTION_WIDTH,
              fixed: this.isSelectionFixed ? 'left' : undefined,
            },
            ...this.columns,
          ]
        : this.columns;
      return computeStickyOffsets(cols);
    },
    // 样式
    containerStyle() {
      const headerHeight = 32;
      return {
        height: this.scroll && this.scroll.y ? `${this.scroll.y + headerHeight}px` : 'auto',
        overflow: 'auto',
      };
    },
    headerStyle() {
      return {
        'grid-template-columns': this.gridTemplate,
        position: 'sticky',
        top: 0,
        'z-index': 10,
      };
    },
    rowStyle() {
      return {
        'grid-template-columns': this.gridTemplate,
        height: `${this.rowHeight}px`,
      };
    },
    summaryStyle() {
      return {
        'grid-template-columns': this.gridTemplate,
        position: 'sticky',
        bottom: '0px',
        'z-index': 10,
      };
    },
    placeholderStyle() {
      return {
        height: `${this.visibleRange.totalHeight}px`,
        'padding-top': `${this.visibleRange.offsetY}px`,
        position: 'relative',
        'box-sizing': 'border-box',
      };
    },
    selectionCellStyle() {
      const width = this.rowSelection ? this.rowSelection.columnWidth || DEFAULT_SELECTION_WIDTH : DEFAULT_SELECTION_WIDTH;
      const style = {
        width: `${width}px`,
        'box-sizing': 'border-box',
      };
      if (this.isSelectionFixed) {
        style.position = 'sticky';
        style.left = '0px';
        style.zIndex = 3;
      }
      return style;
    },
    isSelectionFixed() {
      return Boolean(this.rowSelection && this.rowSelection.fixed);
    },
    isAllSelected() {
      // 强制读取 selectionVersion 以触发响应式更新
      void this.selectionVersion;
      if (this.dataSource.length === 0) return false;
      return this.dataSource.every((item) => this.selectionSet.has(item.key));
    },
  },
  mounted() {
    if (this.useVirtual && this.$refs.bodyRef) {
      this.viewportHeight = this.$refs.bodyRef.clientHeight;
    }
    // display:none 恢复哨兵
    if (this.$refs.bodyRef) {
      this._sentinel = createVisibilitySentinel({
        onVisible: () => {
          if (this._savedScroll) {
            this.$refs.bodyRef.scrollTop = this._savedScroll.top;
            this.$refs.bodyRef.scrollLeft = this._savedScroll.left || 0;
            this.scrollTop = this._savedScroll.top;
          }
        },
      });
      this._sentinel.observe(this.$refs.bodyRef);
    }
  },
  beforeDestroy() {
    if (this._sentinel) this._sentinel.disconnect();
    if (this._rafId) cancelAnimationFrame(this._rafId);
  },
  methods: {
    handleScroll(e) {
      if (!this.useVirtual) return;
      const target = e.target;
      // 持续保存 scroll 位置，供 display:none 恢复使用
      this._savedScroll = { top: target.scrollTop, left: target.scrollLeft };
      // 使用 rAF 合并计算
      if (this._rafId) cancelAnimationFrame(this._rafId);
      this._rafId = requestAnimationFrame(() => {
        this.scrollTop = target.scrollTop;
      });
    },
    getFixedClass(col) {
      if (col.fixed === 'left' || col.fixed === true) return 'boost-table-cell--fixed-left';
      if (col.fixed === 'right') return 'boost-table-cell--fixed-right';
      return '';
    },
    getCellStyle(col, index) {
      // 索引需要考虑选择列偏移
      const offsetIndex = this.rowSelection ? index + 1 : index;
      const style = {};
      if (col.fixed === 'left' || col.fixed === true) {
        style.position = 'sticky';
        style.left = `${this.stickyOffsets.leftOffsets[offsetIndex]}px`;
        style.zIndex = 2;
      } else if (col.fixed === 'right') {
        style.position = 'sticky';
        style.right = `${this.stickyOffsets.rightOffsets[offsetIndex]}px`;
        style.zIndex = 2;
      }
      return style;
    },
    handleSelectAll(e) {
      const checked = e.target.checked;
      if (checked) {
        this.selectionSet.selectAll(this.dataSource.map((item) => item.key));
      } else {
        this.selectionSet.clear();
      }
      this.selectionVersion++;
      this.$emit('selection-change', this.selectionSet.getKeys());
    },
    handleSelectRow(key) {
      if (this.selectionSet.has(key)) {
        this.selectionSet.remove(key);
      } else {
        this.selectionSet.add(key);
      }
      this.selectionVersion++;
      this.$emit('selection-change', this.selectionSet.getKeys());
    },
  },
};
</script>

<style scoped>
.boost-table-prototype {
  display: block;
  border: 1px solid #e5e5e5;
}

.boost-table-header {
  display: grid;
  background-color: #f7f8fa;
  border-bottom: 1px solid #e5e5e5;
}

.boost-table-header__cell {
  padding: 0 16px;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  color: #3f485a;
  background-color: #f7f8fa;
}

.boost-table-placeholder {
  position: relative;
}

.boost-table-row {
  display: grid;
  border-bottom: 1px solid #e5e5e5;
}

.boost-table-row__cell {
  padding: 2px 16px;
  font-size: 14px;
  color: #242933;
  background-color: #fff;
}

.boost-table-summary {
  display: grid;
  min-height: 36px;
  background-color: #f7f8fa;
  border-top: 1px solid #e5e5e5;
}

.boost-table-summary__cell {
  padding: 2px 16px;
  line-height: 32px;
  font-size: 14px;
  font-weight: 600;
  color: #242933;
  background-color: #f7f8fa;
}

.boost-table-cell--fixed-left,
.boost-table-cell--fixed-right {
  background-color: #fff;
}

.boost-table-summary__cell.boost-table-cell--fixed-left,
.boost-table-summary__cell.boost-table-cell--fixed-right {
  background-color: #f7f8fa;
}

.boost-table-cell--selection {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>

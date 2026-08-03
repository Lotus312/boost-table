<template>
  <div class="boost-table" :class="tableClass">
    <!-- 顶部分页器 -->
    <boost-pagination
      v-for="position in topPaginationPositions"
      :key="`pagination-${position}`"
      :current="currentPage"
      :page-size="pageSize"
      :total="paginationTotal"
      :total-pages="totalPages"
      :show-total="pagination.showTotal"
      :hide-on-single-page="pagination.hideOnSinglePage"
      :show-size-changer="pagination.showSizeChanger"
      :page-size-options="pagination.pageSizeOptions"
      :show-quick-jumper="pagination.showQuickJumper"
      :position="[position]"
      @page-change="handlePageChange"
      @size-change="handleSizeChange"
    />

    <!-- 虚拟渲染器：单滚动容器 + Grid 布局 -->
    <div
      v-if="useVirtual"
      class="boost-table-scroll-shell"
      :style="getScrollShellStyle()"
    >
      <div
        ref="scrollRef"
        class="boost-table-scroll-container"
        tabindex="-1"
        :style="scrollContainerStyle"
        @scroll="handleScroll"
        @wheel="handleWheel"
      >
      <!-- 表头 Grid（sticky top） -->
      <div
        v-if="showHeader"
        class="boost-table-header"
        :style="virtualHeaderStyle"
      >
        <div
          v-if="hasSelection"
          :class="['boost-table-header__cell', getSelectionCellClass()]"
          :style="selectionHeaderCellStyle"
        >
          <input
            v-if="selectionType === 'checkbox'"
            type="checkbox"
            class="boost-table-checkbox"
            :checked="isAllSelected"
            :indeterminate.prop="isIndeterminate"
            @change="handleSelectAll"
          />
        </div>
        <div
          v-for="(col, i) in columns"
          :key="getColumnKey(col)"
          class="boost-table-header__cell"
          :class="[getFixedClass(col), getSortClass(col)]"
          :style="virtualCellStyle(col, i, true)"
        >
          <span v-if="hasSorter(col)" class="boost-table-column-sorters" @click="handleToggleSort(col)">
            <span v-if="headerCellSlot" class="boost-table-column-title">
                <SlotFnRenderer :fn="headerCellSlot" :scope="{ title: col.title, column: col }" />
              </span>
              <boost-column-title
                v-else
                :column="col"
                :scoped-slots="$scopedSlots"
                :normal-slots="$slots"
              />
            <span class="boost-table-column-sorter">
              <boost-sorter-icon
                :active="isSortColumn(col)"
                :order="currentSortOrder"
              />
            </span>
          </span>
          <span v-else-if="headerCellSlot" class="boost-table-column-title">
                <SlotFnRenderer :fn="headerCellSlot" :scope="{ title: col.title, column: col }" />
              </span>
              <boost-column-title
                v-else
                :column="col"
                :scoped-slots="$scopedSlots"
                :normal-slots="$slots"
              />
          <boost-filter-dropdown
            v-if="hasFilter(col)"
            :column="col"
            :selected-keys="getFilterSelectedKeys(col)"
            @confirm="handleFilter"
          />
        </div>
      </div>

      <!-- 占位层撑起总高度 -->
      <div class="boost-table-placeholder" :style="placeholderStyle">
        <!-- 可见行 -->
        <div
                  v-for="(item, vi) in visibleData"
                  :key="getRowKey(item, getDisplayIndex(visibleRange.startIndex + vi))"
                  class="boost-table-row boost-table-row--virtual"
                  :style="virtualRowStyle"
                  :data-row-key="getRowKey(item, getDisplayIndex(visibleRange.startIndex + vi))"
                >
          <div
            v-if="hasSelection"
            :class="['boost-table-row__cell', getSelectionCellClass()]"
            :style="selectionCellStyle"
          >
            <input
              v-if="selectionType === 'checkbox' || selectionType === 'radio'"
              :type="selectionType"
              :class="selectionType === 'radio' ? 'boost-table-radio' : 'boost-table-checkbox'"
              :checked="isRowSelected(item, getDisplayIndex(visibleRange.startIndex + vi))"
              :disabled="isRowDisabled(item)"
              @change="handleSelectRow(getRowKey(item, getDisplayIndex(visibleRange.startIndex + vi)), item, $event)"
            />
          </div>
          <div
                    v-for="(col, i) in columns"
                    :key="getColumnKey(col)"
                    :class="getCellClass(col, true)"
                    :style="virtualCellStyle(col, i)"
                  >
                    <boost-table-cell
                      :text="item[col.dataIndex]"
                      :record="item"
                      :column="col"
                      :index="visibleRange.startIndex + vi"
                      :slot-fn="bodyCellSlot"
                      :compat-scoped-slots="$scopedSlots"
                    />
                  </div>
        </div>
      </div>

        <boost-table-summary
          v-if="hasSummary"
          mode="virtual"
          :columns="columns"
          :has-selection="hasSelection"
          :selection-fixed="isSelectionFixed"
          :selection-style="selectionCellStyle"
          :grid-template="gridTemplate"
          :values="summaryValues"
          :full-content="summaryFullContent"
          :slot-fn="summarySlotFn"
          :context="summaryContext"
          :cell-classes="summaryCellClasses"
          :cell-styles="summaryCellStyles"
        />
      </div>
      <div
        v-if="hasHorizontalScroll"
        ref="horizontalScrollRef"
        class="boost-table-horizontal-scrollbar"
        @scroll="handleHorizontalScroll"
      >
        <div
          class="boost-table-horizontal-scrollbar__spacer"
          :style="getHorizontalScrollbarSpacerStyle()"
        />
      </div>
      <div
        v-if="hasVerticalScroll"
        ref="verticalScrollRef"
        class="boost-table-vertical-scrollbar"
        @scroll="handleVerticalScroll"
      >
        <div
          class="boost-table-vertical-scrollbar__spacer"
          :style="getVerticalScrollbarSpacerStyle()"
        />
      </div>
      <div
        v-if="showLeftFixedShadow"
        class="boost-table-fixed-shadow boost-table-fixed-shadow--left"
      />
      <div
        v-if="showRightFixedShadow"
        class="boost-table-fixed-shadow boost-table-fixed-shadow--right"
      />
      <!-- Loading 遮罩层（虚拟模式） -->
      <div v-if="loading" class="boost-table-loading">
        <div class="boost-table-loading__spinner"></div>
      </div>
      <!-- 空状态（虚拟模式） -->
      <div v-if="!loading && !hasData" class="boost-table-empty-placeholder">
        <div v-if="!hasEmptyTextSlot" class="boost-table-empty__icon">
          <svg viewBox="0 0 64 64" width="64" height="64" fill="none">
            <rect x="8" y="12" width="48" height="40" rx="4" stroke="#DCDFE6" stroke-width="2" fill="#F5F7FA"/>
            <line x1="8" y1="24" x2="56" y2="24" stroke="#DCDFE6" stroke-width="2"/>
            <line x1="20" y1="12" x2="20" y2="24" stroke="#DCDFE6" stroke-width="2"/>
            <line x1="8" y1="34" x2="56" y2="34" stroke="#EBEEF5" stroke-width="1"/>
            <line x1="8" y1="42" x2="40" y2="42" stroke="#EBEEF5" stroke-width="1"/>
            <circle cx="46" cy="44" r="8" fill="#fff" stroke="#C0C4CC" stroke-width="1.5"/>
            <line x1="42" y1="40" x2="50" y2="48" stroke="#C0C4CC" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        <div v-if="hasEmptyTextSlot" class="boost-table-empty__description">
                <SlotFnRenderer :fn="emptyTextSlot" :scope="{}" />
              </div>
              <div v-else class="boost-table-empty__description">
                <boost-content-renderer :content="emptyTextContent" />
              </div>
      </div>
    </div>

    <!-- 普通渲染器：语义化 <table> -->
    <div v-if="!useVirtual" class="boost-table-scroll-shell" :style="getScrollShellStyle()">
      <div
        ref="scrollRef"
        class="boost-table-scroll-wrapper"
        :style="scrollWrapperStyle"
        @scroll="handleScroll"
        @wheel="handleWheel"
      >
      <table class="boost-table-content" :style="tableStyle">
      <thead v-if="showHeader">
        <tr>
          <th
            v-if="hasSelection"
            :class="['boost-table-th', getSelectionCellClass()]"
            :style="selectionHeaderCellStyle"
          >
            <input
              v-if="selectionType === 'checkbox'"
              type="checkbox"
              class="boost-table-checkbox"
              :checked="isAllSelected"
              @change="handleSelectAll"
            />
          </th>
          <th
            v-for="(col, i) in columns"
            :key="getColumnKey(col)"
            :class="['boost-table-th', getFixedClass(col), getSortClass(col)]"
            :style="thStyle(col, i)"
          >
            <span v-if="hasSorter(col)" class="boost-table-column-sorters" @click="handleToggleSort(col)">
              <span v-if="headerCellSlot" class="boost-table-column-title">
                <SlotFnRenderer :fn="headerCellSlot" :scope="{ title: col.title, column: col }" />
              </span>
              <boost-column-title
                v-else
                :column="col"
                :scoped-slots="$scopedSlots"
                :normal-slots="$slots"
              />
              <span class="boost-table-column-sorter">
                <boost-sorter-icon
                  :active="isSortColumn(col)"
                  :order="currentSortOrder"
                />
              </span>
            </span>
            <span v-else-if="headerCellSlot" class="boost-table-column-title">
                <SlotFnRenderer :fn="headerCellSlot" :scope="{ title: col.title, column: col }" />
              </span>
              <boost-column-title
                v-else
                :column="col"
                :scoped-slots="$scopedSlots"
                :normal-slots="$slots"
              />
            <boost-filter-dropdown
              v-if="hasFilter(col)"
              :column="col"
              :selected-keys="getFilterSelectedKeys(col)"
              @confirm="handleFilter"
            />
          </th>
        </tr>
      </thead>
      <tbody>
        <template v-for="(row, index) in renderRows">
          <tr
            :key="row.key"
            class="boost-table-row"
            :class="{ 'boost-table-row--expanded': row.isExpanded }"
            :data-row-key="row.key"
            :style="{ cursor: expandRowByClick && isRowExpandable(row) ? 'pointer' : 'default' }"
            @click="handleRowClick(row)"
          >
            <td
              v-if="hasSelection"
              :class="['boost-table-td', getSelectionCellClass()]"
              :style="selectionCellStyle"
            >
              <input
                v-if="selectionType === 'checkbox' || selectionType === 'radio'"
                :type="selectionType"
                :class="selectionType === 'radio' ? 'boost-table-radio' : 'boost-table-checkbox'"
                :checked="isRowKeySelected(row.key)"
                :disabled="isRowDisabled(row.record)"
                @click.stop
                @change="handleSelectRow(row.key, row.record, $event)"
              />
            </td>
            <td
                      v-for="(col, colIndex) in columns"
                      :key="getColumnKey(col)"
                      :class="getCellClass(col, false)"
                      :style="tdStyle(col, colIndex)"
                    >
                      <span
                        v-if="isExpandIconColumn(colIndex)"
                        class="boost-table-row-indent"
                        :style="getIndentStyle(row.level)"
                      />
                      <boost-expand-icon
                        v-if="isExpandIconColumn(colIndex) && expandIcon"
                        :renderer="expandIcon"
                        :expanded="row.isExpanded"
                        :expandable="isRowExpandable(row)"
                        :need-indent-spaced="needIndent"
                        :record="row.record"
                        @expand="handleExpandIconClick(row)"
                      />
                      <span
                        v-else-if="isExpandIconColumn(colIndex)"
                        :class="getExpandIconClass(row)"
                        @click.stop="handleExpandIconClick(row)"
                      />
                      <boost-table-cell
                        :text="row.record[col.dataIndex]"
                        :record="row.record"
                        :column="col"
                        :index="index"
                        :slot-fn="bodyCellSlot"
                        :compat-scoped-slots="$scopedSlots"
                      />
                    </td>
          </tr>
          <!-- 展开行（expandedRowRender） -->
          <tr
            v-if="resolvedExpandedRowRender && row.isExpanded"
            :key="`${row.key}-expanded`"
            class="boost-table-expanded-row"
          >
            <td :colspan="totalColCount" class="boost-table-expanded-row-cell">
              <boost-expanded-row
                :render="resolvedExpandedRowRender"
                :record="row.record"
                :index="index"
              />
            </td>
          </tr>
        </template>
      </tbody>
      <boost-table-summary
        v-if="hasSummary"
        mode="normal"
        :columns="columns"
        :has-selection="hasSelection"
        :selection-fixed="isSelectionFixed"
        :selection-style="selectionCellStyle"
        :values="summaryValues"
        :full-content="summaryFullContent"
        :slot-fn="summarySlotFn"
        :context="summaryContext"
        :cell-classes="summaryCellClasses"
        :cell-styles="summaryCellStyles"
      />
      </table>
      </div>
      <div
        v-if="hasHorizontalScroll"
        ref="horizontalScrollRef"
        class="boost-table-horizontal-scrollbar"
        @scroll="handleHorizontalScroll"
      >
        <div
          class="boost-table-horizontal-scrollbar__spacer"
          :style="getHorizontalScrollbarSpacerStyle()"
        />
      </div>
      <div
        v-if="hasVerticalScroll"
        ref="verticalScrollRef"
        class="boost-table-vertical-scrollbar"
        @scroll="handleVerticalScroll"
      >
        <div
          class="boost-table-vertical-scrollbar__spacer"
          :style="getVerticalScrollbarSpacerStyle()"
        />
      </div>
      <div
        v-if="showLeftFixedShadow"
        class="boost-table-fixed-shadow boost-table-fixed-shadow--left"
      />
      <div
        v-if="showRightFixedShadow"
        class="boost-table-fixed-shadow boost-table-fixed-shadow--right"
      />
      <!-- Loading 遮罩层（普通模式） -->
      <div v-if="loading" class="boost-table-loading">
        <div class="boost-table-loading__spinner"></div>
      </div>
      <!-- 空状态（普通模式） -->
      <div v-if="!loading && !hasData" class="boost-table-empty-placeholder">
        <div v-if="!hasEmptyTextSlot" class="boost-table-empty__icon">
          <svg viewBox="0 0 64 64" width="64" height="64" fill="none">
            <rect x="8" y="12" width="48" height="40" rx="4" stroke="#DCDFE6" stroke-width="2" fill="#F5F7FA"/>
            <line x1="8" y1="24" x2="56" y2="24" stroke="#DCDFE6" stroke-width="2"/>
            <line x1="20" y1="12" x2="20" y2="24" stroke="#DCDFE6" stroke-width="2"/>
            <line x1="8" y1="34" x2="56" y2="34" stroke="#EBEEF5" stroke-width="1"/>
            <line x1="8" y1="42" x2="40" y2="42" stroke="#EBEEF5" stroke-width="1"/>
            <circle cx="46" cy="44" r="8" fill="#fff" stroke="#C0C4CC" stroke-width="1.5"/>
            <line x1="42" y1="40" x2="50" y2="48" stroke="#C0C4CC" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        <div v-if="hasEmptyTextSlot" class="boost-table-empty__description">
                <SlotFnRenderer :fn="emptyTextSlot" :scope="{}" />
              </div>
              <div v-else class="boost-table-empty__description">
                <boost-content-renderer :content="emptyTextContent" />
              </div>
      </div>
    </div>

    <!-- 底部分页器 -->
    <boost-pagination
      v-for="position in bottomPaginationPositions"
      :key="`pagination-${position}`"
      :current="currentPage"
      :page-size="pageSize"
      :total="paginationTotal"
      :total-pages="totalPages"
      :show-total="pagination.showTotal"
      :hide-on-single-page="pagination.hideOnSinglePage"
      :show-size-changer="pagination.showSizeChanger"
      :page-size-options="pagination.pageSizeOptions"
      :show-quick-jumper="pagination.showQuickJumper"
      :position="[position]"
      @page-change="handlePageChange"
      @size-change="handleSizeChange"
    />
  </div>
</template>

<script>
import { computeVisibleRange } from '../../utils/virtualScroll';
import { buildGridTemplate, validateColumnsForVirtual } from '../../utils/gridTemplateColumns';
import { computeStickyOffsets } from '../../utils/stickyUtils';
import {
  isColumnFixedLeft,
  isColumnFixedRight,
  getColumnKey as resolveColumnKey,
  buildColumnBaseStyle,
  getFixedClass as getColumnFixedClass,
  getLastFixedLeftKey,
  getFirstFixedRightKey,
} from '../../utils/columnUtils';
import { createVisibilitySentinel } from '../../utils/visibilitySentinel';
import {
  toggleSortOrder,
  getSortStateFromColumns,
  getDefaultSortOrder,
  isSortControlled,
  createSorterFn,
  buildSorterPayload,
} from '../../utils/sortUtils';
import {
  getDefaultFilters,
  applyFilters,
  hasFilterDropdown,
  buildFilterPayload,
} from '../../utils/filterUtils';
import {
  hasChildren as recordHasChildren,
  needIndentSpaced,
  isExpandControlled,
  getExpandedKeys,
  getAllKeys,
  flattenTreeData,
  sortTreeData,
  toggleExpandKey,
  resolveExpandIconColumnIndex,
} from '../../utils/treeUtils';
import {
  HEADER_HEIGHTS,
  VIRTUAL_OVERSCAN,
  Z_INDEX,
  DEFAULT_SORT_DIRECTIONS,
  DEFAULT_CHILDREN_COLUMN_NAME,
  DEFAULT_INDENT_SIZE,
  DEFAULT_EMPTY_TEXT,
  SCROLLBAR_SIZE,
} from '../../utils/constants';
import BoostTableCell from './BoostTableCell.vue';
import BoostPagination from './BoostPagination.vue';
import BoostFilterDropdown from './BoostFilterDropdown.vue';
import BoostExpandIcon from './BoostExpandIcon';
import BoostExpandedRow from './BoostExpandedRow';
import BoostTableSummary from './BoostTableSummary';
import SlotFnRenderer from './SlotFnRenderer';
import BoostSorterIcon from './BoostSorterIcon';
import BoostColumnTitle from './BoostColumnTitle';
import BoostContentRenderer from './BoostContentRenderer';
import tableTooltip from '../../utils/tooltip';
import { useTableSelection } from '../../composables/useTableSelection';
import { useTablePagination } from '../../composables/useTablePagination';

export default {
  name: 'BoostTable',
  mixins: [useTableSelection(), useTablePagination()],
  components: {
    BoostTableCell,
    BoostPagination,
    BoostFilterDropdown,
    BoostExpandIcon,
    BoostExpandedRow,
    BoostTableSummary,
    SlotFnRenderer,
    BoostSorterIcon,
    BoostColumnTitle,
    BoostContentRenderer,
  },
  props: {
    columns: { type: Array, default: () => [] },
    dataSource: { type: Array, default: () => [] },
    rowKey: { type: [String, Function], default: 'key' },
    showHeader: { type: Boolean, default: true },
    bordered: { type: Boolean, default: false },
    size: { type: String, default: 'small' },
    virtual: { type: Boolean, default: false },
    rowHeight: { type: Number, default: 0 },
    immutableData: { type: Boolean, default: false },
    scroll: { type: Object, default: () => ({}) },
    locale: { type: Object, default: () => ({}) },
    emptyText: { type: [String, Function], default: undefined },
    rowSelection: { type: Object, default: null },
    pagination: { type: [Object, Boolean], default: null },
    sortDirections: { type: Array, default: () => DEFAULT_SORT_DIRECTIONS },
    // 树形数据 props（对齐 antd-vue 2.x）
    childrenColumnName: { type: String, default: DEFAULT_CHILDREN_COLUMN_NAME },
    indentSize: { type: Number, default: DEFAULT_INDENT_SIZE },
    defaultExpandAllRows: { type: Boolean, default: false },
    defaultExpandedRowKeys: { type: Array, default: () => [] },
    expandedRowKeys: { type: Array, default: undefined },
    expandRowByClick: { type: Boolean, default: false },
    expandIconColumnIndex: { type: Number, default: undefined },
    expandIcon: { type: Function, default: null },
    expandedRowRender: { type: Function, default: null },
    showSummary: { type: Boolean, default: false },
    summary: { type: [Object, Function], default: null },
    loading: { type: Boolean, default: false },
  },
  data() {
    const initialSort = getDefaultSortOrder(this.columns || []);
    return {
      scrollTop: 0,
      // 排序内部状态（受控模式下由 column.sortOrder 驱动）
      sSortColumn: initialSort.sortColumn,
      sSortOrder: initialSort.sortOrder || undefined,
      // 筛选内部状态（受控模式下由 column.filteredValue 驱动）
      sFilters: getDefaultFilters(this.columns || []),
      // 展开内部状态（受控模式下由 expandedRowKeys prop 驱动）
      sExpandedRowKeys: getExpandedKeys(this.dataSource, this.rowKey, {
        defaultExpandAllRows: this.defaultExpandAllRows,
        defaultExpandedRowKeys: this.defaultExpandedRowKeys,
        expandedRowKeys: this.expandedRowKeys,
        childrenColumnName: this.childrenColumnName,
      }),
    };
  },
  computed: {
    // 排序是否受控（任一列有 sortOrder 属性）
    sortControlled() {
      return isSortControlled(this.columns);
    },
    // 原始数据是否包含树形结构；筛选后仍保持稳定的树形渲染模式。
    hasTreeDataSource() {
      return needIndentSpaced(this.dataSource, this.childrenColumnName);
    },
    isTreeData() {
      return this.hasTreeDataSource;
    },
    // 展开状态是否受控
    expandControlled() {
      return isExpandControlled(this.expandedRowKeys);
    },
    // 当前展开行 keys
    currentExpandedRowKeys() {
      if (this.expandControlled) {
        return this.expandedRowKeys || [];
      }
      return this.sExpandedRowKeys || [];
    },
    // 树形扁平化后的可见行（含 level/hasChildren/isExpanded 元信息）
    flattenedTreeRows() {
      if (!this.isTreeData) return [];
      // client 分页时基于 displayData（已分页的根节点），server/无分页基于 localData
      const baseData = (this.usePagination && this.paginationMode === 'client')
        ? this.displayData
        : this.localData;
      return flattenTreeData(
        baseData,
        this.currentExpandedRowKeys,
        this.rowKey,
        { childrenColumnName: this.childrenColumnName },
      );
    },
    // 统一渲染行：树形数据用扁平化列表，普通数据用 displayData
    renderRows() {
      if (!this.isTreeData) {
        const expandedSet = new Set(this.currentExpandedRowKeys);
        return this.displayData.map((record, index) => {
          const key = this.getRowKey(record, this.getDisplayIndex(index));
          return {
            record,
            key,
            level: 0,
            hasChildren: false,
            isExpanded: Boolean(this.resolvedExpandedRowRender) && expandedSet.has(key),
            ancestorKeys: [],
          };
        });
      }
      return this.flattenedTreeRows;
    },
    // 展开图标所在列索引（转换为 columns 数组索引，不含选择列）
    expandIconColIndex() {
      const rawIndex = resolveExpandIconColumnIndex(this.hasSelection, this.expandIconColumnIndex);
      // antd-vue 2.x 的 expandIconColumnIndex 包含选择列，需减去偏移
      return this.hasSelection ? Math.max(0, rawIndex - 1) : rawIndex;
    },
    // 整表是否需要缩进占位（树形数据或 expandedRowRender 时需显示展开图标）
    needIndent() {
      return this.isTreeData || Boolean(this.resolvedExpandedRowRender);
    },
    // 展开行 colspan（含选择列）
    totalColCount() {
      return (this.hasSelection ? 1 : 0) + (this.columns || []).length;
    },
    showExpandControl() {
      return Boolean(this.expandIcon) || !this.expandRowByClick;
    },
    // 合并受控（filteredValue）与非受控（sFilters）的筛选状态
    currentFilters() {
      const merged = { ...this.sFilters };
      (this.columns || []).forEach((col) => {
        if (typeof col.filteredValue !== 'undefined') {
          const colKey = resolveColumnKey(col);
          merged[colKey] = col.filteredValue;
        }
      });
      return buildFilterPayload(merged, this.columns);
    },
    // 当前生效的排序列（受控模式从 columns 提取，非受控用内部状态）
    currentSortColumn() {
      if (this.sortControlled) {
        return getSortStateFromColumns(this.columns).sortColumn;
      }
      return this.sSortColumn;
    },
    // 当前生效的排序方向
    currentSortOrder() {
      if (this.sortControlled) {
        return getSortStateFromColumns(this.columns).sortOrder || undefined;
      }
      return this.sSortOrder;
    },
    // 排序后的数据
    sortedData() {
      // server 模式不本地排序
      if (this.usePagination && this.paginationMode === 'server') {
        return this.dataSource;
      }
      const sorterFn = createSorterFn(this.currentSortColumn, this.currentSortOrder);
      if (!sorterFn) return this.dataSource;
      return sortTreeData(this.dataSource, sorterFn, this.childrenColumnName);
    },
    // 排序+筛选后的数据（currentDataSource）
    localData() {
      // server 模式不本地筛选
      if (this.usePagination && this.paginationMode === 'server') {
        return this.dataSource;
      }
      return applyFilters(this.sortedData, this.currentFilters, this.columns);
    },
    // 实际渲染数据：client 模式从 localData 切片，server 模式直接用 localData
    displayData() {
      return this.getDisplayData(this.localData);
    },
    hasData() {
      return this.renderRows && this.renderRows.length > 0;
    },
    emptyTextContent() {
      // emptyText slot 优先
      if (this.emptyTextSlot) return '__SLOT__';
      // 保留函数/VNode/组件实例，交给 BoostContentRenderer 安全渲染；
      // 禁止再经过模板插值的 Vue 2 `_s()`/JSON.stringify。
      if (this.emptyText != null) return this.emptyText;
      return (this.locale && this.locale.emptyText) || DEFAULT_EMPTY_TEXT;
    },
    hasEmptyTextSlot() {
      return !!this.emptyTextSlot;
    },
    tableClass() {
      return {
        [`boost-table--${this.size}`]: true,
        'boost-table--bordered': this.bordered,
        'boost-table--virtual': this.useVirtual,
        'boost-table--without-header': !this.showHeader,
        'boost-table--has-horizontal-scroll': this.hasHorizontalScroll,
        'boost-table--empty': !this.hasData,
      };
    },
    // 最后一个左固定列的 key（含选择列），用于加右阴影
    lastFixedLeftKey() {
      const cols = this.hasSelection
        ? [{ key: '__selection__', fixed: this.isSelectionFixed ? 'left' : false }, ...this.columns]
        : this.columns;
      let last = null;
      for (let i = 0; i < cols.length; i++) {
        if (isColumnFixedLeft(cols[i])) last = resolveColumnKey(cols[i]) || cols[i].key;
      }
      return last;
    },
    // 第一个右固定列的 key，用于加左阴影
    firstFixedRightKey() {
      return getFirstFixedRightKey(this.columns);
    },
    // 固定区总宽度同时用于限定横向滚动条轨道，并定位整表级连续阴影。
    fixedLeftWidth() {
      let width = this.isSelectionFixed ? this.selectionColumnWidth : 0;
      this.columns.forEach((col) => {
        if (isColumnFixedLeft(col)) width += Number(col.width) || 0;
      });
      return width;
    },
    fixedRightWidth() {
      return this.columns.reduce(
        (width, col) => width + (isColumnFixedRight(col) ? Number(col.width) || 0 : 0),
        0,
      );
    },
    hasHorizontalScroll() {
      return Boolean(this.scroll && this.scroll.x);
    },
    hasVerticalScroll() {
      return Boolean(this.scroll && this.scroll.y);
    },
    fixedHeaderHeight() {
      if (!this.showHeader) return 0;
      return HEADER_HEIGHTS[this.size] || HEADER_HEIGHTS.small;
    },
    tableContentWidth() {
      const columnsWidth = this.columns.reduce(
        (width, col) => width + (Number(col.width) || 0),
        0,
      );
      const measuredWidth = columnsWidth + (this.hasSelection ? this.selectionColumnWidth : 0);
      const configuredWidth = this.scroll && typeof this.scroll.x === 'number'
        ? this.scroll.x
        : 0;
      return Math.max(measuredWidth, configuredWidth);
    },
    showLeftFixedShadow() {
      return Boolean(this.hasHorizontalScroll && this.lastFixedLeftKey);
    },
    showRightFixedShadow() {
      return Boolean(this.hasHorizontalScroll && this.firstFixedRightKey);
    },
    // bodyCell 插槽函数（透传给 BoostTableCell）
    bodyCellSlot() {
      return this.$scopedSlots.bodyCell || null;
    },
    // headerCell 插槽函数
    headerCellSlot() {
      return this.$scopedSlots.headerCell || null;
    },
    // emptyText 插槽函数（优先 scopedSlots，回退 $slots）
    emptyTextSlot() {
      return this.$scopedSlots.emptyText || (this.$slots && this.$slots.emptyText ? () => this.$slots.emptyText : null);
    },
    // Summary 插槽优先于 summary Prop；两者均未提供时可由 showSummary 显式开启空总计行。
    summarySlotFn() {
      return this.$scopedSlots.summary || null;
    },
    // expandedRowRender slot 优先于 prop
    // slot 接收 { record, index } 对象，BoostExpandedRow 传 (record, index) 位置参数，需要适配
    resolvedExpandedRowRender() {
      const slotFn = this.$scopedSlots.expandedRowRender;
      if (slotFn) {
        return (record, index) => slotFn({ record, index });
      }
      return this.expandedRowRender;
    },
    hasSummary() {
      // summary Prop / summary 插槽 / showSummary 任一开启即渲染；未配置时不渲染
      return Boolean(this.showSummary || this.summary || this.summarySlotFn);
    },
    summaryContext() {
      void this.selectionVersion;
      return {
        dataSource: this.localData,
        columns: this.columns,
        total: this.usePagination ? this.paginationTotal : this.localData.length,
        currentPage: this.currentPage,
        pageSize: this.pageSize,
        selectedRowKeys: this.selectionSet.getKeys(),
        selectedRows: this.selectionRecordSource.filter((item, index) =>
          this.selectionSet.has(this.getRowKey(item, index)),
        ),
      };
    },
    resolvedSummary() {
      if (this.summary == null) return null;
      return typeof this.summary === 'function'
        ? this.summary(this.localData, this.summaryContext)
        : this.summary;
    },
    summaryFullContent() {
      const result = this.resolvedSummary;
      if (result == null || this.isSummaryValueMap(result)) return null;
      return result;
    },
    summaryValues() {
      return this.isSummaryValueMap(this.resolvedSummary)
        ? this.resolvedSummary
        : {};
    },
    summaryCellClasses() {
      return this.columns.map(col => this.getFixedClass(col));
    },
    summaryCellStyles() {
      return this.columns.map((col, index) => ({
        ...this.tdStyle(col),
        ...this.virtualCellStyle(col, index),
      }));
    },
    // 虚拟模式降级判断
    useVirtual() {
      if (!this.virtual) return false;
      if (!this.rowHeight || !this.scroll || !this.scroll.y) return false;
      if (!validateColumnsForVirtual(this.columns)) return false;
      // 树形数据与虚拟滚动互斥，降级为普通渲染器
      if (this.isTreeData) {
        if (process.env.NODE_ENV !== 'production') {
          console.warn(
            '[boost-table] 树形数据与虚拟滚动互斥，已自动降级为普通渲染器',
          );
        }
        return false;
      }
      // expandedRowRender 展开行高度不固定，与虚拟滚动互斥
      if (this.resolvedExpandedRowRender) {
        if (process.env.NODE_ENV !== 'production') {
          console.warn(
            '[boost-table] 展开行（expandedRowRender）与虚拟滚动互斥，已自动降级为普通渲染器',
          );
        }
        return false;
      }
      return true;
    },
    // 可见行范围
    visibleRange() {
      if (!this.useVirtual) return { startIndex: 0, endIndex: 0, offsetY: 0, totalHeight: 0 };
      return computeVisibleRange({
        total: this.displayData.length,
        rowHeight: this.rowHeight,
        viewportHeight: this.scroll.y,
        scrollTop: this.scrollTop,
        overscan: VIRTUAL_OVERSCAN,
      });
    },
    visibleData() {
      if (!this.useVirtual) return [];
      return this.displayData.slice(this.visibleRange.startIndex, this.visibleRange.endIndex);
    },
    // Grid 列宽（含选择列）
    gridTemplate() {
      const options = {};
      if (this.hasSelection) {
        options.selectionColumnWidth = this.selectionColumnWidth;
      }
      // 宽屏下由最后一个非固定列吸收空余，保证右固定列的自然位置始终在 Grid 末端。
      options.fillBeforeFixedRight = true;
      return buildGridTemplate(this.columns, options);
    },
    // sticky offset（选择列按 isSelectionFixed 决定是否参与左固定偏移）
    stickyOffsets() {
      const cols = this.hasSelection
        ? [{ width: this.selectionColumnWidth, fixed: this.isSelectionFixed ? 'left' : false }, ...this.columns]
        : this.columns;
      // 复用 isColumnFixedLeft 判断（与 stickyUtils 内部一致）
      return computeStickyOffsets(cols);
    },
    // 滚动容器样式（单容器统一 x+y 滚动）
    scrollContainerStyle() {
      const headerH = this.showHeader ? this.fixedHeaderHeight : 0;
      return {
        height: this.scroll && this.scroll.y ? `${this.scroll.y + headerH}px` : 'auto',
        overflowX: 'hidden',
        overflowY: 'auto',
      };
    },
    virtualHeaderStyle() {
      const style = {
        'grid-template-columns': this.gridTemplate,
        position: 'sticky',
        top: 0,
        'z-index': Z_INDEX.VIRTUAL_HEADER,
      };
      if (this.scroll && this.scroll.x) {
        style.minWidth = typeof this.scroll.x === 'number' ? `${this.scroll.x}px` : this.scroll.x;
      }
      return style;
    },
    virtualRowStyle() {
      const style = {
        'grid-template-columns': this.gridTemplate,
        height: `${this.rowHeight}px`,
      };
      if (this.scroll && this.scroll.x) {
        style.minWidth = typeof this.scroll.x === 'number' ? `${this.scroll.x}px` : this.scroll.x;
      }
      return style;
    },
    placeholderStyle() {
      return {
        height: `${this.visibleRange.totalHeight}px`,
        'padding-top': `${this.visibleRange.offsetY}px`,
        position: 'relative',
        'box-sizing': 'border-box',
      };
    },
    tableStyle() {
      const style = {};
      if (this.scroll && this.scroll.x) {
        style.width = typeof this.scroll.x === 'number' ? `${this.scroll.x}px` : this.scroll.x;
      }
      return style;
    },
    scrollWrapperStyle() {
      const style = {
        overflowX: 'hidden',
        overflowY: 'auto',
      };
      if (this.scroll && this.scroll.y) {
        const headerH = this.showHeader ? this.fixedHeaderHeight : 0;
        style.maxHeight = `${this.scroll.y + headerH}px`;
      }
      return style;
    },
  },
  mounted() {
    // display:none 恢复哨兵
    if (this.useVirtual && this.$refs.scrollRef) {
      this._sentinel = createVisibilitySentinel({
        onVisible: () => {
          if (this._savedScroll) {
            this.$refs.scrollRef.scrollTop = this._savedScroll.top;
            this.$refs.scrollRef.scrollLeft = this._savedScroll.left || 0;
            this.scrollTop = this._savedScroll.top;
          }
        },
      });
      this._sentinel.observe(this.$refs.scrollRef);
    }
    this.$nextTick(this.scheduleCustomScrollbarMetrics);
    if (typeof ResizeObserver !== 'undefined' && this.$refs.scrollRef) {
      this._scrollResizeObserver = new ResizeObserver(
        this.scheduleCustomScrollbarMetrics,
      );
      this._refreshScrollbarResizeTargets();
    }
    // 绑定 tooltip 事件委托
    this._bindTooltipEvents();
  },
  updated() {
    // ResizeObserver 负责常规内容/容器尺寸变化。updated 只在渲染器
    // 切换、DOM 目标被替换，或者旧内核无 ResizeObserver 时补一次测量。
    const targetsChanged = this._refreshScrollbarResizeTargets();
    if (!this._scrollResizeObserver || targetsChanged) {
      this.scheduleCustomScrollbarMetrics();
    }
  },
  beforeDestroy() {
    if (this._sentinel) this._sentinel.disconnect();
    if (this._scrollResizeObserver) this._scrollResizeObserver.disconnect();
    if (this._scrollRafId) {
      cancelAnimationFrame(this._scrollRafId);
      this._scrollRafId = 0;
    }
    if (this._metricsRafId) {
      cancelAnimationFrame(this._metricsRafId);
      this._metricsRafId = 0;
    }
    if (this._metricsTimerId) {
      clearTimeout(this._metricsTimerId);
      this._metricsTimerId = 0;
    }
    // 解绑 tooltip 事件并隐藏
    this._unbindTooltipEvents();
    tableTooltip.hide();
  },
  watch: {
    'rowSelection.selectedRowKeys': {
      handler(newKeys) {
        if (!this.hasSelection || !newKeys) return;
        // 受控模式：Prop 为最终源，同步 Set 为镜像
        this.selectionSet.setKeys(newKeys);
        this.selectionVersion++;
      },
      immediate: true,
    },
    columns: {
      handler(newColumns) {
        // 保留最近一次受控值，控制属性移除后可平滑回到非受控状态。
        const controlledFilters = {};
        (newColumns || []).forEach((col) => {
          if (typeof col.filteredValue !== 'undefined') {
            controlledFilters[resolveColumnKey(col)] = col.filteredValue;
          }
        });
        if (Object.keys(controlledFilters).length > 0) {
          this.sFilters = buildFilterPayload(
            { ...this.sFilters, ...controlledFilters },
            newColumns,
          );
        }

        if (isSortControlled(newColumns)) {
          const sortState = getSortStateFromColumns(newColumns);
          this.sSortColumn = sortState.sortColumn;
          this.sSortOrder = sortState.sortOrder || undefined;
        }
      },
      deep: true,
    },
    // 受控展开模式：expandedRowKeys prop 变化时同步内部状态
    expandedRowKeys(newKeys) {
      if (this.expandControlled) {
        this.sExpandedRowKeys = [...(newKeys || [])];
      }
    },
  },
  methods: {
    // ==================== Tooltip 浮窗（事件委托）====================
    _bindTooltipEvents() {
      this._tooltipMouseOverHandler = (e) => {
        const target = e.target.closest('[data-boost-tooltip]');
        if (target && this.$el.contains(target)) {
          const text = target.getAttribute('data-boost-tooltip');
          if (text) {
            tableTooltip.show(target, text);
          }
        }
      };
      this._tooltipMouseOutHandler = (e) => {
        const target = e.target.closest('[data-boost-tooltip]');
        if (target && this.$el.contains(target)) {
          tableTooltip.hide();
        }
      };
      this._tooltipScrollHandler = () => {
        tableTooltip.hide();
      };
      this.$el.addEventListener('mouseover', this._tooltipMouseOverHandler, true);
      this.$el.addEventListener('mouseout', this._tooltipMouseOutHandler, true);
      // 滚动时隐藏 tooltip 避免错位
      const scrollContainer = this.$refs.scrollRef || this.$el;
      scrollContainer.addEventListener('scroll', this._tooltipScrollHandler, true);
    },
    _unbindTooltipEvents() {
      if (this._tooltipMouseOverHandler) {
        this.$el.removeEventListener('mouseover', this._tooltipMouseOverHandler, true);
        this._tooltipMouseOverHandler = null;
      }
      if (this._tooltipMouseOutHandler) {
        this.$el.removeEventListener('mouseout', this._tooltipMouseOutHandler, true);
        this._tooltipMouseOutHandler = null;
      }
      if (this._tooltipScrollHandler) {
        const scrollContainer = this.$refs.scrollRef || this.$el;
        scrollContainer.removeEventListener('scroll', this._tooltipScrollHandler, true);
        this._tooltipScrollHandler = null;
      }
    },
    isSummaryValueMap(value) {
      if (!value || Array.isArray(value) || typeof value !== 'object') return false;
      const isVNode = Object.prototype.hasOwnProperty.call(value, 'context')
        && (
          Object.prototype.hasOwnProperty.call(value, 'tag')
          || Object.prototype.hasOwnProperty.call(value, 'text')
          || Object.prototype.hasOwnProperty.call(value, 'componentOptions')
        );
      return !isVNode;
    },
    getRowKey(record, index) {
      if (typeof this.rowKey === 'function') {
        return this.rowKey(record, index);
      }
      return record[this.rowKey] != null ? record[this.rowKey] : index;
    },
    getDisplayIndex(index) {
      return this.displayStartIndex + index;
    },
    // 排序点击处理
    handleToggleSort(column) {
      if (!column.sorter) return;
      const result = toggleSortOrder({
        column,
        currentSortColumn: this.currentSortColumn,
        currentSortOrder: this.currentSortOrder,
        sortDirections: this.sortDirections,
      });
      // 受控模式不修改内部状态，但 change 必须携带用户操作后的下一状态。
      if (!this.sortControlled) {
        this.sSortColumn = result.sortColumn;
        this.sSortOrder = result.sortOrder;
      }
      this.emitTableChange('sort', {
        sortColumn: result.sortColumn,
        sortOrder: result.sortOrder,
        clickedColumn: column,
      });
    },
    // 筛选处理
    handleFilter(column, values) {
      const colKey = resolveColumnKey(column);
      const nextFilters = buildFilterPayload(
        { ...this.currentFilters, [colKey]: values },
        this.columns,
      );
      // 按列判断受控状态，允许受控列与非受控列混合使用。
      if (typeof column.filteredValue === 'undefined') {
        this.sFilters = buildFilterPayload(
          { ...this.sFilters, [colKey]: values },
          this.columns,
        );
      }
      if (this.usePagination) {
        this.$emit('update:current', 1);
        if (this.pagination && typeof this.pagination.onChange === 'function') {
          this.pagination.onChange(1, this.pageSize);
        }
      }
      this.emitTableChange('filter', {
        pagination: { current: 1, pageSize: this.pageSize },
        filters: nextFilters,
      });
    },
    // 统一 change 事件发射
    emitTableChange(action, options = {}) {
      const filters = buildFilterPayload(
        options.filters || this.currentFilters,
        this.columns,
      );
      const sortColumn = Object.prototype.hasOwnProperty.call(options, 'sortColumn')
        ? options.sortColumn
        : this.currentSortColumn;
      const sortOrder = Object.prototype.hasOwnProperty.call(options, 'sortOrder')
        ? options.sortOrder
        : this.currentSortOrder;
      const currentDataSource = this.getLocalDataForState({
        sortColumn,
        sortOrder,
        filters,
      });
      const total = this.usePagination && this.paginationMode === 'server'
        ? this.paginationTotal
        : currentDataSource.length;
      const pagination = {
        current: this.currentPage,
        pageSize: this.pageSize,
        total,
        ...(options.pagination || {}),
      };
      const sorter = buildSorterPayload(
        sortColumn,
        sortOrder,
        options.clickedColumn,
      );
      const extra = {
        action,
        currentDataSource,
      };
      this.$emit('change', pagination, filters, sorter, extra);
    },
    getLocalDataForState({ sortColumn, sortOrder, filters }) {
      if (this.usePagination && this.paginationMode === 'server') {
        return this.dataSource;
      }
      const sorterFn = createSorterFn(sortColumn, sortOrder);
      const sorted = sorterFn
        ? sortTreeData(this.dataSource, sorterFn, this.childrenColumnName)
        : this.dataSource;
      return applyFilters(sorted, filters, this.columns);
    },
    handleScroll(e) {
      const target = e.target;
      const horizontalScrollbar = this.$refs.horizontalScrollRef;
      if (horizontalScrollbar && horizontalScrollbar.scrollLeft !== target.scrollLeft) {
        horizontalScrollbar.scrollLeft = target.scrollLeft;
      }
      const verticalScrollbar = this.$refs.verticalScrollRef;
      if (verticalScrollbar && verticalScrollbar.scrollTop !== target.scrollTop) {
        verticalScrollbar.scrollTop = target.scrollTop;
      }
      // 持续保存 scroll 位置，供 display:none 恢复使用（非响应式写入，不触发重渲染）
      this._savedScroll = { top: target.scrollTop, left: target.scrollLeft };
      if (!this.useVirtual) return;
      // 混合批处理策略：
      // 1) 第一次 scroll 事件立即同步更新 this.scrollTop（响应式），保证首帧无空白；
      //    Vue 调度器本身会去重 watcher，但我们额外用 _pendingScrollTop + rAF 合并同帧高频事件，
      //    避免重复触发 Dep.notify / queueWatcher，显著降低 updateCost。
      // 2) 同帧内后续 scroll 事件只更新非响应式 _pendingScrollTop，不触发响应式更新；
      //    rAF 回调在 paint 前把最新值 flush 到响应式 scrollTop，最多一帧再做一次增量更新。
      const nextTop = target.scrollTop;
      this._pendingScrollTop = nextTop;
      if (!this._scrollRafId) {
        // 首次事件：同步更新，保证下一帧渲染前已经有正确的可见范围。
        this.scrollTop = nextTop;
        this._scrollRafId = requestAnimationFrame(() => {
          this._scrollRafId = 0;
          if (this._pendingScrollTop !== this.scrollTop) {
            this.scrollTop = this._pendingScrollTop;
          }
        });
      }
    },
    handleHorizontalScroll(e) {
      const target = this.$refs.scrollRef;
      if (target && target.scrollLeft !== e.target.scrollLeft) {
        target.scrollLeft = e.target.scrollLeft;
      }
    },
    handleVerticalScroll(e) {
      const target = this.$refs.scrollRef;
      if (target && target.scrollTop !== e.target.scrollTop) {
        target.scrollTop = e.target.scrollTop;
      }
    },
    getHorizontalScrollbarSpacerStyle() {
      const fallbackWidth = Math.max(
        0,
        this.tableContentWidth - this.fixedLeftWidth - this.fixedRightWidth,
      );
      return {
        width: `${this._measuredHorizontalScrollbarContentWidth
          || fallbackWidth}px`,
      };
    },
    getVerticalScrollbarSpacerStyle() {
      return {
        height: `${this._measuredVerticalScrollbarContentHeight
          || 1}px`,
      };
    },
    getScrollShellStyle() {
      return {
        '--boost-fixed-left-width': `${this.fixedLeftWidth}px`,
        '--boost-fixed-right-width': `${this.fixedRightWidth}px`,
        '--boost-horizontal-scrollbar-height': this.hasHorizontalScroll ? `${SCROLLBAR_SIZE}px` : '0px',
        '--boost-vertical-scrollbar-width': this.hasVerticalScroll ? `${SCROLLBAR_SIZE}px` : '0px',
        '--boost-fixed-top-height': `${
          this._measuredVerticalScrollbarTopOffset
          || this.fixedHeaderHeight
        }px`,
      };
    },
    handleWheel(e) {
      if (!this.hasHorizontalScroll) return;
      const target = e.currentTarget;
      const deltaX = e.deltaX || (e.shiftKey ? e.deltaY : 0);
      if (!target || !deltaX) return;

      const maxScrollLeft = Math.max(0, target.scrollWidth - target.clientWidth);
      const nextScrollLeft = Math.max(
        0,
        Math.min(maxScrollLeft, target.scrollLeft + deltaX),
      );
      if (nextScrollLeft === target.scrollLeft) return;

      target.scrollLeft = nextScrollLeft;
      const horizontalScrollbar = this.$refs.horizontalScrollRef;
      if (horizontalScrollbar) {
        horizontalScrollbar.scrollLeft = nextScrollLeft;
      }
      // Shift + 滚轮被明确解释为横向操作，避免同时触发纵向滚动。
      if (e.shiftKey && e.cancelable) e.preventDefault();
    },
    _refreshScrollbarResizeTargets() {
      if (!this._scrollResizeObserver || !this.$refs.scrollRef) return false;

      const target = this.$refs.scrollRef;
      const content = target.querySelector(
        this.useVirtual ? '.boost-table-placeholder' : '.boost-table-content',
      );
      const header = this.showHeader
        ? target.querySelector(this.useVirtual ? '.boost-table-header' : 'thead')
        : null;
      const nextTargets = [target, content, header].filter(Boolean);
      const previousTargets = this._scrollResizeTargets || [];
      const unchanged = nextTargets.length === previousTargets.length
        && nextTargets.every((item, index) => item === previousTargets[index]);
      if (unchanged) return false;

      this._scrollResizeObserver.disconnect();
      nextTargets.forEach(item => this._scrollResizeObserver.observe(item));
      this._scrollResizeTargets = nextTargets;
      return true;
    },
    scheduleCustomScrollbarMetrics() {
      if (this._isBeingDestroyed || this._isDestroyed) return;
      if (this._metricsRafId || this._metricsTimerId) return;

      const run = () => {
        this._metricsRafId = 0;
        this._metricsTimerId = 0;
        if (!this._isBeingDestroyed && !this._isDestroyed) {
          this.updateCustomScrollbarMetrics();
        }
      };
      if (typeof requestAnimationFrame === 'function') {
        this._metricsRafId = requestAnimationFrame(run);
      } else {
        this._metricsTimerId = setTimeout(run, 0);
      }
    },
    updateCustomScrollbarMetrics() {
      const target = this.$refs.scrollRef;
      if (!target) return;

      const horizontalScrollbar = this.$refs.horizontalScrollRef;
      const verticalScrollbar = this.$refs.verticalScrollRef;
      let horizontalWidth = 0;
      let verticalHeight = 0;
      let verticalTopOffset = 0;

      // 先集中完成所有布局读取，再写 DOM，避免读写交错引发 layout thrashing。
      if (this.hasHorizontalScroll && horizontalScrollbar) {
        // 两个滚动容器的 viewport 宽度可能因边框相差 1~2px。
        // 以真实 maxScrollLeft 反推 spacer，保证左右两端能完全同步。
        horizontalWidth = horizontalScrollbar.clientWidth
          + Math.max(0, target.scrollWidth - target.clientWidth);
      }

      if (this.hasVerticalScroll && verticalScrollbar) {
        const shell = target.parentElement;
        const fixedHeader = this.showHeader
          ? target.querySelector(this.useVirtual ? '.boost-table-header' : 'thead')
          : null;
        verticalTopOffset = fixedHeader && shell
          ? Math.max(
            0,
            Math.round(
              fixedHeader.getBoundingClientRect().bottom
              - shell.getBoundingClientRect().top,
            ),
          )
          : 0;
        verticalHeight = verticalScrollbar.clientHeight
          + Math.max(0, target.scrollHeight - target.clientHeight);
      }

      // 滚动条尺寸是派生的 DOM 度量，不参与业务渲染。直接更新对应
      // spacer/CSS 变量，避免写回 Vue 响应式 data 导致整表再 patch 一次。
      if (horizontalWidth > 0 && horizontalScrollbar.firstElementChild) {
        this._measuredHorizontalScrollbarContentWidth = horizontalWidth;
        horizontalScrollbar.firstElementChild.style.width = `${horizontalWidth}px`;
      }
      if (verticalHeight > 0 && verticalScrollbar.firstElementChild) {
        this._measuredVerticalScrollbarContentHeight = verticalHeight;
        verticalScrollbar.firstElementChild.style.height = `${verticalHeight}px`;
      }
      if (verticalTopOffset > 0 && target.parentElement) {
        this._measuredVerticalScrollbarTopOffset = verticalTopOffset;
        target.parentElement.style.setProperty(
          '--boost-fixed-top-height',
          `${verticalTopOffset}px`,
        );
      }

      if (horizontalScrollbar && horizontalScrollbar.scrollLeft !== target.scrollLeft) {
        horizontalScrollbar.scrollLeft = target.scrollLeft;
      }
      if (verticalScrollbar) {
        if (verticalScrollbar.scrollTop !== target.scrollTop) {
          verticalScrollbar.scrollTop = target.scrollTop;
        }
      }
    },
    getFixedClass(col) {
      const base = getColumnFixedClass(col);
      if (!base) return '';
      const key = resolveColumnKey(col);
      let shadow = '';
      if (isColumnFixedLeft(col) && key === this.lastFixedLeftKey) {
        shadow = ' boost-table-cell--shadow-right';
      }
      if (isColumnFixedRight(col) && key === this.firstFixedRightKey) {
        shadow = ' boost-table-cell--shadow-left';
      }
      return base + shadow;
    },
    // 获取单元格完整 class（含 fixed、ellipsis 等）
    getCellClass(col, isVirtual = false) {
      const classes = [];
      if (isVirtual) {
        classes.push('boost-table-row__cell');
        if (col.ellipsis) {
          classes.push('boost-table-row__cell--ellipsis');
        }
      } else {
        classes.push('boost-table-td');
        if (col.ellipsis) {
          classes.push('boost-table-td--ellipsis');
        }
      }
      const fixedClass = this.getFixedClass(col);
      if (fixedClass) {
        classes.push(fixedClass);
      }
      return classes;
    },
    // 选择列的 class（含 fixed 和 shadow）
    getSelectionCellClass() {
      const base = 'boost-table-cell--selection';
      if (!this.isSelectionFixed) return base;
      const isLastLeft = this.lastFixedLeftKey === '__selection__';
      return `${base} boost-table-cell--fixed-left${isLastLeft ? ' boost-table-cell--shadow-right' : ''}`;
    },
    getColumnKey(col) {
      return resolveColumnKey(col);
    },
    virtualCellStyle(col, index, isHeader = false) {
      return this.fixedCellStyle(col, index, isHeader);
    },
    thStyle(col, index) {
      const style = { ...buildColumnBaseStyle(col), ...this.fixedCellStyle(col, index, true) };
      return style;
    },
    tdStyle(col, index) {
      return { ...buildColumnBaseStyle(col), ...this.fixedCellStyle(col, index, false) };
    },
    // 固定列 sticky 定位样式（普通模式 <th>/<td> 与虚拟模式共用）
    fixedCellStyle(col, index, isHeader = false) {
      const offsetIndex = this.hasSelection ? index + 1 : index;
      const style = {};
      if (isColumnFixedLeft(col) || isColumnFixedRight(col)) {
        style.position = 'sticky';
        style.zIndex = isHeader ? Z_INDEX.FIXED_HEADER : Z_INDEX.FIXED_CELL;
        if (isColumnFixedLeft(col)) {
          style.left = `${this.stickyOffsets.leftOffsets[offsetIndex]}px`;
        } else {
          style.right = `${this.stickyOffsets.rightOffsets[offsetIndex]}px`;
        }
      }
      return style;
    },
    // 判断列是否有排序
    hasSorter(col) {
      return Boolean(col.sorter);
    },
    // 判断列是否为当前排序列
    isSortColumn(col) {
      return this.currentSortColumn === col;
    },
    // 获取列的排序状态 class
    getSortClass(col) {
      if (!this.hasSorter(col) || !this.isSortColumn(col)) return '';
      return this.currentSortOrder === 'ascend'
        ? 'boost-table-column-sort--ascend'
        : this.currentSortOrder === 'descend'
          ? 'boost-table-column-sort--descend'
          : '';
    },
    // 判断列是否有筛选下拉
    hasFilter(col) {
      return hasFilterDropdown(col);
    },
    // 获取列当前筛选选中值
    getFilterSelectedKeys(col) {
      // 受控模式优先使用 filteredValue
      if (typeof col.filteredValue !== 'undefined') {
        return col.filteredValue || [];
      }
      const colKey = resolveColumnKey(col);
      return (this.sFilters && this.sFilters[colKey]) || [];
    },
    // ========== 树形数据方法 ==========
    // 同时保留当前 camelCase 事件与 antd-vue 兼容的 kebab-case 事件。
    emitExpandedRowsChange(keys) {
      this.$emit('expandedRowsChange', keys);
      this.$emit('expanded-rows-change', keys);
    },
    // 切换行展开/收起
    handleToggleExpand(row) {
      const { record, key, isExpanded } = row;
      const nextExpanded = !isExpanded;
      const nextExpandedRowKeys = toggleExpandKey(
        this.currentExpandedRowKeys,
        key,
        nextExpanded,
      );
      if (!this.expandControlled) {
        this.sExpandedRowKeys = nextExpandedRowKeys;
      }
      this.$emit('update:expandedRowKeys', nextExpandedRowKeys);
      this.emitExpandedRowsChange(nextExpandedRowKeys);
      this.$emit('expand', nextExpanded, record);
    },
    // 行点击（expandRowByClick 时切换展开）
    handleRowClick(row) {
      if (!this.expandRowByClick) return;
      if (!this.isRowExpandable(row)) return;
      this.handleToggleExpand(row);
    },
    // 展开图标点击（统一入口）
    handleExpandIconClick(row) {
      if (!this.isRowExpandable(row)) return;
      this.handleToggleExpand(row);
    },
    // 树形数据仅父节点可展开；配置 expandedRowRender 后每一行均可展开详情
    isRowExpandable(row) {
      return Boolean(row.hasChildren || this.resolvedExpandedRowRender);
    },
    // 判断指定列索引是否为展开图标列
    isExpandIconColumn(colIndex) {
      return this.needIndent
        && this.showExpandControl
        && colIndex === this.expandIconColIndex;
    },
    // 获取行缩进样式
    getIndentStyle(level) {
      return { paddingLeft: `${this.indentSize * level}px` };
    },
    // 获取展开图标 class
    getExpandIconClass(row) {
      if (!this.isRowExpandable(row)) {
        return 'boost-table-row-expand-icon boost-table-row-spaced';
      }
      return row.isExpanded
        ? 'boost-table-row-expand-icon boost-table-row-expanded'
        : 'boost-table-row-expand-icon boost-table-row-collapsed';
    },
    // ========== 实例方法 ==========
    // 获取当前页渲染数据（排序/筛选/分页后）
    getPageData() {
      return this.displayData;
    },
    // 获取筛选+排序后的全量数据（未分页）
    getFilteredData() {
      return this.localData;
    },
    // 获取当前选中行数据
    getSelectedRows() {
      void this.selectionVersion; // 触发响应式
      const keySet = new Set(this.selectionSet.getKeys());
      return this.selectionRecordSource.filter((item, index) =>
        keySet.has(this.getRowKey(item, index)),
      );
    },
    // 程序化设置选中行
    setSelectedRowKeys(keys) {
      const newKeys = Array.isArray(keys) ? keys : [];
      if (!this.isControlled) {
        this.selectionSet.setKeys(newKeys);
      }
      this.selectionVersion++;
      const keySet = new Set(newKeys);
      const rows = this.selectionRecordSource.filter((item, index) =>
        keySet.has(this.getRowKey(item, index)),
      );
      this.$emit('update:selectedRowKeys', newKeys);
      if (this.rowSelection && typeof this.rowSelection.onChange === 'function') {
        this.rowSelection.onChange(newKeys, rows);
      }
    },
    // 清空选中
    clearSelected() {
      this.setSelectedRowKeys([]);
    },
    // 程序化设置展开行
    setExpandedRowKeys(keys) {
      const newKeys = Array.isArray(keys) ? keys : [];
      if (!this.expandControlled) {
        this.sExpandedRowKeys = [...newKeys];
      }
      this.$emit('update:expandedRowKeys', newKeys);
      this.emitExpandedRowsChange(newKeys);
    },
    // 切换行展开状态（expanded 可选，不传则切换）
    toggleRowExpanded(key, expanded) {
      const current = this.currentExpandedRowKeys;
      const isExpanded = typeof expanded === 'boolean'
        ? expanded
        : !current.includes(key);
      const nextExpandedRowKeys = toggleExpandKey(current, key, isExpanded);
      if (!this.expandControlled) {
        this.sExpandedRowKeys = nextExpandedRowKeys;
      }
      this.$emit('update:expandedRowKeys', nextExpandedRowKeys);
      this.emitExpandedRowsChange(nextExpandedRowKeys);
      // 查找对应 record 用于 expand 事件
      const record = this.findRecordByKey(key);
      this.$emit('expand', isExpanded, record);
    },
    // 展开所有树形行（含父节点与叶子节点，对齐 antd-vue 2.x 全展开行为）
    expandAll() {
      const allKeys = getAllKeys(this.dataSource, this.rowKey, this.childrenColumnName);
      this.setExpandedRowKeys(allKeys);
    },
    // 收起所有树形行
    collapseAll() {
      this.setExpandedRowKeys([]);
    },
    // 获取滚动容器引用
    getScrollContainer() {
      return this.$refs.scrollRef || null;
    },
    // 获取当前滚动位置
    getScroll() {
      const container = this.getScrollContainer();
      if (!container) return { top: 0, left: 0 };
      return {
        top: container.scrollTop,
        left: container.scrollLeft,
      };
    },
    // 程序化滚动
    scrollTo(options = {}) {
      const container = this.getScrollContainer();
      if (!container) return;
      const normalizedOptions = options && typeof options === 'object' ? options : {};
      const { top, left, key, behavior } = normalizedOptions;
      let targetTop = typeof top === 'number' ? top : undefined;
      const targetLeft = typeof left === 'number' ? left : undefined;

      // 显式 top 优先；仅传 key 时按当前页排序/筛选后的行索引定位。
      if (typeof targetTop === 'undefined' && typeof key !== 'undefined') {
        const rowIndex = this.displayData.findIndex((record, index) =>
          this.getRowKey(record, this.getDisplayIndex(index)) === key
        );
        if (rowIndex >= 0) {
          targetTop = rowIndex * this.rowHeight;
        }
      }

      if (behavior === 'smooth' && typeof container.scrollTo === 'function') {
        try {
          container.scrollTo({
            top: typeof targetTop === 'number' ? targetTop : container.scrollTop,
            left: typeof targetLeft === 'number' ? targetLeft : container.scrollLeft,
            behavior: 'smooth',
          });
          // 平滑滚动期间由原生 scroll 事件持续同步虚拟窗口和保存位置。
          return;
        } catch (e) {
          // 某些旧内核不支持 ScrollToOptions，降级为直接赋值。
        }
      }

      if (typeof targetTop === 'number') {
        container.scrollTop = targetTop;
      }
      if (typeof targetLeft === 'number') {
        container.scrollLeft = targetLeft;
      }
      // 同步内部状态（虚拟滚动依赖 scrollTop 计算可见范围）
      // 主动 scrollTo 时取消挂起的 rAF，避免其用旧滚动值覆盖
      if (this._scrollRafId) {
        cancelAnimationFrame(this._scrollRafId);
        this._scrollRafId = 0;
      }
      this.scrollTop = container.scrollTop;
      this._savedScroll = { top: container.scrollTop, left: container.scrollLeft };
    },
    // 让表格滚动容器获取焦点
    focus() {
      const container = this.getScrollContainer();
      if (container && typeof container.focus === 'function') {
        container.focus();
      }
    },
    // 内部辅助：根据 key 查找 record
    findRecordByKey(key) {
      const records = this.selectionRecordSource;
      for (let i = 0; i < records.length; i += 1) {
        if (this.getRowKey(records[i], i) === key) {
          return records[i];
        }
      }
      return null;
    },
  },
};
</script>

<!-- 样式已提取至 src/styles/boost-table.scss，通过 class-based 隔离适配 qiankun -->

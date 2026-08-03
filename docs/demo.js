/**
 * BoostTable Demo Runtime - 文档站点可交互组件实现
 * 基于 Vue 2 CDN，实现 BoostTable 核心功能用于文档演示
 */

// ========== 工具函数 ==========
const _utils = {
  getColumnKey(col) {
    if (col.key) return col.key;
    if (col.dataIndex) return Array.isArray(col.dataIndex) ? col.dataIndex.join('.') : col.dataIndex;
    return Math.random().toString(36).slice(2);
  },
  isColumnFixedLeft(col) { return col.fixed === 'left' || col.fixed === true; },
  isColumnFixedRight(col) { return col.fixed === 'right'; },
  getFixedClass(col) {
    if (col.fixed === 'left' || col.fixed === true) return 'boost-table-cell--fixed-left';
    if (col.fixed === 'right') return 'boost-table-cell--fixed-right';
    return '';
  },
  buildColumnBaseStyle(col) {
    const style = {};
    if (col.width) style.width = typeof col.width === 'number' ? col.width + 'px' : col.width;
    if (col.align === 'center') style.textAlign = 'center';
    if (col.align === 'right') style.textAlign = 'right';
    return style;
  },
  createSelectionSet() {
    const set = new Set();
    return {
      add(key) { set.add(key); },
      delete(key) { set.delete(key); },
      has(key) { return set.has(key); },
      setKeys(keys) { set.clear(); (keys || []).forEach(k => set.add(k)); },
      getKeys() { return Array.from(set); },
      clear() { set.clear(); },
    };
  },
  createSorterFn(column, sortOrder) {
    if (!column || !column.sorter || !sortOrder) return null;
    const dir = sortOrder === 'ascend' ? 1 : -1;
    if (typeof column.sorter === 'function') {
      return (a, b) => column.sorter(a, b) * dir;
    }
    const key = column.dataIndex;
    return (a, b) => {
      const va = key ? a[key] : a;
      const vb = key ? b[key] : b;
      if (va === vb) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      return va > vb ? dir : -dir;
    };
  },
  applyFilters(data, filters, columns) {
    if (!columns || columns.length === 0) return data;
    const activeFilters = {};
    columns.forEach(col => {
      const colKey = _utils.getColumnKey(col);
      const values = filters && filters[colKey];
      if (values && values.length > 0 && typeof col.onFilter === 'function') {
        activeFilters[colKey] = { values, col };
      }
    });
    const filterKeys = Object.keys(activeFilters);
    if (filterKeys.length === 0) return data;
    return data.filter(record => {
      return filterKeys.every(key => {
        const { values, col } = activeFilters[key];
        return values.some(v => col.onFilter(v, record));
      });
    });
  },
  toggleSortOrder({ currentSortOrder, sortDirections }) {
    const dirs = sortDirections || ['ascend', 'descend'];
    const idx = dirs.indexOf(currentSortOrder);
    if (idx === -1) return dirs[0];
    if (idx === dirs.length - 1) return null;
    return dirs[idx + 1];
  },
};

// ========== BoostTable 组件 ==========
const BoostTable = {
  name: 'BoostTable',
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
    rowSelection: { type: Object, default: null },
    pagination: { type: [Object, Boolean], default: null },
    childrenColumnName: { type: String, default: 'children' },
    indentSize: { type: Number, default: 15 },
    defaultExpandAllRows: { type: Boolean, default: false },
    showSummary: { type: Boolean, default: false },
    summary: { type: [Object, Function], default: null },
    bodyCellSlotFn: { type: Function, default: null },
  },
  template: `
    <div class="boost-table" :class="tableClass">
      <!-- 空数据 -->
      <div v-if="!hasData" class="boost-table-empty">
        <span class="boost-table-empty-text">暂无数据</span>
      </div>

      <!-- 虚拟滚动 -->
      <div v-else-if="useVirtual" ref="scrollRef" class="boost-table-scroll-container" :style="scrollContainerStyle" @scroll="handleScroll">
        <!-- 表头 -->
        <div v-if="showHeader" class="boost-table-header" :style="virtualHeaderStyle">
          <div v-if="hasSelection" class="boost-table-header__cell boost-table-cell--selection" :style="selectionCellStyle">
            <input type="checkbox" :checked="isAllSelected" @change="handleSelectAll" />
          </div>
          <div v-for="(col, i) in columns" :key="getColumnKey(col)" class="boost-table-header__cell" :class="[getFixedClass(col), getSortClass(col)]" :style="virtualCellStyle(col, i)">
            <span v-if="col.sorter" class="boost-table-column-sorters" @click="handleToggleSort(col)">
              <span class="boost-table-column-title">{{ col.title }}</span>
              <span class="boost-table-column-sorter">
                <span class="boost-table-column-sorter-up" :class="{ on: currentSortColumn === col && currentSortOrder === 'ascend' }">▲</span>
                <span class="boost-table-column-sorter-down" :class="{ on: currentSortColumn === col && currentSortOrder === 'descend' }">▼</span>
              </span>
            </span>
            <span v-else class="boost-table-column-title">{{ col.title }}</span>
            <span v-if="col.filters && col.filters.length" class="boost-table-filter" @click="toggleFilter(col, $event)">
              <svg class="boost-table-filter-icon" :class="{ 'boost-table-filter--active': getFilterSelectedKeys(col).length }" viewBox="0 0 1024 1024" width="12" height="12">
                <path d="M842.7 182.6c0-14.8-12-26.6-26.6-26.6H207.9c-14.7 0-26.6 11.9-26.6 26.6 0 4.7 1.3 9.1 3.4 13l0.1 0.1 266 306.6c5.1 5.9 7.9 13.3 7.9 21v243.4c0 7.3 5.9 13.2 13.2 13.2h78.5c7.3 0 13.2-5.9 13.2-13.2V523.4c0-7.7 2.8-15.1 7.9-21l266-306.6c2.1-3.9 3.4-8.3 3.4-13z" fill="currentColor"/>
              </svg>
            </span>
          </div>
        </div>

        <!-- 占位层 -->
        <div class="boost-table-placeholder" :style="placeholderStyle">
          <div v-for="(item, vi) in visibleData" :key="getRowKey(item, visibleRange.startIndex + vi)" class="boost-table-row boost-table-row--virtual" :style="virtualRowStyle">
            <div v-if="hasSelection" class="boost-table-row__cell boost-table-cell--selection" :style="selectionCellStyle">
              <input type="checkbox" :checked="isRowSelected(item, visibleRange.startIndex + vi)" @change="handleSelectRow(getRowKey(item, visibleRange.startIndex + vi), item, $event)" />
            </div>
            <div v-for="(col, ci) in columns" :key="getColumnKey(col)" class="boost-table-row__cell" :class="getFixedClass(col)" :style="virtualCellStyle(col, ci)">
              <span>{{ renderCell(item, col, visibleRange.startIndex + vi) }}</span>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <div v-if="hasSummary" class="boost-table-summary boost-table-summary--virtual" :style="summaryGridStyle">
          <div v-if="hasSelection" class="boost-table-summary__cell boost-table-cell--selection" :style="selectionCellStyle"></div>
          <div v-for="col in columns" :key="getColumnKey(col)" class="boost-table-summary__cell" :class="getFixedClass(col)" :style="tdStyle(col)">
            {{ getSummaryValue(col) }}
          </div>
        </div>
      </div>

      <!-- 普通渲染 -->
      <table v-else class="boost-table-content" :style="tableStyle">
        <thead v-if="showHeader">
          <tr>
            <th v-if="hasSelection" class="boost-table-th boost-table-cell--selection" :style="selectionCellStyle">
              <input type="checkbox" :checked="isAllSelected" @change="handleSelectAll" />
            </th>
            <th v-for="col in columns" :key="getColumnKey(col)" :class="['boost-table-th', getFixedClass(col), getSortClass(col)]" :style="thStyle(col)">
              <span v-if="col.sorter" class="boost-table-column-sorters" @click="handleToggleSort(col)">
                <span class="boost-table-column-title">{{ col.title }}</span>
                <span class="boost-table-column-sorter">
                  <span class="boost-table-column-sorter-up" :class="{ on: currentSortColumn === col && currentSortOrder === 'ascend' }">▲</span>
                  <span class="boost-table-column-sorter-down" :class="{ on: currentSortColumn === col && currentSortOrder === 'descend' }">▼</span>
                </span>
              </span>
              <span v-else class="boost-table-column-title">{{ col.title }}</span>
              <span v-if="col.filters && col.filters.length" class="boost-table-filter" @click="toggleFilter(col, $event)">
                <svg class="boost-table-filter-icon" :class="{ 'boost-table-filter--active': getFilterSelectedKeys(col).length }" viewBox="0 0 1024 1024" width="12" height="12">
                  <path d="M842.7 182.6c0-14.8-12-26.6-26.6-26.6H207.9c-14.7 0-26.6 11.9-26.6 26.6 0 4.7 1.3 9.1 3.4 13l0.1 0.1 266 306.6c5.1 5.9 7.9 13.3 7.9 21v243.4c0 7.3 5.9 13.2 13.2 13.2h78.5c7.3 0 13.2-5.9 13.2-13.2V523.4c0-7.7 2.8-15.1 7.9-21l266-306.6c2.1-3.9 3.4-8.3 3.4-13z" fill="currentColor"/>
                </svg>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(row, index) in renderRows">
            <tr :key="row.key" class="boost-table-row" :class="{ 'boost-table-row--selected': isRowKeySelected(row.key) }">
              <td v-if="hasSelection" class="boost-table-td boost-table-cell--selection" :style="selectionCellStyle">
                <input type="checkbox" :checked="isRowKeySelected(row.key)" @click.stop @change="handleSelectRow(row.key, row.record, $event)" />
              </td>
              <td v-for="(col, colIndex) in columns" :key="getColumnKey(col)" :class="['boost-table-td', getFixedClass(col)]" :style="tdStyle(col)">
                <span v-if="isExpandIconColumn(colIndex)" class="boost-table-row-indent" :style="getIndentStyle(row.level)"></span>
                <span v-if="isExpandIconColumn(colIndex) && row.hasChildren" :class="getExpandIconClass(row)" @click.stop="handleToggleExpand(row)"></span>
                <span v-else-if="isExpandIconColumn(colIndex) && !row.hasChildren" :class="getExpandIconClass(row)"></span>
                <span>{{ renderCell(row.record, col, index) }}</span>
              </td>
            </tr>
          </template>
        </tbody>
        <tfoot v-if="hasSummary" class="boost-table-summary boost-table-summary--normal">
          <tr>
            <td v-if="hasSelection" class="boost-table-summary__cell boost-table-cell--selection"></td>
            <td v-for="col in columns" :key="getColumnKey(col)" class="boost-table-summary__cell" :class="getFixedClass(col)" :style="tdStyle(col)">
              {{ getSummaryValue(col) }}
            </td>
          </tr>
        </tfoot>
      </table>

      <!-- 分页 -->
      <div v-if="shouldShowPagination" class="boost-pagination" :class="paginationPositionClass">
        <span v-if="showTotalText" class="boost-pagination__total">{{ showTotalText }}</span>
        <button class="boost-pagination__prev" :disabled="currentPage <= 1" @click="goToPage(currentPage - 1)">‹</button>
        <button v-for="(page, idx) in displayPages" :key="idx" class="boost-pagination__item" :class="{ 'boost-pagination__item--active': page === currentPage }" @click="goToPage(page)">{{ page }}</button>
        <button class="boost-pagination__next" :disabled="currentPage >= totalPages" @click="goToPage(currentPage + 1)">›</button>
        <select v-if="showSizeChanger" class="boost-pagination__size-changer" :value="pageSize" @change="handleSizeChange">
          <option v-for="s in pageSizeOptions" :key="s" :value="s">{{ s }}</option>
        </select>
      </div>

      <!-- 筛选下拉 -->
      <div v-if="filterDropdown.visible" class="boost-table-filter-dropdown" :style="filterDropdownStyle">
        <ul class="boost-table-filter-menu">
          <li v-for="item in filterDropdown.items" :key="item.value" class="boost-table-filter-item" @click="toggleFilterItem(item.value)">
            <label class="boost-table-filter-label">
              <input type="checkbox" :checked="filterDropdown.tempKeys.includes(item.value)" @click.stop @change="toggleFilterItem(item.value)" />
              <span class="boost-table-filter-text">{{ item.text }}</span>
            </label>
          </li>
        </ul>
        <div class="boost-table-filter-btns">
          <button class="boost-table-filter-btn boost-table-filter-confirm" @click="confirmFilter">确定</button>
          <button class="boost-table-filter-btn boost-table-filter-reset" @click="resetFilter">重置</button>
        </div>
      </div>
    </div>
  `,
  data() {
    return {
      scrollTop: 0,
      selectionSet: _utils.createSelectionSet(),
      selectionVersion: 0,
      sSortColumn: null,
      sSortOrder: null,
      sFilters: {},
      sExpandedRowKeys: this.getDefaultExpandedKeys(),
      filterDropdown: { visible: false, column: null, tempKeys: [], style: {} },
    };
  },
  computed: {
    tableClass() {
      return {
        [`boost-table--${this.size}`]: true,
        'boost-table--bordered': this.bordered,
        'boost-table--virtual': this.useVirtual,
      };
    },
    hasSelection() { return this.rowSelection != null; },
    selectionType() { return (this.rowSelection && this.rowSelection.type) || 'checkbox'; },
    isControlled() { return Boolean(this.rowSelection && Object.prototype.hasOwnProperty.call(this.rowSelection, 'selectedRowKeys')); },
    isSelectionFixed() { return Boolean(this.rowSelection && this.rowSelection.fixed); },
    selectionColumnWidth() { return (this.rowSelection && this.rowSelection.columnWidth) || 48; },
    selectionCellStyle() {
      const style = { width: this.selectionColumnWidth + 'px', textAlign: 'center', boxSizing: 'border-box' };
      if (this.isSelectionFixed) { style.position = 'sticky'; style.left = '0px'; style.zIndex = 2; }
      return style;
    },
    hasTreeDataSource() { return this.dataSource.some(r => r && r[this.childrenColumnName] && r[this.childrenColumnName].length); },
    isTreeData() { return this.hasTreeDataSource; },
    useVirtual() {
      if (!this.virtual) return false;
      if (!this.rowHeight || !this.scroll || !this.scroll.y) return false;
      if (this.isTreeData) return false;
      return true;
    },
    usePagination() { return this.pagination != null && this.pagination !== false; },
    paginationMode() {
      if (!this.usePagination) return 'client';
      if (this.pagination.mode === 'client' || this.pagination.mode === 'server') return this.pagination.mode;
      return this.pagination.total != null && this.pagination.total > this.dataSource.length ? 'server' : 'client';
    },
    pageSize() { return (this.usePagination && this.pagination.pageSize) || 10; },
    currentPage() {
      if (!this.usePagination) return 1;
      const c = this.pagination.current;
      const normalized = c && c > 0 ? c : 1;
      return Math.min(normalized, this.totalPages);
    },
    paginationTotal() {
      if (!this.usePagination) return 0;
      if (this.paginationMode === 'server') return this.pagination.total != null ? this.pagination.total : this.dataSource.length;
      return this.localData.length;
    },
    totalPages() {
      if (!this.usePagination) return 1;
      return Math.max(1, Math.ceil(this.paginationTotal / this.pageSize));
    },
    shouldShowPagination() {
      if (!this.usePagination) return false;
      if (this.pagination.hideOnSinglePage && this.totalPages <= 1) return false;
      return true;
    },
    paginationPositionClass() {
      const pos = this.pagination && this.pagination.position;
      if (Array.isArray(pos) && pos.length > 0) return 'boost-pagination--' + pos[0].replace(/([A-Z])/g, '-$1').toLowerCase();
      if (typeof pos === 'string' && pos) return 'boost-pagination--' + pos.replace(/([A-Z])/g, '-$1').toLowerCase();
      return 'boost-pagination--bottom-right';
    },
    showSizeChanger() { return this.usePagination && this.pagination.showSizeChanger; },
    pageSizeOptions() {
      const opts = (this.usePagination && this.pagination.pageSizeOptions) || ['10', '20', '50', '100'];
      return opts.map(s => Number(s));
    },
    showTotalText() {
      if (!this.usePagination || typeof this.pagination.showTotal !== 'function') return '';
      return this.pagination.showTotal(this.paginationTotal);
    },
    displayPages() {
      const total = this.totalPages;
      if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
      const pages = [];
      const current = this.currentPage;
      pages.push(1);
      if (current > 4) pages.push('...');
      else pages.push(2, 3);
      const start = Math.max(3, current - 1);
      const end = Math.min(total - 1, current + 1);
      for (let i = start; i <= end; i++) { if (!pages.includes(i)) pages.push(i); }
      if (current < total - 3) pages.push('...');
      else pages.push(total - 2, total - 1);
      if (!pages.includes(total)) pages.push(total);
      return pages;
    },
    currentSortColumn() { return this.sSortColumn; },
    currentSortOrder() { return this.sSortOrder; },
    currentFilters() { return this.sFilters; },
    sortedData() {
      const sorterFn = _utils.createSorterFn(this.currentSortColumn, this.currentSortOrder);
      if (!sorterFn) return this.dataSource;
      return [...this.dataSource].sort(sorterFn);
    },
    localData() { return _utils.applyFilters(this.sortedData, this.currentFilters, this.columns); },
    displayStartIndex() {
      if (!this.usePagination || this.paginationMode === 'server') return 0;
      return (this.currentPage - 1) * this.pageSize;
    },
    displayData() {
      if (!this.usePagination || this.paginationMode === 'server') return this.localData;
      const start = (this.currentPage - 1) * this.pageSize;
      return this.localData.slice(start, start + this.pageSize);
    },
    hasData() { return this.displayData && this.displayData.length > 0; },
    flattenedTreeRows() {
      if (!this.isTreeData) return [];
      const baseData = (this.usePagination && this.paginationMode === 'server') ? this.displayData : this.localData;
      const result = [];
      const expandedSet = new Set(this.sExpandedRowKeys);
      function flatten(nodes, level) {
        nodes.forEach(node => {
          result.push({ record: node, key: this.getRowKey(node), level, hasChildren: !!(node[this.childrenColumnName] && node[this.childrenColumnName].length), isExpanded: expandedSet.has(this.getRowKey(node)) });
          if (node[this.childrenColumnName] && node[this.childrenColumnName].length && expandedSet.has(this.getRowKey(node))) {
            flatten(node[this.childrenColumnName], level + 1);
          }
        });
      }
      flatten.call(this, baseData, 0);
      return result;
    },
    renderRows() {
      if (!this.isTreeData) {
        return this.displayData.map((record, index) => ({
          record,
          key: this.getRowKey(record, this.displayStartIndex + index),
          level: 0,
          hasChildren: false,
          isExpanded: false,
        }));
      }
      return this.flattenedTreeRows;
    },
    needIndent() { return this.isTreeData; },
    expandIconColIndex() { return 0; },
    hasSummary() { return Boolean(this.showSummary || this.summary); },
    summaryValues() {
      if (!this.summary) return {};
      if (typeof this.summary === 'function') return this.summary(this.localData, {});
      return this.summary;
    },
    gridTemplate() {
      const parts = [];
      if (this.hasSelection) parts.push(this.selectionColumnWidth + 'px');
      this.columns.forEach(col => { parts.push((col.width || 120) + 'px'); });
      return parts.join(' ');
    },
    scrollContainerStyle() {
      return { height: this.scroll && this.scroll.y ? (this.scroll.y + (this.showHeader ? 32 : 0)) + 'px' : 'auto', overflow: 'auto' };
    },
    virtualHeaderStyle() { return { gridTemplateColumns: this.gridTemplate, position: 'sticky', top: 0, zIndex: 10 }; },
    virtualRowStyle() { return { gridTemplateColumns: this.gridTemplate, height: this.rowHeight + 'px' }; },
    placeholderStyle() {
      const totalHeight = this.displayData.length * this.rowHeight;
      const startIndex = this.visibleRange.startIndex;
      return { height: totalHeight + 'px', paddingTop: (startIndex * this.rowHeight) + 'px', position: 'relative', boxSizing: 'border-box' };
    },
    visibleRange() {
      if (!this.useVirtual) return { startIndex: 0, endIndex: 0 };
      const total = this.displayData.length;
      const viewport = this.scroll.y;
      const scrollTop = this.scrollTop;
      const startIndex = Math.max(0, Math.floor(scrollTop / this.rowHeight) - 5);
      const endIndex = Math.min(total, Math.ceil((scrollTop + viewport) / this.rowHeight) + 5);
      return { startIndex, endIndex };
    },
    visibleData() {
      if (!this.useVirtual) return [];
      return this.displayData.slice(this.visibleRange.startIndex, this.visibleRange.endIndex);
    },
    tableStyle() {
      const style = {};
      if (this.scroll && this.scroll.x) style.width = typeof this.scroll.x === 'number' ? this.scroll.x + 'px' : this.scroll.x;
      return style;
    },
    summaryGridStyle() {
      return { display: 'grid', gridTemplateColumns: this.gridTemplate, position: 'sticky', bottom: '0px', zIndex: 10 };
    },
    filterDropdownStyle() {
      if (!this.filterDropdown.column) return {};
      const col = this.filterDropdown.column;
      const left = (col.__leftOffset || 0);
      return { left: left + 'px' };
    },
  },
  watch: {
    'rowSelection.selectedRowKeys': {
      handler(newKeys) {
        if (!this.hasSelection || !newKeys) return;
        this.selectionSet.setKeys(newKeys);
        this.selectionVersion++;
      },
      immediate: true,
    },
  },
  methods: {
    getDefaultExpandedKeys() {
      if (this.defaultExpandAllRows && this.isTreeData) {
        const keys = [];
        function collect(nodes) {
          (nodes || []).forEach(node => {
            keys.push(this.getRowKey(node));
            if (node[this.childrenColumnName]) collect(node[this.childrenColumnName]);
          });
        }
        collect(this.dataSource);
        return keys;
      }
      return [];
    },
    getRowKey(record, index) {
      if (typeof this.rowKey === 'function') return this.rowKey(record, index);
      if (typeof this.rowKey === 'string' && record[this.rowKey] != null) return record[this.rowKey];
      return index;
    },
    getDisplayIndex(index) { return this.displayStartIndex + index; },
    getColumnKey(col) { return _utils.getColumnKey(col); },
    getFixedClass(col) { return _utils.getFixedClass(col); },
    thStyle(col) { return _utils.buildColumnBaseStyle(col); },
    tdStyle(col) { return _utils.buildColumnBaseStyle(col); },
    virtualCellStyle(col, index) {
      const style = {};
      if (_utils.isColumnFixedLeft(col)) { style.position = 'sticky'; style.left = this.getLeftOffset(index); style.zIndex = 2; }
      else if (_utils.isColumnFixedRight(col)) { style.position = 'sticky'; style.right = this.getRightOffset(index); style.zIndex = 2; }
      return style;
    },
    getLeftOffset(index) {
      let offset = this.hasSelection ? this.selectionColumnWidth : 0;
      for (let i = 0; i < index; i++) {
        if (_utils.isColumnFixedLeft(this.columns[i])) offset += this.columns[i].width || 120;
      }
      return offset + 'px';
    },
    getRightOffset(index) {
      let offset = 0;
      for (let i = index + 1; i < this.columns.length; i++) {
        if (_utils.isColumnFixedRight(this.columns[i])) offset += this.columns[i].width || 120;
      }
      return offset + 'px';
    },
    getSortClass(col) {
      if (!col.sorter || this.currentSortColumn !== col) return '';
      return this.currentSortOrder === 'ascend' ? 'boost-table-column-sort--ascend' : this.currentSortOrder === 'descend' ? 'boost-table-column-sort--descend' : '';
    },
    getFilterSelectedKeys(col) {
      const colKey = this.getColumnKey(col);
      return this.sFilters[colKey] || [];
    },
    hasFilter(col) { return col.filters && col.filters.length > 0; },
    isExpandIconColumn(colIndex) { return this.needIndent && colIndex === this.expandIconColIndex; },
    getIndentStyle(level) { return { paddingLeft: (this.indentSize * level) + 'px' }; },
    getExpandIconClass(row) {
      if (!row.hasChildren) return 'boost-table-row-expand-icon boost-table-row-spaced';
      return row.isExpanded ? 'boost-table-row-expand-icon boost-table-row-expanded' : 'boost-table-row-expand-icon boost-table-row-collapsed';
    },
    getSummaryValue(col) {
      const sv = this.summaryValues;
      if (sv && sv[col.dataIndex] != null) return sv[col.dataIndex];
      if (sv && sv[this.getColumnKey(col)] != null) return sv[this.getColumnKey(col)];
      return '';
    },
    renderCell(record, col, index) {
      const text = col.dataIndex ? record[col.dataIndex] : '';
      if (col.render) {
        const result = col.render({ text, record, index, column: col });
        return result == null ? '' : result;
      }
      if (col.customRender) {
        const result = col.customRender({ text, record, index, column: col });
        return result == null ? '' : result;
      }
      if (this.bodyCellSlotFn) {
        const result = this.bodyCellSlotFn({ text, record, column: col, index });
        if (result != null) return result;
      }
      if (text == null) return '';
      return typeof text === 'object' ? JSON.stringify(text) : String(text);
    },
    // 选择
    isRowSelected(record, index) {
      void this.selectionVersion;
      return this.selectionSet.has(this.getRowKey(record, index));
    },
    isRowKeySelected(key) {
      void this.selectionVersion;
      return this.selectionSet.has(key);
    },
    isAllSelected() {
      void this.selectionVersion;
      if (this.selectableEntries.length === 0) return false;
      return this.selectableEntries.every(({ key }) => this.selectionSet.has(key));
    },
    selectableEntries() {
      if (!this.hasSelection) return [];
      const getCheckboxProps = this.rowSelection && this.rowSelection.getCheckboxProps;
      return this.displayData
        .map((record, index) => ({ record, index: this.getDisplayIndex(index), key: this.getRowKey(record, this.getDisplayIndex(index)) }))
        .filter(({ record }) => {
          if (typeof getCheckboxProps !== 'function') return true;
          const props = getCheckboxProps(record) || {};
          return !props.disabled;
        });
    },
    handleSelectAll(e) {
      const checked = e.target.checked;
      const current = new Set(this.selectionSet.getKeys());
      const changeRows = this.selectableEntries.filter(({ key }) => checked ? !current.has(key) : current.has(key)).map(({ record }) => record);
      if (checked) this.selectableEntries.forEach(({ key }) => current.add(key));
      else this.selectableEntries.forEach(({ key }) => current.delete(key));
      const newKeys = Array.from(current);
      if (!this.isControlled) this.selectionSet.setKeys(newKeys);
      this.selectionVersion++;
      const rows = this.displayData.filter((item, index) => newKeys.includes(this.getRowKey(item, this.getDisplayIndex(index))));
      this.$emit('update:selectedRowKeys', newKeys);
      if (this.rowSelection && typeof this.rowSelection.onChange === 'function') this.rowSelection.onChange(newKeys, rows);
      if (this.isControlled) {
        this.$nextTick(() => { e.target.checked = this.isAllSelected; });
      }
    },
    handleSelectRow(key, record, e) {
      const isRadio = this.selectionType === 'radio';
      const selected = isRadio || !this.selectionSet.has(key);
      let newKeys;
      if (isRadio) newKeys = [key];
      else {
        const current = new Set(this.selectionSet.getKeys());
        if (selected) current.add(key); else current.delete(key);
        newKeys = Array.from(current);
      }
      if (!this.isControlled) this.selectionSet.setKeys(newKeys);
      this.selectionVersion++;
      const keySet = new Set(newKeys);
      const rows = this.dataSource.filter((item, index) => keySet.has(this.getRowKey(item, index)));
      this.$emit('update:selectedRowKeys', newKeys);
      if (this.rowSelection && typeof this.rowSelection.onChange === 'function') this.rowSelection.onChange(newKeys, rows);
      if (this.isControlled) {
        this.$nextTick(() => { e.target.checked = this.selectionSet.has(key); });
      }
    },
    // 排序
    handleToggleSort(col) {
      if (!col.sorter) return;
      const newOrder = _utils.toggleSortOrder({ currentSortOrder: this.currentSortOrder, sortDirections: col.sortDirections || ['ascend', 'descend'] });
      this.sSortColumn = newOrder ? col : null;
      this.sSortOrder = newOrder;
      this.$emit('change', this.buildChangePayload('sort', { sortColumn: col, sort
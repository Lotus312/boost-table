/**
 * useTableSelection — 行选择状态管理 composable (Vue 2 compatible)
 *
 * 封装 checkbox/radio 选择的所有逻辑：
 * - 受控/非受控状态判断
 * - 全选/反选/单选逻辑
 * - 选择变更事件发射
 * - 固定选择列样式计算
 */
import { createSelectionSet } from '../utils/selectionSet';
import { flattenTreeRecords } from '../utils/treeUtils';
import { isColumnFixedLeft } from '../utils/columnUtils';
import { DEFAULT_SELECTION_WIDTH, Z_INDEX } from '../utils/constants';

export function useTableSelection() {
  return {
    data() {
      return {
        selectionSet: createSelectionSet(),
        selectionVersion: 0,
      };
    },

    computed: {
      // 受控模式：业务侧传入 selectedRowKeys
      isControlled() {
        return Boolean(
          this.rowSelection && Object.prototype.hasOwnProperty.call(this.rowSelection, 'selectedRowKeys')
        );
      },
      selectionType() {
        return (this.rowSelection && this.rowSelection.type) || 'checkbox';
      },
      hasSelection() {
        return Boolean(this.rowSelection);
      },
      isMultiple() {
        return this.selectionType !== 'radio';
      },
      selectionColumnWidth() {
        return (this.rowSelection && this.rowSelection.columnWidth) || DEFAULT_SELECTION_WIDTH;
      },
      isSelectionFixed() {
        if (this.rowSelection && this.rowSelection.fixed) return true;
        // 只要 columns 中有任何左固定列，就自动把选择列纳入左固定组
        if (this.rowSelection != null) {
          for (let i = 0; i < this.columns.length; i++) {
            if (isColumnFixedLeft(this.columns[i])) return true;
          }
        }
        return false;
      },
      // 可选行及其真实索引（排除 disabled）
      selectableEntries() {
        if (!this.hasSelection) return [];
        const getCheckboxProps = this.rowSelection && this.rowSelection.getCheckboxProps;
        return this.renderRows
          .map((row, index) => ({ record: row.record, index: this.getDisplayIndex(index), key: row.key }))
          .filter(({ record }) => {
            if (typeof getCheckboxProps !== 'function') return true;
            const props = getCheckboxProps(record) || {};
            return !props.disabled;
          });
      },
      selectableRecords() {
        return this.selectableEntries.map(({ record }) => record);
      },
      selectionRecordSource() {
        if (this.hasTreeDataSource) {
          return flattenTreeRecords(this.dataSource, this.childrenColumnName);
        }
        if (this.usePagination && this.paginationMode === 'server') {
          return this.displayData;
        }
        return this.dataSource;
      },
      isAllSelected() {
        void this.selectionVersion; // 触发响应式
        if (this.selectableEntries.length === 0) return false;
        return this.selectableEntries.every(({ key }) =>
          this.selectionSet.has(key)
        );
      },
      isIndeterminate() {
        void this.selectionVersion;
        if (this.selectableEntries.length === 0) return false;
        const selectedCount = this.selectableEntries.filter(({ key }) =>
          this.selectionSet.has(key)
        ).length;
        return selectedCount > 0 && selectedCount < this.selectableEntries.length;
      },
      // 选择列样式：仅 isSelectionFixed 时 sticky
      selectionCellStyle() {
        const style = {
          width: `${this.selectionColumnWidth}px`,
          textAlign: 'center',
          boxSizing: 'border-box',
        };
        if (this.isSelectionFixed) {
          style.position = 'sticky';
          style.left = '0px';
          style.zIndex = Z_INDEX.FIXED_CELL;
        }
        return style;
      },
      // 选择列表头专用样式（更高 z-index 防止被覆盖）
      selectionHeaderCellStyle() {
        const style = { ...this.selectionCellStyle };
        if (this.isSelectionFixed) {
          style.zIndex = Z_INDEX.FIXED_HEADER;
        }
        return style;
      },
    },

    watch: {
      'rowSelection.selectedRowKeys': {
        immediate: true,
        handler(nextKeys) {
          if (this.isControlled && Array.isArray(nextKeys)) {
            this.selectionSet.setKeys(nextKeys);
            this.selectionVersion++;
          }
        },
      },
    },

    methods: {
      getCheckboxPropsFor(record) {
        if (!this.rowSelection || typeof this.rowSelection.getCheckboxProps !== 'function') {
          return {};
        }
        return this.rowSelection.getCheckboxProps(record) || {};
      },
      isRowDisabled(record) {
        return Boolean(this.getCheckboxPropsFor(record).disabled);
      },
      isRowSelected(record, index) {
        void this.selectionVersion; // 触发响应式
        return this.selectionSet.has(this.getRowKey(record, index));
      },
      isRowKeySelected(key) {
        void this.selectionVersion;
        return this.selectionSet.has(key);
      },
      getSelectedRowKeys() {
        return this.selectionSet.getKeys();
      },
      getSelectedRows() {
        void this.selectionVersion;
        return this.selectionRecordSource.filter((item, index) =>
          this.selectionSet.has(this.getRowKey(item, index)),
        );
      },
      setSelectedRowKeys(keys) {
        this.selectionSet.setKeys(keys);
        this.selectionVersion++;
      },
      clearSelected() {
        this.applySelectionChange([], false, { isClear: true });
      },
      handleSelectAll(e) {
        const checked = e.target.checked;
        const current = new Set(this.selectionSet.getKeys());
        const changeRows = this.selectableEntries
          .filter(({ key }) => {
            return checked ? !current.has(key) : current.has(key);
          })
          .map(({ record }) => record);

        if (checked) {
          this.selectableEntries.forEach(({ key }) => {
            current.add(key);
          });
        } else {
          this.selectableEntries.forEach(({ key }) => {
            current.delete(key);
          });
        }
        const newKeys = Array.from(current);
        this.applySelectionChange(newKeys, checked, { isSelectAll: true, changeRows });
        // 受控模式：Vue 2 :checked 在值未变时会跳过 DOM 更新，需手动回滚
        if (this.isControlled) {
          this.$nextTick(() => {
            e.target.checked = this.isAllSelected;
          });
        }
      },
      handleSelectRow(key, record, e) {
        // disabled 行不响应
        if (this.isRowDisabled(record)) return;
        const isRadio = this.selectionType === 'radio';
        const selected = isRadio || !this.selectionSet.has(key);
        // 计算预期新 keys
        let newKeys;
        if (isRadio) {
          newKeys = [key];
        } else {
          const current = new Set(this.selectionSet.getKeys());
          if (selected) {
            current.add(key);
          } else {
            current.delete(key);
          }
          newKeys = Array.from(current);
        }
        this.applySelectionChange(newKeys, selected, { record, nativeEvent: e });
        // 受控模式：Vue 2 :checked 在值未变时会跳过 DOM 更新，需手动回滚
        if (this.isControlled) {
          this.$nextTick(() => {
            e.target.checked = this.selectionSet.has(key);
          });
        }
      },
      // 统一应用选择变更：受控模式只 emit 不改 Set，非受控模式直接改 Set
      applySelectionChange(newKeys, selected, extra) {
        if (!this.isControlled) {
          // 非受控：直接同步 Set
          this.selectionSet.setKeys(newKeys);
        }
        // 始终触发 re-render：受控模式下 Set 未变，re-render 会回滚 DOM 到 Set 状态
        this.selectionVersion++;
        const keySet = new Set(newKeys);
        const rows = this.selectionRecordSource.filter((item, index) =>
          keySet.has(this.getRowKey(item, index)),
        );
        this.$emit('update:selectedRowKeys', newKeys);
        if (this.rowSelection) {
          if (typeof this.rowSelection.onChange === 'function') {
            this.rowSelection.onChange(newKeys, rows);
          }
          if (extra.isSelectAll && typeof this.rowSelection.onSelectAll === 'function') {
            this.rowSelection.onSelectAll(selected, rows, extra.changeRows || []);
          } else if (extra.record && typeof this.rowSelection.onSelect === 'function') {
            this.rowSelection.onSelect(extra.record, selected, rows, extra.nativeEvent);
          }
        }
      },
    },
  };
}

/**
 * BoostTable TypeScript 类型定义验证
 *
 * 通过 tsc --noEmit 验证类型声明文件的正确性。
 * 每个测试块验证一组类型的约束，类型不匹配时 tsc 会报错。
 */
import BoostTable, {
  Align,
  FixedType,
  ActiveSortOrder,
  SortOrder,
  SelectionType,
  TableSize,
  Key,
  RenderResult,
  ComponentLike,
  FilterItem,
  FilterDropdownProps,
  CellRenderProps,
  LegacyCellRenderProps,
  ColumnSlots,
  ColumnScopedSlots,
  ColumnType,
  RowSelection,
  PaginationProps,
  ScrollConfig,
  SummaryContext,
  SummaryValueMap,
  SummaryConfig,
  TableProps,
  BoostTableProps,
  ScrollToOptions,
  ScrollPosition,
  TableInstance,
  ChangeExtra,
  SorterResult,
  FiltersRecord,
  BoostTableComponent,
} from 'boost-table';
import type { VueConstructor } from 'vue';

// ============================================================
// 基础字面量类型
// ============================================================

// Align
const _align1: Align = 'left';
const _align2: Align = 'center';
const _align3: Align = 'right';
// @ts-expect-error 不允许其他字符串
const _alignInvalid: Align = 'top';

// FixedType
const _fixed1: FixedType = true;
const _fixed2: FixedType = 'left';
const _fixed3: FixedType = 'right';
const _fixed4: FixedType = false;
// @ts-expect-error 不允许其他字符串
const _fixedInvalid: FixedType = 'center';

// SortOrder
const _sort1: SortOrder = 'ascend';
const _sort2: SortOrder = 'descend';
const _sort3: SortOrder = null;
const _activeSort: ActiveSortOrder = 'ascend';

// SelectionType
const _sel1: SelectionType = 'checkbox';
const _sel2: SelectionType = 'radio';
// @ts-expect-error
const _selInvalid: SelectionType = 'multi';

// TableSize
const _size1: TableSize = 'small';
const _size2: TableSize = 'middle';
const _size3: TableSize = 'large';

// Key
const _key1: Key = 'abc';
const _key2: Key = 123;

const _renderResult1: RenderResult = 'text';
const _renderResult2: RenderResult = null;
const _componentLike: ComponentLike = BoostTable;
void _activeSort;
void _renderResult1;
void _renderResult2;
void _componentLike;

// ============================================================
// ColumnType
// ============================================================

interface UserRecord {
  key: number;
  name: string;
  age: number;
  status: string;
}

// 最小列配置
const _col1: ColumnType<UserRecord> = {
  dataIndex: 'name',
};

// 完整列配置
const _col2: ColumnType<UserRecord> = {
  title: '姓名',
  dataIndex: 'name',
  key: 'name',
  width: 200,
  fixed: 'left',
  align: 'center',
  sorter: (a, b) => a.name.localeCompare(b.name),
  sortOrder: 'ascend',
  defaultSortOrder: 'descend',
  sortDirections: ['ascend', 'descend'],
  filters: [{ text: 'active', value: 'active' }],
  filterMultiple: true,
  filteredValue: ['active'],
  defaultFilteredValue: ['active'],
  onFilter: (value, record) => record.status === value,
  filtered: true,
  filterIcon: ({ filtered, column }) => `${column.dataIndex}:${filtered}`,
  onFilterDropdownVisibleChange: (visible) => void visible,
};

// render 函数签名
const _col3: ColumnType<UserRecord> = {
  dataIndex: 'age',
  render: ({ text, record, index, column, h }) => {
    // text 类型为 any（单元格值）
    void text;
    void record.age;
    void index;
    void column.dataIndex;
    void h;
    return `${text}`;
  },
};

const _cellRenderProps = {} as CellRenderProps<UserRecord>;
void _cellRenderProps.h;
const _legacyRenderProps = {} as LegacyCellRenderProps<UserRecord>;
const _columnSlots: ColumnSlots = { title: 'statusTitle', customRender: 'statusSlot' };
const _columnScopedSlots: ColumnScopedSlots = { customRender: 'statusSlot' };
void _legacyRenderProps.record;
void _columnSlots.customRender;
void _columnScopedSlots.customRender;

// 当前只支持字符串 dataIndex；路径数组需等运行时实现后再开放
const _colPath: ColumnType<UserRecord> = {
  // @ts-expect-error 当前运行时不支持 dataIndex 路径数组
  dataIndex: ['user', 'name'],
};

// customRender 由 Step 29 兼容层适配为 render
const _col4: ColumnType<UserRecord> = {
  dataIndex: 'status',
  customRender: ({ text, record, index, column }) => {
    void record.status;
    void index;
    void column.dataIndex;
    return text;
  },
  slots: { customRender: 'statusSlot' },
};

// antd-vue 1.x 列命名插槽原样兼容
const _legacySlotColumn: ColumnType<UserRecord> = {
  dataIndex: 'name',
  title: '收款户名',
  slots: { title: 'recAccountName' },
  scopedSlots: { customRender: 'recAccountName' },
};
void _legacySlotColumn.scopedSlots;

// filterDropdown 支持 VNode 或函数
const _col5: ColumnType<UserRecord> = {
  dataIndex: 'status',
  filterDropdown: ({ selectedKeys, setSelectedKeys, confirm }) => {
    setSelectedKeys(selectedKeys);
    confirm();
    return null;
  },
  filterDropdownVisible: true,
};

const _nestedFilters: FilterItem[] = [{
  text: '状态',
  value: 'status',
  children: [{ text: '启用', value: 'active' }],
}];
const _filterPayload = {} as FilterDropdownProps<UserRecord>;
void _nestedFilters;
void _filterPayload.column;

// ============================================================
// RowSelection
// ============================================================

const _rs1: RowSelection<UserRecord> = {
  type: 'checkbox',
  selectedRowKeys: [1, 2],
  onChange: (keys, rows) => {
    void keys.length;
    void rows[0].name;
  },
  onSelect: (record, selected, rows, nativeEvent) => {
    void record.name;
    void selected;
    void rows.length;
    void nativeEvent.target;
  },
  onSelectAll: (selected, rows, changeRows) => {
    void selected;
    void rows.length;
    void changeRows.length;
  },
  columnWidth: 48,
  fixed: true,
  getCheckboxProps: (record) => ({
    disabled: record.status === 'inactive',
  }),
};

// radio 类型
const _rs2: RowSelection<UserRecord> = {
  type: 'radio',
  selectedRowKeys: [1],
};

// ============================================================
// PaginationProps
// ============================================================

const _pg1: PaginationProps = {
  current: 1,
  pageSize: 10,
  total: 100,
  mode: 'client',
  showSizeChanger: true,
  showQuickJumper: true,
  pageSizeOptions: ['10', '20', '50', '100'],
  showTotal: (total, range) => `共 ${total} 条`,
  onChange: (page, pageSize) => {
    void page;
    void pageSize;
  },
  onShowSizeChange: (current, size) => {
    void current;
    void size;
  },
  hideOnSinglePage: false,
  position: ['bottomRight', 'topRight'],
};

// server 模式
const _pg2: PaginationProps = {
  mode: 'server',
  total: 1000,
};

// false 关闭分页
const _pg3: PaginationProps | false = false;

// ============================================================
// ScrollConfig
// ============================================================

const _sc1: ScrollConfig = { x: 1200, y: 400 };
const _sc2: ScrollConfig = { x: true, y: 400 };
const _sc3: ScrollConfig = { y: 200 };
const _sc4: ScrollConfig = { x: 'max-content', y: 400 };
const _unsupportedScroll: ScrollConfig = {
  // @ts-expect-error 当前运行时尚未实现翻页后自动回顶
  scrollToFirstRowOnChange: true,
};
void _unsupportedScroll;

// ============================================================
// SummaryConfig
// ============================================================

const _sum1: SummaryConfig = {
  name: '合计',
  amount: 1000,
};

const _sum2: SummaryConfig = (data) => {
  void data.length;
  return { total: data.length };
};

const _sum3: SummaryConfig<UserRecord> = (data, context) => {
  const _context: SummaryContext<UserRecord> = context;
  const values: SummaryValueMap = {
    name: '合计',
    age: data.reduce((total, row) => total + row.age, 0),
  };
  void _context.selectedRowKeys;
  return values;
};

// ============================================================
// TableProps
// ============================================================

const _props1: TableProps<UserRecord> = {
  columns: [_col1, _col2],
  dataSource: [{ key: 1, name: 'Alice', age: 28, status: 'active' }],
  rowKey: 'key',
  showHeader: true,
  bordered: true,
  size: 'small',
  virtual: true,
  rowHeight: 40,
  immutableData: true,
  scroll: { x: 1200, y: 400 },
  rowSelection: _rs1,
  pagination: _pg1,
  sortDirections: ['ascend', 'descend'],
  childrenColumnName: 'children',
  indentSize: 15,
  defaultExpandAllRows: false,
  defaultExpandedRowKeys: [1],
  expandedRowKeys: [1, 2],
  expandRowByClick: true,
  expandIconColumnIndex: 0,
  expandIcon: ({ expanded, record }) => {
    void expanded;
    void record.name;
    return null;
  },
  expandedRowRender: (record, index) => {
    void record.name;
    void index;
    return null;
  },
  showSummary: true,
  summary: _sum1,
  locale: { emptyText: '暂无数据' },
};

// rowKey 支持函数
const _props2: TableProps<UserRecord> = {
  rowKey: (record, index) => record.key + index,
};

// ============================================================
// ScrollToOptions
// ============================================================

const _sto1: ScrollToOptions = { top: 100 };
const _sto2: ScrollToOptions = { left: 200 };
const _sto3: ScrollToOptions = { top: 100, left: 200 };
const _sto4: ScrollToOptions = { key: 1 };
const _sto5: ScrollToOptions = { key: 'row-1' };
const _sto6: ScrollToOptions = { top: 100, behavior: 'smooth' };
const _sto7: ScrollToOptions = {};

// ============================================================
// ScrollPosition
// ============================================================

const _sp: ScrollPosition = { top: 100, left: 50 };
void _sp.top;
void _sp.left;

// ============================================================
// TableInstance (实例方法)
// ============================================================

declare const _instance: TableInstance<UserRecord>;

// 数据查询方法
const _pageData: UserRecord[] = _instance.getPageData();
const _filteredData: UserRecord[] = _instance.getFilteredData();

// 选择方法
const _selectedRows: UserRecord[] = _instance.getSelectedRows();
_instance.setSelectedRowKeys([1, 2]);
_instance.clearSelected();

// 展开方法
_instance.setExpandedRowKeys([1]);
_instance.toggleRowExpanded(1);
_instance.toggleRowExpanded(1, true);
_instance.toggleRowExpanded(1, false);
_instance.expandAll();
_instance.collapseAll();

// 滚动方法
_instance.scrollTo({ top: 100 });
_instance.scrollTo({ top: 100, behavior: 'smooth' });
_instance.scrollTo({ key: 1 });
const _scroll: ScrollPosition = _instance.getScroll();
_instance.focus();

// ============================================================
// 事件类型
// ============================================================

const _extra: ChangeExtra<UserRecord> = {
  action: 'paginate',
  currentDataSource: [{ key: 1, name: 'Alice', age: 28, status: 'active' }],
};

const _extra2: ChangeExtra<UserRecord> = {
  action: 'sort',
  currentDataSource: [],
};

const _extra3: ChangeExtra<UserRecord> = {
  action: 'filter',
  currentDataSource: [],
};
// @ts-expect-error action 不允许其他值
const _extraInvalid: ChangeExtra<UserRecord> = { action: 'other', currentDataSource: [] };

const _sorter: SorterResult<UserRecord> = {
  field: 'name',
  columnKey: 'name',
  order: 'ascend',
  column: _col1,
};

const _sorterEmpty: SorterResult<UserRecord> = {
  order: null,
};

const _filters: FiltersRecord = {
  name: ['Alice'],
  status: ['active'],
};

// ============================================================
// 组件类型（用于 ref 类型标注）
// ============================================================

declare const _component: BoostTableComponent;
const _compScroll: ScrollPosition = _component.getScroll();
const _compPageData: Record<string, any>[] = _component.getPageData();
const _componentConstructor: VueConstructor<BoostTableComponent> = BoostTable;
void _compScroll;
void _compPageData;
void _componentConstructor;

// ============================================================
// 组件 props 类型（模板提示依赖的基础）
// ============================================================

// BoostTableComponent 实例类型应包含 TableProps（ref 场景）
const _compTyped: BoostTableComponent<UserRecord> = {} as BoostTableComponent<UserRecord>;
_compTyped.dataSource = [{ key: 1, name: 'Alice', age: 28, status: 'active' }];
_compTyped.columns = [_col1, _col2];
_compTyped.rowSelection = _rs1;
_compTyped.pagination = _pg1;
_compTyped.virtual = true;
_compTyped.scroll = { x: 1200, y: 400 };
void _compTyped;

// BoostTableProps 别名可独立使用
const _typedProps: BoostTableProps<UserRecord> = _props1;
void _typedProps;

// 全局注册能力：Vue.use(BoostTable) 与 install 类型
const _installFn: typeof BoostTable.install = BoostTable.install;
void _installFn;

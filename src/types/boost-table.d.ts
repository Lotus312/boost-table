/**
 * BoostTable TypeScript 类型定义
 *
 * 组件基于 Vue 2 Options API 实现，以下类型用于 .ts/.tsx 文件中的类型约束。
 * 泛型 T 默认为 Record<string, any>，业务侧可传入具体记录类型获得强类型提示。
 */

import type Vue from 'vue';
import type {
  ComponentOptions,
  CreateElement,
  VNode,
  VueConstructor,
} from 'vue';

// ============================================================
// 基础字面量类型
// ============================================================

export type Align = 'left' | 'center' | 'right';
export type FixedType = boolean | 'left' | 'right';
export type ActiveSortOrder = 'ascend' | 'descend';
export type SortOrder = ActiveSortOrder | null;
export type SelectionType = 'checkbox' | 'radio';
export type TableSize = 'small' | 'middle' | 'large';
export type ScrollBehavior = 'auto' | 'smooth';
export type Key = string | number;
export type RenderResult = VNode | VNode[] | string | number | null | undefined;
export type ComponentLike = VNode | VueConstructor<Vue> | ComponentOptions<Vue>;

export interface FilterItem {
  text: string;
  value: Key;
  children?: FilterItem[];
}

export interface FilterDropdownProps<T = Record<string, any>> {
  prefixCls: string;
  setSelectedKeys(keys: Key[]): void;
  selectedKeys: Key[];
  confirm(): void;
  clearFilters(): void;
  filters?: FilterItem[];
  visible: boolean;
  column: ColumnType<T>;
}

export interface CellRenderProps<T = Record<string, any>> {
  text: any;
  record: T;
  index: number;
  column: ColumnType<T>;
  h: CreateElement;
}

export type LegacyCellRenderProps<T = Record<string, any>> =
  Omit<CellRenderProps<T>, 'h'>;

export interface ColumnSlots {
  title?: string;
  customRender?: string;
  [slotName: string]: string | undefined;
}

export interface ColumnScopedSlots {
  customRender?: string;
  [slotName: string]: string | undefined;
}

// ============================================================
// Column 列类型
// ============================================================

export interface ColumnType<T = Record<string, any>> {
  /** 列头内容，可通过 slots.title 映射到 antd-vue 1.x 命名插槽 */
  title?: string | number | VNode | VNode[] | ((props: { column: ColumnType<T>; h: CreateElement }) => RenderResult);
  /** 列数据在数据项中对应的路径 */
  dataIndex: string;
  /** Vue 列唯一标识，未设置时取 dataIndex */
  key?: string;
  /** 列宽度 */
  width?: string | number;
  /** 列是否固定 */
  fixed?: FixedType;
  /** 列对齐方式 */
  align?: Align;
  /** 排序函数，设为 true 时仅显示排序图标不实际排序 */
  sorter?: boolean | ((a: T, b: T, sortOrder: ActiveSortOrder) => number);
  /** 排序顺序（受控） */
  sortOrder?: SortOrder;
  /** 默认排序顺序 */
  defaultSortOrder?: ActiveSortOrder;
  /** 支持的排序方式 */
  sortDirections?: ActiveSortOrder[];
  /** 表头筛选菜单项 */
  filters?: FilterItem[];
  /** 筛选是否多选 */
  filterMultiple?: boolean;
  /** 筛选后的数据（受控） */
  filteredValue?: Key[];
  /** 默认筛选值 */
  defaultFilteredValue?: Key[];
  /** 本地过滤函数 */
  onFilter?: (value: Key, record: T) => boolean;
  /** 自定义筛选下拉框 */
  filterDropdown?: ComponentLike | ((props: FilterDropdownProps<T>) => RenderResult);
  /** 筛选下拉是否可见（受控） */
  filterDropdownVisible?: boolean;
  /** 筛选下拉显隐变化回调 */
  onFilterDropdownVisibleChange?: (visible: boolean) => void;
  /** 筛选图标 */
  filterIcon?: ComponentLike | ((props: { filtered: boolean; column: ColumnType<T> }) => RenderResult);
  /** 显式控制筛选图标激活状态 */
  filtered?: boolean;
  /** 自定义渲染函数（统一签名，单对象参数） */
  render?: (props: CellRenderProps<T>) => RenderResult;
  /** antd-vue 1.x 兼容字段，由迁移兼容层转调为 render */
  customRender?: (props: LegacyCellRenderProps<T>) => RenderResult;
  /** antd-vue 1.x 普通列插槽映射，title 指向列标题插槽名 */
  slots?: ColumnSlots;
  /** antd-vue 1.x 作用域列插槽映射，customRender 指向单元格插槽名 */
  scopedSlots?: ColumnScopedSlots;
}

// ============================================================
// RowSelection 行选择类型
// ============================================================

export interface RowSelection<T = Record<string, any>> {
  /** 选择类型 */
  type?: SelectionType;
  /** 选中的行 key 数组（受控） */
  selectedRowKeys?: Key[];
  /** 选中行变化回调 */
  onChange?: (selectedRowKeys: Key[], selectedRows: T[]) => void;
  /** 用户手动选择/取消某行回调 */
  onSelect?: (record: T, selected: boolean, selectedRows: T[], nativeEvent: Event) => void;
  /** 用户手动全选/取消全选回调 */
  onSelectAll?: (selected: boolean, selectedRows: T[], changeRows: T[]) => void;
  /** 选择列宽度 */
  columnWidth?: number;
  /** 选择列是否固定 */
  fixed?: boolean;
  /** Checkbox 属性配置 */
  getCheckboxProps?: (record: T) => { disabled?: boolean; [key: string]: unknown };
}

// ============================================================
// Pagination 分页类型
// ============================================================

export interface PaginationProps {
  /** 当前页数（受控） */
  current?: number;
  /** 每页条数 */
  pageSize?: number;
  /** 数据总数 */
  total?: number;
  /** 分页模式：client（前端分页）/ server（后端分页），未设置时兼容推断 */
  mode?: 'client' | 'server';
  /** 是否显示每页条数选择器 */
  showSizeChanger?: boolean;
  /** 是否可以快速跳转至某页 */
  showQuickJumper?: boolean;
  /** 每页条数可选列表 */
  pageSizeOptions?: string[];
  /** 显示总数 */
  showTotal?: (total: number, range: [number, number]) => string;
  /** 页码变化回调 */
  onChange?: (page: number, pageSize: number) => void;
  /** 每页条数变化回调 */
  onShowSizeChange?: (current: number, size: number) => void;
  /** 只有一页时是否隐藏 */
  hideOnSinglePage?: boolean;
  /** 分页位置 */
  position?:
    | 'topRight'
    | 'topLeft'
    | 'bottomRight'
    | 'bottomLeft'
    | Array<'topRight' | 'topLeft' | 'bottomRight' | 'bottomLeft'>;
}

// ============================================================
// Scroll 滚动类型
// ============================================================

export interface ScrollConfig {
  /** 横向滚动宽度，设为数字或 true 开启横向滚动 */
  x?: number | string | true;
  /** 纵向滚动高度，设为数字开启纵向滚动，同时作为虚拟滚动容器高度 */
  y?: number;
}

// ============================================================
// Summary 总计行类型
// ============================================================

/**
 * 总计行配置：
 * - 对象形式：按列 key/dataIndex 映射值
 * - 函数形式：(currentDataSource) => 值对象 | VNode（跨列内容）
 */
export interface SummaryContext<T = Record<string, any>> {
  dataSource: T[];
  columns: ColumnType<T>[];
  total: number;
  currentPage: number;
  pageSize: number;
  selectedRowKeys: Key[];
  selectedRows: T[];
}

export type SummaryValueMap = Record<string, any>;

export type SummaryConfig<T = Record<string, any>> =
  | SummaryValueMap
  | ((data: T[], context: SummaryContext<T>) => SummaryValueMap | RenderResult);

// ============================================================
// TableProps 组件属性类型
// ============================================================

export interface TableProps<T = Record<string, any>> {
  /** 数据数组 */
  dataSource?: T[];
  /** 表格列的配置描述 */
  columns?: ColumnType<T>[];
  /** 行的 key */
  rowKey?: string | ((record: T, index: number) => Key);
  /** 行选择配置 */
  rowSelection?: RowSelection<T>;
  /** 分页配置，设为 false 关闭分页 */
  pagination?: PaginationProps | false | null;
  /** 表格滚动配置 */
  scroll?: ScrollConfig;
  /** 行高，虚拟滚动的必要条件（固定行高） */
  rowHeight?: number;
  /** 显式开启虚拟滚动，需同时设置 rowHeight 和 scroll.y */
  virtual?: boolean;
  /** 数据不可变模式，业务侧在数据进入 Vue 响应式系统前 Object.freeze */
  immutableData?: boolean;
  /** 本地化配置 */
  locale?: { emptyText?: string };
  /** 是否展示边框 */
  bordered?: boolean;
  /** 表格大小 */
  size?: TableSize;
  /** 是否显示表头 */
  showHeader?: boolean;
  /** 支持的排序方式（全局） */
  sortDirections?: ActiveSortOrder[];
  /** 树形数据子节点字段名 */
  childrenColumnName?: string;
  /** 树形数据缩进大小 */
  indentSize?: number;
  /** 初始展开所有行（树形/展开行） */
  defaultExpandAllRows?: boolean;
  /** 默认展开的行 */
  defaultExpandedRowKeys?: Key[];
  /** 展开的行（受控） */
  expandedRowKeys?: Key[];
  /** 通过点击行展开子表格 */
  expandRowByClick?: boolean;
  /** 展开图标所在列索引 */
  expandIconColumnIndex?: number;
  /** 自定义展开图标 */
  expandIcon?: (props: {
    prefixCls: string;
    expanded: boolean;
    expandable: boolean;
    needIndentSpaced: boolean;
    record: T;
    onExpand(record: T, event?: Event): void;
  }) => RenderResult;
  /** 自定义展开行内容 */
  expandedRowRender?: (record: T, index: number) => any;
  /** 是否显示总计行 */
  showSummary?: boolean;
  /** 总计行渲染函数或值对象 */
  summary?: SummaryConfig<T>;
}

// ============================================================
// 滚动相关类型
// ============================================================

/** scrollTo 方法参数 */
export interface ScrollToOptions {
  /** 纵向滚动位置 */
  top?: number;
  /** 横向滚动位置 */
  left?: number;
  /** 滚动到指定行 key（按当前页排序/筛选后的行索引定位） */
  key?: Key;
  /** 滚动行为：auto 瞬间跳转，smooth 平滑滚动 */
  behavior?: ScrollBehavior;
}

/** getScroll 方法返回值 */
export interface ScrollPosition {
  /** 纵向滚动位置 */
  top: number;
  /** 横向滚动位置 */
  left: number;
}

// ============================================================
// 事件相关类型
// ============================================================

/** change 事件 extra 参数 */
export interface ChangeExtra<T = Record<string, any>> {
  /** 触发动作类型 */
  action: 'paginate' | 'sort' | 'filter';
  /** 当前数据源（排序+筛选后） */
  currentDataSource: T[];
}

/** change 事件 sorter 参数 */
export interface SorterResult<T = Record<string, any>> {
  /** 排序字段 */
  field?: string;
  /** 列 key */
  columnKey?: string;
  /** 排序方向 */
  order?: SortOrder;
  /** 排序列对象 */
  column?: ColumnType<T>;
}

/** change 事件 filters 参数 */
export type FiltersRecord = Record<string, Key[]>;

// ============================================================
// TableInstance 实例方法类型
// ============================================================

export interface TableInstance<T = Record<string, any>> {
  /** 获取当前页渲染数据（排序/筛选/分页后） */
  getPageData(): T[];
  /** 获取筛选+排序后的全量数据（未分页） */
  getFilteredData(): T[];
  /** 获取当前选中行数据 */
  getSelectedRows(): T[];
  /** 程序化设置选中行 */
  setSelectedRowKeys(keys: Key[]): void;
  /** 清空选中状态 */
  clearSelected(): void;
  /** 程序化设置展开行 */
  setExpandedRowKeys(keys: Key[]): void;
  /** 切换某行展开状态（不传 expanded 则切换） */
  toggleRowExpanded(key: Key, expanded?: boolean): void;
  /** 展开所有树形行 */
  expandAll(): void;
  /** 收起所有树形行 */
  collapseAll(): void;
  /** 程序化滚动到指定位置 */
  scrollTo(options: ScrollToOptions): void;
  /** 获取当前滚动位置 */
  getScroll(): ScrollPosition;
  /** 让表格滚动容器获得焦点 */
  focus(): void;
}

// ============================================================
// 组件类型（用于 ref 类型标注）
// ============================================================

/**
 * BoostTable 组件 props 类型别名。
 * 业务侧定义配置对象时可使用：`const props = {} as BoostTableProps<UserRecord>`
 */
export type BoostTableProps<T = Record<string, any>> = TableProps<T>;

/**
 * BoostTable 组件实例类型，包含 props 与所有实例方法。
 * 使用方式：`const table = this.$refs.tableRef as BoostTableComponent`
 */
export type BoostTableComponent<T = Record<string, any>> = Vue & TableProps<T> & TableInstance<T>;

/**
 * BoostTable 组件
 *
 * 使用方式：
 * - 局部注册：`components: { BoostTable }`
 * - 全局注册：`Vue.use(BoostTable)`
 */
declare const BoostTable: VueConstructor<BoostTableComponent> & {
  /** Vue.use(BoostTable) 全局注册，可通过 <boost-table> 使用 */
  install(Vue: VueConstructor<Vue>): void;
};

export default BoostTable;

// ============================================================
// 全局组件类型声明（Vue 2.7 + Volar/vue-tsc 模板属性提示）
// ============================================================
// 声明后，业务项目模板中 <boost-table :columns="..."> 可获得
// props 补全与类型校验（需业务项目使用 Vue 2.7 + Volar）。

declare module 'vue' {
  export interface GlobalComponents {
    BoostTable: typeof BoostTable;
  }
}

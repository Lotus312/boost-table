/**
 * boost-table 常量定义
 *
 * 统一管理组件中使用的魔数和层级常量，避免重复定义
 */

// ==================== 尺寸常量 ====================
// 表头高度（按尺寸）
export const HEADER_HEIGHTS = {
  small: 32,
  middle: 40,
  large: 48,
};

// 默认行高（用于虚拟滚动overscan计算参考）
export const DEFAULT_ROW_HEIGHTS = {
  small: 36,
  middle: 44,
  large: 52,
};

// 选择列默认宽度
export const DEFAULT_SELECTION_WIDTH = 48;

// 虚拟滚动overscan行数
export const VIRTUAL_OVERSCAN = 5;

// 自定义滚动条尺寸
export const SCROLLBAR_SIZE = 4;

// 单元格水平内边距
export const CELL_PADDING_X = 16;

// ==================== Z-Index 层级 ====================
// 层级规则：
// - 普通单元格: 0 (默认)
// - 固定单元格: 3
// - 普通表头: 5
// - 固定列表头: 7
// - 虚拟表头: 10
// - 纵向滚动条: 20
// - 横向滚动条: 21
export const Z_INDEX = {
  CELL: 0,
  FIXED_CELL: 3,
  HEADER: 5,
  FIXED_HEADER: 7,
  VIRTUAL_HEADER: 10,
  VERTICAL_SCROLLBAR: 20,
  HORIZONTAL_SCROLLBAR: 21,
};

// ==================== 排序默认值 ====================
export const DEFAULT_SORT_DIRECTIONS = ['descend', 'ascend'];

// ==================== 树结构默认值 ====================
export const DEFAULT_CHILDREN_COLUMN_NAME = 'children';
export const DEFAULT_INDENT_SIZE = 20;

// ==================== 空数据提示 ====================
export const DEFAULT_EMPTY_TEXT = '暂无数据';

// ==================== 分页配置 ====================
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_VISIBLE_PAGES = 7;

# BoostTable API 参考

本文档只描述当前代码已经实现并通过测试的 API。完整 TypeScript 声明位于 [`src/types/boost-table.d.ts`](../src/types/boost-table.d.ts)。

## Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---:|---|
| `columns` | `ColumnType[]` | `[]` | 列配置 |
| `dataSource` | `Object[]` | `[]` | 数据源 |
| `rowKey` | `string \| (record, index) => Key` | `'key'` | 行唯一标识 |
| `showHeader` | `boolean` | `true` | 是否显示表头 |
| `bordered` | `boolean` | `false` | 是否显示边框 |
| `size` | `'small' \| 'middle' \| 'large'` | `'small'` | 表格尺寸 |
| `virtual` | `boolean` | `false` | 显式开启虚拟滚动 |
| `rowHeight` | `number` | `0` | 虚拟滚动固定行高 |
| `immutableData` | `boolean` | `false` | 声明数据由业务按不可变方式管理；组件不执行 freeze |
| `scroll` | `ScrollConfig` | `{}` | 横纵向滚动配置 |
| `locale` | `{ emptyText?: string }` | `{}` | 空状态文案 |
| `rowSelection` | `RowSelection \| null` | `null` | 行选择配置 |
| `pagination` | `PaginationProps \| false \| null` | `null` | 分页配置；`false` 关闭 |
| `sortDirections` | `Array<'ascend' \| 'descend'>` | `['ascend','descend']` | 全局排序循环 |
| `childrenColumnName` | `string` | `'children'` | 树形子节点字段 |
| `indentSize` | `number` | `20` | 每级缩进像素 |
| `defaultExpandAllRows` | `boolean` | `false` | 初始展开全部树节点 |
| `defaultExpandedRowKeys` | `Key[]` | `[]` | 非受控默认展开 key |
| `expandedRowKeys` | `Key[]` | `undefined` | 受控展开 key |
| `expandRowByClick` | `boolean` | `false` | 点击行切换展开 |
| `expandIconColumnIndex` | `number` | 自动计算 | 展开图标列索引 |
| `expandIcon` | `Function \| null` | `null` | 自定义展开图标 |
| `expandedRowRender` | `(record, index) => RenderResult` | `null` | 自定义展开行 |
| `showSummary` | `boolean` | `false` | 显式显示空 Summary 行 |
| `summary` | `SummaryConfig \| null` | `null` | Summary 值对象或函数 |

## ColumnType

| 字段 | 类型 | 说明 |
|---|---|---|
| `title` | `string \| number \| VNode \| VNode[] \| Function` | 列标题 |
| `dataIndex` | `string` | record 字段名；当前不支持路径数组 |
| `key` | `string` | 列唯一标识，默认回退到 `dataIndex` |
| `width` | `number \| string` | 列宽；虚拟模式必须设置 |
| `fixed` | `boolean \| 'left' \| 'right'` | 固定列 |
| `align` | `'left' \| 'center' \| 'right'` | 内容对齐 |
| `sorter` | `boolean \| (a, b, order) => number` | 本地排序函数；`true` 只显示排序入口 |
| `sortOrder` | `'ascend' \| 'descend' \| null` | 受控排序状态 |
| `defaultSortOrder` | `'ascend' \| 'descend'` | 默认排序状态 |
| `sortDirections` | `Array<'ascend' \| 'descend'>` | 列级排序循环 |
| `filters` | `FilterItem[]` | 筛选项，支持嵌套 children |
| `filterMultiple` | `boolean` | 是否多选，默认 `true` |
| `filteredValue` | `Key[]` | 受控筛选值 |
| `defaultFilteredValue` | `Key[]` | 默认筛选值 |
| `onFilter` | `(value, record) => boolean` | 本地筛选函数 |
| `filterDropdown` | `VNode \| Component \| Function` | 自定义筛选内容 |
| `filterDropdownVisible` | `boolean` | 受控筛选面板显隐 |
| `onFilterDropdownVisibleChange` | `(visible) => void` | 显隐变化回调 |
| `filterIcon` | `VNode \| Component \| Function` | 自定义筛选图标 |
| `filtered` | `boolean` | 显式控制筛选激活态 |
| `render` | `({ text, record, index, column, h }) => RenderResult` | 原生单元格渲染 |
| `customRender` | `({ text, record, index, column }) => RenderResult` | antd-vue 1.x 兼容字段 |
| `slots.title` | `string` | antd-vue 1.x 普通表头插槽名，支持 VNode/VNode[] |
| `scopedSlots.customRender` | `string` | antd-vue 1.x 作用域单元格插槽名 |
| `slots.customRender` | `string` | BoostTable 早期迁移配置的保留兼容映射 |

当前未实现 `ellipsis`、`className`、`colSpan`、`rowSpan`、`responsive` 等列能力。

## RowSelection

| 字段 | 类型 | 说明 |
|---|---|---|
| `type` | `'checkbox' \| 'radio'` | 默认 `checkbox` |
| `selectedRowKeys` | `Key[]` | 传入即进入受控模式 |
| `onChange` | `(keys, rows) => void` | 选择变化 |
| `onSelect` | `(record, selected, rows, event) => void` | 单行选择 |
| `onSelectAll` | `(selected, rows, changeRows) => void` | 当前页全选/取消 |
| `columnWidth` | `number` | 选择列宽，默认 48 |
| `fixed` | `boolean` | 选择列是否固定在左侧 |
| `getCheckboxProps` | `(record) => { disabled?: boolean }` | 行级禁用配置 |

全选范围是当前页可选行。server 分页下，组件只能从当前页 `dataSource` 生成 `selectedRows`；跨页 key 会保留，但缺失 record 不会出现在 rows 中。

## PaginationProps

| 字段 | 类型 | 说明 |
|---|---|---|
| `mode` | `'client' \| 'server'` | 显式分页模式；未设置时兼容推断 |
| `current` | `number` | 当前页 |
| `pageSize` | `number` | 每页条数，默认 10 |
| `total` | `number` | server 总数或展示总数 |
| `showSizeChanger` | `boolean` | 每页条数选择器 |
| `showQuickJumper` | `boolean` | 快速跳页 |
| `pageSizeOptions` | `string[]` | 可选 pageSize |
| `showTotal` | `(total, range) => string` | 总数文案 |
| `onChange` | `(page, pageSize) => void` | 页码变化 |
| `onShowSizeChange` | `(current, size) => void` | pageSize 变化 |
| `hideOnSinglePage` | `boolean` | 单页隐藏 |
| `position` | `string \| string[]` | `topLeft/topRight/bottomLeft/bottomRight` |

client 模式对排序、筛选后的全量数据切片；server 模式不执行本地排序、筛选或分页切片。

## ScrollConfig

| 字段 | 类型 | 说明 |
|---|---|---|
| `x` | `number \| string \| true` | 横向宽度配置 |
| `y` | `number` | 虚拟滚动视口高度 |

## Summary

`summary` 支持两种形态：

```js
// 按 column.key/dataIndex 对齐
summary: { name: '合计', amount: 12000 }

// 返回值对象或 VNode/字符串跨列内容
summary: (data, context) => ({
  name: `已选 ${context.selectedRowKeys.length} 笔`,
  amount: data.reduce((sum, row) => sum + row.amount, 0),
})
```

`context` 包含：

```text
dataSource, columns, total, currentPage, pageSize,
selectedRowKeys, selectedRows
```

普通模式渲染为同一 table 内的 `<tfoot>`；虚拟模式渲染为滚动容器内独立 Summary Grid。

## Slots

| 插槽 | 参数 | 说明 |
|---|---|---|
| `bodyCell` | `{ text, record, index, column }` | 接管所有单元格渲染 |
| `summary` | `{ column, columnIndex, text, dataSource, selectedRowKeys, ... }` | 按 Summary 单元格渲染，优先于 `summary` Prop |

`bodyCell` 是整表级插槽。只定制部分列时必须返回其他列的原始内容：

```vue
<template #bodyCell="{ text, record, column }">
  <span v-if="column.dataIndex === 'status'">{{ record.statusLabel }}</span>
  <template v-else>{{ text }}</template>
</template>
```

当前没有 `headerCell`、`emptyText`、`footer` 插槽；空状态请使用 `locale.emptyText`。

## Events

| 事件 | 参数 | 说明 |
|---|---|---|
| `change` | `(pagination, filters, sorter, extra)` | 分页、排序、筛选统一事件 |
| `expand` | `(expanded, record)` | 展开状态变化 |
| `expanded-rows-change` | `(keys)` | antd-vue 兼容事件 |
| `expandedRowsChange` | `(keys)` | 保留的 camelCase 别名 |
| `update:expandedRowKeys` | `(keys)` | 受控展开更新 |
| `update:selectedRowKeys` | `(keys)` | 受控选择更新 |
| `update:current` | `(page)` | 页码更新 |
| `update:pageSize` | `(size)` | pageSize 更新 |

`extra.action` 为 `paginate`、`sort` 或 `filter`，`extra.currentDataSource` 为当前排序、筛选状态下的未分页数据。

## Methods

通过组件 `ref` 调用：

| 方法 | 参数 | 返回值 |
|---|---|---|
| `getPageData()` | - | 当前页排序、筛选后的数据 |
| `getFilteredData()` | - | 未分页的排序、筛选数据 |
| `getSelectedRows()` | - | 当前能回查到的已选 records |
| `setSelectedRowKeys(keys)` | `Key[]` | `void` |
| `clearSelected()` | - | `void` |
| `setExpandedRowKeys(keys)` | `Key[]` | `void` |
| `toggleRowExpanded(key, expanded?)` | `Key, boolean?` | `void` |
| `expandAll()` | - | `void` |
| `collapseAll()` | - | `void` |
| `scrollTo(options)` | `{ top?, left?, key?, behavior? }` | `void` |
| `getScroll()` | - | `{ top, left }` |
| `focus()` | - | `void` |

`scrollTo/getScroll/focus` 操作虚拟模式的滚动容器；普通模式没有该容器，因此滚动方法为 no-op，`getScroll()` 返回 `{ top: 0, left: 0 }`。

## 虚拟模式约束

- 必须同时满足 `virtual=true`、`rowHeight>0`、`scroll.y>0`
- 所有列必须设置 `width`，否则开发环境警告并降级
- 树形数据和 `expandedRowRender` 会自动降级为普通模式
- 不支持动态行高、rowSpan、跨虚拟窗口合并
- `immutableData=true` 不会执行 freeze；业务应在数据进入 Vue 响应式系统前冻结数组及 records

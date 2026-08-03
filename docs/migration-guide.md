# 迁移指南：antd-vue 1.x `a-table` → `boost-table`

本文档按当前代码已经实现的兼容范围说明迁移方式。BoostTable 目前是仓库内组件，尚未建立 npm 运行时发布入口；接入时应从项目源码引入组件和样式。

```js
import BoostTable from '@/components/BoostTable/BoostTable.vue';
import '@/styles/boost-table.scss';
```

## 兼容性分级

| 级别 | 含义 | 迁移动作 |
|---|---|---|
| A 级 | 名称和核心语义已兼容 | 替换组件标签后验证 |
| B 级 | 有兼容层或替代方案，但存在语法、参数或样式差异 | 按本指南改造并回归 |
| C 级 | 当前未实现 | 保留旧组件或在业务侧实现 |

兼容分级不等于无需测试。分页模式、选择态、展开受控状态和服务端数据流仍需按业务场景回归。

## A 级：标签替换后可迁移

当前直接支持以下公开 API：

| 类型 | 已支持项 |
|---|---|
| Props | `columns`、`data-source`、`row-key`、`show-header`、`bordered`、`size`、`row-selection`、`pagination`、`scroll` |
| 树形/展开 Props | `children-column-name`、`indent-size`、`default-expand-all-rows`、`default-expanded-row-keys`、`expanded-row-keys`、`expand-row-by-click`、`expand-icon-column-index`、`expand-icon`、`expanded-row-render` |
| Events | `change`、`expand`、`expanded-rows-change` |
| Column | `title`、`dataIndex`、`key`、`width`、`fixed`、`align`、`sorter`、`sortOrder`、`defaultSortOrder`、`sortDirections`、`filters`、`filterMultiple`、`filteredValue`、`defaultFilteredValue`、`onFilter` |

基础替换：

```diff
- <a-table :columns="columns" :data-source="rows" @change="handleChange" />
+ <boost-table :columns="columns" :data-source="rows" @change="handleChange" />
```

注意：

- 推荐显式设置 `pagination.mode: 'client' | 'server'`。未设置时虽然保留兼容推断，但不应让数据语义长期依赖推断。
- `expanded-row-keys` 和 `rowSelection.selectedRowKeys` 传入后是受控状态；业务必须接收更新并回写。
- `scroll.y` 本身不会开启虚拟滚动。虚拟模式还需 `virtual=true`、正数 `rowHeight`，且每列均有 `width`。

## B 级：单元格渲染兼容

### `customRender`

兼容层支持列上的 `customRender`，并把它规范化为组件内部的单对象参数：

```js
{
  dataIndex: 'amount',
  customRender: ({ text, record, index, column }) => `¥${text}`,
}
```

渲染优先级为：

```text
bodyCell 插槽 > column.render > column.customRender
> column.scopedSlots.customRender > column.slots.customRender
```

兼容层会创建规范化后的列对象，不会修改传入的原始 `columns`。

> 如果旧项目仍使用 `(text, record, index)` 三个位置参数，应手动改成对象解构参数；当前兼容契约不是三参数调用。

### `column.scopedSlots.customRender` + `column.slots.title`

0.1.2 起可以保留 antd-vue 1.x 标准列配置：

```js
{
  dataIndex: 'recAccountName',
  title: '收款户名',
  slots: { title: 'recAccountName' },
  scopedSlots: { customRender: 'recAccountName' },
  width: 180,
}
```

`slots.title` 会以 VNode 方式渲染表头，不再经过模板字符串化；
`scopedSlots.customRender` 对应插槽接收统一对象参数：

```vue
<boost-table :columns="columns" :data-source="rows">
  <template #recAccountName="scope">
    <strong v-if="scope.title !== undefined">* {{ scope.title }}</strong>
    <a v-else>{{ scope.text }}</a>
  </template>
</boost-table>
```

表头作用域为 `{ title, column }`，单元格作用域为
`{ text, record, index, column }`。两项配置可指向同一插槽名，也可使用不同插槽。

### VNode 空状态

0.1.3 起，`emptyText` 和 `locale.emptyText` 可以直接接收文本、返回
VNode 的函数或旧项目传入的 Vue 组件实例：

```js
{
  locale: {
    emptyText: h => h('span', { class: 'custom-empty' }, '暂无数据'),
  },
}
```

这类内容会通过 VNode 渲染器输出，不会进入 Vue 2 的模板
`JSON.stringify`。因此也兼容接口请求前先渲染空表格的异步数据场景。

### `column.slots.customRender`

BoostTable 0.1.0/0.1.1 文档中的早期映射写法仍然可用：

```js
{
  dataIndex: 'status',
  slots: { customRender: 'statusSlot' },
}
```

新增列建议使用 antd-vue 1.x 标准的 `scopedSlots.customRender`。

如果需要逐步迁移到 BoostTable 的统一插槽，仍可使用：

```vue
<template #bodyCell="{ text, record, column }">
  <span v-if="column.dataIndex === 'status'" :class="`status-${record.status}`">
    {{ text }}
  </span>
  <template v-else>{{ text }}</template>
</template>
```

## B 级：样式与主题迁移

BoostTable 有普通 `<table>` 与虚拟 CSS Grid 两套 DOM，不能把 `.ant-table-*` 机械地一对一替换。

| 场景 | 可用结构类 |
|---|---|
| 组件根节点 | `.boost-table` |
| 普通模式表格 | `.boost-table-content`、`.boost-table-th`、`.boost-table-td`、`.boost-table-row` |
| 虚拟模式表头 | `.boost-table-header`、`.boost-table-header__cell` |
| 虚拟模式表体 | `.boost-table-row--virtual`、`.boost-table-row__cell` |
| 固定列 | `.boost-table-cell--fixed-left`、`.boost-table-cell--fixed-right` |
| Summary | `.boost-table-summary`、`.boost-table-summary__cell` |

例如，旧样式：

```scss
.account-table .ant-table-tbody > tr > td {
  color: #242933;
}
```

若普通与虚拟模式都要生效，应分别覆盖：

```scss
.account-table {
  .boost-table-td,
  .boost-table-row__cell {
    color: #242933;
  }
}
```

运行时主题使用 `.boost-table` 上的 CSS 自定义属性：

```scss
.account-table.boost-table {
  --boost-brand-color: #1677ff;
  --boost-bg-grey-color: #f5f7fa;
  --boost-text-main-color: #242933;
  --boost-border-color: #e5e6eb;
}
```

源码构建阶段也可在加载 `src/styles/boost-table.scss` 前覆盖其中以 `!default` 声明的 `$boost-*` Sass 变量。项目不存在 `@boost-table-*` Less 变量，旧 `@ant-*` 变量需要逐项映射，不能全局替换前缀。

## C 级：当前未实现

以下能力不能按 A 级迁移：

| 未实现项 | 建议 |
|---|---|
| `loading` | 业务侧在表格外包裹加载态 |
| `sticky` | 固定表头场景评估 `scroll.y`；两者语义并不完全相同 |
| `rowClassName` | 保留旧组件或等待能力补齐 |
| `customRow` / `customHeaderRow` | 保留旧组件或在外层实现交互 |
| `components` | 不支持替换内部渲染器 |
| Column `ellipsis` / `className` / `rowSpan` / `colSpan` / `responsive` | 不要只替换标签；需单独设计替代方案 |
| `headerCell` / `emptyText` / `footer` 插槽 | 空状态改用 `locale.emptyText`；其余保留旧实现 |
| antd-vue `vc-table` 私有 API | 改用 BoostTable 公开 API |

筛选列支持当前 API 文档列出的 `filterDropdown`、`filterDropdownVisible`、`filterIcon` 等字段，但不支持把 antd-vue 的 `customFilterDropdown` 当作同名能力直接迁移。BoostTable 也没有表级 `getPopupContainer` Prop；当前筛选面板在组件结构内渲染，不走外部 portal。

## qiankun 接入注意事项

- 样式应由子应用入口或业务页面显式引入，确保随子应用生命周期加载。
- 不需要、也不能给 BoostTable 配置 `getPopupContainer`。
- 在独立运行和 qiankun ProxySandbox 中分别回归固定列、滚动、筛选面板及页签隐藏恢复。
- 如果宿主样式会影响 `table`、`button`、`input` 等标签，使用业务容器限制覆盖范围。

## 大数据迁移

开启虚拟模式：

```vue
<boost-table
  :columns="columnsWithWidth"
  :data-source="rows"
  row-key="id"
  :virtual="true"
  :row-height="40"
  :scroll="{ x: 1200, y: 400 }"
  :pagination="false"
  :immutable-data="true"
/>
```

`immutableData` 只是契约标记，组件不会替业务冻结数据。若采用不可变数据模式，应在数据进入 Vue 2 响应式系统前冻结数组和记录：

```js
const rows = Object.freeze(
  rawRows.map(record => Object.freeze({ ...record })),
);
```

不要引用未经同环境、同数据规模验证的固定性能提升百分比。当前仓库实测数据见阶段 1 性能报告。

## 迁移检查清单

- [ ] 统计所有 `a-table` 使用点及其 Props、Events、Slots、列字段和样式覆盖
- [ ] 识别 C 级能力，决定保留旧组件还是先补能力
- [ ] 建立 BoostTable 的仓库内引入路径与样式入口
- [ ] 替换基础标签并显式设置分页模式
- [ ] 把三参数 `customRender` 改为对象参数
- [ ] 复核 `column.slots.customRender`，必要时迁移为带回退的 `bodyCell`
- [ ] 按普通/虚拟两套 DOM 重写业务样式
- [ ] 逐项迁移主题变量，不做 Less 前缀批量替换
- [ ] 回归分页、排序、筛选、选择、树形、展开和 Summary
- [ ] 受控状态验证 Prop 回写
- [ ] 大数据场景验证列宽、固定行高和业务侧冻结时机
- [ ] 独立环境和 qiankun 环境分别验证

## 常见问题

### `customRender` 不生效

先检查是否同时提供了 `bodyCell` 或 `render`；高优先级渲染方式会覆盖 `customRender`。再确认函数使用对象参数，而不是旧的三个位置参数。

### 迁移后部分列为空

全局 `bodyCell` 接管了所有列。给非目标列补上 `<template v-else>{{ text }}</template>`。

### 虚拟模式没有开启

确认 `virtual=true`、`rowHeight>0`、`scroll.y>0`，并为每个数据列设置 `width`。树形数据和 `expandedRowRender` 会触发普通模式降级。

### qiankun 中样式异常

确认子应用已引入 `boost-table.scss`，并排查宿主的全局标签选择器。当前组件没有 `getPopupContainer` 配置项。

### `immutableData=true` 后仍然卡顿

该 Prop 不会自动执行 `Object.freeze`。检查数据是否在进入 Vue 响应式系统前已冻结数组和每条 record，并使用阶段 1 性能脚本在目标浏览器重新测量。

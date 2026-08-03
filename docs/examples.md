# BoostTable 使用示例

仓库内示例统一使用：

```js
import BoostTable from '@/components/BoostTable/BoostTable.vue';
import '@/styles/boost-table.scss';
```

完整可运行页面见 [`BoostTableDemo.vue`](../src/components/BoostTableDemo.vue)。执行 `npm run dev` 后访问 `/?demo=features`。

## 基础表格与 client 分页

```vue
<boost-table
  :columns="columns"
  :data-source="data"
  :pagination="{ mode: 'client', current, pageSize: 20 }"
  @update:current="current = $event"
/>
```

## 受控选择

```vue
<boost-table
  :columns="columns"
  :data-source="data"
  :row-selection="rowSelection"
  @update:selectedRowKeys="selectedKeys = $event"
/>
```

```js
computed: {
  rowSelection() {
    return {
      type: 'checkbox',
      selectedRowKeys: this.selectedKeys,
      getCheckboxProps: record => ({ disabled: record.locked }),
      onChange: (keys, rows) => {
        this.selectedKeys = keys;
        this.selectedRows = rows;
      },
    };
  },
}
```

## server 分页

```vue
<boost-table
  :columns="columns"
  :data-source="currentPageRows"
  :pagination="{
    mode: 'server',
    current,
    pageSize,
    total,
  }"
  @change="handleTableChange"
/>
```

```js
methods: {
  handleTableChange(pagination, filters, sorter, extra) {
    this.fetchPage({
      page: pagination.current,
      pageSize: pagination.pageSize,
      filters,
      order: sorter.order,
      field: sorter.field,
    });
  },
}
```

server 模式不会在前端再次排序、筛选或切片。跨页选择的 key 可保留，但 `selectedRows` 只能包含当前页存在的 records。

## 虚拟滚动、固定列与冻结数据

```vue
<boost-table
  ref="tableRef"
  :columns="columns"
  :data-source="rows"
  row-key="id"
  :virtual="true"
  :row-height="40"
  :scroll="{ x: 1000, y: 400 }"
  :pagination="false"
  :immutable-data="true"
/>
```

```js
const freezeRows = list =>
  Object.freeze(list.map(record => Object.freeze({ ...record })));

export default {
  data() {
    return {
      columns: [
        { title: '账户', dataIndex: 'name', width: 180, fixed: 'left' },
        { title: '金额', dataIndex: 'amount', width: 160, align: 'right' },
        { title: '状态', dataIndex: 'status', width: 120 },
        { title: '操作', dataIndex: 'action', width: 120, fixed: 'right' },
      ],
      rows: freezeRows(loadRows()),
    };
  },
};
```

## 树形数据与受控展开

```vue
<boost-table
  :columns="columns"
  :data-source="treeData"
  row-key="id"
  children-column-name="children"
  :expanded-row-keys="expandedKeys"
  @update:expandedRowKeys="expandedKeys = $event"
  @expanded-rows-change="handleExpandedChange"
/>
```

树形数据与虚拟滚动互斥。

## 局部自定义单元格

```vue
<boost-table :columns="columns" :data-source="data">
  <template #bodyCell="{ text, record, column }">
    <span v-if="column.dataIndex === 'status'" :class="`status-${record.status}`">
      {{ text }}
    </span>
    <template v-else>{{ text }}</template>
  </template>
</boost-table>
```

不要省略 `v-else` 回退，否则非目标列也会被全局插槽接管并渲染为空。

## antd-vue 1.x 列插槽原样兼容

```vue
<boost-table :columns="columns" :data-source="data">
  <template #recAccountName="scope">
    <strong v-if="scope.title !== undefined">* {{ scope.title }}</strong>
    <a v-else>{{ scope.text }}</a>
  </template>
</boost-table>
```

```js
columns: [{
  dataIndex: 'recAccountName',
  title: '收款户名',
  slots: { title: 'recAccountName' },
  scopedSlots: { customRender: 'recAccountName' },
  width: 180,
}]
```

BoostTable 会把 `slots.title` 的 VNode 内容直接交给 Vue 渲染，并将
`scopedSlots.customRender` 作为单元格渲染函数。两项使用同一插槽名时，
可以通过 `scope.title !== undefined` 区分表头和单元格。

## Summary

```vue
<boost-table
  :columns="columns"
  :data-source="data"
  :summary="summary"
  :pagination="false"
/>
```

```js
computed: {
  summary() {
    return {
      name: '合计',
      amount: this.data.reduce((sum, row) => sum + row.amount, 0),
    };
  },
}
```

## 实例方法

```js
const table = this.$refs.tableRef;

table.scrollTo({ key: 'row-100', behavior: 'smooth' });
table.setSelectedRowKeys(['row-1', 'row-2']);
table.toggleRowExpanded('parent-1', true);

const { top, left } = table.getScroll();
const pageRows = table.getPageData();
const filteredRows = table.getFilteredData();
```

受控选择或展开模式下，set/toggle 方法只发布更新事件，最终状态仍由对应 Prop 决定。

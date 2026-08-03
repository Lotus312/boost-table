<template>
  <div class="demo-container">
    <h2>BoostTable 功能演示</h2>

    <div class="demo-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        :class="['demo-tab', { active: activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- 基础表格 + 分页 -->
    <div v-if="activeTab === 'basic'" class="demo-section">
      <h3>基础表格 + 分页</h3>
      <boost-table
        key="basic-table"
        :columns="basicColumns"
        :data-source="basicData"
        :pagination="basicPagination"
        @change="handleBasicChange"
      />
    </div>

    <!-- 虚拟滚动 + 固定列 + 行选择 -->
    <div v-if="activeTab === 'virtual'" class="demo-section">
      <h3>虚拟滚动 + 固定列 + 行选择（{{ virtualData.length }} 行）</h3>
      <boost-table
        key="virtual-table"
        ref="virtualTableRef"
        :columns="virtualColumns"
        :data-source="virtualData"
        :row-key="(record) => record.id"
        :row-selection="virtualSelection"
        :virtual="true"
        :row-height="40"
        :scroll="{ x: 1400, y: 400 }"
        :pagination="false"
        :immutable-data="true"
      />
      <div class="demo-actions">
        <button @click="scrollToTop">滚动到顶部</button>
        <button @click="scrollToBottom">滚动到底部</button>
        <button @click="clearSelection">清空选择</button>
        <span class="demo-info">已选 {{ virtualSelectedKeys.length }} 行</span>
      </div>
    </div>

    <!-- 树形表格 -->
    <div v-if="activeTab === 'tree'" class="demo-section">
      <h3>树形表格</h3>
      <boost-table
        key="tree-table"
        :columns="treeColumns"
        :data-source="treeData"
        :row-key="(record) => record.id"
        :default-expand-all-rows="true"
        children-column-name="children"
        :indent-size="24"
      />
    </div>

    <!-- 排序 + 筛选 + 自定义渲染 -->
    <div v-if="activeTab === 'sortFilter'" class="demo-section">
      <h3>排序 + 筛选 + 自定义渲染</h3>
      <boost-table
        key="sort-filter-table"
        :columns="sortFilterColumns"
        :data-source="sortFilterData"
        :row-key="(record) => record.id"
        @change="handleSortFilterChange"
      >
        <template #bodyCell="{ text, record, column }">
          <template v-if="column.dataIndex === 'status'">
            <span :class="['status-tag', `status-${record.statusValue}`]">{{ text }}</span>
          </template>
          <template v-else>{{ text }}</template>
        </template>
      </boost-table>
    </div>

    <!-- Summary 总计行 -->
    <div v-if="activeTab === 'summary'" class="demo-section">
      <h3>Summary 总计行</h3>
      <boost-table
        key="summary-table"
        :columns="summaryColumns"
        :data-source="summaryData"
        :row-key="(record) => record.id"
        :show-summary="true"
        :summary="summaryConfig"
        :pagination="false"
      />
    </div>
  </div>
</template>

<script>
import BoostTable from './BoostTable/BoostTable.vue';

export default {
  name: 'BoostTableDemo',
  components: { BoostTable },
  data() {
    return {
      activeTab: 'basic',
      tabs: [
        { key: 'basic', label: '基础表格' },
        { key: 'virtual', label: '虚拟滚动' },
        { key: 'tree', label: '树形表格' },
        { key: 'sortFilter', label: '排序筛选' },
        { key: 'summary', label: 'Summary' },
      ],
      // 基础表格
      basicColumns: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '类型', dataIndex: 'type', width: 120 },
        { title: '金额', dataIndex: 'amount', align: 'right', width: 150 },
        { title: '创建时间', dataIndex: 'createTime', width: 180 },
      ],
      basicData: Array.from({ length: 25 }, (_, i) => ({
        key: i,
        name: `项目 ${i + 1}`,
        type: ['收入', '支出', '转账'][i % 3],
        amount: Math.round(Math.random() * 100000),
        createTime: '2026-07-30',
      })),
      basicPagination: {
        current: 1,
        pageSize: 10,
        total: 25,
        showSizeChanger: true,
        showQuickJumper: true,
        showTotal: (total) => `共 ${total} 条`,
      },
      // 虚拟滚动
      virtualColumns: [
        { title: '名称', dataIndex: 'name', fixed: 'left', width: 180 },
        { title: '类型', dataIndex: 'type', width: 120 },
        { title: '金额', dataIndex: 'amount', align: 'right', width: 150 },
        { title: '状态', dataIndex: 'status', align: 'center', width: 100 },
        { title: '创建时间', dataIndex: 'createTime', width: 180 },
        { title: '操作', dataIndex: 'action', fixed: 'right', align: 'center', width: 120 },
      ],
      virtualData: Object.freeze(
        Array.from({ length: 10000 }, (_, i) => Object.freeze({
          id: i,
          name: `项目 ${i + 1}`,
          type: ['收入', '支出', '转账'][i % 3],
          amount: Math.round(Math.random() * 100000),
          status: ['启用', '停用'][i % 2],
          createTime: '2026-07-30',
        })),
      ),
      virtualSelectedKeys: [],
      // 树形表格
      treeColumns: [
        { title: '名称', dataIndex: 'name', width: 300 },
        { title: '数量', dataIndex: 'count', align: 'right', width: 120 },
        { title: '状态', dataIndex: 'status', align: 'center', width: 100 },
      ],
      treeData: [
        {
          id: '1',
          name: '父节点 1',
          count: 100,
          status: '启用',
          children: [
            { id: '1-1', name: '子节点 1-1', count: 40, status: '启用' },
            { id: '1-2', name: '子节点 1-2', count: 60, status: '停用' },
          ],
        },
        {
          id: '2',
          name: '父节点 2',
          count: 200,
          status: '启用',
          children: [
            { id: '2-1', name: '子节点 2-1', count: 80, status: '启用' },
          ],
        },
      ],
      // 排序 + 筛选
      sortFilterColumns: [
        {
          title: '名称',
          dataIndex: 'name',
          sorter: (a, b) => a.name.localeCompare(b.name),
        },
        {
          title: '金额',
          dataIndex: 'amount',
          align: 'right',
          sorter: (a, b) => a.amount - b.amount,
        },
        {
          title: '状态',
          dataIndex: 'status',
          align: 'center',
          filters: [
            { text: '启用', value: 'active' },
            { text: '停用', value: 'inactive' },
          ],
          onFilter: (value, record) => record.statusValue === value,
        },
      ],
      sortFilterData: [
        { id: 1, name: '项目 A', amount: 5000, status: '启用', statusValue: 'active' },
        { id: 2, name: '项目 B', amount: 12000, status: '停用', statusValue: 'inactive' },
        { id: 3, name: '项目 C', amount: 8000, status: '启用', statusValue: 'active' },
        { id: 4, name: '项目 D', amount: 3000, status: '停用', statusValue: 'inactive' },
      ],
      // Summary
      summaryColumns: [
        { title: '名称', dataIndex: 'name', width: 200 },
        { title: '数量', dataIndex: 'count', align: 'right', width: 120 },
        { title: '金额', dataIndex: 'amount', align: 'right', width: 150 },
      ],
      summaryData: [
        { id: 1, name: '项目 A', count: 10, amount: 5000 },
        { id: 2, name: '项目 B', count: 20, amount: 12000 },
        { id: 3, name: '项目 C', count: 15, amount: 8000 },
      ],
    };
  },
  computed: {
    virtualSelection() {
      return {
        type: 'checkbox',
        selectedRowKeys: this.virtualSelectedKeys,
        onChange: (keys) => {
          this.virtualSelectedKeys = keys;
        },
      };
    },
    summaryConfig() {
      return {
        name: '合计',
        count: this.summaryData.reduce((sum, item) => sum + item.count, 0),
        amount: this.summaryData.reduce((sum, item) => sum + item.amount, 0),
      };
    },
  },
  methods: {
    handleBasicChange(pagination) {
      this.basicPagination.current = pagination.current;
      this.basicPagination.pageSize = pagination.pageSize;
    },
    handleSortFilterChange(pagination, filters, sorter) {
      // 受控排序筛选回调
    },
    scrollToTop() {
      const ref = this.$refs.virtualTableRef;
      if (ref) ref.scrollTo({ top: 0, behavior: 'smooth' });
    },
    scrollToBottom() {
      const ref = this.$refs.virtualTableRef;
      if (ref) ref.scrollTo({ top: 999999, behavior: 'smooth' });
    },
    clearSelection() {
      const ref = this.$refs.virtualTableRef;
      if (ref) ref.clearSelected();
    },
  },
};
</script>

<style scoped>
.demo-container {
  padding: 24px;
}
.demo-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  border-bottom: 1px solid #e5e5e5;
  padding-bottom: 12px;
}
.demo-tab {
  padding: 6px 16px;
  border: 1px solid #d9d9d9;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}
.demo-tab.active {
  background: #165DFF;
  color: #fff;
  border-color: #165DFF;
}
.demo-section {
  margin-top: 16px;
}
.demo-section h3 {
  margin-bottom: 12px;
  font-size: 16px;
  color: #242933;
}
.demo-actions {
  margin-top: 12px;
  display: flex;
  gap: 8px;
  align-items: center;
}
.demo-actions button {
  padding: 4px 12px;
  border: 1px solid #d9d9d9;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}
.demo-actions button:hover {
  border-color: #165DFF;
  color: #165DFF;
}
.demo-info {
  margin-left: 12px;
  font-size: 13px;
  color: #666;
}
.status-tag {
  display: inline-block;
  padding: 0 8px;
  border-radius: 2px;
  font-size: 12px;
}
.status-active {
  background: #e6f7ff;
  color: #165DFF;
}
.status-inactive {
  background: #fff1f0;
  color: #f5222d;
}
</style>

<template>
  <main
    class="performance-harness"
    :data-embedded="embedded ? 'true' : 'false'"
    :data-scenario="scenario"
  >
    <header class="performance-harness__header">
      <div>
        <h1>BoostTable 性能门禁</h1>
        <p>普通表格 100 行、客户端分页与虚拟滚动 10,000 行的可重复验证。</p>
      </div>
      <button
        id="run-performance-gate"
        type="button"
        :disabled="running"
        @click="runGate"
      >
        {{ running ? '测试中…' : '运行全部门禁' }}
      </button>
    </header>

    <section class="performance-harness__status" aria-live="polite">
      <strong id="performance-status">{{ status }}</strong>
      <span>场景：{{ scenario }}</span>
    </section>

    <section v-show="tableVisible" ref="tableWrapper" class="performance-harness__table">
      <BoostTable
        :key="tableKey"
        ref="table"
        row-key="id"
        :columns="columns"
        :data-source="activeData"
        :virtual="isVirtual"
        :row-height="36"
        :scroll="activeScroll"
        :pagination="activePagination"
        :row-selection="rowSelection"
        :immutable-data="isVirtual"
        :summary="activeSummary"
        @update:current="current = $event"
        @change="onTableChange"
      />
    </section>

    <pre id="performance-result">{{ formattedResult }}</pre>
  </main>
</template>

<script>
import Vue from 'vue'
import BoostTable from './BoostTable/BoostTable.vue'

const ROW_HEIGHT = 36
const VIRTUAL_ROW_COUNT = 10000
const SAMPLE_COUNT = 180

function createRows(count, freeze = false) {
  const now = Date.now();
  const departments = ['finance', 'tech', 'ops', 'hr'];
  const levels = ['high', 'mid', 'low'];
  const risks = ['high', 'mid', 'low'];
  const rows = Array.from({ length: count }, (_, index) => {
    const row = {
      id: index + 1,
      name: `资金账户 ${String(index + 1).padStart(5, '0')}`,
      age: 20 + (index % 40),
      address: `上海市浦东新区财资路 ${index + 1} 号`,
      type: ['A', 'B', 'C'][index % 3],
      amount: Math.round((index + 1) * 137.25 * 100) / 100,
      status: index % 2 ? '启用' : '停用',
      createTime: new Date(now - index * 86400000).toISOString(),
      updateTime: new Date(now - index * 3600000).toISOString(),
      rate: (index % 500) / 100,
      ratio: index % 100,
      remark: `备注文本-${index}-含特殊字符!#$%^&*()`,
      owner: `负责人${index % 50}`,
      department: departments[index % 4],
      level: levels[index % 3],
      tags: ['重要', '待办', '已完成', '紧急'].slice(0, (index % 4) + 1).join(','),
      description: `这是一段用于展示摘要截断的长描述文本，编号 ${index}，包含一些额外的说明信息。`,
      riskLevel: risks[index % 3],
      lastTransAmount: index % 3 === 0 ? -((index % 9999) + 100) : (index % 99999) + 100,
      transCount: index % 5000,
      balance: Math.round((index % 999999) * 1.37 * 100) / 100,
    };
    return freeze ? Object.freeze(row) : row;
  });
  return freeze ? Object.freeze(rows) : rows;
}

/**
 * 20 列全 JSX/render 自定义渲染（模拟真实业务复杂度）
 * 复杂度分层：
 *   - 轻量（字符串拼接/补零/截断）：6 列
 *   - 中等（toLocaleString/条件分支/映射/百分比）：8 列
 *   - 重量（Date 解析格式化/正则清洗/VNode 数组）：6 列
 */
function createRenderColumns() {
  return [
    { title: '序号', dataIndex: 'id', width: 90, fixed: 'left', render: ({ text }) => `#${String(text).padStart(6, '0')}` },
    { title: '账户名称', dataIndex: 'name', width: 180, render: ({ text }) => `🏦 ${text}` },
    { title: '类型', dataIndex: 'type', width: 100, render: ({ text, h }) => h('span', { class: `type-${String(text).toLowerCase()}` }, text) },
    { title: '金额', dataIndex: 'amount', width: 140, align: 'right', render: ({ text }) => `¥${Number(text).toLocaleString('zh-CN', { minimumFractionDigits: 2 })}` },
    { title: '状态', dataIndex: 'status', width: 100, render: ({ text, h }) => (text === '启用' ? h('span', { class: 'status-on' }, '● 启用') : h('span', { class: 'status-off' }, '○ 停用')) },
    { title: '创建日期', dataIndex: 'createTime', width: 140, render: ({ text }) => { const d = new Date(text); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; } },
    { title: '更新时间', dataIndex: 'updateTime', width: 130, render: ({ text }) => { const d = new Date(text); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`; } },
    { title: '利率', dataIndex: 'rate', width: 100, align: 'right', render: ({ text }) => `${Number(text).toFixed(2)}%` },
    { title: '占比', dataIndex: 'ratio', width: 100, align: 'right', render: ({ text, record }) => `${(((text || 0) / Math.max(1, record.amount || 1)) * 100).toFixed(1)}%` },
    { title: '备注', dataIndex: 'remark', width: 200, render: ({ text }) => String(text).replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, ' ').trim() },
    { title: '负责人', dataIndex: 'owner', width: 100, render: ({ text }) => String(text).slice(0, 8) },
    { title: '所属部门', dataIndex: 'department', width: 120, render: ({ text }) => ({ finance: '财务部', tech: '技术部', ops: '运营部', hr: '人力部' }[text] || '其他') },
    { title: '重要级', dataIndex: 'level', width: 100, render: ({ text, h }) => { const m = { high: ['高', 'lv-high'], mid: ['中', 'lv-mid'], low: ['低', 'lv-low'] }[text] || [text, '']; return h('span', { class: m[1] }, m[0]); } },
    { title: '标签', dataIndex: 'tags', width: 160, render: ({ text, h }) => String(text).split(',').map((t) => h('span', { class: 'tag-chip' }, t)) },
    { title: '摘要', dataIndex: 'description', width: 160, render: ({ text }) => { const cleaned = String(text).replace(/\s+/g, ' '); return cleaned.length > 12 ? `${cleaned.slice(0, 12)}…` : cleaned; } },
    { title: '风险等级', dataIndex: 'riskLevel', width: 120, render: ({ text }) => (text === 'high' ? '🔴 高' : text === 'mid' ? '🟡 中' : '🟢 低') },
    { title: '上笔金额', dataIndex: 'lastTransAmount', width: 140, align: 'right', render: ({ text }) => { const v = Number(text); return v < 0 ? `-¥${Math.abs(v).toLocaleString('zh-CN')}` : `¥${v.toLocaleString('zh-CN')}`; } },
    { title: '交易笔数', dataIndex: 'transCount', width: 110, align: 'right', render: ({ text }) => `${Number(text).toLocaleString('zh-CN')} 笔` },
    { title: '可用余额', dataIndex: 'balance', width: 140, align: 'right', render: ({ text }) => `¥${Number(text).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` },
    { title: '操作', dataIndex: 'action', width: 140, fixed: 'right', render: ({ h }) => [h('a', { class: 'link', on: { click: () => {} } }, '编辑'), h('span', ' '), h('a', { class: 'link', on: { click: () => {} } }, '删除')] },
  ];
}

function percentile(values, percentileValue) {
  if (!values.length) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const index = Math.min(
    sorted.length - 1,
    Math.max(0, Math.ceil((percentileValue / 100) * sorted.length) - 1)
  )
  return sorted[index]
}

function round(value) {
  return Number(value.toFixed(2))
}

function nextFrame(count = 1) {
  return new Promise(resolve => {
    const step = remaining => {
      requestAnimationFrame(() => {
        if (remaining <= 1) resolve()
        else step(remaining - 1)
      })
    }
    step(count)
  })
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export default {
  name: 'BoostTablePerformanceHarness',
  components: { BoostTable },
  props: {
    embedded: {
      type: Boolean,
      default: false
    },
    onReady: {
      type: Function,
      default: null
    }
  },
  data() {
    return {
      scenario: 'normal-100',
      tableKey: 0,
      tableVisible: true,
      current: 1,
      running: false,
      status: 'INITIALIZING',
      result: null,
      longTasks: [],
      // 模拟真实业务：change 事件返回的全量 currentDataSource（响应式写入）
      _changeCurrentDataSource: null
    }
  },
  computed: {
    columns() {
      if (this.scenario === 'virtual-render-20col' || this.scenario === 'normal-render-20col-pagination') {
        return createRenderColumns();
      }
      return [
        { title: '账户名称', dataIndex: 'name', key: 'name', width: 180, fixed: 'left' },
        { title: '账龄', dataIndex: 'age', key: 'age', width: 100 },
        { title: '开户地址', dataIndex: 'address', key: 'address', width: 360 },
        {
          title: '账户余额',
          dataIndex: 'amount',
          key: 'amount',
          width: 180,
          fixed: 'right',
          align: 'right',
          render: ({ text }) => `¥${Number(text).toLocaleString('zh-CN')}`
        }
      ]
    },
    isVirtual() {
      return (
        this.scenario === 'virtual-frozen-10000' ||
        this.scenario === 'virtual-render-20col' ||
        this.scenario === 'normal-render-20col-pagination'
      )
    },
    activeData() {
      if (this.scenario === 'normal-render-20col-pagination') return this._render20colRows
      return this.isVirtual ? this._virtualRows : this._normalRows
    },
    activeSummary() {
      if (this.scenario === 'normal-render-20col-pagination') return false
      return {
        name: '合计',
        amount: this.isVirtual ? '10,000 行' : '100 行'
      }
    },
    activeScroll() {
      if (this.scenario === 'virtual-render-20col') return { x: 2700, y: 500 }
      if (this.scenario === 'normal-render-20col-pagination') return { x: 2700, y: 500 }
      return this.isVirtual ? { x: 820, y: 500 } : { x: 820 }
    },
    activePagination() {
      if (this.scenario === 'normal-pagination-100') {
        return {
          mode: 'client',
          current: this.current,
          pageSize: 10,
          total: this._normalRows.length,
          showSizeChanger: false
        }
      }
      if (this.scenario === 'normal-render-20col-pagination') {
        return {
          mode: 'client',
          current: this.current,
          pageSize: 500,
          total: this._render20colRows.length,
          showSizeChanger: false
        }
      }
      return false
    },
    rowSelection() {
      return this._rowSelection
    },
    formattedResult() {
      return this.result ? JSON.stringify(this.result, null, 2) : '等待运行'
    }
  },
  created() {
    this._normalRows = createRows(100)
    this._virtualRows = createRows(VIRTUAL_ROW_COUNT, true)
    // 20 列分页场景：1000 行、不 freeze（贴近真实业务未冻结数据的写法）
    this._render20colRows = createRows(1000, false)
    this._rowSelection = {
      type: 'checkbox',
      fixed: true,
      onChange: keys => {
        this._selectedKeys = keys
      }
    }
    this._selectedKeys = []
  },
  mounted() {
    this.installLongTaskObserver()
    const api = {
      version: 1,
      runGate: () => this.runGate(),
      runVirtualRender20Col: () => this.runVirtualRender20Col(),
      runNormalRender20ColPagination: () => this.runNormalRender20ColPagination(),
      getResult: () => this.result,
      getStatus: () => this.status,
      setScenario: scenario => this.switchScenario(scenario)
    }
    this._performanceApi = api
    if (this.onReady) this.onReady(api)
    if (!this.embedded) window.__EFS_PERFORMANCE__ = api
    this.status = 'READY'
  },
  beforeDestroy() {
    if (this._longTaskObserver) this._longTaskObserver.disconnect()
    if (!this.embedded && window.__EFS_PERFORMANCE__ === this._performanceApi) {
      delete window.__EFS_PERFORMANCE__
    }
  },
  methods: {
    installLongTaskObserver() {
      if (!window.PerformanceObserver) return
      try {
        this._longTaskObserver = new PerformanceObserver(list => {
          list.getEntries().forEach(entry => {
            this.longTasks.push({
              startTime: round(entry.startTime),
              duration: round(entry.duration)
            })
          })
        })
        this._longTaskObserver.observe({ type: 'longtask', buffered: true })
      } catch (error) {
        this._longTaskObserver = null
      }
    },
    resetLongTasks() {
      this.longTasks = []
      this._longTaskStart = performance.now()
    },
    currentLongTasks() {
      return this.longTasks.filter(task => task.startTime >= this._longTaskStart)
    },
    async switchScenario(scenario) {
      const allowed = ['normal-100', 'normal-pagination-100', 'virtual-frozen-10000', 'virtual-render-20col', 'normal-render-20col-pagination']
      if (!allowed.includes(scenario)) throw new Error(`未知性能场景：${scenario}`)
      const start = performance.now()
      this.scenario = scenario
      this.current = 1
      this.tableVisible = true
      this.tableKey += 1
      await this.$nextTick()
      const vueCommitMs = performance.now() - start
      await nextFrame(3)
      return {
        vueCommitMs: round(vueCommitMs),
        totalReadyMs: round(performance.now() - start)
      }
    },
    getTableRoot() {
      return this.$refs.tableWrapper.querySelector('.boost-table')
    },
    getScrollContainer() {
      return this.$refs.tableWrapper.querySelector('.boost-table-scroll-container')
    },
    getDomNodeCount() {
      const root = this.getTableRoot()
      return root ? root.querySelectorAll('*').length : 0
    },
    summarizeDurations(values) {
      return {
        samples: values.length,
        p50Ms: round(percentile(values, 50)),
        p95Ms: round(percentile(values, 95)),
        maxMs: round(Math.max(...values))
      }
    },
    async measureClick(element) {
      const start = performance.now()
      element.click()
      await this.$nextTick()
      await nextFrame()
      return performance.now() - start
    },
    async runNormalSelection() {
      const scenarioReady = await this.switchScenario('normal-100')
      const rowDurations = []
      const root = this.getTableRoot()
      const rowCheckboxes = Array.from(
        root.querySelectorAll('.boost-table-content tbody .boost-table-row input[type="checkbox"]')
      ).slice(0, 30)
      for (const checkbox of rowCheckboxes.slice(0, 5)) {
        await this.measureClick(checkbox)
      }
      this.resetLongTasks()
      for (const checkbox of rowCheckboxes) {
        rowDurations.push(await this.measureClick(checkbox))
      }

      const selectAllDurations = []
      const selectAll = root.querySelector(
        '.boost-table-content thead .boost-table-cell--selection input[type="checkbox"]'
      )
      for (let index = 0; index < 6; index += 1) {
        selectAllDurations.push(await this.measureClick(selectAll))
      }

      const rowStats = this.summarizeDurations(rowDurations)
      const selectAllStats = this.summarizeDurations(selectAllDurations)
      const longTasks = this.currentLongTasks()
      return {
        scenarioReady,
        rowSelection: rowStats,
        selectAll: selectAllStats,
        domNodes: this.getDomNodeCount(),
        longTasks,
        pass: rowStats.p95Ms <= 50 && selectAllStats.p95Ms <= 50 && longTasks.length === 0
      }
    },
    async runNormalPagination() {
      const scenarioReady = await this.switchScenario('normal-pagination-100')
      for (let index = 0; index < 2; index += 1) {
        const nextButton = this.getTableRoot().querySelector('.boost-pagination__next')
        await this.measureClick(nextButton)
      }
      this.current = 1
      await this.$nextTick()
      await nextFrame()
      this.resetLongTasks()
      const durations = []
      for (let index = 0; index < 20; index += 1) {
        if (this.current >= 10) {
          this.current = 1
          await this.$nextTick()
          await nextFrame()
        }
        const nextButton = this.getTableRoot().querySelector('.boost-pagination__next')
        durations.push(await this.measureClick(nextButton))
      }
      const pageChange = this.summarizeDurations(durations)
      const longTasks = this.currentLongTasks()
      return {
        scenarioReady,
        pageChange,
        domNodes: this.getDomNodeCount(),
        longTasks,
        pass: pageChange.p95Ms <= 50 && longTasks.length === 0
      }
    },
    visibleVirtualRowExists(container) {
      const containerRect = container.getBoundingClientRect()
      const header = container.querySelector('.boost-table-header')
      const visibleTop = header
        ? Math.max(containerRect.top, header.getBoundingClientRect().bottom)
        : containerRect.top
      return Array.from(container.querySelectorAll('.boost-table-row--virtual')).some(row => {
        const rect = row.getBoundingClientRect()
        return rect.bottom > visibleTop && rect.top < containerRect.bottom
      })
    },
    fixedColumnDelta(container) {
      const headerLeft = container.querySelector(
        '.boost-table-header .boost-table-cell--fixed-left:not(.boost-table-cell--selection)'
      )
      const bodyLeft = container.querySelector(
        '.boost-table-row--virtual .boost-table-cell--fixed-left:not(.boost-table-cell--selection)'
      )
      const headerRight = container.querySelector(
        '.boost-table-header .boost-table-cell--fixed-right'
      )
      const bodyRight = container.querySelector(
        '.boost-table-row--virtual .boost-table-cell--fixed-right'
      )
      const summaryLeft = container.querySelector(
        '.boost-table-summary--virtual .boost-table-cell--fixed-left:not(.boost-table-cell--selection)'
      )
      const summaryRight = container.querySelector(
        '.boost-table-summary--virtual .boost-table-cell--fixed-right'
      )
      const headerSelection = container.querySelector(
        '.boost-table-header .boost-table-cell--selection'
      )
      const bodySelection = container.querySelector(
        '.boost-table-row--virtual .boost-table-cell--selection'
      )
      const summarySelection = container.querySelector(
        '.boost-table-summary--virtual .boost-table-cell--selection'
      )
      const deltas = []
      if (headerLeft && bodyLeft) {
        deltas.push(
          Math.abs(headerLeft.getBoundingClientRect().left - bodyLeft.getBoundingClientRect().left)
        )
      }
      if (headerRight && bodyRight) {
        deltas.push(
          Math.abs(
            headerRight.getBoundingClientRect().right - bodyRight.getBoundingClientRect().right
          )
        )
      }
      if (headerLeft && summaryLeft) {
        deltas.push(
          Math.abs(
            headerLeft.getBoundingClientRect().left - summaryLeft.getBoundingClientRect().left
          )
        )
      }
      if (headerRight && summaryRight) {
        deltas.push(
          Math.abs(
            headerRight.getBoundingClientRect().right - summaryRight.getBoundingClientRect().right
          )
        )
      }
      if (headerSelection && bodySelection && summarySelection) {
        const headerSelectionLeft = headerSelection.getBoundingClientRect().left
        deltas.push(
          Math.abs(headerSelectionLeft - bodySelection.getBoundingClientRect().left),
          Math.abs(headerSelectionLeft - summarySelection.getBoundingClientRect().left)
        )
      }
      return round(deltas.length ? Math.max(...deltas) : Number.POSITIVE_INFINITY)
    },
    summaryGridAligned(container) {
      const header = container.querySelector('.boost-table-header')
      const row = container.querySelector('.boost-table-row--virtual')
      const summary = container.querySelector('.boost-table-summary--virtual')
      if (!header || !row || !summary) return false
      return (
        summary.style.gridTemplateColumns === header.style.gridTemplateColumns &&
        summary.style.gridTemplateColumns === row.style.gridTemplateColumns
      )
    },
    async measureVirtualUpdateCost(tableVm, positions) {
      const durations = []
      for (const position of positions) {
        const start = performance.now()
        tableVm.scrollTop = position
        await tableVm.$nextTick()
        durations.push(performance.now() - start)
        // 每个样本作为独立任务，避免采样循环本身制造 Long Task。
        await delay(0)
      }
      return this.summarizeDurations(durations)
    },
    async verifyHiddenRestore(container) {
      const targetTop = Math.round((container.scrollHeight - container.clientHeight) * 0.43)
      const targetLeft = Math.min(140, container.scrollWidth - container.clientWidth)
      container.scrollTop = targetTop
      container.scrollLeft = targetLeft
      await nextFrame(2)

      const firstVisibleCheckbox = Array.from(
        container.querySelectorAll('.boost-table-row--virtual input[type="checkbox"]')
      ).find(checkbox => {
        const rect = checkbox.getBoundingClientRect()
        return rect.bottom > 0 && rect.top < window.innerHeight
      })
      if (firstVisibleCheckbox && !firstVisibleCheckbox.checked) firstVisibleCheckbox.click()
      await this.$nextTick()
      await nextFrame()

      this.tableVisible = false
      await this.$nextTick()
      await delay(80)
      this.tableVisible = true
      await this.$nextTick()
      await delay(80)
      await nextFrame(3)

      const restored = this.getScrollContainer()
      const selectedCheckbox = restored.querySelector(
        '.boost-table-row--virtual input[type="checkbox"]:checked'
      )
      return {
        scrollTopDelta: round(Math.abs(restored.scrollTop - targetTop)),
        scrollLeftDelta: round(Math.abs(restored.scrollLeft - targetLeft)),
        selectionPreserved: Boolean(selectedCheckbox),
        pass:
          Math.abs(restored.scrollTop - targetTop) <= 1 &&
          Math.abs(restored.scrollLeft - targetLeft) <= 1 &&
          Boolean(selectedCheckbox)
      }
    },
    async measureVirtualScenario(scenario) {
      const scenarioReady = await this.switchScenario(scenario)
      // AC-3 约束的是滚动过程；场景切换和首次挂载单独记录，不混入滚动 Long Task。
      await delay(0)
      this.resetLongTasks()
      const container = this.getScrollContainer()
      const tableVm = this.$refs.table
      const maxScrollTop = container.scrollHeight - container.clientHeight
      const positions = Array.from(
        { length: SAMPLE_COUNT },
        (_, index) => Math.round((maxScrollTop * index) / (SAMPLE_COUNT - 1))
      )

      const updateCost = await this.measureVirtualUpdateCost(tableVm, positions)
      container.scrollTop = 0
      tableVm.scrollTop = 0
      await tableVm.$nextTick()
      await nextFrame(2)

      const scrollToFrameDurations = []
      const blankSamples = []
      for (let index = 0; index < positions.length; index += 1) {
        const position = positions[index]
        const start = performance.now()
        container.scrollTop = position
        await nextFrame()
        await tableVm.$nextTick()
        scrollToFrameDurations.push(performance.now() - start)
        if (!this.visibleVirtualRowExists(container)) {
          blankSamples.push({ index, scrollTop: position })
        }
      }

      container.scrollLeft = Math.min(150, container.scrollWidth - container.clientWidth)
      await nextFrame(2)
      const fixedColumnsMaxDeltaPx = this.fixedColumnDelta(container)
      const summaryAligned = this.summaryGridAligned(container)
      const hiddenRestore = await this.verifyHiddenRestore(container)
      const longTasks = this.currentLongTasks()
      const scrollToFrame = this.summarizeDurations(scrollToFrameDurations)
      const domNodes = this.getDomNodeCount()
      // DOM 阈值按列数缩放：4 列场景 300，20 列场景 ~1200（可见行 × 列 + 表头 + 固定列副本）
      const domThreshold = Math.max(300, this.columns.length * 60)
      return {
        scenario,
        rows: VIRTUAL_ROW_COUNT,
        immutableData: true,
        scenarioReady,
        updateCost,
        scrollToFrame,
        blankFrames: blankSamples.length,
        blankSamples,
        domNodes,
        domThreshold,
        fixedColumnsMaxDeltaPx,
        summaryAligned,
        hiddenRestore,
        longTasks,
        pass:
          updateCost.p95Ms <= 10 &&
          blankSamples.length === 0 &&
          domNodes < domThreshold &&
          fixedColumnsMaxDeltaPx <= 1 &&
          summaryAligned &&
          hiddenRestore.pass &&
          longTasks.length === 0
      }
    },
    async runVirtual() {
      return this.measureVirtualScenario('virtual-frozen-10000')
    },
    async runVirtualRender20Col() {
      const startedAt = new Date().toISOString()
      const result = await this.measureVirtualScenario('virtual-render-20col')
      result.mode = this.embedded ? 'qiankun' : 'standalone'
      result.startedAt = startedAt
      result.finishedAt = new Date().toISOString()
      this.result = result
      return result
    },
    // 模拟真实业务：change 事件返回的全量 currentDataSource 写入响应式数据
    onTableChange(pagination, filters, sorter, extra) {
      this._changeCurrentDataSource = extra && extra.currentDataSource
    },
    async runNormalRender20ColPagination() {
      const startedAt = new Date().toISOString()
      const scenarioReady = await this.switchScenario('normal-render-20col-pagination')
      // 预热 2 次翻页，排除首次挂载/缓存冷启动
      for (let index = 0; index < 2; index += 1) {
        const next = this.getTableRoot().querySelector('.boost-pagination__next')
        if (next) await this.measureClick(next)
      }
      this.current = 1
      await this.$nextTick()
      await nextFrame()
      this.resetLongTasks()
      const durations = []
      for (let index = 0; index < 30; index += 1) {
        const next = this.getTableRoot().querySelector('.boost-pagination__next')
        if (!next) break
        if (this.current >= 2) {
          this.current = 1
          await this.$nextTick()
          await nextFrame()
        }
        durations.push(await this.measureClick(next))
      }
      const pageChange = this.summarizeDurations(durations)
      const selectAllDurations = []
      const selectAll = this.getTableRoot().querySelector(
        '.boost-table-content thead .boost-table-cell--selection input[type="checkbox"]'
      )
      if (selectAll) {
        for (let index = 0; index < 5; index += 1) {
          selectAllDurations.push(await this.measureClick(selectAll))
        }
      }
      const longTasks = this.currentLongTasks()
      const result = {
        scenario: 'normal-render-20col-pagination',
        mode: this.embedded ? 'qiankun' : 'standalone',
        rows: this._render20colRows.length,
        pageSize: 500,
        scenarioReady,
        pageChange,
        selectAll: this.summarizeDurations(selectAllDurations),
        domNodes: this.getDomNodeCount(),
        changePayloadRows: this._changeCurrentDataSource
          ? this._changeCurrentDataSource.length
          : 0,
        longTasks,
        startedAt,
        finishedAt: new Date().toISOString(),
        pass: pageChange.p95Ms <= 50 && longTasks.length === 0
      }
      this.result = result
      return result
    },
    async runGate() {
      if (this.running) return this.result
      this.running = true
      this.status = 'RUNNING'
      this.result = null
      try {
        const startedAt = new Date().toISOString()
        const normalSelection = await this.runNormalSelection()
        const normalPagination = await this.runNormalPagination()
        const virtual = await this.runVirtual()
        this.result = {
          schemaVersion: 1,
          startedAt,
          finishedAt: new Date().toISOString(),
          mode: this.embedded ? 'qiankun' : 'standalone',
          userAgent: navigator.userAgent,
          viewport: {
            width: window.innerWidth,
            height: window.innerHeight,
            devicePixelRatio: window.devicePixelRatio
          },
          thresholds: {
            normalInteractionP95Ms: 50,
            virtualUpdateP95Ms: 10,
            longTaskMinMs: 50,
            blankFrames: 0,
            virtualDomNodes: 300,
            fixedColumnDeltaPx: 1
          },
          normalSelection,
          normalPagination,
          virtual,
          pass: normalSelection.pass && normalPagination.pass && virtual.pass
        }
        this.status = this.result.pass ? 'PASS' : 'FAIL'
        return this.result
      } catch (error) {
        this.status = 'ERROR'
        this.result = {
          schemaVersion: 1,
          mode: this.embedded ? 'qiankun' : 'standalone',
          pass: false,
          error: error && error.stack ? error.stack : String(error)
        }
        throw error
      } finally {
        this.running = false
      }
    }
  }
}
</script>

<style scoped>
.performance-harness {
  box-sizing: border-box;
  min-height: 100vh;
  padding: 24px;
  color: #1f2937;
  background: #f4f7fb;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.performance-harness__header,
.performance-harness__status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  max-width: 1180px;
  margin: 0 auto 16px;
}

.performance-harness__header h1 {
  margin: 0 0 6px;
  font-size: 24px;
}

.performance-harness__header p {
  margin: 0;
  color: #64748b;
}

.performance-harness__header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 6px;
  color: #fff;
  background: #2563eb;
  cursor: pointer;
}

.performance-harness__header button:disabled {
  opacity: 0.6;
  cursor: wait;
}

.performance-harness__status {
  justify-content: flex-start;
  padding: 10px 14px;
  border-radius: 6px;
  background: #e2e8f0;
}

.performance-harness__table {
  max-width: 1180px;
  margin: 0 auto;
  padding: 16px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 4px 18px rgba(15, 23, 42, 0.08);
}

#performance-result {
  overflow: auto;
  max-width: 1150px;
  max-height: 520px;
  margin: 16px auto 0;
  padding: 16px;
  border-radius: 8px;
  color: #dbeafe;
  background: #0f172a;
  font: 12px/1.55 SFMono-Regular, Consolas, monospace;
  white-space: pre-wrap;
}
</style>

<style>
/* 20 列 render 场景的标签样式（render 生成的 VNode 不带 scoped 属性，需非 scoped） */
.type-a { color: #1677ff; }
.type-b { color: #13c2c2; }
.type-c { color: #722ed1; }
.status-on { color: #52c41a; font-weight: 600; }
.status-off { color: #999; }
.lv-high { color: #ff4d4f; }
.lv-mid { color: #faad14; }
.lv-low { color: #52c41a; }
.tag-chip {
  margin-right: 4px;
  padding: 0 4px;
  border-radius: 3px;
  color: #1677ff;
  background: rgba(22, 119, 255, 0.12);
  font-size: 12px;
}
.link { color: #1677ff; cursor: pointer; margin-right: 8px; }
</style>

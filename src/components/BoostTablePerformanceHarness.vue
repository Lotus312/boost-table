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
  const rows = Array.from({ length: count }, (_, index) => {
    const row = {
      id: `row-${index + 1}`,
      name: `资金账户 ${String(index + 1).padStart(5, '0')}`,
      age: 20 + (index % 40),
      address: `上海市浦东新区财资路 ${index + 1} 号`,
      amount: (index + 1) * 137.25
    }
    return freeze ? Object.freeze(row) : row
  })
  return freeze ? Object.freeze(rows) : rows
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
      longTasks: []
    }
  },
  computed: {
    columns() {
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
      return this.scenario === 'virtual-frozen-10000'
    },
    activeData() {
      return this.isVirtual ? this._virtualRows : this._normalRows
    },
    activeSummary() {
      return {
        name: '合计',
        amount: this.isVirtual ? '10,000 行' : '100 行'
      }
    },
    activeScroll() {
      return this.isVirtual ? { x: 820, y: 500 } : { x: 820 }
    },
    activePagination() {
      if (this.scenario !== 'normal-pagination-100') return false
      return {
        mode: 'client',
        current: this.current,
        pageSize: 10,
        total: this._normalRows.length,
        showSizeChanger: false
      }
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
      const allowed = ['normal-100', 'normal-pagination-100', 'virtual-frozen-10000']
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
    async runVirtual() {
      const scenarioReady = await this.switchScenario('virtual-frozen-10000')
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
      return {
        rows: VIRTUAL_ROW_COUNT,
        immutableData: true,
        scenarioReady,
        updateCost,
        scrollToFrame,
        blankFrames: blankSamples.length,
        blankSamples,
        domNodes,
        fixedColumnsMaxDeltaPx,
        summaryAligned,
        hiddenRestore,
        longTasks,
        pass:
          updateCost.p95Ms <= 10 &&
          blankSamples.length === 0 &&
          domNodes < 300 &&
          fixedColumnsMaxDeltaPx <= 1 &&
          summaryAligned &&
          hiddenRestore.pass &&
          longTasks.length === 0
      }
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

<template>
  <div class="perf-demo">
    <h2>BoostTable 阶段 1 - 10000 行虚拟滚动性能验证</h2>
    <div class="metrics">
      <span>DOM 节点数: <b>{{ domCount }}</b></span>
      <span>scroll 样本: <b>{{ samples.length }}</b></span>
      <span>p95: <b>{{ p95.toFixed(2) }}ms</b></span>
      <span>Long Task: <b>{{ longtaskCount }}</b></span>
      <button @click="toggleVisibility">{{ visible ? '隐藏' : '显示' }}表格（display:none 测试）</button>
      <button @click="resetMetrics">重置指标</button>
      <button :disabled="autoScrollRunning" @click="autoScrollTest">
        {{ autoScrollRunning ? '滚动中...' : '自动滚动测试（250步）' }}
      </button>
      <span v-if="autoScrollDone" class="done-tag">测试完成</span>
    </div>
    <div v-show="visible" class="table-wrapper">
      <BoostTable
        :columns="columns"
        :data-source="data"
        :row-height="36"
        :scroll="{ y: 500 }"
        :virtual="true"
        :row-selection="{ type: 'checkbox' }"
      >
        <template #bodyCell="props">
          <span
            v-if="props.column.dataIndex === 'address'"
            class="cell-link"
          >📍 {{ props.text }}</span>
          <span v-else>{{ props.text }}</span>
        </template>
      </BoostTable>
    </div>
  </div>
</template>

<script>
import BoostTable from './BoostTable/BoostTable.vue';

export default {
  name: 'BoostTablePerfDemo',
  components: { BoostTable },
  data() {
    return {
      visible: true,
      domCount: 0,
      samples: [],
      longtaskCount: 0,
      autoScrollRunning: false,
      autoScrollDone: false,
      columns: [
        { dataIndex: 'name', title: '姓名', width: 150, fixed: 'left' },
        { dataIndex: 'age', title: '年龄', width: 100 },
        { dataIndex: 'address', title: '地址', width: 300 },
        {
          dataIndex: 'amount',
          title: '金额',
          width: 150,
          fixed: 'right',
          render: ({ text }) => `¥${text}`,
        },
      ],
      data: Object.freeze(
        Array.from({ length: 10000 }).map((_, i) =>
          Object.freeze({
            key: i,
            name: `张三 ${i}`,
            age: 20 + (i % 50),
            address: `北京市朝阳区 ${i} 号`,
            amount: (Math.random() * 10000).toFixed(2),
          })
        )
      ),
    };
  },
  computed: {
    p95() {
      if (this.samples.length === 0) return 0;
      const sorted = [...this.samples].sort((a, b) => a - b);
      return sorted[Math.floor(sorted.length * 0.95)];
    },
  },
  mounted() {
    this.$nextTick(() => this.setupMetrics());
  },
  beforeDestroy() {
    if (this._observer) this._observer.disconnect();
    if (this._timer) clearInterval(this._timer);
  },
  methods: {
    setupMetrics() {
      const container = document.querySelector('.boost-table-scroll-container');
      if (!container) return;

      // scroll 响应延迟采样（scroll 事件 → 下一帧）
      container.addEventListener(
        'scroll',
        () => {
          const t0 = performance.now();
          // 用 setTimeout(0) 代替 rAF，避免后台标签页 rAF 暂停
          setTimeout(() => {
            const dt = performance.now() - t0;
            this.samples.push(dt);
            if (this.samples.length > 250) this.samples.shift();
          }, 0);
        },
        { passive: true }
      );

      // Long Task 监听
      if ('PerformanceObserver' in window) {
        this._observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.entryType === 'longtask') this.longtaskCount++;
          }
        });
        this._observer.observe({ entryTypes: ['longtask'] });
      }

      // DOM 节点数定时采样
      this._timer = setInterval(() => {
        this.domCount = container.querySelectorAll('*').length;
      }, 500);
    },
    toggleVisibility() {
      this.visible = !this.visible;
    },
    resetMetrics() {
      this.samples = [];
      this.longtaskCount = 0;
      this.autoScrollDone = false;
    },
    async autoScrollTest() {
      const container = document.querySelector('.boost-table-scroll-container');
      if (!container) return;
      this.autoScrollRunning = true;
      this.autoScrollDone = false;
      this.samples = [];
      this.longtaskCount = 0;
      container.scrollTop = 0;
      for (let i = 0; i < 250; i++) {
        container.scrollTop += 10;
        // 用 setTimeout 代替 rAF，避免后台标签页 rAF 暂停
        // eslint-disable-next-line no-await-in-loop
        await new Promise((r) => setTimeout(r, 16));
      }
      await new Promise((r) => setTimeout(r, 800));
      this.autoScrollRunning = false;
      this.autoScrollDone = true;
    },
  },
};
</script>

<style scoped>
.perf-demo {
  padding: 24px;
}
.metrics {
  margin-bottom: 16px;
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
  font-size: 14px;
}
.metrics b {
  color: #1677ff;
}
.metrics button {
  padding: 6px 12px;
  cursor: pointer;
}
.table-wrapper {
  border: 1px solid #e5e5e5;
}
.cell-link {
  color: #1677ff;
}
</style>

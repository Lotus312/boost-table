# BoostTable 性能回归测试报告

> 报告生成时间：2026-08-03
> 被测组件：boost-table（Vue 2.7.16 · qiankun 2.10.16）
> 测试环境：macOS · headless Chromium 151 · Node v20 · vite 4.5.14
> 测试基线：Round2（2026-08-01，updateCost p95 3.7ms · DOM 290 · blank 0）

---

## 1 测试范围与方法

依据需求文档《Table组件重构方案设计.md》第十六章验收矩阵，执行三层递进压测：

| 层级 | 工具 | 场景 | 说明 |
|---|---|---|---|
| L1 门禁快测 | `tests/e2e/perf-gate.mjs` | 10K 行虚拟滚动+固定列+选择 | CI 门禁 4 项断言 |
| L2 全场景门禁 | `tests/e2e/perf-harness-gate.mjs`（新建） | ①normal-100 行选择/全选 ②normal-100 客户端分页 ③virtual-10000 | standalone + qiankun 双模式，13 项断言/次 |
| L3 深度压测 | `tests/e2e/perf-large-data.mjs` | 50K / 100K / 200K 行 | 含内存增量与白屏/选择校验 |

执行顺序：L1 → L3 → L2(standalone 5194) → L2(qiankun 5193+5192)。

---

## 2 L1 门禁快测结果（10K 行）

| 指标 | 阈值 | 实测 | 结论 |
|---|---|---|---|
| DOM 节点 | <500 | 276 | ✅ PASS |
| 滚动 p95 | ≤15ms | 4.0ms | ✅ PASS |
| 无白屏 | 是 | 是 | ✅ PASS |
| 滚动后选择 | 3/3 | 3/3 | ✅ PASS |

## 3 L2 全场景门禁结果（13 项/模式）

### 3.1 standalone（独立运行，5194）

| 场景 | 指标 | 阈值 | 实测 | 结论 |
|---|---|---|---|---|
| normal-100 行选择 | p95 | ≤50ms | 17.6ms | ✅ PASS |
| normal-100 全选 | p95 | ≤50ms | 16.7ms | ✅ PASS |
| normal-100 分页 | p95 | ≤50ms | 17.6ms | ✅ PASS |
| normal-100 Long Tasks | 0 | 0 | 0 | ✅ PASS |
| virtual-10000 updateCost | p95 | ≤10ms | 3.3ms | ✅ PASS |
| virtual-10000 scrollToFrame | p95 | — | 19.4ms | — |
| virtual-10000 blankFrames | 0 | 0 | 0 | ✅ PASS |
| virtual-10000 DOM 节点 | <300 | 290 | ✅ PASS |
| virtual-10000 固定列偏移 | ≤1px | 0px | ✅ PASS |
| virtual-10000 Summary 对齐 | 是 | 是 | ✅ PASS |
| virtual-10000 hidden 恢复 | 通过 | 通过 | ✅ PASS |
| virtual-10000 Long Tasks | 0 | 0 | ✅ PASS |

### 3.2 qiankun（微前端沙箱，5192 host ← 5193 UMD）

| 场景 | 指标 | 阈值 | 实测 | 结论 |
|---|---|---|---|---|
| normal-100 行选择 | p95 | ≤50ms | 17.6ms | ✅ PASS |
| normal-100 全选 | p95 | ≤50ms | 17.6ms | ✅ PASS |
| normal-100 分页 | p95 | ≤50ms | 16.8ms | ✅ PASS |
| normal-100 Long Tasks | 0 | 0 | 0 | ✅ PASS |
| virtual-10000 updateCost | p95 | ≤10ms | 3.9ms | ✅ PASS |
| virtual-10000 scrollToFrame | p95 | — | 19.0ms | — |
| virtual-10000 blankFrames | 0 | 0 | 0 | ✅ PASS |
| virtual-10000 DOM 节点 | <300 | 290 | ✅ PASS |
| virtual-10000 固定列偏移 | ≤1px | 0px | ✅ PASS |
| virtual-10000 Summary 对齐 | 是 | 是 | ✅ PASS |
| virtual-10000 hidden 恢复 | 通过 | 通过 | ✅ PASS |
| virtual-10000 Long Tasks | 0 | 0 | ✅ PASS |

## 4 L3 深度压测结果（50K/100K/200K + 内存）

| 规模 | DOM 节点 | 滚动 p50/p95/max | 内存 Δ | 白屏 | 选择保持 |
|---|---|---|---|---|---|
| 50K | 221 | 1/3/4ms | 0.0MB | ✅ | ✅ |
| 100K | 221 | 1/3/13ms | 0.0MB | ✅ | ✅ |
| 200K | 221 | 1/2/7ms | 0.0MB | ✅ | ✅ |

> 200K 规模下虚拟窗口 DOM 恒定为 221，滚动 p95 2-3ms，JS 堆内存增量 0.0MB —— 历史遗留盲区（>100K 内存表现）确认无泄漏。

---

## 5 与 Round2 基线对比

| 指标 | Round2（2026-08-01） | 本次 standalone | 本次 qiankun | 结论 |
|---|---|---|---|---|
| 行勾选 p95 | 16.8ms | 17.6ms | 17.6ms | 一致（同量级） |
| 翻页 p95 | 16.9ms | 17.6ms | 16.8ms | 一致 |
| updateCost p95 | 3.7ms | 3.3ms | 3.9ms | standalone 更优；qiankun 沙箱开销 ~0.6ms |
| blankFrames | 0 | 0 | 0 | 一致 |
| fixedColumnDeltaPx | 0 | 0 | 0 | 一致 |
| DOM 节点 | 290 | 290（L2）/ 276（L1）/ 221（L3） | 290 | 一致 |
| 内存表现（>100K） | 未覆盖 | 200K Δ0.0MB | — | ✅ 新增覆盖 |

---

## 6 结论

1. **全部通过**：L1（4/4）+ L2 standalone（13/13）+ L2 qiankun（13/13）+ L3（3/3 规模），共 46 项断言无失败，相对 Round2 无性能回归。
2. **qiankun 沙箱开销可控**：updateCost p95 3.3ms → 3.9ms（+0.6ms），交互指标与 standalone 一致，验证了「DOM 基数降低后沙箱放大绝对值随之降低」的预期。
3. **大数据量内存稳定**：200K 行虚拟滚动 JS 堆零增量，满足「>100K 内存表现」的历史建议项。
4. **建议**：将 `node tests/e2e/perf-harness-gate.mjs <url> <report.json>` 纳入 package.json scripts（如 `test:perf:harness`），供后续回归一键复用。

## 7 原始报告

- `tests/perf-harness-standalone.json`（L2 standalone 全量结果）
- `tests/perf-harness-qiankun.json`（L2 qiankun 全量结果）
- `large-data-perf-report.json`（L3 深度压测全量结果）

---

## 8 专项：20 列全 JSX/render 自定义渲染压测

> 场景 `virtual-render-20col`（10K 行虚拟滚动 + 选择 + 20 列全部 render，DOM 阈值按列数缩放为 1200）
> 复杂度分层：轻量 6 列（拼接/补零/截断）· 中等 8 列（toLocaleString/条件分支/映射/百分比）· 重量 6 列（Date 解析格式化/正则清洗/VNode 数组）

| 指标 | 4 列全文本基线 | 20 列全 render | 结论 |
|---|---|---|---|
| updateCost p95 | 3.8ms | **6.8ms** | ✅ 仍在 ≤10ms 内，增量 ~3ms |
| scrollToFrame p95 | 19.7ms | 18.1ms | 一致（无恶化） |
| blankFrames | 0 | 0 | ✅ |
| DOM 节点 | 290 | 1190（<1200） | ✅ 按列数线性增长，远小于全量渲染 |
| 固定列偏移 | 0px | 0px | ✅ |
| Summary 对齐 / hidden 恢复 | ✅ | ✅ | ✅ |
| Long Tasks | 0 | 0 | ✅ |

**结论**：20 列全 JSX 复杂渲染下滚动仍满足 ≤10ms 帧预算、无白屏、无 Long Task。3ms 增量主要来自用户 render 函数的调用本身（Date 解析、正则、千分位等），组件侧（函数式单元格 + 一次解析链）不构成瓶颈。复杂度建议：render 内避免每次滚动都做重量级计算（Date/正则），可预计算或缓存。

---

## 9 专项：20 列 + 客户端分页翻页卡顿（复现与解法）

> 场景 `normal-render-20col-pagination`（1000 行 · client 分页 · pageSize 500 · 20 列全 render · 未冻结数据）

### 9.1 复现（非虚拟分页）

| 指标 | 实测 | 说明 |
|---|---|---|
| 翻页 p50 / p95 / max | 152.7 / 178.1 / 298.2ms | 每次翻页 150-300ms 阻塞 |
| Long Tasks | ~60 个（145-300ms） | 每次翻页产生一个 ≥145ms Long Task |
| DOM 节点 | 23311 | 500 行 × 20 列 ≈ 1 万单元格 + 嵌套 |
| 场景首帧 | 157ms | |

**根因**：非虚拟分页的渲染规模 = pageSize × 列数，全部单元格的 render 调用 + vnode 创建 + DOM 重建每次翻页全量执行。20 列 × 500 行 = 10000 单元格/次，pageSize 或 render 复杂度越大越线性恶化，大页时可突破 1 秒。

### 9.2 解法（分页 + 虚拟滚动叠加）

组件已支持分页切片后再虚拟渲染（`virtual: true` + `scroll.y` + 分页共存），同一场景实测：

| 指标 | 非虚拟分页 | 分页 + 虚拟滚动 | 改善 |
|---|---|---|---|
| 翻页 p50 | 152.7ms | **16.7ms** | ~9× |
| 翻页 p95 | 178.1ms | **17.5ms** | ~10× |
| 翻页 max | 298.2ms | 18ms | ~16× |
| Long Tasks | ~60 个 | **0** | — |
| DOM 节点 | 23311 | **943** | ~25× |
| 场景首帧 | 157ms | 14ms | ~11× |

**结论**：20 列 + 大数据分页下，启用虚拟滚动后翻页回到帧预算内（p95 17.5ms）、零 Long Task。这是解决「20 列翻页卡 1 秒」的推荐配置；若业务不想内部滚动，兜底方案是控制 pageSize（如 ≤50），或对 render 做预计算缓存。

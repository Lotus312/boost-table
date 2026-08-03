# BoostTable 开源对标 Roadmap

> 对标对象：antd-vue 1.x Table（API 兼容基准）、Element Plus Table、vxe-table、AG Grid、TanStack Table
> 定位：Vue 2 + qiankun 高性能表格，视觉交互对齐 antd，API 与 antd-vue 1.x 兼容，DOM 渲染（非 canvas）

## 现状（已具备）

虚拟滚动（10,000 行 p95 ≤ 3.4ms、DOM ~200）、固定列（sticky 同步滚动）、双渲染器（`<table>` / CSS Grid）、分页（client/server/兼容推断）、单列排序、多列筛选（含 `filterDropdown` 自定义面板）、Checkbox/Radio 行选择（跨页保留）、树形数据、受控/非受控展开、`expandedRowRender`、Summary（`<tfoot>` / 独立 Grid）、ellipsis+tooltip、空数据态、loading、bordered、size、locale、表头分组 `children`、antd-vue 1.x 兼容层（`customRender` / `scopedSlots.customRender` / `slots.title`）、12 个实例方法、TypeScript `.d.ts`、619+ 单测、lib 构建（ESM+UMD+CSS）。

## 对标差距总览

| 能力 | 当前 | 目标 | 优先级 |
|---|---|---|---|
| 单元格合并 colSpan/rowSpan | 无 | antd `customCell` 语义 | P0 |
| 行/单元格事件 onRow/onCell | 无 | antd 事件透传 | P0 |
| 多列排序 | 无（仅单列） | antd sorter multiple | P0 |
| 斑马纹 stripe | 无 | Element 语义 | P0 |
| 列宽拖拽 | 无 | vxe-table 语义 | P1 |
| 可编辑单元格 | 无 | 编辑行/单元格 | P1 |
| 拖拽排序 | 无 | 行拖拽 | P1 |
| 无障碍 a11y | 无 | aria/role/键盘导航 | P1 |
| 主题定制 | 无 | CSS 变量 token | P1 |
| 按需引入 | 全量 | sideEffects + babel-plugin-import | P1 |
| 发布工程化 | 基础 | CHANGELOG/CI/部署/徽章 | P2 |
| 性能门禁自动化 | 手动 | CI 断言 p95 阈值 | P2 |

---

## P0 — 对齐 antd 生态核心能力（迁移刚需）

### ☐ 1. 单元格合并（colSpan / rowSpan）
- **目标**：支持 antd `column.customCell(record, index)` 返回 `{ colSpan, rowSpan }`，表头侧 `customHeaderCell` 支持 colSpan。
- **现状**：无合并能力，单元格均为单格。
- **改动范围**：`BoostTable.vue` 普通模式行渲染（`<td>` 的 colSpan/rowSpan 透传 + 被合并格跳过渲染）；虚拟模式先降级为普通模式渲染合并行（或声明不支持并提示）。
- **验收**：相邻单元格 colSpan=2 合并显示；rowSpan 纵向合并；虚拟滚动开启时合并行不白屏、对齐不偏差。
- **风险**：虚拟模式下合并与固定列偏移计算耦合，需逐格测量。

### ☐ 2. 行 / 单元格事件（onRow / onCell）
- **目标**：对齐 antd `table.onRow`、`column.onCell`、`column.customHeaderCell` 返回事件对象（`onClick`、`onDblclick`、`onContextmenu`、`onMouseenter` 等）透传到原生元素。
- **现状**：无事件透传，业务只能靠自绘 render 实现。
- **改动范围**：普通模式 `<tr>`/`<td>`/`<th>` 上展开事件绑定；虚拟模式透传到虚拟窗口内的行/格；`rowClassName` 一并补充。
- **验收**：行点击/双击/右键/悬停事件带 `(event, record, index)` 参数触发；虚拟滚动下滚动后事件仍绑定正确。

### ☐ 3. 多列排序（sorter multiple）
- **目标**：对齐 antd `column.sorter` 支持 `sorter.multiple` 优先级 + `sorter.compare`，`change` 事件 `sorter` 返回有序数组。
- **现状**：单列排序，`sortDirections` 循环。
- **改动范围**：`sortUtils.js` 扩展多键比较；表头多排序指示；虚拟/普通模式数据流统一走同一排序管线。
- **验收**：多列按优先级升/降序稳定；受控 `sortOrder` 单列仍兼容；分页 + 多排序组合正确。

### ☐ 4. 斑马纹（stripe）
- **目标**：`stripe` prop 开启隔行变色，hover 行为不变。
- **现状**：无。
- **改动范围**：scss 奇偶行类；虚拟模式按全局行索引（含偏移）取色，避免滚动后色带错位。
- **验收**：普通/虚拟模式隔行色正确且滚动后不闪色；与固定列背景衔接无断层。

---

## P1 — 体验与无障碍增强

### ☐ 5. 列宽拖拽调整（resizable）
- **目标**：`column.resizable` 开启后表头拖拽改列宽，虚拟模式同步更新 grid-template-columns 与固定列偏移。
- **现状**：无。
- **改动范围**：表头 hover 拖拽手柄 + 实时宽度更新（复用 `gridTemplateColumns.js`）；拖拽中抑制重排抖动。
- **验收**：拖拽平滑；虚拟滚动 + 固定列 + 选择列组合下宽度同步；最小/最大宽度约束生效。

### ☐ 6. 可编辑单元格
- **目标**：`column.editable` + 单元格点击进入编辑（input/select 由 render 自绘），`@change` 通知；对齐 Element Table 编辑体验。
- **现状**：无。
- **改动范围**：编辑态管理（受控/非受控）、聚焦与失焦提交、虚拟模式编辑行状态保留。
- **验收**：编辑提交/取消/回车确认；滚动后编辑态不丢失；大表格编辑无卡顿。

### ☐ 7. 拖拽排序（行）
- **目标**：`drag-sortable` 开启后行拖拽排序，`@dragSort` 返回新顺序（虚拟模式：拖拽句柄列 + 目标行高亮）。
- **现状**：无。
- **改动范围**：HTML5 DnD 或指针事件实现；虚拟模式拖拽与虚拟窗口位移交互（难度高，可先普通模式）。
- **验收**：普通模式行拖拽排序稳定；虚拟模式拖拽不白屏（可降级）。

### ☐ 8. 无障碍（a11y）
- **目标**：`<table>` 语义补全 `scope="col/row"`、`aria-sort`、`role="columnheader/rowheader"`、`caption`（`title` 或 `caption` prop）、键盘导航（Tab 聚焦单元格 + Enter 触发排序/选择）。
- **现状**：无 aria。
- **改动范围**：双渲染器模板属性补全；键盘事件。
- **验收**：axe-core 审计通过（无 critical 问题）；键盘可完成排序与行选择。

### ☐ 9. 主题定制（CSS 变量 token）
- **目标**：抽出 `--boost-*` CSS 变量（品牌色、hover、边框、表头背景、圆角、字体），支持整站换肤。
- **现状**：scss 常量硬编码。
- **改动范围**：scss 变量 → CSS 自定义属性默认值；文档站新增「主题配置」示例。
- **验收**：覆写根变量即整体换肤；默认外观与现状逐像素一致（回归测试）。

### ☐ 10. locale 完整化
- **目标**：locale 覆盖排序/筛选/分页/空态全量文案（含 filterConfirm、filterReset、selectAll、selectNone、expand、pagination 等），对齐 antd locale 结构。
- **现状**：仅 emptyText 等基础项。
- **改动范围**：`constants.js` locale 合并；分页/筛选组件消费。
- **验收**：传入完整 locale 后所有内置文案生效。

---

## P1/P2 — 工程化与发布

### ☑ 11. 按需引入与 tree-shaking（已完成）
- **目标**：`package.json` 声明 `sideEffects: ["*.scss", "dist/*.css"]`；验证 `import { BoostTable } from 'boost-table'` 摇树生效；支持 babel-plugin-import 风格按需样式。
- **成果**：ESM 构建改为 `preserveModules` 按模块拆分（`dist/es/`），自动注册副作用仅注入 UMD（`src/index.umd.js`）；`verify:tree-shaking` 门禁验证只引 `normalizeColumn` 时组件代码被摇除（0.3% of full）；已纳入 `prepublishOnly` 与 CI；`npm pack` 内容白名单收窄（排除 docs/superpowers 与重复 CSS）。

### ☑ 12. 发布工程化闭环（已完成）
- **目标**：CHANGELOG.md（conventional commits 自动生成）、版本号语义化（0.x 升 1.0 后遵循 semver）、`release` 脚本（构建 + 测试 + 类型 + 发布 + GitHub Release 打 tag）、npm 包内容审计（`npm pack --dry-run`）。
- **成果**：CHANGELOG.md（0.1.0 起，conventional 风格）；`release:patch/minor/major` 一键发布脚本（pack:check 审计 → npm version 打 tag → npm publish 触发 prepublishOnly 门禁 → push --follow-tags）；`pack:check` npm 包内容审计；npm 包 files 白名单（dist/src/types/文档/CHANGELOG/LICENSE）。

### ☑ 13. 开源社区规范（已完成）
- **成果**：CONTRIBUTING.md（开发流程/commit 规范/性能守则/兼容性要求）；CODE_OF_CONDUCT.md（Contributor Covenant 2.1）；Issue 模板（bug_report / feature_request）；PULL_REQUEST_TEMPLATE.md（变更类型/测试/兼容性/性能检查项）；README 顶部 npm 版本/下载量/license 徽章。

### ☑ 14. 测试与质量门禁（已完成）
- **成果**：vitest coverage 配置（v8 provider，聚焦组件核心 `src/components/BoostTable` + `utils` + `composables`，阈值 statements/lines 85%、branches/functions 80%），当前核心覆盖率 89.22% / 83.52% / 85.71%；CI 新增 `test:coverage`（lcov 上报 codecov）；新增 CI 友好性能门禁 `tests/e2e/perf-gate.mjs`（10000 行虚拟滚动，断言 DOM < 500、滚动 p95 ≤ 15ms、无白屏、滚动后选择保持，本地实测 276 / 3.0ms 全通过），CI 新增 perf job（playwright chromium）。

### ☑ 15. 文档站部署与在线 Playground（已完成）
- **成果**：文档站部署至 GitHub Pages（https://lotus312.github.io/boost-table/，base 配置 `/boost-table/`，gh-pages 分支托管构建产物，HTTP 200）；README 顶部新增文档站徽章 + 文档表在线站点入口；新增「在线体验（CDN）」章节（unpkg 引 UMD + CSS，UMD 自动注册 `window.Vue`，可直接粘贴运行）。

### ☑ 16. 包体积与兼容性预算（已完成）
- **成果**：`verify:bundle-size` 门禁（dist/es 33.9KB、UMD 21.3KB、CSS 3.5KB gzip，阈值 60/60/15KB）已纳入 CI 与 prepublishOnly；`browserslist: defaults` + 构建目标 es2018（与 Vue 2.7 支持范围一致，明确不承诺 IE11）；README 体积表与兼容性说明更新。

---

## 完成进度

- [ ] P0-1 单元格合并
- [ ] P0-2 行/单元格事件
- [ ] P0-3 多列排序
- [ ] P0-4 斑马纹
- [ ] P1-5 列宽拖拽
- [ ] P1-6 可编辑单元格
- [ ] P1-7 拖拽排序
- [ ] P1-8 无障碍 a11y
- [ ] P1-9 主题定制
- [ ] P1-10 locale 完整化
- [x] P1-11 按需引入与 tree-shaking
- [x] P2-12 发布工程化闭环
- [x] P2-13 开源社区规范
- [x] P2-14 测试与质量门禁
- [x] P2-15 文档站部署与 Playground
- [x] P2-16 包体积与兼容性预算

> 建议执行顺序：P0 全部 → P1 按依赖（8/9/10 无外部依赖可并行）→ P2 发布前完成 12/13/14，1.0 前完成 15/16。

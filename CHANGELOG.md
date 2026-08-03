# Changelog

本仓库遵循 [Conventional Commits](https://www.conventionalcommits.org/)，版本遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [0.1.0] - 2026-08-03

首个 npm 发布版本。组件由 `EfsTable` 全面更名为 `boost-table`，并完成发布工程化。

### Added

- 组件改名与发布：`EfsTable` → `BoostTable`（类、文件、样式、测试全量重命名），包名 `boost-table`
- 发布产物：ESM（`dist/es/`，按模块拆分支持 tree-shaking）+ UMD（`dist/boost-table.umd.js`，浏览器 `<script>` 直引自动注册）+ CSS（`dist/boost-table.css`）
- `install()` 插件注册，支持 `Vue.use(BoostTable)` 全局引入
- TypeScript 类型声明 `src/types/boost-table.d.ts`，配套类型测试（`npm run test:types`）
- 文档：对外 README、`docs/api.md`、`docs/examples.md`、`docs/migration-guide.md`、`docs/roadmap.md`
- CI 工作流 `.github/workflows/ci.yml`（node 16/18 矩阵：单测 + 类型 + lib 构建）
- `verify:tree-shaking` 门禁：只引工具函数时组件代码被摇除（0.3% of full）

### 功能能力（随 0.1.0 一起交付）

- 虚拟滚动：10,000 行数据 DOM 节点 ~200，p95 ≤ 3.4ms（独立与 qiankun 2.10.16 模式）
- 固定列（sticky 同步滚动）、双渲染器（`<table>` / CSS Grid）
- 分页（client / server / 兼容推断）、单列排序、多选/单选筛选（含自定义 `filterDropdown`）
- Checkbox / Radio 行选择（跨页保留）、树形数据、受控/非受控展开、`expandedRowRender`
- Summary 总计行（普通模式 `<tfoot>` / 虚拟模式独立 Grid）、ellipsis + Tooltip、空数据态、loading / bordered / size / locale
- antd-vue 1.x 兼容层：`customRender`、`column.slots.customRender` 自动适配
- 12 个实例方法（数据查询、选择、展开、滚动）

### Fixed

- 修复 `hasSummary()` 短路导致 summary prop/slot 永不生效
- 修复筛选下拉与分页条数选择器被父容器 `overflow` 截断（DOM teleport 到 `<body>` + 视口边界检测）
- 修复固定列 hover 半透明背景导致的横向滚动透色（固定列使用不透明等效色）
- 修复 jsdom 下 label 点击双重 toggle 导致的筛选测试失败
- 修复 `show-summary` / summary 相关边界场景

### Performance

- `Object.freeze` 冻结表格数据，减少 Vue 2 响应式开销（p95 降低 76%）
- 行选择状态变更只更新对应行，避免全表重渲染
- 单滚动容器统一管理横纵滚动，固定列偏移同步无错位

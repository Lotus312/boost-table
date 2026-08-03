# 贡献指南

感谢你愿意为 boost-table 贡献代码！请花几分钟阅读本指南，确保协作顺畅。

## 项目概览

boost-table 是 **Vue 2** 高性能表格组件，antd-vue 1.x API 兼容，DOM 渲染虚拟滚动，服务于存量 Vue 2 项目在微前端（qiankun）架构升级后的性能问题。

- 技术栈：Vue 2.7 + Vite 4 + Vitest + TypeScript（类型声明）
- 环境约束：Vue `>=2.6.14 <3`、qiankun 2.x（不可变基线）
- 代码组织：`src/components/BoostTable/`（组件）、`src/utils/`（纯函数工具）、`src/styles/`（SCSS）、`src/types/`（`.d.ts`）

## 环境准备

```bash
npm install
```

常用命令：

| 命令 | 说明 |
|---|---|
| `npm run dev` | 功能示例（http://localhost:5173/?demo=features） |
| `npm test` | 单元 + 集成测试（Vitest） |
| `npm run test:types` | TypeScript 类型测试 |
| `npm run build:lib` | lib 构建（ESM + UMD + CSS） |
| `npm run verify:tree-shaking` | tree-shaking 门禁 |
| `npm run pack:check` | npm 包内容审计 |

## 开发流程

1. **Fork + 分支**：从 `main` 切出特性分支，命名如 `feat/cell-merge`、`fix/filter-dropdown`。
2. **开发**：遵循现有代码风格（函数式工具、类级 CSS 选择器、`Object.freeze` 冻结大数据）。
3. **提交**：遵循 [Conventional Commits](https://www.conventionalcommits.org/)：
   - `feat(table): 支持单元格合并` / `fix(table): 修复筛选下拉被截断` / `perf(table): 虚拟滚动增量渲染`
   - 类型范围 `table`，说明聚焦「为什么改」。
4. **测试**：新增功能必须附带测试用例（单测或集成），修改渲染/滚动/选择等核心路径必须保证全量 `npm test` 通过。
5. **PR**：提交 Pull Request，关联对应 Issue，模板勾选完成项。

## 性能守则

本项目核心价值是性能。改动涉及以下路径时，必须验证不劣化：

- 虚拟滚动（`virtualScroll.js`、`BoostTable.vue` 虚拟渲染分支）
- 固定列同步（`stickyUtils.js`）
- 大数据渲染（10,000 行场景，DOM 节点 ≤ ~200，虚拟窗口更新 p95 ≤ 8ms）
- 选择/筛选/排序状态变更（只更新受影响行，不整表重渲染）

验证方式：`npm run dev` 打开性能页（10000 行虚拟滚动），或运行 Playwright 性能用例。

## 兼容性要求

- API 与 antd-vue 1.x 保持兼容：新增 Props/Events/Slots 时同步更新类型声明与迁移指南。
- 虚拟滚动约束（`virtual + rowHeight + scroll.y + 列 width`）不得破坏。
- 新依赖需评估体积与 Vue 2 兼容性，尽量零依赖。

## 文档

功能变更同步更新：

- `README.md`（功能清单勾选）
- `docs/api.md` / `docs/examples.md`（API 与示例）
- `docs/migration-guide.md`（antd-vue 1.x 迁移说明）
- `docs/roadmap.md`（对标计划进度）

## 其他

- 不要提交 `dist/`、`*.tgz`、覆盖率报告等构建产物。
- 问题反馈使用仓库内置的 Issue 模板（bug 报告 / 功能建议）。
- 请阅读并遵守 [Code of Conduct](CODE_OF_CONDUCT.md)。

# CLAUDE.md — BoostTable 项目

## 项目概述

BoostTable 是财资云自研表格组件，替代基于 antd-vue 1.x 改造的 table 组件。
解决性能问题：100 条数据交互卡顿、翻页卡顿、虚拟滚动白屏。

## 技术栈

- Vue 2.7（Options API，兼容 2.6）
- Vite 4 + @vitejs/plugin-vue2
- Vitest + @vue/test-utils（单元测试）
- SCSS（样式）

## 关键约束

- **Vue 2 不可变**：使用 Options API，不用 Composition API
- **qiankun 2.10.16 兼容**：样式用 class 选择器，不用属性选择器
- **CSS 类名前缀**：`boost-table-*`，不用 `ant-table-*`
- **虚拟滚动显式开启**：`virtual: true` + `rowHeight` + `scroll.y`
- **虚拟模式列约束**：所有列必须设置 `width`，否则降级为普通渲染器

## 代码规范

- 组件命名：PascalCase（`BoostTable`、`BoostTableHeader`）
- 标签名：kebab-case（`<boost-table>`）
- Props：kebab-case 传递，camelCase 接收
- Events：kebab-case
- CSS：BEM-like，`boost-table__cell--fixed-left`
- 注释：中文，说明"为什么"而非"是什么"

## 目录结构

```
src/
  components/         # 组件
    BoostTable/         # 主组件
    BoostTableHeader/   # 表头
    BoostTableBody/     # 表体
    BoostTableRow/      # 行
    BoostTableCell/     # 单元格
    SelectionCell/    # 选择单元格
  utils/              # 工具函数
  styles/             # 样式
tests/                # 测试
docs/                 # 文档
.claude/artifacts/    # dev-skills 产物
  designs/            # spec
  plans/              # 实施计划
  fixes/              # bug 修复
```

## dev-skills 工作流

- Spec：`.claude/artifacts/designs/boost-table.md`（已完成，status: ALIGNED）
- Plan：`.claude/artifacts/plans/boost-table.md`（待生成）
- 开发流程：dev-plan → dev-tdd → dev-verify → dev-code-review → dev-finish

## 开发阶段

- **阶段 0**：技术原型（虚拟滚动 + Grid 列宽 + Summary 横向同步）
- **阶段 1**：基础功能（展示、虚拟滚动、固定列、选择、分页）
- **阶段 2**：高级功能（树形、展开、Summary、排序筛选）

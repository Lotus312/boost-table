// Vitest 全局 setup：polyfill ResizeObserver（jsdom 不提供）
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

// 筛选下拉/分页条数弹层通过 DOM teleport 挂载到 <body>。
// vue-test-utils 不会在用例间自动销毁这些 Vue 实例，需在每个用例后清空 body，
// 避免弹层残留导致后续用例 getFilterDropdown()/getSizeMenu() 命中过期节点。
afterEach(() => {
  document.body.innerHTML = '';
});

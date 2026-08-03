/**
 * 筛选下拉与分页条数弹层通过 DOM teleport 挂载到 <body>
 * （规避父容器 overflow / 层级裁剪，见 BoostFilterDropdown / BoostPagination）。
 * 单测中 wrapper.find 无法命中 body 内容，统一通过本 helper 在 document.body 上查找与交互。
 *
 * 用法约定：trigger('click') 打开弹层后，先 await wrapper.vm.$nextTick() 再调用本 helper。
 */

export function getFilterDropdown() {
  return document.body.querySelector('.boost-table-filter-dropdown');
}

export function getFilterItems() {
  const dd = getFilterDropdown();
  return dd ? Array.from(dd.querySelectorAll('.boost-table-filter-item input')) : [];
}

export function getFilterLabels() {
  const dd = getFilterDropdown();
  return dd ? Array.from(dd.querySelectorAll('.boost-table-filter-label')) : [];
}

export function clickFilterLabel(index = 0) {
  const label = getFilterLabels()[index];
  if (!label) throw new Error(`filter label #${index} not found in document.body`);
  label.dispatchEvent(new MouseEvent('click', { bubbles: true }));
}

export function toggleFilterItem(index = 0) {
  const input = getFilterItems()[index];
  if (!input) throw new Error(`filter item #${index} not found in document.body`);
  input.checked = !input.checked;
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

export function confirmFilter() {
  const dd = getFilterDropdown();
  const btn = dd && dd.querySelector('.boost-table-filter-confirm');
  if (!btn) throw new Error('filter confirm button not found in document.body');
  btn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
}

export function resetFilter() {
  const dd = getFilterDropdown();
  const btn = dd && dd.querySelector('.boost-table-filter-reset');
  if (!btn) throw new Error('filter reset button not found in document.body');
  btn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
}

export function getSizeMenu() {
  return document.body.querySelector('.boost-pagination__size-menu');
}

export function getSizeOptions() {
  const menu = getSizeMenu();
  return menu ? Array.from(menu.querySelectorAll('.boost-pagination__size-option')) : [];
}

export function clickSizeOption(index = 0) {
  const option = getSizeOptions()[index];
  if (!option) throw new Error(`size option #${index} not found in document.body`);
  option.dispatchEvent(new MouseEvent('click', { bubbles: true }));
}

export function clickSizeOptionByText(text) {
  const option = getSizeOptions().find((el) => el.textContent.trim() === String(text));
  if (!option) throw new Error(`size option "${text}" not found in document.body`);
  option.dispatchEvent(new MouseEvent('click', { bubbles: true }));
}

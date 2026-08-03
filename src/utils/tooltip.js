/**
 * 全局单例 Tooltip 浮层管理器
 * 用于 ellipsis 单元格 hover 时显示完整内容
 *
 * 设计原则：
 * - 单例模式：body 下仅一个 tooltip DOM，避免大量单元格渲染时的性能开销
 * - 纯 JS + CSS，无框架依赖
 * - 自动定位：在触发元素上方显示，超出视口自动翻转到下方
 */

let tooltipEl = null;
let showTimer = null;
let hideTimer = null;
let currentTarget = null;

const SHOW_DELAY = 100; // hover 延迟显示（ms），避免鼠标快速划过时闪烁
const HIDE_DELAY = 100;
const ARROW_SIZE = 6;
const OFFSET = 4;
const TOOLTIP_PADDING_X = 12;
const TOOLTIP_PADDING_Y = 8;

function ensureTooltipEl() {
  if (tooltipEl) return tooltipEl;

  tooltipEl = document.createElement('div');
  tooltipEl.className = 'boost-table-tooltip';
  tooltipEl.style.cssText = [
    'position: fixed',
    'z-index: 9999',
    'max-width: 480px',
    'min-height: 32px',
    'padding: 6px 12px',
    'font-size: 12px',
    'line-height: 1.6',
    'color: #fff',
    'background: rgba(0, 0, 0, 0.75)',
    'border-radius: 4px',
    'box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15)',
    'pointer-events: none',
    'opacity: 0',
    'transform: translateY(-4px)',
    'transition: opacity 0.15s, transform 0.15s',
    'word-break: break-all',
    'white-space: normal',
    'box-sizing: border-box',
  ].join(';');

  // 箭头
  const arrow = document.createElement('div');
  arrow.className = 'boost-table-tooltip__arrow';
  arrow.style.cssText = [
    'position: absolute',
    'left: 50%',
    'bottom: -5px',
    'width: 0',
    'height: 0',
    'border-left: 5px solid transparent',
    'border-right: 5px solid transparent',
    'border-top: 6px solid rgba(0, 0, 0, 0.75)',
    'transform: translateX(-50%)',
  ].join(';');
  tooltipEl.appendChild(arrow);

  // 内容容器
  const content = document.createElement('div');
  content.className = 'boost-table-tooltip__content';
  tooltipEl.appendChild(content);

  document.body.appendChild(tooltipEl);
  return tooltipEl;
}

function positionTooltip(targetEl) {
  const el = ensureTooltipEl();
  const contentEl = el.querySelector('.boost-table-tooltip__content');
  const arrowEl = el.querySelector('.boost-table-tooltip__arrow');
  const targetRect = targetEl.getBoundingClientRect();
  const tooltipRect = el.getBoundingClientRect();

  const tooltipWidth = tooltipRect.width;
  const tooltipHeight = tooltipRect.height;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  // 水平居中于目标元素
  let left = targetRect.left + (targetRect.width - tooltipWidth) / 2;
  // 边界修正
  left = Math.max(8, Math.min(left, viewportWidth - tooltipWidth - 8));

  // 默认在目标上方
  let top = targetRect.top - tooltipHeight - OFFSET - ARROW_SIZE;
  let placement = 'top';

  // 如果上方空间不足，显示在下方
  if (top < 8) {
    top = targetRect.bottom + OFFSET + ARROW_SIZE;
    placement = 'bottom';
  }

  // 箭头位置跟随目标中心
  const arrowLeft = targetRect.left + targetRect.width / 2 - left;
  arrowEl.style.left = `${Math.max(12, Math.min(arrowLeft, tooltipWidth - 12))}px`;

  if (placement === 'top') {
    arrowEl.style.top = 'auto';
    arrowEl.style.bottom = '-5px';
    arrowEl.style.borderTop = '6px solid rgba(0, 0, 0, 0.75)';
    arrowEl.style.borderBottom = 'none';
  } else {
    arrowEl.style.top = '-5px';
    arrowEl.style.bottom = 'auto';
    arrowEl.style.borderBottom = '6px solid rgba(0, 0, 0, 0.75)';
    arrowEl.style.borderTop = 'none';
  }

  el.style.left = `${left}px`;
  el.style.top = `${top}px`;
}

function show(targetEl, text) {
  clearTimeout(showTimer);
  clearTimeout(hideTimer);
  currentTarget = targetEl;

  showTimer = setTimeout(() => {
    const el = ensureTooltipEl();
    const contentEl = el.querySelector('.boost-table-tooltip__content');
    contentEl.textContent = text;

    // 先设置内容让浏览器计算尺寸（但保持不可见）
    el.style.opacity = '0';
    el.style.transform = 'translateY(-4px)';

    // 等待下一帧计算尺寸后定位
    requestAnimationFrame(() => {
      positionTooltip(targetEl);
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, SHOW_DELAY);
}

function hide() {
  clearTimeout(showTimer);
  clearTimeout(hideTimer);
  currentTarget = null;

  hideTimer = setTimeout(() => {
    if (tooltipEl) {
      tooltipEl.style.opacity = '0';
      tooltipEl.style.transform = 'translateY(-4px)';
    }
  }, HIDE_DELAY);
}

/**
 * 绑定到触发元素（在mouseenter/mouseleave时调用）
 * @param {HTMLElement} el - 触发元素
 * @param {string} text - tooltip 文本内容
 */
function bind(el, text) {
  if (!el || !text) return;
  el.addEventListener('mouseenter', () => show(el, text));
  el.addEventListener('mouseleave', hide);
  // 滚动时隐藏，避免定位错位
  el.addEventListener('DOMMouseScroll', hide, false);
  el.addEventListener('mousewheel', hide, false);
}

export default {
  show,
  hide,
  bind,
};

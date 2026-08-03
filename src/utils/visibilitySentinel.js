/**
 * 轻量 ResizeObserver 哨兵
 * 监听容器尺寸变化，尺寸为 0 时表示容器被 display:none 隐藏
 * 不断开观察，只暂停重计算，恢复时回滚保存的状态
 */

/**
 * 创建可见性哨兵
 * @param {Object} callbacks
 * @param {Function} [callbacks.onVisible] - 从隐藏恢复为可见时触发
 * @param {Function} [callbacks.onHidden] - 从可见变为隐藏时触发
 * @returns {{observe: Function, disconnect: Function, isHidden: Function}}
 */
export function createVisibilitySentinel({ onVisible, onHidden } = {}) {
  let hidden = false;
  let observer = null;
  let target = null;
  let disconnected = false;

  function handleResize(entries) {
    if (disconnected) return;

    const entry = entries[0];
    if (!entry) return;

    const rect = entry.contentRect;
    const isZero = rect.width === 0 || rect.height === 0;

    if (isZero && !hidden) {
      // 可见 → 隐藏
      hidden = true;
      if (onHidden) onHidden();
    } else if (!isZero && hidden) {
      // 隐藏 → 可见
      hidden = false;
      if (onVisible) onVisible();
    }
    // 尺寸非 0 之间变化或连续隐藏，不触发回调
  }

  return {
    observe(el) {
      target = el;
      disconnected = false;
      observer = new ResizeObserver(handleResize);
      observer.observe(el);
    },

    disconnect() {
      disconnected = true;
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      target = null;
    },

    isHidden() {
      return hidden;
    },
  };
}

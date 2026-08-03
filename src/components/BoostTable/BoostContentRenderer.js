/**
 * 安全渲染可能是文本、VNode、VNode 数组或 Vue 组件实例的内容。
 *
 * Vue 2 模板插值会对普通对象调用 JSON.stringify。如果内容中带有
 * VueComponent -> EffectScope -> Watcher -> vm 循环引用，会直接中断整张表的渲染。
 */

function isVNode(value) {
  return Boolean(
    value
    && typeof value === 'object'
    && (
      Object.prototype.hasOwnProperty.call(value, 'tag')
      || Object.prototype.hasOwnProperty.call(value, 'text')
      || Object.prototype.hasOwnProperty.call(value, 'componentOptions')
    )
  );
}

function safeText(value) {
  try {
    return String(value);
  } catch (error) {
    return '';
  }
}

function normalizeChildren(h, value) {
  if (value == null || value === false) return [];
  if (Array.isArray(value)) return value;
  if (isVNode(value)) return [value];

  // 业务项目有时会把 Vue.extend 创建的组件实例作为
  // locale.emptyText 传入。用其构造器创建新 VNode，避免复用已挂载的 $vnode。
  if (value && value._isVue && typeof value.constructor === 'function') {
    return [h(value.constructor, { props: value.$props || {} })];
  }

  return [safeText(value)];
}

export default {
  name: 'BoostContentRenderer',
  functional: true,
  props: {
    content: { default: '' },
  },
  render(h, ctx) {
    const rawContent = ctx.props.content;
    const content = typeof rawContent === 'function' ? rawContent(h) : rawContent;
    return h(
      'span',
      { class: 'boost-table-rendered-content' },
      normalizeChildren(h, content),
    );
  },
};

/**
 * 列标题渲染器。
 *
 * 兼容 antd-vue 1.x `column.slots.title` 命名插槽，并避免将
 * VNode/VNode[] 放入模板插值表达式后触发 Vue 2 `_s()`/JSON.stringify
 * 循环引用错误。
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

function normalizeChildren(content) {
  if (content == null) return [];
  if (Array.isArray(content)) return content;
  if (isVNode(content)) return [content];
  if (typeof content === 'string' || typeof content === 'number') {
    return [String(content)];
  }
  // 未知对象（例如误传的组件实例）不进入 Vue 的 JSON 序列化。
  return [String(content)];
}

export default {
  name: 'BoostColumnTitle',
  functional: true,
  props: {
    column: { type: Object, default: () => ({}) },
    scopedSlots: { type: Object, default: () => ({}) },
    normalSlots: { type: Object, default: () => ({}) },
  },
  render(h, ctx) {
    const { column, scopedSlots, normalSlots } = ctx.props;
    const slotName = column
      && column.slots
      && typeof column.slots.title === 'string'
      ? column.slots.title
      : undefined;

    let content;
    if (slotName) {
      // title 本来是普通命名插槽，优先取 $slots；同时兼容业务将
      // slots.title 和 scopedSlots.customRender 指向同一个作用域插槽的写法。
      content = normalSlots && normalSlots[slotName];
      if (content == null && scopedSlots && typeof scopedSlots[slotName] === 'function') {
        content = scopedSlots[slotName]({ title: column.title, column });
      }
    }

    if (content == null) {
      content = typeof column.title === 'function'
        ? column.title({ title: column.title, column, h })
        : column.title;
    }

    return h(
      'span',
      { class: 'boost-table-column-title' },
      normalizeChildren(content),
    );
  },
};

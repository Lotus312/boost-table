// 通用 slot 函数渲染器：将 scoped slot 函数转为 VNode
export default {
  name: 'SlotFnRenderer',
  functional: true,
  props: {
    fn: { type: Function, required: true },
    scope: { type: Object, default: () => ({}) },
  },
  render(h, ctx) {
    const { fn, scope } = ctx.props;
    const result = fn(scope);
    if (result == null) return h();
    if (Array.isArray(result)) return result;
    return [result];
  },
};

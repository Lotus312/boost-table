// 展开行内容渲染器（函数式组件）
// 兼容 expandedRowRender 返回字符串或 VNode
export default {
  name: 'BoostExpandedRow',
  functional: true,
  props: {
    render: { type: Function, required: true },
    record: { type: Object, required: true },
    index: { type: Number, default: 0 },
  },
  render(h, ctx) {
    const { render, record, index } = ctx.props;
    const result = render(record, index);
    if (result == null) return h();
    if (typeof result === 'string') {
      return h('span', result);
    }
    return result;
  },
};

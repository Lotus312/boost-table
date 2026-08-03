export default {
  name: 'BoostExpandIcon',
  functional: true,
  props: {
    renderer: { type: Function, required: true },
    expanded: { type: Boolean, default: false },
    expandable: { type: Boolean, default: false },
    needIndentSpaced: { type: Boolean, default: false },
    record: { type: Object, required: true },
  },
  render(h, { props, listeners }) {
    const onExpand = (record, event) => {
      if (event && typeof event.stopPropagation === 'function') {
        event.stopPropagation();
      }
      const listener = listeners.expand;
      if (Array.isArray(listener)) {
        listener.forEach((fn) => fn(record, event));
      } else if (typeof listener === 'function') {
        listener(record, event);
      }
    };
    const rendered = props.renderer({
      prefixCls: 'boost-table',
      expanded: props.expanded,
      expandable: props.expandable,
      needIndentSpaced: props.needIndentSpaced,
      record: props.record,
      onExpand,
    });
    return rendered || h();
  },
};

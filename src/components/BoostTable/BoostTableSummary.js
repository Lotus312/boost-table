function renderCellContent(h, slotFn, context, column, columnIndex, text) {
  const content = slotFn
    ? slotFn({
      ...context,
      column,
      columnIndex,
      text,
    })
    : text;

  if (content == null) return [];
  if (Array.isArray(content)) return content;
  if (typeof content === 'object') return [content];
  return [String(content)];
}

function renderFullContent(content) {
  if (content == null) return [];
  return Array.isArray(content) ? content : [content];
}

export default {
  name: 'BoostTableSummary',
  functional: true,
  props: {
    mode: { type: String, required: true },
    columns: { type: Array, default: () => [] },
    hasSelection: { type: Boolean, default: false },
    selectionFixed: { type: Boolean, default: false },
    selectionStyle: { type: Object, default: () => ({}) },
    gridTemplate: { type: String, default: '' },
    values: { type: Object, default: () => ({}) },
    fullContent: { default: null },
    slotFn: { type: Function, default: null },
    context: { type: Object, default: () => ({}) },
    cellClasses: { type: Array, default: () => [] },
    cellStyles: { type: Array, default: () => [] },
  },
  render(h, { props }) {
    const isVirtual = props.mode === 'virtual';
    const cellTag = isVirtual ? 'div' : 'td';
    const totalColumns = props.columns.length + (props.hasSelection ? 1 : 0);

    if (props.fullContent != null) {
      const fullCell = h(cellTag, {
        class: 'boost-table-summary__full-cell',
        attrs: isVirtual ? {} : { colspan: totalColumns },
        style: isVirtual ? { gridColumn: '1 / -1' } : {},
      }, renderFullContent(props.fullContent));
      return isVirtual
        ? h('div', {
          class: ['boost-table-summary', 'boost-table-summary--virtual'],
          style: {
            display: 'grid',
            gridTemplateColumns: props.gridTemplate,
            position: 'sticky',
            bottom: '0px',
            zIndex: 10,
          },
        }, [fullCell])
        : h('tfoot', {
          class: ['boost-table-summary', 'boost-table-summary--normal'],
        }, [h('tr', { class: 'boost-table-summary__row' }, [fullCell])]);
    }

    const cells = [];
    if (props.hasSelection) {
      cells.push(h(cellTag, {
        key: '__selection__',
        class: [
          'boost-table-summary__cell',
          'boost-table-cell--selection',
          props.selectionFixed ? 'boost-table-cell--fixed-left' : '',
        ],
        style: props.selectionStyle,
      }, renderCellContent(
        h,
        props.slotFn,
        props.context,
        null,
        -1,
        '',
      )));
    }

    props.columns.forEach((column, index) => {
      const key = column.key || column.dataIndex || index;
      const text = props.values[key] != null
        ? props.values[key]
        : props.values[column.dataIndex];
      cells.push(h(cellTag, {
        key,
        class: ['boost-table-summary__cell', props.cellClasses[index]],
        style: props.cellStyles[index],
      }, renderCellContent(
        h,
        props.slotFn,
        props.context,
        column,
        index,
        text,
      )));
    });

    if (isVirtual) {
      return h('div', {
        class: ['boost-table-summary', 'boost-table-summary--virtual'],
        style: {
          display: 'grid',
          gridTemplateColumns: props.gridTemplate,
          position: 'sticky',
          bottom: '0px',
          zIndex: 10,
        },
      }, cells);
    }

    return h('tfoot', {
      class: ['boost-table-summary', 'boost-table-summary--normal'],
    }, [h('tr', { class: 'boost-table-summary__row' }, cells)]);
  },
};

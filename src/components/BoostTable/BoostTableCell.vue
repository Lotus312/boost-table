<script>
import { resolveColumnRender } from '../../utils/compatLayer';

/**
 * BoostTableCell - 函数式单元格组件
 *
 * 渲染优先级：bodyCell 插槽 > column.render > column.customRender
 * > column.slots.customRender > 原始 text
 * 函数式组件无实例化开销，适合虚拟滚动场景下大量单元格渲染。
 *
 * render / slotFn 签名：({ text, record, column, index, h }) => VNode | string | number | null
 */
export default {
  name: 'BoostTableCell',
  functional: true,
  props: {
    // 单元格原始值
    text: { default: '' },
    // 当行数据
    record: { type: Object, default: () => ({}) },
    // 列配置
    column: { type: Object, default: () => ({}) },
    // 行索引
    index: { type: Number, default: 0 },
    // bodyCell 插槽函数（来自 BoostTable 的 $scopedSlots.bodyCell）
    slotFn: { type: Function, default: null },
    // antd-vue 1.x column.slots.customRender 指向的旧作用域插槽集合
    compatScopedSlots: { type: Object, default: () => ({}) },
  },
  render(h, ctx) {
    const {
      text,
      record,
      column,
      index,
      slotFn,
      compatScopedSlots,
    } = ctx.props;
    const renderFn = resolveColumnRender(column, compatScopedSlots);

    // 解析内容，优先级：slotFn > renderFn > text
    // bodyCell 全局插槽：返回 undefined 表示"未处理该列"，回退到 renderFn/text；
    //                    返回 null/''/VNode/字符串 表示"已接管"，使用返回值（null/'' 渲染空）
    // column.render：列级显式定义，任何返回值都视为接管（null/undefined 渲染空）
    let content;
    if (typeof slotFn === 'function') {
      const slotContent = slotFn({ text, record, column, index });
      if (slotContent !== undefined) {
        content = slotContent;
      }
    }
    if (content === undefined) {
      if (renderFn) {
        content = renderFn({ text, record, column, index, h });
      } else {
        content = text;
      }
    }

    // VNode / VNode 数组直接返回（自定义内容由用户自行处理tooltip）
    if (content != null && typeof content === 'object') {
      return content;
    }
    // 字符串/数字/null → 用 span 包装
    // （Vue 2 函数式组件 render 不能返回裸字符串，需包装为 VNode）
    const textContent = content == null ? '' : String(content);
    const spanAttrs = {};
    const spanClass = [];
    // 当列设置了 ellipsis 且内容为纯文本时，添加标记用于 tooltip 事件委托
    if (column.ellipsis && textContent) {
      spanAttrs['data-boost-tooltip'] = textContent;
      spanClass.push('boost-table-cell-content');
    }
    return h('span', { attrs: spanAttrs, class: spanClass }, textContent);
  },
};
</script>

/**
 * BoostSorterIcon - 排序图标函数式组件
 *
 * 统一双三角形排序图标，CSS 控制颜色区分状态：
 * - 未激活：灰色
 * - ascend：上三角高亮
 * - descend：下三角高亮
 *
 * 函数式组件无实例化开销，适合虚拟滚动场景。
 */
export default {
  name: 'BoostSorterIcon',
  functional: true,
  props: {
    active: { type: Boolean, default: false },
    order: { type: String, default: null }, // 'ascend' | 'descend' | null
  },
  render(h, ctx) {
    const { active, order } = ctx.props;
    const isAscend = active && order === 'ascend';
    const isDescend = active && order === 'descend';

    return h('svg', {
      class: 'boost-table-sorter-icon',
      attrs: {
        width: '14',
        height: '14',
        viewBox: '0 0 12 12',
        xmlns: 'http://www.w3.org/2000/svg',
      },
    }, [
      h('path', {
        class: {
          'boost-table-column-sorter-up': true,
          on: isAscend,
        },
        attrs: {
          d: 'M6.35355339,0.353553391 L9.3890873,3.3890873 C9.58434944,3.58434944 9.58434944,3.90093193 9.3890873,4.09619408 C9.29531911,4.18996227 9.16814215,4.24264069 9.03553391,4.24264069 L2.96446609,4.24264069 C2.68832372,4.24264069 2.46446609,4.01878306 2.46446609,3.74264069 C2.46446609,3.61003244 2.51714451,3.48285549 2.6109127,3.3890873 L5.64644661,0.353553391 C5.84170876,0.158291245 6.15829124,0.158291245 6.35355339,0.353553391 Z',
        },
      }),
      h('path', {
        class: {
          'boost-table-column-sorter-down': true,
          on: isDescend,
        },
        attrs: {
          d: 'M5.64644661,11.6464466 L2.6109127,8.6109127 C2.41565056,8.41565056 2.41565056,8.09906807 2.6109127,7.90380592 C2.70468089,7.81003773 2.83185785,7.75735931 2.96446609,7.75735931 L9.03553391,7.75735931 C9.31167628,7.75735931 9.53553391,7.98121694 9.53553391,8.25735931 C9.53553391,8.38996756 9.48285549,8.51714451 9.3890873,8.6109127 L6.35355339,11.6464466 C6.15829124,11.8417088 5.84170876,11.8417088 5.64644661,11.6464466 Z',
        },
      }),
    ]);
  },
};

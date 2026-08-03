import { mount } from '@vue/test-utils';
import BoostTableCell from '../../src/components/BoostTable/BoostTableCell.vue';

describe('BoostTableCell', () => {
  it('渲染普通文本', () => {
    const wrapper = mount(BoostTableCell, {
      propsData: {
        text: 'hello',
        record: { id: 1 },
        column: { dataIndex: 'name' },
        index: 0,
      },
    });
    expect(wrapper.text()).toBe('hello');
  });

  it('text 为 null 渲染空', () => {
    const wrapper = mount(BoostTableCell, {
      propsData: { text: null, record: {}, column: {}, index: 0 },
    });
    expect(wrapper.text()).toBe('');
  });

  it('text 为 undefined 渲染空', () => {
    const wrapper = mount(BoostTableCell, {
      propsData: { text: undefined, record: {}, column: {}, index: 0 },
    });
    expect(wrapper.text()).toBe('');
  });

  it('column.render 返回字符串', () => {
    const wrapper = mount(BoostTableCell, {
      propsData: {
        text: '张三',
        record: { name: '张三' },
        column: {
          dataIndex: 'name',
          render: ({ text }) => `[${text}]`,
        },
        index: 0,
      },
    });
    expect(wrapper.text()).toBe('[张三]');
  });

  it('column.render 返回 VNode', () => {
    const wrapper = mount(BoostTableCell, {
      propsData: {
        text: 'link',
        record: { name: '链接' },
        column: {
          dataIndex: 'name',
          render: ({ text, h }) => h('a', { class: 'my-link' }, text),
        },
        index: 0,
      },
    });
    expect(wrapper.find('a.my-link').exists()).toBe(true);
    expect(wrapper.find('a.my-link').text()).toBe('link');
  });

  it('column.render 返回 null 渲染空', () => {
    const wrapper = mount(BoostTableCell, {
      propsData: {
        text: 'raw',
        record: {},
        column: { render: () => null },
        index: 0,
      },
    });
    expect(wrapper.text()).toBe('');
  });

  it('column.render 接收 { text, record, column, index, h }', () => {
    const received = {};
    mount(BoostTableCell, {
      propsData: {
        text: 'T',
        record: { id: 9 },
        column: {
          dataIndex: 'id',
          render: (ctx) => {
            Object.assign(received, ctx);
            return 'x';
          },
        },
        index: 5,
      },
    });
    expect(received.text).toBe('T');
    expect(received.record).toEqual({ id: 9 });
    expect(received.index).toBe(5);
    expect(typeof received.h).toBe('function');
  });

  it('slotFn 优先于 column.render', () => {
    const wrapper = mount(BoostTableCell, {
      propsData: {
        text: '张三',
        record: { name: '张三' },
        column: {
          dataIndex: 'name',
          render: ({ text }) => `[render:${text}]`,
        },
        index: 2,
        slotFn: ({ text, index }) => `[slot:${text}:${index}]`,
      },
    });
    expect(wrapper.text()).toBe('[slot:张三:2]');
  });

  it('slotFn 接收 { text, record, column, index }', () => {
    const received = {};
    mount(BoostTableCell, {
      propsData: {
        text: 'T',
        record: { id: 9 },
        column: { dataIndex: 'id' },
        index: 5,
        slotFn: (ctx) => {
          Object.assign(received, ctx);
          return 'slot';
        },
      },
    });
    expect(received).toEqual({
      text: 'T',
      record: { id: 9 },
      column: { dataIndex: 'id' },
      index: 5,
    });
  });

  it('slotFn 返回 null 渲染空（接管渲染不回退 text）', () => {
    const wrapper = mount(BoostTableCell, {
      propsData: {
        text: 'T',
        record: {},
        column: {},
        index: 0,
        slotFn: () => null,
      },
    });
    expect(wrapper.text()).toBe('');
  });
});

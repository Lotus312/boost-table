import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';
import {
  getSizeMenu,
  getSizeOptions,
  clickSizeOptionByText,
} from '../helpers/popover';

/**
 * Step 18-3: showSizeChanger / pageSizeOptions
 */
describe('BoostTable 分页 - 每页条数选择器', () => {
  const columns = [{ title: '姓名', dataIndex: 'name', width: 150 }];
  const dataSource = Array.from({ length: 25 }).map((_, i) => ({
    key: i,
    name: `用户${i}`,
  }));

  it('showSizeChanger=false（默认）→ 不渲染选择器', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        pagination: { mode: 'client', pageSize: 10, current: 1 },
      },
    });
    expect(wrapper.find('.boost-pagination__size-changer').exists()).toBe(false);
  });

  it('showSizeChanger=true → 渲染自定义选择器与设计稿箭头', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        pagination: {
          mode: 'client',
          pageSize: 10,
          current: 1,
          showSizeChanger: true,
        },
      },
    });
    expect(wrapper.find('.boost-pagination__size-changer').exists()).toBe(true);
    expect(wrapper.find('.boost-pagination__size-label').text()).toBe('每页');
    expect(wrapper.find('.boost-pagination__size-changer').text()).toBe('10');
    expect(wrapper.find('.boost-pagination__size-changer').element.tagName).toBe('BUTTON');
    expect(wrapper.find('.boost-pagination__size-icon').attributes('src')).toContain('ic_down.svg');
    expect(wrapper.find('.boost-pagination__size-unit').text()).toBe('条');
  });

  it('总数与每页条数按设计稿组合在页码前展示', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        pagination: {
          mode: 'client',
          pageSize: 20,
          current: 1,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
        },
      },
    });
    const info = wrapper.find('.boost-pagination__info');
    const prev = wrapper.find('.boost-pagination__prev');
    expect(info.find('.boost-pagination__total').text()).toBe('共 25 条');
    expect(info.find('.boost-pagination__size-label').text()).toBe('，每页');
    expect(info.find('.boost-pagination__size-changer').text()).toBe('20');
    expect(info.find('.boost-pagination__size-unit').text()).toBe('条');
    expect(info.element.compareDocumentPosition(prev.element) & Node.DOCUMENT_POSITION_FOLLOWING)
      .toBeTruthy();
  });

  it('默认 pageSizeOptions = [10, 20, 50, 100]', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        pagination: {
          mode: 'client',
          pageSize: 10,
          current: 1,
          showSizeChanger: true,
        },
      },
    });
    await wrapper.find('.boost-pagination__size-changer').trigger('click');
    await wrapper.vm.$nextTick();
    const options = getSizeOptions();
    expect(options).toHaveLength(4);
    expect(options[0].textContent.trim()).toBe('10');
    expect(options[1].textContent.trim()).toBe('20');
    expect(options[2].textContent.trim()).toBe('50');
    expect(options[3].textContent.trim()).toBe('100');
  });

  it('自定义 pageSizeOptions', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        pagination: {
          mode: 'client',
          pageSize: 10,
          current: 1,
          showSizeChanger: true,
          pageSizeOptions: ['5', '10', '15'],
        },
      },
    });
    await wrapper.find('.boost-pagination__size-changer').trigger('click');
    await wrapper.vm.$nextTick();
    const options = getSizeOptions();
    expect(options).toHaveLength(3);
    expect(options[0].textContent.trim()).toBe('5');
    expect(options[1].textContent.trim()).toBe('10');
    expect(options[2].textContent.trim()).toBe('15');
  });

  it('切换 pageSize → emit update:pageSize + onShowSizeChange + current 回到 1', async () => {
    const onShowSizeChange = vi.fn();
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        pagination: {
          mode: 'client',
          pageSize: 10,
          current: 2,
          showSizeChanger: true,
          onShowSizeChange,
        },
      },
    });
    await wrapper.find('.boost-pagination__size-changer').trigger('click');
    await wrapper.vm.$nextTick();
    clickSizeOptionByText('20');
    await wrapper.vm.$nextTick();

    // emit update:pageSize
    const sizeEmitted = wrapper.emitted('update:pageSize');
    expect(sizeEmitted).toBeTruthy();
    expect(sizeEmitted[sizeEmitted.length - 1][0]).toBe(20);

    // current 回到 1
    const currentEmitted = wrapper.emitted('update:current');
    expect(currentEmitted).toBeTruthy();
    expect(currentEmitted[currentEmitted.length - 1][0]).toBe(1);

    // onShowSizeChange 回调
    expect(onShowSizeChange).toHaveBeenCalledTimes(1);
    expect(onShowSizeChange.mock.calls[0][0]).toBe(1); // current 回到 1
    expect(onShowSizeChange.mock.calls[0][1]).toBe(20); // size

    // change 事件
    const changeEmitted = wrapper.emitted('change');
    expect(changeEmitted).toBeTruthy();
    const changeArgs = changeEmitted[changeEmitted.length - 1];
    expect(changeArgs[0].pageSize).toBe(20);
    expect(changeArgs[0].current).toBe(1);
  });

  it('点击组件外部会关闭下拉层', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        pagination: {
          mode: 'client', pageSize: 10, current: 1, showSizeChanger: true,
        },
      },
    });
    await wrapper.find('.boost-pagination__size-changer').trigger('click');
    await wrapper.vm.$nextTick();
    expect(getSizeMenu()).not.toBeNull();

    document.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await wrapper.vm.$nextTick();

    expect(getSizeMenu()).toBeNull();
  });

  it('支持方向键展开并用 Enter 选择', async () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns,
        dataSource,
        pagination: {
          mode: 'client', pageSize: 10, current: 2, showSizeChanger: true,
        },
      },
    });
    const trigger = wrapper.find('.boost-pagination__size-changer');
    await trigger.trigger('keydown', { key: 'ArrowDown' });
    await trigger.trigger('keydown', { key: 'ArrowDown' });
    await trigger.trigger('keydown', { key: 'Enter' });

    const sizeEmitted = wrapper.emitted('update:pageSize');
    expect(sizeEmitted[sizeEmitted.length - 1][0]).toBe(20);
    expect(wrapper.find('.boost-pagination__size-menu').exists()).toBe(false);
  });
});

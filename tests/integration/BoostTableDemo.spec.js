import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import BoostTableDemo from '../../src/components/BoostTableDemo.vue';

function findTab(wrapper, label) {
  return wrapper.findAll('.demo-tab').wrappers.find(button => button.text() === label);
}

describe('BoostTable 使用示例', () => {
  it('五个场景可切换，bodyCell 非目标列保留原始内容', async () => {
    const wrapper = mount(BoostTableDemo);

    expect(wrapper.findAll('tbody .boost-table-row')).toHaveLength(10);

    await findTab(wrapper, '排序筛选').trigger('click');
    const cells = wrapper.findAll('.boost-table-td');
    // 排序筛选 tab 默认未触发排序，数据按原始顺序展示
    // 验证 bodyCell 插槽渲染：status 列应包含 .status-tag
    expect(cells.at(0).text()).toBe('项目 A');
    expect(cells.at(1).text()).toBe('5000');
    const statusCell = cells.at(2);
    expect(statusCell.find('.status-tag').exists()).toBe(true);
    expect(statusCell.find('.status-tag').text()).toBe('启用');

    await findTab(wrapper, '树形表格').trigger('click');
    expect(wrapper.text()).toContain('子节点 1-1');

    await findTab(wrapper, 'Summary').trigger('click');
    expect(wrapper.find('tfoot.boost-table-summary').text()).toContain('合计');
    expect(wrapper.find('tfoot.boost-table-summary').text()).toContain('25000');

    await findTab(wrapper, '虚拟滚动').trigger('click');
    expect(wrapper.find('.boost-table-scroll-container').exists()).toBe(true);
    expect(wrapper.vm.$refs.virtualTableRef).toBeTruthy();
  });
});

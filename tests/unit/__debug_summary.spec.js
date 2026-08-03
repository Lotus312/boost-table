import { mount } from '@vue/test-utils';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

describe('debug summary', () => {
  it('inspect', () => {
    const columns = [
      { dataIndex: 'name', title: '姓名', width: 200, fixed: 'left' },
      { dataIndex: 'age', title: '年龄', width: 100 },
      { dataIndex: 'amount', title: '金额', width: 120, fixed: 'right' },
    ];
    const data = [
      { key: 1, name: 'Alice', age: 28, amount: 1000 },
    ];
    const summary = { name: '合计', amount: '6,000.00' };
    const wrapper = mount(BoostTable, {
      propsData: { columns, dataSource: data, summary },
    });
    const vm = wrapper.vm;
    console.log('hasSummary =', vm.hasSummary);
    console.log('showSummary =', vm.showSummary);
    console.log('summary prop =', vm.summary);
    console.log('summarySlotFn =', vm.summarySlotFn);
    console.log('resolvedSummary =', JSON.stringify(vm.resolvedSummary));
    console.log('summaryValues =', JSON.stringify(vm.summaryValues));
    const html = wrapper.html();
    console.log('has tfoot =', html.includes('<tfoot'));
    console.log('has boost-table-summary =', html.includes('boost-table-summary'));
    console.log('has table content =', html.includes('boost-table-content'));
    // 输出 body 前 600 字符
    console.log('HTML head:', html.slice(0, 600));
  });
});

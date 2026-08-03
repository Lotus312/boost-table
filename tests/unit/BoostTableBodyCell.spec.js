import { mount } from '@vue/test-utils';
import BoostTable from '../../src/components/BoostTable/BoostTable.vue';

/**
 * bodyCell 插槽 + column.render 集成测试
 * 验证 BoostTable 层面的自定义单元格渲染（通过 BoostTableCell 透传）
 */
describe('BoostTable bodyCell 插槽与 render', () => {
  const columns = [
    { title: '姓名', dataIndex: 'name', width: 150 },
    { title: '年龄', dataIndex: 'age', width: 100 },
  ];
  const dataSource = [
    { key: 1, name: '张三', age: 20 },
    { key: 2, name: '李四', age: 25 },
  ];

  it('column.render 返回字符串（普通模式）', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: [
          {
            title: '姓名',
            dataIndex: 'name',
            width: 100,
            render: ({ text }) => `[${text}]`,
          },
        ],
        dataSource: [{ key: 1, name: '张三' }],
      },
    });
    expect(wrapper.text()).toContain('[张三]');
  });

  it('column.render 返回 VNode（普通模式）', () => {
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: [
          {
            title: '姓名',
            dataIndex: 'name',
            width: 100,
            render: ({ text, h }) => h('a', { class: 'render-link' }, text),
          },
        ],
        dataSource: [{ key: 1, name: '链接' }],
      },
    });
    expect(wrapper.find('a.render-link').exists()).toBe(true);
    expect(wrapper.find('a.render-link').text()).toBe('链接');
  });

  it('bodyCell 插槽自定义渲染（普通模式）', () => {
    const Wrapper = {
      components: { BoostTable },
      template: `
        <boost-table :columns="columns" :data-source="dataSource">
          <template #bodyCell="props">
            <span class="cell-custom">{{ props.text }}!</span>
          </template>
        </boost-table>
      `,
      data() {
        return { columns, dataSource };
      },
    };
    const wrapper = mount(Wrapper);
    const cells = wrapper.findAll('.cell-custom');
    expect(cells.length).toBe(4); // 2 行 × 2 列
    expect(cells.at(0).text()).toBe('张三!');
    expect(cells.at(1).text()).toBe('20!');
  });

  it('bodyCell 插槽接收 { text, record, column, index }', () => {
    const Wrapper = {
      components: { BoostTable },
      template: `
        <boost-table :columns="columns" :data-source="dataSource">
          <template #bodyCell="props">
            <span
              class="cell-custom"
              :data-index="props.index"
              :data-name="props.record.name"
              :data-col="props.column.dataIndex"
            >{{ props.text }}</span>
          </template>
        </boost-table>
      `,
      data() {
        return { columns, dataSource };
      },
    };
    const wrapper = mount(Wrapper);
    const firstCell = wrapper.findAll('.cell-custom').at(0);
    expect(firstCell.attributes('data-index')).toBe('0');
    expect(firstCell.attributes('data-name')).toBe('张三');
    expect(firstCell.attributes('data-col')).toBe('name');
  });

  it('bodyCell 插槽优先于 column.render', () => {
    const Wrapper = {
      components: { BoostTable },
      template: `
        <boost-table :columns="renderColumns" :data-source="dataSource">
          <template #bodyCell="props">
            <span class="from-slot">{{ props.text }}</span>
          </template>
        </boost-table>
      `,
      data() {
        return {
          dataSource,
          renderColumns: [
            {
              title: '姓名',
              dataIndex: 'name',
              width: 100,
              render: ({ text }) => `render:${text}`,
            },
          ],
        };
      },
    };
    const wrapper = mount(Wrapper);
    expect(wrapper.find('.from-slot').exists()).toBe(true);
    expect(wrapper.find('.from-slot').text()).toBe('张三');
    // render 结果不应出现
    expect(wrapper.text()).not.toContain('render:张三');
  });

  it('bodyCell 插槽在虚拟模式下工作', () => {
    const bigData = Array.from({ length: 1000 }).map((_, i) => ({
      key: i,
      name: `用户${i}`,
      age: 20 + (i % 50),
    }));
    const Wrapper = {
      components: { BoostTable },
      template: `
        <boost-table
          :columns="columns"
          :data-source="dataSource"
          :virtual="true"
          :row-height="36"
          :scroll="{ y: 400 }"
        >
          <template #bodyCell="props">
            <span class="cell-virtual">{{ props.text }}</span>
          </template>
        </boost-table>
      `,
      data() {
        return { columns, dataSource: bigData };
      },
    };
    const wrapper = mount(Wrapper);
    // 虚拟模式渲染可见行的单元格
    const cells = wrapper.findAll('.cell-virtual');
    expect(cells.length).toBeGreaterThan(0);
    // 不应渲染 <table>
    expect(wrapper.find('table').exists()).toBe(false);
  });

  it('虚拟模式 bodyCell 插槽 index 为真实行索引', () => {
    const bigData = Array.from({ length: 1000 }).map((_, i) => ({
      key: i,
      name: `用户${i}`,
    }));
    const Wrapper = {
      components: { BoostTable },
      template: `
        <boost-table
          :columns="singleCol"
          :data-source="dataSource"
          :virtual="true"
          :row-height="36"
          :scroll="{ y: 144 }"
        >
          <template #bodyCell="props">
            <span class="cell-idx" :data-idx="props.index">{{ props.text }}</span>
          </template>
        </boost-table>
      `,
      data() {
        return {
          singleCol: [{ title: '姓名', dataIndex: 'name', width: 200 }],
          dataSource: bigData,
        };
      },
    };
    const wrapper = mount(Wrapper);
    const cells = wrapper.findAll('.cell-idx');
    // 初始 scrollTop=0，可见行从 index 0 开始
    const firstIdx = parseInt(cells.at(0).attributes('data-idx'), 10);
    expect(firstIdx).toBe(0);
    // index 应连续递增
    const secondIdx = parseInt(cells.at(1).attributes('data-idx'), 10);
    expect(secondIdx).toBe(firstIdx + 1);
  });

  it('无 bodyCell 插槽时 column.render 正常工作（虚拟模式）', () => {
    const bigData = Array.from({ length: 1000 }).map((_, i) => ({
      key: i,
      name: `用户${i}`,
    }));
    const wrapper = mount(BoostTable, {
      propsData: {
        columns: [
          {
            title: '姓名',
            dataIndex: 'name',
            width: 200,
            render: ({ text }) => `<${text}>`,
          },
        ],
        dataSource: bigData,
        virtual: true,
        rowHeight: 36,
        scroll: { y: 144 },
      },
    });
    expect(wrapper.text()).toContain('<用户0>');
    expect(wrapper.find('table').exists()).toBe(false);
  });
});

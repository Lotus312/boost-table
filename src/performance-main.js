import Vue from 'vue';
import BoostTablePerformanceHarness from './components/BoostTablePerformanceHarness.vue';
import './styles/boost-table.scss';

Vue.config.productionTip = false;

let instance = null;

function render(props = {}) {
  const { container, onPerformanceReady } = props;
  const mountPoint = container
    ? container.querySelector('#performance-app')
    : document.querySelector('#performance-app');

  if (!mountPoint) {
    throw new Error('[boost-table-performance] 未找到挂载点 #performance-app');
  }

  instance = new Vue({
    render: (h) => h(BoostTablePerformanceHarness, {
      props: {
        embedded: Boolean(container),
        onReady: onPerformanceReady,
      },
    }),
  }).$mount(mountPoint);
}

if (!window.__POWERED_BY_QIANKUN__) {
  render();
}

export async function bootstrap() {}

export async function mount(props) {
  render(props);
}

export async function unmount() {
  if (!instance) return;
  instance.$destroy();
  instance.$el.innerHTML = '';
  instance = null;
}

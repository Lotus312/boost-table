import Vue from 'vue';
import App from './App.vue';
import './styles/boost-table.scss';

Vue.config.productionTip = false;

let instance = null;

function render(props = {}) {
  const { container } = props;
  const mountPoint = container
    ? container.querySelector('#app')
    : document.querySelector('#app');

  if (!mountPoint) {
    throw new Error('[boost-table] 未找到应用挂载点 #app');
  }

  instance = new Vue({
    render: (h) => h(App),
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

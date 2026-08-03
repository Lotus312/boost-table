// BoostTable UMD 专用入口：浏览器 <script> 直引时自动注册到 window.Vue
// 自动注册是副作用，仅注入 UMD 构建，避免破坏 ESM 的 tree-shaking
import BoostTable from './components/BoostTable/BoostTable.vue';
import { normalizeColumn, normalizeColumns } from './utils/compatLayer';
import './styles/boost-table.scss';

// Vue 2 插件式全局注册：Vue.use(BoostTable) 后可用 <boost-table>
const install = (Vue) => {
  if (install.installed) return;
  install.installed = true;
  Vue.component(BoostTable.name || 'BoostTable', BoostTable);
};

// 浏览器 <script> 直引时自动注册（配合 UMD 构建）
if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue);
}

export default BoostTable;
export { BoostTable, normalizeColumn, normalizeColumns, install };

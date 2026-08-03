// BoostTable 组件库入口（供外部引用，不含 App / qiankun 逻辑）
//
// 注意：本文件必须保持无副作用（仅导出），否则会破坏 tree-shaking——
// 浏览器 <script> 直引场景的自动注册逻辑在 index.umd.js（仅 UMD 构建注入）。
import BoostTable from './components/BoostTable/BoostTable.vue';
import { normalizeColumn, normalizeColumns } from './utils/compatLayer';
import './styles/boost-table.scss';

// Vue 2 插件式全局注册：Vue.use(BoostTable) 后可用 <boost-table>
const install = (Vue) => {
  if (install.installed) return;
  install.installed = true;
  Vue.component(BoostTable.name || 'BoostTable', BoostTable);
};

export default BoostTable;
export { BoostTable, normalizeColumn, normalizeColumns, install };

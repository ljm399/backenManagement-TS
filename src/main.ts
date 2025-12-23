import { createApp } from 'vue';
import 'normalize.css';
import './assets/css/index.less';
import App from './App.vue';
import router from '@/router/index.ts';
import registerStore from './store';

import icons from './global/register-icons';
import useLoginStore from '@/store/login/login.ts';

// import 'element-plus/dist/index.css'

// 3.图标全局注册

// 如果您正在使用CDN引入，请删除下面一行。
// import * as ElementPlusIconsVue from '@element-plus/icons-vue'
//
// const app = createApp(App)
// for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
//   app.component(key, component)
// }
console.log('1111');
const app = createApp(App);
app.use(icons);
app.use(registerStore);
app.use(router);
app.mount('#app');

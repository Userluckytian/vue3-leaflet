import { createApp } from 'vue'
import './style.css'
import './style.scss'
import App from './App.vue'
import '@/theme/index.scss';

// 引入Pinia
import pinia from '@/stores/index';
// 引入Router
import router from '@/router';
// 引入element-plus
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
// 引入 i18n
import { i18n } from '@/i18n';
// 引入 vue-grid-layout
import VueGridLayout from 'vue-grid-layout';

const app = createApp(App);


app.use(pinia)
    .use(router)
    .use(ElementPlus)
    .use(i18n)
    // .use(VueGridLayout)
    .mount('#app');

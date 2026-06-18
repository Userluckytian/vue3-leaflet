import { createApp } from 'vue'
import './style.css'
import './style.scss'
import App from './App.vue'

// 引入Pinia
import pinia from '@/stores/index';
// 引入Router
import router from '@/router';
// 引入element-plus
import ElementPlus from 'element-plus';
// 引入 vue-grid-layout
import VueGridLayout from 'vue-grid-layout';

const app = createApp(App);


app.use(pinia)
    .use(router)
    .use(ElementPlus)
    // .use(i18n)
    // .use(VueGridLayout)
    .mount('#app');

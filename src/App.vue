<template>
  <el-config-provider :size="getGlobalComponentSize" :locale="getGlobalI18n">
    <router-view v-show="setLockScreen" />
    <LockScreen v-if="themeConfig.isLockScreen" />
    <!-- <Setings ref="setingsRef" v-show="setLockScreen" />
    <CloseFull v-if="!themeConfig.isLockScreen" /> -->
    <Upgrade v-if="getVersion" />
    <!-- <Sponsors /> -->
	 <!-- <h1>Hi We</h1> -->
  </el-config-provider>
</template>

<script setup lang="ts" name="app">
import {
  defineAsyncComponent,
  computed,
  ref,
  onBeforeMount,
  onMounted,
  onUnmounted,
  nextTick,
  watch,
} from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { storeToRefs } from "pinia";
// import { useTagsViewRoutes } from "@/stores/tagsViewRoutes";
import { useThemeConfig } from "@/stores/themeConfig";
import other from "@/utils/other";
import { Local, Session } from "@/utils/storage";
import mittBus from "@/utils/mitt";
// import setIntroduction from "@/utils/setIconfont";

// 引入组件
const LockScreen = defineAsyncComponent(
  () => import("@/layout/lockScreen/index.vue"),
);
// const Setings = defineAsyncComponent(
//   () => import("@/layout/navBars/breadcrumb/setings.vue"),
// );
// const CloseFull = defineAsyncComponent(
//   () => import("@/layout/navBars/breadcrumb/closeFull.vue"),
// );
const Upgrade = defineAsyncComponent(
  () => import("@/layout/upgrade/index.vue"),
);
const Sponsors = defineAsyncComponent(
  () => import("@/layout/sponsors/index.vue"),
);

// 调用 Store 函数，在组件中创建并挂载该 Store 的实例。
const storesThemeConfig = useThemeConfig();
// themeConfig 现在是一个响应式 ref，但它是 storesThemeConfig.themeConfig 的“代理引用”
const { themeConfig } = storeToRefs(storesThemeConfig);

const getGlobalComponentSize = computed(() => {
  return other.globalComponentSize();
});

// 获取布局配置信息
const getThemeConfig = computed(() => {
	return themeConfig.value;
});

// 定义变量内容
const { messages, locale } = useI18n();
const route = useRoute();
// 页面加载时
onMounted(() => {
	console.log('enter')
});

// 语言切换需要更改字体和布局方式
const setGlobalFontAndContiner = () => {
	if (locale.value === 'ug-cn') { // 如果是Uyghur语言，则测替换全局字体样式
		document.documentElement.style.setProperty(`--next-font-family`, 'ALKATIP Tor, SimSun, pingfang SC');

		// 布局切换
		Local.set('oldLayout', 'rDefaults');
		if (getThemeConfig.value.layout === 'rDefaults') return false;
		// if (layout === 'transverse') getThemeConfig.value.isCollapse = false;
		getThemeConfig.value.layout = 'rDefaults';
		getThemeConfig.value.isDrawer = false;
	} else {
		document.documentElement.style.setProperty(`--next-font-family`, 'Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Microsoft YaHei, SimSun, sans-serif');
		// 布局切换
		Local.set('oldLayout', 'defaults');
		if (getThemeConfig.value.layout === 'defaults') return false;
		// if (layout === 'transverse') getThemeConfig.value.isCollapse = false;
		getThemeConfig.value.layout = 'defaults';
		getThemeConfig.value.isDrawer = false;
	}
	
	// initLayoutChangeFun();
}
// 获取全局 i18n
const getGlobalI18n = computed(() => {
	setGlobalFontAndContiner();
	return messages.value[locale.value];
});

// 获取版本号
const getVersion = computed(() => {
	let isVersion = false;
	if (route.path !== '/login') {
    
		// @ts-ignore
		if ((Local.get('version') && Local.get('version') !== __NEXT_VERSION__) || !Local.get('version')) isVersion = true;
	}
  
	return isVersion;
});

// 设置锁屏时组件显示隐藏
const setLockScreen = computed(() => {
	// 防止锁屏后，刷新出现不相关界面
	// https://github.com/akram8/oginix-vite-demo/issues/I6AF8P
	return themeConfig.value.isLockScreen ? themeConfig.value.lockScreenTime > 1 : themeConfig.value.lockScreenTime >= 0;
});

</script>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>

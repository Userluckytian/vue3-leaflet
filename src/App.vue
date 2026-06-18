<template>
  <el-config-provider :size="getGlobalComponentSize" :locale="getGlobalI18n">
    <!-- <router-view v-show="setLockScreen" /> -->
    <LockScreen v-if="themeConfig.isLockScreen" />
    <!-- <Setings ref="setingsRef" v-show="setLockScreen" />
    <CloseFull v-if="!themeConfig.isLockScreen" />
    <Upgrade v-if="getVersion" /> -->
    <Sponsors />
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
// import { Local, Session } from "@/utils/storage";
// import mittBus from "@/utils/mitt";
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
// const Upgrade = defineAsyncComponent(
//   () => import("@/layout/upgrade/index.vue"),
// );
// const Sponsors = defineAsyncComponent(
//   () => import("@/layout/sponsors/index.vue"),
// );

// 调用 Store 函数，在组件中创建并挂载该 Store 的实例。
const storesThemeConfig = useThemeConfig();
// themeConfig 现在是一个响应式 ref，但它是 storesThemeConfig.themeConfig 的“代理引用”
const { themeConfig } = storeToRefs(storesThemeConfig);

const getGlobalComponentSize = computed(() => {
  return other.globalComponentSize();
});

// 页面加载时
onMounted(() => {
	console.log('enter')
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

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import legacy from '@vitejs/plugin-legacy'

const pathResolve = (dir) => {
  return resolve(__dirname, '.', dir);
};

const alias = {
  '/@': pathResolve('./src/'),
  'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isDevelopment = mode === 'development'

  return {
    plugins: [
      vue(),
      legacy({
        targets: ['defaults', 'not IE 11'],
        additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
        modernPolyfills: true,
      }),
    ],
    resolve: { alias },
    // css: {
    //   preprocessorOptions: {
    //     scss: { api: 'modern-compiler' },
    //   },
    // },
    build: {
      target: 'es2015',
    },
    define: {
      // 开发环境显示详情，生产环境不显示
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: isDevelopment ? 'true' : 'false',
      __VUE_OPTIONS_API__: 'true',
      __VUE_PROD_DEVTOOLS__: isDevelopment ? 'true' : 'false',
    }
  }
})

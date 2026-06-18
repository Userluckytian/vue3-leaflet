import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import legacy from '@vitejs/plugin-legacy'
import { resolve } from 'path'

const pathResolve = (dir: string) => {
    return resolve(__dirname, '.', dir)
}

const alias = {
    '@': pathResolve('./src/'),
    'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
}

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
        build: {
            target: 'es2015',
        },
        define: {
            __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: isDevelopment ? 'true' : 'false',
            __VUE_OPTIONS_API__: 'true',
            __VUE_PROD_DEVTOOLS__: isDevelopment ? 'true' : 'false',
            __NEXT_VERSION__: JSON.stringify(process.env.npm_package_version),
            __NEXT_NAME__: JSON.stringify(process.env.npm_package_name),
        },
    }
})

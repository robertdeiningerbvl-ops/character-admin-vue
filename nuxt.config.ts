// https://nuxt.com/docs/api/configuration/nuxt-config
// postcss-merge-longhand 使用了 ES2024 的 Set 新方法（difference / union /
// intersection / symmetricDifference / isSubsetOf 等），在 Node 20 等低版本
// 上构建会报错，这里统一补上等价实现。
const setPrototype = Set.prototype as any

if (typeof setPrototype.difference !== 'function') {
  setPrototype.difference = function difference(this: Set<any>, other: Set<unknown>) {
    return new Set([...this].filter(value => !other.has(value)))
  }
}
if (typeof setPrototype.union !== 'function') {
  setPrototype.union = function union(this: Set<any>, other: Set<unknown>) {
    return new Set([...this, ...other])
  }
}
if (typeof setPrototype.intersection !== 'function') {
  setPrototype.intersection = function intersection(this: Set<any>, other: Set<unknown>) {
    return new Set([...this].filter(value => other.has(value)))
  }
}
if (typeof setPrototype.symmetricDifference !== 'function') {
  setPrototype.symmetricDifference = function symmetricDifference(this: Set<any>, other: Set<unknown>) {
    return new Set([
      ...[...this].filter(value => !other.has(value)),
      ...[...other].filter(value => !this.has(value))
    ])
  }
}
if (typeof setPrototype.isSubsetOf !== 'function') {
  setPrototype.isSubsetOf = function isSubsetOf(this: Set<any>, other: Set<unknown>) {
    for (const value of this) {
      if (!other.has(value)) return false
    }
    return true
  }
}
if (typeof setPrototype.isSupersetOf !== 'function') {
  setPrototype.isSupersetOf = function isSupersetOf(this: Set<any>, other: Set<unknown>) {
    for (const value of other) {
      if (!this.has(value)) return false
    }
    return true
  }
}
if (typeof setPrototype.isDisjointFrom !== 'function') {
  setPrototype.isDisjointFrom = function isDisjointFrom(this: Set<any>, other: Set<unknown>) {
    for (const value of this) {
      if (other.has(value)) return false
    }
    return true
  }
}

const isDev = process.env.NODE_ENV === 'development'

export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxt/eslint',
    '@nuxt/image',
    '@vueuse/nuxt',
    '@pinia/nuxt'
  ],

  ssr: false,

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      isDev,
      apiBaseUrl: isDev ? process.env.API_BASE_URL : ''
    }
  },

  devServer: {
    host: '0.0.0.0', // 局域网调试
    port: 3001
  },

  future: {
    compatibilityVersion: 4
  },

  compatibilityDate: '2024-07-11',

  nitro: {
    output: {
      dir: '.output',
      publicDir: 'dist'
    },
    prerender: {
      routes: [
        '/'
      ],
      crawlLinks: true
    },
    devProxy: {
      '/admin': {
        target: process.env.API_BASE_URL,
        changeOrigin: true
      },
      '/x': {
        target: process.env.API_BASE_URL,
        changeOrigin: true
      }
    }
  },

    vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
        'crypto-js',
        'dayjs',
        'dompurify',
        'marked',
        'qs'
      ]
    },
    build: {
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            // 将 Vue 相关库分离
            if (
              id.includes('node_modules/vue/') ||
              id.includes('node_modules/vue-router/') ||
              id.includes('node_modules/@vue/shared/')
            ) {
              return 'vue-vendor'
            }
            // 将工具库分离
            if (
              id.includes('node_modules/lodash-es/') ||
              id.includes('node_modules/dayjs/')
            ) {
              return 'utils-vendor'
            }
            // 将图表库分离
            if (
              id.includes('node_modules/@unovis/vue/') ||
              id.includes('node_modules/echarts/') ||
              id.includes('node_modules/vue-echarts/')
            ) {
              return 'chart-vendor'
            }
            // 将编辑器分离
            if (
              id.includes('node_modules/@tiptap/vue-3/') ||
              id.includes('node_modules/@tiptap/starter-kit/')
            ) {
              return 'editor-vendor'
            }
            // 将 VueUse 分离
            if (id.includes('node_modules/@vueuse/core/')) {
              return 'vueuse-vendor'
            }
          }
        }
      }
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  image: {
    provider: 'none'
  }
})

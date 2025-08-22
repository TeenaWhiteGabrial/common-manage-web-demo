/**
 * Vue Admin Template 配置文件
 * 用于配置模板项目的基本信息和功能
 */

module.exports = {
  // 项目基本信息
  project: {
    name: 'Vue Admin Template',
    version: '1.0.0',
    description: 'Vue3 + Naive UI 后台管理模板',
    author: 'Your Name',
    license: 'MIT',
  },

  // 技术栈配置
  techStack: {
    framework: 'Vue 3.4+',
    ui: 'Naive UI 2.40+',
    buildTool: 'Vite 5.3+',
    stateManagement: 'Pinia 2.1+',
    router: 'Vue Router 4.3+',
    css: 'UnoCSS 0.61+',
    typescript: true,
  },

  // 功能特性
  features: {
    // 权限管理
    auth: {
      enabled: true,
      type: 'RBAC',
      login: true,
      logout: true,
      refreshToken: true,
    },

    // 主题配置
    theme: {
      enabled: true,
      darkMode: true,
      primaryColor: '#316C72',
      customizable: true,
    },

    // 布局配置
    layout: {
      sidebar: true,
      header: true,
      footer: false,
      breadcrumb: true,
      tabs: false,
    },

    // 组件库
    components: {
      table: true,
      form: true,
      modal: true,
      upload: true,
      chart: false,
    },

    // 工具函数
    utils: {
      date: true,
      validation: true,
      storage: true,
      request: true,
    },
  },

  // 开发工具
  devTools: {
    eslint: true,
    prettier: true,
    typescript: true,
    gitHooks: true,
    autoImport: true,
  },

  // 构建配置
  build: {
    outputDir: 'dist',
    publicPath: '/',
    sourceMap: false,
    minify: true,
    chunkSize: 1000,
  },

  // 部署配置
  deploy: {
    platform: 'static',
    cdn: false,
    compression: true,
  },

  // 自定义配置
  custom: {
    apiBaseUrl: '/api',
    uploadUrl: '/api/upload',
    maxFileSize: 10 * 1024 * 1024,
  },
} 
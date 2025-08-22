# Vue Admin Template 使用指南

## 项目概述

这是一个基于 Vue3 + Naive UI 的后台管理模板，提供了完整的开发框架和常用功能组件。

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm dev
```

### 3. 构建生产版本

```bash
pnpm build
```

## 项目结构

```
src/
├── api/              # API 接口定义
│   ├── index.ts      # API 统一导出
│   ├── user.ts       # 用户相关接口
│   └── common.ts     # 通用接口
├── assets/           # 静态资源
├── components/       # 公共组件
│   └── TemplateCard.vue  # 模板卡片组件
├── composables/      # 组合式函数
│   └── useTable.ts   # 表格相关逻辑
├── directives/       # 自定义指令
├── layouts/          # 布局组件
├── router/           # 路由配置
├── store/            # 状态管理
├── styles/           # 样式文件
├── types/            # 类型定义
├── utils/            # 工具函数
│   └── template.ts   # 模板工具函数
├── views/            # 页面组件
│   ├── home/         # 首页
│   ├── login/        # 登录页
│   ├── system/       # 系统管理
│   │   ├── user/     # 用户管理
│   │   └── role/     # 角色管理
│   └── error-page/   # 错误页面
├── App.vue           # 根组件
├── main.ts           # 入口文件
└── settings.ts       # 项目配置
```

## 开发指南

### 1. 添加新页面

#### 步骤 1: 创建页面组件

在 `src/views/` 目录下创建新的页面组件：

```vue
<template>
  <div class="your-page">
    <n-card title="页面标题">
      <!-- 页面内容 -->
    </n-card>
  </div>
</template>

<script setup>
// 页面逻辑
</script>

<style scoped>
.your-page {
  padding: 16px;
}
</style>
```

#### 步骤 2: 添加路由配置

在 `src/router/` 中添加路由配置：

```typescript
{
  path: '/your-page',
  name: 'YourPage',
  component: () => import('@/views/your-page/index.vue'),
  meta: {
    title: '页面标题',
    requiresAuth: true,
  },
}
```

#### 步骤 3: 添加权限配置（可选）

在 `src/settings.ts` 的 `basePermissions` 中添加菜单配置：

```typescript
{
  code: 'YourPage',
  name: '页面标题',
  type: 'MENU',
  path: '/your-page',
  icon: 'i-fe:file',
  order: 1,
  enable: true,
  show: true,
}
```

### 2. 使用表格组件

使用 `useTable` 组合式函数来快速创建表格页面：

```vue
<template>
  <div class="table-page">
    <n-card title="表格页面">
      <!-- 搜索区域 -->
      <div class="search-area mb-4">
        <n-form :model="searchForm" inline>
          <n-form-item label="关键词">
            <n-input v-model:value="searchForm.keyword" placeholder="请输入关键词" />
          </n-form-item>
          <n-form-item>
            <n-button type="primary" @click="handleSearch">搜索</n-button>
            <n-button class="ml-2" @click="handleReset">重置</n-button>
          </n-form-item>
        </n-form>
      </div>

      <!-- 表格 -->
      <n-data-table
        :columns="columns"
        :data="tableData"
        :pagination="pagination"
        :loading="loading"
        @update:checked-row-keys="handleCheck"
      />
    </n-card>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTable } from '@/composables/useTable'

const {
  loading,
  tableData,
  pagination,
  searchForm,
  handleSearch,
  handleReset,
  handleCheck,
  setFetchData,
} = useTable()

// 定义表格列
const columns = [
  { title: 'ID', key: 'id' },
  { title: '名称', key: 'name' },
  { title: '创建时间', key: 'createTime' },
]

// 设置获取数据的方法
setFetchData(async () => {
  // 模拟API调用
  const data = await fetch('/api/data')
  tableData.value = await data.json()
})

onMounted(() => {
  // 初始化数据
})
</script>
```

### 3. 使用模板组件

使用 `TemplateCard` 组件来创建统一的卡片布局：

```vue
<template>
  <template-card title="卡片标题">
    <template #header-extra>
      <n-button type="primary">操作按钮</n-button>
    </template>
    
    <!-- 卡片内容 -->
    <div>卡片内容</div>
    
    <template #footer>
      <div class="flex justify-end">
        <n-button>取消</n-button>
        <n-button type="primary" class="ml-2">确定</n-button>
      </div>
    </template>
  </template-card>
</template>

<script setup>
import TemplateCard from '@/components/TemplateCard.vue'
</script>
```

### 4. 使用工具函数

导入并使用模板提供的工具函数：

```vue
<script setup>
import { formatDate, validateEmail, debounce } from '@/utils/template'

// 格式化日期
const formattedDate = formatDate(new Date(), 'YYYY-MM-DD')

// 验证邮箱
const isValidEmail = validateEmail('test@example.com')

// 防抖搜索
const debouncedSearch = debounce(() => {
  // 搜索逻辑
}, 300)
</script>
```

## API 接口规范

### 1. 创建 API 文件

在 `src/api/` 目录下创建新的 API 文件：

```typescript
import request from '@/utils/request'

export const yourApi = {
  // 获取列表
  getList: (params) => request.get('/api/your-resource', { params }),
  
  // 获取详情
  getDetail: (id) => request.get(`/api/your-resource/${id}`),
  
  // 创建
  create: (data) => request.post('/api/your-resource', data),
  
  // 更新
  update: (id, data) => request.put(`/api/your-resource/${id}`, data),
  
  // 删除
  delete: (id) => request.delete(`/api/your-resource/${id}`),
}
```

### 2. 在页面中使用

```vue
<script setup>
import { yourApi } from '@/api/your-api'

const fetchData = async () => {
  try {
    const response = await yourApi.getList({ page: 1, size: 10 })
    // 处理响应数据
  } catch (error) {
    // 处理错误
  }
}
</script>
```

## 样式规范

### 1. 使用 UnoCSS

项目使用 UnoCSS 作为原子化 CSS 框架，推荐使用工具类：

```vue
<template>
  <div class="p-4 bg-white rounded-lg shadow">
    <h2 class="text-lg font-semibold mb-4">标题</h2>
    <div class="flex items-center justify-between">
      <span class="text-gray-600">内容</span>
      <n-button type="primary">按钮</n-button>
    </div>
  </div>
</template>
```

### 2. 自定义样式

如需自定义样式，使用 scoped 样式：

```vue
<style scoped>
.custom-component {
  /* 自定义样式 */
}

.custom-component :deep(.n-card) {
  /* 深度选择器修改组件样式 */
}
</style>
```

## 最佳实践

### 1. 组件命名

- 使用 PascalCase 命名组件文件
- 使用 kebab-case 命名组件目录
- 页面组件使用 index.vue 作为入口文件

### 2. 代码组织

- 将复杂的业务逻辑提取到 composables 中
- 将通用的工具函数放在 utils 目录下
- 将类型定义放在 types 目录下

### 3. 性能优化

- 使用 `defineAsyncComponent` 进行组件懒加载
- 合理使用 `v-memo` 和 `v-once` 指令
- 避免在模板中使用复杂的计算逻辑

### 4. 错误处理

- 统一使用 try-catch 处理异步操作
- 使用 message 组件显示错误信息
- 在 API 层面统一处理错误响应

## 常见问题

### 1. 路由不生效

检查路由配置是否正确，确保：
- 路由路径正确
- 组件路径正确
- 权限配置正确

### 2. 样式不生效

检查样式配置：
- 确认 UnoCSS 配置正确
- 检查类名是否正确
- 确认样式优先级

### 3. API 请求失败

检查 API 配置：
- 确认请求地址正确
- 检查请求参数格式
- 确认后端服务正常运行

## 更新日志

### v1.0.0

- 初始版本发布
- 基于 Vue3 + Naive UI 构建
- 内置权限管理系统
- 完整的开发工具链
- 提供常用组件和工具函数 
# Vue Admin Template

一个基于 Vue3 + Naive UI 的现代化后台管理模板，**纯前端实现，无需后端支持**，开箱即用，简单易上手。

## 技术栈

- **前端框架**: Vue 3.4+
- **构建工具**: Vite 5.3+
- **UI 组件库**: Naive UI 2.40+
- **状态管理**: Pinia 2.1+
- **路由管理**: Vue Router 4.3+
- **CSS 框架**: UnoCSS 0.61+
- **图标方案**: Iconify + UnoCSS
- **代码规范**: ESLint + Prettier
- **类型检查**: TypeScript

## 特性

- 🚀 **现代化技术栈**: 使用最新的 Vue3 生态
- 🎨 **优雅的 UI 设计**: 基于 Naive UI，界面简洁美观
- 📱 **响应式设计**: 支持多端适配
- 🔐 **权限管理**: 内置基于角色的权限控制系统
- 🎯 **模块化架构**: 清晰的目录结构，易于扩展
- ⚡ **高性能**: 基于 Vite 构建，开发体验优秀
- 🛠️ **开箱即用**: 内置常用组件和工具函数
- 📦 **TypeScript 支持**: 完整的类型定义
- 🎭 **纯前端实现**: 无需后端支持，使用模拟数据

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

### 构建生产版本

```bash
pnpm build
```

### 预览构建结果

```bash
pnpm preview
```

## 项目结构

```
src/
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
│   ├── template.ts   # 模板工具函数
│   └── mockData.ts   # 模拟数据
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
  // 使用模拟数据
  tableData.value = [
    { id: 1, name: '示例数据', createTime: '2024-01-01' }
  ]
})

onMounted(() => {
  // 初始化数据
})
</script>
```

### 3. 使用模拟数据

项目使用模拟数据替代后端API，在 `src/utils/mockData.ts` 中管理所有模拟数据：

```typescript
// 添加新的模拟数据
export const mockYourData = [
  {
    id: 1,
    name: '示例数据1',
    description: '这是示例数据',
    createTime: '2024-01-01 10:00:00',
  },
  // ... 更多数据
]

// 在组件中使用
import { mockYourData, mockDelay } from '@/utils/mockData'

const fetchData = async () => {
  loading.value = true
  try {
    await mockDelay(1000) // 模拟网络延迟
    tableData.value = mockYourData
  } finally {
    loading.value = false
  }
}
```

### 4. 使用模板组件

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

### 5. 使用工具函数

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
- 将模拟数据放在 utils/mockData.ts 中

### 3. 性能优化

- 使用 `defineAsyncComponent` 进行组件懒加载
- 合理使用 `v-memo` 和 `v-once` 指令
- 避免在模板中使用复杂的计算逻辑

### 4. 错误处理

- 统一使用 try-catch 处理异步操作
- 使用 message 组件显示错误信息
- 在模拟数据层面统一处理错误响应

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

### 3. 模拟数据不显示

检查模拟数据配置：
- 确认数据格式正确
- 检查导入路径是否正确
- 确认组件中的数据绑定正确

## 更新日志

### v1.0.0

- 初始版本发布
- 基于 Vue3 + Naive UI 构建
- 内置权限管理系统
- 完整的开发工具链
- 提供常用组件和工具函数
- **纯前端实现，无需后端支持**
- 使用模拟数据替代API调用

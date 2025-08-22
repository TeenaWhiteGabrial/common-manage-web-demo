<template>
  <div class="user-management">
    <n-card title="用户管理" :bordered="false">
      <!-- 搜索区域 -->
      <div class="search-area mb-4">
        <n-form
          ref="searchFormRef"
          :model="searchForm"
          :rules="searchRules"
          inline
          label-placement="left"
          label-width="auto"
          require-mark-placement="right-hanging"
        >
          <n-form-item label="用户名" path="username">
            <n-input
              v-model:value="searchForm.username"
              placeholder="请输入用户名"
              clearable
              style="width: 200px"
            />
          </n-form-item>
          <n-form-item label="状态" path="status">
            <n-select
              v-model:value="searchForm.status"
              placeholder="请选择状态"
              :options="statusOptions"
              clearable
              style="width: 150px"
            />
          </n-form-item>
          <n-form-item>
            <n-button type="primary" @click="handleSearch">
              <template #icon>
                <n-icon><Search /></n-icon>
              </template>
              搜索
            </n-button>
            <n-button class="ml-2" @click="handleReset">
              <template #icon>
                <n-icon><Refresh /></n-icon>
              </template>
              重置
            </n-button>
          </n-form-item>
        </n-form>
      </div>

      <!-- 操作按钮区域 -->
      <div class="action-area mb-4">
        <n-button type="primary" @click="handleAdd">
          <template #icon>
            <n-icon><Add /></n-icon>
          </template>
          新增用户
        </n-button>
        <n-button class="ml-2" @click="handleBatchDelete" :disabled="!selectedRowKeys.length">
          <template #icon>
            <n-icon><Delete /></n-icon>
          </template>
          批量删除
        </n-button>
      </div>

      <!-- 表格区域 -->
      <n-data-table
        :columns="columns"
        :data="tableData"
        :pagination="pagination"
        :loading="loading"
        :row-key="rowKey"
        @update:checked-row-keys="handleCheck"
        @update:page="handlePageChange"
        @update:page-size="handlePageSizeChange"
      />
    </n-card>

    <!-- 新增/编辑弹窗 -->
    <n-modal
      v-model:show="showModal"
      :title="modalTitle"
      preset="card"
      style="width: 600px"
      :mask-closable="false"
    >
      <n-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-placement="left"
        label-width="auto"
        require-mark-placement="right-hanging"
      >
        <n-form-item label="用户名" path="username">
          <n-input v-model:value="form.username" placeholder="请输入用户名" />
        </n-form-item>
        <n-form-item label="邮箱" path="email">
          <n-input v-model:value="form.email" placeholder="请输入邮箱" />
        </n-form-item>
        <n-form-item label="手机号" path="phone">
          <n-input v-model:value="form.phone" placeholder="请输入手机号" />
        </n-form-item>
        <n-form-item label="状态" path="status">
          <n-select v-model:value="form.status" :options="statusOptions" placeholder="请选择状态" />
        </n-form-item>
        <n-form-item label="备注" path="remark">
          <n-input
            v-model:value="form.remark"
            type="textarea"
            placeholder="请输入备注"
            :autosize="{ minRows: 3, maxRows: 5 }"
          />
        </n-form-item>
      </n-form>
      <template #footer>
        <div class="flex justify-end">
          <n-button class="mr-2" @click="showModal = false">取消</n-button>
          <n-button type="primary" @click="handleSubmit" :loading="submitLoading">
            确定
          </n-button>
        </div>
      </template>
    </n-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, h } from 'vue'
import { Search, Refresh, Add, Delete } from '@vicons/ionicons5'
import { useMessage, NButton } from 'naive-ui'
import { mockUsers, createMockPagination, mockDelay } from '@/utils/mockData'

const message = useMessage()

// 搜索表单
const searchFormRef = ref(null)
const searchForm = reactive({
  username: '',
  status: null,
})

const searchRules = {
  username: {
    max: 20,
    message: '用户名不能超过20个字符',
    trigger: 'blur',
  },
}

// 状态选项
const statusOptions = [
  { label: '启用', value: 1 },
  { label: '禁用', value: 0 },
]

// 表格数据
const loading = ref(false)
const tableData = ref([])
const selectedRowKeys = ref([])
const total = ref(0)

// 分页
const pagination = reactive({
  page: 1,
  pageSize: 10,
  showSizePicker: true,
  pageSizes: [10, 20, 30, 40],
  itemCount: computed(() => total.value),
  onChange: (page) => {
    pagination.page = page
    fetchData()
  },
  onUpdatePageSize: (pageSize) => {
    pagination.pageSize = pageSize
    pagination.page = 1
    fetchData()
  },
})

// 表格列配置
const columns = [
  { type: 'selection' },
  { title: '用户名', key: 'username', width: 120 },
  { title: '邮箱', key: 'email', width: 200 },
  { title: '手机号', key: 'phone', width: 120 },
  { title: '状态', key: 'status', width: 80 },
  { title: '创建时间', key: 'createTime', width: 180 },
  { title: '备注', key: 'remark', width: 200 },
  {
    title: '操作',
    key: 'actions',
    width: 200,
    render: (row) => {
      return h('div', [
        h(
          NButton,
          {
            size: 'small',
            type: 'primary',
            onClick: () => handleEdit(row),
          },
          { default: () => '编辑' }
        ),
        h(
          NButton,
          {
            size: 'small',
            type: 'error',
            class: 'ml-2',
            onClick: () => handleDelete(row),
          },
          { default: () => '删除' }
        ),
      ])
    },
  },
]

// 弹窗表单
const showModal = ref(false)
const modalTitle = ref('新增用户')
const formRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  id: null,
  username: '',
  email: '',
  phone: '',
  status: 1,
  remark: '',
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度在 2 到 20 个字符', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' },
  ],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

// 方法
const rowKey = (row) => row.id

const fetchData = async () => {
  loading.value = true
  try {
    await mockDelay(1000)
    
    // 过滤数据
    let filteredData = [...mockUsers]
    
    if (searchForm.username) {
      filteredData = filteredData.filter(user => 
        user.username.includes(searchForm.username)
      )
    }
    
    if (searchForm.status !== null) {
      filteredData = filteredData.filter(user => 
        user.status === searchForm.status
      )
    }
    
    // 分页处理
    const start = (pagination.page - 1) * pagination.pageSize
    const end = start + pagination.pageSize
    const pageData = filteredData.slice(start, end)
    
    tableData.value = pageData
    total.value = filteredData.length
  } catch (error) {
    message.error('获取数据失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.page = 1
  fetchData()
}

const handleReset = () => {
  searchFormRef.value?.restoreValidation()
  Object.assign(searchForm, {
    username: '',
    status: null,
  })
  pagination.page = 1
  fetchData()
}

const handleCheck = (rowKeys) => {
  selectedRowKeys.value = rowKeys
}

const handlePageChange = (page) => {
  pagination.page = page
  fetchData()
}

const handlePageSizeChange = (pageSize) => {
  pagination.pageSize = pageSize
  pagination.page = 1
  fetchData()
}

const handleAdd = () => {
  modalTitle.value = '新增用户'
  Object.assign(form, {
    id: null,
    username: '',
    email: '',
    phone: '',
    status: 1,
    remark: '',
  })
  showModal.value = true
}

const handleEdit = (row) => {
  modalTitle.value = '编辑用户'
  Object.assign(form, row)
  showModal.value = true
}

const handleDelete = async (row) => {
  try {
    await mockDelay(500)
    message.success('删除成功')
    fetchData()
  } catch (error) {
    message.error('删除失败')
  }
}

const handleBatchDelete = async () => {
  if (selectedRowKeys.value.length === 0) {
    message.warning('请选择要删除的数据')
    return
  }
  
  try {
    await mockDelay(500)
    message.success('批量删除成功')
    selectedRowKeys.value = []
    fetchData()
  } catch (error) {
    message.error('批量删除失败')
  }
}

const handleSubmit = async () => {
  try {
    await formRef.value?.validate()
    submitLoading.value = true
    
    await mockDelay(1000)
    
    message.success(form.id ? '更新成功' : '新增成功')
    showModal.value = false
    fetchData()
  } catch (error) {
    console.error('表单验证失败:', error)
  } finally {
    submitLoading.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.user-management {
  padding: 16px;
}

.search-area {
  background: #fafafa;
  padding: 16px;
  border-radius: 6px;
}

.action-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style> 
import { ref, reactive, computed } from 'vue'
import { useMessage } from 'naive-ui'

export interface TableOptions {
  pageSize?: number
  pageSizes?: number[]
  showSizePicker?: boolean
}

export function useTable(options: TableOptions = {}) {
  const message = useMessage()
  
  const {
    pageSize = 10,
    pageSizes = [10, 20, 30, 40],
    showSizePicker = true,
  } = options

  // 表格数据
  const loading = ref(false)
  const tableData = ref([])
  const selectedRowKeys = ref([])
  const total = ref(0)

  // 分页配置
  const pagination = reactive({
    page: 1,
    pageSize,
    showSizePicker,
    pageSizes,
    itemCount: computed(() => total.value),
    onChange: (page: number) => {
      pagination.page = page
      fetchData()
    },
    onUpdatePageSize: (pageSize: number) => {
      pagination.pageSize = pageSize
      pagination.page = 1
      fetchData()
    },
  })

  // 搜索表单
  const searchForm = ref({})

  // 获取数据的方法（需要外部实现）
  let fetchDataFn: (() => Promise<void>) | null = null

  // 设置获取数据的方法
  const setFetchData = (fn: () => Promise<void>) => {
    fetchDataFn = fn
  }

  // 获取数据
  const fetchData = async () => {
    if (!fetchDataFn) {
      console.warn('请先设置 fetchData 方法')
      return
    }
    
    loading.value = true
    try {
      await fetchDataFn()
    } catch (error) {
      message.error('获取数据失败')
      console.error('获取数据失败:', error)
    } finally {
      loading.value = false
    }
  }

  // 搜索
  const handleSearch = () => {
    pagination.page = 1
    fetchData()
  }

  // 重置搜索
  const handleReset = () => {
    searchForm.value = {}
    pagination.page = 1
    fetchData()
  }

  // 选择行
  const handleCheck = (rowKeys: any[]) => {
    selectedRowKeys.value = rowKeys
  }

  // 刷新数据
  const refresh = () => {
    fetchData()
  }

  // 重置表格
  const reset = () => {
    tableData.value = []
    selectedRowKeys.value = []
    total.value = 0
    pagination.page = 1
  }

  return {
    // 状态
    loading,
    tableData,
    selectedRowKeys,
    total,
    pagination,
    searchForm,
    
    // 方法
    setFetchData,
    fetchData,
    handleSearch,
    handleReset,
    handleCheck,
    refresh,
    reset,
  }
} 
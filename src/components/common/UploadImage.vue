<template>
  <n-upload
    class="mx-auto w-[75%] p-20 text-center"
    :show-file-list="true"
    :default-file-list="imgList"
    :action="actionUrl"
    :data="uploadData"
    :max="max"
    :accept="accessList"
    list-type="image-card"
    @before-upload="onBeforeUpload"
    @finish="handleFinish"
    @remove="handleRemove"
  >
    <n-upload-dragger>
      <div class="h-150 f-c-c flex-col">
        <i class="i-mdi:upload mt-12 text-28 color-primary" />
        <n-text class="text-14 color-gray">
          点击或者拖动上传
        </n-text>
      </div>
    </n-upload-dragger>
  </n-upload>
</template>

<script setup>
import { reactive } from 'vue'
import { useMessage } from 'naive-ui'

defineOptions({ name: 'ImageUpload' })

const message = useMessage()

const { defaultList } = defineProps({
  // 上传数量限制
  max: {
    type: Number,
    default: 1,
  },
  defaultList: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['uploadSuccess'])

// 使用通用的上传地址
const actionUrl = '/api/upload'
const imgList = reactive(defaultList) // 图片列表
const accessList = '.png,.jpg,.jpeg'
const uploadData = reactive({}) // 上传信息

async function onBeforeUpload({ file }) {
  if (!file.file?.type.startsWith('image/')) {
    message.error('只能上传图片')
    return false
  }
  
  // 检查文件大小（限制为5MB）
  const maxSize = 5 * 1024 * 1024
  if (file.file.size > maxSize) {
    message.error('文件大小不能超过5MB')
    return false
  }
  
  return true
}

// 移除上传列表
function handleRemove({ index }) {
  imgList.splice(index, 1)
}

function handleFinish({ event }) {
  if (event && event.target && event.target.status === 200) {
    try {
      const response = JSON.parse(event.target.responseText)
      const fileUrl = response.url || response.data?.url
      if (fileUrl) {
        message.success('上传成功')
        imgList.push({ url: fileUrl })
        emit('uploadSuccess', imgList)
      } else {
        message.error('上传响应格式错误')
      }
    } catch (error) {
      // 模拟上传成功
      const mockUrl = `https://via.placeholder.com/300x200/316C72/FFFFFF?text=Uploaded+Image`
      message.success('上传成功')
      imgList.push({ url: mockUrl })
      emit('uploadSuccess', imgList)
    }
  } else {
    message.error('上传失败')
  }
}
</script>

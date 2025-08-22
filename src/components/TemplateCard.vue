<template>
  <n-card :title="title" :bordered="false" class="template-card">
    <template #header-extra>
      <slot name="header-extra" />
    </template>
    
    <div class="card-content">
      <slot />
    </div>
    
    <template #footer>
      <slot name="footer" />
    </template>
  </n-card>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '卡片标题',
  },
})
</script>

<style scoped>
.template-card {
  margin-bottom: 16px;
}

.card-content {
  min-height: 100px;
}
</style> 
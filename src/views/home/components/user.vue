<template>
  <div>
    <div class="flex items-center">
      <n-avatar
        round
        :size="60"
        :src="userStore.avatar"
        class="flex-shrink-0"
      />
      <div class="ml-20 flex-col">
        <span class="text-20 opacity-80">
          {{ greetWords }}
        </span>
      </div>
    </div>
    <div>
      <p class="ml-10 mt-10 opacity-60">
        {{ userStore.description }}
      </p>
      <p class="ml-10 mt-10 opacity-60">
        {{ `${author} : ${verse}` }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '@/store'
import { useTime } from '@/composables'
import { mockVerses } from '@/utils/mockData'

defineProps({
  bordered: Boolean,
})

const { getPhase } = useTime()
const phase = getPhase()
const userStore = useUserStore()
const greetWords = `${phase}好，${userStore.displayName ?? userStore.userName}`

const verse = ref('人生如逆旅，我亦是行人')
const author = ref('苏轼')

// 随机选择一句诗
const randomVerse = mockVerses[Math.floor(Math.random() * mockVerses.length)]
author.value = randomVerse.author
verse.value = randomVerse.verse
</script>

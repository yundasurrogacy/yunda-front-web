<script setup lang="ts">
import { onMounted, onUpdated, ref, useId } from 'vue'
import ExpandAllButton from './ExpandAllButton.vue'

/** 包住一组原生 <details>，在右上方加“展开全部 / 收起全部”。每一条仍可单独开合。 */
defineProps<{ itemsClass?: string }>()

const itemsId = useId()
const itemsRoot = ref<HTMLElement | null>(null)
const itemCount = ref(0)
const allOpen = ref(false)
const ready = ref(false)

function getItems() {
  return Array.from(itemsRoot.value?.querySelectorAll('details') ?? [])
}

function syncOpenState() {
  const items = getItems()
  itemCount.value = items.length
  allOpen.value = items.length > 0 && items.every(item => item.open)
}

function toggleAll() {
  const shouldOpen = !allOpen.value
  getItems().forEach((item) => {
    item.open = shouldOpen
  })
  syncOpenState()
}

onMounted(() => {
  syncOpenState()
  ready.value = true
})

// 列表可能被筛选（费用页的问题搜索），条目变了要重新判断
onUpdated(syncOpenState)
</script>

<template>
  <div class="disclosure-group">
    <!-- 筛选后没有条目时只隐藏按钮、保留位置，输入时页面不跳动 -->
    <ExpandAllButton
      :class="{ 'disclosure-group__toolbar--empty': ready && !itemCount }"
      :all-open="allOpen"
      :controls="itemsId"
      :disabled="!ready"
      @toggle="toggleAll"
    />
    <div :id="itemsId" ref="itemsRoot" :class="itemsClass" @toggle.capture="syncOpenState">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.disclosure-group__toolbar--empty {
  visibility: hidden;
}
</style>

<style>
/* 优先级为 0：页面自己写了焦点样式时以页面为准 */
:where(.disclosure-group details > summary:focus-visible) {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
</style>

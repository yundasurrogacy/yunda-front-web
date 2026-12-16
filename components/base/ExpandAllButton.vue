<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  /** 列表里的条目是否已经全部展开 */
  allOpen: boolean
  /** 按钮控制的列表的 id */
  controls: string
  disabled?: boolean
}>()

defineEmits<{ toggle: [] }>()

const { locale } = useI18n()
const label = computed(() => {
  if (locale.value.startsWith('zh'))
    return props.allOpen ? '收起全部' : '展开全部'
  return props.allOpen ? 'Collapse all' : 'Expand all'
})
</script>

<template>
  <div class="expand-all">
    <button type="button" class="expand-all__button" :aria-controls="controls" :disabled="disabled" @click="$emit('toggle')">
      {{ label }}
      <span aria-hidden="true">{{ allOpen ? '−' : '+' }}</span>
    </button>
  </div>
</template>

<style scoped>
.expand-all {
  display: flex;
  justify-content: flex-end;
  margin-block-end: 0.85rem;
}

/* 首页把所有按钮文字设成首字母大写，这里提高一级优先级，保持 “Expand all” 的写法 */
.expand-all .expand-all__button {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.65rem;
  border: 1px solid color-mix(in srgb, currentColor 38%, transparent);
  border-radius: 0.35rem;
  padding: 0.45rem 0.8rem;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: none;
  cursor: pointer;
}

.expand-all .expand-all__button:enabled:hover {
  background: color-mix(in srgb, currentColor 8%, transparent);
}

.expand-all .expand-all__button:disabled {
  cursor: default;
}

.expand-all .expand-all__button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
</style>

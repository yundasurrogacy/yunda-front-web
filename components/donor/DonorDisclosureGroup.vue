<script setup lang="ts">
import { onMounted, ref, useId } from 'vue'

defineProps<{ isChinese: boolean, itemsClass?: string }>()

const itemsId = useId()
const itemsRoot = ref<HTMLElement | null>(null)
const allOpen = ref(false)
const ready = ref(false)

function syncOpenState() {
  const items = Array.from(itemsRoot.value?.querySelectorAll<HTMLDetailsElement>(':scope > details') ?? [])
  allOpen.value = items.length > 0 && items.every(item => item.open)
}

function toggleAll() {
  const shouldOpen = !allOpen.value
  itemsRoot.value?.querySelectorAll<HTMLDetailsElement>(':scope > details').forEach((item) => {
    item.open = shouldOpen
  })
  syncOpenState()
}

onMounted(() => {
  syncOpenState()
  ready.value = true
})
</script>

<template>
  <div class="donor-disclosure-group">
    <div class="donor-disclosure-group__toolbar">
      <button type="button" :aria-controls="itemsId" :disabled="!ready" @click="toggleAll">
        {{ allOpen ? (isChinese ? '收起全部' : 'Collapse all') : (isChinese ? '展开全部' : 'Expand all') }}
        <span aria-hidden="true">{{ allOpen ? '−' : '+' }}</span>
      </button>
    </div>
    <div :id="itemsId" ref="itemsRoot" :class="itemsClass" @toggle.capture="syncOpenState">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.donor-disclosure-group__toolbar {
  display: flex;
  justify-content: flex-end;
  margin-block-end: 0.85rem;
}

.donor-disclosure-group__toolbar button {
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
  cursor: pointer;
}

.donor-disclosure-group__toolbar button:enabled:hover {
  background: color-mix(in srgb, currentColor 8%, transparent);
}

.donor-disclosure-group__toolbar button:disabled {
  cursor: default;
}

.donor-disclosure-group__toolbar button:focus-visible,
.donor-disclosure-group :slotted(details) > summary:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
</style>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  items: { q: string, a: string }[]
  isChinese: boolean
}>()

const query = ref('')
const searchInput = ref<HTMLInputElement | null>(null)
const openQuestions = ref(new Set<string>())
const searchTerm = computed(() => query.value.trim().toLowerCase())
const visibleItems = computed(() => {
  const term = searchTerm.value
  if (!term)
    return props.items

  return props.items.filter(({ q, a }) =>
    q.toLowerCase().includes(term) || a.toLowerCase().includes(term),
  )
})

const allVisibleOpen = computed(() => visibleItems.value.every(({ q }) => openQuestions.value.has(q)))

watch(() => props.items, () => {
  openQuestions.value.clear()
})

function onQuestionToggle(question: string, event: Event) {
  const details = event.currentTarget as HTMLDetailsElement
  if (details.open) {
    openQuestions.value.add(question)
  }
  else {
    openQuestions.value.delete(question)
  }
}

function toggleVisibleQuestions() {
  const shouldOpen = !allVisibleOpen.value
  for (const { q } of visibleItems.value) {
    if (shouldOpen) {
      openQuestions.value.add(q)
    }
    else {
      openQuestions.value.delete(q)
    }
  }
}

const resultsStatus = computed(() => {
  const count = visibleItems.value.length
  if (!count) {
    if (searchTerm.value)
      return props.isChinese ? '未找到相关问题。请试试其他关键词。' : 'No matching questions. Try a different search.'
    return props.isChinese ? '暂无常见问题。' : 'No frequently asked questions yet.'
  }

  if (props.isChinese)
    return searchTerm.value ? `找到 ${count} 个相关问题。` : `共 ${count} 个问题。`

  const label = count === 1 ? 'question' : 'questions'
  return searchTerm.value ? `${count} matching ${label}.` : `${count} ${label}.`
})

function clearSearch() {
  query.value = ''
  searchInput.value?.focus()
}
</script>

<template>
  <div class="sperm-faq">
    <div
      class="sperm-faq__search"
      role="search"
      :aria-label="isChinese ? '捐精常见问题搜索' : 'Sperm donor FAQ search'"
    >
      <label class="sperm-faq__label">
        {{ isChinese ? '搜索常见问题' : 'Search frequently asked questions' }}
        <input
          ref="searchInput"
          v-model="query"
          class="sperm-faq__input"
          type="search"
          :placeholder="isChinese ? '输入关键词' : 'Enter a keyword'"
        >
      </label>
      <button class="sperm-faq__clear" type="button" :disabled="!query" @click="clearSearch">
        {{ isChinese ? '清除搜索' : 'Clear search' }}
      </button>
    </div>

    <div class="sperm-faq__toolbar">
      <p class="sperm-faq__status" role="status" aria-atomic="true">
        {{ resultsStatus }}
      </p>
      <button v-if="visibleItems.length > 1" class="sperm-faq__toggle" type="button" @click="toggleVisibleQuestions">
        {{ allVisibleOpen ? (isChinese ? '收起全部' : 'Collapse all') : (isChinese ? '展开全部' : 'Expand all') }}
      </button>
    </div>

    <div v-if="visibleItems.length" class="sperm-faq__items">
      <details
        v-for="item in visibleItems"
        :key="item.q"
        class="sperm-faq__item"
        :open="openQuestions.has(item.q)"
        @toggle="onQuestionToggle(item.q, $event)"
      >
        <summary class="sperm-faq__question">
          <span>{{ item.q }}</span>
          <span class="sperm-faq__indicator" aria-hidden="true" />
        </summary>
        <p class="sperm-faq__answer yunda-type-body">
          {{ item.a }}
        </p>
      </details>
    </div>
  </div>
</template>

<style scoped>
.sperm-faq {
  --faq-cream: var(--donor-tint, var(--light-cream));
  --faq-brown: var(--donor-ink, var(--yunda-bark));
  --faq-rule: var(--donor-line, var(--yunda-bark));
  --faq-muted: var(--donor-muted, var(--yunda-bark));
  padding: clamp(1rem, 4vw, 1.75rem);
  background: var(--faq-cream);
  color: var(--faq-brown);
}

.sperm-faq__search {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 0.5rem 0.75rem;
}

.sperm-faq__label {
  display: grid;
  flex: 1 1 14rem;
  gap: 0.375rem;
  font-size: 0.875rem;
  font-weight: 650;
}

.sperm-faq__input,
.sperm-faq__clear {
  min-height: 2.75rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--faq-muted);
  border-radius: 0.25rem;
  background: transparent;
  color: inherit;
  line-height: 1.4;
}

.sperm-faq__input {
  width: 100%;
  min-width: 0;
  font-size: 1rem;
}

.sperm-faq__input::placeholder {
  color: var(--faq-muted);
}

.sperm-faq__input::-webkit-search-cancel-button {
  appearance: none;
}

.sperm-faq__clear {
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 650;
}

.sperm-faq__clear:hover:enabled {
  background: var(--faq-brown);
  color: var(--faq-cream);
}

.sperm-faq__clear:disabled {
  opacity: 0.55;
  cursor: default;
}

.sperm-faq__input:focus-visible,
.sperm-faq__clear:focus-visible,
.sperm-faq__toggle:focus-visible,
.sperm-faq__question:focus-visible {
  outline: 2px solid var(--faq-brown);
  outline-offset: 2px;
}

.sperm-faq__toolbar {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
}

.sperm-faq__toggle {
  min-block-size: 2.75rem;
  color: inherit;
  font-size: 0.875rem;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.sperm-faq__status {
  margin: 0.75rem 0 0;
  color: var(--faq-muted);
  font-size: 0.875rem;
  line-height: 1.5;
}

.sperm-faq__items {
  margin-top: 0.875rem;
  border-top: 1px solid var(--faq-rule);
}

.sperm-faq__item {
  border-bottom: 1px solid var(--faq-rule);
}

.sperm-faq__question {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.875rem;
  padding: 0.75rem 0.125rem;
  cursor: pointer;
  list-style: none;
  font-size: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  font-weight: 650;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.sperm-faq__question::-webkit-details-marker {
  display: none;
}

.sperm-faq__indicator {
  flex: none;
  width: 1em;
  text-align: center;
}

.sperm-faq__indicator::before {
  content: '+';
}

.sperm-faq__item[open] .sperm-faq__indicator::before {
  content: '−';
}

.sperm-faq__answer {
  max-width: 68ch;
  margin: 0;
  padding: 0 1.75rem 0.875rem 0.125rem;
  color: var(--faq-muted);
  overflow-wrap: anywhere;
  white-space: pre-line;
}
</style>

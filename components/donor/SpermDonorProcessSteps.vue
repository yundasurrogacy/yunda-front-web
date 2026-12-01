<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{
  items: { title: string, shortTitle: string, happens: string, prepare: string, next: string }[]
  label: string
  isChinese: boolean
}>()

const activeStep = ref(0)
const enhanced = ref(false)
const rail = ref<HTMLElement | null>(null)
const panels = ref<HTMLElement | null>(null)

function stepId(index: number) {
  return `donor-step-${index + 1}`
}

async function revealOnRail(index: number) {
  await nextTick()
  const track = rail.value
  const link = track?.children[index]
  if (!track || !link || track.scrollWidth <= track.clientWidth)
    return

  const trackBounds = track.getBoundingClientRect()
  const linkBounds = link.getBoundingClientRect()
  if (linkBounds.left < trackBounds.left || linkBounds.right > trackBounds.right) {
    track.scrollLeft += linkBounds.left - trackBounds.left - (track.clientWidth - linkBounds.width) / 2
  }
}

function syncStepWithHash() {
  const index = props.items.findIndex((_, i) => window.location.hash === `#${stepId(i)}`)
  const previousPanel = panels.value?.children[activeStep.value]
  const focusWasInPanel = previousPanel?.contains(document.activeElement)
  const nextStep = Math.max(index, 0)
  if (focusWasInPanel && nextStep !== activeStep.value)
    rail.value?.children[nextStep]?.querySelector('a')?.focus({ preventScroll: true })

  activeStep.value = nextStep
  void revealOnRail(nextStep)
  return index
}

function selectStep(event: MouseEvent, index: number) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    return

  event.preventDefault()
  if (window.location.hash !== `#${stepId(index)}`)
    window.history.pushState(window.history.state, '', `#${stepId(index)}`)
  activeStep.value = index
  void revealOnRail(index)
}

async function moveStep(event: MouseEvent, index: number) {
  if (index < 0 || index >= props.items.length)
    return

  selectStep(event, index)
  if (!event.defaultPrevented)
    return

  await nextTick()
  const heading = panels.value?.children[index]?.querySelector('h3')
  heading?.focus({ preventScroll: true })
  heading?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
}

onMounted(async () => {
  const index = syncStepWithHash()
  enhanced.value = true
  window.addEventListener('hashchange', syncStepWithHash)
  window.addEventListener('popstate', syncStepWithHash)
  if (index >= 0) {
    await nextTick()
    rail.value?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncStepWithHash)
  window.removeEventListener('popstate', syncStepWithHash)
})
</script>

<template>
  <nav :aria-label="isChinese ? '捐精流程阶段' : 'Sperm donation stages'">
    <ol ref="rail" class="donor-step-rail" role="list">
      <li v-for="(item, index) in items" :key="item.title">
        <a
          :href="`#${stepId(index)}`"
          :aria-controls="stepId(index)"
          :aria-current="enhanced && activeStep === index ? 'step' : undefined"
          @click="selectStep($event, index)"
        >
          <span class="donor-step-marker" aria-hidden="true">{{ index + 1 }}</span>
          <span>{{ item.shortTitle }}</span>
        </a>
      </li>
    </ol>
  </nav>
  <p v-if="enhanced" class="sr-only" role="status">
    {{ items[activeStep]?.title }}
  </p>
  <ol ref="panels" class="donor-steps" :class="{ 'donor-steps--all': !enhanced }" role="list" :aria-label="label">
    <li
      v-for="(item, index) in items"
      v-show="!enhanced || activeStep === index"
      :id="stepId(index)"
      :key="item.title"
      class="donor-step"
      :class="{ 'donor-step--current': enhanced && activeStep === index }"
    >
      <div class="donor-step__main">
        <h3 tabindex="-1" class="donor-step__title yunda-type-h3">
          {{ item.title }}
        </h3>
        <p class="yunda-type-body">
          {{ item.happens }}
        </p>
      </div>
      <dl class="donor-step__notes">
        <div>
          <dt>{{ isChinese ? '怎么准备' : 'How to prepare' }}</dt>
          <dd class="yunda-type-body">
            {{ item.prepare }}
          </dd>
        </div>
        <div>
          <dt>{{ isChinese ? '接下来会怎样' : 'What happens next' }}</dt>
          <dd class="yunda-type-body">
            {{ item.next }}
          </dd>
        </div>
      </dl>
    </li>
  </ol>
  <nav v-if="enhanced" class="donor-step-controls" :aria-label="isChinese ? '切换流程阶段' : 'Move between stages'">
    <a v-if="activeStep > 0" :href="`#${stepId(activeStep - 1)}`" rel="prev" @click="moveStep($event, activeStep - 1)">
      <span aria-hidden="true">←</span> {{ isChinese ? '上一步' : 'Previous step' }}
    </a>
    <a v-if="activeStep < items.length - 1" class="donor-step-controls__next" :href="`#${stepId(activeStep + 1)}`" rel="next" @click="moveStep($event, activeStep + 1)">
      {{ isChinese ? '下一步' : 'Next step' }} <span aria-hidden="true">→</span>
    </a>
  </nav>
</template>

<style scoped>
.donor-step-rail {
  --marker-size: 2.75rem;
  display: grid;
  grid-auto-columns: minmax(6.5rem, 1fr);
  grid-auto-flow: column;
  margin: 0;
  padding: 0.35rem 0;
  overflow-x: auto;
  scroll-margin-block-start: 7rem;
  scrollbar-color: var(--donor-accent) var(--donor-tint);
  scrollbar-width: thin;
  list-style: none;
}

.donor-step-rail li {
  position: relative;
}

.donor-step-rail li:not(:last-child)::after {
  position: absolute;
  inset-block-start: calc(0.5rem + var(--marker-size) / 2);
  inset-inline-start: 50%;
  width: 100%;
  height: 2px;
  background: var(--donor-line);
  content: '';
  pointer-events: none;
}

.donor-step-rail a {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-rows: var(--marker-size) auto;
  align-content: start;
  justify-items: center;
  gap: 0.65rem;
  min-height: 100%;
  padding: 0.5rem 0.45rem 0.85rem;
  border-radius: 0.4rem;
  color: var(--donor-ink);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;
}

.donor-step-rail a:hover > span:last-child,
.donor-step-rail a[aria-current='step'] > span:last-child {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.28em;
}

.donor-step-rail a:focus-visible,
.donor-step-controls a:focus-visible,
.donor-step__title:focus-visible {
  outline: 2px solid var(--donor-ink);
  outline-offset: 2px;
}

.donor-step-rail a:focus-visible {
  outline-offset: -3px;
}

.donor-step-marker {
  display: grid;
  width: var(--marker-size);
  place-items: center;
  border: 1px solid var(--donor-line);
  border-radius: 50%;
  background: var(--donor-paper);
  font: 700 0.95rem/1 var(--font-sans, sans-serif);
  font-variant-numeric: tabular-nums;
  transition:
    background-color 160ms ease,
    color 160ms ease,
    border-color 160ms ease;
}

.donor-step-rail a:hover .donor-step-marker {
  border-color: var(--donor-accent);
  background: var(--donor-tint);
}

.donor-step-rail a[aria-current='step'] {
  font-weight: 700;
}

.donor-step-rail a[aria-current='step'] .donor-step-marker {
  border-color: var(--donor-ink);
  background: var(--donor-ink);
  color: var(--donor-paper);
}

.donor-steps {
  margin: 1.35rem 0 0;
  padding: 0;
  list-style: none;
}

.donor-step {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border: 1px solid var(--donor-line);
  border-block-start: 2px solid var(--donor-accent);
  border-radius: 0 0 0.5rem 0.5rem;
  scroll-margin-block-start: 7rem;
}

.donor-steps--all .donor-step + .donor-step {
  margin-block-start: 0.75rem;
}

.donor-step--current {
  animation: donor-step-enter 240ms ease-out both;
}

.donor-step__main,
.donor-step__notes {
  padding: clamp(1.1rem, 3vw, 2.5rem);
}

.donor-step__main p,
.donor-step__notes dd {
  color: var(--donor-muted);
}

.donor-step__main p {
  margin-block-start: 0.85rem;
}

.donor-step__title {
  scroll-margin-block-start: 7rem;
}

.donor-step__notes {
  display: grid;
  gap: 0.85rem;
  align-content: start;
  margin: 0;
  background: var(--donor-tint);
}

.donor-step__notes dt {
  font-weight: 700;
}

.donor-step__notes dd {
  margin: 0.25rem 0 0;
}

.donor-step-controls {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  margin-block-start: 0.7rem;
}

.donor-step-controls a {
  display: inline-flex;
  justify-self: start;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.75rem;
  padding-inline: 0.75rem;
  border: 1px solid var(--donor-line);
  border-radius: 0.35rem;
  font-weight: 700;
}

.donor-step-controls a:hover {
  border-color: var(--donor-accent);
  background: var(--donor-tint);
}

.donor-step-controls .donor-step-controls__next {
  grid-column: 2;
  justify-self: end;
}

@media (min-width: 48rem) {
  .donor-step {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  }
}

@media (max-width: 36rem) {
  .donor-step-rail {
    grid-auto-columns: 5.85rem;
  }

  .donor-step-controls {
    gap: 0.35rem;
  }

  .donor-step-controls a {
    padding-inline: 0.5rem;
    font-size: 0.875rem;
  }
}

@keyframes donor-step-enter {
  from {
    opacity: 0.82;
    transform: translateY(0.3rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .donor-step--current {
    animation: none;
  }

  .donor-step-marker {
    transition: none;
  }
}
</style>

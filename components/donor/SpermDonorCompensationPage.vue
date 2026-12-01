<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'
import { spermDonorCompensationCopy } from './spermDonorCompensationCopy'
import SpermDonorFaq from './SpermDonorFaq.vue'
import './sperm-donor-typography.css'

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const pageMeta = {
  en: {
    path: '/sperm-donor-compensation',
    seoTitle: 'Sperm Donor Pay and Compensation | Yunda Surrogacy',
    seoDescription: 'Learn how sperm donor pay may work, including compensation, expenses, payment timing, taxes, eligibility conditions, and written program terms before you apply.',
    breadcrumbCurrent: 'Sperm Donor Compensation',
    primaryCta: 'Open the comparison worksheet',
    secondaryCta: 'Review Donor Requirements',
    trustUpdated: 'Last updated: November 28, 2026',
    trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
    trustNote: 'Yunda Surrogacy provides education and coordination. Ask the responsible donor program for its current written payment and reimbursement terms.',
    sourceFda: 'FDA: Reproductive tissue donation',
    sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
  },
  zh: {
    path: '/sperm-donor-compensation',
    seoTitle: '捐精补偿与支付条款｜Yunda Surrogacy',
    seoDescription: '了解捐精补偿、支付时间、费用、资格条件和书面项目条款应该如何确认。',
    breadcrumbCurrent: '捐精补偿',
    primaryCta: '打开项目对比表',
    secondaryCta: '查看捐精资格要求',
    trustUpdated: '最后更新：2026年11月28日',
    trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
    trustNote: 'Yunda Surrogacy（孕达代孕）提供教育与协调支持。请向负责的捐精项目索取现行书面补偿和报销条款。',
    sourceFda: 'FDA：生殖组织捐赠',
    sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
  },
} as const

const language = computed(() => locale.value === 'zh' ? 'zh' : 'en')
const isChinese = computed(() => language.value === 'zh')
const meta = computed(() => pageMeta[language.value])
const copy = computed(() => spermDonorCompensationCopy[language.value])
const labels = computed(() => isChinese.value
  ? {
      question: '比较问题',
      programA: '项目 A',
      programB: '项目 B',
    }
  : {
      question: 'Comparison question',
      programA: 'Program A',
      programB: 'Program B',
    })

const comparisonAnswers = reactive(
  spermDonorCompensationCopy.en.rows.map(() => ({
    programA: '',
    programB: '',
  })),
)

const worksheet = ref<HTMLDetailsElement | null>(null)

function openWorksheet() {
  if (worksheet.value)
    worksheet.value.open = true
}

const paymentIcons = ['lucide:calendar-clock', 'lucide:wallet', 'lucide:clipboard-check']
const factorIcons = ['lucide:calculator', 'lucide:map-pin', 'lucide:receipt', 'lucide:calendar-sync']

const sectionLinks = computed(() => [
  { id: 'donor-questions', title: copy.value.paymentTitle },
  { id: 'sperm-comp-factors', title: copy.value.factorsTitle },
  { id: 'donor-basics', title: copy.value.comparisonTitle },
  { id: 'donor-faq', title: copy.value.faqTitle },
])

const relatedLinks = computed(() => {
  const pages = isChinese.value
    ? [
        { label: '捐精流程', path: '/sperm-donor-process' },
        { label: '捐精资格要求', path: '/sperm-donor-requirements' },
        { label: '捐精指南', path: '/sperm-donors' },
      ]
    : [
        { label: 'Sperm Donation Process', path: '/sperm-donor-process' },
        { label: 'Sperm Donor Requirements', path: '/sperm-donor-requirements' },
        { label: 'Sperm Donor Guide', path: '/sperm-donors' },
      ]

  return pages.map(page => ({
    ...page,
    to: localePath(page.path),
  }))
})

const pageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: meta.value.path,
  name: copy.value.title,
  description: meta.value.seoDescription,
  about: copy.value.answerTitle,
  audience: 'Potential sperm donors',
  inLanguage: isChinese.value ? 'zh-CN' : 'en-US',
  dateModified: '2026-11-28',
  breadcrumbs: [
    { name: isChinese.value ? '首页' : 'Home', url: '/' },
    { name: meta.value.breadcrumbCurrent, url: meta.value.path },
  ],
  service: {
    name: isChinese.value ? '捐精教育与协调支持' : 'Sperm donor education and coordination support',
    serviceType: isChinese.value ? '捐精项目说明' : 'Sperm donor program guidance',
    audience: 'Potential sperm donors',
    description: copy.value.answerBody,
  },
  itemList: {
    name: sectionLinks.value[0].title,
    description: copy.value.lead,
    items: sectionLinks.value.map(({ title, id }, index) => ({
      position: index + 1,
      name: title,
      url: `${meta.value.path}#${id}`,
    })),
  },
}))

useHead(() => ({
  title: meta.value.seoTitle,
  meta: [
    { name: 'description', content: meta.value.seoDescription },
    { property: 'og:title', content: meta.value.seoTitle },
    { property: 'og:description', content: meta.value.seoDescription },
    { name: 'twitter:title', content: meta.value.seoTitle },
    { name: 'twitter:description', content: meta.value.seoDescription },
  ],
  script: pageSchemas.value.map((schema, index) => ({
    key: `schema-sperm-donor-compensation-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="sperm-comp-page">
    <AppHeader />

    <main class="sperm-donor-content">
      <section class="sperm-comp-hero" aria-labelledby="sperm-comp-title">
        <div class="sperm-comp-shell sperm-comp-hero__layout">
          <div class="sperm-comp-hero__intro">
            <h1 id="sperm-comp-title" class="yunda-type-h1">
              {{ copy.title }}
            </h1>
            <p class="sperm-comp-hero__lead yunda-type-body">
              {{ copy.lead }}
            </p>
            <div class="sperm-comp-answer">
              <h2 class="yunda-type-h2">
                {{ copy.answerTitle }}
              </h2>
              <p class="yunda-type-body">
                {{ copy.answerBody }}
              </p>
            </div>
            <div class="sperm-comp-actions">
              <a href="#donor-basics" class="sperm-comp-button" @click="openWorksheet">
                {{ meta.primaryCta }}
                <Icon name="lucide:arrow-down" aria-hidden="true" />
              </a>
              <NuxtLink
                :to="localePath('/sperm-donor-requirements')"
                class="sperm-comp-text-link"
              >
                {{ meta.secondaryCta }} <span aria-hidden="true">↗</span>
              </NuxtLink>
            </div>
          </div>

          <section id="donor-questions" class="sperm-comp-payment" aria-labelledby="sperm-comp-payment-title">
            <h2 id="sperm-comp-payment-title" class="yunda-type-h2">
              {{ copy.paymentTitle }}
            </h2>
            <ul class="sperm-comp-payment__list" role="list">
              <li v-for="(item, index) in copy.paymentDetails" :key="item.title">
                <span class="sperm-comp-payment__icon" aria-hidden="true">
                  <Icon :name="paymentIcons[index]" />
                </span>
                <div>
                  <h3 class="yunda-type-h3">
                    {{ item.title }}
                  </h3>
                  <p class="yunda-type-body">
                    {{ item.body }}
                  </p>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </section>

      <section id="sperm-comp-factors" class="sperm-comp-section" aria-labelledby="sperm-comp-factors-title">
        <div class="sperm-comp-shell">
          <h2 id="sperm-comp-factors-title" class="yunda-type-h2">
            {{ copy.factorsTitle }}
          </h2>
          <ul class="sperm-comp-factors" role="list">
            <li v-for="(item, index) in copy.factors" :key="item.title">
              <Icon :name="factorIcons[index]" class="sperm-comp-factor-icon" aria-hidden="true" />
              <h3 class="yunda-type-h3">
                {{ item.title }}
              </h3>
              <p class="yunda-type-body">
                {{ item.body }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section id="donor-basics" class="sperm-comp-section sperm-comp-section--comparison" aria-labelledby="sperm-comp-comparison-title">
        <div class="sperm-comp-shell">
          <h2 id="sperm-comp-comparison-title" class="yunda-type-h2">
            {{ copy.comparisonTitle }}
          </h2>
          <details ref="worksheet" class="sperm-comp-worksheet">
            <summary>
              <h3 class="yunda-type-h4">
                {{ copy.comparisonToggle }}
                <Icon name="lucide:chevron-down" class="sperm-comp-worksheet__toggle" aria-hidden="true" />
              </h3>
            </summary>
            <p class="yunda-type-body">
              {{ copy.comparisonIntro }}
            </p>
            <div class="sperm-comp-worksheet__header" aria-hidden="true">
              <span>{{ labels.question }}</span>
              <span>{{ labels.programA }}</span>
              <span>{{ labels.programB }}</span>
            </div>

            <ul class="sperm-comp-worksheet__rows" role="list" :aria-label="copy.comparisonTitle">
              <li
                v-for="(row, index) in copy.rows"
                :key="index"
                class="sperm-comp-worksheet__row"
              >
                <div class="sperm-comp-worksheet__question">
                  <h4 :id="`sperm-comp-question-${index}`" class="yunda-type-h4">
                    {{ row.title }}
                  </h4>
                  <p :id="`sperm-comp-prompt-${index}`" class="yunda-type-body">
                    {{ row.prompt }}
                  </p>
                </div>

                <label class="sperm-comp-field" :for="`sperm-comp-program-a-${index}`">
                  <span :id="`sperm-comp-program-a-label-${index}`">
                    {{ labels.programA }}
                  </span>
                  <textarea
                    :id="`sperm-comp-program-a-${index}`"
                    v-model="comparisonAnswers[index].programA"
                    :aria-labelledby="`sperm-comp-question-${index} sperm-comp-program-a-label-${index}`"
                    :aria-describedby="`sperm-comp-prompt-${index}`"
                    rows="4"
                    autocomplete="off"
                    spellcheck="true"
                  />
                </label>

                <label class="sperm-comp-field" :for="`sperm-comp-program-b-${index}`">
                  <span :id="`sperm-comp-program-b-label-${index}`">
                    {{ labels.programB }}
                  </span>
                  <textarea
                    :id="`sperm-comp-program-b-${index}`"
                    v-model="comparisonAnswers[index].programB"
                    :aria-labelledby="`sperm-comp-question-${index} sperm-comp-program-b-label-${index}`"
                    :aria-describedby="`sperm-comp-prompt-${index}`"
                    rows="4"
                    autocomplete="off"
                    spellcheck="true"
                  />
                </label>
              </li>
            </ul>
          </details>
          <details class="sperm-comp-worksheet sperm-comp-planning">
            <summary>
              <h3 class="yunda-type-h4">
                {{ isChinese ? '把条款放进自己的日程和预算里' : 'Compare the terms against your calendar and budget' }}
                <Icon name="lucide:chevron-down" class="sperm-comp-worksheet__toggle" aria-hidden="true" />
              </h3>
            </summary>
            <div class="sperm-comp-planning__examples">
              <article v-for="item in copy.terms" :key="item.title">
                <h4 class="yunda-type-h4">
                  {{ item.title }}
                </h4>
                <p class="yunda-type-body">
                  {{ item.body }}
                </p>
              </article>
            </div>
          </details>
        </div>
      </section>

      <section id="donor-faq" class="sperm-comp-section sperm-comp-faq" aria-labelledby="sperm-comp-faq-title">
        <div class="sperm-comp-shell sperm-comp-faq__layout">
          <h2 id="sperm-comp-faq-title" class="yunda-type-h2">
            {{ copy.faqTitle }}
          </h2>
          <SpermDonorFaq :items="copy.faqs" :is-chinese="isChinese" />
        </div>
      </section>

      <nav class="sperm-comp-related" :aria-label="isChinese ? '捐精相关指南' : 'Related sperm donor guides'">
        <div class="sperm-comp-shell sperm-comp-related__links">
          <NuxtLink
            v-for="link in relatedLinks"
            :key="link.path"
            :to="link.to"
            class="sperm-comp-text-link"
          >
            {{ link.label }} <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
      </nav>

      <SeoTrustNote
        :updated="meta.trustUpdated"
        :reviewed-by="meta.trustReviewed"
        :note="meta.trustNote"
        :sources="[
          { label: meta.sourceFda, href: 'https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/what-you-should-know-reproductive-tissue-donation' },
          { label: meta.sourceAsrm, href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/guidance-regarding-gamete-and-embryo-donation' },
        ]"
      />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.sperm-comp-page {
  --donor-ink: var(--yunda-bark);
  --donor-muted: color-mix(in srgb, var(--yunda-bark) 82%, var(--white));
  --donor-paper: var(--white);
  --donor-accent: var(--yunda-maple);
  --donor-tint: var(--head-bg);
  --donor-line: color-mix(in srgb, var(--yunda-bark) 23%, var(--white));
  background: var(--donor-paper);
  color: var(--donor-ink);
}

.sperm-comp-shell {
  width: min(100%, 84rem);
  margin-inline: auto;
  padding-inline: clamp(1.125rem, 4.5vw, 4.5rem);
}

.sperm-comp-hero {
  border-block-end: 1px solid var(--donor-line);
  background: var(--donor-tint);
}

.sperm-comp-hero__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.93fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  padding-block: clamp(2.75rem, 6vw, 6rem);
}

.sperm-comp-hero h1,
.sperm-comp-payment h2,
.sperm-comp-section h2,
.sperm-comp-worksheet h3,
.sperm-comp-worksheet h4 {
  margin: 0;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}

.sperm-comp-hero h1 {
  max-inline-size: 18ch;
}

.sperm-comp-hero__lead {
  max-inline-size: 53ch;
  margin: 1rem 0 0;
  color: var(--donor-muted);
}

.sperm-comp-answer {
  max-inline-size: 55ch;
  padding-inline-start: 1rem;
  margin-block-start: 1.45rem;
  border-inline-start: 2px solid var(--donor-accent);
}

.sperm-comp-answer h2,
.sperm-comp-payment h3,
.sperm-comp-factors h3 {
  margin: 0;
}

.sperm-comp-answer p,
.sperm-comp-payment p,
.sperm-comp-factors p {
  margin: 0.4rem 0 0;
}

.sperm-comp-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem 1.35rem;
  margin-block-start: 1.7rem;
}

.sperm-comp-button {
  display: inline-flex;
  min-block-size: 2.9rem;
  align-items: center;
  gap: 0.6rem;
  padding: 0.74rem 1.15rem;
  border: 1px solid var(--donor-ink);
  border-radius: 0.3rem;
  background: var(--donor-ink);
  color: var(--donor-paper);
  font-weight: 700;
  line-height: 1.35;
  text-decoration: none;
}

.sperm-comp-text-link {
  display: inline-flex;
  min-block-size: 2.75rem;
  align-items: center;
  gap: 0.5rem;
  color: var(--donor-ink);
  font-weight: 700;
  line-height: 1.5;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.24em;
}

.sperm-comp-payment {
  scroll-margin-block-start: 6rem;
  padding: clamp(1.25rem, 3vw, 2.75rem);
  border-block-start: 4px solid var(--donor-accent);
  border-radius: 0.5rem;
  background: var(--donor-ink);
  color: var(--donor-paper);
}

.sperm-comp-payment :is(h2, h3, p) {
  color: inherit;
}

.sperm-comp-payment__list {
  padding: 0;
  margin: clamp(0.9rem, 2vw, 1.6rem) 0 0;
  list-style: none;
}

.sperm-comp-payment__list li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: clamp(0.75rem, 1.6vw, 1.15rem);
  padding-block: 0.95rem;
  border-block-start: 1px solid color-mix(in srgb, var(--donor-paper) 25%, transparent);
}

.sperm-comp-payment__list li:last-child {
  padding-block-end: 0;
}

.sperm-comp-payment__icon {
  display: grid;
  inline-size: 2.5rem;
  block-size: 2.5rem;
  place-items: center;
  border-radius: 50%;
  background: var(--donor-tint);
  color: var(--donor-ink);
  font-size: 1.2rem;
  line-height: 1;
}

.sperm-comp-payment p {
  color: var(--donor-tint);
}

.sperm-comp-section {
  scroll-margin-block-start: 6rem;
  padding-block: clamp(2.75rem, 6vw, 5.5rem);
}

.sperm-comp-factors {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(0.8rem, 1.8vw, 1.5rem);
  padding: 0;
  margin: clamp(1.25rem, 3vw, 2rem) 0 0;
  list-style: none;
}

.sperm-comp-factors li {
  min-inline-size: 0;
  padding: clamp(1rem, 2vw, 1.5rem);
  border: 1px solid var(--donor-line);
  border-radius: 0.5rem;
  background: var(--donor-tint);
}

.sperm-comp-factor-icon {
  display: block;
  margin-block-end: 0.8rem;
  color: var(--donor-ink);
  font-size: 1.4rem;
}

.sperm-comp-answer p,
.sperm-comp-factors p,
.sperm-comp-worksheet > p {
  color: var(--donor-muted);
}

.sperm-comp-planning__examples {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 25rem), 1fr));
  column-gap: clamp(1rem, 4vw, 3rem);
}

.sperm-comp-planning__examples article {
  padding-block: 1rem;
  border-block-start: 1px solid var(--donor-line);
}

.sperm-comp-planning__examples p {
  color: var(--donor-muted);
}

.sperm-comp-section--comparison {
  border-block: 1px solid var(--donor-line);
  background: var(--donor-tint);
}

.sperm-comp-worksheet {
  padding-inline: clamp(1rem, 3vw, 2.25rem);
  margin-block-start: clamp(1.15rem, 3vw, 1.75rem);
  border: 1px solid var(--donor-line);
  border-radius: 0.5rem;
  background: var(--donor-paper);
}

.sperm-comp-worksheet summary {
  padding-block: 0.75rem;
  cursor: pointer;
  list-style: none;
}

.sperm-comp-worksheet summary h3 {
  display: flex;
  min-block-size: 2rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.sperm-comp-worksheet summary::-webkit-details-marker {
  display: none;
}

.sperm-comp-worksheet__toggle {
  flex-shrink: 0;
  font-size: 1.25rem;
}

.sperm-comp-worksheet[open] .sperm-comp-worksheet__toggle {
  transform: rotate(180deg);
}

.sperm-comp-worksheet > p {
  max-inline-size: 72ch;
  margin: 0 0 0.8rem;
}

.sperm-comp-worksheet__header,
.sperm-comp-worksheet__row {
  display: grid;
  grid-template-columns: minmax(0, 0.86fr) repeat(2, minmax(0, 1fr));
  gap: clamp(0.75rem, 2vw, 1.6rem);
}

.sperm-comp-worksheet__header {
  padding-block: 0.65rem;
  font-size: 0.88rem;
  font-weight: 700;
}

.sperm-comp-worksheet__rows {
  padding: 0;
  margin: 0;
  list-style: none;
}

.sperm-comp-worksheet__row {
  align-items: start;
  padding-block: clamp(1rem, 2.5vw, 1.65rem);
  border-block-start: 1px solid var(--donor-line);
}

.sperm-comp-worksheet__question p {
  margin: 0.4rem 0 0;
  color: var(--donor-muted);
}

.sperm-comp-field {
  display: grid;
  gap: 0.45rem;
  min-inline-size: 0;
  font-size: 0.9rem;
  font-weight: 700;
}

.sperm-comp-field textarea {
  display: block;
  inline-size: 100%;
  min-block-size: 6rem;
  padding: 0.7rem;
  border: 1px solid var(--donor-ink);
  border-radius: 0.3rem;
  background: var(--donor-paper);
  color: var(--donor-ink);
  font: inherit;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  resize: vertical;
}

.sperm-comp-faq__layout {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
  align-items: start;
  gap: clamp(1.5rem, 5vw, 5rem);
}

.sperm-comp-related {
  padding-block: clamp(1rem, 2vw, 1.75rem);
  border-block-start: 1px solid var(--donor-line);
  background: var(--donor-tint);
}

.sperm-comp-related__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 2rem;
}

.sperm-comp-page :where(a, summary, textarea):focus-visible {
  outline: 2px solid var(--donor-ink);
  outline-offset: 3px;
}

@media (min-width: 48.001rem) {
  .sperm-comp-field > span {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

@media (max-width: 64rem) {
  .sperm-comp-factors {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 54rem) {
  .sperm-comp-hero__layout,
  .sperm-comp-faq__layout {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 48rem) {
  .sperm-comp-worksheet__header {
    display: none;
  }

  .sperm-comp-worksheet__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sperm-comp-worksheet__question {
    grid-column: 1 / -1;
  }
}

@media (max-width: 32rem) {
  .sperm-comp-factors,
  .sperm-comp-worksheet__row {
    grid-template-columns: minmax(0, 1fr);
  }

  .sperm-comp-actions {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.4rem;
  }
}
</style>

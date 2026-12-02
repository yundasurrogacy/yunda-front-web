<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'
import { spermDonorCompensationCopy } from './spermDonorCompensationCopy'
import SpermDonorFaq from './SpermDonorFaq.vue'
import { spermDonorOverviewCopy } from './spermDonorOverviewCopy'
import { spermDonorProcessCopy } from './spermDonorProcessCopy'
import SpermDonorProcessSteps from './SpermDonorProcessSteps.vue'
import { spermDonorRequirementsCopy } from './spermDonorRequirementsCopy'
import './sperm-donor-typography.css'

type PageKey = 'overview' | 'requirements' | 'process' | 'compensation'

const props = defineProps<{
  page: PageKey
}>()

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const pages = {
  en: {
    overview: {
      path: '/sperm-donors',
      seoTitle: 'How to Donate Sperm: A Sperm Donor Guide | Yunda Surrogacy',
      seoDescription: 'Learn how to donate sperm, how donor programs may work, and what to ask about requirements, screening, collection visits, privacy, and written terms.',
      breadcrumbCurrent: 'Sperm Donor Guide',
      primaryCta: 'Ask About Sperm Donation',
      secondaryCta: 'Review Donor Requirements',
      secondaryHref: '/sperm-donor-requirements',
      trustUpdated: 'Last updated: November 28, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. Confirm program availability, donor intake, medical eligibility, testing, sample handling, privacy, compensation, and payment terms with the responsible sperm bank, clinic, tissue establishment, and qualified professionals.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    requirements: {
      path: '/sperm-donor-requirements',
      seoTitle: 'Can You Donate Sperm? Requirements | Yunda Surrogacy',
      seoDescription: 'Learn whether you may qualify to donate sperm and what to ask about age, health history, testing, screening, privacy, and program requirements before you apply.',
      breadcrumbCurrent: 'Sperm Donor Requirements',
      primaryCta: 'Ask About Sperm Donor Eligibility',
      secondaryCta: 'Read the Donation Process',
      secondaryHref: '/sperm-donor-process',
      trustUpdated: 'Last updated: November 28, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. The responsible program and qualified professionals decide medical eligibility, testing, counseling, consent, privacy, and participation terms.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    process: {
      path: '/sperm-donor-process',
      seoTitle: 'Sperm Donation Process & Collection | Yunda Surrogacy',
      seoDescription: 'Learn how the donor sperm process may work, including intake, screening, collection at an approved location, laboratory handling, and follow-up questions.',
      breadcrumbCurrent: 'Sperm Donation Process',
      primaryCta: 'Explore the Stages',
      secondaryCta: 'Review Donor Requirements',
      secondaryHref: '/sperm-donor-requirements',
      trustUpdated: 'Last updated: November 28, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. Medical screening, laboratory decisions, sample handling, privacy, consent, and program participation are handled and confirmed by the responsible professionals and tissue establishment.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    compensation: {
      path: '/sperm-donor-compensation',
      seoTitle: 'Sperm Donor Pay and Compensation | Yunda Surrogacy',
      seoDescription: 'Learn how sperm donor pay may work, including compensation, expenses, payment timing, taxes, eligibility conditions, and written program terms before you apply.',
      breadcrumbCurrent: 'Sperm Donor Compensation',
      primaryCta: 'Ask About Current Donor Pay Terms',
      secondaryCta: 'Review Donor Requirements',
      secondaryHref: '/sperm-donor-requirements',
      trustUpdated: 'Last updated: November 28, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. It has not published a donor pay amount because current program terms, partner scope, locations, payment timing, expense rules, tax documentation, and qualification conditions have not been confirmed for this project.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
  },
  zh: {
    overview: {
      path: '/sperm-donors',
      seoTitle: '捐精指南：了解捐精项目如何运作｜Yunda Surrogacy',
      seoDescription: '了解捐精项目可能包括哪些流程、筛查和就诊安排，以及提交个人信息前应该询问什么。',
      breadcrumbCurrent: '捐精指南',
      primaryCta: '咨询捐精项目',
      secondaryCta: '查看捐精资格要求',
      secondaryHref: '/sperm-donor-requirements',
      trustUpdated: '最后更新：2026年11月28日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。项目可用性、供体招募、医疗资格、检测、样本处理、隐私、补偿和支付条款，需要由负责的精子库、诊所、生殖组织及合格专业人士确认。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
    requirements: {
      path: '/sperm-donor-requirements',
      seoTitle: '捐精资格要求与筛查问题｜Yunda Surrogacy',
      seoDescription: '了解捐精者常见资格和筛查问题，包括健康史、检测、隐私和就诊要求。',
      breadcrumbCurrent: '捐精资格要求',
      primaryCta: '咨询资格要求',
      secondaryCta: '查看捐精流程',
      secondaryHref: '/sperm-donor-process',
      trustUpdated: '最后更新：2026年11月28日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。医疗资格、检测、咨询、同意、隐私和参与条款由负责的项目方及合格专业人士决定。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
    process: {
      path: '/sperm-donor-process',
      seoTitle: '捐精流程：筛查、就诊与取样说明｜Yunda Surrogacy',
      seoDescription: '了解捐精流程，从初步审核和筛查到取样就诊、实验室处理和后续沟通。',
      breadcrumbCurrent: '捐精流程',
      primaryCta: '查看各阶段',
      secondaryCta: '查看捐精资格要求',
      secondaryHref: '/sperm-donor-requirements',
      trustUpdated: '最后更新：2026年11月28日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。医疗筛查、实验室决定、样本处理、隐私、同意和项目参与由负责的专业人士及生殖组织处理和确认。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
    compensation: {
      path: '/sperm-donor-compensation',
      seoTitle: '捐精补偿与支付条款｜Yunda Surrogacy',
      seoDescription: '了解捐精补偿、支付时间、费用、资格条件和书面项目条款应该如何确认。',
      breadcrumbCurrent: '捐精补偿',
      primaryCta: '咨询当前项目条款',
      secondaryCta: '查看捐精资格要求',
      secondaryHref: '/sperm-donor-requirements',
      trustUpdated: '最后更新：2026年11月28日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。本项目尚未确认当前补偿金额、合作方范围、支付时间、费用规则和税务文件，因此页面不发布具体金额。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
  },
}

const language = computed(() => locale.value === 'zh' ? 'zh' : 'en')
const isChinese = computed(() => language.value === 'zh')
const meta = computed(() => pages[language.value][props.page])
const overview = computed(() => spermDonorOverviewCopy[language.value])
const requirements = computed(() => spermDonorRequirementsCopy[language.value])
const process = computed(() => spermDonorProcessCopy[language.value])
const compensation = computed(() => spermDonorCompensationCopy[language.value])

const c = computed(() => ({
  overview: overview.value,
  requirements: requirements.value,
  process: process.value,
  compensation: compensation.value,
})[props.page])

const pageRoot = ref<HTMLElement | null>(null)
let revealObserver: IntersectionObserver | null = null

const nextLinks = computed(() => ({
  overview: ['requirements', 'process', 'compensation'],
  requirements: ['process', 'overview', 'compensation'],
  process: ['requirements', 'compensation', 'overview'],
  compensation: ['process', 'requirements', 'overview'],
} satisfies Record<PageKey, PageKey[]>)[props.page].map(key => pages[language.value][key]))

const contentsLabel = computed(() => isChinese.value ? '本页目录' : 'On this page')
const sectionLinks = computed(() => [
  ...{
    overview: overview.value.sections.map(({ id, title }) => ({ id, title })),
    requirements: [
      { id: 'donor-basics', title: requirements.value.matrixTitle },
      { id: 'donor-questions', title: requirements.value.preparationTitle },
    ],
    process: [
      { id: 'donor-details', title: process.value.timelineTitle },
      { id: 'donor-questions', title: process.value.followupTitle },
    ],
    compensation: [
      { id: 'donor-basics', title: compensation.value.comparisonTitle },
      { id: 'donor-questions', title: compensation.value.termsTitle },
    ],
  }[props.page],
  { id: 'donor-faq', title: c.value.faqTitle },
])

onMounted(() => {
  if (!pageRoot.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return

  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add('sperm-enter')
        observer.unobserve(target)
      }
    })
  }, { rootMargin: '0px 0px -7% 0px' })

  pageRoot.value.querySelectorAll('[data-reveal]').forEach(item => revealObserver?.observe(item))
})

onBeforeUnmount(() => revealObserver?.disconnect())

const pageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: meta.value.path,
  name: c.value.title,
  description: meta.value.seoDescription,
  about: c.value.answerTitle,
  audience: 'Potential sperm donors',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  dateModified: '2026-11-28',
  breadcrumbs: [
    { name: locale.value === 'zh' ? '首页' : 'Home', url: '/' },
    { name: meta.value.breadcrumbCurrent, url: meta.value.path },
  ],
  service: {
    name: locale.value === 'zh' ? '捐精教育与协调支持' : 'Sperm donor education and coordination support',
    serviceType: locale.value === 'zh' ? '捐精项目说明' : 'Sperm donor program guidance',
    audience: 'Potential sperm donors',
    description: c.value.answerBody,
  },
  itemList: {
    name: sectionLinks.value[0].title,
    description: c.value.lead,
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
    key: `schema-sperm-donor-${props.page}-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div ref="pageRoot" class="sperm-guide" :class="`sperm-guide--${props.page}`">
    <AppHeader />

    <main class="sperm-donor-content">
      <section class="sperm-hero" aria-labelledby="sperm-title">
        <div class="sperm-shell sperm-hero__layout">
          <div class="sperm-hero__intro">
            <p class="sperm-kicker">
              {{ meta.breadcrumbCurrent }}
            </p>
            <h1 id="sperm-title" class="yunda-type-h1">
              {{ c.title }}
            </h1>
            <p class="sperm-hero__lead yunda-type-body">
              {{ c.lead }}
            </p>
            <div class="sperm-actions">
              <a :href="props.page === 'process' ? '#donor-details' : 'mailto:kaylal@yundasurrogacy.com'" class="sperm-button">{{ meta.primaryCta }}</a>
              <NuxtLink v-if="props.page !== 'process'" :to="localePath(meta.secondaryHref)" class="sperm-text-link">
                {{ meta.secondaryCta }} <span aria-hidden="true">↗</span>
              </NuxtLink>
            </div>
          </div>
          <div class="sperm-hero__aside">
            <div class="sperm-answer">
              <h2 class="yunda-type-h2">
                {{ c.answerTitle }}
              </h2>
              <p class="yunda-type-body">
                {{ c.answerBody }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <nav class="sperm-contents" :aria-label="contentsLabel">
        <div class="sperm-shell sperm-contents__layout">
          <p class="sperm-kicker">
            {{ contentsLabel }}
          </p>
          <ul>
            <li v-for="section in sectionLinks" :key="section.id">
              <a :href="`#${section.id}`">{{ section.title }} <span aria-hidden="true">↓</span></a>
            </li>
          </ul>
        </div>
      </nav>

      <template v-if="props.page === 'overview'">
        <section v-for="section in overview.sections" :id="section.id" :key="section.id" class="sperm-section sperm-overview-section" :class="{ 'sperm-detail': section.id === 'process' }">
          <div class="sperm-shell sperm-reading-layout">
            <div class="sperm-reading-heading" data-reveal>
              <h2 class="yunda-type-h2">
                {{ section.title }}
              </h2>
              <p class="yunda-type-body">
                {{ section.intro }}
              </p>
              <NuxtLink v-if="section.id === 'process'" :to="localePath('/sperm-donor-process')" class="sperm-text-link sperm-context-link">
                {{ isChinese ? '查看完整捐精流程' : 'See the full sperm donation process' }} <span aria-hidden="true">↗</span>
              </NuxtLink>
            </div>
            <div class="sperm-explainer__items">
              <figure v-if="section.email" class="sperm-email">
                <figcaption>{{ section.email.label }}</figcaption>
                <blockquote class="yunda-type-body">
                  <h3 class="yunda-type-h3">
                    {{ section.email.subject }}
                  </h3>
                  <p class="yunda-type-body">
                    {{ section.email.body }}
                  </p>
                </blockquote>
              </figure>
              <article v-for="item in section.items" :key="item.title" data-reveal>
                <h3 class="yunda-type-h3">
                  {{ item.title }}
                </h3>
                <p class="sperm-prose yunda-type-body">
                  {{ item.body }}
                </p>
              </article>
            </div>
          </div>
        </section>
      </template>

      <template v-else-if="props.page === 'requirements'">
        <section id="donor-basics" class="sperm-section">
          <div class="sperm-shell">
            <div class="sperm-section__intro" data-reveal>
              <h2 class="yunda-type-h2">
                {{ requirements.matrixTitle }}
              </h2>
              <p class="yunda-type-body">
                {{ requirements.matrixIntro }}
              </p>
            </div>
            <ul class="sperm-requirements-matrix" role="list">
              <li v-for="row in requirements.rows" :key="row.title" data-reveal>
                <h3 class="yunda-type-h3">
                  {{ row.title }}
                </h3>
                <dl>
                  <div>
                    <dt>{{ isChinese ? '你可以准备' : 'What you can prepare' }}</dt>
                    <dd class="yunda-type-body">
                      {{ row.prepare }}
                    </dd>
                  </div>
                  <div>
                    <dt>{{ isChinese ? '由谁确认' : 'Who confirms it' }}</dt>
                    <dd class="yunda-type-body">
                      {{ row.reviewer }}
                    </dd>
                  </div>
                </dl>
              </li>
            </ul>
          </div>
        </section>
        <section id="donor-questions" class="sperm-section sperm-detail">
          <div class="sperm-shell sperm-reading-layout">
            <div class="sperm-reading-heading">
              <h2 class="yunda-type-h2">
                {{ requirements.preparationTitle }}
              </h2>
              <p class="yunda-type-body">
                {{ requirements.preparationIntro }}
              </p>
              <NuxtLink :to="localePath('/sperm-donor-process')" class="sperm-text-link sperm-context-link">
                {{ isChinese ? '查看资料提交后的流程' : 'See what happens after intake' }} <span aria-hidden="true">↗</span>
              </NuxtLink>
            </div>
            <div class="sperm-explainer__items">
              <article v-for="item in requirements.preparation" :key="item.title" data-reveal>
                <h3 class="yunda-type-h3">
                  {{ item.title }}
                </h3>
                <p class="sperm-prose yunda-type-body">
                  {{ item.body }}
                </p>
              </article>
            </div>
          </div>
        </section>
      </template>

      <template v-else-if="props.page === 'process'">
        <section id="donor-details" class="sperm-section" aria-labelledby="donor-timeline-title">
          <div class="sperm-shell">
            <div class="sperm-section__intro" data-reveal>
              <h2 id="donor-timeline-title" class="yunda-type-h2">
                {{ process.timelineTitle }}
              </h2>
              <p class="yunda-type-body">
                {{ process.timelineIntro }}
              </p>
            </div>
            <SpermDonorProcessSteps :items="process.steps" :label="process.timelineTitle" :is-chinese="isChinese" />
          </div>
        </section>
        <section class="sperm-section sperm-process-contact" aria-labelledby="donor-contact-title">
          <div class="sperm-shell sperm-process-contact__layout">
            <div>
              <h2 id="donor-contact-title" class="yunda-type-h2">
                {{ process.firstContact.title }}
              </h2>
              <p class="yunda-type-body">
                {{ process.firstContact.body }}
              </p>
              <figure class="sperm-process-contact__example">
                <figcaption>{{ process.firstContact.exampleLabel }}</figcaption>
                <blockquote class="yunda-type-body">
                  {{ process.firstContact.example }}
                </blockquote>
              </figure>
            </div>
            <img
              src="/images/pages/sperm-donors/conversation.jpg"
              srcset="/images/pages/sperm-donors/conversation-small.jpg 720w, /images/pages/sperm-donors/conversation.jpg 1280w"
              sizes="(min-width: 84rem) 560px, (min-width: 56rem) 44vw, 91vw"
              width="1280"
              height="853"
              loading="lazy"
              decoding="async"
              alt=""
            >
          </div>
        </section>
        <section class="sperm-section sperm-process-visit" aria-labelledby="donor-visit-title">
          <div class="sperm-shell">
            <div class="sperm-section__intro">
              <h2 id="donor-visit-title" class="yunda-type-h2">
                {{ process.appointments.title }}
              </h2>
              <p class="yunda-type-body">
                {{ process.appointments.intro }}
              </p>
            </div>
            <div class="sperm-process-visit__layout">
              <div v-for="item in process.appointments.items" :key="item.title" class="sperm-process-visit__group">
                <h3 class="yunda-type-h3">
                  {{ item.title }}
                </h3>
                <ul>
                  <li v-for="question in item.questions" :key="question" class="yunda-type-body">
                    {{ question }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section id="donor-questions" class="sperm-section sperm-detail">
          <div class="sperm-shell sperm-reading-layout">
            <div class="sperm-reading-heading">
              <h2 class="yunda-type-h2">
                {{ process.followupTitle }}
              </h2>
              <p class="yunda-type-body">
                {{ process.followupIntro }}
              </p>
            </div>
            <div class="sperm-explainer__items">
              <article v-for="item in process.followup" :key="item.title" data-reveal>
                <h3 class="yunda-type-h3">
                  {{ item.title }}
                </h3>
                <p class="sperm-prose yunda-type-body">
                  {{ item.body }}
                </p>
              </article>
            </div>
          </div>
        </section>
      </template>

      <template v-else>
        <section id="donor-basics" class="sperm-section sperm-comparison">
          <div class="sperm-shell">
            <div class="sperm-section__intro" data-reveal>
              <h2 id="sperm-comparison-title" class="yunda-type-h2">
                {{ compensation.comparisonTitle }}
              </h2>
              <p class="yunda-type-body">
                {{ compensation.comparisonIntro }}
              </p>
            </div>
            <ul class="sperm-comparison__list" role="list" aria-labelledby="sperm-comparison-title">
              <li v-for="row in compensation.rows" :key="row.title" data-reveal>
                <h3 class="yunda-type-h3">
                  {{ row.title }}
                </h3>
                <p class="yunda-type-body">
                  {{ row.prompt }}
                </p>
                <div class="sperm-comparison__fields">
                  <label>
                    <span>{{ isChinese ? '项目 A' : 'Program A' }}</span>
                    <textarea :aria-label="`${row.title} – ${isChinese ? '项目 A' : 'Program A'}`" rows="2" autocomplete="off" />
                  </label>
                  <label>
                    <span>{{ isChinese ? '项目 B' : 'Program B' }}</span>
                    <textarea :aria-label="`${row.title} – ${isChinese ? '项目 B' : 'Program B'}`" rows="2" autocomplete="off" />
                  </label>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section id="donor-questions" class="sperm-section sperm-detail">
          <div class="sperm-shell sperm-reading-layout">
            <div class="sperm-reading-heading">
              <h2 class="yunda-type-h2">
                {{ compensation.termsTitle }}
              </h2>
              <p class="yunda-type-body">
                {{ compensation.termsIntro }}
              </p>
            </div>
            <div class="sperm-explainer__items">
              <article v-for="item in compensation.terms" :key="item.title" data-reveal>
                <h3 class="yunda-type-h3">
                  {{ item.title }}
                </h3>
                <p class="sperm-prose yunda-type-body">
                  {{ item.body }}
                </p>
              </article>
            </div>
          </div>
        </section>
      </template>

      <section id="donor-faq" class="sperm-section sperm-faq-section" aria-labelledby="sperm-faq-title">
        <div class="sperm-shell sperm-donor-faq-layout">
          <h2 id="sperm-faq-title" class="yunda-type-h2">
            {{ c.faqTitle }}
          </h2>
          <SpermDonorFaq :items="c.faqs" :is-chinese="isChinese" />
        </div>
      </section>

      <nav class="sperm-section sperm-resources" :aria-label="isChinese ? '捐精相关指南' : 'Related sperm donor guides'">
        <div class="sperm-shell sperm-next-links">
          <NuxtLink v-for="item in nextLinks" :key="item.path" :to="localePath(item.path)" class="sperm-text-link">
            {{ item.breadcrumbCurrent }} <span aria-hidden="true">↗</span>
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
.sperm-guide {
  --donor-ink: var(--yunda-bark);
  --donor-muted: color-mix(in srgb, var(--yunda-bark) 80%, var(--light-cream));
  --donor-paper: var(--white);
  --donor-accent: var(--yunda-maple);
  --donor-tint: var(--light-cream);
  --donor-line: color-mix(in srgb, var(--yunda-bark) 22%, var(--light-cream));
  background: var(--donor-paper);
  color: var(--donor-ink);
}

.sperm-shell {
  width: min(100%, 84rem);
  margin-inline: auto;
  padding-inline: clamp(1.125rem, 4.5vw, 4.5rem);
}

.sperm-hero {
  background: var(--donor-tint);
  border-block-end: 1px solid var(--donor-line);
}

.sperm-hero__layout {
  display: grid;
  gap: clamp(1.75rem, 5vw, 5rem);
  padding-block: clamp(2.75rem, 7vw, 7.25rem);
}

.sperm-kicker {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.sperm-hero h1,
.sperm-section h2,
.sperm-section h3,
.sperm-answer h2 {
  overflow-wrap: anywhere;
  text-wrap: pretty;
}

.sperm-hero h1 {
  max-inline-size: 21ch;
  margin-block: 1rem 1.3rem;
}

.sperm-hero__lead {
  max-inline-size: 63ch;
  color: var(--donor-muted);
}

.sperm-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem 1.3rem;
  margin-block-start: 1.9rem;
}

.sperm-button {
  display: inline-flex;
  align-items: center;
  min-height: 2.9rem;
  padding: 0.7rem 1.25rem;
  border: 1px solid transparent;
  border-radius: 2px;
  background: var(--donor-ink);
  color: var(--donor-paper);
  font-weight: 700;
}

.sperm-text-link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.55rem;
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.24em;
}

.sperm-text-link span {
  display: inline-block;
  transition: transform 0.24s ease;
}

.sperm-hero__aside {
  min-width: 0;
}

.sperm-answer {
  padding: clamp(1.25rem, 3.6vw, 2.75rem);
  border-block-start: 2px solid currentColor;
  background: var(--donor-paper);
}

.sperm-answer p {
  margin-block-start: 0.85rem;
}

.sperm-guide--overview .sperm-answer {
  background: var(--donor-ink);
  border-color: var(--donor-accent);
  color: var(--donor-tint);
}

.sperm-answer :is(h2, p) {
  color: inherit;
}

.sperm-guide--requirements .sperm-answer {
  border: 1px solid var(--donor-line);
  border-inline-start: 4px solid var(--donor-accent);
}

.sperm-guide--process .sperm-hero__aside {
  border-block: 1px solid var(--donor-line);
}

.sperm-guide--process .sperm-answer {
  padding-inline: 0;
  border-block-start: 0;
  background: transparent;
}

.sperm-process-contact {
  border-block: 1px solid var(--donor-line);
  background: var(--donor-tint);
}

.sperm-process-contact__layout,
.sperm-process-visit__layout {
  display: grid;
  gap: clamp(1.5rem, 4vw, 3.5rem);
}

.sperm-process-contact__layout {
  align-items: center;
}

.sperm-process-contact__layout p {
  max-inline-size: 56ch;
  margin-block-start: 1rem;
}

.sperm-process-contact__layout img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.5rem;
}

.sperm-process-contact__example {
  margin: 1.5rem 0 0;
  padding: clamp(1rem, 2.5vw, 1.6rem);
  border-inline-start: 3px solid var(--donor-accent);
  background: var(--donor-paper);
}

.sperm-process-contact__example figcaption {
  margin-block-end: 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
}

.sperm-process-contact__example blockquote {
  margin: 0;
}

.sperm-process-visit__group {
  padding-block-start: 1rem;
  border-block-start: 2px solid var(--donor-accent);
}

.sperm-process-visit__group ul {
  display: grid;
  gap: 0.7rem;
  margin: 0.85rem 0 0;
  padding-inline-start: 1.25rem;
  color: var(--donor-muted);
  list-style: disc;
}

.sperm-process-visit__group li::marker {
  color: var(--donor-accent);
}

@media (min-width: 56rem) {
  .sperm-process-contact__layout {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
  }

  .sperm-process-visit__layout {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sperm-guide--compensation .sperm-hero {
  text-align: center;
}

.sperm-guide--compensation .sperm-hero h1,
.sperm-guide--compensation .sperm-hero__lead {
  margin-inline: auto;
}

.sperm-guide--compensation .sperm-actions {
  justify-content: center;
}

.sperm-guide--compensation .sperm-answer {
  width: min(100%, 54rem);
  margin-inline: auto;
  border-block: 1px solid var(--donor-line);
  text-align: start;
}

.sperm-contents {
  border-block-end: 1px solid var(--donor-line);
}

.sperm-contents__layout {
  display: grid;
  gap: 0.7rem 1.35rem;
  padding-block: 1rem;
}

.sperm-contents ul {
  display: grid;
  gap: 0 1rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.sperm-contents a {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.65rem;
  padding-block: 0.55rem;
  border-block-end: 1px solid var(--donor-line);
  color: var(--donor-ink);
  font-size: 0.86rem;
  font-weight: 600;
}

.sperm-contents a span {
  color: var(--donor-accent);
}

.sperm-section {
  scroll-margin-top: 7rem;
  padding-block: clamp(3.6rem, 7.5vw, 7.25rem);
}

.sperm-section h2 {
  width: min(100%, 26ch);
}

.sperm-section p:not(.sperm-kicker) {
  color: var(--donor-muted);
}

.sperm-reading-layout {
  display: grid;
  align-items: start;
  gap: clamp(1.5rem, 5vw, 5rem);
}

.sperm-reading-heading p,
.sperm-explainer__items article p,
.sperm-section__intro p {
  margin-block-start: 0.75rem;
}

.sperm-prose {
  white-space: pre-line;
}

.sperm-email {
  margin: 0 0 1.25rem;
  padding: clamp(1rem, 3vw, 1.75rem);
  border: 1px solid var(--donor-line);
  border-inline-start: 3px solid var(--donor-accent);
  background: var(--donor-paper);
}

.sperm-email figcaption {
  margin-block-end: 0.5rem;
  font-size: 0.85rem;
  font-weight: 700;
}

.sperm-email p {
  margin-block-start: 0.65rem;
}

.sperm-context-link {
  margin-block-start: 1rem;
}

.sperm-detail {
  border-block: 1px solid var(--donor-line);
  background: var(--donor-tint);
}

.sperm-section__intro {
  max-inline-size: 54rem;
  margin-block-end: clamp(1.5rem, 3.8vw, 3rem);
}

.sperm-explainer__items article {
  padding-block: 1.3rem;
  border-block-start: 1px solid var(--donor-line);
}

.sperm-requirements-matrix,
.sperm-comparison__list {
  padding: 0;
  margin: 0;
  list-style: none;
}

.sperm-requirements-matrix > li,
.sperm-comparison__list > li {
  display: grid;
  gap: 0.85rem 1.6rem;
  padding-block: 1.25rem;
  border-block-start: 1px solid var(--donor-line);
}

.sperm-requirements-matrix dl,
.sperm-comparison__fields {
  display: grid;
  gap: 0.85rem 1.6rem;
}

.sperm-requirements-matrix dt,
.sperm-comparison__fields label span {
  font-size: 0.85rem;
  font-weight: 700;
}

.sperm-requirements-matrix dd {
  margin: 0.35rem 0 0;
  color: var(--donor-muted);
}

.sperm-comparison__fields label {
  min-width: 0;
}

.sperm-comparison__fields textarea {
  display: block;
  width: 100%;
  margin-block-start: 0.35rem;
  padding: 0.55rem 0.7rem;
  border: 1px solid var(--donor-line);
  background: var(--donor-paper);
  color: var(--donor-ink);
  resize: vertical;
}

.sperm-faq-section {
  border-block-start: 1px solid var(--donor-line);
}

.sperm-resources {
  padding-block: 1.4rem;
  background: var(--donor-tint);
}

.sperm-next-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.45rem;
}

.sperm-guide main :is(a, button, input, summary, textarea):focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.sperm-enter {
  animation: sperm-enter 0.55s cubic-bezier(0.2, 0.65, 0.3, 1) both;
}

@keyframes sperm-enter {
  from {
    opacity: 0.78;
    transform: translateY(0.65rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (min-width: 42rem) {
  .sperm-contents ul,
  .sperm-comparison__fields {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sperm-requirements-matrix dl {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  }
}

@media (min-width: 68rem) {
  .sperm-hero__layout {
    grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
    align-items: end;
  }

  .sperm-guide--requirements .sperm-hero__layout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
    align-items: center;
  }

  .sperm-guide--process .sperm-hero__layout {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.85fr);
    align-items: center;
  }

  .sperm-guide--compensation .sperm-hero__layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.2rem;
  }

  .sperm-guide--compensation .sperm-answer {
    display: grid;
    grid-template-columns: minmax(0, 0.45fr) minmax(0, 1fr);
    align-items: start;
    gap: 1.5rem;
  }

  .sperm-guide--compensation .sperm-answer p {
    margin-block-start: 0;
  }

  .sperm-contents__layout {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: baseline;
  }

  .sperm-contents ul {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .sperm-reading-layout {
    grid-template-columns: minmax(0, 0.55fr) minmax(0, 1fr);
  }

  .sperm-requirements-matrix > li {
    grid-template-columns: minmax(0, 0.55fr) minmax(0, 1.45fr);
  }

  .sperm-comparison__list > li {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.45fr);
    align-items: start;
  }

  .sperm-comparison__list > li p {
    grid-column: 1;
  }

  .sperm-comparison__fields {
    grid-column: 2;
    grid-row: 1 / span 2;
  }

  .sperm-reading-heading {
    position: sticky;
    top: 7rem;
  }
}

@media (hover: hover) {
  .sperm-button:hover,
  .sperm-contents a:hover {
    border-color: var(--donor-accent);
  }
  .sperm-text-link:hover span {
    transform: translate(0.12rem, -0.12rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sperm-enter {
    animation: none;
  }
  .sperm-text-link span {
    transition: none;
  }
  .sperm-text-link:hover span {
    transform: none;
  }
}
</style>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'
import SpermDonorFaq from './SpermDonorFaq.vue'
import { spermDonorOverviewCopy } from './spermDonorOverviewCopy'
import './sperm-donor-typography.css'

const pageMetadata = {
  en: {
    path: '/sperm-donors',
    seoTitle: 'How to Donate Sperm: A Sperm Donor Guide | Yunda Surrogacy',
    seoDescription: 'Learn how to donate sperm, how donor programs may work, and what to ask about requirements, screening, collection visits, privacy, and written terms.',
    breadcrumbCurrent: 'Sperm Donor Guide',
    primaryCta: 'Prepare Your First Inquiry',
    secondaryCta: 'Review Donor Requirements',
    secondaryHref: '/sperm-donor-requirements',
    trustUpdated: 'Last updated: November 28, 2026',
    trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
    trustNote: 'Yunda Surrogacy provides education and coordination. Confirm program availability, donor intake, medical eligibility, testing, sample handling, privacy, compensation, and payment terms with the responsible sperm bank, clinic, tissue establishment, and qualified professionals.',
    sourceFda: 'FDA: Reproductive tissue donation',
    sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
  },
  zh: {
    path: '/sperm-donors',
    seoTitle: '捐精指南：了解捐精项目如何运作｜Yunda Surrogacy',
    seoDescription: '了解捐精项目可能包括哪些流程、筛查和就诊安排，以及提交个人信息前应该询问什么。',
    breadcrumbCurrent: '捐精指南',
    primaryCta: '准备第一封咨询邮件',
    secondaryCta: '查看捐精资格要求',
    secondaryHref: '/sperm-donor-requirements',
    trustUpdated: '最后更新：2026年11月28日',
    trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
    trustNote: '孕达提供教育与协调。项目可用性、供体招募、医疗资格、检测、样本处理、隐私、补偿和支付条款，需要由负责的精子库、诊所、生殖组织及合格专业人士确认。',
    sourceFda: 'FDA：生殖组织捐赠',
    sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
  },
} as const

const relatedPages = {
  en: [
    { label: 'Sperm Donor Requirements', path: '/sperm-donor-requirements' },
    { label: 'Sperm Donation Process', path: '/sperm-donor-process' },
    { label: 'Sperm Donor Compensation', path: '/sperm-donor-compensation' },
  ],
  zh: [
    { label: '捐精资格要求', path: '/sperm-donor-requirements' },
    { label: '捐精流程', path: '/sperm-donor-process' },
    { label: '捐精补偿', path: '/sperm-donor-compensation' },
  ],
} as const

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
const language = computed(() => locale.value === 'zh' ? 'zh' : 'en')
const isChinese = computed(() => language.value === 'zh')
const copy = computed(() => spermDonorOverviewCopy[language.value])
const meta = computed(() => pageMetadata[language.value])
const contactSection = computed(() => copy.value.sections[0])
const inquirySection = computed(() => copy.value.sections[1])
const processSection = computed(() => copy.value.sections[2])
const emailExample = computed(() => {
  const section = inquirySection.value
  return 'email' in section ? section.email : undefined
})
const emailCopyStatus = ref<'idle' | 'copied' | 'manual'>('idle')
watch(language, () => {
  emailCopyStatus.value = 'idle'
})

async function copyEmailExample() {
  const email = emailExample.value
  if (!email)
    return

  const subjectLabel = isChinese.value ? '主题' : 'Subject'
  try {
    await navigator.clipboard.writeText(`${subjectLabel}: ${email.subject}\n\n${email.body}`)
    emailCopyStatus.value = 'copied'
  }
  catch {
    emailCopyStatus.value = 'manual'
  }
}

const localizedRelatedPages = computed(() => relatedPages[language.value])

const schemaSections = computed(() => [
  ...copy.value.sections.map(({ id, title }) => ({ id, title })),
  { id: 'donor-faq', title: copy.value.faqTitle },
])

const pageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: meta.value.path,
  name: copy.value.title,
  description: meta.value.seoDescription,
  about: copy.value.answerTitle,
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
    description: copy.value.answerBody,
  },
  itemList: {
    name: schemaSections.value[0].title,
    description: copy.value.lead,
    items: schemaSections.value.map(({ title, id }, index) => ({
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
    key: `schema-sperm-donor-overview-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="sperm-overview-page">
    <AppHeader />

    <main class="sperm-overview sperm-donor-content">
      <header class="sperm-overview__hero">
        <div class="sperm-overview__hero-inner sperm-overview__shell">
          <div class="sperm-overview__hero-copy">
            <h1 class="yunda-type-h1">
              {{ copy.title }}
            </h1>
            <p class="sperm-overview__lead yunda-type-body">
              {{ copy.lead }}
            </p>
            <div class="sperm-overview__hero-actions">
              <a class="sperm-overview__button sperm-overview__button--primary" href="#donor-questions">
                {{ meta.primaryCta }}
                <span aria-hidden="true">↓</span>
              </a>
              <NuxtLink
                class="sperm-overview__button sperm-overview__button--secondary"
                :to="localePath(meta.secondaryHref)"
              >
                {{ meta.secondaryCta }}
                <span aria-hidden="true">↗</span>
              </NuxtLink>
            </div>
          </div>

          <img
            class="sperm-overview__hero-image"
            src="/images/pages/sperm-donors/conversation.jpg"
            srcset="/images/pages/sperm-donors/conversation-small.jpg 720w, /images/pages/sperm-donors/conversation.jpg 1280w"
            sizes="(max-width: 56rem) calc(100vw - 2rem), 48vw"
            width="1280"
            height="853"
            alt=""
            fetchpriority="high"
          >
        </div>
      </header>

      <section
        id="donor-basics"
        class="sperm-overview__section sperm-overview__contact"
        aria-labelledby="sperm-overview-contact-title"
      >
        <div class="sperm-overview__shell">
          <header class="sperm-overview__contact-heading">
            <div class="sperm-overview__section-heading">
              <h2 id="sperm-overview-contact-title" class="yunda-type-h2">
                {{ contactSection.title }}
              </h2>
              <p class="yunda-type-body">
                {{ contactSection.intro }}
              </p>
            </div>
            <div class="sperm-overview__answer">
              <h3 class="yunda-type-h3">
                {{ copy.answerTitle }}
              </h3>
              <p class="yunda-type-body">
                {{ copy.answerBody }}
              </p>
            </div>
          </header>

          <ol class="sperm-overview__checklist">
            <li v-for="(item, index) in contactSection.items" :key="item.title">
              <span class="sperm-overview__number" aria-hidden="true">
                {{ String(index + 1).padStart(2, '0') }}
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
          </ol>
        </div>
      </section>

      <section
        id="process"
        class="sperm-overview__section sperm-overview__path"
        aria-labelledby="sperm-overview-path-title"
      >
        <div class="sperm-overview__shell">
          <div class="sperm-overview__section-heading sperm-overview__section-heading--wide">
            <h2 id="sperm-overview-path-title" class="yunda-type-h2">
              {{ processSection.title }}
            </h2>
            <p class="yunda-type-body">
              {{ processSection.intro }}
            </p>
          </div>

          <ol class="sperm-overview__stages">
            <li v-for="(item, index) in processSection.items" :key="item.title">
              <span class="sperm-overview__stage-number" aria-hidden="true">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <h3 class="yunda-type-h3">
                {{ item.title }}
              </h3>
              <p class="yunda-type-body">
                {{ item.body }}
              </p>
            </li>
          </ol>
          <div class="sperm-overview__path-action">
            <NuxtLink
              class="sperm-overview__text-link"
              :to="localePath('/sperm-donor-process')"
            >
              {{ isChinese ? '查看完整捐精流程' : 'See the full sperm donation process' }}
              <span aria-hidden="true">↗</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <section
        id="donor-questions"
        class="sperm-overview__section sperm-overview__email-section"
        aria-labelledby="sperm-overview-email-title"
      >
        <div class="sperm-overview__shell">
          <div class="sperm-overview__email-layout">
            <div class="sperm-overview__section-heading">
              <h2 id="sperm-overview-email-title" class="yunda-type-h2">
                {{ inquirySection.title }}
              </h2>
              <p class="yunda-type-body">
                {{ inquirySection.intro }}
              </p>
            </div>

            <div v-if="emailExample" class="sperm-overview__email">
              <div class="sperm-overview__email-header">
                <p>{{ emailExample.label }}</p>
                <button type="button" class="sperm-overview__copy" @click="copyEmailExample">
                  {{ isChinese ? '复制邮件' : 'Copy email' }}
                </button>
              </div>
              <dl>
                <div>
                  <dt>{{ isChinese ? '主题' : 'Subject' }}</dt>
                  <dd class="yunda-type-body">
                    {{ emailExample.subject }}
                  </dd>
                </div>
              </dl>
              <blockquote>
                <p class="yunda-type-body">
                  {{ emailExample.body }}
                </p>
              </blockquote>
              <p class="sperm-overview__copy-status" role="status">
                <template v-if="emailCopyStatus === 'copied'">
                  {{ isChinese ? '已复制主题和正文。' : 'Subject and message copied.' }}
                </template>
                <template v-else-if="emailCopyStatus === 'manual'">
                  {{ isChinese ? '可选中上方的主题和正文手动复制。' : 'Select the subject and message above to copy them manually.' }}
                </template>
              </p>
            </div>
          </div>

          <ol class="sperm-overview__followups">
            <li v-for="(item, index) in inquirySection.items" :key="item.title">
              <span class="sperm-overview__number" aria-hidden="true">
                {{ String(index + 1).padStart(2, '0') }}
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
          </ol>
        </div>
      </section>

      <section
        id="donor-faq"
        class="sperm-overview__section sperm-overview__faq"
        aria-labelledby="sperm-overview-faq-title"
      >
        <div class="sperm-overview__shell sperm-overview__faq-layout">
          <div class="sperm-overview__section-heading">
            <p class="sperm-overview__eyebrow">
              {{ isChinese ? '更多解答' : 'More answers' }}
            </p>
            <h2 id="sperm-overview-faq-title" class="yunda-type-h2">
              {{ copy.faqTitle }}
            </h2>
          </div>
          <SpermDonorFaq :items="copy.faqs" :is-chinese="isChinese" />
        </div>
      </section>

      <nav
        class="sperm-overview__related"
        :aria-label="isChinese ? '捐精相关指南' : 'Related sperm donor guides'"
      >
        <div class="sperm-overview__shell">
          <h2 class="yunda-type-h2">
            {{ isChinese ? '继续了解' : 'Explore the related guides' }}
          </h2>
          <ul>
            <li v-for="(page, index) in localizedRelatedPages" :key="page.path">
              <NuxtLink :to="localePath(page.path)">
                <span class="sperm-overview__related-number" aria-hidden="true">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span>{{ page.label }}</span>
                <span class="sperm-overview__related-arrow" aria-hidden="true">↗</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </nav>

      <SeoTrustNote
        :updated="meta.trustUpdated"
        :reviewed-by="meta.trustReviewed"
        :note="meta.trustNote"
        :sources="[
          {
            label: meta.sourceFda,
            href: 'https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/what-you-should-know-reproductive-tissue-donation',
          },
          {
            label: meta.sourceAsrm,
            href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/guidance-regarding-gamete-and-embryo-donation',
          },
        ]"
      />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.sperm-overview {
  color: var(--yunda-bark);
  background: var(--white);
}

.sperm-overview__shell {
  width: min(100% - 3rem, 78rem);
  margin-inline: auto;
}

.sperm-overview__hero {
  overflow: hidden;
  background: var(--light-cream);
}

.sperm-overview__hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  padding-block: clamp(2.75rem, 6vw, 5.5rem);
}

.sperm-overview__hero-image {
  display: block;
  inline-size: 100%;
  block-size: auto;
  aspect-ratio: 6 / 5;
  border-radius: clamp(0.75rem, 2vw, 1.5rem);
  object-fit: cover;
  object-position: center;
}

.sperm-overview__email-section {
  scroll-margin-block-start: 6rem;
}

.sperm-overview__hero-copy {
  max-width: 48rem;
  animation: overview-intro 420ms ease-out both;
}

.sperm-overview__hero h1 {
  max-width: 15ch;
  margin: 0;
  text-wrap: balance;
}

.sperm-overview__lead {
  max-width: 62ch;
  margin: 1.5rem 0 0;
  color: color-mix(in srgb, var(--yunda-bark) 82%, var(--white));
}

.sperm-overview__hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-block-start: 2rem;
}

.sperm-overview__button {
  display: inline-flex;
  min-height: 3rem;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.7rem 1rem;
  border: 1px solid var(--yunda-bark);
  font-size: 0.94rem;
  font-weight: 650;
  line-height: 1.35;
  text-decoration: none;
  transition:
    background-color 160ms ease,
    color 160ms ease,
    border-color 160ms ease;
}

.sperm-overview__button--primary {
  color: var(--white);
  background: var(--yunda-bark);
}

.sperm-overview__button--primary:hover {
  border-color: var(--yunda-maple);
  background: var(--yunda-maple);
}

.sperm-overview__button--secondary {
  color: var(--yunda-bark);
  background: transparent;
}

.sperm-overview__button--secondary:hover {
  color: var(--yunda-bark);
  border-color: var(--yunda-maple);
  background: color-mix(in srgb, var(--yunda-maple) 12%, var(--light-cream));
}

.sperm-overview__answer {
  padding: 1.35rem clamp(1.25rem, 3vw, 2rem);
  border-inline-start: 3px solid var(--yunda-maple);
  border-radius: 0 0.75rem 0.75rem 0;
  background: var(--light-cream);
}

.sperm-overview__eyebrow {
  margin: 0 0 0.85rem;
  color: var(--yunda-maple);
  font-size: 0.75rem;
  font-weight: 750;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;
}

.sperm-overview__answer h3 {
  margin: 0;
}

.sperm-overview__answer > p:last-child {
  margin: 1rem 0 0;
  color: color-mix(in srgb, var(--yunda-bark) 82%, var(--white));
}

.sperm-overview__section {
  padding-block: clamp(4rem, 8vw, 7.25rem);
}

.sperm-overview__contact {
  background: var(--white);
}

.sperm-overview__contact-heading {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.82fr);
  align-items: center;
  gap: clamp(1.5rem, 6vw, 5rem);
  margin-block-end: clamp(1.75rem, 4vw, 3.5rem);
}

.sperm-overview__section-heading {
  max-width: 35rem;
}

.sperm-overview__section-heading h2,
.sperm-overview__related h2 {
  margin: 0;
  text-wrap: balance;
}

.sperm-overview__section-heading > p:last-child {
  max-width: 62ch;
  margin: 1rem 0 0;
  color: color-mix(in srgb, var(--yunda-bark) 78%, var(--white));
}

.sperm-overview__checklist,
.sperm-overview__followups,
.sperm-overview__stages,
.sperm-overview__related ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.sperm-overview__checklist {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(1.5rem, 5vw, 4.5rem);
}

.sperm-overview__checklist li {
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr);
  gap: 1rem;
  padding-block: 1.25rem;
  border-block-start: 1px solid color-mix(in srgb, var(--yunda-bark) 20%, var(--white));
}

.sperm-overview__checklist .sperm-overview__number {
  padding-block-start: 0.27rem;
}

.sperm-overview__number,
.sperm-overview__related-number {
  color: var(--yunda-maple);
  font-family: var(--font-sans, sans-serif);
  font-size: 0.82rem;
  font-variant-numeric: tabular-nums;
  font-weight: 750;
  letter-spacing: 0.06em;
}

.sperm-overview__checklist h3,
.sperm-overview__followups h3,
.sperm-overview__stages h3 {
  margin: 0;
}

.sperm-overview__checklist p,
.sperm-overview__followups p,
.sperm-overview__stages p {
  margin: 0.5rem 0 0;
  color: color-mix(in srgb, var(--yunda-bark) 78%, var(--white));
}

.sperm-overview__path {
  background: var(--light-cream);
}

.sperm-overview__section-heading--wide {
  max-width: 54rem;
  margin: 0 auto clamp(2.25rem, 5vw, 3.5rem);
  text-align: center;
}

.sperm-overview__section-heading--wide > p:last-child {
  margin-inline: auto;
}

.sperm-overview__stages {
  --stage-marker: 2.75rem;
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.sperm-overview__stages::before {
  position: absolute;
  inset: calc(var(--stage-marker) / 2) 12.5% auto;
  border-block-start: 1px solid color-mix(in srgb, var(--yunda-bark) 28%, var(--light-cream));
  content: '';
}

.sperm-overview__stages li {
  position: relative;
  min-width: 0;
  padding-inline: clamp(0.65rem, 2vw, 1.35rem);
  text-align: center;
}

.sperm-overview__stage-number {
  display: grid;
  width: var(--stage-marker);
  aspect-ratio: 1;
  place-items: center;
  margin: 0 auto 1.15rem;
  border: 1px solid var(--yunda-bark);
  border-radius: 50%;
  color: var(--white);
  background: var(--yunda-bark);
  box-shadow: 0 0 0 0.3rem var(--light-cream);
  font-family: var(--font-sans, sans-serif);
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}

.sperm-overview__path-action {
  text-align: center;
}

.sperm-overview__text-link {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.55rem;
  margin-block-start: 2rem;
  color: var(--yunda-bark);
  font-weight: 700;
  text-decoration-color: var(--yunda-maple);
  text-underline-offset: 0.22em;
}

.sperm-overview__text-link:hover {
  color: var(--yunda-maple);
}

.sperm-overview__email-section {
  background: var(--white);
}

.sperm-overview__email-layout {
  display: grid;
  grid-template-columns: minmax(15rem, 0.72fr) minmax(0, 1.28fr);
  align-items: start;
  gap: clamp(2rem, 6vw, 6rem);
}

.sperm-overview__email {
  margin: 0;
  padding: clamp(1.5rem, 4vw, 3.25rem);
  border: 1px solid color-mix(in srgb, var(--yunda-bark) 20%, var(--white));
  border-block-start: 4px solid var(--yunda-maple);
  border-radius: 0.8rem;
  background: var(--light-cream);
}

.sperm-overview__email-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem 1rem;
}

.sperm-overview__email-header p {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 750;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.sperm-overview__copy {
  min-height: 2.75rem;
  padding: 0.5rem 0.85rem;
  border: 1px solid var(--yunda-maple);
  border-radius: 0.35rem;
  color: var(--yunda-bark);
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-weight: 650;
  transition: background-color 160ms ease;
}

.sperm-overview__copy:hover {
  background: color-mix(in srgb, var(--yunda-maple) 14%, var(--light-cream));
}

.sperm-overview__copy-status {
  margin: 0;
  font-size: 0.88rem;
}

.sperm-overview__copy-status:not(:empty) {
  margin-block-start: 0.8rem;
}

.sperm-overview__email dl {
  margin: 1.35rem 0 0;
}

.sperm-overview__email dl > div {
  display: grid;
  grid-template-columns: minmax(4rem, 0.16fr) minmax(0, 1fr);
  gap: 0.8rem;
  padding-block: 0.85rem;
  border-block: 1px solid color-mix(in srgb, var(--yunda-bark) 18%, var(--light-cream));
}

.sperm-overview__email dt {
  color: color-mix(in srgb, var(--yunda-bark) 70%, var(--white));
  font-size: 0.9rem;
  font-weight: 700;
}

.sperm-overview__email dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.sperm-overview__email blockquote {
  margin: 1.2rem 0 0;
}

.sperm-overview__email blockquote p {
  margin: 0;
  overflow-wrap: anywhere;
}

.sperm-overview__followups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-block-start: clamp(2.5rem, 5vw, 4.25rem);
  border-block-start: 1px solid color-mix(in srgb, var(--yunda-bark) 24%, var(--white));
}

.sperm-overview__followups li {
  display: grid;
  grid-template-columns: 2.5rem minmax(0, 1fr);
  gap: 1rem;
  padding: 1.5rem 1.25rem 1.5rem 0;
  border-block-end: 1px solid color-mix(in srgb, var(--yunda-bark) 24%, var(--white));
}

.sperm-overview__followups li:nth-child(even) {
  padding-inline-start: 1.25rem;
  border-inline-start: 1px solid color-mix(in srgb, var(--yunda-bark) 18%, var(--white));
}

.sperm-overview__faq {
  background: var(--light-cream);
}

.sperm-overview__faq-layout {
  display: grid;
  grid-template-columns: minmax(14rem, 0.72fr) minmax(0, 1.28fr);
  align-items: start;
  gap: clamp(2rem, 6vw, 6rem);
}

.sperm-overview__related {
  padding-block: clamp(3.5rem, 7vw, 6rem);
  background: var(--white);
}

.sperm-overview__related h2 {
  max-width: 16ch;
  margin-block-end: 2rem;
}

.sperm-overview__related ul {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-block-start: 1px solid color-mix(in srgb, var(--yunda-bark) 24%, var(--white));
}

.sperm-overview__related li {
  min-width: 0;
}

.sperm-overview__related li + li {
  border-inline-start: 1px solid color-mix(in srgb, var(--yunda-bark) 18%, var(--white));
}

.sperm-overview__related a {
  display: grid;
  min-height: 8.5rem;
  grid-template-columns: 2rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem;
  color: var(--yunda-bark);
  font-size: clamp(0.98rem, 1.25vw, 1.15rem);
  font-weight: 700;
  line-height: 1.45;
  text-decoration: none;
  transition:
    color 160ms ease,
    background-color 160ms ease;
}

.sperm-overview__related a:hover {
  color: var(--yunda-maple);
  background: var(--light-cream);
}

.sperm-overview__related-arrow {
  align-self: start;
  padding-block-start: 0.1rem;
  color: var(--yunda-maple);
  font-size: 1.1rem;
}

.sperm-overview a:focus-visible,
.sperm-overview button:focus-visible {
  outline: 3px solid var(--yunda-maple);
  outline-offset: 4px;
}

@keyframes overview-intro {
  from {
    opacity: 0;
    transform: translateY(0.6rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 56rem) {
  .sperm-overview__hero-inner,
  .sperm-overview__contact-heading,
  .sperm-overview__email-layout,
  .sperm-overview__faq-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .sperm-overview__hero-inner {
    gap: 2.5rem;
  }

  .sperm-overview__hero-image {
    aspect-ratio: 16 / 9;
    object-position: 50% 32%;
  }

  .sperm-overview__faq-layout {
    gap: 2rem;
  }

  .sperm-overview__section-heading {
    max-width: 44rem;
  }
}

@media (max-width: 44rem) {
  .sperm-overview__shell {
    width: min(100% - 2rem, 78rem);
  }

  .sperm-overview__hero-inner {
    padding-block: 2.5rem;
  }

  .sperm-overview__hero-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .sperm-overview__button {
    width: 100%;
    justify-content: space-between;
  }

  .sperm-overview__section {
    padding-block: 3.5rem;
  }

  .sperm-overview__section-heading--wide,
  .sperm-overview__path-action {
    text-align: start;
  }

  .sperm-overview__checklist,
  .sperm-overview__stages {
    grid-template-columns: minmax(0, 1fr);
  }

  .sperm-overview__stages::before {
    content: none;
  }

  .sperm-overview__stages li {
    min-height: var(--stage-marker);
    padding: 0 0 1.65rem calc(var(--stage-marker) + 0.9rem);
    text-align: start;
  }

  .sperm-overview__stages li:not(:last-child)::before {
    position: absolute;
    inset: 0 auto 0 calc(var(--stage-marker) / 2);
    border-inline-start: 1px solid color-mix(in srgb, var(--yunda-bark) 28%, var(--light-cream));
    content: '';
  }

  .sperm-overview__stage-number {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    margin: 0;
  }

  .sperm-overview__followups {
    grid-template-columns: minmax(0, 1fr);
  }

  .sperm-overview__followups li,
  .sperm-overview__followups li:nth-child(even) {
    padding: 1.25rem 0;
    border-inline-start: 0;
  }

  .sperm-overview__email {
    padding: 1.25rem;
  }

  .sperm-overview__related ul {
    grid-template-columns: minmax(0, 1fr);
  }

  .sperm-overview__related li + li {
    border-inline-start: 0;
  }

  .sperm-overview__related a {
    min-height: 4.5rem;
    padding-inline: 0.25rem;
    border-block-end: 1px solid color-mix(in srgb, var(--yunda-bark) 20%, var(--white));
  }
}

@media (prefers-reduced-motion: reduce) {
  .sperm-overview__hero-copy {
    animation: none;
  }

  .sperm-overview__button,
  .sperm-overview__copy,
  .sperm-overview__related a {
    transition: none;
  }
}
</style>

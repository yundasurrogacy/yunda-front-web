<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import DisclosureGroup from '@/components/base/DisclosureGroup.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'
import { spermDonorRequirementsCopy } from './spermDonorRequirementsCopy'
import './sperm-donor-typography.css'

type Language = 'en' | 'zh'

const asrmGuidance = 'https://www.asrm.org/practice-guidance/practice-committee-documents/guidance-regarding-gamete-and-embryo-donation/'

const pageMetadata = {
  en: {
    path: '/sperm-donor-requirements',
    seoTitle: 'Can You Donate Sperm? Requirements | Yunda Surrogacy',
    seoDescription: 'Learn whether you may qualify to donate sperm and what to ask about age, health history, testing, screening, privacy, and program requirements before you apply.',
    breadcrumbCurrent: 'Sperm Donor Requirements',
    primaryCta: 'See What to Prepare',
    secondaryCta: 'Read the Donation Process',
    secondaryHref: '/sperm-donor-process',
    trustUpdated: 'Last updated: November 28, 2026',
    trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
    trustNote: 'Yunda Surrogacy provides education and coordination. The responsible program and qualified professionals decide medical eligibility, testing, counseling, consent, privacy, and participation terms.',
    sourceFda: 'FDA: Reproductive tissue donation',
    sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    sourceWho: 'WHO: Laboratory manual for the examination and processing of human semen',
  },
  zh: {
    path: '/sperm-donor-requirements',
    seoTitle: '捐精资格要求与筛查问题｜Yunda Surrogacy',
    seoDescription: '了解捐精者常见资格和筛查问题，包括健康史、检测、隐私和就诊要求。',
    breadcrumbCurrent: '捐精资格要求',
    primaryCta: '查看申请准备清单',
    secondaryCta: '查看捐精流程',
    secondaryHref: '/sperm-donor-process',
    trustUpdated: '最后更新：2026年11月28日',
    trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
    trustNote: 'Yunda Surrogacy（孕达代孕）提供教育与协调。医疗资格、检测、咨询、同意、隐私和参与条款由负责的项目方及合格专业人士决定。',
    sourceFda: 'FDA：生殖组织捐赠',
    sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    sourceWho: 'WHO：人类精液检查与处理实验室手册',
  },
}

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
const language = computed<Language>(() => locale.value === 'zh' ? 'zh' : 'en')
const isChinese = computed(() => language.value === 'zh')
const requirements = computed(() => spermDonorRequirementsCopy[language.value])
const meta = computed(() => pageMetadata[language.value])

const factorCards = [
  { key: 'identity', icon: 'lucide:contact-round' },
  { key: 'history', icon: 'lucide:heart-pulse' },
  { key: 'screening', icon: 'lucide:microscope' },
  { key: 'availability', icon: 'lucide:calendar-check' },
] as const

const schemaSections = computed(() => [
  { id: 'donor-basics', title: requirements.value.factorsTitle },
  { id: 'donor-questions', title: requirements.value.recordsTitle },
  { id: 'requirements-clinical', title: requirements.value.screeningTitle },
  { id: 'identity-privacy', title: requirements.value.privacyTitle },
  { id: 'donor-faq', title: requirements.value.faqTitle },
])

const relatedLinks = computed(() => isChinese.value
  ? [
      { label: '捐精流程', path: '/sperm-donor-process' },
      { label: '捐精指南', path: '/sperm-donors' },
      { label: '捐精补偿', path: '/sperm-donor-compensation' },
    ]
  : [
      { label: 'Sperm Donation Process', path: '/sperm-donor-process' },
      { label: 'Sperm Donor Guide', path: '/sperm-donors' },
      { label: 'Sperm Donor Compensation', path: '/sperm-donor-compensation' },
    ])

const pageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: meta.value.path,
  name: requirements.value.title,
  description: meta.value.seoDescription,
  about: requirements.value.answerTitle,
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
    description: requirements.value.answerBody,
  },
  itemList: {
    name: requirements.value.factorsTitle,
    description: requirements.value.lead,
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
    key: `schema-sperm-donor-requirements-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="sperm-requirements">
    <AppHeader />

    <main class="sperm-donor-content">
      <section class="requirements-hero" aria-labelledby="requirements-title">
        <div class="requirements-shell requirements-hero__layout">
          <div>
            <h1 id="requirements-title" class="yunda-type-h1">
              {{ requirements.title }}
            </h1>
            <p class="requirements-hero__lead yunda-type-body">
              {{ requirements.lead }}
            </p>
            <div class="requirements-actions">
              <a class="requirements-button" href="#donor-questions">
                {{ meta.primaryCta }} <span aria-hidden="true">↓</span>
              </a>
              <NuxtLink :to="localePath(meta.secondaryHref)" class="requirements-text-link">
                {{ meta.secondaryCta }} <span aria-hidden="true">↗</span>
              </NuxtLink>
            </div>
          </div>

          <aside class="requirements-answer" aria-labelledby="requirements-answer-title">
            <h2 id="requirements-answer-title" class="yunda-type-h2">
              {{ requirements.answerTitle }}
            </h2>
            <p class="yunda-type-body">
              {{ requirements.answerBody }}
            </p>
          </aside>
        </div>
      </section>

      <section id="donor-basics" class="requirements-section requirements-shell" aria-labelledby="requirements-factors-title">
        <h2 id="requirements-factors-title" class="yunda-type-h2">
          {{ requirements.factorsTitle }}
        </h2>
        <ul class="requirements-factors" role="list">
          <li
            v-for="factor in factorCards"
            :id="factor.key === 'identity' ? 'requirements-identity' : undefined"
            :key="factor.key"
            class="requirements-factor"
          >
            <Icon :name="factor.icon" class="requirements-factor__icon" aria-hidden="true" />
            <h3 class="yunda-type-h3">
              {{ requirements.factors[factor.key].title }}
            </h3>
            <p class="yunda-type-body">
              {{ requirements.factors[factor.key].body }}
            </p>
          </li>
        </ul>
      </section>

      <section id="donor-questions" class="requirements-section requirements-records" aria-labelledby="requirements-records-title">
        <div class="requirements-shell">
          <h2 id="requirements-records-title" class="yunda-type-h2">
            {{ requirements.recordsTitle }}
          </h2>
          <p class="requirements-intro yunda-type-body">
            {{ requirements.recordsIntro }}
          </p>
          <div class="requirements-records__grid">
            <div v-for="group in requirements.records" :key="group.title" class="requirements-records__group">
              <h3 class="yunda-type-h3">
                {{ group.title }}
              </h3>
              <ul class="requirements-checklist" role="list">
                <li v-for="item in group.items" :key="item" class="yunda-type-body">
                  <Icon name="lucide:check" class="requirements-checklist__icon" aria-hidden="true" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
          <p class="requirements-records__note yunda-type-body">
            {{ requirements.recordsNote }}
          </p>
          <details class="requirements-expanded">
            <summary>{{ isChinese ? '缺少资料或收到补件要求时怎么处理？' : 'What if a record is missing or the program asks for more?' }}</summary>
            <div v-for="item in requirements.preparation" :key="item.title">
              <h3 class="yunda-type-h3">
                {{ item.title }}
              </h3>
              <p class="yunda-type-body">
                {{ item.body }}
              </p>
            </div>
          </details>
        </div>
      </section>

      <section id="requirements-clinical" class="requirements-section requirements-shell" aria-labelledby="requirements-screening-title">
        <div class="requirements-screening">
          <div>
            <h2 id="requirements-screening-title" class="yunda-type-h2">
              {{ requirements.screeningTitle }}
            </h2>
            <div class="requirements-screening__items">
              <div v-for="item in requirements.screening" :key="item.title">
                <h3 class="yunda-type-h3">
                  {{ item.title }}
                </h3>
                <p class="yunda-type-body">
                  {{ item.body }}
                </p>
              </div>
            </div>
          </div>
          <img
            class="requirements-screening__image"
            src="/images/pages/sperm-donors/conversation-small.jpg"
            srcset="/images/pages/sperm-donors/conversation-small.jpg 720w, /images/pages/sperm-donors/conversation.jpg 1280w"
            sizes="(min-width: 78rem) 32rem, (min-width: 52rem) 43vw, 92vw"
            width="720"
            height="480"
            loading="lazy"
            decoding="async"
            alt=""
          >
        </div>

        <section class="requirements-glossary" aria-labelledby="requirements-glossary-title">
          <h3 id="requirements-glossary-title" class="yunda-type-h3">
            {{ requirements.glossaryTitle }}
          </h3>
          <DisclosureGroup class="requirements-glossary__group">
            <div class="requirements-glossary__terms">
              <details v-for="entry in requirements.glossary" :key="entry.term" class="requirements-disclosure">
                <summary>{{ entry.term }}</summary>
                <p class="yunda-type-body">
                  {{ entry.definition }}
                </p>
              </details>
            </div>
          </DisclosureGroup>
        </section>

        <details class="requirements-expanded">
          <summary>{{ isChinese ? '各项筛查怎么准备，由谁解答？' : 'How to prepare for screening and who can answer questions' }}</summary>
          <div v-for="item in requirements.reviewDetails" :key="item.title">
            <h3 class="yunda-type-h3">
              {{ item.title }}
            </h3>
            <p class="yunda-type-body">
              {{ item.prepare }}
            </p>
            <p class="yunda-type-body">
              {{ item.reviewer }}
            </p>
          </div>
        </details>
      </section>

      <section id="requirements-participation" class="requirements-shell" aria-labelledby="requirements-privacy-title">
        <div id="identity-privacy" class="requirements-privacy">
          <div>
            <h2 id="requirements-privacy-title" class="yunda-type-h2">
              {{ requirements.privacyTitle }}
            </h2>
            <p class="yunda-type-body">
              {{ requirements.privacyIntro }}
            </p>
          </div>
          <div class="requirements-privacy__details">
            <div v-for="item in requirements.privacy" :key="item.title">
              <h3 class="yunda-type-h3">
                {{ item.title }}
              </h3>
              <p class="yunda-type-body">
                {{ item.body }}
              </p>
            </div>
            <a :href="asrmGuidance" class="requirements-text-link">
              {{ requirements.guidanceLabel }} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section id="donor-faq" class="requirements-section requirements-shell sperm-donor-faq-layout" aria-labelledby="requirements-faq-title">
        <h2 id="requirements-faq-title" class="yunda-type-h2">
          {{ requirements.faqTitle }}
        </h2>
        <DisclosureGroup>
          <div class="requirements-faq__items">
            <details v-for="item in requirements.faqs" :key="item.q" class="requirements-disclosure">
              <summary>{{ item.q }}</summary>
              <p class="yunda-type-body">
                {{ item.a }}
              </p>
            </details>
          </div>
        </DisclosureGroup>
      </section>

      <nav class="requirements-shell" :aria-label="isChinese ? '捐精相关指南' : 'Related sperm donor guides'">
        <div class="requirements-resources">
          <NuxtLink
            v-for="link in relatedLinks"
            :key="link.path"
            :to="localePath(link.path)"
            class="requirements-text-link"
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
          { label: meta.sourceAsrm, href: asrmGuidance },
          { label: meta.sourceWho, href: 'https://www.who.int/publications/i/item/9789240030787' },
        ]"
      />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.sperm-requirements {
  --requirements-ink: var(--yunda-bark);
  --requirements-paper: var(--white);
  --requirements-tint: var(--light-cream);
  --requirements-muted: color-mix(in srgb, var(--requirements-ink) 79%, var(--requirements-paper));
  --requirements-accent: color-mix(in srgb, var(--requirements-ink) 44%, var(--yunda-maple));
  --requirements-line: color-mix(in srgb, var(--requirements-ink) 21%, var(--requirements-tint));
  background: var(--requirements-paper);
  color: var(--requirements-ink);
}

.requirements-shell {
  width: min(100%, 80rem);
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 5vw, 4rem);
}

.requirements-section {
  padding-block: clamp(2.75rem, 6vw, 5rem);
}

.sperm-requirements main [id] {
  scroll-margin-block-start: 6rem;
}

.sperm-requirements main :focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.requirements-hero {
  background: var(--requirements-tint);
  border-block-end: 1px solid var(--requirements-line);
}

.requirements-hero__layout,
.requirements-screening,
.requirements-privacy {
  display: grid;
  gap: clamp(1.5rem, 5vw, 4.5rem);
}

.requirements-hero__layout {
  padding-block: clamp(2.65rem, 6.5vw, 5.75rem);
  align-items: end;
}

.requirements-hero h1,
.requirements-section h2,
.requirements-privacy h2,
.requirements-answer h2 {
  margin: 0;
  text-wrap: balance;
}

.requirements-hero__lead,
.requirements-intro,
.requirements-answer p,
.requirements-factor p,
.requirements-screening p,
.requirements-privacy p,
.requirements-disclosure p {
  margin: 0.65rem 0 0;
  color: var(--requirements-muted);
}

.requirements-hero__lead {
  max-width: 53ch;
  margin-top: 1rem;
}

.requirements-actions,
.requirements-resources {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
}

.requirements-actions {
  margin-top: 1.5rem;
}

.requirements-button,
.requirements-text-link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: inherit;
  font-weight: 650;
  line-height: 1.4;
  text-underline-offset: 0.23em;
}

.requirements-button {
  min-height: 2.75rem;
  padding: 0.6rem 0.95rem;
  border: 1px solid var(--requirements-ink);
  border-radius: 0.35rem;
  background: var(--requirements-ink);
  color: var(--requirements-paper);
  text-decoration: none;
}

.requirements-button:hover {
  background: var(--requirements-accent);
}

.sperm-requirements main .requirements-button:focus-visible {
  outline-color: var(--requirements-ink);
}

.requirements-text-link {
  text-decoration: underline;
  text-decoration-thickness: 1px;
}

.requirements-text-link:hover {
  text-decoration-thickness: 2px;
}

.requirements-answer {
  padding: clamp(1.2rem, 3vw, 2rem);
  border-inline-start: 3px solid var(--yunda-maple);
  background: color-mix(in srgb, var(--requirements-paper) 59%, var(--requirements-tint));
}

.requirements-factors,
.requirements-records__grid,
.requirements-glossary__terms {
  display: grid;
  align-items: start;
  gap: 0.85rem;
}

.requirements-factors {
  align-items: stretch;
  margin: clamp(1.25rem, 3vw, 2rem) 0 0;
  padding: 0;
  list-style: none;
}

.requirements-factor {
  padding: clamp(1rem, 2.3vw, 1.5rem);
  border: 1px solid var(--requirements-line);
  border-radius: 0.55rem;
  background: color-mix(in srgb, var(--requirements-tint) 25%, var(--requirements-paper));
}

.requirements-factor__icon {
  display: block;
  width: 1.65rem;
  height: 1.65rem;
  margin-bottom: 0.9rem;
  color: var(--requirements-accent);
}

.requirements-factor h3,
.requirements-records h3,
.requirements-screening h3,
.requirements-glossary h3,
.requirements-privacy h3 {
  margin: 0;
}

.requirements-records {
  background: color-mix(in srgb, var(--requirements-tint) 58%, var(--requirements-paper));
}

.requirements-records__grid {
  align-items: stretch;
  margin-top: 1.5rem;
}

.requirements-records__group {
  padding: clamp(1rem, 2.6vw, 1.65rem);
  border: 1px solid var(--requirements-line);
  border-radius: 0.55rem;
  background: var(--requirements-paper);
}

.requirements-checklist {
  margin: 0.85rem 0 0;
  padding: 0;
  list-style: none;
}

.requirements-checklist li {
  display: grid;
  grid-template-columns: 1rem minmax(0, 1fr);
  gap: 0.6rem;
  align-items: baseline;
  padding-block: 0.55rem;
  color: var(--requirements-muted);
}

.requirements-checklist li + li {
  border-block-start: 1px solid var(--requirements-line);
}

.requirements-checklist__icon {
  width: 1rem;
  height: 1rem;
  align-self: start;
  margin-top: 0.22em;
  color: var(--requirements-accent);
}

.requirements-records__note {
  max-width: 78ch;
  margin: 1rem 0 0;
  padding-inline-start: 0.85rem;
  border-inline-start: 2px solid var(--yunda-maple);
  color: var(--requirements-muted);
}

.requirements-expanded {
  margin-block-start: 1.35rem;
  padding: 0 clamp(0.85rem, 2.5vw, 1.5rem);
  border: 1px solid var(--requirements-line);
  border-radius: 0.55rem;
  background: var(--requirements-paper);
}

.requirements-expanded summary {
  padding-block: 0.85rem;
  cursor: pointer;
  font-weight: 650;
}

.requirements-expanded > div {
  max-width: 78ch;
  padding-block: 1rem;
  border-block-start: 1px solid var(--requirements-line);
}

.requirements-screening {
  align-items: center;
}

.requirements-screening__items,
.requirements-privacy__details {
  display: grid;
  gap: 1rem;
}

.requirements-screening__items {
  margin-top: 1.1rem;
}

.requirements-screening__image {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  border-radius: 0.65rem;
  object-fit: cover;
  object-position: center 38%;
  background: var(--requirements-tint);
}

.requirements-glossary {
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
  padding: clamp(1rem, 2.7vw, 1.65rem);
  border: 1px solid var(--requirements-line);
  border-radius: 0.55rem;
  background: color-mix(in srgb, var(--yunda-sky) 25%, var(--requirements-paper));
}

.requirements-glossary__terms {
  gap: 0.5rem 1.5rem;
  margin-top: 0.7rem;
}

.requirements-glossary__group {
  margin-block-start: 0.85rem;
}

.requirements-disclosure {
  border-block-end: 1px solid var(--requirements-line);
}

.requirements-disclosure summary {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 2.75rem;
  padding-block: 0.55rem;
  gap: 1rem;
  cursor: pointer;
  font-weight: 650;
  line-height: 1.4;
  list-style: none;
}

.requirements-disclosure summary::marker {
  content: '';
}

.requirements-disclosure summary::-webkit-details-marker {
  display: none;
}

.requirements-disclosure summary::after {
  content: '';
  flex: 0 0 0.5rem;
  height: 0.5rem;
  margin-inline-end: 0.2rem;
  border-inline-end: 1.5px solid currentColor;
  border-block-end: 1.5px solid currentColor;
  transform: translateY(-0.15rem) rotate(45deg);
}

.requirements-disclosure[open] summary::after {
  transform: translateY(0.15rem) rotate(225deg);
}

.requirements-disclosure summary:hover {
  color: var(--requirements-accent);
}

.requirements-disclosure p {
  margin: 0;
  padding-block: 0.2rem 0.8rem;
}

.requirements-privacy {
  padding: clamp(1.3rem, 4vw, 3rem);
  border-radius: 0.65rem;
  background: var(--requirements-ink);
  color: var(--requirements-tint);
}

.requirements-privacy :is(h2, h3, p) {
  color: inherit;
}

.requirements-privacy__details > div + div {
  padding-block-start: 1rem;
  border-block-start: 1px solid color-mix(in srgb, var(--requirements-tint) 30%, var(--requirements-ink));
}

.requirements-faq__items {
  border-block-start: 1px solid var(--requirements-line);
}

.requirements-resources {
  padding-block: 1.1rem 1.75rem;
  border-block-start: 1px solid var(--requirements-line);
}

@media (min-width: 40rem) {
  .requirements-factors,
  .requirements-records__grid,
  .requirements-glossary__terms {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 52rem) {
  .requirements-hero__layout,
  .requirements-screening {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  }

  .requirements-privacy {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  }
}

@media (min-width: 64rem) {
  .requirements-factors {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>

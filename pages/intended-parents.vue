<script setup lang="ts">
import { computed } from 'vue'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import RelatedGuides from '@/components/base/RelatedGuides.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildBreadcrumbListSchema, buildItemListSchema, buildWebPageSchema } from '~/utils/schema'

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
const isZh = computed(() => (locale.value || '').startsWith('zh'))
const tt = (en: string, zh: string) => (isZh.value ? zh : en)

const pageTitle = computed(() => tt(
  'For Intended Parents | Yunda Surrogacy Guide',
  '准父母指南 | Yunda Surrogacy',
))

const pageDescription = computed(() => tt(
  'Yunda Surrogacy guides for intended parents: surrogacy cost, process, IVF clinic coordination, egg donation, LGBTQ+ and single parent paths, legal protection.',
  'Yunda Surrogacy（孕达代孕）准父母指南：美国代孕费用、流程、IVF 诊所协调、供卵、LGBTQ+ 与单身父母路径，以及法律、保险与托管保障。',
))

const dateModified = '2026-12-11'
const reviewerId = computed(() => `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo`)

const directAnswer = computed(() => tt(
  'The Yunda Surrogacy intended parent hub organizes the decisions families usually need to make before starting a U.S. gestational surrogacy journey: whether surrogacy fits their family-building goals, how IVF or donor eggs may fit into the plan, what the full budget can include, how matching and screening work, and which legal, insurance, escrow, and clinic professionals need to be involved. The page is designed as a starting point, not a substitute for legal, medical, insurance, or financial advice. Intended parents can use it to compare the main paths, choose the next guide, and prepare better questions for a private consultation.',
  'Yunda Surrogacy（孕达代孕）准父母指南页用来整理开始美国妊娠代孕前常见的关键决定：代孕是否适合家庭建立目标、IVF 或捐卵如何衔接、整体预算可能包含哪些项目、匹配与筛查如何推进，以及法律、保险、托管和诊所专业人士分别在什么时候参与。本页是起点，不替代法律、医疗、保险或财务建议。准父母可以先用它比较主要路径，选择下一篇指南，并为私密咨询准备更具体的问题。',
))

const decisionSteps = computed(() => [
  {
    title: tt('1. Clarify your current stage', '1. 明确当前阶段'),
    body: tt('Are embryos already created, is an IVF clinic selected, or are donor eggs still being considered? This changes timeline, budget, and matching readiness.', '是否已经有胚胎、是否已选 IVF 诊所、是否还在考虑捐卵？这些会影响时间线、预算和匹配准备度。'),
  },
  {
    title: tt('2. Compare budget and protection together', '2. 同时比较预算与保障'),
    body: tt('Cost planning should be reviewed alongside escrow timing, insurance review, legal coordination, and what is separate from agency support.', '费用规划应与托管付款节点、保险审核、法律协调以及哪些项目不属于机构服务范围一起判断。'),
  },
  {
    title: tt('3. Choose the next guide by question', '3. 按问题选择下一篇指南'),
    body: tt('If the question is “how long,” start with process. If it is “how much,” start with cost. If it is “is this protected,” start with legal, insurance, and escrow.', '如果问题是“需要多久”，先看流程；如果是“多少钱”，先看费用；如果是“如何保障”，先看法律、保险与托管。'),
  },
])

const trustPoints = computed(() => [
  tt('Bilingual coordination for U.S. and international intended parents.', '面向美国与国际准父母的双语协调。'),
  tt('Yunda Surrogacy coordination is kept separate from licensed legal, medical, insurance, escrow and IVF decisions.', 'Yunda Surrogacy 的协调服务与持证法律、医疗、保险、托管和 IVF 专业决定分开。'),
  tt('Yunda Surrogacy provides education, coordination and case-management support. It is not a law firm, medical provider, IVF clinic, insurance company or escrow company.', 'Yunda Surrogacy 提供教育、协调和个案管理支持，不是律师事务所、医疗机构、IVF 诊所、保险公司或托管公司。'),
])

const guideLinks = computed(() => [
  {
    title: tt('Start a Private Consultation', '开始私密咨询'),
    description: tt('Whether you are in the U.S. or abroad, already have embryos, are still choosing a clinic or need egg donor guidance, the intake form starts a private review within 24–48 hours, with no pressure and no commitment. The application is not a contract; it gives the team enough context to prepare relevant guidance before a consultation.', '无论你在美国还是海外、已经有胚胎、仍在选择诊所，或需要供卵方面的指导，提交咨询表后会在 24–48 小时内进行私密评估，无压力、无承诺。这份申请不是合同，只是让团队了解足够的背景，以便在咨询前准备相关的指导。'),
    to: '/be-parents',
    tag: tt('Apply', '咨询'),
  },
  {
    title: tt('Surrogacy Process Step by Step for Intended Parents', '准父母代孕流程分步说明'),
    description: tt('The process page follows eight steps, from consultation and IVF clinic coordination through surrogate matching, medical screening, the legal agreement and escrow, embryo transfer, pregnancy and delivery. Most journeys take about 12–16 months overall, but pacing differs by family: clinic requirements, embryo status, screening, legal documents and insurance can all change the timing.', '流程页按八个步骤说明：咨询与规划、IVF 诊所协调、代孕妈妈匹配、医学筛查、法律协议与托管、胚胎移植、孕期与分娩。多数家庭整体周期约 12–16 个月，但节奏因家庭而异；诊所要求、胚胎状态、筛查、法律文件和保险都可能影响时间。'),
    to: '/surrogacy-process',
    tag: tt('Process', '流程'),
  },
  {
    title: tt('Surrogacy Cost and Payment Breakdown', '代孕费用与付款明细'),
    description: tt('The cost page lists a 2026 estimated program total of $142,750, including a $50,000 agency service fee and $50,000 in base surrogate compensation plus an estimated $11,000 support package. IVF clinic fees and newborn medical care are typically separate. The figures are planning guidance, not a guaranteed quote, and the page shows the three payment stages.', '费用页列出 2026 年项目预估总额 $142,750，其中机构服务费 $50,000，代孕妈妈基础补偿 $50,000，另有预估 $11,000 的福利支持。IVF 诊所费用和新生儿医疗通常单独计算。这些数字用于规划，不是保证报价；页面还列出了三个付款阶段。'),
    to: '/surrogacy-cost',
    tag: tt('Cost', '费用'),
  },
  {
    title: tt('Egg Donor Surrogacy for Intended Parents', '准父母供卵代孕指南'),
    description: tt('Egg donor surrogacy combines two separate parts of family building: donor eggs are used to create embryos through IVF, and a gestational surrogate carries the pregnancy. The egg donor and the surrogate are different people. Yunda Surrogacy helps organize the handoffs between donor resources, IVF clinics and surrogate matching; medical decisions and donor eligibility stay with the responsible clinics.', '供卵代孕包含两个独立的部分：用捐赠卵子通过 IVF 培育胚胎，再由妊娠代孕妈妈孕育。捐卵者和代孕妈妈是不同的人。Yunda Surrogacy 协助衔接供卵资源、IVF 诊所和代孕妈妈匹配；医疗决定和捐卵者资格由负责的诊所判断。'),
    to: '/egg-donation',
    tag: tt('IVF', 'IVF'),
  },
  {
    title: tt('IVF Clinic Coordination for Surrogacy', '代孕中的 IVF 诊所协调'),
    description: tt('Already have embryos or an IVF team? You do not need to restart your fertility plan. Yunda Surrogacy connects clinic requirements with surrogate screening, legal clearance and the transfer plan. Still choosing a clinic? The page helps you prepare the right questions and understand how each clinic works with gestational carriers, while licensed fertility specialists make every medical decision.', '已有胚胎或 IVF 团队？不必重新开始你的生育计划。Yunda Surrogacy 衔接诊所要求、代孕妈妈筛查、法律放行与移植计划。仍在选择诊所？页面帮助你整理关键问题，了解各诊所如何处理妊娠代孕个案；所有医疗决定仍由持牌生殖专家作出。'),
    to: '/partner-ivf-clinics',
    tag: tt('Clinics', '诊所'),
  },
  {
    title: tt('LGBTQ+ and Single Parent Surrogacy', 'LGBTQ+ 与单身父母代孕'),
    description: tt('Yunda Surrogacy supports gay couples, lesbian couples, same-sex parents, LGBTQ+ intended parents and single intended parents with inclusive surrogate matching, donor egg or donor sperm planning, IVF clinic coordination, parentage planning, insurance review, escrow planning and bilingual case management. The page explains what changes for your path and what to plan before matching begins.', 'Yunda Surrogacy 为男同伴侣、女同伴侣、同性父母、LGBTQ+ 准父母和单身准父母提供包容的代孕妈妈匹配、供卵或供精规划、IVF 诊所协调、亲权规划、保险审核、托管规划和双语个案管理。页面说明你的路径有哪些不同，以及匹配前需要规划什么。'),
    to: '/single-parents-lgbtq',
    tag: tt('Inclusive', '包容'),
  },
  {
    title: tt('California Surrogacy Laws, Escrow and Insurance', '加州代孕法律、托管与保险'),
    description: tt('This guide helps you prepare questions for attorneys, insurance professionals, clinics and escrow providers about California surrogacy law, agreement review, escrow payments and insurance checks. It does not establish coverage, parentage or payment outcomes. Yunda Surrogacy is not a law firm, insurance company or escrow company; each professional confirms the arrangements for your case.', '这份指南帮助你就加州代孕法律、协议审阅、托管付款和保险核查，向律师、保险专业人士、诊所和托管机构准备问题。它不确定任何承保、亲权或付款结果。Yunda Surrogacy 不是律师事务所、保险公司或托管公司，具体安排由各专业方按个案确认。'),
    to: '/surrogacy-protection-california',
    tag: tt('Legal', '法律'),
  },
  {
    title: tt('International Surrogacy in the USA', '国际与华语准父母的加州代孕咨询'),
    description: tt('This page is for Chinese-speaking and international intended parents. It explains what to compare when choosing a California surrogacy agency: written scope, screening standards, professional handoffs, communication, cost categories and a plan for changes. Yunda Surrogacy offers Mandarin communication and translation support, and sends a process milestone checklist and document list after you share your needs.', '本页面向华语和国际准父母，说明选择加州代孕机构时应比较什么：书面服务范围、筛查标准、专业方衔接、沟通方式、费用类别和情况变化时的安排。Yunda Surrogacy 提供普通话沟通与翻译协助，你留下需求后会收到流程节点清单和材料清单。'),
    to: '/california-surrogacy-consultation',
    tag: tt('California', '加州'),
  },
])

const supportingLinks = computed(() => [
  { title: tt('Resources & Media', '资源与媒体'), to: '/resources' },
  { title: tt('Blog', '博客'), to: '/blog' },
])

const relatedPerformanceLinks = computed(() => [
  {
    to: '/blog/How-Much-Is-Surrogacy-Understanding-the-Real-Cost-of-Building-a-Family',
    title: tt('How Much Is Surrogacy?', '美国代孕真实费用'),
    description: tt('What a U.S. surrogacy budget includes and the questions families ask when planning it.', '美国代孕预算包含哪些项目，以及家庭做预算时常见的问题。'),
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1761881438525-s95lbq.webp',
    date: tt('October 31, 2025', '2025年10月31日'),
  },
  {
    to: '/blog/How-Long-Does-the-Surrogacy-Process-Take-From-Start-to-Finish',
    title: tt('Surrogacy Timeline From Start to Finish', '代孕完整时间线'),
    description: tt('Explains the main timeline stages from consultation through delivery planning.', '说明从咨询到分娩计划的主要时间线阶段。'),
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1770103968025-plr4cr.png',
    date: tt('February 3, 2026', '2026年2月3日'),
  },
  {
    to: '/surrogacy-protection-california',
    title: tt('Legal, Insurance & Escrow Protection', '法律、保险与托管保障'),
    description: tt('A core service guide for intended parents who want clearer protection before moving forward.', '适合希望先了解保障机制再推进的准父母。'),
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/cover-1.png',
  },
])

const schemaItems = computed(() => guideLinks.value.map((item, index) => ({
  name: item.title,
  description: item.description,
  url: item.to,
  position: index + 1,
})))

const pageSchema = computed(() => buildWebPageSchema({
  baseUrl: siteUrl.value || undefined,
  url: '/intended-parents',
  name: pageTitle.value,
  description: pageDescription.value,
  about: directAnswer.value,
  audience: tt('Intended parents', '准父母'),
  dateModified,
  reviewedBy: { '@id': reviewerId.value },
  locale: locale.value,
}))

const breadcrumbSchema = computed(() => buildBreadcrumbListSchema({
  baseUrl: siteUrl.value || undefined,
  locale: locale.value,
  items: [
    { name: tt('Home', '首页'), url: '/' },
    { name: tt('For Intended Parents', '准父母指南'), url: '/intended-parents' },
  ],
}))

const itemListSchema = computed(() => buildItemListSchema({
  baseUrl: siteUrl.value || undefined,
  locale: locale.value,
  name: tt('For Intended Parents guide links', '准父母指南链接'),
  description: pageDescription.value,
  items: schemaItems.value,
}))

useHead(() => ({
  title: pageTitle.value,
  meta: [
    { name: 'description', content: pageDescription.value },
  ],
  script: [
    { key: 'schema-intended-parents-page', type: 'application/ld+json', children: JSON.stringify(pageSchema.value) },
    { key: 'schema-intended-parents-breadcrumb', type: 'application/ld+json', children: JSON.stringify(breadcrumbSchema.value) },
    { key: 'schema-intended-parents-item-list', type: 'application/ld+json', children: JSON.stringify(itemListSchema.value) },
  ],
}))
</script>

<template>
  <div class="min-h-screen bg-[var(--yunda-petal)] text-[var(--yunda-bark)]">
    <AppHeader />
    <main class="hub-page">
      <section class="hub-hero parents-hero">
        <div class="hub-shell">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <NuxtLink :to="localePath('/')">
              {{ tt('Home', '首页') }}
            </NuxtLink>
            <span aria-hidden="true">/</span>
            <span>{{ tt('For Intended Parents', '准父母指南') }}</span>
          </nav>

          <div class="hero-grid">
            <div>
              <p class="eyebrow">
                {{ tt('Intended Parent Hub', '准父母指南') }}
              </p>
              <h1>{{ tt('For Intended Parents', '准父母指南') }}</h1>
              <p class="hero-copy">
                {{ tt('Use this hub to understand cost, timeline, clinic coordination, legal protection, and inclusive paths before you start a surrogacy journey.', '通过这份指南 了解费用、时间线、诊所协调、法律保障与包容性路径，再开始代孕旅程。') }}
              </p>
              <div class="hero-actions">
                <NuxtLink :to="localePath('/be-parents')" class="primary-action">
                  {{ tt('Start Consultation', '开始咨询') }}
                </NuxtLink>
                <NuxtLink :to="localePath('/surrogacy-cost')" class="secondary-action">
                  {{ tt('View Cost Guide', '查看费用指南') }}
                </NuxtLink>
              </div>
            </div>

          </div>
        </div>
      </section>

      <SeoTrustNote
        :updated="tt('Last updated: December 11, 2026', '最后更新：2026年12月11日')"
        :reviewed-by="tt('Reviewed by Kayla Luo, Vice President, North America', 'Kayla Luo（北美区副总裁）审阅')"
        :note="tt('This hub provides education and planning context for intended parents. Yunda Surrogacy coordinates surrogacy services, but legal, medical, insurance, escrow, and IVF treatment decisions should be confirmed by the relevant qualified professionals.', '本页为准父母提供教育与规划说明。Yunda Surrogacy 负责代孕服务协调，但法律、医疗、保险、托管和 IVF 治疗决定应由对应专业人士确认。')"
        :sources="[
          { label: tt('Surrogacy process', '代孕流程'), href: localePath('/surrogacy-process') },
          { label: tt('Surrogacy cost', '代孕费用'), href: localePath('/surrogacy-cost') },
          { label: tt('Protection guide', '保障指南'), href: localePath('/surrogacy-protection-california') },
          { label: tt('ASRM carrier guidance', 'ASRM 妊娠载体指南'), href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/' },
        ]"
      />

      <section class="hub-shell answer-section">
        <div class="answer-card">
          <p class="eyebrow">
            {{ tt('Direct answer', '直接答案') }}
          </p>
          <h2>{{ tt('How should intended parents use this hub?', '准父母应该如何使用这份指南？') }}</h2>
          <p>{{ directAnswer }}</p>
        </div>
      </section>

      <section class="hub-shell hub-section">
        <div class="section-heading">
          <p class="eyebrow">
            {{ tt('Guides for intended parents', '准父母指南') }}
          </p>
          <h2>{{ tt('Explore intended parent resources', '浏览准父母相关页面') }}</h2>
        </div>

        <div class="card-grid">
          <NuxtLink
            v-for="item in guideLinks"
            :key="item.to"
            :to="localePath(item.to)"
            class="guide-card"
          >
            <span>{{ item.tag }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </NuxtLink>
        </div>

        <div class="supporting-links">
          <span>{{ tt('Supporting resources', '辅助资源') }}</span>
          <NuxtLink
            v-for="item in supportingLinks"
            :key="item.to"
            :to="localePath(item.to)"
          >
            {{ item.title }}
          </NuxtLink>
        </div>
      </section>

      <section class="hub-shell decision-section">
        <div class="section-heading">
          <p class="eyebrow">
            {{ tt('Decision path', '决策路径') }}
          </p>
          <h2>{{ tt('Use the hub by the decision you need to make next', '按下一步决策使用这份指南') }}</h2>
        </div>
        <div class="decision-grid">
          <article v-for="item in decisionSteps" :key="item.title" class="decision-card">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </article>
        </div>
        <div class="trust-strip" aria-label="Trust signals">
          <p v-for="point in trustPoints" :key="point">
            {{ point }}
          </p>
        </div>
      </section>

      <RelatedGuides
        :title="tt('Next: Cost, Timeline, and Protection Planning', '下一步：费用、时间线与保障规划')"
        :intro="tt('For intended parents, the next decision usually depends on budget, timeline, legal protection, insurance, and clinic readiness. These guides help you compare those essentials before consultation.', '准父母的下一步通常取决于预算、时间线、法律保障、保险和诊所准备情况。以下内容可以帮助你在咨询前先做判断。')"
        :links="relatedPerformanceLinks"
      />
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.hub-page {
  font-family: var(--font-text);
}

.hub-shell {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
}

.hub-hero {
  position: relative;
  overflow: hidden;
  padding: 96px 0 72px;
  background:
    radial-gradient(circle at 8% 18%, rgba(191, 201, 191, 0.5), transparent 34%),
    radial-gradient(circle at 88% 12%, rgba(169, 108, 66, 0.2), transparent 30%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.76), rgba(251, 240, 218, 0.96));
}

.breadcrumb {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 36px;
  font-size: 0.9rem;
  color: rgba(39, 31, 24, 0.72);
}

.breadcrumb a {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.hero-grid {
  max-width: 840px;
}

.eyebrow {
  margin: 0 0 12px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--yunda-maple);
}

h1,
h2,
h3 {
  font-family: var(--font-display);
}

h1 {
  max-width: 800px;
  margin: 0;
  font-size: clamp(2.6rem, 7vw, 5.6rem);
  line-height: 0.96;
  font-weight: 600;
}

.hero-copy {
  max-width: 700px;
  margin-top: 24px;
  font-size: 1.12rem;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 32px;
}

.primary-action,
.secondary-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  border-radius: 999px;
  padding: 0 22px;
  font-weight: 800;
}

.primary-action {
  background: var(--yunda-bark);
  color: var(--yunda-petal);
}

.secondary-action {
  border: 1px solid rgba(39, 31, 24, 0.28);
  background: rgba(255, 255, 255, 0.62);
}

.hub-section {
  padding: 56px 0 72px;
}

.answer-section {
  padding: 48px 0 12px;
}

.answer-card,
.decision-card,
.trust-strip {
  border: 1px solid rgba(39, 31, 24, 0.1);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 12px 30px rgba(39, 31, 24, 0.06);
}

.answer-card {
  padding: 28px;
}

.answer-card h2 {
  margin: 0;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
}

.answer-card p:last-child {
  max-width: 880px;
  margin: 16px 0 0;
  font-size: 1.04rem;
  line-height: 1.75;
  color: rgba(39, 31, 24, 0.82);
}

.section-heading {
  max-width: 720px;
  margin-bottom: 28px;
}

.section-heading h2 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.4rem);
}

.card-grid {
  display: grid;
  gap: 16px;
}

.guide-card {
  display: block;
  border: 1px solid rgba(39, 31, 24, 0.1);
  border-radius: 22px;
  padding: 22px;
  background: rgba(255, 255, 255, 0.78);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.guide-card:hover {
  transform: translateY(-3px);
  border-color: rgba(169, 108, 66, 0.38);
  box-shadow: 0 18px 36px rgba(39, 31, 24, 0.09);
}

.guide-card span {
  display: inline-flex;
  margin-bottom: 18px;
  border-radius: 999px;
  padding: 5px 10px;
  background: rgba(169, 108, 66, 0.12);
  color: var(--yunda-maple);
  font-size: 0.76rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.guide-card h3 {
  margin: 0;
  font-size: 1.35rem;
}

.guide-card p {
  margin: 10px 0 0;
  line-height: 1.65;
  color: rgba(39, 31, 24, 0.78);
}

.supporting-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-top: 28px;
  border-top: 1px solid rgba(39, 31, 24, 0.12);
  padding-top: 24px;
}

.supporting-links span {
  font-weight: 800;
}

.supporting-links a {
  border-radius: 999px;
  padding: 8px 13px;
  background: rgba(255, 255, 255, 0.68);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.decision-section {
  padding: 0 0 72px;
}

.decision-grid {
  display: grid;
  gap: 16px;
}

.decision-card {
  padding: 22px;
}

.decision-card h3 {
  margin: 0;
  font-size: 1.28rem;
}

.decision-card p {
  margin: 10px 0 0;
  line-height: 1.7;
  color: rgba(39, 31, 24, 0.78);
}

.trust-strip {
  display: grid;
  gap: 12px;
  margin-top: 18px;
  padding: 18px;
}

.trust-strip p {
  margin: 0;
  font-weight: 700;
  line-height: 1.55;
}

@media (min-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .decision-grid,
  .trust-strip {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .card-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import DisclosureGroup from '@/components/base/DisclosureGroup.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

const { t, locale } = useI18n()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
const pagePath = '/referral'
const dateModified = '2026-10-09'
const localePath = useLocalePath()
const steps = computed(() => Array.from({ length: 4 }, (_, index) => ({
  title: t(`surrogacyReferral.processSection.steps.${index}.title`),
  description: t(`surrogacyReferral.processSection.steps.${index}.description`),
})))
const faqs = computed(() => Array.from({ length: 4 }, (_, index) => ({
  question: t(`surrogacyReferral.faqSection.items.${index}.question`),
  answer: t(`surrogacyReferral.faqSection.items.${index}.answer`),
})))
const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: pagePath,
  name: t('surrogacyReferral.heroSection.eyebrow'),
  description: t('surrogacyReferral.meta.description'),
  about: 'Gestational carrier referral program',
  audience: 'Friends or family of potential gestational carriers',
  inLanguage: locale.value.startsWith('zh') ? 'zh-CN' : 'en-US',
  dateModified,
  breadcrumbs: [
    { name: locale.value.startsWith('zh') ? '首页' : 'Home', url: '/' },
    { name: locale.value.startsWith('zh') ? '代孕妈妈' : 'For Surrogates', url: '/surrogates' },
    { name: t('surrogacyReferral.heroSection.eyebrow'), url: pagePath },
  ],
  faqs: faqs.value,
}))
useHead(() => ({
  title: t('surrogacyReferral.meta.title'),
  meta: [{ name: 'description', content: t('surrogacyReferral.meta.description') }],
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-referral-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))

/*
 * 以下是版式用的数据（2026-12-12 版式改版）。
 * 原来由 components/surrogacy/referral/ 下的 EarningsSection、EligibilitySection、CompensationSection 三个组件读取，
 * 现在三段内容直接写在本页，i18n 键不变；三个组件文件保留，本页不再引用。
 */
const breadcrumbItems = computed(() => [
  { to: '/surrogates', label: locale.value.startsWith('zh') ? '代孕妈妈' : 'For Surrogates' },
  { label: locale.value.startsWith('zh') ? '代孕妈妈推荐计划' : 'Surrogate Referral Program' },
])
/** 金额拆成货币符号和数字两段，只用于排版（符号缩小、上移）；两段连起来就是原文 */
function splitAmount(value: string) {
  const symbol = value.match(/^\D*/)?.[0] ?? ''
  return { symbol, figure: value.slice(symbol.length) }
}
const rewards = computed(() => Array.from({ length: 2 }, (_, index) => {
  const amount = t(`surrogacyReferral.earningsSection.rewards.${index}.amount`)
  return { amount, ...splitAmount(amount), label: t(`surrogacyReferral.earningsSection.rewards.${index}.label`) }
}))
const requirements = computed(() => Array.from({ length: 6 }, (_, index) => t(`surrogacyReferral.eligibilitySection.requirements.${index}`)))
const benefits = computed(() => Array.from({ length: 8 }, (_, index) => t(`surrogacyReferral.compensationSection.benefits.${index}`)))
/**
 * 补偿一句（“$50,000 … + … $11,000 …”）按加号拆成两组、把金额单独标出来，用来排成大数字。
 * 金额前面的限定词（“estimated” / “预估”）单独标出，用强调色显示。
 * 文字、顺序和空格都不变：各段照原样输出，拼起来就是原句。
 */
const baseGroups = computed(() => t('surrogacyReferral.compensationSection.base')
  .split('+')
  .map(group => group
    .split(/(\$[\d,]+)/)
    .filter(Boolean)
    .map((text, index, parts) => {
      if (text.startsWith('$'))
        return { text, className: 'ipg-figure rf-sum__amount', ...splitAmount(text) }
      const beforeAmount = parts.slice(index + 1).some(part => part.startsWith('$'))
      return { text, className: beforeAmount ? 'rf-sum__text rf-sum__qualifier' : 'rf-sum__text', symbol: '', figure: text }
    })))
</script>

<template>
  <div>
    <AppHeader />
    <!-- 面包屑（2026-12-12 新增）：ipg-crumbs 让它和版心对齐（样式在 ip-guide.css），组件本身不改 -->
    <BreadcrumbNav class="ipg-crumbs" :items="breadcrumbItems" />
    <main class="ipg rf">
      <!-- 首屏：深色通栏。左边眉标、H1、导语和按钮；右边浅色面板放两个奖励金额，面板下沿压到下一个色带上 -->
      <!-- 首屏不再放图片，所以本页没有需要高优先级加载的图；原首屏照片移到结尾行动条（懒加载） -->
      <section class="ipg-band ipg-band--ink rf-hero" aria-labelledby="referral-title">
        <span class="rf-hero__art" aria-hidden="true">
          <span class="ipg-rings rf-hero__rings" />
        </span>
        <div class="ipg-wrap rf-hero__grid">
          <div class="rf-hero__copy">
            <p class="ipg-eyebrow">
              {{ $t('surrogacyReferral.heroSection.eyebrow') }}
            </p>
            <h1 id="referral-title" class="ipg-h1 rf-hero__title rf-phrase">
              {{ $t('surrogacyReferral.heroSection.title') }}
            </h1>
            <p class="ipg-lead rf-hero__lead">
              {{ $t('surrogacyReferral.heroSection.description') }}
            </p>
            <div class="ipg-btn-row rf-hero__actions">
              <NuxtLink class="ipg-btn ipg-btn--primary" :to="localePath('/be-surrogate')">
                {{ $t('surrogacyReferral.heroSection.button') }} <span class="rf-arrow" aria-hidden="true">→</span>
              </NuxtLink>
            </div>
          </div>
          <ul class="ipg-panel rf-rewards">
            <li v-for="reward in rewards" :key="reward.amount" class="rf-reward">
              <p class="ipg-figure rf-reward__amount">
                <span class="rf-cur">{{ reward.symbol }}</span>{{ reward.figure }}
              </p>
              <p class="rf-reward__label">
                {{ reward.label }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- 奖励何时发放：紧跟首屏。左边问题和答案，右边（金额面板正下方）是限定说明，正文字号、不减淡 -->
      <section class="ipg-band ipg-band--sand rf-when" aria-labelledby="referral-reward-title">
        <div class="ipg-wrap rf-when__grid">
          <div>
            <h2 id="referral-reward-title" class="ipg-h2">
              {{ $t('surrogacyReferral.earningsSection.title') }}
            </h2>
            <p class="rf-when__statement">
              {{ $t('surrogacyReferral.earningsSection.condition') }}
            </p>
          </div>
          <p class="ipg-callout rf-when__terms">
            {{ $t('surrogacyReferral.earningsSection.terms') }}
          </p>
        </div>
      </section>

      <!-- 推荐流程：四个大号镂空编号，桌面端横排并由一条细线串起来；最后一步（领取奖励）的编号是实心的 -->
      <section class="ipg-band ipg-band--paper" aria-labelledby="referral-process-title">
        <div class="ipg-wrap">
          <h2 id="referral-process-title" class="ipg-h2">
            {{ $t('surrogacyReferral.processSection.title') }}
          </h2>
          <ol class="rf-steps">
            <li v-for="(step, index) in steps" :key="index" class="rf-step rf-rise">
              <span class="ipg-num rf-step__num" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
              <h3 class="ipg-h3 rf-step__title">
                {{ step.title }}
              </h3>
              <p class="ipg-body rf-step__text">
                {{ step.description }}
              </p>
            </li>
          </ol>
          <!-- 页面中段再给一次主行动：沿用首屏按钮的文案和去向 -->
          <div class="ipg-btn-row rf-steps__cta">
            <NuxtLink class="ipg-btn ipg-btn--primary" :to="localePath('/be-surrogate')">
              {{ $t('surrogacyReferral.heroSection.button') }} <span class="rf-arrow" aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- 适合推荐谁：左边眉标、H2、说明和链接，右边白色面板里的两列清单 -->
      <section class="ipg-band ipg-band--sage" aria-labelledby="referral-eligibility-title">
        <div class="ipg-wrap rf-who">
          <div>
            <p class="ipg-eyebrow">
              {{ $t('surrogacyReferral.eligibilitySection.eyebrow') }}
            </p>
            <h2 id="referral-eligibility-title" class="ipg-h2 rf-who__title">
              {{ $t('surrogacyReferral.eligibilitySection.title') }}
            </h2>
            <p class="ipg-body rf-who__intro">
              {{ $t('surrogacyReferral.eligibilitySection.intro') }}
            </p>
            <NuxtLink class="ipg-link rf-link rf-who__link" :to="localePath('/surrogate-requirements')">
              {{ $t('surrogacyReferral.eligibilitySection.link') }} <span class="rf-arrow" aria-hidden="true">→</span>
            </NuxtLink>
          </div>
          <ul class="ipg-panel ipg-checklist rf-checks rf-who__list rf-rise">
            <li v-for="requirement in requirements" :key="requirement">
              {{ requirement }}
            </li>
          </ul>
        </div>
      </section>

      <!-- 朋友将获得什么：金额一句排成深色面板里的两个大数字，八项内容是细线清单 -->
      <section class="ipg-band ipg-band--cream" aria-labelledby="referral-benefits-title">
        <div class="ipg-wrap">
          <h2 id="referral-benefits-title" class="ipg-h2">
            {{ $t('surrogacyReferral.compensationSection.title') }}
          </h2>
          <p class="ipg-panel-dark rf-sum rf-rise">
            <template v-for="(group, groupIndex) in baseGroups" :key="groupIndex">
              <span v-if="groupIndex > 0" class="rf-sum__plus">+</span>
              <span class="rf-sum__group">
                <span
                  v-for="part in group"
                  :key="part.text"
                  :class="part.className"
                ><span v-if="part.symbol" class="rf-cur">{{ part.symbol }}</span>{{ part.figure }}</span>
              </span>
            </template>
          </p>
          <ul class="ipg-checklist rf-checks rf-gift__list">
            <li v-for="benefit in benefits" :key="benefit">
              {{ benefit }}
            </li>
          </ul>
          <div class="rf-gift__foot">
            <p class="ipg-body rf-gift__note">
              {{ $t('surrogacyReferral.compensationSection.processing') }}
            </p>
            <NuxtLink class="ipg-link rf-link" :to="localePath('/surrogate-compensation')">
              {{ $t('surrogacyReferral.compensationSection.link') }} <span class="rf-arrow" aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- 常见问题：单列，原生 details，第一条默认展开，答案始终在服务端 HTML 里；问题不是标题 -->
      <section class="ipg-band ipg-band--paper" aria-labelledby="referral-faq-title">
        <div class="ipg-wrap rf-faq">
          <h2 id="referral-faq-title" class="ipg-h2 rf-faq__title rf-phrase">
            {{ $t('surrogacyReferral.faqSection.title') }}
          </h2>
          <div>
            <DisclosureGroup>
              <details
                v-for="(faq, index) in faqs"
                :key="faq.question"
                class="ipg-faq"
                :open="index === 0"
              >
                <summary>
                  <span class="ipg-faq__q">
                    {{ faq.question }}
                  </span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <p class="ipg-faq__a ipg-body">
                  {{ faq.answer }}
                </p>
              </details>
            </DisclosureGroup>
          </div>
        </div>
      </section>

      <!-- 结尾行动条：深色底。带错位描边框的照片（原首屏那张，懒加载）、H2、一句话、两个按钮；最下面是更新日期 -->
      <section class="ipg-band ipg-band--ink rf-close" aria-labelledby="referral-closing-title">
        <span class="ipg-rings rf-close__rings" aria-hidden="true" />
        <div class="ipg-wrap rf-close__wrap">
          <div class="rf-close__grid">
            <div>
              <h2 id="referral-closing-title" class="ipg-h2 rf-close__title">
                {{ $t('surrogacyReferral.confidenceSection.title') }}
              </h2>
              <p class="ipg-lead rf-close__lead">
                {{ $t('surrogacyReferral.confidenceSection.description') }}
              </p>
              <div class="ipg-btn-row rf-close__actions">
                <NuxtLink class="ipg-btn ipg-btn--primary" :to="localePath('/be-surrogate')">
                  {{ $t('surrogacyReferral.confidenceSection.button') }} <span class="rf-arrow" aria-hidden="true">→</span>
                </NuxtLink>
                <NuxtLink class="ipg-btn ipg-btn--ghost" :to="localePath('/surrogate-compensation')">
                  {{ $t('menu.benefitsSupport') }} <span class="rf-arrow" aria-hidden="true">→</span>
                </NuxtLink>
              </div>
            </div>
            <div class="ipg-frame ipg-frame--left rf-close__frame rf-rise">
              <img
                src="/images/pages/referral/friends-hero-2026.webp"
                :alt="$t('surrogacyReferral.heroSection.imageAlt')"
                width="1536"
                height="1024"
                class="ipg-photo rf-close__photo"
                loading="lazy"
                decoding="async"
              >
            </div>
          </div>
          <p class="rf-updated">
            {{ $t('surrogacyReferral.updated') }}
          </p>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<style src="@/assets/css/ip-guide.css"></style>

<style scoped>
/*
 * 代孕妈妈推荐计划页专用样式（2026-12-12 版式改版）。共用版式来自 ip-guide.css（ipg-），这里只放本页的 rf- 类。
 * 对共用类的覆盖：
 * - .ipg-eyebrow / .ipg-label：12px → 13px（本轮要求小标签不小于 13px）；
 * - .ipg-h1 / .ipg-h2 / .ipg-h3、.ipg-body / .ipg-lead：加 text-wrap；.ipg-num：中文页也用 Cormorant 数字；
 * - .rf-hero：.ipg-band--ink 的 overflow: hidden 改成 visible，让金额面板能压到下一个色带上；装饰改由 .rf-hero__art 裁切；
 * - .rf-close：.ipg-band--ink 的 overflow: hidden 改成 clip（裁切效果一样，但不产生滚动容器）；
 * - .rf-rewards：.ipg-panel 的底色和阴影换成本页的（带一点暖色光和更深的投影）；
 * - .rf-link：.ipg-link 用 CSS 画的箭头和底边线关掉，改用标记里原有的 → 和一条可以重画的下划线，点击区域补到 44px；
 * - .rf-checks：.ipg-checklist 改成细线分隔的行；
 * - .rf-close__photo：.ipg-photo 的高度改为按 3:2 比例；
 * - :lang(zh) .ipg-h2：text-wrap 用 pretty（不拆词），见下方说明。
 * 四个金额的 $ 由 .rf-cur 缩小、上移并用枫叶色；金额文字本身不变。
 * 动效都写在文件末尾的 prefers-reduced-motion: no-preference 里；不支持或关闭动效时，页面就是下面这些静态样式。
 */
.ipg-eyebrow,
.ipg-label {
  font-size: 13px;
}

.ipg-h1,
.ipg-h2,
.ipg-h3 {
  text-wrap: balance;
}

/* 中文 H2 没有空格，balance 会为了两行等长把词拆开（手机上“哪 | 些补偿与支持”“你 | 的推荐人选”）；
   改用 pretty，在词组之间换行。带 .rf-phrase 的标题按标点换行，仍用 balance */
:lang(zh) .ipg-h2:not(.rf-phrase) {
  text-wrap: pretty;
}

/* 正文段落避免末行只剩一两个字（不支持的浏览器照常换行） */
.ipg-body,
.ipg-lead {
  text-wrap: pretty;
}

/* 数字在中英文里都用 Cormorant，中文页的数字字形和英文页一致 */
.ipg-num,
.rf-reward__amount,
.rf-sum__amount,
.rf-sum__plus {
  font-family: 'Cormorant', var(--font-display);
}

/* 中文标题里有空格或逗号的两处（H1、常见问题标题）只在这些位置换行；放不下时仍允许任意处换行，不会溢出。
   其余中文标题没有可断的位置，不加这个类，交给 text-wrap: balance 平均分行 */
:lang(zh) .rf-phrase {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

.rf {
  /* 金额面板压到下一个色带上的高度 */
  --rf-hang: 36px;
}

/* 按钮和链接里的箭头（标记里原有的 →） */
.rf-arrow {
  display: inline-block;
  font-weight: 400;
  line-height: 1;
}

/* ---------- 首屏 ---------- */
.rf-hero {
  z-index: 2;
  overflow: visible;
  padding-block: 40px 0;
}

/* 装饰层：同心圆和金额面板背后的一点暖光，都裁在色带以内 */
.rf-hero__art {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.rf-hero__art::before {
  content: '';
  position: absolute;
  right: -220px;
  bottom: -300px;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(193, 124, 69, 0.17), rgba(193, 124, 69, 0));
}

/* 同心圆只在桌面显示：手机和平板上文字占满整行，圆弧会压在字上 */
.rf-hero__rings,
.rf-close__rings {
  display: none;
}

.rf-hero__rings {
  top: -270px;
  right: -250px;
}

.rf-hero__grid {
  position: relative;
  display: grid;
  gap: 36px;
}

.rf-hero__title {
  margin-top: 18px;
  white-space: pre-line;
}

.rf-hero__lead {
  max-width: 35em;
  margin-top: 18px;
  color: rgba(250, 241, 224, 0.86);
}

.rf-hero__actions {
  margin-top: 28px;
}

/* ---------- 首屏右侧：两个奖励金额 ---------- */
.rf-rewards {
  position: relative;
  display: grid;
  margin-bottom: calc(var(--rf-hang) * -1);
  padding: 32px 28px 30px;
  background: radial-gradient(130% 90% at 100% 0%, rgba(193, 124, 69, 0.13), rgba(193, 124, 69, 0) 62%), #fff;
  box-shadow:
    0 34px 70px rgba(20, 10, 4, 0.34),
    0 4px 12px rgba(20, 10, 4, 0.12);
}

/* 面板里再套一圈细线，像证书的内框 */
.rf-rewards::before {
  content: '';
  position: absolute;
  inset: 8px;
  border: 1px solid rgba(193, 124, 69, 0.36);
  border-radius: 17px;
  pointer-events: none;
}

.rf-reward {
  position: relative;
}

.rf-reward + .rf-reward {
  margin-top: 24px;
  padding-top: 24px;
}

/* 两个金额之间的细线，向右渐淡 */
.rf-reward + .rf-reward::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 1px;
  background: linear-gradient(90deg, rgba(168, 101, 47, 0.6), rgba(168, 101, 47, 0.08));
}

/* 金额前的货币符号（四个金额共用）：缩小、上移到和数字顶端齐平、用枫叶色，让数字本身成为主角；
   用相对定位上移，不改变行高。文字不变，读屏仍读作 “$5,000” */
.rf-cur {
  position: relative;
  top: -0.68em;
  margin-right: 0.02em;
  font-size: 0.46em;
  color: var(--ipg-maple-deep);
}

.rf-reward__amount {
  font-size: 76px;
  line-height: 0.9;
  letter-spacing: -0.02em;
  color: var(--ipg-ink);
}

.rf-reward__label {
  max-width: 30em;
  margin-top: 10px;
  font-size: 16px;
  line-height: 1.55;
  color: rgba(60, 36, 21, 0.9);
  text-wrap: pretty;
}

/* ---------- 奖励何时发放 ---------- */
.rf-when {
  padding-top: calc(var(--rf-hang) + 48px);
}

.rf-when__grid {
  display: grid;
  gap: 26px;
}

.rf-when__statement {
  max-width: 27em;
  margin-top: 16px;
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.32;
  text-wrap: pretty;
}

:lang(zh) .rf-when__statement {
  font-size: 19px;
  font-weight: 400;
  line-height: 1.7;
}

.rf-when__terms {
  max-width: 36em;
  font-size: 16px;
  line-height: 1.7;
  color: var(--ipg-bark);
  text-wrap: pretty;
}

/* ---------- 推荐流程：四步 ---------- */
.rf-steps {
  position: relative;
  display: grid;
  margin-top: 28px;
}

.rf-step {
  position: relative;
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  column-gap: 14px;
  align-items: start;
  padding-block: 26px;
  border-top: 1px solid var(--ipg-line);
}

.rf-step:last-child {
  border-bottom: 1px solid var(--ipg-line);
}

.rf-step__num {
  grid-row: 1 / span 2;
  font-size: 56px;
  line-height: 0.86;
}

/* 最后一步是领取奖励：编号改成实心，和前三步区分开 */
.rf-step:last-child .rf-step__num {
  color: var(--ipg-maple-deep);
  -webkit-text-stroke-width: 0;
}

.rf-step__text {
  margin-top: 8px;
}

/* 鼠标移到某一步上时，镂空编号里透出一点底色（内容不变，只是提示当前所在的一步） */
@media (hover: hover) {
  .rf-step:not(:last-child):hover .rf-step__num {
    color: rgba(193, 124, 69, 0.14);
  }
}

.rf-steps__cta {
  margin-top: 30px;
}

/* ---------- 适合推荐谁 ---------- */
.rf-who {
  display: grid;
  gap: 32px;
}

.rf-who__title {
  margin-top: 16px;
}

.rf-who__intro {
  max-width: 34em;
  margin-top: 18px;
}

.rf-who__link {
  margin-top: 22px;
}

/* 细线分隔的勾选清单（本页两处用） */
.rf-checks {
  gap: 0;
}

.rf-checks > li {
  padding: 18px 0 18px 34px;
  border-top: 1px solid var(--ipg-line);
  font-size: 16px;
  line-height: 1.6;
  color: var(--ipg-bark);
}

.rf-checks > li::before {
  top: calc(18px + 0.16em);
}

.rf-who__list {
  padding: 8px 24px;
}

.rf-who__list > li:first-child {
  border-top: 0;
}

/* ---------- 朋友将获得什么 ---------- */
.rf-sum {
  --rf-fig: 66px;
  position: relative;
  display: grid;
  justify-items: start;
  gap: 16px;
  margin-top: 28px;
  padding: 32px 28px 34px;
  overflow: hidden;
  background: radial-gradient(70% 130% at 100% 0%, rgba(193, 124, 69, 0.26), rgba(193, 124, 69, 0) 70%), var(--ipg-ink);
  box-shadow: 0 26px 60px rgba(42, 26, 16, 0.2);
}

.rf-sum__group {
  display: grid;
  gap: 8px;
}

.rf-sum__amount {
  font-size: var(--rf-fig);
  line-height: 0.9;
  letter-spacing: -0.015em;
  color: var(--ipg-cream);
}

.rf-sum__amount .rf-cur {
  color: var(--ipg-accent-on-dark);
}

.rf-sum__text {
  font-size: 17px;
  line-height: 1.5;
  color: rgba(250, 241, 224, 0.9);
}

/* 金额前的限定词（estimated / 预估）：字号不变，用强调色，让它和金额一起被读到 */
.rf-sum__qualifier {
  font-weight: 600;
  color: var(--ipg-accent-on-dark);
}

.rf-sum__plus {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  padding-bottom: 4px;
  border: 1px solid rgba(227, 178, 135, 0.55);
  border-radius: 50%;
  font-size: 30px;
  font-weight: 500;
  line-height: 1;
  color: var(--ipg-accent-on-dark);
}

.rf-gift__list {
  margin-top: 26px;
}

.rf-gift__list > li:last-child {
  border-bottom: 1px solid var(--ipg-line);
}

.rf-gift__foot {
  display: grid;
  justify-items: start;
  gap: 16px;
  margin-top: 24px;
}

.rf-gift__note {
  max-width: 36em;
}

/* ---------- 文字链接 ---------- */
.rf-link {
  position: relative;
  padding-bottom: 5px;
  border-bottom: 0;
  background: linear-gradient(currentColor, currentColor) left bottom / 100% 1px no-repeat;
}

/* 共用样式的箭头是 CSS 画的；本页保留标记里的 →，所以这里用 ::after 把点击区域上下各补 9px（合计约 44px） */
.rf-link::after {
  position: absolute;
  inset: -9px -4px;
  width: auto;
  height: auto;
  background: none;
  -webkit-mask: none;
  mask: none;
}

.rf-link:hover {
  gap: 10px;
}

/* ---------- 常见问题 ---------- */
.rf-faq {
  display: grid;
  gap: 24px;
}

/* ---------- 结尾行动条 ---------- */
/* .ipg-band--ink 的 overflow: hidden 会让色带变成滚动容器，照片的滚动动效就认不到页面滚动；
   改成 clip：同样把同心圆裁在色带里，但不产生滚动容器（不支持 clip 的浏览器仍用 hidden） */
.rf-close {
  overflow: hidden;
  overflow: clip;
}

.rf-close__wrap {
  position: relative;
}

.rf-close__grid {
  display: grid;
  gap: 40px;
}

.rf-close__title {
  white-space: pre-line;
}

.rf-close__lead {
  max-width: 32em;
  margin-top: 18px;
  color: rgba(250, 241, 224, 0.86);
}

.rf-close__actions {
  margin-top: 28px;
}

/* 手机上照片排在文字前面；左下错位的描边框要留出 16px */
.rf-close__frame {
  order: -1;
  margin: 0 0 16px 16px;
}

.rf-close__photo {
  height: auto;
  aspect-ratio: 3 / 2;
}

.rf-close__rings {
  right: -260px;
  bottom: -330px;
}

.rf-updated {
  margin-top: 44px;
  padding-top: 18px;
  border-top: 1px solid var(--ipg-line-light);
  font-size: 13px;
  line-height: 1.5;
  letter-spacing: 0.04em;
  color: rgba(250, 241, 224, 0.76);
}

/* ---------- 平板及以上 ---------- */
@media (min-width: 640px) {
  .rf {
    --rf-hang: 48px;
  }

  .rf-hero {
    padding-top: 52px;
  }

  .rf-hero__title {
    font-size: 50px;
  }

  :lang(zh) .rf-hero__title {
    font-size: 40px;
  }

  /* 两个金额并排，中间一条竖线 */
  .rf-rewards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 38px 36px 36px;
  }

  .rf-reward + .rf-reward {
    margin-top: 0;
    padding-top: 0;
    padding-left: 32px;
  }

  .rf-reward:first-child {
    padding-right: 32px;
  }

  .rf-reward + .rf-reward::before {
    right: auto;
    bottom: 0;
    width: 1px;
    height: auto;
    background: linear-gradient(180deg, rgba(168, 101, 47, 0.6), rgba(168, 101, 47, 0.08));
  }

  .rf-when__statement {
    font-size: 27px;
  }

  :lang(zh) .rf-when__statement {
    font-size: 21px;
  }

  /* 四步排成 2 × 2，编号在标题上方 */
  .rf-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 40px;
    margin-top: 36px;
  }

  .rf-step {
    display: block;
    padding-block: 28px 30px;
  }

  .rf-step:nth-last-child(2) {
    border-bottom: 1px solid var(--ipg-line);
  }

  .rf-step__num {
    display: block;
    margin-bottom: 20px;
    font-size: 84px;
    line-height: 0.8;
  }

  .rf-who__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 36px;
    padding: 14px 36px;
  }

  .rf-who__list > li:nth-child(2) {
    border-top: 0;
  }

  /* 八项分两列，先排满左列再排右列（和原来的两列顺序一致），左右两列的分隔线对齐 */
  .rf-gift__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(4, auto);
    grid-auto-flow: column;
    column-gap: 48px;
    margin-top: 32px;
  }

  .rf-gift__list > li:nth-child(4) {
    border-bottom: 1px solid var(--ipg-line);
  }
}

@media (min-width: 768px) {
  /* 金额一句：两组各占面板一半，加号居中；底边对齐，两个数字落在同一条线上，加号对着数字的中线 */
  .rf-sum {
    --rf-fig: clamp(70px, 9.4vw, 84px);
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: end;
    column-gap: 36px;
    margin-top: 36px;
    padding: 44px 44px 46px;
  }

  .rf-sum__plus {
    width: 48px;
    height: 48px;
    margin-bottom: calc(var(--rf-fig) * 0.45 + 9.5px);
    font-size: 34px;
  }

  /* 平板起照片和文字并排（照片在左），照片不再占满整行、高过一屏 */
  .rf-close__grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 48px;
    align-items: center;
  }
}

/* ---------- 桌面 ---------- */
@media (min-width: 1024px) {
  .rf {
    --rf-hang: 72px;
  }

  .rf-hero {
    padding-top: 72px;
  }

  .rf-hero__rings,
  .rf-close__rings {
    display: block;
  }

  .rf-hero__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 64px;
    align-items: start;
  }

  .rf-hero__copy {
    padding-bottom: 76px;
  }

  .rf-hero__title {
    margin-top: 24px;
    font-size: 62px;
  }

  :lang(zh) .rf-hero__title {
    font-size: 46px;
  }

  .rf-hero__lead {
    margin-top: 24px;
  }

  .rf-hero__actions {
    margin-top: 36px;
  }

  /* 面板贴着色带底边往下压 --rf-hang；两个金额恢复上下排。
     左右内边距在 1024–1199px 时收窄一点，让中文说明一行能放下 18 个字，在“推荐 | 奖励”之间换行 */
  .rf-rewards {
    grid-template-columns: minmax(0, 1fr);
    align-self: end;
    padding: 46px clamp(34px, 3.2vw, 46px) 42px;
  }

  .rf-reward:first-child {
    padding-right: 0;
  }

  .rf-reward + .rf-reward {
    margin-top: 30px;
    padding-top: 30px;
    padding-left: 0;
  }

  .rf-reward + .rf-reward::before {
    right: 0;
    bottom: auto;
    width: auto;
    height: 1px;
    background: linear-gradient(90deg, rgba(168, 101, 47, 0.6), rgba(168, 101, 47, 0.08));
  }

  .rf-reward__amount {
    font-size: clamp(88px, 8vw, 116px);
  }

  .rf-reward__label {
    margin-top: 14px;
    font-size: 16.5px;
  }

  /* 左边问题和答案；右边的限定说明排在压下来的金额面板正下方 */
  .rf-when {
    padding-top: 72px;
  }

  .rf-when__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 64px;
    align-items: start;
  }

  .rf-when__statement {
    margin-top: 20px;
    font-size: 31px;
    line-height: 1.28;
  }

  :lang(zh) .rf-when__statement {
    font-size: 24px;
    line-height: 1.65;
  }

  .rf-when__terms {
    margin-top: calc(var(--rf-hang) - 72px + 40px);
    font-size: 16.5px;
  }

  /* 四步横排：大号镂空编号，下面一条细线把四步串起来，每步起点一个小圆点 */
  .rf-steps {
    --rf-num: 128px;
    --rf-track: calc(var(--rf-num) * 0.8 + 30px);
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 44px;
    margin-top: 52px;
  }

  .rf-steps::before,
  .rf-steps::after {
    content: '';
    position: absolute;
    top: var(--rf-track);
    right: 0;
    left: 0;
    height: 1px;
  }

  .rf-steps::before {
    background: var(--ipg-line);
  }

  .rf-steps::after {
    background: linear-gradient(90deg, var(--ipg-maple-deep), var(--ipg-maple) 70%, rgba(193, 124, 69, 0.35));
    transform-origin: left center;
  }

  .rf-step,
  .rf-step:last-child,
  .rf-step:nth-last-child(2) {
    padding: 0;
    border: 0;
  }

  .rf-step::before {
    content: '';
    position: absolute;
    z-index: 1;
    top: calc(var(--rf-track) - 4px);
    left: 0;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--ipg-maple-deep);
    box-shadow: 0 0 0 6px var(--ipg-paper);
  }

  .rf-step__num {
    margin-bottom: 0;
    font-size: var(--rf-num);
    line-height: 0.8;
    letter-spacing: -0.02em;
  }

  .rf-step__title {
    margin-top: 62px;
  }

  .rf-step__text {
    margin-top: 12px;
  }

  .rf-steps__cta {
    margin-top: 48px;
  }

  .rf-who {
    gap: 40px;
  }

  .rf-who__title {
    margin-top: 20px;
  }

  .rf-who__link {
    margin-top: 28px;
  }

  .rf-who__list {
    column-gap: 44px;
    padding: 20px 44px;
  }

  .rf-checks > li {
    padding-block: 22px;
    font-size: 16.5px;
  }

  .rf-checks > li::before {
    top: calc(22px + 0.16em);
  }

  .rf-sum {
    --rf-fig: clamp(88px, 8.4vw, 122px);
    column-gap: 56px;
    margin-top: 48px;
    padding: 56px 64px 58px;
  }

  .rf-sum__text {
    font-size: 19px;
  }

  .rf-sum__plus {
    width: 56px;
    height: 56px;
    margin-bottom: calc(var(--rf-fig) * 0.45 + 8.5px);
    font-size: 40px;
  }

  .rf-gift__list {
    column-gap: 64px;
    margin-top: 40px;
  }

  /* 说明在左、链接在右，排成一行 */
  .rf-gift__foot {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    column-gap: 48px;
    margin-top: 30px;
  }

  /* 左边 H2 跟着滚动停在页头下面，右边是问题列表 */
  .rf-faq {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    column-gap: 64px;
    align-items: start;
  }

  .rf-faq__title {
    position: sticky;
    top: calc(var(--site-header-height) + 40px);
  }

  /* 桌面上照片和文字各占一半 */
  .rf-close__grid {
    grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
    column-gap: 80px;
  }

  .rf-close__lead {
    margin-top: 22px;
  }

  .rf-close__actions {
    margin-top: 34px;
  }

  .rf-updated {
    margin-top: 72px;
  }
}

/* 宽屏：左边文字、右边清单面板（1024–1199px 时两列清单太挤，沿用上下排） */
@media (min-width: 1200px) {
  .rf-who {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 64px;
    align-items: center;
  }
}

/* ---------- 动效（渐进增强） ----------
 * 只在屏幕上、且用户没有要求减少动效时生效（打印时不生效）；只动 opacity、transform 和下划线的 background-size，不改变布局。
 * 随滚动出现的效果放在 @supports (animation-timeline: view()) 里：不支持的浏览器直接显示静态页面。
 */
@media screen and (prefers-reduced-motion: no-preference) {
  .rf-arrow {
    transition: transform 0.25s ease;
  }

  a:hover > .rf-arrow,
  a:focus-visible > .rf-arrow {
    transform: translateX(5px);
  }

  /* 文字链接：悬停时下划线从左到右重画一次 */
  .rf-link:hover,
  .rf-link:focus-visible {
    animation: rf-underline 0.45s ease both;
  }

  /* 同心圆很慢地漂移（在金额面板背后的右上角，不在正文后面） */
  .rf-hero__rings {
    animation: rf-drift 26s ease-in-out infinite alternate;
  }

  /* 金额面板：进入页面时轻轻上浮一次 */
  .rf-rewards {
    animation: rf-settle 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }

  /* 两个金额之间的细线：面板到位时画出来一次（横线从左往右；平板上是竖线，从上往下） */
  .rf-reward + .rf-reward::before {
    transform-origin: left center;
    animation: rf-draw 0.9s 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }

  @media (min-width: 640px) and (max-width: 1023px) {
    .rf-reward + .rf-reward::before {
      transform-origin: center top;
      animation-name: rf-draw-y;
    }
  }

  .ipg-faq__q,
  .rf-step__num {
    transition: color 0.3s ease;
  }

  .ipg-faq > summary:hover .ipg-faq__q {
    color: var(--ipg-accent);
  }

  @supports (animation-timeline: view()) {
    /* 面板和四个步骤：滚动进入视口时上浮并淡入。露出 260px（矮的元素是整个露出）时就完全显示，高的面板不会半透明地停在屏幕里 */
    .rf-rise {
      animation: rf-rise linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 100%;
      animation-range: entry 0% entry min(100%, 260px);
    }

    @media (min-width: 1024px) {
      /* 四步横排时依次到位 */
      .rf-step:nth-child(2) {
        animation-range: entry 40px entry 300px;
      }

      .rf-step:nth-child(3) {
        animation-range: entry 80px entry 340px;
      }

      .rf-step:nth-child(4) {
        animation-range: entry 120px entry 380px;
      }

      /* 串起四步的细线：随滚动从左画到右 */
      .rf-steps::after {
        animation: rf-draw linear both;
        animation-timeline: view();
        animation-range: cover 8% cover 42%;
      }
    }
  }
}

@keyframes rf-underline {
  from {
    background-size: 0 1px;
  }

  to {
    background-size: 100% 1px;
  }
}

@keyframes rf-drift {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }

  to {
    transform: translate3d(-18px, 14px, 0) scale(1.04);
  }
}

@keyframes rf-settle {
  from {
    opacity: 0;
    transform: translateY(18px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes rf-rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes rf-draw {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}

@keyframes rf-draw-y {
  from {
    transform: scaleY(0);
  }

  to {
    transform: scaleY(1);
  }
}
</style>

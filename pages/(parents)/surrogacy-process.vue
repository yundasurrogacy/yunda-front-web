<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import OptimizedPicture from '@/components/base/OptimizedPicture.vue'
import RelatedGuides from '@/components/base/RelatedGuides.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import IpgProofBand from '@/components/ip-guide/IpgProofBand.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

/**
 * 改版说明与素材：`修改/2026-06-05/process页面修改.docx`（含各屏参考图）。
 * 静态文件统一放在 `public/images/pages/surrogacy-process/`。
 */
const PAGE_ASSETS = {
  /** 同改版目录 `第一屏.png` */
  heroScene: '/images/pages/surrogacy-process/hero.png',
  /** 改版 `第二屏 (1–8).png`：每步单独插画，与右侧说明卡一一对应 */
  stepIllustrations: [
    '/images/pages/surrogacy-process/step-01.png',
    '/images/pages/surrogacy-process/step-02.png',
    '/images/pages/surrogacy-process/step-03.png',
    '/images/pages/surrogacy-process/step-04.png',
    '/images/pages/surrogacy-process/step-05.png',
    '/images/pages/surrogacy-process/step-06.png',
    '/images/pages/surrogacy-process/step-07.png',
    '/images/pages/surrogacy-process/step-08.png',
  ],
  guideIcons: {
    cost: '/images/pages/surrogacy-process/guide-cost.png',
    legal: '/images/pages/surrogacy-process/guide-legal.png',
    timeline: '/images/pages/surrogacy-process/guide-timeline.png',
  },
  changeIcons: {
    people: '/images/pages/surrogacy-process/factor-people.png',
    calendar: '/images/pages/surrogacy-process/factor-calendar.png',
    legal: '/images/pages/surrogacy-process/factor-legal.png',
  },
  /** 改版 `第六屏.png`（2026-12-11 起为 CTA 深色条右侧的描边框照片，不再虚化或叠白） */
  ctaBandPhoto: '/images/pages/surrogacy-process/cta.png',
} as const

function stepIllustrationSrc(stepId: number) {
  return PAGE_ASSETS.stepIllustrations[stepId - 1] ?? PAGE_ASSETS.stepIllustrations[0]
}

function avifSrc(src: string) {
  return src.replace(/\.(png|jpe?g)$/i, '.avif')
}

function guideIconSrc(icon: 'cost' | 'legal' | 'timeline') {
  return PAGE_ASSETS.guideIcons[icon]
}

function changeIconSrc(icon: 'people' | 'calendar' | 'legal') {
  return PAGE_ASSETS.changeIcons[icon]
}

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

/** 镂空编号与 FAQ 序号统一补零：1 → 01（装饰用，标记里 aria-hidden） */
function pad(value: number) {
  return String(value).padStart(2, '0')
}

/** 第二屏右侧卡头：英文 `Step 1 — Title | duration`；中文 `步骤 1 — 标题（时长）` */
function splitStepCardTitle(full: string) {
  const pipe = full.indexOf('|')
  if (pipe !== -1) {
    const left = full.slice(0, pipe).trim()
    const duration = full.slice(pipe + 1).trim()
    const titleOnly = left.replace(/^Step\s+\d+\s*[—–-]\s*/i, '').trim()
    return { title: titleOnly || left, duration }
  }
  const openIdx = full.lastIndexOf('（')
  const closeIdx = full.lastIndexOf('）')
  if (openIdx !== -1 && closeIdx > openIdx && closeIdx === full.length - 1) {
    const duration = full.slice(openIdx + 1, closeIdx).trim()
    const left = full.slice(0, openIdx).trim()
    const titleOnly = left.replace(/^步骤\s*\d+\s*[—–-]\s*/, '').trim()
    return { title: titleOnly || left, duration }
  }
  return { title: full.trim(), duration: '' }
}

interface DurationPart {
  text: string
  isEmphasis: boolean
}

/** Emphasize numeric durations (months, weeks, days) in body copy. */
function splitDurationEmphasis(text: string): DurationPart[] {
  const parts: DurationPart[] = []
  const regex = /\d+(?:\.\d+)?(?:[-–]\d+(?:\.\d+)?)?\s*(?:months?|weeks?|days?)(?:\s+after\s+transfer)?|\d+(?:\.\d+)?(?:[-–]\d+(?:\.\d+)?)?\s*(?:个月|周|天)/g
  let lastIndex = 0
  let match = regex.exec(text)

  while (match) {
    if (match.index > lastIndex) {
      parts.push({ text: text.slice(lastIndex, match.index), isEmphasis: false })
    }
    parts.push({ text: match[0], isEmphasis: true })
    lastIndex = match.index + match[0].length
    match = regex.exec(text)
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), isEmphasis: false })
  }

  return parts.length ? parts : [{ text, isEmphasis: false }]
}

interface HeroTimelineItem {
  title: string
  duration: string
}

interface GuideCard {
  icon: 'cost' | 'legal' | 'timeline'
  title: string
  body: string
  cta: string
  to: string
}

interface WhyCard {
  title: string
  body: string
}

interface StepDetail {
  id: number
  title: string
  you: string[]
  we: string[]
  outputs: string[]
}

interface FaqAnswerSeg {
  type: 'text' | 'link'
  text: string
  to?: string
}

interface FaqItem {
  q: string
  answer: FaqAnswerSeg[]
}

interface LocaleBlock {
  metaTitle: string
  metaDesc: string
  heroTitle: string
  heroSubtitle: string
  heroTrustBullets: string[]
  heroTimelineItems: HeroTimelineItem[]
  ctaPrimary: string
  ctaSecondary: string
  timelineLabel: string
  whatYouDoLabel: string
  whatWeDoLabel: string
  outputsLabel: string
  timelineTitle: string
  stepsInfographicAlt: string
  timelineSteps: { number: string, title: string, duration: string, accent: string }[]
  stepsTitle: string
  stepsIntro: string
  steps: StepDetail[]
  guidesTitle: string
  helpfulGuides: GuideCard[]
  changeTitle: string
  changeIntro: string
  changeCards: { title: string, body: string, icon: 'people' | 'calendar' | 'legal' }[]
  whyYundaTitle: string
  whyIllustrationAlt: string
  whyYunda: WhyCard[]
  ctaBandTitle: string
  ctaBandBody: string
  ctaBandPrimary: string
  ctaBandSecondary: string
  faqTitle: string
  faq: FaqItem[]
}

const translations: Record<'en' | 'zh', LocaleBlock> = {
  en: {
    metaTitle: 'Surrogacy Process Step by Step for Intended Parents | Yunda Surrogacy',
    metaDesc:
      'Follow the surrogacy process step by step as an intended parent in California: consultation, IVF, matching, legal and escrow, transfer, pregnancy and birth.',
    heroTitle: 'The Surrogacy Process Step by Step: A Timeline for Intended Parents',
    heroSubtitle:
      'Learn how the California surrogacy process works, from consultation and surrogate matching to IVF coordination, legal clearance, embryo transfer, pregnancy, and delivery.',
    heroTrustBullets: [
      'Step-by-step guidance from consultation to birth',
      'Surrogate matching, IVF, legal, escrow, and insurance coordination',
      'Personalized timeline planning for intended parents',
    ],
    heroTimelineItems: [
      { title: 'Consultation & Planning', duration: '1–3 weeks' },
      { title: 'IVF Clinic Coordination', duration: '2–3 months' },
      { title: 'Surrogate Matching Process', duration: 'Timeline varies' },
      { title: 'Medical Screening & Clearance', duration: 'About 2 months' },
      { title: 'Surrogacy Legal Process & Escrow', duration: '1–1.5 months' },
      { title: 'Embryo Transfer Preparation', duration: '4–6 weeks' },
      { title: 'Pregnancy Test & Early Milestones', duration: '10–14 days after transfer' },
      { title: 'Pregnancy Monitoring & Delivery', duration: 'About 9 months' },
    ],
    ctaPrimary: 'Start Your Surrogacy Journey',
    ctaSecondary: 'Book a Free Consultation',
    timelineLabel: 'Step',
    whatYouDoLabel: 'What You Do',
    whatWeDoLabel: 'What Yunda Surrogacy Does',
    outputsLabel: 'What You’ll Receive',
    timelineTitle: 'The 8-Step Surrogacy Timeline at a Glance',
    stepsInfographicAlt: 'Illustrated overview of the eight surrogacy steps from consultation through delivery.',
    timelineSteps: [
      { number: '1', title: 'Consultation & Planning', duration: '1–3 weeks', accent: 'from-[#8abff2] to-[#6ca5df]' },
      { number: '2', title: 'IVF Clinic Coordination', duration: '2–3 months', accent: 'from-[#96c38a] to-[#7ba86e]' },
      { number: '3', title: 'Surrogate Matching Process', duration: 'Timeline varies', accent: 'from-[#d9b167] to-[#c68d38]' },
      { number: '4', title: 'Medical Screening & Clearance', duration: 'About 2 months', accent: 'from-[#f0a39f] to-[#d77770]' },
      { number: '5', title: 'California Surrogacy Legal Process & Escrow', duration: '1–1.5 months', accent: 'from-[#f4b0a1] to-[#d88877]' },
      { number: '6', title: 'Embryo Transfer Preparation', duration: '4–6 weeks', accent: 'from-[#e8b8d8] to-[#c77aab]' },
      { number: '7', title: 'Pregnancy Test & Early Milestones', duration: '10–14 days after transfer', accent: 'from-[#cbb7ef] to-[#a489d9]' },
      { number: '8', title: 'Pregnancy Monitoring, Delivery & Parentage', duration: 'About 9 months', accent: 'from-[#9fd4cf] to-[#6fb3ad]' },
    ],
    stepsTitle: 'Surrogacy Process Step by Step: From Consultation to Birth',
    stepsIntro:
      'In California, the intended-parent surrogacy process usually connects private consultation, embryo or donor planning, IVF-clinic coordination, surrogate screening and matching, independent legal review, insurance review, escrow planning, embryo transfer, pregnancy monitoring, delivery, and parentage coordination. Yunda Surrogacy helps coordinate communication and case management across these handoffs. Most journeys take about 12–16 months overall, but pacing differs by family. Clinic requirements, embryo status, screening, legal documents, insurance, travel, transfer timing, and pregnancy milestones can change the sequence and timing.',
    steps: [
      {
        id: 1,
        title: 'Step 1 — Consultation & Planning | 1–3 Weeks',
        you: [
          'Share your family-building goals, timeline expectations, fertility background, and any clinic or embryo information you already have.',
        ],
        we: [
          'We explain how the surrogacy process works, review your situation, answer your early questions, and help you understand the next steps for your journey.',
        ],
        outputs: [
          'A clear starting plan, an estimated surrogacy timeline, and guidance on what to prepare before moving forward.',
        ],
      },
      {
        id: 2,
        title: 'Step 2 — IVF Clinic Coordination | 2–3 Months',
        you: [
          'Connect your IVF clinic with our team, share medical updates, and confirm whether embryos are ready or still need to be created.',
        ],
        we: [
          'We coordinate with your clinic, help track important medical steps, and make sure your IVF plan aligns with the surrogacy timeline.',
        ],
        outputs: [
          'A clearer medical roadmap, clinic coordination support, and a better understanding of how IVF fits into the gestational surrogacy process.',
        ],
      },
      {
        id: 3,
        title: 'Step 3 — Surrogate Matching Process | Timeline Varies',
        you: [
          'Review surrogate preferences such as location, communication style, experience, timeline, and overall fit.',
        ],
        we: [
          'We help identify a qualified gestational surrogate, review matching details, coordinate introductions, and support both sides through the matching process.',
        ],
        outputs: [
          'A potential surrogate match who aligns with your goals, expectations, and medical journey.',
        ],
      },
      {
        id: 4,
        title: 'Step 4 — Medical Screening & Clearance | About 2 Months',
        you: [
          'Wait for the surrogate to complete clinic-required medical screening and provide any requested updates from your IVF clinic.',
        ],
        we: [
          'We help coordinate appointments, track screening progress, communicate with the clinic, and keep you updated on important milestones.',
        ],
        outputs: [
          'Medical clearance confirmation before moving into the legal stage of the surrogacy process.',
        ],
      },
      {
        id: 5,
        title: 'Step 5 — California Surrogacy Legal Process & Escrow | 1–1.5 Months',
        you: [
          'Work with your attorney to review the surrogacy agreement and complete required legal and financial steps.',
        ],
        we: [
          'We help coordinate the contract timeline, escrow setup, legal clearance process, and communication between key professionals.',
        ],
        outputs: [
          'A completed surrogacy agreement, escrow coordination, and legal clearance before embryo transfer.',
        ],
      },
      {
        id: 6,
        title: 'Step 6 — Embryo Transfer Preparation | 4–6 Weeks',
        you: [
          'Stay aligned with your clinic’s transfer plan and prepare for the next medical milestone.',
        ],
        we: [
          'We help coordinate the medication calendar, monitoring appointments, transfer schedule, and communication between your clinic and surrogate.',
        ],
        outputs: [
          'A confirmed embryo transfer plan and a clear understanding of what happens before transfer day.',
        ],
      },
      {
        id: 7,
        title: 'Step 7 — Pregnancy Test & Early Milestones | 10–14 Days After Transfer',
        you: [
          'Wait for pregnancy test results and follow early updates from the clinic.',
        ],
        we: [
          'We help track beta testing, early pregnancy monitoring, ultrasound milestones, and communication between all parties.',
        ],
        outputs: [
          'Pregnancy confirmation updates, early milestone guidance, and continued support as the journey moves into pregnancy care.',
        ],
      },
      {
        id: 8,
        title: 'Step 8 — Pregnancy Monitoring, Delivery & Parentage Support | About 9 Months',
        you: [
          'Prepare for pregnancy updates, delivery planning, newborn arrangements, and parentage-related steps with your legal and medical team.',
          'Prepare a hospital pre-registration and a birth-day plan.',
          'Book the hospital tour and set a newborn plan.',
          'Plan first-hours bonding for babies born through surrogacy.',
          'With your attorney: attorneys draft filings early, and many California cases use a pre-birth order. Attorneys finish filings and guide the birth certificate request.',
          'Store all legal papers and pediatric notes in one folder for travel.',
        ],
        we: [
          'We help coordinate pregnancy milestones, OB care updates, delivery planning, parentage support, and post-birth guidance.',
        ],
        outputs: [
          'Support through pregnancy, birth planning, delivery coordination, and the final steps of your surrogacy journey.',
        ],
      },
    ],
    guidesTitle: 'Helpful Guides for Intended Parents',
    helpfulGuides: [
      {
        icon: 'cost',
        title: 'Surrogacy Costs in California',
        body:
          'Understand the main expenses intended parents should plan for, including agency coordination, surrogate compensation, IVF, legal, escrow, and insurance.',
        cta: 'View Cost Guide',
        to: '/surrogacy-cost',
      },
      {
        icon: 'legal',
        title: 'California Surrogacy Legal Process',
        body:
          'Learn how contracts, independent legal counsel, escrow setup, legal clearance, and parentage orders fit into the surrogacy process.',
        cta: 'Read Legal Guide',
        to: '/surrogacy-protection-california',
      },
      {
        icon: 'timeline',
        title: 'Surrogacy Timeline Checklist',
        body:
          'See what happens from consultation and matching to embryo transfer, pregnancy, delivery, and post-birth support.',
        cta: 'Get the Checklist',
        to: '/be-parents',
      },
    ],
    changeTitle: 'What Can Change Your Surrogacy Timeline?',
    changeIntro:
      'Every surrogacy timeline is different. These key factors may affect how long the surrogacy process takes for intended parents.',
    changeCards: [
      {
        icon: 'people',
        title: 'Surrogate Matching Preferences',
        body:
          'Specific location/experience needs can extend matching time. Broader preferences often move faster.',
      },
      {
        icon: 'calendar',
        title: 'Medical Screening and Clinic Clearance',
        body:
          'A gestational surrogate must complete medical screening and clinic clearance before embryo transfer, which can affect how long surrogacy takes.',
      },
      {
        icon: 'legal',
        title: 'Surrogacy Legal Process and Escrow',
        body:
          'Contracts, escrow setup, and legal clearance are required before embryo transfer. This is a key step in the California surrogacy process.',
      },
    ],
    whyYundaTitle: 'Why Intended Parents Choose Yunda Surrogacy',
    whyIllustrationAlt: 'Six reasons intended parents choose Yunda Surrogacy.',
    whyYunda: [
      {
        title: 'End-to-End Surrogacy Coordination',
        body:
          'Yunda Surrogacy helps intended parents manage the full surrogacy process, including matching, clinic communication, legal steps, escrow, and pregnancy milestones.',
      },
      {
        title: 'Clear Surrogacy Timeline Guidance',
        body:
          'Every journey is different. We help you understand your surrogacy timeline, key milestones, possible delays, and what to expect from consultation to birth.',
      },
      {
        title: 'Surrogate Matching Support',
        body:
          'Finding the right gestational surrogate is one of the most important steps. Yunda Surrogacy helps guide the surrogate matching process based on fit, timing, and shared expectations.',
      },
      {
        title: 'California Surrogacy Process Experience',
        body:
          'Yunda Surrogacy supports intended parents through the California surrogacy process, including legal coordination, parentage planning, escrow setup, and professional guidance.',
      },
      {
        title: 'IVF and Embryo Transfer Coordination',
        body:
          'We help coordinate with your IVF clinic so medical screening, embryo transfer preparation, and important updates stay connected to your overall surrogacy timeline.',
      },
      {
        title: 'Warm, Responsive Support',
        body:
          'Surrogacy can feel complex, but you do not have to manage it alone. Our team provides clear communication and compassionate support throughout your journey.',
      },
    ],
    ctaBandTitle: 'You Don’t Have to Do This Alone',
    ctaBandBody:
      'We’ll guide you with clarity, conciseness, and expertise—so you can focus on the joy of building your family.',
    ctaBandPrimary: 'Start Your Surrogacy Process',
    ctaBandSecondary: 'Get a Free Timeline & Cost Estimate',
    faqTitle: 'California Surrogacy Process FAQ',
    faq: [
      {
        q: 'How does the surrogacy process work in California?',
        answer: [{ type: 'text', text: 'In California, the intended-parent process usually moves from consultation and embryo or donor planning through IVF-clinic coordination, surrogate screening and matching, independent legal review, insurance review, escrow planning, embryo transfer, pregnancy monitoring, delivery, and parentage coordination. The order and timing depend on clinic requirements, embryo status, screening, legal documents, insurance, travel, and case-specific factors.' }],
      },
      {
        q: 'How long does the surrogacy process take?',
        answer: [{ type: 'text', text: 'Most intended-parent journeys take about 12–16 months, including about nine months of pregnancy. Families with embryos can go straight to matching; families without them add about 2–3 months of IVF first. Clinic requirements, matching, screening, legal documents and insurance can all change the timing.' }],
      },
      {
        q: 'What is IVF surrogacy?',
        answer: [{ type: 'text', text: 'IVF surrogacy, also called gestational surrogacy, means an embryo is created through IVF and transferred to a gestational surrogate. The surrogate carries the pregnancy but is not genetically related to the baby.' }],
      },
      {
        q: 'What is a surrogate, and how is gestational surrogacy different from traditional surrogacy?',
        answer: [
          { type: 'text', text: 'A surrogate carries a pregnancy for intended parents. In gestational surrogacy, the path described on this page, an embryo created through IVF with the intended parents’ or donors’ eggs and sperm is transferred to the surrogate, who is not the genetic parent of the child. Traditional surrogacy does not use IVF and relies on the carrier’s own egg, so she is genetically related to the child; ASRM notes that this raises distinct legal and ethical questions. Read more in our ' },
          { type: 'link', text: 'traditional surrogacy guide', to: '/blog/What-Is-Traditional-Surrogacy--Understanding-How-It-Works-Today' },
          { type: 'text', text: '.' },
        ],
      },
      {
        q: 'How does IVF work with surrogacy?',
        answer: [
          { type: 'text', text: 'In a surrogacy journey, IVF creates or uses embryos before the surrogate completes a transfer cycle. The common sequence is embryo planning, surrogate screening, legal clearance, transfer, pregnancy test, heartbeat confirmation, and pregnancy monitoring. See the full ' },
          { type: 'link', text: 'surrogacy process', to: '/surrogacy-process' },
          { type: 'text', text: ' for the step-by-step view.' },
        ],
      },
      {
        q: 'Do intended parents need IVF for surrogacy?',
        answer: [{ type: 'text', text: 'For gestational surrogacy, intended parents need embryos for transfer. Those embryos may already exist, or they may be created through IVF using intended parent eggs, donor eggs, intended parent sperm, or donor sperm depending on the family-building plan.' }],
      },
      {
        q: 'How do you choose an IVF clinic for surrogacy?',
        answer: [
          { type: 'text', text: 'To choose an IVF clinic for surrogacy, compare lab quality, donor-egg options, PGT-A availability, communication style, international support, scheduling speed, and fee transparency. Surrogacy also requires a clinic that can coordinate clearly with the agency, legal team, and surrogate. Start with our ' },
          { type: 'link', text: 'partner IVF clinic list', to: '/partner-ivf-clinics' },
          { type: 'text', text: ' if you want vetted options.' },
        ],
      },
      {
        q: 'Who pays for what: IVF clinic vs agency vs legal/escrow?',
        answer: [{ type: 'text', text: 'The IVF clinic usually bills medical care, embryo creation, medications, testing, storage, and transfer. Agency fees cover coordination, matching, screening support, and case management. Legal and escrow costs cover contract coordination, parentage steps, organized payments, and payment documentation.' }],
      },
      {
        q: 'How much does IVF and surrogacy cost?',
        answer: [
          { type: 'text', text: 'IVF and surrogacy cost varies by clinic pathway, embryo status, surrogate compensation, legal work, insurance, and pregnancy-related scenarios. The clearest way to estimate is by buckets: IVF clinic fees, surrogacy program fees, legal and escrow, insurance, and case-dependent items. See our ' },
          { type: 'link', text: 'surrogacy cost breakdown', to: '/surrogacy-cost' },
          { type: 'text', text: ' to plan ranges clearly.' },
        ],
      },
      {
        q: 'Does insurance cover surrogacy?',
        answer: [
          { type: 'text', text: 'Insurance may cover parts of pregnancy-related medical care, but it usually does not cover agency fees, legal work, or all surrogacy-related costs. Coverage depends on the surrogate’s plan, exclusions, deductibles, and whether extra policies are needed. Review ' },
          { type: 'link', text: 'insurance planning guidance', to: '/surrogacy-protection-california' },
          { type: 'text', text: ' early.' },
        ],
      },
      {
        q: 'What does surrogacy insurance typically cover—and how much is surrogacy insurance?',
        answer: [
          { type: 'text', text: 'Surrogacy insurance planning usually reviews maternity coverage, exclusions, complications, claims support, life insurance, and newborn coverage timing. The cost depends on the surrogate’s existing policy, deductible, out-of-pocket maximum, exclusions, and whether a supplemental policy is required.' },
        ],
      },
      {
        q: 'What is escrow in surrogacy?',
        answer: [{ type: 'text', text: 'Escrow in surrogacy is a neutral account used to hold funds and release approved payments according to the agreement. It helps organize surrogate compensation, reimbursements, insurance premiums, and other approved expenses with clearer records and timing.' }],
      },
      {
        q: 'What legal steps are required under California surrogacy laws?',
        answer: [
          { type: 'text', text: 'In California surrogacy, the typical legal path includes independent legal counsel, a surrogacy agreement signed before embryo transfer, and parentage steps that help establish the intended parents as legal parents around birth. Learn more in ' },
          { type: 'link', text: 'California surrogacy legal guidance', to: '/surrogacy-protection-california' },
          { type: 'text', text: '.' },
        ],
      },
    ],
  },
  zh: {
    metaTitle: '加州代孕流程与时间线：准父母指南｜Yunda Surrogacy',
    metaDesc:
      '为准父母梳理代孕全流程：咨询、IVF 协调、匹配、体检、法律与托管、移植、早孕里程碑到孕期与分娩支持，并了解影响时间线的关键因素。',
    heroTitle: '加州代孕流程与时间线：准父母如何推进？',
    heroSubtitle:
      '从咨询与匹配代孕妈妈，到 IVF 协调、法律放行、胚胎移植、孕期监测与分娩，了解加州代孕如何一步步推进。',
    heroTrustBullets: [
      '从咨询到分娩的分步指引',
      '匹配、IVF、法律、托管与保险协调支持',
      '为准父母量身定制的时间线规划',
    ],
    heroTimelineItems: [
      { title: '咨询与规划', duration: '1–3 周' },
      { title: 'IVF 诊所协调', duration: '2–3 个月' },
      { title: '代孕妈妈匹配', duration: '时间因人而异' },
      { title: '医学筛查与合格', duration: '约 2 个月' },
      { title: '法律流程与托管', duration: '1–1.5 个月' },
      { title: '胚胎移植准备', duration: '4–6 周' },
      { title: '验孕与早孕里程碑', duration: '移植后 10–14 天' },
      { title: '孕期监测与分娩', duration: '约 9 个月' },
    ],
    ctaPrimary: '开启你的代孕之旅',
    ctaSecondary: '预约免费咨询',
    timelineLabel: '步骤',
    whatYouDoLabel: '你要做什么',
    whatWeDoLabel: 'Yunda Surrogacy 的工作',
    outputsLabel: '你将获得',
    timelineTitle: '8 步代孕时间线一览',
    stepsInfographicAlt: '从咨询到分娩的八个代孕步骤配图式总览。',
    timelineSteps: [
      { number: '1', title: '咨询与规划', duration: '1–3 周', accent: 'from-[#8abff2] to-[#6ca5df]' },
      { number: '2', title: 'IVF 诊所协调', duration: '2–3 个月', accent: 'from-[#96c38a] to-[#7ba86e]' },
      { number: '3', title: '代孕妈妈匹配', duration: '时间因人而异', accent: 'from-[#d9b167] to-[#c68d38]' },
      { number: '4', title: '医学筛查与合格', duration: '约 2 个月', accent: 'from-[#f0a39f] to-[#d77770]' },
      { number: '5', title: '加州代孕法律流程与托管', duration: '1–1.5 个月', accent: 'from-[#f4b0a1] to-[#d88877]' },
      { number: '6', title: '胚胎移植准备', duration: '4–6 周', accent: 'from-[#e8b8d8] to-[#c77aab]' },
      { number: '7', title: '验孕与早孕里程碑', duration: '移植后 10–14 天', accent: 'from-[#cbb7ef] to-[#a489d9]' },
      { number: '8', title: '孕期监测、分娩与亲子安排', duration: '约 9 个月', accent: 'from-[#9fd4cf] to-[#6fb3ad]' },
    ],
    stepsTitle: '代孕流程分步说明：从咨询到分娩',
    stepsIntro:
      '在加州，准父母代孕流程通常连接私密咨询、胚胎或供卵规划、IVF 诊所协调、代孕妈妈筛查与匹配、独立法律审阅、保险审查、托管规划、胚胎移植、孕期监测、分娩和亲权协调。Yunda Surrogacy 协助协调这些环节之间的沟通与个案管理。多数家庭整体周期约 12–16 个月，但节奏因家庭而异；诊所要求、胚胎状态、筛查、法律文件、保险、旅行、移植安排和孕期节点都可能改变顺序与时间。',
    steps: [
      {
        id: 1,
        title: '步骤 1 — 咨询与规划（1–3 周）',
        you: ['分享家庭计划目标、时间预期、生育背景，以及你已有的诊所或胚胎信息。'],
        we: ['说明代孕如何运作、评估你的情况、解答早期疑问，并帮助你了解后续步骤。'],
        outputs: ['清晰的起步计划、预估时间线，以及进入下一阶段前的准备指引。'],
      },
      {
        id: 2,
        title: '步骤 2 — IVF 诊所协调（2–3 个月）',
        you: ['将你的 IVF 诊所与团队对接，同步医疗进展，并确认胚胎是否已就绪或仍需建库。'],
        we: ['与诊所协调排期与信息，跟踪关键医疗节点，使 IVF 计划与代孕时间线一致。'],
        outputs: ['更清晰的医疗路线图、诊所协调支持，以及 IVF 在妊娠代孕中的角色说明。'],
      },
      {
        id: 3,
        title: '步骤 3 — 代孕妈妈匹配（时间因人而异）',
        you: ['梳理匹配偏好，例如地区、沟通方式、经验、时间与整体契合度。'],
        we: ['协助筛选合格妊娠代孕者、整理匹配资料、安排见面，并在匹配阶段提供支持。'],
        outputs: ['与目标与医疗路径更契合的潜在匹配对象。'],
      },
      {
        id: 4,
        title: '步骤 4 — 医学筛查与合格（约 2 个月）',
        you: ['等待代孕妈妈完成诊所要求的医学筛查，并按需提供你方 IVF 诊所的补充信息。'],
        we: ['协助预约与记录、跟踪筛查进度、与诊所沟通，并及时同步关键节点。'],
        outputs: ['在进入法律阶段前获得医学合格/放行确认。'],
      },
      {
        id: 5,
        title: '步骤 5 — 加州代孕法律流程与托管（1–1.5 个月）',
        you: ['在律师协助下审阅并签署代孕协议，完成所需的法律与资金安排。'],
        we: ['协调合同节奏、托管设立、法律放行流程，以及各专业人士之间的沟通。'],
        outputs: ['完成的代孕协议、托管安排，以及移植前的法律放行。'],
      },
      {
        id: 6,
        title: '步骤 6 — 胚胎移植准备（4–6 周）',
        you: ['与诊所移植计划保持一致，为下一医疗节点做好准备。'],
        we: ['协调用药方案、监测预约、移植日程，以及诊所与代孕妈妈之间的信息同步。'],
        outputs: ['确认的胚胎移植计划，以及对移植日前流程的清晰理解。'],
      },
      {
        id: 7,
        title: '步骤 7 — 验孕与早孕里程碑（移植后 10–14 天）',
        you: ['等待验孕结果，并关注诊所的早期更新。'],
        we: ['协助跟踪 β 血值、早孕监测、超声等里程碑，并协调各方沟通。'],
        outputs: ['妊娠确认相关更新、早期节点指引，以及进入孕期照护后的持续支持。'],
      },
      {
        id: 8,
        title: '步骤 8 — 孕期监测、分娩与亲子支持（约 9 个月）',
        you: [
          '为孕期更新、分娩计划、新生儿安排，以及与律师/医疗团队的亲子相关步骤做好准备。',
          '准备医院预登记与分娩计划。',
          '预约医院参观并制定新生儿计划。',
          '规划宝宝出生后初期陪伴。',
          '与律师配合：律师提前准备文件，许多加州案例采用产前裁定。律师完成文件并指导出生证明申请。',
          '整理法律与儿科文件，便于出行。',
        ],
        we: ['协助协调孕期节点、产科随访、分娩计划、亲子支持及产后指引。'],
        outputs: ['贯穿孕期与分娩的协调支持，以及旅程收尾阶段的专业协助。'],
      },
    ],
    guidesTitle: '对准父母有用的指南',
    helpfulGuides: [
      {
        icon: 'cost',
        title: '加州代孕费用',
        body: '了解准父母需规划的主要支出：机构协调、代孕妈妈补偿、IVF、法律、托管与保险等。',
        cta: '查看费用指南',
        to: '/surrogacy-cost',
      },
      {
        icon: 'legal',
        title: '加州代孕法律流程',
        body: '了解合同、独立法律顾问、托管、法律放行与亲子裁定在流程中的位置。',
        cta: '阅读法律指南',
        to: '/surrogacy-protection-california',
      },
      {
        icon: 'timeline',
        title: '代孕时间线清单',
        body: '从咨询与匹配到胚胎移植、孕期、分娩与产后支持，梳理关键节点。',
        cta: '获取清单',
        to: '/be-parents',
      },
    ],
    changeTitle: '哪些因素会影响你的代孕时间线？',
    changeIntro: '每段代孕旅程都不同。以下因素可能改变准父母完成流程所需的时间。',
    changeCards: [
      {
        icon: 'people',
        title: '匹配偏好',
        body: '地点与经验等要求越具体，匹配往往越久；适度放宽非核心条件通常更快。',
      },
      {
        icon: 'calendar',
        title: '医学筛查与诊所放行',
        body: '妊娠代孕妈妈须完成医学筛查与诊所放行后才能移植，这会直接影响整体时长。',
      },
      {
        icon: 'legal',
        title: '法律流程与托管',
        body: '合同、托管与法律放行是移植前的必要步骤，也是加州代孕流程中的关键环节。',
      },
    ],
    whyYundaTitle: '准父母为何选择 Yunda Surrogacy',
    whyIllustrationAlt: '准父母选择 Yunda Surrogacy 的六大理由示意。',
    whyYunda: [
      {
        title: '全流程协调',
        body: '从匹配、诊所沟通、法律与托管，到孕期里程碑，Yunda Surrogacy 协助准父母统筹整个代孕流程。',
      },
      {
        title: '清晰的时间线指引',
        body: '每段旅程不同。我们帮助你理解关键节点、可能的延误，以及从咨询到分娩的大致预期。',
      },
      {
        title: '匹配支持',
        body: '找到合适的妊娠代孕者至关重要。我们基于契合度、时间与共同预期协助推进匹配。',
      },
      {
        title: '加州代孕经验',
        body: '在加州代孕路径中，我们协助法律协调、亲子规划、托管安排与专业指引。',
      },
      {
        title: 'IVF 与移植协调',
        body: '与 IVF 诊所协同，使医学筛查、移植准备与重要更新始终对齐你的时间线。',
      },
      {
        title: '有温度的响应式支持',
        body: '代孕流程可能显得复杂，但你不必独自面对。我们提供清晰沟通与全程陪伴。',
      },
    ],
    ctaBandTitle: '你不必独自完成这一切',
    ctaBandBody: '我们以清晰、简洁与专业陪伴你，让你更专注于迎接新生命的喜悦。',
    ctaBandPrimary: '开始你的代孕流程',
    ctaBandSecondary: '获取免费时间线与费用估算',
    faqTitle: '常见问答',
    faq: [
      {
        q: '加州代孕流程如何运作？',
        answer: [{ type: 'text', text: '在加州，准父母流程通常从咨询和胚胎或供卵规划开始，依次衔接 IVF 诊所协调、代孕妈妈筛查与匹配、独立法律审阅、保险审查、托管规划、胚胎移植、孕期监测、分娩和亲权协调。具体顺序和时间取决于诊所要求、胚胎状态、筛查、法律文件、保险、旅行与个案因素。' }],
      },
      {
        q: '代孕流程需要多久？',
        answer: [{ type: 'text', text: '多数准父母的旅程约 12–16 个月，其中孕期约 9 个月。已有胚胎的可以直接开始匹配；还没有胚胎的，要先加约 2–3 个月的 IVF。诊所要求、匹配、筛查、法律文件和保险都可能改变时间。' }],
      },
      {
        q: '什么是 IVF 代孕？',
        answer: [{ type: 'text', text: 'IVF 代孕，也叫妊娠代孕，指通过 IVF 创建胚胎并移植给妊娠代孕妈妈。代孕妈妈负责怀孕和分娩，但与宝宝没有遗传关系。' }],
      },
      {
        q: '什么是代孕妈妈？妊娠代孕和传统代孕有什么区别？',
        answer: [
          { type: 'text', text: '代孕妈妈为准父母孕育孩子。本页介绍的是妊娠代孕：用准父母或捐赠者的卵子和精子通过 IVF 建立胚胎，再移植给代孕妈妈，她不是孩子的遗传学母亲。传统代孕不经过 IVF，而是使用代孕者本人的卵子，因此她与孩子有遗传关系；ASRM 指出这会带来不同的法律和伦理问题。可继续阅读' },
          { type: 'link', text: '传统代孕说明', to: '/blog/What-Is-Traditional-Surrogacy--Understanding-How-It-Works-Today' },
          { type: 'text', text: '。' },
        ],
      },
      {
        q: 'IVF 在代孕中怎么运作？',
        answer: [
          { type: 'text', text: '代孕中的 IVF 会先创建或使用已有胚胎，然后由代孕妈妈完成移植周期。常见步骤包括胚胎规划、代孕妈妈筛查、法律放行、移植、验孕、心跳确认和孕期监测。查看 ' },
          { type: 'link', text: '代孕流程', to: '/surrogacy-process' },
          { type: 'text', text: ' 了解完整步骤。' },
        ],
      },
      {
        q: '做代孕一定要 IVF 吗？',
        answer: [{ type: 'text', text: '妊娠代孕需要胚胎才能移植。胚胎可以是已经创建好的，也可以通过 IVF 使用准父母卵子、供卵、准父母精子或供精创建，具体取决于家庭路径。' }],
      },
      {
        q: '如何选择代孕用的 IVF 诊所？',
        answer: [
          { type: 'text', text: '选择代孕用 IVF 诊所时，应比较实验室质量、供卵选项、PGT-A、沟通方式、国际支持、排期速度和费用透明度。代孕还需要诊所能与机构、法律团队和代孕妈妈清晰协调。可先看我们的 ' },
          { type: 'link', text: '合作 IVF 诊所名单', to: '/partner-ivf-clinics' },
          { type: 'text', text: ' 获取 vetted 选项。' },
        ],
      },
      {
        q: 'IVF 诊所、机构、法律/托管谁承担哪些费用？',
        answer: [{ type: 'text', text: 'IVF 诊所通常收取胚胎创建、用药、检测、储存和移植等医疗费用；机构费覆盖协调、匹配、筛查支持和个案管理；法律和托管费用覆盖合同协调、亲权步骤、付款组织和记录。' }],
      },
      {
        q: 'IVF 与代孕要花多少钱？',
        answer: [
          { type: 'text', text: 'IVF 与代孕总费用会因诊所路径、胚胎状态、代孕妈妈补偿、法律、保险和孕期情况而变化。最清晰的估算方式是按模块拆分：IVF 诊所费、代孕项目费、法律与托管、保险和个案相关项目。查看 ' },
          { type: 'link', text: '代孕费用拆解', to: '/surrogacy-cost' },
          { type: 'text', text: ' 以便清晰规划区间。' },
        ],
      },
      {
        q: '保险会覆盖代孕吗？',
        answer: [
          { type: 'text', text: '保险可能覆盖部分孕期医疗，但通常不覆盖机构费、法律费或全部代孕相关费用。是否覆盖取决于代孕妈妈保单、排除条款、免赔额和是否需要额外保单。建议提前阅读 ' },
          { type: 'link', text: '保险规划指南', to: '/surrogacy-protection-california' },
          { type: 'text', text: '。' },
        ],
      },
      {
        q: '代孕保险一般覆盖什么？费用多少？',
        answer: [
          { type: 'text', text: '代孕保险规划通常审查孕产覆盖、排除条款、并发症、理赔支持、人寿保险和新生儿保障时间。费用取决于代孕妈妈现有保单、免赔额、自付上限、排除条款和是否需要补充保单。' },
        ],
      },
      {
        q: '代孕中的托管（Escrow）是什么？',
        answer: [{ type: 'text', text: '代孕托管是用于持有资金并按协议释放获批付款的中立账户。它帮助组织代孕补偿、报销、保险费和其他获批费用，并保留更清晰的付款记录和时间节点。' }],
      },
      {
        q: '加州代孕法律下需要哪些步骤？',
        answer: [
          { type: 'text', text: '加州代孕常见法律路径包括双方独立法律顾问、胚胎移植前签署代孕协议，以及通过亲权步骤帮助准父母在孩子出生前后确立法定父母身份。详见 ' },
          { type: 'link', text: '加州代孕法律指南', to: '/surrogacy-protection-california' },
          { type: 'text', text: '。' },
        ],
      },
    ],
  },
}

const t = computed(() => translations[locale.value as 'en' | 'zh'] || translations.en)
const heroTitle = computed(() => t.value.heroTitle)
const heroSubtitle = computed(() => t.value.heroSubtitle)
const heroTrustBullets = computed(() => t.value.heroTrustBullets)
const heroTimelineItems = computed(() => t.value.heroTimelineItems)
const ctaPrimary = computed(() => t.value.ctaPrimary)
const ctaSecondary = computed(() => t.value.ctaSecondary)
const whatYouDoLabel = computed(() => t.value.whatYouDoLabel)
const whatWeDoLabel = computed(() => t.value.whatWeDoLabel)
const outputsLabel = computed(() => t.value.outputsLabel)
const timelineTitle = computed(() => t.value.timelineTitle)
const timelineSteps = computed(() => t.value.timelineSteps)
const stepsInfographicAlt = computed(() => t.value.stepsInfographicAlt)
const stepDetails = computed(() =>
  t.value.steps.map((step) => {
    const { title, duration } = splitStepCardTitle(step.title)
    return { ...step, cardTitle: title, cardDuration: duration }
  }),
)
const stepsTitle = computed(() => t.value.stepsTitle)
const stepsIntro = computed(() => t.value.stepsIntro)

// 2026-12-12（第三轮第 7 项）：步骤进度轨高亮当前步骤——步骤卡经过视口中线时切换
const activeStep = ref(1)
let stepObserver: IntersectionObserver | null = null

onMounted(() => {
  if (!('IntersectionObserver' in window))
    return
  const stepEls = document.querySelectorAll<HTMLElement>('.pg-step[id^="step-"]')
  stepObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting)
        continue
      const stepId = Number(entry.target.id.replace('step-', ''))
      if (stepId)
        activeStep.value = stepId
    }
  }, { rootMargin: '-45% 0px -50% 0px' })
  stepEls.forEach(el => stepObserver?.observe(el))
})

onBeforeUnmount(() => {
  stepObserver?.disconnect()
  stepObserver = null
})
const guidesTitle = computed(() => t.value.guidesTitle)
const helpfulGuides = computed(() => t.value.helpfulGuides)
const changeTitle = computed(() => t.value.changeTitle)
const changeIntro = computed(() => t.value.changeIntro)
const changeCards = computed(() => t.value.changeCards)
const whyYundaTitle = computed(() => t.value.whyYundaTitle)
const whyIllustrationAlt = computed(() => t.value.whyIllustrationAlt)
const whyYundaCards = computed(() => t.value.whyYunda)
const ctaBandTitle = computed(() => t.value.ctaBandTitle)
const ctaBandBody = computed(() => t.value.ctaBandBody)
const ctaBandPrimary = computed(() => t.value.ctaBandPrimary)
const ctaBandSecondary = computed(() => t.value.ctaBandSecondary)
const faqTitle = computed(() => t.value.faqTitle)
const faqList = computed(() => t.value.faq)
/*
 * “要多久、去几次”的直接答案（2026-12-23，对应提示词 ZH-IP-04、EN-LI-04、EN-AG-08）。
 * 时长都取自本页已有的八个步骤，没有新增数字。
 */
const timeAnswer = computed(() => locale.value === 'zh'
  ? {
      eyebrow: '时间规划',
      title: '第一次去美国做代孕，大概要多久，要去几次？',
      answer: '多数准父母的旅程约 12–16 个月，其中孕期约 9 个月。起点影响最大：已有可用胚胎的，可以直接开始匹配；还没有胚胎的，要先加上约 2–3 个月的 IVF。匹配时间因人而异。',
      details: ['不需要一直待在美国。通常要安排赴美的有两个节点：在美国诊所取卵或取精、建立胚胎（如果选择在美国做），以及宝宝出生和办理证件。具体日期由诊所和律师确认。'],
      columns: ['你的起点', '先做什么', '规划时长'],
      rows: [
        ['已有冷冻胚胎', '诊所审核胚胎记录后就可以开始匹配', '匹配之后，筛查约 2 个月，法律与托管 1–1.5 个月，移植准备 4–6 周，孕期约 9 个月'],
        ['还没有胚胎', '先在诊所做 IVF', '同样的阶段，再加约 2–3 个月'],
        ['需要供卵或供精', '先选定捐赠者并完成筛查，再做 IVF', '同样的阶段，再加 IVF 和捐赠者的时间，由诊所或供卵项目确认'],
        ['移植没有成功，或需要重新匹配', '诊所重新安排周期，或重新开始匹配', '都会延长。签约前问清重新匹配和再次移植的条款'],
      ],
      footnote: '各阶段会重叠，不能简单相加。这些是规划参考，不是承诺。',
      linkLabel: '查看每个阶段的时间线说明',
    }
  : {
      eyebrow: 'Timing',
      title: 'How long does surrogacy take from start to birth?',
      answer: 'Most intended-parent journeys take about 12–16 months, and pregnancy accounts for about nine of them. Where you start matters most. If you already have usable embryos, you can go straight to matching. If you do not, add about 2–3 months of IVF first. Matching time varies from family to family.',
      details: ['If you live outside the U.S., you do not need to stay for the whole journey. Two points usually call for travel: creating embryos at a U.S. clinic, if you choose to do that here, and the birth with the paperwork that follows. Your clinic and attorney confirm the dates.'],
      columns: ['Where you start', 'What happens first', 'Planning time'],
      rows: [
        ['You have frozen embryos', 'The clinic reviews the embryo records, then matching can begin', 'After matching: about 2 months of screening, 1–1.5 months of legal and escrow work, 4–6 weeks of transfer preparation and about 9 months of pregnancy'],
        ['You need to create embryos', 'IVF at your clinic', 'The same stages, plus about 2–3 months'],
        ['You need donor eggs or sperm', 'Choose and screen a donor, then IVF', 'The same stages, plus IVF and the donor’s own timeline, which the clinic or donor program confirms'],
        ['A transfer does not work, or you need a rematch', 'The clinic plans another cycle, or matching starts again', 'Longer in both cases. Ask about rematch and repeat-transfer terms before you sign'],
      ],
      footnote: 'Stages overlap, so do not add them up as a fixed total. These are planning ranges, not promises.',
      linkLabel: 'Read the stage-by-stage timeline',
    })

const relatedPerformanceLinks = computed(() => [
  {
    to: '/blog/How-Long-Does-the-Surrogacy-Process-Take-From-Start-to-Finish',
    title: locale.value === 'zh' ? '代孕流程需要多久？' : 'How Long Does the Surrogacy Process Take?',
    description: locale.value === 'zh'
      ? '用时间线理解咨询、匹配、筛查、法律、移植和分娩阶段。'
      : 'A timeline-focused guide to consultation, matching, screening, legal, transfer, and delivery stages.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1770103968025-plr4cr.png',
    date: locale.value === 'zh' ? '2026年2月3日' : 'February 3, 2026',
  },
  {
    to: '/blog/Gestational-Surrogacy-Process-2025-Step-by-Step-Guide-with-Yunda',
    title: locale.value === 'zh' ? '妊娠代孕流程分步指南' : 'Gestational Surrogacy Process Step by Step',
    description: locale.value === 'zh'
      ? '适合继续了解妊娠代孕如何从计划推进到孕期支持。'
      : 'A useful next read for understanding how gestational surrogacy moves from planning to pregnancy support.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1761376774765-07bh52.jpg',
    date: locale.value === 'zh' ? '2025年10月25日' : 'October 25, 2025',
  },
  {
    to: '/blog/surrogacy-birth-plan',
    title: locale.value === 'zh' ? '代孕分娩计划：与医院确认的问题' : 'Surrogacy Birth Plan: Hospital Questions',
    description: locale.value === 'zh'
      ? '分娩前，代孕妈妈和准父母需要与医院确认的问题。'
      : 'Hospital questions for surrogates and intended parents to settle before delivery.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1794190269822-58vzc1.jpg',
    date: locale.value === 'zh' ? '2026年11月9日' : 'November 9, 2026',
  },
])
const pagePath = '/surrogacy-process'
const schemaTitle = computed(() => heroTitle.value.replace(/\s*\|\s*Yunda(?: Surrogacy)?\s*$/i, '').trim())
const schemaFaqs = computed(() =>
  faqList.value.map(item => ({
    question: item.q,
    answer: item.answer.map(segment => segment.text).join(''),
  })),
)
const schemaTimelineItems = computed(() =>
  timelineSteps.value.map((step, index) => ({
    position: index + 1,
    name: step.title,
    description: step.duration,
    url: pagePath,
  })),
)
const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: pagePath,
  name: schemaTitle.value,
  description: 'See how surrogacy works, step by step—the surrogacy procedure, criteria, matching, legal process and timeline. Basics on California surrogacy laws.',
  about: 'Gestational surrogacy process for intended parents',
  audience: 'Intended parents',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  dateModified: '2026-12-24',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  service: {
    name: 'Gestational Surrogacy Process Support for Intended Parents',
    serviceType: 'Gestational surrogacy agency coordination',
    audience: 'Intended parents',
    description: 'Support for intended parents through the gestational surrogacy process, including consultation, IVF clinic coordination, gestational carrier matching, medical screening, legal contract and escrow setup, embryo transfer preparation, and early pregnancy milestones.',
  },
  breadcrumbs: [
    { name: 'Home', url: '/' },
    { name: 'For Intended Parents', url: '/intended-parents' },
    { name: 'Surrogacy Process', url: pagePath },
  ],
  faqs: schemaFaqs.value,
  itemList: {
    name: '8-Step Surrogacy Timeline',
    description: stepsIntro.value,
    items: schemaTimelineItems.value,
  },
}))

useHead(() => ({
  title: t.value.metaTitle,
  meta: [{ name: 'description', content: t.value.metaDesc }],
}))

useHead(() => ({
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-surrogacy-process-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="bg-[var(--yunda-petal)] text-[var(--yunda-bark)]">
    <AppHeader />
    <!-- 2026-12-12：ipg-crumbs 让面包屑条融入页面（样式在 ip-guide.css），组件本身不改 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/intended-parents', label: locale === 'zh' ? '准父母' : 'For Intended Parents' },
        { label: locale === 'zh' ? '流程指南' : 'Process Guide' },
      ]"
    />

    <main class="ipg">
      <!-- 首屏（2026-12-11 改版）：深色整幅，清晰照片压在深色渐变下（文字在左）；图片盒子横跨整屏，所以 sizes 仍是 100vw -->
      <!-- 照片只做装饰（alt 为空），图片属性保持不变，scripts/verify-priority-images.cjs 会检查 -->
      <section class="ipg-band ipg-band--ink pg-hero">
        <div class="pg-hero__media" aria-hidden="true">
          <OptimizedPicture
            :src="PAGE_ASSETS.heroScene"
            :avif-src="avifSrc(PAGE_ASSETS.heroScene)"
            srcset="/images/pages/surrogacy-process/hero-480.jpg 480w, /images/pages/surrogacy-process/hero-768.jpg 768w, /images/pages/surrogacy-process/hero-1024.jpg 1024w"
            avif-srcset="/images/pages/surrogacy-process/hero-480.avif 480w, /images/pages/surrogacy-process/hero-768.avif 768w, /images/pages/surrogacy-process/hero.avif 1024w"
            alt=""
            :width="1024"
            :height="1536"
            sizes="100vw"
            picture-class="contents"
            loading="eager"
            fetchpriority="high"
          />
        </div>
        <div class="ipg-wrap pg-hero__inner">
          <div class="pg-hero__copy">
            <p class="ipg-eyebrow">
              {{ locale === 'zh' ? '流程指南' : 'Process Guide' }}
            </p>
            <h1 class="ipg-h1 pg-hero__title pg-phrase">
              {{ heroTitle }}
            </h1>
            <p class="ipg-lead pg-hero__lead">
              {{ heroSubtitle }}
            </p>
            <ul class="ipg-checklist pg-hero__checks">
              <li v-for="(bullet, bi) in heroTrustBullets" :key="bi">
                {{ bullet }}
              </li>
            </ul>
            <div class="ipg-btn-row pg-hero__actions">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ ctaPrimary }}
              </NuxtLink>
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--ghost">
                {{ ctaSecondary }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>

      <!-- 8 步一览：白色面板压在首屏下沿，每一步跳到下方对应步骤 -->
      <div class="ipg-wrap pg-glance-wrap">
        <div class="ipg-panel pg-glance">
          <h2 class="pg-glance__title">
            {{ timelineTitle }}
          </h2>
          <ol class="pg-glance__list">
            <li v-for="(row, ri) in heroTimelineItems" :key="ri" class="pg-glance__item">
              <a :href="`#step-${ri + 1}`" class="pg-glance__link">
                <span class="ipg-node pg-glance__node" aria-hidden="true">
                  {{ ri + 1 }}
                </span>
                <span class="pg-glance__name">
                  {{ row.title }}
                </span>
                <span class="pg-glance__dur">
                  {{ row.duration }}
                </span>
              </a>
            </li>
          </ol>
        </div>
      </div>

      <!-- 审阅说明细带：样式见 ip-guide.css 的 .ipg-trust；2026-12-12 加审阅人头像和简介链接 -->
      <div class="ipg-trust ipg-wrap">
        <SeoTrustNote
          :updated="locale === 'zh' ? '最后更新：2026年12月24日' : 'Last updated: December 24, 2026'"
          :reviewed-by="locale === 'zh' ? 'Kayla Luo（联合创始人兼首席运营官）审阅' : 'Reviewed by Kayla Luo, Co-Founder & COO'"
          reviewer-image="/images/pages/about/kayla-luo-avatar-96.jpg"
          reviewer-image-srcset="/images/pages/about/kayla-luo-avatar-96.jpg 1x, /images/pages/about/kayla-luo-avatar-192.jpg 2x"
          :reviewer-href="`${localePath('/about')}#kayla-luo`"
          :note="locale === 'zh' ? '本页说明准父母代孕流程和常见时间线。实际时间会因诊所安排、筛查、法律文件、保险、胚胎情况和个案因素而变化。' : 'This page explains the intended parent surrogacy process and typical timeline. Actual timing varies by clinic scheduling, screening, legal documents, insurance, embryo status, and case-specific factors.'"
          :sources="[
            { label: locale === 'zh' ? '代孕费用' : 'Surrogacy cost', href: localePath('/surrogacy-cost') },
            { label: locale === 'zh' ? '准父母申请' : 'Intended parent application', href: localePath('/be-parents') },
            { label: locale === 'zh' ? 'ASRM 妊娠载体指南' : 'ASRM gestational carrier guidance', href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/' },
            { label: locale === 'zh' ? 'ASRM 美国妊娠载体政策' : 'ASRM gestational carrier policy', href: 'https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/gestational-carrier-policy-in-the-united-states/' },
            { label: locale === 'zh' ? 'CDC ART 说明' : 'CDC ART overview', href: 'https://www.cdc.gov/art/about/index.html' },
            { label: locale === 'zh' ? '加州家庭法' : 'California Family Code', href: 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=FAM&division=12.&title=&part=7.&chapter=&article=' },
          ]"
        />
      </div>

      <!-- 直接回答：左侧眉标 + H2（吸附），右侧阅读栏 -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap">
          <div class="ipg-head pg-split">
            <div class="pg-split__head">
              <p class="ipg-eyebrow">
                {{ locale === 'zh' ? '流程重点' : 'Process overview' }}
              </p>
              <h2 class="ipg-h2 pg-split__title">
                {{ locale === 'zh' ? '代孕流程如何运作？' : 'How does the surrogacy process work?' }}
              </h2>
            </div>
            <div class="ipg-reading">
              <p class="ipg-lead">
                {{ locale === 'zh' ? '对准父母来说，代孕是如何运作的？妊娠代孕中，代孕妈妈承载通过 IVF 创建的胚胎，通常与宝宝没有遗传关系。准父母代孕流程通常从私密咨询和 IVF 规划开始，随后进入代孕妈妈匹配、医学与心理筛查、独立法律协议审阅、托管资金安排、胚胎移植准备、孕期监测、生产计划和亲权协调。孕达代孕负责协调准父母、代孕妈妈候选人、IVF 诊所、律师、保险审核、托管专业方和个案经理之间的沟通，让每个阶段的时间、文件和预期更清晰。时间线会因胚胎状态、诊所清关、法律审查、保险审查、匹配偏好、移植安排和孕期里程碑而变化。' : 'How does surrogacy work for intended parents? In gestational surrogacy, the surrogate carries an embryo created through IVF and is not genetically related to the baby. The surrogacy process usually starts with private consultation and IVF planning, then moves through surrogate matching, medical and psychological screening, independent legal agreement review, escrow funding, embryo transfer preparation, pregnancy monitoring, delivery planning, and parentage coordination. Yunda Surrogacy coordinates communication among intended parents, surrogate candidates, IVF clinics, attorneys, insurance reviewers, escrow professionals, and case managers so each stage has clearer timing, documents, and expectations. Timelines can change because embryo status, clinic clearance, legal review, insurance review, match preferences, transfer timing, and pregnancy milestones are case-specific. A responsible consultation should identify the family’s current stage, likely dependencies, and which licensed professionals need to confirm the next decision.' }}
              </p>
              <!-- 2026-12-10：给想成为代孕妈妈的读者一条去代孕妈妈流程页的入口（与 /journey 首屏的链接互为反向） -->
              <p class="ipg-body pg-answer__aside">
                {{ locale === 'zh' ? '想成为代孕妈妈？请看' : 'Thinking about carrying for a family? See' }}
                <NuxtLink :to="localePath('/journey')" class="ipg-inline-link">
                  {{ locale === 'zh' ? '代孕妈妈流程' : 'the surrogate process' }}</NuxtLink>{{ locale === 'zh' ? '。' : '.' }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 要多久、去几次（2026-12-23） -->
      <IpgAnswerBlock
        id="how-long"
        tone="sand"
        :eyebrow="timeAnswer.eyebrow"
        :title="timeAnswer.title"
        :answer="timeAnswer.answer"
        :details="timeAnswer.details"
        :columns="timeAnswer.columns"
        :rows="timeAnswer.rows"
        :footnote="timeAnswer.footnote"
        :link="{ label: timeAnswer.linkLabel, to: localePath('/blog/How-Long-Does-the-Surrogacy-Process-Take-From-Start-to-Finish') }"
      />

      <!-- 分步说明：竖向时间线；左栏镂空编号 + 时长 + 小插画，右栏 H3 与三栏（你要做什么 / Yunda Surrogacy 的工作 / 你将获得） -->
      <section class="ipg-band ipg-band--cream pg-steps-band">
        <!-- 2026-12-12（第三轮第 7 项）：桌面端（≥1360px）吸顶的步骤进度轨，只显示数字；读屏名称用已有的步骤标题 -->
        <nav class="pg-rail" :aria-label="stepsTitle">
          <ol class="pg-rail__list">
            <li v-for="step in stepDetails" :key="`rail-${step.id}`">
              <a
                :href="`#step-${step.id}`"
                class="pg-rail__link"
                :class="{ 'pg-rail__link--active': activeStep === step.id }"
                :aria-label="step.cardTitle"
                :aria-current="activeStep === step.id ? 'step' : undefined"
              >
                {{ step.id }}
              </a>
            </li>
          </ol>
        </nav>
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2 pg-phrase">
              {{ stepsTitle }}
            </h2>
            <p class="ipg-body">
              <span v-for="(part, index) in splitDurationEmphasis(stepsIntro)" :key="`steps2-intro-${index}`" :class="part.isEmphasis ? 'duration-emphasis' : ''">
                {{ part.text }}
              </span>
            </p>
          </div>
          <p class="sr-only">
            {{ stepsInfographicAlt }}
          </p>

          <ol class="pg-steps">
            <li v-for="step in stepDetails" :key="`step-row-${step.id}`" class="pg-steps__item">
              <article :id="`step-${step.id}`" class="pg-step">
                <div class="pg-step__rail">
                  <div class="pg-step__meta">
                    <span class="ipg-num" aria-hidden="true">
                      {{ pad(step.id) }}
                    </span>
                    <span v-if="step.cardDuration" class="ipg-chip">
                      {{ step.cardDuration }}
                    </span>
                  </div>
                  <div class="pg-step__art">
                    <OptimizedPicture
                      :src="stepIllustrationSrc(step.id)"
                      :avif-src="avifSrc(stepIllustrationSrc(step.id))"
                      :alt="`${stepsInfographicAlt} — ${step.cardTitle}`"
                      :width="1536"
                      :height="1024"
                      loading="lazy"
                      decoding="async"
                      picture-class="contents"
                    />
                  </div>
                </div>
                <div>
                  <h3 class="ipg-h3">
                    {{ step.cardTitle }}
                  </h3>
                  <div class="pg-step__cols">
                    <div class="pg-step__col pg-step__col--you">
                      <p class="ipg-label">
                        {{ whatYouDoLabel }}
                      </p>
                      <ul class="ipg-list ipg-body">
                        <li v-for="item in step.you" :key="item">
                          {{ item }}
                        </li>
                      </ul>
                    </div>
                    <div class="pg-step__col pg-step__col--we">
                      <p class="ipg-label">
                        {{ whatWeDoLabel }}
                      </p>
                      <ul class="ipg-list ipg-body">
                        <li v-for="item in step.we" :key="item">
                          {{ item }}
                        </li>
                      </ul>
                    </div>
                    <div class="pg-step__col pg-step__col--get">
                      <p class="ipg-label">
                        {{ outputsLabel }}
                      </p>
                      <ul class="ipg-list ipg-body">
                        <li v-for="item in step.outputs" :key="item">
                          {{ item }}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          </ol>
        </div>
      </section>

      <!-- 延伸指南：三张整卡可点的链接卡 -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2">
              {{ guidesTitle }}
            </h2>
            <p class="ipg-body">
              {{ locale === 'zh' ? '代孕流程中的费用、法律和时间线问题应一起规划。以下指南帮助准父母理解哪些决定会影响预算、文件、诊所安排和匹配节奏。' : 'Surrogacy cost, legal steps, and timeline questions should be planned together. These guides help intended parents understand which decisions affect budget, documents, clinic coordination, and matching pace.' }}
            </p>
          </div>
          <div class="pg-guides">
            <article v-for="card in helpfulGuides" :key="card.title" class="ipg-card ipg-card--hover pg-guide">
              <img
                :src="guideIconSrc(card.icon)"
                alt=""
                class="pg-guide__icon"
                width="72"
                height="72"
                loading="lazy"
                decoding="async"
              >
              <h3 class="ipg-h3 pg-guide__title">
                {{ card.title }}
              </h3>
              <p class="ipg-body pg-guide__body">
                {{ card.body }}
              </p>
              <NuxtLink :to="localePath(card.to)" class="ipg-link pg-guide__cta">
                {{ card.cta }}
              </NuxtLink>
            </article>
          </div>
        </div>
      </section>

      <!-- 影响时间线的因素：左侧标题吸附，右侧三条编号细线行 -->
      <section class="ipg-band ipg-band--sage">
        <div class="ipg-wrap">
          <div class="ipg-head pg-split">
            <div class="pg-split__head">
              <h2 class="ipg-h2">
                {{ changeTitle }}
              </h2>
              <p class="ipg-body pg-split__intro">
                {{ changeIntro }}
              </p>
            </div>
            <ul class="pg-factors">
              <li v-for="(card, ci) in changeCards" :key="card.title" class="pg-factor">
                <span class="ipg-num ipg-num--sm pg-factor__num" aria-hidden="true">
                  {{ pad(ci + 1) }}
                </span>
                <span class="pg-factor__badge">
                  <img
                    :src="changeIconSrc(card.icon)"
                    alt=""
                    class="pg-factor__icon"
                    width="56"
                    height="56"
                    loading="lazy"
                    decoding="async"
                  >
                </span>
                <div class="pg-factor__text">
                  <h3 class="ipg-h3">
                    {{ card.title }}
                  </h3>
                  <p class="ipg-body">
                    {{ card.body }}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 为何选择 Yunda Surrogacy：3 × 2 编号网格，细线分隔 -->
      <section class="ipg-band ipg-band--cream">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2">
              {{ whyYundaTitle }}
            </h2>
            <p class="ipg-body">
              {{ locale === 'zh' ? '孕达代孕通过匹配、IVF 协调、法律与托管时间线、保险审查和个案管理，把复杂流程拆成可执行步骤。' : 'Yunda Surrogacy turns a complex surrogacy process into coordinated steps across matching, IVF clinic communication, legal and escrow timing, insurance review, and case management.' }}
            </p>
          </div>
          <p class="sr-only">
            {{ whyIllustrationAlt }}
          </p>
          <ul class="pg-why">
            <li v-for="(card, wi) in whyYundaCards" :key="card.title" class="pg-why__item">
              <span class="ipg-num ipg-num--sm" aria-hidden="true">
                {{ pad(wi + 1) }}
              </span>
              <h3 class="ipg-h3 pg-why__title">
                {{ card.title }}
              </h3>
              <p class="ipg-body pg-why__body">
                {{ card.body }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- 信任证明带：四个数字 + 机构 logo（共用组件，2026-12-12） -->
      <IpgProofBand tone="paper" />

      <!-- 行动条：深色底，左文右图（cta.png 清晰显示，错位描边框，懒加载） -->
      <section class="ipg-band ipg-band--ink">
        <span class="ipg-rings pg-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap pg-cta__grid">
          <div>
            <h2 class="ipg-h2">
              {{ ctaBandTitle }}
            </h2>
            <p class="ipg-lead pg-cta__body">
              {{ ctaBandBody }}
            </p>
            <div class="ipg-btn-row pg-cta__actions">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ ctaBandPrimary }}
              </NuxtLink>
              <NuxtLink :to="localePath('/surrogacy-cost')" class="ipg-btn ipg-btn--ghost">
                {{ ctaBandSecondary }}
              </NuxtLink>
            </div>
          </div>
          <!-- cta.avif 在 Chrome 里整张透明（alpha 全为 0），旧版"照片发白"就是它造成的；重新导出前直接用 cta.png -->
          <div class="ipg-frame pg-cta__frame">
            <OptimizedPicture
              :src="PAGE_ASSETS.ctaBandPhoto"
              alt=""
              :width="2000"
              :height="921"
              picture-class="pg-cta__picture"
              img-class="ipg-photo"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <!-- 常见问答：左侧标题吸附，右侧原生 details（答案始终在服务端 HTML 里） -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap">
          <div class="ipg-head pg-split">
            <div class="pg-split__head">
              <h2 class="ipg-h2">
                {{ faqTitle }}
              </h2>
              <p class="ipg-body pg-split__intro">
                {{ locale === 'zh' ? '这些回答总结准父母关于 IVF、诊所选择、费用、保险、托管和加州法律步骤的常见问题。具体安排仍应结合诊所、律师和保险审查确认。' : 'These answers summarize common intended parent questions about IVF, clinic selection, cost, insurance, escrow, and California legal steps. Specific decisions should still be confirmed with clinic, legal, and insurance professionals.' }}
              </p>
            </div>
            <div class="pg-faq">
              <details v-for="(faq, index) in faqList" :key="faq.q" class="ipg-faq">
                <summary>
                  <span class="pg-faq__num" aria-hidden="true">
                    {{ pad(index + 1) }}
                  </span>
                  <span class="ipg-faq__q">
                    {{ faq.q }}
                  </span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <p class="ipg-faq__a ipg-body">
                  <template v-for="(seg, segIndex) in faq.answer" :key="`faq-${index}-seg-${segIndex}`">
                    <NuxtLink
                      v-if="seg.type === 'link'"
                      :to="localePath(seg.to || '/')"
                      class="ipg-inline-link"
                    >
                      {{ seg.text }}
                    </NuxtLink>
                    <template v-else>
                      {{ seg.text }}
                    </template>
                  </template>
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <!-- 2026-12-12：related-guides--editorial 换成新版卡片样式（样式在 ip-guide.css），组件本身不改 -->

      <RelatedGuides

        class="related-guides--editorial"
        :title="locale === 'zh' ? '继续了解代孕时间线与匹配准备' : 'Continue With Timeline and Matching Prep'"
        :intro="locale === 'zh' ? '了解完整流程后，建议继续确认每个阶段大概需要多久、匹配前要准备什么，以及什么时候适合预约咨询。' : 'After reviewing the full process, continue with timing, matching preparation, and what to organize before booking a consultation.'"
        :links="relatedPerformanceLinks"
      />
    </main>

    <AppFooter />
  </div>
</template>

<style src="@/assets/css/ip-guide.css"></style>

<style scoped>
/*
 * 流程页专用样式（2026-12-11 改版）。共用版式来自 ip-guide.css（ipg-），这里只放本页的 pg- 类。
 * 对共用类的覆盖：.pg-split 把 .ipg-head 改成顶部对齐、去掉下边距；.pg-glance__node 取消 .ipg-node 的绝对定位。
 */
.ipg-h1,
.ipg-h2 {
  text-wrap: balance;
}

/* 中文标题只在标点处换行（避免"时间 / 线"这类拆词）；放不下时仍允许任意处换行，不会溢出 */
:lang(zh) .pg-phrase {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* ---------- 左栏标题吸附、右栏内容（直接回答 / 影响因素 / 常见问答） ---------- */
.pg-split {
  align-items: start;
  row-gap: 32px;
  margin-bottom: 0;
}

.pg-split__title {
  margin-top: 20px;
}

.pg-split__intro {
  margin-top: 20px;
}

@media (min-width: 1024px) {
  .pg-split__head {
    position: sticky;
    top: 140px;
  }
}

/* ---------- 首屏 ---------- */
.pg-hero {
  padding-block: 0;
}

/* 手机和平板：照片在上方整幅显示，向下渐隐进深色底，文字从渐隐处开始 */
.pg-hero__media {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 340px;
}

.pg-hero__media :deep(img) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 16%;
}

.pg-hero__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(42, 26, 16, 0.3) 0%,
    rgba(42, 26, 16, 0) 24%,
    rgba(42, 26, 16, 0.55) 62%,
    #2a1a10 92%
  );
}

.pg-hero__inner {
  position: relative;
  padding-top: 288px;
  padding-bottom: 140px;
}

.pg-hero__title {
  margin-top: 20px;
}

/* 中文 H1 手机端收到 31px，让"加州代孕流程与时间线："整段留在第一行 */
@media (max-width: 639px) {
  :lang(zh) .pg-hero__title {
    font-size: 31px;
  }
}

.pg-hero__lead {
  margin-top: 20px;
  color: rgba(250, 241, 224, 0.86);
}

.pg-hero__checks {
  margin-top: 26px;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(250, 241, 224, 0.9);
}

.pg-hero__actions {
  margin-top: 34px;
}

@media (min-width: 640px) {
  .pg-hero__media {
    height: 440px;
  }

  .pg-hero__inner {
    padding-top: 372px;
  }

  .pg-hero__copy {
    max-width: 620px;
  }
}

/*
 * 桌面：<img> 仍横跨整个首屏（sizes 写的 100vw 对应的就是这个盒子），
 * 用 contain + 右上对齐把整张竖幅照片（妈妈和新生儿）完整放在右侧，固定 1020px 高 = 680px 宽；
 * 照片左缘用遮罩渐隐进深色底，文字一侧再压一层深色渐变保证对比度。
 */
@media (min-width: 1024px) {
  .pg-hero__media {
    bottom: 0;
    height: auto;
  }

  .pg-hero__media :deep(img) {
    bottom: auto;
    height: 1020px;
    object-fit: contain;
    object-position: 100% 0;
    -webkit-mask-image: linear-gradient(90deg, transparent calc(100% - 680px), #000 calc(100% - 540px));
    mask-image: linear-gradient(90deg, transparent calc(100% - 680px), #000 calc(100% - 540px));
  }

  .pg-hero__media::after {
    background:
      linear-gradient(0deg, #2a1a10 0%, rgba(42, 26, 16, 0) 24%),
      linear-gradient(90deg, #2a1a10 0%, #2a1a10 calc(50% - 40px), rgba(42, 26, 16, 0) calc(50% + 80px));
  }

  /* 最小高度保证照片里的宝宝露在一览面板上方（中文标题短，首屏也不会变矮） */
  .pg-hero__inner {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 960px;
    padding-top: 104px;
    padding-bottom: 216px;
  }

  .pg-hero__copy {
    max-width: min(590px, calc(50vw - 60px));
  }

  .pg-hero__title,
  .pg-hero__lead {
    margin-top: 26px;
  }

  .pg-hero__checks {
    margin-top: 30px;
  }

  .pg-hero__actions {
    margin-top: 40px;
  }
}

/* ---------- 8 步一览面板 ---------- */
.pg-glance-wrap {
  position: relative;
  z-index: 2;
  margin-top: -76px;
}

.pg-glance {
  padding: 28px 22px 30px;
}

.pg-glance__title {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 600;
  line-height: 1.15;
  text-wrap: balance;
}

:lang(zh) .pg-glance__title {
  font-size: 22px;
  line-height: 1.4;
}

.pg-glance__list {
  display: grid;
  gap: 16px;
  margin-top: 24px;
}

.pg-glance__item {
  position: relative;
}

/* 手机：节点之间的竖向连接线 */
.pg-glance__item:not(:last-child)::before {
  content: '';
  position: absolute;
  top: 44px;
  bottom: -12px;
  left: 19.5px;
  width: 1px;
  background: var(--ipg-line-strong);
}

.pg-glance__link {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  column-gap: 16px;
  align-items: start;
  min-height: 44px;
  border-radius: 12px;
}

.pg-glance__node {
  position: static;
  grid-row: span 2;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.pg-glance__name {
  padding-top: 1px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
}

.pg-glance__dur {
  margin-top: 2px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--ipg-accent);
}

.pg-glance__link:hover .pg-glance__node {
  background: var(--ipg-maple-deep);
  border-color: var(--ipg-maple-deep);
  color: #fff;
}

.pg-glance__link:hover .pg-glance__name {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

/* 平板：4 × 2，横向连接线 */
@media (min-width: 640px) {
  .pg-glance {
    padding: 36px 36px 40px;
  }

  .pg-glance__list {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 0;
    row-gap: 32px;
    margin-top: 30px;
  }

  .pg-glance__link {
    grid-template-columns: minmax(0, 1fr);
    padding-right: 18px;
  }

  .pg-glance__node {
    grid-row: auto;
    margin-bottom: 14px;
  }

  .pg-glance__item:not(:last-child)::before {
    top: 20px;
    right: 12px;
    bottom: auto;
    left: 52px;
    width: auto;
    height: 1px;
  }

  .pg-glance__item:nth-child(4n)::before {
    display: none;
  }
}

@media (min-width: 1024px) {
  .pg-glance-wrap {
    margin-top: -136px;
  }
}

/* 宽屏：8 步一行 */
@media (min-width: 1120px) {
  .pg-glance {
    padding: 44px 40px 48px;
  }

  .pg-glance__link {
    padding-right: 12px;
  }

  .pg-glance__title {
    font-size: 32px;
  }

  :lang(zh) .pg-glance__title {
    font-size: 26px;
  }

  .pg-glance__list {
    grid-template-columns: repeat(8, minmax(0, 1fr));
    margin-top: 34px;
  }

  .pg-glance__item:nth-child(4n)::before {
    display: block;
  }

  .pg-glance__name {
    font-size: 15px;
  }

  .pg-glance__dur {
    font-size: 13.5px;
  }
}

/* ---------- 直接回答 ---------- */
.pg-answer__aside {
  margin-top: 32px;
  padding-top: 22px;
  border-top: 1px solid var(--ipg-line);
}

/* ---------- 分步时间线 ---------- */
.duration-emphasis {
  font-family: var(--font-display);
  font-size: 1.2em;
  font-weight: 600;
  line-height: 1;
  color: var(--ipg-accent);
  white-space: nowrap;
}

.pg-steps {
  position: relative;
  display: grid;
  gap: 56px;
  padding-left: 30px;
}

/* 贯穿八步的竖线 */
.pg-steps::before {
  content: '';
  position: absolute;
  top: 18px;
  bottom: 0;
  left: 5px;
  width: 1px;
  background: linear-gradient(var(--ipg-line-strong) 88%, transparent);
}

.pg-steps__item {
  position: relative;
}

/* 竖线上的节点，与编号对齐 */
.pg-steps__item::before {
  content: '';
  position: absolute;
  top: 14px;
  left: -30px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--ipg-maple);
  box-shadow: 0 0 0 6px var(--ipg-cream);
}

.pg-step {
  display: grid;
  gap: 22px;
}

.pg-step__rail {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.pg-step__meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.pg-step__art {
  flex: none;
  width: 148px;
  padding: 6px;
  border: 1px solid var(--ipg-line);
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 10px 24px rgba(42, 26, 16, 0.06);
}

.pg-step__art :deep(img) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 11px;
}

.pg-step__cols {
  display: grid;
  gap: 26px;
  margin-top: 20px;
}

.pg-step__col {
  border-top: 2px solid var(--pg-rule);
  padding-top: 16px;
}

.pg-step__col--you {
  --pg-rule: var(--ipg-bark);
}

.pg-step__col--we {
  --pg-rule: #8c875a;
}

.pg-step__col--get {
  --pg-rule: var(--ipg-maple);
}

.pg-step__col .ipg-label {
  margin-bottom: 12px;
}

/* 中文标签里的英文品牌名保持原样，不转大写 */
:lang(zh) .pg-step__col .ipg-label {
  text-transform: none;
}

@media (min-width: 900px) {
  .pg-step__cols {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
  }
}

@media (min-width: 1024px) {
  .pg-steps {
    gap: 72px;
    padding-left: 40px;
  }

  .pg-steps__item::before {
    top: 26px;
    left: -40px;
  }

  .pg-step {
    grid-template-columns: 196px minmax(0, 1fr);
    column-gap: 56px;
  }

  .pg-step__rail {
    flex-direction: column;
    justify-content: flex-start;
    gap: 22px;
  }

  .pg-step__art {
    width: 100%;
  }

  .pg-step__cols {
    margin-top: 24px;
    gap: 32px;
  }
}

/* ---------- 延伸指南卡片（整卡可点） ---------- */
.pg-guides {
  display: grid;
  gap: 20px;
}

.pg-guide {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 28px 26px 30px;
  background: #fff;
}

.pg-guide:focus-within {
  border-color: var(--ipg-maple);
}

.pg-guide__icon {
  width: 56px;
  height: 56px;
  object-fit: contain;
}

.pg-guide__title {
  margin-top: 22px;
}

.pg-guide__body {
  margin-top: 12px;
  margin-bottom: 26px;
}

.pg-guide__cta {
  margin-top: auto;
}

.pg-guide__cta::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 20px;
}

/* 平板：卡片单列，图标在左、文字在右，避免三栏过窄 */
@media (min-width: 640px) and (max-width: 1023px) {
  .pg-guide {
    display: grid;
    grid-template-columns: 56px minmax(0, 1fr);
    grid-template-areas:
      'icon title'
      'icon body'
      'icon cta';
    align-items: start;
    column-gap: 28px;
    padding: 30px 32px;
  }

  .pg-guide__icon {
    grid-area: icon;
  }

  .pg-guide__title {
    grid-area: title;
    margin-top: 0;
  }

  .pg-guide__body {
    grid-area: body;
    margin-bottom: 18px;
  }

  .pg-guide__cta {
    grid-area: cta;
    justify-self: start;
    margin-top: 0;
  }
}

@media (min-width: 1024px) {
  .pg-guides {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .pg-guide {
    padding: 36px 34px;
  }
}

/* ---------- 影响因素：编号细线行 ---------- */
.pg-factors {
  border-bottom: 1px solid var(--ipg-line-strong);
}

/* 手机：编号与图标同一行，正文占满整行 */
.pg-factor {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas:
    'num badge'
    'text text';
  align-items: center;
  column-gap: 14px;
  row-gap: 16px;
  padding-block: 28px;
  border-top: 1px solid var(--ipg-line-strong);
}

.pg-factor__num {
  grid-area: num;
}

.pg-factor__badge {
  grid-area: badge;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 8px 20px rgba(42, 26, 16, 0.06);
}

.pg-factor__icon {
  width: 30px;
  height: 30px;
  object-fit: contain;
}

.pg-factor__text {
  grid-area: text;
}

.pg-factor__text .ipg-body {
  margin-top: 10px;
}

@media (min-width: 640px) {
  .pg-factor {
    grid-template-columns: 72px minmax(0, 1fr) 64px;
    grid-template-areas: 'num text badge';
    align-items: start;
    column-gap: 28px;
    padding-block: 34px;
  }

  .pg-factor__badge {
    width: 64px;
    height: 64px;
  }

  .pg-factor__icon {
    width: 36px;
    height: 36px;
  }
}

/* ---------- 为何选择：3 × 2 编号网格 ---------- */
.pg-why {
  display: grid;
}

.pg-why__item {
  padding: 28px 0 34px;
  border-top: 1px solid var(--ipg-line-strong);
}

.pg-why__title {
  margin-top: 18px;
}

.pg-why__body {
  margin-top: 12px;
}

@media (min-width: 640px) {
  .pg-why {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 40px;
  }
}

@media (min-width: 1024px) {
  .pg-why {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 56px;
  }

  .pg-why__item {
    padding: 34px 0 44px;
  }
}

/* ---------- 行动条 ---------- */
.pg-cta__rings {
  top: 50%;
  left: -300px;
  transform: translateY(-50%);
}

.pg-cta__grid {
  position: relative;
  display: grid;
  gap: 48px;
  align-items: center;
}

.pg-cta__body {
  max-width: 32em;
  margin-top: 20px;
  color: rgba(250, 241, 224, 0.86);
}

.pg-cta__actions {
  margin-top: 32px;
}

.pg-cta__frame {
  margin: 0 16px 16px 0;
}

/* 2026-12-12（第三轮第 2 项）：按原图宽幅比例（2000 × 921）显示，母亲和宝宝的侧脸都完整，不再裁成 3:2 */
.pg-cta__picture {
  display: block;
  aspect-ratio: 2000 / 921;
}

.pg-cta__frame :deep(img) {
  object-position: 50% 50%;
}

/* ---------- 步骤进度轨（第三轮第 7 项）：桌面端 ≥1360px 显示在左侧留白里，随滚动吸顶 ---------- */
.pg-rail {
  display: none;
}

@media (min-width: 1360px) {
  .pg-steps-band {
    position: relative;
  }

  .pg-rail {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc((100% - 1240px) / 2 - 52px);
    display: block;
    width: 40px;
    padding-block: 88px;
  }

  .pg-rail__list {
    position: sticky;
    top: 168px;
    display: grid;
    justify-items: center;
    gap: 10px;
  }

  .pg-rail__list::before {
    content: '';
    position: absolute;
    top: 18px;
    bottom: 18px;
    left: 50%;
    width: 1px;
    background: var(--ipg-line-strong);
    transform: translateX(-50%);
  }

  .pg-rail__link {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: 1px solid var(--ipg-line-strong);
    border-radius: 50%;
    background: var(--ipg-paper);
    font-family: 'Cormorant', var(--font-display);
    font-size: 17px;
    font-weight: 600;
    line-height: 1;
    font-variant-numeric: lining-nums;
    color: rgba(60, 36, 21, 0.62);
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease,
      color 0.2s ease;
  }

  .pg-rail__link:hover {
    border-color: var(--ipg-maple);
    color: var(--ipg-accent);
  }

  .pg-rail__link--active {
    border-color: var(--ipg-maple-deep);
    background: var(--ipg-maple-deep);
    color: #fff;
  }

  .pg-rail__link--active:hover {
    color: #fff;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pg-rail__link {
    transition: none;
  }
}

/* 文字栏放宽到 6fr，两颗按钮在英文下也能并排 */
@media (min-width: 1024px) {
  .pg-cta__grid {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    column-gap: 56px;
  }
}

/* ---------- 常见问答 ---------- */
.pg-faq summary {
  gap: 16px;
}

.pg-faq__num {
  flex: none;
  width: 34px;
  padding-top: 3px;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-accent);
  font-variant-numeric: lining-nums tabular-nums;
}

.pg-faq .ipg-faq__q {
  flex: 1;
  min-width: 0;
}

@media (min-width: 640px) {
  .pg-faq .ipg-faq__a {
    padding-left: 50px;
  }
}

@media (min-width: 1024px) {
  .pg-faq__num {
    padding-top: 4px;
    font-size: 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pg-glance__node {
    transition: none;
  }
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import DisclosureGroup from '@/components/base/DisclosureGroup.vue'
import RelatedGuides from '@/components/base/RelatedGuides.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

const ASRM_URL = 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/'

/**
 * 改版说明与素材：`修改/2026-05-27/journey页面改版`（含 docx）。
 * 静态文件：`public/images/pages/journey/`。
 * 2026-12-12 版式改版后页面只用两类图：办公室实景（移到结尾行动条）和八步线稿（时间线节点）。
 * 不再使用：process-badge.png、gestational-surrogacy.png、traditional-surrogacy.png、dna-takeaway.png、support-1~4.png。
 */
const PAGE_ASSETS = {
  heroScene: '/images/pages/journey/hero.jpg',
  stepIllustrations: [
    // 透明底 160px，源：journey页面改版/第三屏/ (1)~(8).png
    '/images/pages/journey/step-01.png',
    '/images/pages/journey/step-02.png',
    '/images/pages/journey/step-03.png',
    '/images/pages/journey/step-04.png',
    '/images/pages/journey/step-05.png',
    '/images/pages/journey/step-06.png',
    '/images/pages/journey/step-07.png',
    '/images/pages/journey/step-08.png',
  ],
} as const

function stepIllustrationSrc(stepId: number) {
  return PAGE_ASSETS.stepIllustrations[stepId - 1] ?? PAGE_ASSETS.stepIllustrations[0]
}

function stepShortTitle(full: string) {
  return full.replace(/^Step\s+\d+\s*[—–-]\s*/i, '').replace(/^步骤\s*\d+\s*[—–-]\s*/, '').trim()
}

/** 编号补成两位（01–08），只用于装饰性数字 */
function pad(n: number) {
  return String(n).padStart(2, '0')
}

interface TextSeg {
  type: 'text' | 'link'
  text: string
  to?: string
}

interface StepDetail {
  id: number
  title: string
  you: TextSeg[]
  we: TextSeg[]
  outputs: TextSeg[]
  /** 2026-12-09：由 /surrogate-process 并入的阶段细项（可选） */
  details?: string[]
}

interface CompareCard {
  title: string
  bullets: string[]
}

interface SupportCard {
  title: string
  body: string
}

interface FaqItem {
  q: string
  a: string
}

interface LocaleBlock {
  seoTitle: string
  seoDescription: string
  heroTitle: string
  heroSubtitle: string
  primaryCta: string
  secondaryCta: string
  parentLinkPrefix: string
  parentLinkLabel: string
  heroImageAlt: string
  onPageItems: string[]
  processTitle: string
  processIntro: string
  processListLead: string
  processBullets: string[]
  stepsTitle: string
  stepsIntro: string
  stepsInfographicAlt: string
  stepAccordionLabel: string
  whatYouDoLabel: string
  whatWeDoLabel: string
  outputsLabel: string
  detailsLabel: string
  steps: StepDetail[]
  dnaTitle: string
  compareGestational: CompareCard
  compareTraditional: CompareCard
  dnaTakeawayLabel: string
  dnaTakeaway: string
  supportTitle: string
  supportCards: SupportCard[]
  communityCta: string
  communityNewTab: string
  faqTitle: string
  faqItems: FaqItem[]
  ctaTitle: string
  ctaBody: string
  ctaPrimary: string
  storyTitle: string
  storyIntro: string
  storyRules: string[]
  outcomeTitle: string
  outcomeIntro: string
  outcomeBullets: string[]
  boundaryTitle: string
  boundaryBody: string
}

const translations: Record<'en' | 'zh', LocaleBlock> = {
  en: {
    seoTitle: 'Surrogate Process Step by Step: Application to Birth | Yunda Surrogacy',
    seoDescription:
      'The surrogate process step by step, for women considering becoming a surrogate: application, screening, matching, embryo transfer, pregnancy and birth.',
    heroTitle: 'The Surrogate Process Step by Step: From Application to Birth',
    heroSubtitle:
      'See how the surrogate process works, from application and screening to matching, embryo transfer, pregnancy, delivery, and postpartum support.',
    primaryCta: 'Surrogate Application',
    secondaryCta: 'View Process Steps',
    parentLinkPrefix: 'Are you an intended parent? See the',
    parentLinkLabel: 'surrogacy process for intended parents',
    heroImageAlt: 'Yunda Surrogacy office lounge and client welcome area',
    onPageItems: [
      'How the journey begins and what happens first',
      'What to expect during screening and matching',
      'How transfer, pregnancy, and delivery are supported',
      'What postpartum care and follow-up can look like',
    ],
    processTitle: 'What Is the Surrogate Process?',
    processIntro:
      'The surrogate process usually includes consultation, medical and psychological screening, matching, independent legal review, insurance and escrow planning, embryo-transfer preparation, pregnancy coordination, delivery planning, and postpartum follow-up. Yunda Surrogacy provides education, bilingual communication, coordination, and case-management support. Fertility clinics, physicians, mental-health professionals, attorneys, insurance professionals, and escrow providers confirm decisions in their own fields, and each journey can vary.',
    processListLead: 'A typical surrogate process includes:',
    processBullets: [
      'Consultation, goals, and application review',
      'Embryo, donor, and IVF-clinic planning',
      'Records and medical, psychological, background, and insurance review',
      'Matching and expectation-setting',
      'Independent legal review, agreement, insurance, and escrow planning',
      'Embryo transfer, pregnancy, birth, and postpartum follow-up',
    ],
    stepsTitle: 'Surrogate Process Step by Step: 8 Key Stages',
    stepsIntro:
      'There are many steps between application and embryo transfer. Our goal is to ensure you understand what the process entails, and what you can expect during each milestone, as well as approximate timing. Most journeys run about 16–18 months from application to postpartum check-ins. Remember, the surrogate process is unique for everyone, so timing may not be exact for your journey.',
    stepsInfographicAlt: 'Eight illustrated stages of the surrogate journey',
    stepAccordionLabel: 'What happens in this step?',
    whatYouDoLabel: 'What You Do',
    whatWeDoLabel: 'What Yunda Surrogacy Does',
    outputsLabel: 'What You’ll Receive',
    detailsLabel: 'What This Stage Can Include',
    steps: [
      {
        id: 1,
        title: 'Step 1 — Consultation, Goals, and Application',
        you: [
          { type: 'text', text: 'Share your family-building goals, health background, pregnancy history, lifestyle, and reasons for becoming a surrogate (' },
          { type: 'link', text: 'start your application', to: '/be-surrogate?step=1' },
          { type: 'text', text: ').' },
        ],
        we: [
          { type: 'text', text: 'Our team reviews the information you share, answers early questions, and explains the next steps for the candidate process.' },
        ],
        outputs: [
          { type: 'text', text: 'An initial information review and clearer questions for the next stage. This does not guarantee acceptance.' },
        ],
      },
      {
        id: 2,
        title: 'Step 2 — Records and Professional Screening',
        you: [
          { type: 'text', text: 'Provide records and complete the medical, pregnancy history, psychological, background, insurance, and clinic-related ' },
          { type: 'link', text: 'screening', to: '/screening' },
          { type: 'text', text: ' steps.' },
        ],
        we: [
          { type: 'text', text: 'We help organize records, explain process requirements, and coordinate communication. The responsible clinic and professionals determine the required evaluation.' },
        ],
        outputs: [
          { type: 'text', text: 'A documented screening status and a list of open questions before matching.' },
        ],
        details: [
          'OB records review, infectious-disease panel, ultrasound.',
          'Mental health consult and lifestyle check.',
          'Insurance advisors review surrogate health insurance options.',
        ],
      },
      {
        id: 3,
        title: 'Step 3 — Matching and Expectation-Setting',
        you: [
          { type: 'text', text: 'Review potential intended parent matches and decide whether the connection feels comfortable and respectful.' },
        ],
        we: [
          { type: 'text', text: 'We coordinate introductions, support communication, and help both sides identify questions about expectations and fit.' },
        ],
        outputs: [
          { type: 'text', text: 'An opportunity to decide whether to continue with a potential match. A matching discussion does not guarantee a match or later outcome.' },
        ],
      },
      {
        id: 4,
        title: 'Step 4 — Legal, Insurance, and Escrow Planning',
        you: [
          { type: 'text', text: 'Review the agreement with an independent attorney, discuss coverage with an insurance professional, and confirm escrow arrangements with the relevant provider.' },
        ],
        we: [
          { type: 'text', text: 'We help coordinate the timeline and communication while the relevant legal, insurance, and escrow professionals explain and confirm their own decisions.' },
        ],
        outputs: [
          { type: 'text', text: 'Case-specific agreements, coverage information, and funding arrangements as confirmed by the responsible professionals before transfer.' },
        ],
        details: [
          'Decision authority for pregnancy care and delivery.',
          'Travel, bed rest, multiples, and C-section plans.',
          'Clear support for wellness and time off.',
        ],
      },
      {
        id: 5,
        title: 'Step 5 — Clinic and Embryo-Transfer Preparation',
        you: [
          { type: 'text', text: 'Follow your medication calendar, attend monitoring appointments, and complete clinic instructions before embryo transfer.' },
        ],
        we: [
          { type: 'text', text: 'We help keep the timeline organized and support communication with the ' },
          { type: 'link', text: 'fertility clinic', to: '/partner-ivf-clinics' },
          { type: 'text', text: ' and intended parents.' },
        ],
        outputs: [
          { type: 'text', text: 'The clinic’s preparation instructions and a coordinated schedule for the transfer stage.' },
        ],
      },
      {
        id: 6,
        title: 'Step 6 — Embryo Transfer and Pregnancy Confirmation',
        you: [
          { type: 'text', text: 'Attend the embryo transfer appointment and complete follow-up testing as instructed by the fertility clinic.' },
        ],
        we: [
          { type: 'text', text: 'We help coordinate updates and support communication through the transfer and follow-up process. The fertility clinic manages the medical procedure and testing.' },
        ],
        outputs: [
          { type: 'text', text: 'The treating clinic’s test results and next-step plan after transfer. A transfer does not guarantee pregnancy or birth.' },
        ],
        details: [
          'Lining review, embryo thaw or selection, and transfer.',
          'Clinics teach you to follow meds, rest, and scan on time.',
        ],
      },
      {
        id: 7,
        title: 'Step 7 — Pregnancy Monitoring and Birth Planning',
        you: [
          { type: 'text', text: 'Attend prenatal visits, ultrasounds, medical appointments, and regular check-ins throughout pregnancy.' },
        ],
        we: [
          { type: 'text', text: 'We help support communication with the intended parents, coordinate updates, and organize birth-planning conversations around medical guidance.' },
        ],
        outputs: [
          { type: 'text', text: 'A shared communication and birth-planning process that remains subject to clinical guidance and case-specific events.' },
        ],
        details: [
          'Heartbeat scan, NT scan, anatomy scan, growth scans as needed.',
          'Clear reminders for glucose tests, vaccines, and travel windows.',
          'Mental health check-ins and lactation support if desired.',
        ],
      },
      {
        id: 8,
        title: 'Step 8 — Birth, Parentage, Reconciliation, and Postpartum Support',
        you: [
          { type: 'text', text: 'Prepare for delivery, follow your medical provider’s guidance, and stay connected with the care team.' },
        ],
        we: [
          { type: 'text', text: 'We help coordinate communication between you, the intended parents, medical providers, and the hospital team, then support case follow-up after birth.' },
        ],
        outputs: [
          { type: 'text', text: 'Postpartum follow-up and administrative wrap-up. Medical care, parentage, and payment reconciliation remain with the relevant professionals and written agreements.' },
        ],
        details: [
          'Packing lists, room plans, and bonding steps.',
          'Nurses support skin-to-skin time and photos.',
          'The surrogacy steps cover privacy and respectful good-byes.',
          'Counselors offer a gentle close for the surrogate.',
        ],
      },
    ],
    dnaTitle: 'Does a Surrogate Share DNA With the Baby?',
    compareGestational: {
      title: 'Gestational Carrier',
      bullets: [
        'No genetic link to the baby',
        'Embryo created with intended parents’ (or donor’s)',
        'Most common type of surrogacy today',
      ],
    },
    compareTraditional: {
      title: 'Traditional Surrogate',
      bullets: [
        'Uses the surrogate’s own eggs',
        'Genetically related to the baby',
        'Less common today',
      ],
    },
    dnaTakeawayLabel: 'Key takeaway:',
    dnaTakeaway: 'Most modern journeys are gestational surrogacy: no genetic link from surrogate to baby.',
    supportTitle: 'Support Throughout the Surrogate Journey',
    supportCards: [
      {
        title: 'Clear Guidance',
        body: 'We help create clear, respectful communication between you and the intended parents.',
      },
      {
        title: 'Reimbursements & Allowances',
        body: 'You receive reimbursements for approved expenses and compensation as outlined in your legal agreement.',
      },
      {
        title: 'Postpartum Recovery',
        body: 'Your recovery matters. We provide resources and support as you heal and transition into the next chapter.',
      },
      {
        title: 'Your Well-Being Comes First',
        body: 'Physical, emotional, and mental well-being are always a priority at Yunda Surrogacy. A counselor teaches tools for boundaries, stress, and family talk.',
      },
    ],
    communityCta: 'Join Our Group',
    communityNewTab: '(opens in a new tab)',
    faqTitle: 'Frequently Asked Questions',
    faqItems: [
      {
        q: 'How does the surrogate process work?',
        a: 'The surrogate process works through a clear step-by-step journey. You apply, complete screening, match with intended parents, finish legal agreements, prepare for embryo transfer, carry the pregnancy, and receive support through birth and postpartum recovery. Yunda Surrogacy helps coordinate each stage so you know what comes next.',
      },
      {
        q: 'What is the process of being a surrogate?',
        a: 'The process of being a surrogate usually includes application, medical and psychological screening, matching, legal clearance, embryo transfer, surrogate pregnancy, delivery, and postpartum support. Each step helps protect your health, clarify expectations, and create a safer journey for you and the intended parents.',
      },
      {
        q: 'How does a surrogate get pregnant?',
        a: 'A surrogate becomes pregnant through embryo transfer at a fertility clinic. In gestational surrogacy, the embryo is created through IVF and transferred into the surrogate’s uterus. The fertility clinic manages the medical preparation, transfer procedure, and early pregnancy testing.',
      },
      {
        q: 'What happens during the surrogate pregnancy process?',
        a: 'During the surrogate pregnancy process, you attend prenatal appointments, ultrasounds, medical check-ins, and pregnancy milestone visits. Yunda Surrogacy helps support communication with the intended parents and coordinates important updates so the journey feels organized and supported.',
      },
      {
        q: 'What happens during surrogate labor and birth?',
        a: 'As delivery gets closer, Yunda Surrogacy helps coordinate the surrogate birth process with you, the intended parents, medical providers, and the hospital team. A birth plan helps everyone understand expectations for labor, delivery, and the first moments after birth.',
      },
      {
        q: 'How long does the surrogate process take?',
        a: 'The surrogate process timeline can vary based on screening, matching, legal clearance, clinic schedules, embryo transfer timing, and pregnancy. Most journeys run about 16–18 months from application to postpartum check-ins.',
      },
      {
        q: 'What support do surrogates receive?',
        a: 'Surrogates receive support with process guidance, clinic coordination, legal timing, appointment reminders, intended parent communication, pregnancy updates, birth planning, and postpartum follow-up. Yunda Surrogacy provides end-to-end surrogacy coordination so you do not have to manage the journey alone.',
      },
      {
        q: 'What is the next step after contacting a surrogacy agency?',
        a: 'After contacting a surrogacy agency, the next step is usually a conversation or application review. Yunda Surrogacy will learn more about your health history, pregnancy background, and goals, then explain the next candidate-process steps.',
      },
      {
        q: 'What does a surrogate do?',
        a: 'A surrogate carries a baby for intended parents who cannot carry a pregnancy. She follows medical advice, takes medications for IVF and surrogacy, and attends all key appointments. She does not use her own eggs in a gestational surrogacy program.',
      },
    ],
    ctaTitle: 'Ready to Take the First Step?',
    ctaBody: 'We’re here to guide you with care, clarity, and respect.',
    ctaPrimary: 'Apply to Become a Surrogate',
    storyTitle: 'How to Read Surrogacy Success Stories',
    storyIntro: 'An inspiring surrogacy success story can describe a family’s or surrogate’s experience. One personal story cannot predict another person’s medical result, timeline, cost, match, pregnancy, or birth.',
    storyRules: [
      'Publish only with written consent from each identifiable person.',
      'Confirm permission for names, photos, videos, quotes, and relationship details.',
      'Record the date and journey stage, and label real names, pseudonyms, or anonymization.',
      'Use only approved transcripts, interview notes, records, or client-approved summaries.',
      'Attribute medical, legal, insurance, financial, and professional statements to the responsible reviewer.',
      'State only an authorized outcome supported by records, and include a correction or removal contact.',
    ],
    outcomeTitle: 'What Does “Success” Mean?',
    outcomeIntro: '“Success” can describe different outcomes in a surrogacy context. Name the measure before discussing it.',
    outcomeBullets: [
      'Embryo implantation or transfer outcome',
      'A positive pregnancy test or a clinical pregnancy confirmed by ultrasound',
      'Live birth',
      'Completion of a legal milestone or parentage process',
      'Satisfaction with communication and coordination',
      'Any medical rate must identify its source, population, denominator, year, treatment type, and outcome.',
    ],
    boundaryTitle: 'Clear Professional Boundaries',
    boundaryBody: 'Yunda Surrogacy provides education, bilingual communication, coordination, and case-management support. Fertility clinics and physicians handle medical decisions, attorneys handle legal advice, insurance professionals explain coverage, and escrow providers handle funds. This page does not promise approval, a match, pregnancy, birth, compensation, a timeline, or a success rate.',
  },
  zh: {
    seoTitle: '代孕妈妈流程分步指南：从申请到分娩 | Yunda Surrogacy',
    seoDescription:
      '了解代孕妈妈旅程如何运作——从申请与筛查到匹配、胚胎移植、孕期、分娩与产后支持。',
    heroTitle: '代孕妈妈流程分步指南：从申请到分娩',
    heroSubtitle:
      '我们将说明代孕妈妈旅程如何运作——从申请与筛查到匹配、胚胎移植、孕期、分娩与产后支持。',
    primaryCta: '代孕申请',
    secondaryCta: '查看流程步骤',
    parentLinkPrefix: '如果您是准父母，',
    parentLinkLabel: '请看准父母的代孕流程',
    heroImageAlt: '孕达代孕办公室休息区与客户接待空间',
    onPageItems: [
      '旅程如何开始，以及第一步是什么',
      '筛查与匹配阶段通常会经历什么',
      '移植、孕期与分娩如何被支持',
      '产后支持与随访通常如何安排',
    ],
    processTitle: '什么是代孕妈妈流程？',
    processIntro:
      '代孕妈妈流程通常包括咨询、医学与心理筛查、匹配、独立法律审核、保险与托管规划、胚胎移植准备、孕期协调、分娩规划及产后跟进。Yunda Surrogacy 提供教育、双语沟通、协调与个案管理支持。生殖诊所、医生、心理健康专业人士、律师、保险专业人士和托管机构分别确认其专业领域内的决定，每段旅程也可能有所不同。',
    processListLead: '典型的代孕妈妈流程包括：',
    processBullets: [
      '咨询、目标与申请审核',
      '胚胎、供体与 IVF 诊所规划',
      '资料及医学、心理、背景与保险审核',
      '匹配与预期沟通',
      '独立法律审核、协议、保险与托管规划',
      '胚胎移植、孕期、分娩与产后跟进',
    ],
    stepsTitle: '代孕妈妈流程分步说明：8 个关键阶段',
    stepsIntro:
      '从申请到胚胎移植之间还有许多步骤。我们的目标是让你清楚了解流程内容、每个里程碑的预期，以及大致时间安排。从申请到产后回访通常约 16–18 个月。请记住，每位代孕妈妈的旅程都是独特的，具体时间可能因人而异。',
    stepsInfographicAlt: '代孕旅程八个阶段插画',
    stepAccordionLabel: '这一步会发生什么？',
    whatYouDoLabel: '你需要做什么',
    whatWeDoLabel: 'Yunda Surrogacy 会做什么',
    outputsLabel: '你将获得什么',
    detailsLabel: '这一阶段可能包括',
    steps: [
      {
        id: 1,
        title: '步骤 1 — 咨询、目标与申请',
        you: [
          { type: 'text', text: '分享你的家庭愿景、健康背景、妊娠史、生活方式以及成为代孕妈妈的动机（' },
          { type: 'link', text: '开始申请', to: '/be-surrogate?step=1' },
          { type: 'text', text: '）。' },
        ],
        we: [
          { type: 'text', text: '团队会审核你分享的信息、解答早期问题，并说明候选人流程的下一步。' },
        ],
        outputs: [
          { type: 'text', text: '初步信息审核和下一阶段需要确认的问题。这一步不代表一定会获批。' },
        ],
      },
      {
        id: 2,
        title: '步骤 2 — 资料与专业筛查',
        you: [
          { type: 'text', text: '提供资料，并完成医学、妊娠史、心理、背景、保险及诊所相关的' },
          { type: 'link', text: '筛查', to: '/screening' },
          { type: 'text', text: '步骤。' },
        ],
        we: [
          { type: 'text', text: '我们帮助整理资料、解释流程要求并协调沟通。具体评估由负责的诊所和专业人士确定。' },
        ],
        outputs: [
          { type: 'text', text: '进入匹配前的筛查状态记录和待确认问题清单。' },
        ],
        details: [
          '产科记录审核、传染病筛查与超声。',
          '心理咨询与生活方式评估。',
          '保险顾问评估代孕妈妈保险方案。',
        ],
      },
      {
        id: 3,
        title: '步骤 3 — 匹配与预期沟通',
        you: [
          { type: 'text', text: '了解潜在意向父母匹配方案，并判断彼此是否舒适、尊重且合拍。' },
        ],
        we: [
          { type: 'text', text: '我们协调介绍、支持沟通，并帮助双方确认彼此对预期与契合度的疑问。' },
        ],
        outputs: [
          { type: 'text', text: '你可以据此决定是否继续了解某个潜在匹配。沟通匹配不代表一定匹配或产生后续结果。' },
        ],
      },
      {
        id: 4,
        title: '步骤 4 — 法律、保险与托管规划',
        you: [
          { type: 'text', text: '在独立律师协助下审阅协议，与保险专业人士讨论保障，并向相关托管机构确认托管安排。' },
        ],
        we: [
          { type: 'text', text: '我们协助协调时间线并保持沟通清晰，具体法律、保险和托管决定由相关专业人士解释和确认。' },
        ],
        outputs: [
          { type: 'text', text: '在移植前，由相关专业人士确认的个案协议、保障信息和资金安排。' },
        ],
        details: [
          '妊娠与分娩的决策权。',
          '出行、卧床、多胎与剖宫产计划。',
          '健康支持与休息安排。',
        ],
      },
      {
        id: 5,
        title: '步骤 5 — 诊所与胚胎移植准备',
        you: [
          { type: 'text', text: '遵循用药计划、参加监测预约，并在移植前完成诊所要求。' },
        ],
        we: [
          { type: 'text', text: '我们协助保持时间线有序，并支持与' },
          { type: 'link', text: '生殖诊所', to: '/partner-ivf-clinics' },
          { type: 'text', text: '及意向父母的沟通。' },
        ],
        outputs: [
          { type: 'text', text: '由诊所提供的准备指导，以及移植阶段的协调时间安排。' },
        ],
      },
      {
        id: 6,
        title: '步骤 6 — 胚胎移植与妊娠确认',
        you: [
          { type: 'text', text: '参加胚胎移植预约，并按诊所指示完成后续检测。' },
        ],
        we: [
          { type: 'text', text: '我们协助协调更新并支持移植与随访期间的沟通。医疗程序与检测由生殖诊所负责。' },
        ],
        outputs: [
          { type: 'text', text: '由诊所提供的检测结果和移植后的下一步计划。移植不保证妊娠或分娩。' },
        ],
        details: [
          '内膜评估、胚胎解冻/选择与移植。',
          '诊所会指导代孕妈妈按时用药、休息与检查。',
        ],
      },
      {
        id: 7,
        title: '步骤 7 — 妊娠监测与分娩规划',
        you: [
          { type: 'text', text: '参加产检、超声、医疗预约，并在整个孕期保持定期沟通。' },
        ],
        we: [
          { type: 'text', text: '我们支持与意向父母的沟通、协调进展更新，并根据医疗指导组织分娩规划沟通。' },
        ],
        outputs: [
          { type: 'text', text: '一套共同的沟通与分娩规划流程，但仍须遵循医疗指导并根据个案情况调整。' },
        ],
        details: [
          '心跳、NT、结构超声与生长监测。',
          '提醒糖筛、疫苗与出行窗口期。',
          '心理关怀与泌乳支持（如需）。',
        ],
      },
      {
        id: 8,
        title: '步骤 8 — 分娩、亲子关系、结算与产后支持',
        you: [
          { type: 'text', text: '为分娩做准备，遵循医疗团队指导，并与照护团队保持联系。' },
        ],
        we: [
          { type: 'text', text: '我们协助协调你、意向父母、医疗团队与医院之间的沟通，并在分娩后支持个案跟进。' },
        ],
        outputs: [
          { type: 'text', text: '产后跟进和行政收尾。医疗照护、亲子关系和付款结算由相关专业人士及书面协议负责。' },
        ],
        details: [
          '行李清单、病房安排与亲密互动流程。',
          '护士协助肌肤接触与拍照。',
          '流程涵盖隐私与尊重的告别。',
          '咨询师为代孕妈妈提供情感收尾。',
        ],
      },
    ],
    dnaTitle: '代孕妈妈会与宝宝共享 DNA 吗？',
    compareGestational: {
      title: '妊娠代孕妈妈（Gestational Carrier）',
      bullets: [
        '与宝宝没有遗传关联',
        '胚胎由意向父母（或捐赠方）的卵子与精子形成',
        '当今最常见的代孕类型',
      ],
    },
    compareTraditional: {
      title: '传统代孕妈妈（Traditional Surrogate）',
      bullets: [
        '使用代孕妈妈自己的卵子',
        '与宝宝存在遗传关联',
        '如今较为少见',
      ],
    },
    dnaTakeawayLabel: '要点：',
    dnaTakeaway: '大多数现代旅程属于妊娠代孕：代孕妈妈与宝宝通常没有遗传关联。',
    supportTitle: '贯穿代孕旅程的支持',
    supportCards: [
      {
        title: '清晰指引',
        body: '我们帮助你与意向父母建立清晰、尊重的沟通方式。',
      },
      {
        title: '报销与补贴',
        body: '根据法律协议，你可获得获批费用的报销以及相应补偿安排。',
      },
      {
        title: '产后恢复',
        body: '你的恢复很重要。我们在你疗愈并进入下一阶段时提供资源与支持。',
      },
      {
        title: '你的身心健康优先',
        body: '在 Yunda Surrogacy，身体、情绪与心理健康始终是首要考量。咨询师会提供边界、压力与家庭沟通的工具。',
      },
    ],
    communityCta: '加入我们的社群',
    communityNewTab: '（在新标签页打开）',
    faqTitle: '常见问题',
    faqItems: [
      {
        q: '代孕妈妈流程是如何运作的？',
        a: '代孕妈妈流程是一条清晰的分步旅程：申请、完成筛查、与意向父母匹配、完成法律协议、准备胚胎移植、承载妊娠，并在分娩与产后恢复中获得支持。Yunda Surrogacy 协调每个阶段，让你清楚知道下一步是什么。',
      },
      {
        q: '成为代孕妈妈的流程是什么？',
        a: '成为代孕妈妈的流程通常包括申请、医学与心理筛查、匹配、法律合格、胚胎移植、代孕妊娠、分娩与产后支持。每一步都有助于保护你的健康、明确预期，并为你与意向父母创造更安全的旅程。',
      },
      {
        q: '代孕妈妈是如何怀孕的？',
        a: '代孕妈妈通过生殖诊所的胚胎移植怀孕。在妊娠代孕中，胚胎由 IVF 形成并移植到代孕妈妈子宫。诊所负责医学准备、移植程序及早期妊娠检测。',
      },
      {
        q: '代孕妊娠过程中会发生什么？',
        a: '在代孕妊娠过程中，你会参加产检、超声、医疗随访与里程碑检查。Yunda Surrogacy 支持你与意向父母的沟通，并协调重要进展，让旅程更有序、更被支持。',
      },
      {
        q: '代孕妈妈分娩过程中会发生什么？',
        a: '临近分娩时，Yunda Surrogacy 会协助协调你、意向父母、医疗团队与医院之间的分娩安排。分娩计划帮助所有人理解临产、分娩及产后最初阶段的预期。',
      },
      {
        q: '整个代孕妈妈流程需要多久？',
        a: '时间线会因筛查、匹配、法律合格、诊所排期、移植时机与妊娠而有所不同。从申请到产后回访通常约 16–18 个月。',
      },
      {
        q: '代孕妈妈会获得哪些支持？',
        a: '代孕妈妈会获得流程指引、诊所协调、法律时间线、预约提醒、与意向父母沟通、妊娠更新、分娩规划及产后随访等支持。Yunda Surrogacy 提供端到端协调，你无需独自应对整个旅程。',
      },
      {
        q: '联系代孕机构后的下一步是什么？',
        a: '联系代孕机构后，下一步通常是沟通或申请审核。Yunda Surrogacy 会了解你的健康史、妊娠背景与目标，并说明候选人流程的下一步。',
      },
      {
        q: '代孕妈妈需要做什么？',
        a: '代孕妈妈为无法自行怀孕的意向父母孕育孩子。她遵循医疗建议，进行 IVF 与代孕相关用药并参加关键就诊。在妊娠代孕中，她不使用自己的卵子。',
      },
    ],
    ctaTitle: '准备好迈出第一步了吗？',
    ctaBody: '我们以关怀、清晰与尊重，陪伴你开启这段旅程。',
    ctaPrimary: '申请成为代孕妈妈',
    storyTitle: '如何理解代孕成功故事？',
    storyIntro: '一段鼓舞人心的代孕成功故事可以介绍家庭或代孕妈妈的个人经历，但单个故事不能预测其他人的医疗结果、时间、费用、匹配、妊娠或分娩。',
    storyRules: [
      '只有在每位可识别当事人书面同意后才可发布。',
      '确认姓名、照片、视频、引语和关系细节分别获得使用许可。',
      '记录故事日期和所代表的旅程阶段，并标明真实姓名、化名或匿名化方式。',
      '只使用经批准的文字稿、访谈记录、资料或客户确认的摘要。',
      '医疗、法律、保险、财务及专业陈述应归属于相应的专业审核人。',
      '只陈述当事人授权且有记录支持的结果，并保留更正或撤下联系渠道。',
    ],
    outcomeTitle: '“成功”具体指什么？',
    outcomeIntro: '在代孕语境中，“成功”可能指不同结果，因此在讨论前需要先说明具体指标。',
    outcomeBullets: [
      '胚胎着床或移植结果',
      '阳性妊娠检测，或超声确认的临床妊娠',
      '活产',
      '完成法律里程碑或亲子关系程序',
      '对沟通与协调体验的满意度',
      '任何医疗比例都应注明来源、人群、分母、年份、治疗类型和结果定义。',
    ],
    boundaryTitle: '明确的专业边界',
    boundaryBody: 'Yunda Surrogacy 提供教育、双语沟通、协调与个案管理支持。生殖诊所和医生负责医疗决定，律师负责法律意见，保险专业人士解释保障，托管机构负责资金。此页面不承诺获批、匹配、妊娠、分娩、补偿、时间线或成功率。',
  },
}

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const c = computed(() => ((locale.value || '').startsWith('zh') ? translations.zh : translations.en))
const relatedGuides = computed(() => [
  {
    to: '/surrogate-requirements',
    title: locale.value === 'zh' ? '代孕妈妈资格要求' : 'Surrogate Requirements',
    description: locale.value === 'zh'
      ? '确认年龄、妊娠史、健康、生活方式和筛查基础要求。'
      : 'Confirm age, pregnancy history, health, lifestyle, and screening basics.',
    image: '/images/pages/surrogate-requirements/requirements-overview.jpg',
  },
  {
    to: '/surrogate-compensation',
    title: locale.value === 'zh' ? '补偿与福利' : 'Compensation & Benefits',
    description: locale.value === 'zh'
      ? '了解基础补偿、津贴、付款时间和孕期支持如何安排。'
      : 'Understand base compensation, allowances, payment timing, and support.',
    image: '/images/pages/benefit/hero.jpg',
  },
  {
    to: '/screening',
    title: locale.value === 'zh' ? '准备筛查流程' : 'Prepare for Screening',
    description: locale.value === 'zh'
      ? '了解医疗、心理、背景和病历审核如何衔接。'
      : 'Learn how medical, psychological, background, and records review fit together.',
    image: '/images/pages/screening/hero.jpg',
  },
  {
    to: '/be-parents',
    title: locale.value === 'zh' ? '准父母咨询' : 'Intended-Parent Consultation',
    description: locale.value === 'zh'
      ? '了解准父母如何提出问题并开始自己的咨询流程。'
      : 'See how intended parents can ask questions and begin a consultation.',
    image: '/images/pages/blog/fallback-hero.jpg',
  },
  // 2026-12-10：/surrogate-process 并入后带来「how to become a surrogate」类访客，结尾给两个申请指南入口
  {
    to: '/become-surrogate-california',
    title: locale.value === 'zh' ? '在加州成为代孕妈妈' : 'Become a Surrogate in California',
    description: locale.value === 'zh'
      ? '了解在加州成为代孕妈妈的要求、补偿与支持。'
      : 'See requirements, pay and support for becoming a surrogate in California.',
    image: '/images/pages/become-surrogate-california/hero.jpg',
  },
  {
    to: '/become-a-surrogate',
    title: locale.value === 'zh' ? '成为南加州代孕妈妈' : 'Become a Surrogate in Southern California',
    description: locale.value === 'zh'
      ? '面向洛杉矶、橙县、圣地亚哥和内陆帝国的本地指南。'
      : 'A local guide for Los Angeles, Orange County, San Diego and the Inland Empire.',
    image: '/images/pages/become-a-surrogate/hero.jpg',
    category: locale.value === 'zh' ? '南加州指南' : 'Southern California',
  },
])
const pagePath = '/journey'

/** 分步导语里的时长（16–18 months / 16–18 个月）单独拆出来做强调；文字和顺序不变 */
const stepsIntroParts = computed(() =>
  c.value.stepsIntro
    .split(/(\d+\s*[–-]\s*\d+\s*(?:months|个月))/)
    .map((text, index) => ({ text, emphasis: index % 2 === 1 }))
    .filter(part => part.text),
)

const schemaJourneySteps = computed(() =>
  c.value.steps.map(step => ({
    position: step.id,
    name: step.title.replace(/^Step\s+\d+\s*[—–-]\s*|^步骤\s*\d+\s*[—–-]\s*/, '').trim(),
    description: step.outputs.map(seg => seg.text).join(''),
    url: `${pagePath}#journey-step-${step.id}`,
  })),
)

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: pagePath,
  name: c.value.heroTitle,
  description: c.value.seoDescription,
  about: 'Gestational carrier journey and surrogate process',
  audience: 'Gestational carriers / surrogates',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  dateModified: '2026-12-10',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  service: {
    name: 'Gestational Carrier Journey Support',
    serviceType: 'Gestational carrier process coordination',
    areaServed: ['California', 'United States'],
    audience: 'Gestational carriers / surrogates',
    description: 'Support for gestational carriers through application, screening, matching, legal contract review, embryo transfer, pregnancy care, delivery coordination, and postpartum follow-up.',
  },
  breadcrumbs: [
    { name: 'Home', url: '/' },
    { name: 'For Surrogates', url: '/surrogates' },
    { name: 'Surrogate Process', url: pagePath },
  ],
  faqs: c.value.faqItems.map(item => ({
    question: item.q,
    answer: item.a,
  })),
  itemList: {
    name: '8-Step Surrogate Journey',
    description: c.value.stepsIntro,
    items: schemaJourneySteps.value,
  },
}))

useHead(() => ({
  title: c.value.seoTitle,
  meta: [{ name: 'description', content: c.value.seoDescription }],
}))

useHead(() => ({
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-journey-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="bg-[var(--yunda-petal)] text-[var(--yunda-bark)]">
    <AppHeader />
    <!-- ipg-crumbs 让面包屑条和版心对齐（样式在 ip-guide.css），组件和条目不变 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈' : 'For Surrogates' },
        { label: locale === 'zh' ? '代孕妈妈流程' : 'Surrogate Process' },
      ]"
    />
    <main class="ipg">
      <!-- 首屏（2026-12-12 改版）：深色整幅；左边标题、导语、四条要点和按钮，右边浅色面板列出八步，点一下跳到对应步骤 -->
      <!-- 首屏不再放图片，所以本页没有需要高优先级加载的图；办公室实景移到结尾行动条（懒加载） -->
      <section class="ipg-band ipg-band--ink jr-hero">
        <span class="ipg-rings jr-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap jr-hero__grid">
          <div class="jr-hero__copy">
            <p class="ipg-eyebrow">
              {{ locale === 'zh' ? '代孕妈妈' : 'For Surrogates' }}
            </p>
            <h1 class="ipg-h1 jr-hero__title jr-phrase">
              {{ c.heroTitle }}
            </h1>
            <p class="ipg-lead jr-hero__lead">
              {{ c.heroSubtitle }}
            </p>
            <ul class="ipg-checklist jr-hero__checks">
              <li v-for="(item, index) in c.onPageItems" :key="`journey-onpage-${index}`">
                {{ item }}
              </li>
            </ul>
            <div class="ipg-btn-row jr-hero__actions">
              <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                {{ c.primaryCta }}
              </NuxtLink>
              <a href="#journey-step-1" class="ipg-btn ipg-btn--ghost">
                {{ c.secondaryCta }}
              </a>
            </div>
            <!-- 2026-12-09：/surrogate-process 并入后，泛指「surrogacy process」的访客里有准父母，给一条去准父母流程页的入口 -->
            <p class="jr-hero__parents">
              {{ c.parentLinkPrefix }}
              <NuxtLink :to="localePath('/surrogacy-process')" class="ipg-inline-link">
                {{ c.parentLinkLabel }}
              </NuxtLink>
            </p>
          </div>

          <!-- 八步一览：标题沿用面包屑里的「代孕妈妈流程」，步骤名取自下方 steps 数据 -->
          <nav class="ipg-panel jr-route" :aria-label="c.stepsTitle">
            <p class="ipg-eyebrow">
              {{ locale === 'zh' ? '代孕妈妈流程' : 'Surrogate Process' }}
            </p>
            <ol class="jr-route__list">
              <li v-for="step in c.steps" :key="`journey-route-${step.id}`" class="jr-route__item">
                <a :href="`#step-${step.id}`" class="jr-route__link">
                  <span class="jr-route__num" aria-hidden="true">
                    {{ step.id }}
                  </span>
                  <span class="jr-route__name">
                    {{ stepShortTitle(step.title) }}
                  </span>
                </a>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <!-- 审阅说明细带：样式见 ip-guide.css 的 .ipg-trust，组件参数不变 -->
      <div class="ipg-trust ipg-wrap">
        <SeoTrustNote
          :updated="locale === 'zh' ? '最后更新：2026年12月10日' : 'Last updated: December 10, 2026'"
          :reviewed-by="locale === 'zh' ? 'Kayla Luo（北美区副总裁）审阅' : 'Reviewed by Kayla Luo, Vice President, North America'"
          :note="locale === 'zh' ? '本页说明代孕妈妈从申请到分娩及产后跟进的流程。实际步骤和时间会因诊所安排、筛查结果、独立法律审阅、保险和个案因素而变化。提交申请或完成初步审核不代表一定获得通过。' : 'This page explains the surrogate process from application to birth and postpartum follow-up. Actual steps and timing vary with clinic scheduling, screening results, independent legal review, insurance, and case-specific factors. An application or initial review does not guarantee acceptance.'"
          :sources="[
            { label: locale === 'zh' ? '代孕妈妈资格要求' : 'Surrogate requirements', href: localePath('/surrogate-requirements') },
            { label: locale === 'zh' ? '代孕妈妈补偿' : 'Surrogate compensation', href: localePath('/surrogate-compensation') },
            { label: locale === 'zh' ? '筛查指南' : 'Screening guide', href: localePath('/screening') },
            { label: locale === 'zh' ? 'ASRM 妊娠载体指南' : 'ASRM gestational carrier guidance', href: ASRM_URL },
          ]"
        />
      </div>

      <!-- 快速答案：左边 H2 + 大号导语（阅读栏），右边「典型流程包括」清单；手机上清单排在导语下面 -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap jr-answer">
          <div class="jr-answer__main">
            <h2 class="ipg-h2 jr-phrase">
              {{ c.processTitle }}
            </h2>
            <p class="jr-answer__lead">
              <span class="jr-answer__tag">{{ locale === 'zh' ? '快速答案：' : 'Quick answer: ' }}</span>
              {{ c.processIntro }}
            </p>
          </div>
          <div class="jr-answer__aside">
            <p class="jr-answer__lede">
              {{ c.processListLead }}
            </p>
            <ul class="ipg-checklist jr-answer__list">
              <li v-for="(item, index) in c.processBullets" :key="`process-bullet-${index}`">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 八个步骤：竖向时间线，每一步的说明直接展开（不再用 details 折叠） -->
      <!-- li 的 id 是 step-N（首屏一览跳转用）；里面 article 保留 journey-step-N，JSON-LD 的 ItemList 和首屏第二个按钮仍指向它 -->
      <section class="ipg-band ipg-band--cream">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2 jr-phrase">
              {{ c.stepsTitle }}
            </h2>
            <p class="ipg-body">
              <template v-for="(part, index) in stepsIntroParts" :key="`steps-intro-${index}`">
                <span v-if="part.emphasis" class="jr-duration">{{ part.text }}</span>
                <template v-else>
                  {{ part.text }}
                </template>
              </template>
            </p>
          </div>
          <p class="sr-only">
            {{ c.stepsInfographicAlt }}
          </p>

          <ol class="jr-steps">
            <li
              v-for="step in c.steps"
              :id="`step-${step.id}`"
              :key="`journey-step-${step.id}`"
              class="jr-step"
            >
              <article :id="`journey-step-${step.id}`" class="jr-step__grid">
                <div class="jr-step__head">
                  <span class="ipg-num jr-step__num" aria-hidden="true">
                    {{ pad(step.id) }}
                  </span>
                  <h3 class="ipg-h3 jr-step__title">
                    {{ stepShortTitle(step.title) }}
                  </h3>
                  <span class="jr-step__icon">
                    <img
                      :src="stepIllustrationSrc(step.id)"
                      :alt="`${c.stepsInfographicAlt} — ${stepShortTitle(step.title)}`"
                      width="88"
                      height="88"
                      loading="lazy"
                      decoding="async"
                    >
                  </span>
                </div>
                <div class="jr-step__body">
                  <p class="jr-step__q">
                    {{ c.stepAccordionLabel }}
                  </p>
                  <dl class="jr-step__rows">
                    <div
                      v-for="row in ([
                        { key: 'you', label: c.whatYouDoLabel, segments: step.you },
                        { key: 'we', label: c.whatWeDoLabel, segments: step.we },
                        { key: 'out', label: c.outputsLabel, segments: step.outputs },
                      ] as const)"
                      :key="`${step.id}-detail-${row.key}`"
                      class="jr-step__row"
                    >
                      <dt class="jr-step__term">
                        {{ row.label }}
                      </dt>
                      <dd class="ipg-body jr-step__desc">
                        <template v-for="(seg, segIndex) in row.segments" :key="`${step.id}-${row.key}-${segIndex}`">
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
                      </dd>
                    </div>
                    <div v-if="step.details?.length" class="jr-step__row">
                      <dt class="jr-step__term">
                        {{ c.detailsLabel }}
                      </dt>
                      <dd class="jr-step__desc">
                        <ul class="ipg-list ipg-body">
                          <li v-for="(detail, detailIndex) in step.details" :key="`${step.id}-include-${detailIndex}`">
                            {{ detail }}
                          </li>
                        </ul>
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            </li>
          </ol>

          <!-- 页面中段再给一次主行动：沿用结尾行动条的文案和按钮（同一个去向） -->
          <div class="ipg-panel jr-apply">
            <p class="jr-apply__text">
              {{ c.ctaBody }}
            </p>
            <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
              {{ c.ctaPrimary }}
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- DNA：左边问题 + 要点（先给答案），右边白色面板里两栏对照，中间细线和 VS -->
      <section class="ipg-band ipg-band--sky">
        <div class="ipg-wrap jr-dna">
          <div class="jr-dna__head">
            <h2 class="ipg-h2 jr-phrase">
              {{ c.dnaTitle }}
            </h2>
            <p class="ipg-callout jr-dna__takeaway">
              <span class="jr-dna__label">{{ c.dnaTakeawayLabel }}</span>
              {{ c.dnaTakeaway }}
            </p>
          </div>
          <div class="ipg-panel jr-dna__compare">
            <template v-for="(card, cardIndex) in [c.compareGestational, c.compareTraditional]" :key="card.title">
              <span v-if="cardIndex === 1" class="jr-dna__vs" aria-hidden="true">
                <span>VS</span>
              </span>
              <article class="jr-dna__col">
                <h3 class="ipg-h3">
                  {{ card.title }}
                </h3>
                <ul class="ipg-body jr-dna__list">
                  <li v-for="(bullet, bi) in card.bullets" :key="`${card.title}-${bi}`">
                    {{ bullet }}
                  </li>
                </ul>
              </article>
            </template>
          </div>
        </div>
      </section>

      <!-- 支持：四条编号内容，2 × 2 细线网格（手机单列） -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap">
          <h2 class="ipg-h2 jr-support__title">
            {{ c.supportTitle }}
          </h2>
          <ul class="jr-support">
            <li v-for="(card, index) in c.supportCards" :key="card.title" class="jr-support__item">
              <span class="ipg-num ipg-num--sm jr-support__num" aria-hidden="true">
                {{ pad(index + 1) }}
              </span>
              <div>
                <h3 class="ipg-h3">
                  {{ card.title }}
                </h3>
                <p class="ipg-body jr-support__body">
                  {{ card.body }}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <!-- 成功故事的读法、「成功」的含义、专业边界：一个色带里的两栏阅读版式，下面是边界说明 -->
      <div class="ipg-band ipg-band--sage">
        <div class="ipg-wrap">
          <div class="jr-notes">
            <section class="jr-note" aria-labelledby="journey-story-title">
              <h2 id="journey-story-title" class="ipg-h2 jr-note__title jr-phrase">
                {{ c.storyTitle }}
              </h2>
              <p class="ipg-body jr-note__intro">
                {{ c.storyIntro }}
              </p>
              <ol class="ipg-body jr-note__ol">
                <li v-for="(item, index) in c.storyRules" :key="`journey-story-rule-${index}`">
                  {{ item }}
                </li>
              </ol>
            </section>
            <section class="jr-note" aria-labelledby="journey-outcome-title">
              <h2 id="journey-outcome-title" class="ipg-h2 jr-note__title jr-phrase">
                {{ c.outcomeTitle }}
              </h2>
              <p class="ipg-body jr-note__intro">
                {{ c.outcomeIntro }}
              </p>
              <ul class="ipg-list ipg-body jr-note__ul">
                <li v-for="(item, index) in c.outcomeBullets" :key="`journey-outcome-${index}`">
                  {{ item }}
                </li>
              </ul>
            </section>
          </div>
          <div class="ipg-callout jr-boundary">
            <h3 class="ipg-h3">
              {{ c.boundaryTitle }}
            </h3>
            <p class="ipg-body jr-boundary__body">
              {{ c.boundaryBody }}
            </p>
          </div>
        </div>
      </div>

      <!-- 常见问题：单列，原生 details，第一条默认展开，答案始终在服务端 HTML 里 -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap ipg-wrap--narrow">
          <h2 class="ipg-h2 jr-faq__title">
            {{ c.faqTitle }}
          </h2>
          <div class="jr-faq">
            <DisclosureGroup>
              <details
                v-for="(item, index) in c.faqItems"
                :key="item.q"
                class="ipg-faq"
                :open="index === 0"
              >
                <summary>
                  <span class="ipg-faq__q">
                    {{ item.q }}
                  </span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <p class="ipg-faq__a ipg-body">
                  {{ item.a }}
                </p>
              </details>
            </DisclosureGroup>
          </div>
        </div>
      </section>

      <RelatedGuides
        :title="locale === 'zh' ? '继续了解旅程中的资格、补偿与法律步骤' : 'Continue With Requirements, Pay, and Legal Steps'"
        :intro="locale === 'zh' ? '代孕旅程不只是一个流程，还包括资格确认、补偿节点、筛查、法律文件和移植安排。以下内容可以帮助你把关键步骤串起来。' : 'The surrogate journey includes eligibility, payment milestones, screening, legal agreements, and transfer planning. These guides connect the key steps.'"
        :links="relatedGuides"
      />

      <!-- 结尾行动条：深色底，左文右图（原首屏的办公室实景，懒加载，错位描边框） -->
      <section class="ipg-band ipg-band--ink">
        <span class="ipg-rings jr-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap jr-cta__grid">
          <div>
            <h2 class="ipg-h2 jr-phrase">
              {{ c.ctaTitle }}
            </h2>
            <p class="ipg-lead jr-cta__body">
              {{ c.ctaBody }}
            </p>
            <div class="ipg-btn-row jr-cta__actions">
              <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                {{ c.ctaPrimary }}
              </NuxtLink>
              <a
                href="https://www.facebook.com/share/g/19M2Zx7XzD/"
                target="_blank"
                rel="noopener noreferrer"
                class="ipg-btn ipg-btn--ghost"
              >
                {{ c.communityCta }}
                <span class="sr-only">{{ c.communityNewTab }}</span>
              </a>
            </div>
          </div>
          <div class="ipg-frame jr-cta__frame">
            <img
              :src="PAGE_ASSETS.heroScene"
              :alt="c.heroImageAlt"
              width="1440"
              height="1080"
              class="ipg-photo jr-cta__photo"
              loading="lazy"
              decoding="async"
            >
          </div>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<style src="@/assets/css/ip-guide.css"></style>

<style scoped>
/*
 * 代孕妈妈流程页专用样式（2026-12-12 改版）。共用版式来自 ip-guide.css（ipg-），这里只放本页的 jr- 类。
 * 对共用类的覆盖：
 * - .ipg-eyebrow / .ipg-label：12px → 13px（本轮要求小标签不小于 13px）；
 * - .ipg-num：中文页也用 Cormorant 数字；.ipg-h3 / .ipg-body / .ipg-lead：加 text-wrap；
 * - .jr-steps 里的锚点让位改为 104 / 128px（共用样式是 150 / 170px，为吸顶目录预留，本页没有）；
 * - .jr-route__link 的焦点框改回深色（面板是浅色底）；
 * - .jr-hero__title、.jr-note__title：在 .ipg-h1 / .ipg-h2 的基础上单独定字号；
 * - .jr-hero__checks、.jr-answer__list：调整 .ipg-checklist 的分栏和行距；
 * - .jr-cta__photo：.ipg-photo 的高度改为按 4:3 比例。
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

/* 正文段落避免末行只剩一两个字（不支持的浏览器照常换行） */
.ipg-body,
.ipg-lead {
  text-wrap: pretty;
}

/* 镂空编号在中英文里都用 Cormorant，中文页的数字字形和英文页一致 */
.ipg-num {
  font-family: 'Cormorant', var(--font-display);
}

/* 中文标题只在标点和空格处换行；放不下时仍允许任意处换行，不会溢出 */
:lang(zh) .jr-phrase {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* ---------- 首屏 ---------- */
.jr-hero {
  padding-block: 44px 60px;
}

/* 同心圆只在桌面显示：手机和平板上文字占满整行，圆弧会压在字上 */
.jr-hero__rings,
.jr-cta__rings {
  display: none;
}

.jr-hero__rings {
  top: -240px;
  right: -280px;
}

.jr-hero__grid {
  position: relative;
  display: grid;
  gap: 44px;
}

.jr-hero__title {
  margin-top: 18px;
  font-size: 37px;
}

:lang(zh) .jr-hero__title {
  font-size: 30px;
}

.jr-hero__lead {
  margin-top: 18px;
  color: rgba(250, 241, 224, 0.86);
}

.jr-hero__checks {
  margin-top: 24px;
  font-size: 16px;
  line-height: 1.55;
  color: rgba(250, 241, 224, 0.92);
}

.jr-hero__actions {
  margin-top: 30px;
}

.jr-hero__parents {
  margin-top: 18px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(250, 241, 224, 0.78);
}

/* ---------- 首屏右侧：八步一览 ---------- */
.jr-route {
  padding: 26px 22px 16px;
}

.jr-route__list {
  margin-top: 12px;
}

.jr-route__item {
  position: relative;
}

/* 编号之间的连接线：从本行中点连到下一行中点，被编号圆盖住两端 */
.jr-route__item:not(:last-child)::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 17.5px;
  width: 1px;
  height: 100%;
  background: var(--ipg-line-strong);
}

.jr-route__link {
  position: relative;
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 16px;
  min-height: 52px;
  padding-block: 8px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--ipg-bark);
}

.jr-route__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  background: #fff;
  color: var(--ipg-accent);
  font-family: 'Cormorant', var(--font-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: lining-nums;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

/* 行尾向下的小箭头（CSS 画的，不进页面文字） */
.jr-route__link::after {
  content: '';
  width: 14px;
  height: 10px;
  background: var(--ipg-accent);
  opacity: 0.55;
  transform: rotate(90deg);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

.jr-route__name {
  text-wrap: balance;
}

/* 面板是浅色底：焦点框用深色，不沿用深色色带里的浅色焦点框 */
.jr-route__link:focus-visible {
  outline-color: var(--ipg-maple-deep);
}

.jr-route__link:hover .jr-route__num {
  background: var(--ipg-maple-deep);
  border-color: var(--ipg-maple-deep);
  color: #fff;
}

.jr-route__link:hover .jr-route__name {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

.jr-route__link:hover::after {
  opacity: 1;
}

@media (min-width: 640px) {
  .jr-hero__title {
    font-size: 46px;
  }

  :lang(zh) .jr-hero__title {
    font-size: 38px;
  }

  .jr-hero__checks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 28px;
  }

  .jr-route {
    padding: 32px 32px 20px;
  }
}

/* 平板：一览面板排成两列（1–4、5–8） */
@media (min-width: 640px) and (max-width: 1023px) {
  .jr-route__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(4, auto);
    grid-auto-flow: column;
    column-gap: 40px;
  }

  .jr-route__item:nth-child(4)::before {
    display: none;
  }
}

@media (min-width: 1024px) {
  .jr-hero__rings,
  .jr-cta__rings {
    display: block;
  }

  .jr-hero {
    padding-block: 76px 92px;
  }

  .jr-hero__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 64px;
    align-items: center;
  }

  .jr-hero__title {
    margin-top: 24px;
    font-size: 58px;
  }

  :lang(zh) .jr-hero__title {
    font-size: 46px;
  }

  .jr-hero__lead {
    margin-top: 24px;
  }

  .jr-hero__checks {
    margin-top: 28px;
  }

  .jr-hero__actions {
    margin-top: 36px;
  }

  .jr-hero__parents {
    font-size: 15px;
  }
}

/* ---------- 快速答案 ---------- */
.jr-answer {
  display: grid;
  gap: 40px;
}

.jr-answer__lead {
  margin-top: 22px;
  font-size: 18px;
  line-height: 1.75;
  color: rgba(60, 36, 21, 0.9);
}

.jr-answer__tag {
  font-weight: 700;
  color: var(--ipg-accent);
}

.jr-answer__aside {
  border-top: 2px solid var(--ipg-bark);
  padding-top: 22px;
}

.jr-answer__lede {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.25;
}

:lang(zh) .jr-answer__lede {
  font-size: 19px;
  line-height: 1.5;
}

.jr-answer__list {
  gap: 0;
  margin-top: 8px;
  font-size: 16px;
  line-height: 1.6;
}

.jr-answer__list > li {
  padding-block: 14px;
}

.jr-answer__list > li + li {
  border-top: 1px solid var(--ipg-line);
}

.jr-answer__list > li::before {
  top: calc(14px + 0.18em);
}

@media (min-width: 1024px) {
  .jr-answer {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 80px;
    align-items: start;
  }

  .jr-answer__lead {
    margin-top: 28px;
    font-size: 21px;
    line-height: 1.7;
  }

  .jr-answer__aside {
    margin-top: 10px;
  }

  .jr-answer__lede {
    font-size: 26px;
  }

  :lang(zh) .jr-answer__lede {
    font-size: 21px;
  }

  .jr-answer__list {
    font-size: 16.5px;
  }
}

/* ---------- 八个步骤：竖向时间线 ---------- */
.jr-duration {
  font-family: var(--font-display);
  font-size: 1.25em;
  font-weight: 600;
  line-height: 1;
  color: var(--ipg-accent);
  white-space: nowrap;
}

.jr-steps {
  position: relative;
  display: grid;
  gap: 56px;
  padding-left: 28px;
}

/* 贯穿八步的竖线 */
.jr-steps::before {
  content: '';
  position: absolute;
  top: 18px;
  bottom: 0;
  left: 5px;
  width: 1px;
  background: linear-gradient(var(--ipg-line-strong) 94%, transparent);
}

.jr-step {
  position: relative;
}

/* 本页没有吸顶目录：跳到某一步时只让出固定页头（手机 80px、桌面 100px）再加一点间距 */
.jr-steps .jr-step,
.jr-steps .jr-step__grid {
  scroll-margin-top: 104px;
}

/* 手机：竖线上的圆点，与编号对齐 */
.jr-step::before {
  content: '';
  position: absolute;
  top: 14px;
  left: -28px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--ipg-maple);
  box-shadow: 0 0 0 6px var(--ipg-cream);
}

.jr-step__grid {
  display: grid;
  gap: 22px;
}

/* 手机：编号在左、线稿在右，标题另起一行 */
.jr-step__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  row-gap: 14px;
}

.jr-step__num {
  grid-area: 1 / 1;
}

.jr-step__title {
  grid-area: 2 / 1 / 3 / 3;
}

.jr-step__icon {
  grid-area: 1 / 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--ipg-line-strong);
  border-radius: 50%;
  background: var(--ipg-paper);
}

.jr-step__icon img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

/* 「这一步会发生什么？」：说明上方的小标签 */
.jr-step__q {
  font-family: var(--font-display);
  font-size: 19px;
  font-style: italic;
  font-weight: 500;
  line-height: 1.3;
  color: rgba(60, 36, 21, 0.78);
}

:lang(zh) .jr-step__q {
  font-size: 16px;
  font-style: normal;
  line-height: 1.5;
}

.jr-step__rows {
  margin: 12px 0 0;
  border-top: 2px solid var(--ipg-bark);
}

.jr-step__row {
  display: grid;
  gap: 6px;
  padding-block: 16px;
  border-bottom: 1px solid var(--ipg-line);
}

.jr-step__term {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

/* 中文标签里的英文品牌名保持原样，不转大写 */
:lang(zh) .jr-step__term {
  font-size: 14px;
  letter-spacing: 0.04em;
  text-transform: none;
  word-break: keep-all;
}

.jr-step__desc {
  margin: 0;
}

@media (min-width: 640px) {
  .jr-step__row {
    grid-template-columns: 180px minmax(0, 1fr);
    column-gap: 28px;
    padding-block: 18px;
  }

  .jr-step__term {
    padding-top: 5px;
  }
}

/* 平板和桌面：线稿放进竖线上的圆形节点 */
@media (min-width: 768px) {
  .jr-steps {
    gap: 64px;
    padding-left: 88px;
  }

  .jr-steps .jr-step,
  .jr-steps .jr-step__grid {
    scroll-margin-top: 128px;
  }

  .jr-steps::before {
    top: 28px;
    left: 27.5px;
  }

  .jr-step::before {
    display: none;
  }

  .jr-step__head {
    display: block;
  }

  .jr-step__icon {
    position: absolute;
    top: 0;
    left: -88px;
    width: 56px;
    height: 56px;
    border-color: var(--ipg-maple);
    box-shadow: 0 0 0 8px var(--ipg-cream);
  }

  .jr-step__icon img {
    width: 32px;
    height: 32px;
  }

  .jr-step__title {
    margin-top: 14px;
  }
}

@media (min-width: 1024px) {
  .jr-steps {
    gap: 72px;
    padding-left: 104px;
  }

  .jr-steps::before {
    left: 29.5px;
  }

  .jr-step__icon {
    left: -104px;
    width: 60px;
    height: 60px;
  }

  .jr-step__title {
    margin-top: 18px;
    font-size: 28px;
  }

  :lang(zh) .jr-step__title {
    font-size: 23px;
  }
}

/* 宽屏：左栏编号和标题，右栏说明；窄一些的桌面（1024–1199px）仍上下排，保证说明的行宽 */
@media (min-width: 1200px) {
  .jr-step__grid {
    grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
    column-gap: 64px;
    align-items: start;
  }
}

/* ---------- 中段行动条 ---------- */
.jr-apply {
  display: grid;
  gap: 20px;
  margin-top: 56px;
  padding: 28px 24px;
}

.jr-apply__text {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
  text-wrap: balance;
}

:lang(zh) .jr-apply__text {
  font-size: 20px;
  line-height: 1.5;
}

@media (min-width: 768px) {
  .jr-apply {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    column-gap: 40px;
    margin-top: 72px;
    padding: 34px 44px;
  }

  .jr-apply__text {
    font-size: 26px;
  }

  :lang(zh) .jr-apply__text {
    font-size: 22px;
  }
}

@media (min-width: 1024px) {
  .jr-apply__text {
    font-size: 30px;
  }

  :lang(zh) .jr-apply__text {
    font-size: 24px;
  }
}

/* ---------- DNA 对照 ---------- */
.jr-dna {
  display: grid;
  gap: 36px;
}

.jr-dna__takeaway {
  margin-top: 26px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.35;
}

:lang(zh) .jr-dna__takeaway {
  font-size: 19px;
  line-height: 1.6;
}

.jr-dna__label {
  display: block;
  margin-bottom: 8px;
  font-family: var(--font-text);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

.jr-dna__compare {
  display: grid;
  padding: 6px 24px;
}

.jr-dna__col {
  padding-block: 26px;
}

.jr-dna__list {
  margin-top: 16px;
  border-bottom: 1px solid var(--ipg-line);
}

.jr-dna__list > li {
  position: relative;
  padding: 12px 0 12px 22px;
  border-top: 1px solid var(--ipg-line);
}

.jr-dna__list > li::before {
  content: '';
  position: absolute;
  top: calc(12px + 0.76em);
  left: 2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ipg-maple);
}

/* 两栏之间的分隔：手机是横线，平板以上是竖线，中间一个 VS 圆标 */
.jr-dna__vs {
  display: flex;
  align-items: center;
  gap: 14px;
}

.jr-dna__vs::before,
.jr-dna__vs::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--ipg-line-strong);
}

.jr-dna__vs > span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ipg-accent);
}

@media (min-width: 768px) {
  .jr-dna__compare {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    column-gap: 28px;
    padding: 14px 36px;
  }

  /* 两栏标题行数不同时（中文标题带英文括注），用 subgrid 让两边的列表从同一高度开始 */
  .jr-dna__compare {
    grid-template-rows: auto 1fr;
  }

  .jr-dna__col {
    display: grid;
    grid-template-rows: subgrid;
    grid-row: span 2;
    padding-block: 30px;
  }

  .jr-dna__col > .ipg-h3 {
    align-self: end;
  }

  .jr-dna__list {
    align-self: start;
  }

  .jr-dna__vs {
    grid-row: span 2;
    flex-direction: column;
  }

  .jr-dna__vs::before,
  .jr-dna__vs::after {
    width: 1px;
    height: auto;
  }
}

@media (min-width: 1024px) {
  .jr-dna {
    grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
    column-gap: 64px;
    align-items: center;
  }

  .jr-dna__takeaway {
    margin-top: 32px;
    font-size: 26px;
  }

  :lang(zh) .jr-dna__takeaway {
    font-size: 21px;
  }
}

/* ---------- 支持：2 × 2 细线网格 ---------- */
.jr-support__title {
  max-width: 18ch;
}

:lang(zh) .jr-support__title {
  max-width: none;
}

.jr-support {
  position: relative;
  display: grid;
  margin-top: 32px;
  border-top: 2px solid var(--ipg-bark);
}

.jr-support__item {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  column-gap: 16px;
  align-items: start;
  padding-block: 28px;
  border-bottom: 1px solid var(--ipg-line-strong);
}

.jr-support__num {
  padding-top: 2px;
}

.jr-support__body {
  margin-top: 10px;
}

@media (min-width: 768px) {
  .jr-support {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 72px;
    margin-top: 48px;
  }

  /* 两列之间的竖线 */
  .jr-support::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 1px;
    background: var(--ipg-line-strong);
  }

  .jr-support__item {
    grid-template-columns: 76px minmax(0, 1fr);
    padding-block: 36px;
  }
}

/* ---------- 成功故事 / 「成功」的含义 / 专业边界 ---------- */
.jr-notes {
  display: grid;
  gap: 52px;
}

.jr-note__title {
  font-size: 28px;
}

:lang(zh) .jr-note__title {
  font-size: 24px;
}

.jr-note__intro {
  margin-top: 16px;
}

.jr-note__ol {
  display: grid;
  gap: 10px;
  margin-top: 20px;
  padding-left: 1.6em;
  list-style: decimal;
}

.jr-note__ol > li {
  padding-left: 6px;
}

.jr-note__ol > li::marker {
  color: var(--ipg-accent);
  font-weight: 700;
  font-variant-numeric: lining-nums;
}

.jr-note__ul {
  margin-top: 20px;
}

.jr-boundary {
  margin-top: 52px;
  padding: 24px 22px 26px;
  border-radius: 0 18px 18px 0;
  background: rgba(255, 250, 240, 0.72);
}

.jr-boundary__body {
  margin-top: 12px;
}

@media (min-width: 1024px) {
  .jr-notes {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 88px;
  }

  .jr-note__title {
    font-size: 36px;
  }

  :lang(zh) .jr-note__title {
    font-size: 30px;
  }

  .jr-boundary {
    display: grid;
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    column-gap: 48px;
    align-items: start;
    margin-top: 72px;
    padding: 36px 44px 38px 40px;
  }

  .jr-boundary__body {
    margin-top: 0;
  }
}

/* ---------- 常见问题 ---------- */
.jr-faq__title {
  text-align: center;
}

.jr-faq {
  margin-top: 32px;
}

.jr-faq .ipg-faq__q {
  flex: 1;
  min-width: 0;
}

@media (min-width: 1024px) {
  .jr-faq {
    margin-top: 48px;
  }
}

/* ---------- 结尾行动条 ---------- */
.jr-cta__rings {
  top: 50%;
  left: -300px;
  transform: translateY(-50%);
}

.jr-cta__grid {
  position: relative;
  display: grid;
  gap: 48px;
  align-items: center;
}

.jr-cta__body {
  max-width: 30em;
  margin-top: 18px;
  color: rgba(250, 241, 224, 0.86);
}

.jr-cta__actions {
  margin-top: 30px;
}

.jr-cta__frame {
  margin: 0 16px 16px 0;
}

.jr-cta__photo {
  height: auto;
  aspect-ratio: 4 / 3;
}

@media (min-width: 1024px) {
  .jr-cta__grid {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    column-gap: 72px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jr-route__num {
    transition: none;
  }
}
</style>

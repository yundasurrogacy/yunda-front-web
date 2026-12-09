<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import OptimizedPicture from '@/components/base/OptimizedPicture.vue'
import RelatedGuides from '@/components/base/RelatedGuides.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

/**
 * 2026-12-09：/benefit 并入本页（保留本页 URL、title、H1；沿用 /benefit 的排版与素材）。
 * 排版来源：`修改/2026-06-16/benefit页面改版/benefit页面优化.docx`、`修改/2026-06-18/yunda benefit页面修改.docx`
 * 静态素材：`public/images/pages/benefit/`；首图响应式版本（AVIF + JPG）在 `public/images/pages/surrogate-compensation/`
 */
const HERO_SRCSET = '/images/pages/surrogate-compensation/hero-clinic-480.jpg 480w, /images/pages/surrogate-compensation/hero-clinic-768.jpg 768w, /images/pages/surrogate-compensation/hero-clinic-1080.jpg 1080w'
const HERO_AVIF_SRCSET = '/images/pages/surrogate-compensation/hero-clinic-480.avif 480w, /images/pages/surrogate-compensation/hero-clinic-768.avif 768w, /images/pages/surrogate-compensation/hero-clinic-1080.avif 1080w'
// The variants are upright portrait files (rotation baked in, no EXIF orientation), so the w descriptors are true widths.
const HERO_SIZES = '(min-width: 1024px) 540px, 92vw'
const PAGE_ASSETS = {
  hero: '/images/pages/surrogate-compensation/hero-clinic-768.jpg',
  cta: '/images/pages/benefit/cta.jpg',
  heroFeatures: [
    '/images/pages/benefit/hero-feature-01.jpg',
    '/images/pages/benefit/hero-feature-02.jpg',
    '/images/pages/benefit/hero-feature-03.jpg',
  ],
  overview: [
    '/images/pages/benefit/overview-02.png',
    '/images/pages/benefit/overview-03.png',
    '/images/pages/benefit/overview-04.png',
  ],
  paymentSteps: [
    '/images/pages/benefit/payment-step-01.png',
    '/images/pages/benefit/payment-step-02.png',
    '/images/pages/benefit/payment-step-03.png',
  ],
  benefits: [
    '/images/pages/benefit/overview-02.png',
    '/images/pages/benefit/overview-03.png',
    '/images/pages/benefit/benefit-01.png',
    '/images/pages/benefit/benefit-02.png',
    '/images/pages/benefit/benefit-03.png',
    '/images/pages/benefit/benefit-04.png',
    '/images/pages/benefit/benefit-05.png',
    '/images/pages/benefit/benefit-06.png',
    '/images/pages/benefit/benefit-07.png',
  ],
  timeline: [
    '/images/pages/benefit/timeline-01.png',
    '/images/pages/benefit/timeline-02.png',
    '/images/pages/benefit/timeline-03.png',
    '/images/pages/benefit/timeline-04.png',
    '/images/pages/benefit/timeline-05.png',
    '/images/pages/benefit/timeline-06.png',
    '/images/pages/benefit/timeline-07.png',
  ],
  states: [
    '/images/pages/benefit/state-01.png',
    '/images/pages/benefit/state-02.png',
    '/images/pages/benefit/state-03.png',
    '/images/pages/benefit/state-04.png',
    '/images/pages/benefit/state-05.png',
  ],
} as const

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

function avifSrc(src: string) {
  return src.replace(/\.(png|jpe?g)$/i, '.avif')
}

const translations = {
  en: {
    seoTitle: 'Surrogate Compensation in the U.S. | Pay & Benefits',
    seoDescription: 'Understand how surrogate compensation is structured, which benefits and reimbursements may apply, how payment milestones are documented, and which family-side costs remain separate.',
    heroTitle: 'Surrogate Compensation in the U.S. | Pay, Benefits & FAQs',
    heroImageAlt: 'Surrogate Compensation',
    heroSubtitle: 'Surrogate compensation is usually an agreement-based package. It can include base compensation, benefits, approved reimbursements, and escrow-managed milestone payments, with final terms shaped by experience, location, insurance, medical circumstances, and the written agreement.',
    heroPayLabelLine1: '2026 base',
    heroPayLabelLine2: 'compensation',
    heroPayAmount: '$50,000',
    features: [
      'Clear and transparent pay structure',
      'Supportive guidance from start to finish',
      'Private, respectful conversations',
    ],
    primaryCta: 'View Compensation Details',
    secondaryCta: 'Start Your Surrogate Application',
    onPageTitle: 'On this page, you’ll learn',
    onPageTitleLine1: 'On this page,',
    onPageTitleLine2: 'you’ll learn',
    onPageItems: [
      'How surrogate compensation and reimbursements are separated',
      'What benefits and support items may be included',
      'When payment milestones and reimbursements are handled',
      'How escrow and insurance fit into the process',
      'Why California and other states can have different terms',
    ],
    trustUpdated: 'Last updated: December 9, 2026',
    trustReviewedBy: '',
    trustNote: 'This page explains surrogate compensation, benefits, payment timing, and escrow coordination. Actual compensation depends on eligibility, agreement terms, medical events, approved reimbursements, and program requirements.',
    trustSourceApply: 'Apply to be a surrogate',
    trustSourceRequirements: 'Surrogate requirements',
    trustSourceProtection: 'California protection guide',
    trustSourceAsrm: 'ASRM carrier guidance',
    overviewTitle: 'How Much Do Surrogates Make? Surrogate Pay & Compensation',
    overviewIntro: 'When people ask how much surrogates make, the best answer is total compensation plus conditions. Final surrogate income depends on eligibility, agreement terms, insurance, match details, medical events, and approved expenses.',
    overviewIntro2: 'Surrogate compensation is usually an agreement-based package that should be reviewed line by line before signing. Base compensation, benefits, approved reimbursements, insurance-related items, and payment timing can follow different rules.',
    overviewCards: [
      { title: 'Base Compensation', amount: '$50,000', text: 'The 2026 customer estimate lists $50,000 in base compensation, paid under the written agreement.' },
      { title: 'Monthly Allowance', amount: '$300 /month', text: 'The customer estimate lists a $300 monthly non-reimbursable allowance; timing follows the written agreement.' },
      { title: 'Estimated Benefits Total', amount: '$11,000', text: 'The current 2026 customer estimate lists this as benefits/support beyond base compensation. Final items and amounts depend on the agreement.' },
    ],
    paymentTitle: 'How Surrogate Payment Works',
    paymentSteps: [
      { title: 'Base Compensation & Milestones', text: 'Base compensation follows the written agreement and may be released in installments after the payment triggers stated in that agreement.' },
      { title: 'Benefits & Approved Reimbursements', text: 'Benefits, allowances, and reimbursements are separate line items. Travel, childcare, medical, or other journey costs may require approval, receipts, or other documentation.' },
      { title: 'Independent Escrow Coordination', text: 'An independent escrow or trust provider may release approved payments and reimbursements according to the agreement. Yunda Surrogacy coordinates communication and documentation rather than directly providing escrow services.' },
    ],
    packageTitle: 'Surrogate Compensation Package: Base Pay, Monthly Allowance & Common Benefits',
    packageIntro: 'These are current customer-estimate examples and common categories. The written agreement, approved items, actual costs, and applicable professional review control the final package.',
    packageBenefits: [
      { title: 'Base Compensation', subtitle: '2026 estimate', amount: '$50,000' },
      { title: 'Monthly Allowance', subtitle: 'Throughout Pregnancy', amount: '$300 /month' },
      { title: 'Embryo Transfer Stipend', subtitle: 'Per Transfer', amount: '$2,000' },
      { title: 'Signing Bonus', subtitle: 'Upon Contract Signing', amount: '$1,000' },
      { title: 'Injection Medication Stipend', subtitle: 'Per Cycle', amount: '$1,200' },
      { title: 'Approved Reimbursements', subtitle: 'Travel, Childcare & Medical Items', amount: 'Case-specific' },
      { title: 'Maternity Clothing Stipend', subtitle: 'During Pregnancy', amount: '$1,000' },
      { title: 'Surrogate Health Support', subtitle: 'Wellness & Self-Care', amount: '$1,000' },
      { title: 'Housekeeping / Cleaning Stipend', subtitle: 'During Pregnancy', amount: '$1,200' },
    ],
    addonsTitle: 'Bonuses and medical add-ons',
    addonsBody: 'Your plan may include medical-event items or approved support based on the written agreement. Multiples, a C-section, bed rest, household help, childcare, lactation choices, wage loss, or other medically confirmed events may be handled as separate compensation or reimbursement items. The agreement should identify the trigger, documentation, approval path, and payment timing for each item.',
    factorsTitle: 'What Affects Your Surrogate Pay? Surrogate Compensation Factors',
    factorsIntro: 'Surrogate pay changes by case. Your total surrogate compensation reflects experience, location, and medical needs. The full package also includes support for approved surrogacy expenses and a clear surrogate payment schedule. In short, paid surrogacy rewards time, health, and responsibility—not just miles traveled.',
    factors: [
      { title: 'First-Time vs Repeat Surrogate Compensation', text: 'First-time and repeat surrogates may have different program terms, but experience alone does not set the final package. Medical history, clinic clearance, location, insurance, matching circumstances, agreement terms, and case-specific events also matter. Compare the complete written package instead of one headline rate.' },
      { title: 'Location, insurance, and legal setup', text: 'California and other states can differ in legal process, agreement review, clinic access, insurance fit, travel, local costs, and program requirements. Insurance professionals should review exclusions, deductibles, coinsurance, premiums, claims handling, and any supplemental or cash-pay plan. Independent counsel should explain the agreement and state-specific legal questions. A state label alone does not establish a universal compensation rate.' },
      { title: 'Pregnancy details and medical factors', text: 'Pregnancy details and medical events can change which support or reimbursement items are relevant. Extra monitoring, procedures, surgical delivery, bed rest, approved travel, childcare, or lactation choices should be tied to the agreement and documented when required. Ask which items are compensation, which are reimbursements, and what approval or receipt rules apply.' },
      { title: 'Agency support vs. going independent', text: 'An agency can coordinate matching, scheduling, communication, and documentation. An independent escrow or trust provider may release installments and approved reimbursements according to the written agreement. Compare the complete package, professional roles, payment controls, support scope, and review process rather than choosing a program from a highest-paying headline.' },
    ],
    scheduleTitle: 'Surrogate Payment Schedule: When Are Funds Available?',
    scheduleIntro: 'Paid surrogacy should follow a written payment schedule. Intended parents may fund an independent third-party trust, which can release approved installments and reimbursements under the agreement. The provider’s release process and the case documents determine timing.',
    scheduleNote: 'A surrogate payment schedule should be written as milestones. It may address contract effectiveness, medication or transfer steps, pregnancy or heartbeat confirmation, later pregnancy milestones, delivery, postpartum items, and final accounting. An independent escrow or trust provider may release approved payments and reimbursements according to the agreement and submitted documentation. This page does not publish a family funding schedule or treat a family-side budget as surrogate income.',
    scheduleCostLink: 'Surrogacy Cost Guide',
    scheduleCards: [
      { title: 'How agencies manage surrogate payment schedules', text: 'A funded third-party escrow or trust provider may track milestones, release approved payments, and record reimbursements under the written agreement. Yunda Surrogacy can coordinate communication and documentation, while the provider controls its own account administration.' },
      { title: 'Installments during pregnancy', text: 'Approved installments may be released after the agreement’s milestone and documentation requirements are met. Clinics confirm medical milestones, and the escrow or trust provider applies its own release process. Ask who to contact when a payment is delayed or a case fact changes.' },
      { title: 'Reimbursements and everyday expenses', text: 'Approved journey expenses, such as childcare during required visits, doctor-ordered bed-rest support, or monitoring-related travel, may be submitted with the documentation required by the agreement. Ask which items require prior approval, receipts, or medical confirmation.' },
      { title: 'Independent escrow partners', text: 'Independent third-party providers may support trust administration and insurance coordination. The provider, scope, and payment controls depend on the written agreement and case requirements.' },
      { title: 'Final accounting', text: 'After delivery, the team closes the books. The trust reconciles all installments and reimbursements. Any unused funds return to the family per the agreement, and your file shows a full payment history.' },
    ],
    protectionsTitle: 'Insurance, Escrow & Legal: Protecting Your Surrogate Pay',
    protectionsIntro: 'Surrogate compensation is strongest when the protection system is clear. Insurance review, legal coordination, escrow funding, and written reimbursement rules help protect payment timing and reduce confusion during the journey.',
    protections: [
      { title: 'Insurance: design it to fit gestational surrogacy', paragraphs: ['Insurance fit is case-specific. An insurance professional should review the plan’s exclusions, deductibles, coinsurance, premiums, claims process, supplemental options, and cash-pay contingencies for the journey. A plan label or state location alone does not establish coverage.'] },
      { title: 'Escrow: scheduled releases under the agreement', paragraphs: [
        'A third-party escrow or trust provider may release installments and approved reimbursements at the milestones stated in the agreement. Ask who holds the funds, which releases require documents, how changes or delays are handled, and when final accounting is provided.',
        'An independent escrow or trust provider may hold funds and release approved installments or reimbursements after the milestones and documentation stated in the agreement. Ask who provides statements, which releases require approval or receipts, how changes are handled, and how final accounting is completed.',
        'The provider, release controls, statements, and accounting process depend on the escrow provider’s scope and the written agreement. Independent counsel handles legal advice, and insurance professionals handle coverage questions. Yunda Surrogacy coordinates communication and case documentation within its support role.',
      ] },
      { title: 'Legal: independent counsel and parentage orders', paragraphs: ['Each party should have independent legal counsel. Attorneys explain and draft the agreement, address state-specific parentage questions, and identify the documents needed for the case. Yunda Surrogacy coordinates information and scheduling around legal work, while counsel gives the legal advice and confirms the legal steps.'] },
      { title: 'Reimbursements and documentation', paragraphs: ['Approved reimbursements should be tied to the written agreement and may require receipts, physician notes, travel records, or other documentation. The payment record should show the item, approval path, release date, and relationship to the agreement.'] },
      { title: 'Why this structure builds trust', paragraphs: ['A clear protection process identifies the roles of the escrow provider, independent counsel, insurance professional, clinic, and agency. Each role has its own scope. Written payment and reimbursement rules make the journey easier to track without turning coordination into a guarantee of coverage or payment.'] },
    ],
    timelineTitle: 'Payment Timeline: Do Surrogates Get Paid Monthly and When Does Pay Start?',
    timelineItems: [
      { title: 'Agreement Becomes Effective', lines: ['The written agreement identifies any signing payment, allowance, and documentation requirements.'] },
      { title: 'Medication, Monitoring & Transfer', lines: ['Any medication, monitoring, or transfer-related item follows the agreement and applicable approval process.'] },
      { title: 'Pregnancy or Heartbeat Confirmation', lines: ['The written schedule may start or continue base-compensation installments after the stated pregnancy milestone.'] },
      { title: 'Later Pregnancy Milestones', lines: ['Approved benefits, medical-event items, and reimbursements are handled according to the agreement, receipts, and professional documentation.'] },
      { title: 'Delivery + Postpartum', lines: ['Remaining scheduled payments and approved reimbursements are completed through the independent escrow or trust process described in the agreement.'] },
      { title: 'Final Accounting', lines: ['The provider reconciles releases, reimbursements, unused funds, and records according to the agreement.'] },
    ],
    timelineCta: 'BECOME A SURROGATE',
    stateTitle: 'Customer Estimate and Agreement Terms',
    stateIntro: 'The 2026 customer estimate is one program reference. California and other states can differ in legal process, insurance fit, clinic access, local costs, travel, approved items, and agreement terms.',
    stateCards: [
      { title: '2026 Customer Estimate', amount: '$50,000', text: 'Current site materials list $50,000 in base compensation plus an estimated $11,000 benefits/support package. This is an estimate for review, not a universal rate or guaranteed offer.' },
      { title: 'California', amount: 'State-specific', text: 'Ask how independent legal counsel, insurance review, escrow coordination, approved reimbursements, and payment timing apply to the California journey.' },
      { title: 'Other U.S. States', amount: 'State-specific', text: 'Compare the state, date, program, included items, variable costs, payment triggers, and written-agreement terms rather than relying on one headline number.' },
    ],
    faqTitle: 'Surrogate Pay FAQ: Compensation, Benefits, Payment, Insurance, and State Differences',
    faqItems: [
      { q: 'Do surrogates get paid?', a: 'Yes. In most U.S. journeys, surrogates receive structured surrogate compensation and reimbursements. The terms are written into a legal agreement and paid on a set timeline.' },
      { q: 'Do surrogates get paid, or is it a "salary"?', a: 'Surrogates are typically paid as compensation, not a traditional salary. That means payments follow milestones and agreed support items, rather than hourly wages.' },
      { q: 'Can surrogates get paid monthly?', a: 'Often, yes. Many programs use milestone-based payments, and base compensation is commonly paid in monthly installments after key pregnancy confirmation steps.' },
      { q: 'Do surrogates get paid if they miscarry?', a: 'It depends on the stage of pregnancy and what the agreement states. Many arrangements include clear terms for compensation already earned and for what happens if a pregnancy ends early.' },
      { q: 'How much do surrogates get paid?', a: 'It varies by experience, state, and medical factors. The best way to understand compensation is to look at the full package: base pay, allowances, benefits, and reimbursements.' },
      { q: 'How much do surrogates make a year?', a: 'Surrogacy compensation is not guaranteed annual income because the timeline can span many months and varies by matching and clinic schedules. We usually explain expected totals over the journey instead.' },
      { q: 'How much do surrogates make overall?', a: 'If you are asking what surrogates get paid, the total depends on base compensation plus milestone benefits and any situation-based add-ons defined in the agreement.' },
      { q: 'What does a surrogate make in California compared to other states?', a: 'The applicable amount depends on the customer estimate, eligibility, approved items, actual costs, and the written agreement. State and case details should be reviewed with the relevant professionals.' },
      { q: 'How much can I make as a surrogate?', a: 'It depends on whether you are first-time or experienced, your state, and your medical and insurance profile. It also depends on whether you qualify smoothly for screening and matching.' },
      { q: 'How much can you make as a surrogate if you are eligible and ready?', a: 'If you are eligible, the next step is to complete screening, confirm insurance fit, and review the proposed agreement. Compensation becomes clearer when the package and payment triggers are written and tied to specific milestones.' },
      { q: 'What is the difference between surrogate compensation and reimbursement?', a: 'Compensation pays for the surrogate’s role, time, and pregnancy journey. Reimbursement repays an approved journey-related cost and may require receipts, a physician note, or other documentation. The agreement should identify the categories separately.' },
      { q: 'How does insurance affect surrogate compensation and benefits?', a: 'Insurance review can affect which medical costs, premiums, deductibles, coinsurance, claims, or supplemental items need to be planned. An insurance professional should confirm the plan terms for the specific journey. A plan label alone does not establish coverage.' },
      { q: 'How are California and other states different for surrogate pay?', a: 'State differences can affect legal process, agreement review, clinic access, insurance fit, local costs, travel, and program requirements. Compare the date, state, included items, variable costs, payment triggers, and written agreement.' },
      { q: 'Is the $142,750 figure surrogate income?', a: 'No. The $142,750 figure is a 2026 intended-parent project planning estimate for a family-side budget. It is not surrogate income, base compensation, a benefits total, or a guaranteed payment.' },
      { q: 'How do agencies manage the surrogate payment schedule?', a: 'Agencies usually manage surrogate payment schedules through a funded escrow or trust account. The agreement defines payment milestones, approved reimbursements, and timing. Escrow then releases funds according to the schedule, helping both the surrogate and intended parents track payments clearly.' },
    ],
    ctaTitle: 'Ready to Talk Through Compensation With Confidence?',
    ctaBody: 'We’re here to answer your questions and walk you through every detail—so you always feel informed and supported.',
    ctaButton: 'Start Your Surrogate Application',
  },
  zh: {
    seoTitle: '美国代孕补偿 | 代孕妈妈能获得多少补偿？',
    seoDescription: '了解代孕妈妈补偿的结构、可能适用的福利与报销、付款里程碑如何记录，以及哪些家庭侧费用另行计算。',
    heroTitle: '美国代孕补偿｜补偿、福利与常见问题',
    heroImageAlt: '代孕补偿',
    heroSubtitle: '代孕妈妈补偿通常是一套以协议为基础的方案，可能包括基础补偿、福利、获批报销和由托管管理的里程碑付款。最终金额和时间取决于经验、所在州、保险、医疗情况与书面协议。',
    heroPayLabelLine1: '2026 年基础',
    heroPayLabelLine2: '补偿预估',
    heroPayAmount: '$50,000',
    features: [
      '清晰透明的报酬结构',
      '从始至终的贴心引导',
      '私密、尊重的沟通方式',
    ],
    primaryCta: '查看补偿详情',
    secondaryCta: '开始代孕申请',
    onPageTitle: '本页你将了解',
    onPageTitleLine1: '本页',
    onPageTitleLine2: '你将了解',
    onPageItems: [
      '代孕补偿与报销如何区分',
      '方案可能包含哪些福利与支持',
      '付款里程碑与报销何时处理',
      '托管和保险如何参与流程',
      '加州与其他州为什么可能不同',
    ],
    trustUpdated: '最后更新：2026年12月9日',
    trustReviewedBy: '',
    trustNote: '本页说明代孕补偿、福利、付款时间与托管协调。实际补偿取决于资格、协议条款、医疗事件、获批报销与项目要求。',
    trustSourceApply: '申请成为代孕妈妈',
    trustSourceRequirements: '代孕妈妈资格',
    trustSourceProtection: '加州代孕保护指南',
    trustSourceAsrm: 'ASRM 妊娠载体指南',
    overviewTitle: '代孕妈妈能获得多少补偿？',
    overviewIntro: '当人们询问代孕妈妈能获得多少补偿时，最准确的答案是总补偿加条件说明。最终收入取决于资格、协议条款、保险、匹配情况、医疗事件和获批费用。',
    overviewIntro2: '代孕妈妈补偿通常是一套以书面协议为基础的方案。基础补偿、福利、获批报销、保险相关项目和付款时间可能遵循不同规则，应在签署前逐项确认。',
    overviewCards: [
      { title: '基础补偿', amount: '$50,000', text: '2026 年客户费用说明列明基础补偿为 $50,000，按书面协议执行。' },
      { title: '月度津贴', amount: '$300 /月', text: '客户费用说明列明月度非实报销津贴 $300，发放时间以书面协议为准。' },
      { title: '福利预计总额', amount: '$11,000', text: '当前 2026 年客户费用预估列为基础补偿之外的福利/支持参考，最终项目和金额以协议为准。' },
    ],
    paymentTitle: '代孕付款如何运作',
    paymentSteps: [
      { title: '基础补偿与里程碑', text: '基础补偿按照书面协议和其中规定的付款触发条件分期发放。' },
      { title: '福利与获批报销', text: '福利、津贴和报销是不同项目。出行、托育、医疗或其他旅程费用可能需要获批、票据或其他材料。' },
      { title: '独立托管协调', text: '独立托管或信托机构可依据协议发放获批款项与报销。Yunda Surrogacy负责沟通和文件协调，不直接提供托管服务。' },
    ],
    packageTitle: '代孕补偿方案：基础报酬、月度津贴与常见福利',
    packageIntro: '以下是当前客户费用预估中的示例和常见类别。最终方案受书面协议、获批项目、实际费用和相关专业审核约束。',
    packageBenefits: [
      { title: '基础补偿', subtitle: '2026 年预估', amount: '$50,000' },
      { title: '月度津贴', subtitle: '整个孕期', amount: '$300 /月' },
      { title: '胚胎移植津贴', subtitle: '每次移植', amount: '$2,000' },
      { title: '签约奖金', subtitle: '合同签署后', amount: '$1,000' },
      { title: '注射用药津贴', subtitle: '每个周期', amount: '$1,200' },
      { title: '获批报销', subtitle: '出行、托育与医疗项目', amount: '按个案确定' },
      { title: '孕期服装津贴', subtitle: '孕期期间', amount: '$1,000' },
      { title: '代孕健康支持', subtitle: '身心照护', amount: '$1,000' },
      { title: '家政/清洁津贴', subtitle: '孕期期间', amount: '$1,200' },
    ],
    addonsTitle: '奖金与医疗附加项',
    addonsBody: '补偿方案可能根据书面协议包含医疗事件项目或获批支持。多胎、剖宫产、卧床、家务协助、托育、泌乳选择、误工或其他经医疗确认的情况，可能作为单独补偿或报销项目处理。协议应明确每个项目的触发条件、材料要求、审批路径和付款时间。',
    factorsTitle: '哪些因素影响补偿？代孕补偿因素',
    factorsIntro: '补偿会因个案而变。总代孕补偿反映经验、地区与医疗需求。完整方案还包含获批费用支持与清晰付款时间表。简而言之，补偿奖励的是时间、健康与责任。',
    factors: [
      { title: '首次与重复代孕补偿', text: '首次和重复代孕妈妈可能适用不同项目条款，但经验本身不会单独决定最终方案。医疗记录、诊所清关、所在地区、保险、匹配情况、协议条款和个案事件也会影响安排。应比较完整的书面方案，而不是只看一个 headline 金额。' },
      { title: '地区、保险与法律配置', text: '加州与其他州可能在法律流程、协议审核、诊所资源、保险适配、出行、当地费用和项目要求上存在差异。保险专业人士应审查除外责任、自付额、共保、保费、理赔和补充或现金支付方案。独立律师应说明协议和州别法律问题。州别本身不能确定统一补偿标准。' },
      { title: '妊娠细节与医疗因素', text: '妊娠情况和医疗事件可能影响哪些支持或报销项目适用。额外监测、医疗操作、手术分娩、卧床、获批出行、托育或泌乳选择，应与协议对应，并在需要时留存材料。应确认哪些属于补偿、哪些属于报销，以及适用什么审批或票据规则。' },
      { title: '机构支持 vs 独立进行', text: '机构可以协调匹配、时间线、沟通与文件。独立托管或信托机构可依据书面协议发放分期补偿和获批报销。应比较完整方案、专业人员职责、支付控制、支持范围和审核流程，不要只根据“最高补偿”标题选择项目。' },
    ],
    scheduleTitle: '代孕付款时间表：资金何时到位？',
    scheduleIntro: '有偿代孕应遵循书面的付款时间表。意向父母可向独立的第三方信托入账，由其依据协议发放获批的分期款项和报销。发放时间取决于托管机构的流程和个案文件。',
    scheduleNote: '代孕付款时间表应以里程碑写入协议，可能涉及合同生效、用药或移植、确认妊娠或胎心、孕期后续节点、分娩、产后项目和最终结算。独立托管或信托机构可依据协议和提交材料发放获批补偿与报销。本页不发布家庭侧入账时间表，也不把家庭预算写成代孕妈妈收入。',
    scheduleCostLink: '代孕费用指南',
    scheduleCards: [
      { title: '机构如何管理代孕付款时间表', text: '已注资的第三方托管或信托机构可依据书面协议记录里程碑、发放获批款项并登记报销。Yunda Surrogacy（孕达代孕）可协调沟通和文件，账户管理由托管机构自行负责。' },
      { title: '孕期分期发放', text: '达到协议规定的里程碑和材料要求后，可发放获批的分期款项。诊所确认医疗节点，托管或信托机构按自身流程办理发放。应事先确认付款延迟或个案情况变化时该联系谁。' },
      { title: '报销与日常费用', text: '获批的旅程费用（如必要就诊期间的托育、医生要求的卧床支持、监测相关出行）可按协议要求的材料提交。应确认哪些项目需要事先批准、票据或医疗证明。' },
      { title: '独立托管合作方', text: '独立第三方机构可支持托管与保险协调，具体机构、服务范围和资金控制方式以书面协议及个案要求为准。' },
      { title: '最终结算', text: '分娩后完成结算，托管核对所有分期与报销。未使用资金按协议返还家庭，你的档案记录完整支付历史。' },
    ],
    protectionsTitle: '保险、托管与法律：保护你的补偿',
    protectionsIntro: '当保障体系清晰时，代孕补偿才更可靠。保险审查、法律协调、托管入账和书面报销规则有助于保护付款时间，并减少旅程中的不确定。',
    protections: [
      { title: '保险：为妊娠代孕量身设计', paragraphs: ['保险适配取决于个案。保险专业人士应针对旅程审查保单除外责任、自付额、共保、保费、理赔流程、补充方案和现金支付预案。保单名称或所在州本身不能证明已获得覆盖。'] },
      { title: '托管：按协议里程碑发放', paragraphs: [
        '第三方托管或信托机构可按协议规定的里程碑发放分期和获批报销。应确认谁持有资金、哪些发放需要材料、变化或延迟如何处理，以及何时提供最终结算。',
        '独立托管或信托机构可依据协议规定的里程碑和材料要求保管资金并发放获批分期或报销。应确认谁提供账单、哪些发放需要审批或票据、流程变化如何处理，以及如何完成最终结算。',
        '托管机构的服务范围、发放控制、账单和结算流程取决于托管方及书面协议。独立律师负责法律意见，保险专业人士负责保障问题。Yunda Surrogacy（孕达代孕）在支持范围内协调沟通和个案文件。',
      ] },
      { title: '法律：独立律师与亲权裁定', paragraphs: ['各方都应有独立律师。律师负责解释并起草协议、处理州别相关的亲权问题，并确定个案所需文件。Yunda Surrogacy（孕达代孕）围绕法律工作协调信息和时间安排，法律意见和法律步骤由律师提供并确认。'] },
      { title: '报销与文件管理', paragraphs: ['获批报销应与书面协议对应，并可能需要票据、医生证明、出行记录或其他材料。支付记录应显示项目、审批路径、发放日期及其与协议的关系。'] },
      { title: '为什么这种结构能建立信任', paragraphs: ['清晰的保障流程应明确托管机构、独立律师、保险专业人士、诊所和机构各自的职责范围。书面的付款和报销规则有助于追踪旅程，但协调服务不等于保障或付款承诺。'] },
    ],
    timelineTitle: '付款时间线：代孕妈妈是否按月领取报酬？何时开始发放？',
    timelineItems: [
      { title: '协议生效', lines: ['书面协议明确签约付款、津贴和材料要求。'] },
      { title: '用药、监测与移植', lines: ['任何用药、监测或移植相关项目都按协议和相应获批流程处理。'] },
      { title: '确认妊娠或胎心', lines: ['书面付款时间表可能在规定的妊娠节点后开始或继续发放基础补偿分期。'] },
      { title: '孕期后续里程碑', lines: ['福利、医疗事件项目和报销按协议、票据及专业材料处理。'] },
      { title: '分娩 + 产后', lines: ['剩余计划付款与获批报销按协议中说明的独立托管或信托流程完成。'] },
      { title: '最终结算', lines: ['托管方按协议核对发放、报销、未使用资金与支付记录。'] },
    ],
    timelineCta: '成为代孕妈妈',
    stateTitle: '客户费用预估与协议条款',
    stateIntro: '2026 年客户费用说明只是一个项目参考。加州与其他州可能在法律流程、保险适配、诊所资源、当地费用、出行、获批项目和协议条款上存在差异。',
    stateCards: [
      { title: '2026 年客户费用预估', amount: '$50,000', text: '当前资料列出 $50,000 基础补偿和预估 $11,000 福利/支持方案。这是审核用预估，不是普遍标准或保证报价。' },
      { title: '加州', amount: '州别相关', text: '应确认独立律师、保险审查、托管协调、获批报销和付款时间如何适用于加州旅程。' },
      { title: '美国其他州', amount: '州别相关', text: '应按州别、日期、项目、包含项目、可变费用、付款触发条件和书面协议比较，不要只看一个 headline 金额。' },
    ],
    faqTitle: '代孕补偿 FAQ：补偿、福利、付款、保险与州别差异',
    faqItems: [
      { q: '代孕妈妈会获得补偿吗？', a: '会。在美国大多数代孕项目中，代孕妈妈会获得结构化补偿与报销。条款会写入法律协议，并按明确时间线执行发放。' },
      { q: '代孕妈妈获得的是“工资”吗？', a: '通常不是传统工资，而是补偿方案。也就是说，付款依据里程碑和约定支持项目执行，而不是按小时计薪。' },
      { q: '代孕补偿可以按月发放吗？', a: '多数情况下可以。很多项目采用里程碑付款机制，基础补偿通常在关键妊娠确认后按月分期发放。' },
      { q: '如果发生流产，代孕妈妈还能拿到补偿吗？', a: '取决于妊娠阶段和合同条款。很多协议会明确已产生补偿如何处理，以及妊娠提前结束时的发放规则。' },
      { q: '代孕妈妈一般能拿多少补偿？', a: '金额会因经验、所在州和医疗因素而变化。最可靠的方式是看完整补偿包：基础补偿、津贴、福利和报销。' },
      { q: '代孕妈妈一年能赚多少？', a: '代孕补偿通常不是“固定年收入”，因为时间线会跨越多个月，且受匹配和诊所排期影响。更建议看整段旅程的预计总额。' },
      { q: '代孕整体能拿到多少？', a: '总体金额通常由基础补偿、里程碑福利以及合同约定的情境附加项共同组成。' },
      { q: '加州与其他州相比，补偿差异大吗？', a: '具体金额以客户费用说明、资格、获批项目、实际费用和书面协议为准；州别与个案细节需由相关专业人士审核。' },
      { q: '我作为代孕妈妈大概能拿多少？', a: '取决于你是首次还是有经验代孕、所在州、以及医疗和保险档案情况，也与是否顺利通过筛查和匹配有关。' },
      { q: '如果我符合资格并准备好了，补偿怎么更快明确？', a: '下一步通常是完成筛查、确认保险适配并审核拟定协议。补偿方案和付款触发条件写清楚后，金额和时间会更容易确认。' },
      { q: '代孕补偿与可报销费用有什么区别？', a: '补偿是对代孕妈妈角色、时间和孕程的支付。报销是对与旅程相关的获批支出的返还，可能需要票据、医生证明或其他材料。协议应在移植前分别列明两类项目。' },
      { q: '保险会如何影响代孕补偿和福利？', a: '保险审查可能影响医疗费用、保费、自付额、共保、理赔和补充保障的规划。具体旅程应由保险专业人士确认计划条款，保单名称本身不等于已确认覆盖。' },
      { q: '加州和其他州的代孕补偿为什么可能不同？', a: '州别可能影响法律流程、协议审核、诊所资源、保险适配、当地费用、出行和项目要求。应比较日期、州别、包含项目、可变费用、付款节点和书面协议。' },
      { q: '$142,750 是代孕妈妈的收入吗？', a: '不是。$142,750 是 2026 年准父母项目规划估算，用于家庭侧预算，不是代孕妈妈收入、基础补偿、福利总额或保证付款。' },
      { q: '机构如何管理代孕付款时间表？', a: '机构通常通过已注资的托管或信托账户管理代孕付款时间表。协议会定义付款里程碑、获批报销和时间节点。托管账户再按时间表发放资金，帮助代孕妈妈和意向父母清楚追踪付款。' },
    ],
    ctaTitle: '准备好安心了解补偿细节了吗？',
    ctaBody: '我们随时解答你的疑问，陪你理清每一步，让你始终感到被支持与尊重。',
    ctaButton: '开始代孕申请',
  },
}

const c = computed(() => translations[locale.value as 'en' | 'zh'] || translations.en)
const relatedGuides = computed(() => [
  {
    to: '/surrogate-requirements',
    title: locale.value === 'zh' ? '确认是否符合资格' : 'Check If You Qualify',
    description: locale.value === 'zh'
      ? '查看代孕妈妈候选人的健康、孕产史、生活方式和筛查要求。'
      : 'Review health, pregnancy history, lifestyle, and screening requirements for surrogate candidates.',
    image: '/images/pages/surrogate-requirements/requirements-overview.jpg',
  },
  {
    to: '/journey',
    title: locale.value === 'zh' ? '了解代孕旅程' : 'Understand the Journey',
    description: locale.value === 'zh'
      ? '了解补偿节点如何衔接申请、筛查、匹配、孕期和分娩。'
      : 'See how compensation milestones fit into application, screening, matching, pregnancy, and delivery.',
    image: '/images/pages/journey/hero.jpg',
  },
  {
    to: '/screening',
    title: locale.value === 'zh' ? '准备筛查流程' : 'Prepare for Screening',
    description: locale.value === 'zh'
      ? '了解医疗、心理、背景和病历审核如何衔接。'
      : 'Learn how medical, psychological, background, and records review fit together.',
    image: '/images/pages/screening/hero.jpg',
  },
])
const pagePath = '/surrogate-compensation'

const schemaCompensationItems = computed(() => [
  ...c.value.timelineItems.map((item, index) => ({
    position: index + 1,
    name: item.title,
    description: item.lines.join(' '),
    url: pagePath,
  })),
  ...c.value.packageBenefits.map((item, index) => ({
    position: c.value.timelineItems.length + index + 1,
    name: item.title,
    description: `${item.amount} ${item.subtitle}`.trim(),
    url: pagePath,
  })),
])

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: pagePath,
  name: c.value.heroTitle,
  description: c.value.seoDescription,
  about: 'Gestational carrier compensation, benefits, escrow, and payment schedule',
  audience: 'Potential gestational carriers / surrogate applicants',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  dateModified: '2026-12-09',
  service: {
    name: 'Gestational Carrier Compensation Guidance',
    serviceType: 'Gestational carrier compensation and escrow guidance',
    areaServed: ['California', 'United States'],
    audience: 'Potential gestational carriers / surrogate applicants',
    description: 'Guidance on gestational carrier compensation, surrogate pay, benefits, payment schedule, escrow coordination, reimbursements, insurance review, legal coordination, and pregnancy milestone payments.',
  },
  breadcrumbs: [
    { name: 'Home', url: '/' },
    { name: 'For Surrogates', url: '/surrogates' },
    { name: 'Surrogate Compensation', url: pagePath },
  ],
  faqs: c.value.faqItems.map(item => ({
    question: item.q,
    answer: item.a,
  })),
  itemList: {
    name: 'Payment Timeline and Benefits List',
    description: c.value.timelineTitle,
    items: schemaCompensationItems.value,
  },
}))

function highlightAmounts(line: string) {
  return line.replace(/\$\d[\d,]*(\+)?(\/[a-z\u4E00-\u9FFF]+)?/gi, '<span class="benefit-amount">$&</span>')
}

const openFaqSet = ref(new Set<number>())

function toggleFaq(index: number) {
  const next = new Set(openFaqSet.value)
  if (next.has(index))
    next.delete(index)
  else
    next.add(index)
  openFaqSet.value = next
}

function isFaqOpen(index: number) {
  return openFaqSet.value.has(index)
}

useHead(() => ({
  title: c.value.seoTitle,
  meta: [{ name: 'description', content: c.value.seoDescription }],
  link: [{ rel: 'preload', as: 'image', type: 'image/avif', href: '/images/pages/surrogate-compensation/hero-clinic-768.avif', imagesrcset: HERO_AVIF_SRCSET, imagesizes: HERO_SIZES, fetchpriority: 'high' }],
}))

useHead(() => ({
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-surrogate-compensation-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="benefit-page min-h-screen text-[var(--yunda-bark)]">
    <AppHeader />
    <BreadcrumbNav
      :items="[
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈' : 'For Surrogates' },
        { label: locale === 'zh' ? '代孕妈妈补偿' : 'Surrogate Compensation' },
      ]"
    />

    <main>
      <!-- 第一屏：对照 docx + 设计稿 -->
      <section class="benefit-hero benefit-section-spacing relative isolate w-full overflow-hidden">
        <div class="benefit-section-inner relative z-10 mx-auto max-w-[1400px]">
          <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-10 xl:gap-14">
            <div class="lg:pr-2">
              <h1 class="benefit-type-h1 max-w-[620px]">
                {{ c.heroTitle }}
              </h1>
              <p class="benefit-type-hero-lead mt-5 max-w-[600px] text-[var(--yunda-bark)]/90 lg:mt-6">
                {{ c.heroSubtitle }}
              </p>

              <div class="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
                <div
                  v-for="(feature, index) in c.features"
                  :key="`feature-${index}`"
                  class="flex flex-col items-center text-center"
                >
                  <img
                    :src="PAGE_ASSETS.heroFeatures[index]"
                    alt=""
                    class="h-14 w-14 object-contain sm:h-16 sm:w-16 lg:h-[4.5rem] lg:w-[4.5rem]"
                    loading="lazy"
                  >
                  <p class="benefit-type-caption mt-4 text-[var(--yunda-bark)]">
                    {{ feature }}
                  </p>
                </div>
              </div>

              <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a
                  href="#compensation-overview"
                  class="benefit-hero-cta-primary yunda-type-button inline-flex min-h-[52px] w-full items-center justify-center rounded-[6px] px-6 py-3.5 shadow-sm transition-opacity hover:opacity-95 sm:min-w-[220px] sm:w-auto lg:min-w-[240px]"
                >
                  {{ c.primaryCta }}
                </a>
                <NuxtLink
                  :to="localePath('/be-surrogate')"
                  class="benefit-hero-cta-secondary yunda-type-button inline-flex min-h-[52px] w-full items-center justify-center rounded-[6px] border-2 px-6 py-3.5 transition-colors hover:opacity-90 sm:min-w-[220px] sm:w-auto lg:min-w-[260px]"
                >
                  {{ c.secondaryCta }}
                </NuxtLink>
              </div>
            </div>

            <div class="benefit-hero-visual relative min-h-[360px] sm:min-h-[420px] lg:min-h-[500px]">
              <div aria-hidden="true" class="benefit-hero-arch pointer-events-none absolute inset-y-0 right-0 w-[88%] max-w-[520px]" />
              <OptimizedPicture
                :src="PAGE_ASSETS.hero"
                :srcset="HERO_SRCSET"
                :avif-srcset="HERO_AVIF_SRCSET"
                :sizes="HERO_SIZES"
                :alt="c.heroImageAlt"
                :width="896"
                :height="1082"
                picture-class="contents"
                img-class="benefit-hero-photo relative z-[1] ml-auto h-full w-[92%] max-w-[540px] object-cover object-[center_28%] sm:w-[88%]"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              />
              <div class="benefit-hero-pay-card absolute bottom-4 right-2 z-[2] sm:bottom-6 sm:right-4">
                <p class="benefit-hero-pay-label">
                  {{ c.heroPayLabelLine1 }}<br>{{ c.heroPayLabelLine2 }}
                </p>
                <p class="benefit-hero-pay-amount">
                  {{ c.heroPayAmount }}
                </p>
              </div>
            </div>
          </div>

          <div class="benefit-onpage mt-6 overflow-hidden rounded-[16px] lg:mt-8 lg:rounded-[18px]">
            <div class="benefit-onpage-grid">
              <div class="benefit-onpage-heading px-5 py-6 sm:px-6 lg:px-8 lg:py-7">
                <p class="benefit-type-onpage-heading">
                  {{ c.onPageTitleLine1 }}<br>{{ c.onPageTitleLine2 }}
                </p>
              </div>
              <div
                v-for="(item, index) in c.onPageItems"
                :key="`onpage-${index}`"
                class="benefit-onpage-item flex flex-col items-center px-4 py-6 text-center sm:px-5 lg:px-6 lg:py-7"
              >
                <span class="benefit-onpage-check inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full sm:h-9 sm:w-9">
                  <Icon name="radix-icons:check" class="h-4 w-4 text-white sm:h-5 sm:w-5" />
                </span>
                <p class="benefit-type-caption mt-3.5 text-[var(--yunda-bark)]">
                  {{ item }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="mt-8 lg:mt-10">
        <SeoTrustNote
          :updated="c.trustUpdated"
          :reviewed-by="c.trustReviewedBy"
          :note="c.trustNote"
          :sources="[
            { label: c.trustSourceApply, href: localePath('/be-surrogate') },
            { label: c.trustSourceRequirements, href: localePath('/surrogate-requirements') },
            { label: c.trustSourceProtection, href: localePath('/surrogacy-protection-california') },
            { label: c.trustSourceAsrm, href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/' },
          ]"
        />
      </div>

      <!-- 第二屏：对照 docx image3 + image4 -->
      <section id="compensation-overview" class="benefit-section benefit-section-after-hero scroll-mt-28 w-full">
        <div class="benefit-overview-panel">
          <div class="benefit-section-inner mx-auto max-w-[1400px]">
            <div class="benefit-overview-block text-center">
              <h2 class="benefit-section-title">
                {{ c.overviewTitle }}
              </h2>
              <p class="benefit-type-intro mx-auto mt-4 max-w-3xl lg:mt-5">
                {{ c.overviewIntro }}
              </p>
              <p class="benefit-type-intro mx-auto mt-3 max-w-3xl">
                {{ c.overviewIntro2 }}
              </p>

              <div class="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
                <article
                  v-for="(card, index) in c.overviewCards"
                  :key="`overview-${index}`"
                  class="benefit-overview-card flex h-full flex-col items-center rounded-[20px] px-5 py-7 text-center sm:px-6 sm:py-8"
                >
                  <img
                    :src="PAGE_ASSETS.overview[index]"
                    alt=""
                    class="benefit-overview-icon h-[3.75rem] w-[3.75rem] object-contain lg:h-[4.5rem] lg:w-[4.5rem]"
                    loading="lazy"
                  >
                  <h3 class="benefit-type-card-title mt-5">
                    {{ card.title }}
                  </h3>
                  <p class="benefit-type-amount mt-3 text-[28px] lg:text-[32px]">
                    {{ card.amount }}
                  </p>
                  <p class="benefit-type-card-body mt-3 text-[var(--yunda-bark)]/84">
                    {{ card.text }}
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>

        <div class="benefit-payment-panel">
          <div class="benefit-section-inner mx-auto max-w-[1400px]">
            <div class="benefit-payment-block text-center">
              <h3 class="benefit-type-subsection-title">
                {{ c.paymentTitle }}
              </h3>
              <div class="mt-6 grid gap-4 text-left lg:mt-8 lg:grid-cols-3 lg:gap-5">
                <article
                  v-for="(step, index) in c.paymentSteps"
                  :key="`payment-${index}`"
                  class="benefit-payment-step rounded-[20px] px-5 py-5 sm:px-6 sm:py-6"
                >
                  <div class="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 sm:gap-x-4 sm:gap-y-2.5">
                    <span class="benefit-payment-step-badge col-start-1 row-start-1 inline-flex h-7 w-7 items-center justify-center rounded-full font-bold leading-none text-white sm:h-8 sm:w-8">
                      {{ index + 1 }}
                    </span>
                    <img
                      :src="PAGE_ASSETS.paymentSteps[index]"
                      alt=""
                      class="benefit-payment-icon col-start-1 row-start-2 h-11 w-11 object-contain sm:h-12 sm:w-12 lg:h-[3.25rem] lg:w-[3.25rem]"
                      loading="lazy"
                    >
                    <div class="col-start-2 row-span-2 row-start-1 min-w-0 self-center sm:self-start sm:pt-1">
                      <h4 class="benefit-type-card-title">
                        {{ step.title }}
                      </h4>
                      <p class="benefit-type-card-body mt-2 text-[var(--yunda-bark)]/86">
                        {{ step.text }}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 第三屏：对照 docx image5 -->
      <section id="compensation-package" class="benefit-section benefit-package-section w-full">
        <div class="benefit-section-inner mx-auto max-w-[1400px]">
          <div class="benefit-package-block text-center">
            <h2 class="benefit-section-title">
              {{ c.packageTitle }}
            </h2>
            <p class="benefit-type-intro mx-auto mt-4 max-w-3xl lg:mt-5">
              {{ c.packageIntro }}
            </p>

            <div class="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
              <article
                v-for="(item, index) in c.packageBenefits"
                :key="`benefit-${index}`"
                class="benefit-package-card flex h-full flex-col items-center rounded-[20px] px-5 py-7 text-center sm:px-6 sm:py-8"
              >
                <img
                  :src="PAGE_ASSETS.benefits[index]"
                  alt=""
                  class="benefit-package-icon h-[3.75rem] w-[3.75rem] object-contain lg:h-[4.5rem] lg:w-[4.5rem]"
                  loading="lazy"
                >
                <h3 class="benefit-type-card-title mt-5">
                  {{ item.title }}
                </h3>
                <p class="benefit-type-card-body mt-2 text-[var(--yunda-bark)]/72">
                  {{ item.subtitle }}
                </p>
                <p class="benefit-type-amount mt-3 text-[26px] lg:text-[30px]">
                  {{ item.amount }}
                </p>
              </article>
            </div>

            <article class="benefit-payment-step mt-5 rounded-[20px] px-5 py-6 text-left sm:px-7 sm:py-7 lg:mt-6">
              <h3 class="benefit-type-card-title">
                {{ c.addonsTitle }}
              </h3>
              <p class="benefit-type-card-body mt-3 text-[var(--yunda-bark)]/86">
                {{ c.addonsBody }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- 影响补偿的因素（原 /surrogate-compensation 保留段落） -->
      <section id="compensation-factors" class="benefit-section benefit-package-section scroll-mt-28 w-full">
        <div class="benefit-section-inner mx-auto max-w-[1400px]">
          <div class="text-center">
            <h2 class="benefit-section-title mx-auto max-w-4xl">
              {{ c.factorsTitle }}
            </h2>
            <p class="benefit-type-intro mx-auto mt-4 max-w-3xl lg:mt-5">
              {{ c.factorsIntro }}
            </p>
          </div>
          <div class="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2 lg:gap-5">
            <article
              v-for="(factor, index) in c.factors"
              :key="`factor-${index}`"
              class="benefit-payment-step rounded-[20px] px-5 py-6 sm:px-7 sm:py-7"
            >
              <div class="flex items-start gap-3 sm:gap-4">
                <span class="benefit-payment-step-badge mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-bold leading-none text-white sm:h-8 sm:w-8">
                  {{ index + 1 }}
                </span>
                <div class="min-w-0">
                  <h3 class="benefit-type-card-title">
                    {{ factor.title }}
                  </h3>
                  <p class="benefit-type-card-body mt-2 text-[var(--yunda-bark)]/86">
                    {{ factor.text }}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 第四屏：对照 docx image5 + image6 -->
      <section id="payment-timeline" class="benefit-section benefit-timeline-section w-full">
        <div class="benefit-section-inner mx-auto max-w-[1400px]">
          <h2 class="benefit-section-title benefit-section-title--long mx-auto mb-8 max-w-4xl text-center lg:mb-10">
            {{ c.timelineTitle }}
          </h2>

          <div class="benefit-timeline-panel overflow-hidden rounded-[24px] px-4 py-8 sm:px-6 sm:py-10 lg:rounded-[28px] lg:px-10 lg:py-12">
            <div class="benefit-timeline-track relative lg:mt-2">
              <div class="benefit-timeline-rail hidden lg:block" aria-hidden="true">
                <div class="benefit-timeline-line" />
              </div>

              <div class="benefit-timeline-steps grid grid-cols-1 gap-5 lg:grid-cols-7 lg:gap-3">
                <article
                  v-for="(item, index) in c.timelineItems"
                  :key="`timeline-${index}`"
                  class="benefit-timeline-step relative flex flex-col items-center text-center lg:items-center"
                >
                  <div class="benefit-timeline-node-wrap flex w-full items-center justify-center">
                    <div
                      class="benefit-timeline-node relative z-[2] flex items-center justify-center rounded-full"
                      :class="index === 3 ? 'benefit-timeline-node--featured' : ''"
                    >
                      <img
                        :src="PAGE_ASSETS.timeline[index]"
                        alt=""
                        class="benefit-timeline-icon object-contain"
                        :class="index === 3 ? 'h-10 w-10 lg:h-12 lg:w-12' : 'h-8 w-8 lg:h-10 lg:w-10'"
                        loading="lazy"
                      >
                    </div>
                  </div>
                  <h3 class="benefit-type-card-title benefit-type-card-title--compact mt-4 lg:mt-5">
                    {{ item.title }}
                  </h3>
                  <div class="mt-2 grid w-full max-w-[220px] gap-1.5 px-1 lg:max-w-none">
                    <p
                      v-for="(line, lineIndex) in item.lines"
                      :key="`timeline-line-${index}-${lineIndex}`"
                      class="benefit-type-caption text-[var(--yunda-bark)]/88"
                      v-html="highlightAmounts(line)"
                    />
                  </div>
                  <span
                    v-if="index < c.timelineItems.length - 1"
                    class="benefit-timeline-mobile-connector mt-5 block h-8 w-px bg-[color-mix(in_srgb,var(--benefit-timeline-gold)_70%,transparent)] lg:hidden"
                    aria-hidden="true"
                  />
                </article>
              </div>
            </div>

            <div class="mt-9 flex justify-center lg:mt-11">
              <NuxtLink
                :to="localePath('/be-surrogate')"
                class="benefit-timeline-cta yunda-type-button inline-flex min-h-[52px] items-center justify-center rounded-[8px] px-10 py-3.5 uppercase shadow-sm transition-opacity hover:opacity-95 lg:min-h-[56px] lg:px-14"
              >
                {{ c.timelineCta }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>

      <!-- 付款时间表（原 /surrogate-compensation 保留段落） -->
      <section id="payment-schedule" class="benefit-section benefit-package-section scroll-mt-28 w-full">
        <div class="benefit-section-inner mx-auto max-w-[1400px]">
          <div class="text-center">
            <h2 class="benefit-section-title mx-auto max-w-4xl">
              {{ c.scheduleTitle }}
            </h2>
            <p class="benefit-type-intro mx-auto mt-4 max-w-3xl lg:mt-5">
              {{ c.scheduleIntro }}
            </p>
            <p class="benefit-type-intro mx-auto mt-3 max-w-3xl">
              {{ c.scheduleNote }}
              <NuxtLink :to="localePath('/surrogacy-cost')" class="font-semibold text-[var(--yunda-maple)] underline underline-offset-4">
                {{ c.scheduleCostLink }}
              </NuxtLink>
            </p>
          </div>
          <div class="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
            <article
              v-for="(card, index) in c.scheduleCards"
              :key="`schedule-${index}`"
              class="benefit-package-card flex h-full flex-col rounded-[20px] px-5 py-6 text-left sm:px-6 sm:py-7"
            >
              <h3 class="benefit-type-card-title">
                {{ card.title }}
              </h3>
              <p class="benefit-type-card-body mt-3 text-[var(--yunda-bark)]/86">
                {{ card.text }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- 保险、托管与法律（原 /surrogate-compensation 保留段落） -->
      <section id="protections" class="benefit-section benefit-package-section scroll-mt-28 w-full">
        <div class="benefit-section-inner mx-auto max-w-[1400px]">
          <div class="text-center">
            <h2 class="benefit-section-title mx-auto max-w-4xl">
              {{ c.protectionsTitle }}
            </h2>
            <p class="benefit-type-intro mx-auto mt-4 max-w-3xl lg:mt-5">
              {{ c.protectionsIntro }}
            </p>
          </div>
          <div class="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2 lg:gap-5">
            <article
              v-for="(item, index) in c.protections"
              :key="`protection-${index}`"
              class="benefit-payment-step rounded-[20px] px-5 py-6 text-left sm:px-7 sm:py-7"
              :class="index === c.protections.length - 1 ? 'lg:col-span-2' : ''"
            >
              <h3 class="benefit-type-card-title">
                {{ item.title }}
              </h3>
              <p
                v-for="(paragraph, paragraphIndex) in item.paragraphs"
                :key="`protection-${index}-${paragraphIndex}`"
                class="benefit-type-card-body mt-3 text-[var(--yunda-bark)]/86"
              >
                {{ paragraph }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- 第五屏：对照 docx image7 -->
      <section id="state-pay" class="benefit-section benefit-state-section w-full">
        <div class="benefit-section-inner mx-auto max-w-[1400px]">
          <div class="benefit-state-block text-center">
            <h2 class="benefit-section-title">
              {{ c.stateTitle }}
            </h2>
            <p class="benefit-type-intro mx-auto mt-4 max-w-3xl lg:mt-5">
              {{ c.stateIntro }}
            </p>

            <div class="mx-auto mt-8 grid max-w-xl items-stretch gap-4 lg:mt-10">
              <article
                v-for="(card, index) in c.stateCards"
                :key="`state-${index}`"
                class="benefit-state-card relative flex h-full flex-col items-center rounded-[20px] px-5 py-7 text-center sm:px-6 sm:py-8"
              >
                <span
                  v-if="index === 1"
                  class="benefit-state-badge absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center rounded-full"
                  aria-hidden="true"
                >
                  <Icon name="radix-icons:star-filled" class="h-3.5 w-3.5 text-white" />
                </span>
                <img
                  :src="PAGE_ASSETS.states[index]"
                  alt=""
                  class="benefit-state-icon h-16 w-16 object-contain lg:h-[4.5rem] lg:w-[4.5rem]"
                  loading="lazy"
                >
                <h3 class="benefit-type-card-title mt-5">
                  {{ card.title }}
                </h3>
                <p class="benefit-type-state-amount mt-3">
                  {{ card.amount }}
                </p>
                <p class="benefit-type-card-body mt-3 text-[var(--yunda-bark)]/84">
                  {{ card.text }}
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- 第六屏：对照 docx image8 -->
      <section id="faq" class="benefit-section benefit-faq-section w-full">
        <div class="benefit-section-inner mx-auto max-w-[1400px]">
          <div class="benefit-faq-block text-center">
            <h2 class="benefit-section-title benefit-section-title--faq mx-auto max-w-5xl">
              {{ c.faqTitle }}
            </h2>

            <div class="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:mt-10 lg:gap-4">
              <article
                v-for="(item, index) in c.faqItems"
                :key="`faq-${index}`"
                class="benefit-faq-item rounded-[16px]"
              >
                <button
                  type="button"
                  class="benefit-faq-trigger flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-[1.125rem]"
                  :aria-expanded="isFaqOpen(index)"
                  @click="toggleFaq(index)"
                >
                  <h3 class="benefit-type-faq-question">
                    {{ item.q }}
                  </h3>
                  <span class="benefit-faq-toggle shrink-0 leading-none" aria-hidden="true">
                    {{ isFaqOpen(index) ? '−' : '+' }}
                  </span>
                </button>
                <div
                  v-show="isFaqOpen(index)"
                  class="benefit-faq-answer border-t border-[color-mix(in_srgb,var(--yunda-bark)_10%,transparent)] px-5 pb-5 pt-3 sm:px-6 sm:pb-6 sm:pt-4"
                >
                  <p class="benefit-type-faq-answer">
                    {{ item.a }}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <RelatedGuides
        :title="locale === 'zh' ? '继续确认补偿、资格与申请节奏' : 'Continue With Pay, Eligibility, and Application Timing'"
        :intro="locale === 'zh' ? '了解福利与补偿后，建议继续确认自己是否符合基础资格、筛查会包含什么，以及申请后每个阶段如何推进。' : 'After reviewing pay and benefits, confirm basic eligibility, screening expectations, and how each application stage moves forward.'"
        :links="relatedGuides"
      />

      <!-- 第七屏：对照 docx image10 -->
      <section class="benefit-section benefit-cta-section benefit-section--last w-full">
        <div class="benefit-section-inner mx-auto max-w-[1400px]">
          <div class="benefit-cta overflow-hidden rounded-[24px] lg:rounded-[28px]">
            <div class="grid lg:grid-cols-2 lg:items-stretch">
              <div class="benefit-cta-copy flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 xl:px-14">
                <h2 class="benefit-section-title benefit-section-title--faq max-w-xl">
                  {{ c.ctaTitle }}
                </h2>
                <p class="benefit-type-intro mt-4 max-w-lg lg:mt-5">
                  {{ c.ctaBody }}
                </p>
                <NuxtLink
                  :to="localePath('/be-surrogate')"
                  class="benefit-cta-button yunda-type-button mt-8 inline-flex w-full min-h-[52px] items-center justify-center gap-2 rounded-[8px] px-8 py-3.5 shadow-sm transition-opacity hover:opacity-95 sm:w-fit lg:min-h-[56px]"
                >
                  <span>{{ c.ctaButton }}</span>
                  <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
                </NuxtLink>
              </div>

              <div class="benefit-cta-visual relative min-h-[260px] overflow-hidden sm:min-h-[300px] lg:min-h-[360px]">
                <OptimizedPicture
                  :src="PAGE_ASSETS.cta"
                  :avif-src="avifSrc(PAGE_ASSETS.cta)"
                  :alt="c.ctaTitle"
                  :width="1068"
                  :height="601"
                  picture-class="contents"
                  img-class="benefit-cta-photo-base absolute inset-0 h-full w-full scale-[1.06] object-cover object-[58%_center]"
                  loading="lazy"
                  decoding="async"
                />
                <OptimizedPicture
                  :src="PAGE_ASSETS.cta"
                  :avif-src="avifSrc(PAGE_ASSETS.cta)"
                  alt=""
                  :width="1068"
                  :height="601"
                  picture-class="contents"
                  img-class="benefit-cta-photo-blur pointer-events-none absolute inset-0 h-full w-full scale-[1.06] object-cover object-[58%_center]"
                  loading="lazy"
                  decoding="async"
                />
                <div aria-hidden="true" class="benefit-cta-photo-fade pointer-events-none absolute inset-0" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.benefit-page {
  --benefit-px: 1.5rem;
  --benefit-px-lg: 2.5rem;
  --benefit-hero-pt: 1.5rem;
  --benefit-hero-pt-lg: 2rem;
  --benefit-hero-pb: 0;
  --benefit-hero-pb-lg: 0;
  --benefit-gap-after-hero: 2.5rem;
  --benefit-gap-after-hero-lg: 3.5rem;
  --benefit-gap: 2.5rem;
  --benefit-gap-lg: 3.5rem;
  --benefit-title-gap: 0;
  --benefit-last-pb: 2.5rem;
  --benefit-last-pb-lg: 3.5rem;
  --benefit-cream: #f9f1e7;
  --benefit-cream-soft: #fdf8f1;
  --benefit-cream-card: #faf4ea;
  --benefit-payment-badge: #b5ad96;
  --benefit-timeline-gold: #c4a86c;
  --benefit-timeline-cta: #a8946a;
  --benefit-sage: #d4ddd6;
  --benefit-sage-deep: #c8d3cb;
  --benefit-panel: #e8ece9;
  background: #fff;
}

.benefit-section-inner {
  padding-left: var(--benefit-px);
  padding-right: var(--benefit-px);
}

.benefit-hero {
  background: #fff;
}

.benefit-section-spacing {
  padding-top: var(--benefit-hero-pt);
  padding-bottom: var(--benefit-hero-pb);
}

.benefit-section {
  padding-top: var(--benefit-gap);
}

.benefit-section.benefit-section-after-hero {
  padding-top: var(--benefit-gap-after-hero);
}

.benefit-section--last {
  padding-bottom: var(--benefit-last-pb);
}

/* 排版对齐：PDF 专题落地页 Token（/surrogacy-process 同级）+ 全局字号 */
.benefit-type-h1 {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 2.375rem;
  line-height: 1.1;
  color: var(--yunda-bark);
}

.benefit-type-hero-lead {
  font-family: var(--font-text);
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--yunda-bark);
}

.benefit-section-title {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 1.875rem;
  line-height: 1.15;
  color: var(--yunda-bark);
}

.benefit-section-title--long,
.benefit-section-title--faq {
  /* 语义修饰类：字号与 .benefit-section-title 相同 */
  font-size: inherit;
  line-height: inherit;
}

.benefit-type-intro {
  font-family: var(--font-text);
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.7;
  color: color-mix(in srgb, var(--yunda-bark) 88%, transparent);
}

.benefit-type-card-title {
  font-family: var(--font-text);
  font-weight: 700;
  font-size: 1.25rem;
  line-height: 1.25;
  color: var(--yunda-bark);
}

.benefit-type-card-title--compact {
  font-size: 1rem;
  line-height: 1.25;
}

.benefit-type-card-body {
  font-family: var(--font-text);
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--yunda-bark);
}

.benefit-type-subsection-title {
  font-family: var(--font-text);
  font-weight: 700;
  font-size: 1.25rem;
  line-height: 1.25;
  color: var(--yunda-bark);
}

.benefit-type-caption {
  font-family: var(--font-text);
  font-weight: 400;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--yunda-bark);
}

.benefit-type-onpage-heading {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 1.25rem;
  line-height: 1.25;
  color: var(--yunda-bark);
}

.benefit-type-amount {
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1;
  color: var(--yunda-maple);
}

.benefit-type-faq-question {
  font-family: var(--font-text);
  font-weight: 700;
  font-size: 1rem;
  line-height: 1.25;
  color: var(--yunda-bark);
}

.benefit-type-faq-answer {
  font-family: var(--font-text);
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.7;
  color: color-mix(in srgb, var(--yunda-bark) 86%, transparent);
}

.benefit-section-warm {
  background: var(--benefit-cream-soft);
}

.benefit-overview-panel {
  background: #fff;
  padding-bottom: 2.5rem;
}

.benefit-payment-panel {
  background: #fff;
  padding-top: 0;
  padding-bottom: 0;
}

.benefit-package-section {
  background: #fff;
}

.benefit-timeline-section {
  background: #fff;
}

.benefit-timeline-panel {
  background: var(--benefit-sage);
}

.benefit-timeline-rail {
  position: absolute;
  top: 0;
  left: 7.5%;
  right: 7.5%;
  z-index: 0;
  height: var(--benefit-timeline-node-row);
  pointer-events: none;
}

.benefit-timeline-line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  transform: translateY(-50%);
  background: color-mix(in srgb, var(--benefit-timeline-gold) 82%, #fff 18%);
}

.benefit-timeline-line::before {
  content: '';
  position: absolute;
  inset: -4px 0;
  background-image: radial-gradient(
    circle,
    color-mix(in srgb, var(--benefit-timeline-gold) 90%, #fff 10%) 2.5px,
    transparent 2.6px
  );
  background-size: calc(100% / 6) 100%;
  background-repeat: repeat-x;
  background-position: center;
}

.benefit-timeline-track {
  --benefit-timeline-node-row: 5rem;
}

.benefit-timeline-node-wrap {
  height: var(--benefit-timeline-node-row);
}

@media (max-width: 1023px) {
  .benefit-timeline-node-wrap {
    height: auto;
    min-height: 4.75rem;
  }

  .benefit-timeline-node--featured {
    width: 5.5rem;
    height: 5.5rem;
  }
}

.benefit-timeline-steps {
  position: relative;
  z-index: 1;
}

.benefit-timeline-node {
  width: 4.75rem;
  height: 4.75rem;
  background: var(--benefit-cream-card);
  border: 1.5px solid color-mix(in srgb, var(--benefit-timeline-gold) 88%, #fff 12%);
  box-shadow: none;
}

.benefit-timeline-node--featured {
  width: 6.5rem;
  height: 6.5rem;
}

.benefit-timeline-cta {
  background: var(--benefit-timeline-cta);
  color: #fff;
}

@media (min-width: 1024px) {
  .benefit-timeline-track {
    --benefit-timeline-node-row: 7.25rem;
  }

  .benefit-timeline-node {
    width: 5.5rem;
    height: 5.5rem;
  }

  .benefit-timeline-node--featured {
    width: 7.25rem;
    height: 7.25rem;
  }
}

@media (min-width: 1024px) {
  .benefit-overview-panel {
    padding-bottom: 3.5rem;
  }
}

.benefit-onpage {
  background: var(--benefit-sage);
  border: 1px solid color-mix(in srgb, var(--yunda-bark) 8%, transparent);
}

.benefit-onpage-grid {
  display: grid;
  grid-template-columns: 1fr;
}

.benefit-onpage-heading,
.benefit-onpage-item {
  border-bottom: 1px solid color-mix(in srgb, var(--yunda-bark) 14%, transparent);
}

.benefit-onpage-item:last-child {
  border-bottom: none;
}

.benefit-onpage-check {
  background: var(--yunda-maple);
}

.benefit-hero-visual {
  isolation: isolate;
}

.benefit-hero-arch {
  border-radius: 999px 0 0 999px;
  background: var(--benefit-sage);
}

.benefit-hero-photo {
  min-height: 360px;
  border-radius: 0;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 18%, #000 100%);
  mask-image: linear-gradient(to right, transparent 0%, #000 18%, #000 100%);
}

.benefit-hero-pay-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 9.75rem;
  min-height: 9.75rem;
  padding: 1rem 0.75rem;
  border-radius: 14px;
  background: var(--benefit-sage);
  border: none;
  box-shadow: 0 6px 20px rgba(55, 40, 25, 0.1);
  text-align: center;
}

.benefit-hero-pay-label {
  font-family: var(--font-text);
  font-weight: 500;
  font-size: 0.75rem;
  line-height: 1.35;
  color: var(--yunda-bark);
}

.benefit-hero-pay-amount {
  margin-top: 0.5rem;
  font-family: var(--font-text);
  font-weight: 700;
  font-size: 1.625rem;
  line-height: 1;
  color: var(--yunda-maple);
}

@media (min-width: 640px) {
  .benefit-hero-pay-card {
    width: 10.5rem;
    min-height: 10.5rem;
    padding: 1.125rem 0.875rem;
    border-radius: 16px;
  }

  .benefit-hero-pay-label {
    font-size: 0.8125rem;
    line-height: 1.4;
  }

  .benefit-hero-pay-amount {
    margin-top: 0.625rem;
    font-size: 1.875rem;
  }
}

.benefit-hero-cta-primary {
  background: var(--yunda-maple);
  color: #fff;
}

.benefit-hero-cta-secondary {
  border-color: var(--yunda-maple);
  background: #fff;
  color: var(--yunda-maple);
}

.benefit-overview-icon,
.benefit-payment-icon,
.benefit-package-icon,
.benefit-timeline-icon {
  display: block;
  mix-blend-mode: darken;
}

.benefit-overview-card {
  background: var(--benefit-cream-card);
  border: 1px solid color-mix(in srgb, var(--benefit-timeline-gold) 28%, #ebe4d8);
  box-shadow: none;
}

.benefit-payment-step {
  background: var(--benefit-cream-card);
  border: none;
  box-shadow: none;
}

.benefit-payment-step-badge {
  background: var(--benefit-payment-badge);
  font-family: var(--font-text);
  font-size: 0.8125rem;
}

.benefit-package-card {
  background: var(--benefit-cream-card);
  border: 1px solid color-mix(in srgb, var(--benefit-timeline-gold) 28%, #ebe4d8);
  box-shadow: none;
}

.benefit-state-section {
  background: #fff;
}

.benefit-faq-section {
  background: #fff;
}

.benefit-faq-item {
  background: var(--benefit-cream-card);
  border: 1px solid color-mix(in srgb, var(--benefit-timeline-gold) 32%, #ebe4d8);
  box-shadow: none;
}

.benefit-faq-trigger {
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
}

.benefit-faq-item {
  overflow: hidden;
}

.benefit-faq-toggle {
  width: 1.75rem;
  font-family: var(--font-text);
  font-size: 1.375rem;
  font-weight: 300;
  color: color-mix(in srgb, var(--yunda-bark) 72%, transparent);
  text-align: center;
}

.benefit-state-card {
  background: var(--benefit-cream-card);
  border: none;
  box-shadow: none;
}

.benefit-type-state-amount {
  font-family: var(--font-text);
  font-weight: 700;
  font-size: 1.625rem;
  line-height: 1;
  color: var(--yunda-bark);
}

@media (min-width: 1024px) {
  .benefit-type-state-amount {
    font-size: 1.875rem;
  }
}

.benefit-state-badge {
  background: var(--benefit-timeline-gold);
}

.benefit-state-icon {
  display: block;
  mix-blend-mode: darken;
}

.benefit-cta-section {
  background: #fff;
}

.benefit-cta {
  background: var(--benefit-cream-card);
  border: none;
  box-shadow: 0 10px 32px rgba(55, 40, 25, 0.07);
}

.benefit-cta-button {
  background: var(--yunda-maple);
  color: #fff;
}

.benefit-cta-photo-blur {
  filter: blur(12px);
  -webkit-mask-image: linear-gradient(
    to right,
    #000 0%,
    rgba(0, 0, 0, 0.88) 18%,
    rgba(0, 0, 0, 0.45) 34%,
    transparent 52%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to right,
    #000 0%,
    rgba(0, 0, 0, 0.88) 18%,
    rgba(0, 0, 0, 0.45) 34%,
    transparent 52%,
    transparent 100%
  );
}

.benefit-cta-photo-fade {
  background: linear-gradient(
    to right,
    var(--benefit-cream-card) 0%,
    color-mix(in srgb, var(--benefit-cream-card) 94%, transparent) 12%,
    color-mix(in srgb, var(--benefit-cream-card) 55%, transparent) 22%,
    color-mix(in srgb, var(--benefit-cream-card) 12%, transparent) 36%,
    transparent 48%,
    transparent 100%
  );
}

@media (max-width: 1023px) {
  .benefit-cta-photo-blur {
    -webkit-mask-image: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(0, 0, 0, 0.35) 55%,
      rgba(0, 0, 0, 0.75) 78%,
      #000 100%
    );
    mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.35) 55%, rgba(0, 0, 0, 0.75) 78%, #000 100%);
  }

  .benefit-cta-photo-fade {
    background: linear-gradient(
      to bottom,
      transparent 0%,
      color-mix(in srgb, var(--benefit-cream-card) 18%, transparent) 58%,
      color-mix(in srgb, var(--benefit-cream-card) 72%, transparent) 78%,
      var(--benefit-cream-card) 100%
    );
  }
}

:deep(.benefit-amount) {
  color: var(--yunda-maple);
  font-weight: 600;
}

@media (min-width: 1024px) {
  .benefit-section-inner {
    padding-left: var(--benefit-px-lg);
    padding-right: var(--benefit-px-lg);
  }

  .benefit-section-spacing {
    padding-top: var(--benefit-hero-pt-lg);
    padding-bottom: var(--benefit-hero-pb-lg);
  }

  .benefit-section.benefit-section-after-hero {
    padding-top: var(--benefit-gap-after-hero-lg);
  }

  .benefit-section {
    padding-top: var(--benefit-gap-lg);
  }

  .benefit-section--last {
    padding-bottom: var(--benefit-last-pb-lg);
  }

  .benefit-type-h1 {
    font-size: 3.125rem;
  }

  .benefit-type-hero-lead {
    font-size: 1.125rem;
    line-height: 1.75;
  }

  .benefit-section-title {
    font-size: 2.25rem;
    line-height: 1.15;
  }

  .benefit-type-intro,
  .benefit-type-card-body,
  .benefit-type-faq-answer {
    font-size: 1.0625rem;
    line-height: 1.75;
  }

  .benefit-type-card-title,
  .benefit-type-subsection-title {
    font-size: 1.5rem;
  }

  .benefit-type-card-title--compact {
    font-size: 1.0625rem;
  }

  .benefit-type-caption {
    font-size: 0.875rem;
    line-height: 1.6;
  }

  .benefit-type-onpage-heading {
    font-size: 1.5rem;
    line-height: 1.25;
  }

  .benefit-type-faq-question {
    font-size: 1.0625rem;
  }

  .benefit-payment-step-badge {
    font-size: 0.875rem;
  }

  .benefit-onpage-grid {
    grid-template-columns: minmax(190px, 0.95fr) repeat(4, minmax(0, 1fr));
  }

  .benefit-onpage-heading,
  .benefit-onpage-item {
    border-bottom: none;
    border-right: 1px solid color-mix(in srgb, var(--yunda-bark) 14%, transparent);
  }

  .benefit-onpage-item:last-child {
    border-right: none;
  }

  .benefit-onpage-heading {
    align-content: center;
  }

  .benefit-hero-photo {
    min-height: 500px;
  }
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import OptimizedPicture from '@/components/base/OptimizedPicture.vue'
import RelatedGuides from '@/components/base/RelatedGuides.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

/**
 * 2026-12-09：/benefit 并入本页（保留本页 URL、title、H1）。
 * 2026-12-12：版式按指南页风格重做（共用 ipg- 类 + 本页 cp- 类），文案、链接、标题层级和结构化数据都不变。
 * 2026-12-24：补上客户确认的三项细节（品牌事实底稿 F20、F22）：孕期服装津贴多胎增加 $200、家政/清洁津贴从孕期第 28 周起、
 * 协议适用时泵奶每周 $300。中英文一致；页面日期和 Schema 的 dateModified 同步改为 2026-12-24。
 * 不再使用 `public/images/pages/benefit/` 里的小图标（hero-feature、overview、benefit、timeline 共 19 张）；
 * 仍在使用的图片：首图（AVIF + JPG，`public/images/pages/surrogate-compensation/`）和结尾合影（`public/images/pages/benefit/cta.jpg`）。
 */
const HERO_SRCSET = '/images/pages/surrogate-compensation/hero-clinic-480.jpg 480w, /images/pages/surrogate-compensation/hero-clinic-768.jpg 768w, /images/pages/surrogate-compensation/hero-clinic-1080.jpg 1080w'
const HERO_AVIF_SRCSET = '/images/pages/surrogate-compensation/hero-clinic-480.avif 480w, /images/pages/surrogate-compensation/hero-clinic-768.avif 768w, /images/pages/surrogate-compensation/hero-clinic-1080.avif 1080w'
// The variants are upright portrait files (rotation baked in, no EXIF orientation), so the w descriptors are true widths.
// 2026-12-12：桌面端首图在右栏，约 420px 宽；窄屏时接近整屏宽。
const HERO_SIZES = '(min-width: 1024px) 420px, 92vw'
const PAGE_ASSETS = {
  hero: '/images/pages/surrogate-compensation/hero-clinic-768.jpg',
  cta: '/images/pages/benefit/cta.jpg',
} as const

// “本页你将了解”的五行各自对应的版块 id（顺序与 onPageItems 一致）
const ON_PAGE_TARGETS = [
  'payment-schedule',
  'compensation-package',
  'payment-timeline',
  'protections',
  'compensation-factors',
] as const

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
    seoDescription: 'How surrogate compensation works in the U.S.: base pay, benefits and reimbursements, payment milestones, and which family-side costs stay separate.',
    heroTitle: 'Surrogate Compensation in the U.S.: Pay, Benefits & FAQs',
    heroImageAlt: 'Surrogate Compensation',
    heroSubtitle: 'Surrogate compensation should feel clear and fair. On this page, we answer how much surrogates get paid in the U.S., what benefits are included, and how a simple surrogate payment schedule works.',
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
    trustUpdated: 'Last updated: December 24, 2026',
    trustReviewedBy: 'Reviewed by Kayla Luo, Co-Founder & COO',
    trustNote: 'This page explains surrogate compensation, benefits, payment timing, and escrow coordination. Actual compensation depends on eligibility, agreement terms, medical events, approved reimbursements, and program requirements.',
    trustSourceApply: 'Apply to be a surrogate',
    trustSourceRequirements: 'Surrogate requirements',
    trustSourceProtection: 'California protection guide',
    trustSourceAsrm: 'ASRM carrier guidance',
    overviewTitle: 'How Much Do Surrogates Make? Surrogate Pay & Compensation',
    overviewIntro: 'Surrogate compensation includes more than one number. A complete pay package can include base compensation, allowances, approved reimbursements, medical event payments, and escrow-managed milestones.',
    overviewIntro2: 'When people ask how much surrogates make, the best answer is total compensation plus conditions. Final surrogate income depends on eligibility, agreement terms, insurance, match details, medical events, and approved expenses.',
    overviewNote: 'This is an estimate for review, not a universal rate or guaranteed offer.',
    overviewCards: [
      { title: 'Base Compensation', amount: '$50,000', text: 'The 2026 customer estimate lists $50,000 in base compensation, paid under the written agreement.' },
      { title: 'Monthly Allowance', amount: '$300 /month', text: 'The customer estimate lists a $300 monthly non-reimbursable allowance; timing follows the written agreement.' },
      { title: 'Estimated Benefits Total', amount: '$11,000', text: 'The current 2026 customer estimate lists this as benefits/support beyond base compensation. Final items and amounts depend on the agreement.' },
    ],
    packageTitle: 'Surrogate Compensation Package: Base Pay, Monthly Allowance & Common Benefits',
    packageIntro: 'These are current customer-estimate examples and common categories. The written agreement, approved items, actual costs, and applicable professional review control the final package.',
    packageBenefits: [
      { title: 'Embryo Transfer Stipend', subtitle: 'Per Transfer', amount: '$2,000' },
      { title: 'Signing Bonus', subtitle: 'Upon Contract Signing', amount: '$1,000' },
      { title: 'Injection Medication Stipend', subtitle: 'Per Cycle', amount: '$1,200' },
      { title: 'Approved Reimbursements', subtitle: 'Travel, Childcare & Medical Items', amount: 'Case-specific' },
      { title: 'Maternity Clothing Stipend', subtitle: 'Plus $200 for Multiples', amount: '$1,000' },
      { title: 'Surrogate Health Support', subtitle: 'Wellness & Self-Care', amount: '$1,000' },
      { title: 'Housekeeping / Cleaning Stipend', subtitle: 'From Week 28 of Pregnancy', amount: '$1,200' },
    ],
    addonsTitle: 'Bonuses and medical add-ons',
    addonsBody: 'Your plan may include medical-event items or approved support based on the written agreement. Multiples, a C-section, bed rest, household help, childcare, lactation choices, wage loss, or other medically confirmed events may be handled as separate compensation or reimbursement items. The intended-parent cost estimate lists $10,000 for twins and $5,000 for a C-section as case-dependent items, plus $500 for a mock cycle and $500 for a cancelled cycle. Where the agreement provides for it, breast milk pumping is listed at $300 per week. The agreement should identify the trigger, documentation, approval path, and payment timing for each item.',
    factorsTitle: 'What Affects Your Surrogate Pay? Surrogate Compensation Factors',
    factorsIntro: 'Surrogate pay changes by case. Your total surrogate compensation reflects experience, location, and medical needs. The full package also includes support for approved surrogacy expenses and a clear surrogate payment schedule. In short, paid surrogacy rewards time, health, and responsibility—not just miles traveled.',
    regionLeadCa: 'Looking at pay in California? See',
    regionLinkCa: 'surrogate pay in California',
    regionLeadSoCal: '. In Southern California, see',
    regionLinkSoCal: 'becoming a surrogate in Southern California',
    regionTail: '.',
    factors: [
      { title: 'First-Time vs Repeat Surrogate Compensation', text: 'First-time and repeat surrogates may have different program terms, but experience alone does not set the final package. Medical history, clinic clearance, location, insurance, matching circumstances, agreement terms, and case-specific events also matter. Compare the complete written package instead of one headline rate.' },
      { title: 'Location, insurance, and legal setup', text: 'California and other states can differ in legal process, agreement review, clinic access, insurance fit, travel, local costs, and program requirements. Insurance professionals should review exclusions, deductibles, coinsurance, premiums, claims handling, and any supplemental or cash-pay plan. Independent counsel should explain the agreement and state-specific legal questions. A state label alone does not establish a universal compensation rate.' },
      { title: 'Pregnancy details and medical factors', text: 'Pregnancy details and medical events can change which support or reimbursement items are relevant. Extra monitoring, procedures, surgical delivery, bed rest, approved travel, childcare, or lactation choices should be tied to the agreement and documented when required. Ask which items are compensation, which are reimbursements, and what approval or receipt rules apply.' },
      { title: 'Agency support vs. going independent', text: 'An agency can coordinate matching, scheduling, communication, and documentation. An independent escrow or trust provider may release installments and approved reimbursements according to the written agreement. Compare the complete package, professional roles, payment controls, support scope, and review process rather than choosing a program from a highest-paying headline.' },
    ],
    // 2026-12-24：按 GEO 提示词结果新增的直接答案（EN-SU-05）。金额都是本页已有的数字，只按“怎么发”重新归类；不列同行数字
    compareEyebrow: 'Direct answer',
    compareTitle: 'Which surrogacy agencies pay surrogates the most?',
    compareAnswer: 'No independent source ranks surrogacy agencies by pay. Agencies publish figures on different bases: some quote base pay, some a total that includes allowances, and some an “up to” number that assumes prior surrogacy experience or events such as twins or a C-section. Yunda Surrogacy does not rank other agencies and does not claim to pay the most. Its 2026 estimate lists $50,000 in base compensation plus an estimated $11,000 in benefits and support.',
    compareDetail: 'Compare the complete written packages line by line instead of one headline number. The table below sorts the items on this page by how they are paid.',
    compareColumns: ['How it is paid', 'Yunda Surrogacy, 2026 estimate'],
    compareRows: [
      ['Listed with a set amount', 'Base compensation $50,000; monthly allowance $300; signing bonus $1,000; maternity clothing stipend $1,000; surrogate health support $1,000; housekeeping or cleaning stipend $1,200, from week 28 of pregnancy'],
      ['Paid each time it happens', 'Embryo transfer stipend $2,000 per transfer; injection medication stipend $1,200 per cycle'],
      // 2026-12-24 第二步：双胎、剖宫产、模拟周期、周期取消的金额取自线上的费用页（品牌事实底稿 F20），写法与已上线的福利说明文档一致
      ['Depends on an event', 'The intended-parent cost estimate lists $10,000 for twins, $5,000 for a C-section, $500 for a mock cycle and $500 for a cancelled cycle as case-dependent items. Bed rest and wage loss follow the written agreement. The maternity clothing stipend adds $200 for multiples, and breast milk pumping is listed at $300 per week where the agreement provides for it'],
      ['Repaid against documentation', 'Approved travel, childcare and medical items, case-specific'],
    ],
    compareFootnote: 'Figures are Yunda Surrogacy’s 2026 estimate as listed on this page on December 24, 2026. They are estimates for review, not a universal rate or a guaranteed offer; the written agreement sets the final terms.',
    compareLinkLabel: 'How to compare two compensation offers line by line',
    scheduleTitle: 'Surrogate Payment Schedule: When Are Funds Available?',
    scheduleIntro: 'Paid surrogacy should follow a written payment schedule. Intended parents may fund an independent third-party trust, which can release approved installments and reimbursements under the agreement. The provider’s release process and the case documents determine timing.',
    scheduleNote: 'This page does not publish a family funding schedule or treat a family-side budget as surrogate income.',
    scheduleCostLead: 'For family-side costs, see the',
    scheduleCostLink: 'Surrogacy Cost Guide',
    scheduleCostTail: '.',
    scheduleCards: [
      { title: 'Installments during pregnancy', text: 'Approved installments may be released after the agreement’s milestone and documentation requirements are met. Clinics confirm medical milestones, and the escrow or trust provider applies its own release process. Ask who to contact when a payment is delayed or a case fact changes.' },
      { title: 'Reimbursements and everyday expenses', text: 'Approved journey expenses, such as childcare during required visits, doctor-ordered bed-rest support, or monitoring-related travel, may be submitted with the documentation required by the agreement. Ask which items require prior approval, receipts, or medical confirmation.', text2: 'Approved reimbursements should be tied to the written agreement and may require receipts, physician notes, travel records, or other documentation. The payment record should show the item, approval path, release date, and relationship to the agreement.' },
    ],
    protectionsTitle: 'Insurance, Escrow & Legal: Protecting Your Surrogate Pay',
    protectionsIntro: 'Surrogate compensation is strongest when the protection system is clear. Insurance review, legal coordination, escrow funding, and written reimbursement rules help protect payment timing and reduce confusion during the journey.',
    protections: [
      { title: 'Insurance: design it to fit gestational surrogacy', paragraphs: ['Insurance fit is case-specific. An insurance professional should review the plan’s exclusions, deductibles, coinsurance, premiums, claims process, supplemental options, and cash-pay contingencies for the journey. A plan label or state location alone does not establish coverage.'] },
      { title: 'Escrow: scheduled releases under the agreement', paragraphs: [
        'A third-party escrow or trust provider may hold funds and release installments and approved reimbursements at the milestones stated in the agreement. Ask who holds the funds, who provides statements, which releases require approval, receipts, or other documents, how changes or delays are handled, and when final accounting is provided.',
        'The provider, release controls, statements, and accounting process depend on the escrow provider’s scope and the written agreement. Independent counsel handles legal advice, and insurance professionals handle coverage questions. Yunda Surrogacy coordinates communication and case documentation within its support role.',
        // 2026-12-24：按加州家庭法第 7961 条原文写（EN-SU-06）；托管机构的名字见品牌事实底稿 F28
        'California Family Code §7961 requires a non-attorney surrogacy facilitator, such as an agency, to direct clients to deposit all client funds either in an independent, bonded escrow depository maintained by a licensed, independent, bonded escrow company or in a trust account maintained by an attorney. The facilitator may not have a financial interest in the escrow company. Yunda Surrogacy is not an escrow company; independent providers such as SeedTrust and Clarity Trust hold the funds and release payments under the agreement.',
      ] },
      { title: 'Legal: independent counsel and parentage orders', paragraphs: [
        'Each party should have independent legal counsel. Attorneys explain and draft the agreement, address state-specific parentage questions, and identify the documents needed for the case. Yunda Surrogacy coordinates information and scheduling around legal work, while counsel gives the legal advice and confirms the legal steps.',
        // 2026-12-24：按加州家庭法第 7962 条 (b)(d) 款原文写（EN-SU-06）
        'In California, Family Code §7962 requires the surrogate and the intended parents to be represented by separate independent licensed attorneys of their choosing before signing, and it bars any embryo transfer, or injectable medication to prepare for one, until the agreement is fully signed. In Yunda Surrogacy’s 2026 intended-parent cost estimate, the surrogate’s attorney contract review is a legal line in the intended parents’ budget.',
      ] },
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
    faqTitle: 'Surrogate Pay FAQ: Compensation, Benefits, Payment, Insurance, and State Differences',
    faqItems: [
      { q: 'Do surrogates get paid?', a: 'Yes. In most U.S. journeys, surrogates receive structured surrogate compensation and reimbursements. The terms are written into a legal agreement and paid on a set timeline.' },
      { q: 'Do surrogates get paid, or is it a "salary"?', a: 'Surrogates are typically paid as compensation, not a traditional salary. That means payments follow milestones and agreed support items, rather than hourly wages.' },
      { q: 'Can surrogates get paid monthly?', a: 'Often, yes. Many programs use milestone-based payments, and base compensation is commonly paid in monthly installments after key pregnancy confirmation steps. Yunda Surrogacy’s 2026 intended-parent cost estimate notes that base surrogate compensation is commonly paid in equal monthly amounts over 10 months under the agreement.' },
      { q: 'Do surrogates get paid if they miscarry?', a: 'It depends on the stage of pregnancy and what the agreement states. Many arrangements include clear terms for compensation already earned and for what happens if a pregnancy ends early. Yunda Surrogacy’s 2026 intended-parent cost estimate lists miscarriage-related compensation of $1,000 before 12 weeks ($2,000 with a D&C) and $2,000 after 12 weeks or for a stillbirth. The written agreement sets the final terms.' },
      // 2026-12-24：先给本机构的数字，再讲各地差异（原来的顺序相反）；数字不变
      { q: 'How much do surrogates get paid?', a: 'Yunda Surrogacy’s 2026 estimate lists $50,000 in base compensation plus an estimated $11,000 in benefits and support for qualified candidates. Across the U.S., surrogate pay varies by program, state, experience, insurance, agreement terms, and pregnancy-related events. Final terms depend on eligibility, independent review, the written agreement, and approved items.' },
      // 2026-12-24：新增两条（EN-SU-05、EN-SU-04）。金额都是本页已有的数字
      { q: 'Which surrogacy agencies pay the most?', a: 'No independent source ranks surrogacy agencies by pay, and agencies publish figures on different bases, from base pay to “up to” totals that assume prior experience, twins or a C-section. Yunda Surrogacy does not claim to pay the most: its 2026 estimate lists $50,000 in base compensation plus an estimated $11,000 in benefits and support. Compare written packages line by line.' },
      { q: 'What do surrogates get paid before pregnancy is confirmed?', a: 'In Yunda Surrogacy’s 2026 estimate, three items are tied to steps that come before a confirmed pregnancy: a $1,000 signing bonus upon contract signing, a $2,000 embryo transfer stipend per transfer, and a $1,200 injection medication stipend per cycle. The $300 monthly allowance follows the timing in the written agreement, and base compensation installments may start after the pregnancy milestone stated in the agreement.' },
      { q: 'How much do surrogates make a year?', a: 'Surrogacy compensation is not guaranteed annual income because the timeline can span many months and varies by matching and clinic schedules. We usually explain expected totals over the journey instead.' },
      { q: 'How much can I make as a surrogate?', a: 'It depends on whether you are first-time or experienced, your state, and your medical and insurance profile. It also depends on whether you qualify smoothly for screening and matching.' },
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
    heroTitle: '美国代孕补偿：补偿、福利与常见问题',
    heroImageAlt: '代孕补偿',
    heroSubtitle: '代孕补偿应当清晰、公平。本页解答美国代孕补偿金额、包含的福利，以及简明的付款时间表。',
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
    trustUpdated: '最后更新：2026年12月24日',
    trustReviewedBy: 'Kayla Luo（联合创始人兼首席运营官）审阅',
    trustNote: '本页说明代孕补偿、福利、付款时间与托管协调。实际补偿取决于资格、协议条款、医疗事件、获批报销与项目要求。',
    trustSourceApply: '申请成为代孕妈妈',
    trustSourceRequirements: '代孕妈妈资格',
    trustSourceProtection: '加州代孕保护指南',
    trustSourceAsrm: 'ASRM 妊娠载体指南',
    overviewTitle: '代孕妈妈能获得多少补偿？',
    overviewIntro: '代孕补偿不只是一个数字。完整补偿方案可能包括基础补偿、津贴、获批报销、医疗事件补偿，以及由托管管理的付款里程碑。',
    overviewIntro2: '当人们询问代孕妈妈能获得多少补偿时，最准确的答案是总补偿加条件说明。最终收入取决于资格、协议条款、保险、匹配情况、医疗事件和获批费用。',
    overviewNote: '这是审核用预估，不是普遍标准或保证报价。',
    overviewCards: [
      { title: '基础补偿', amount: '$50,000', text: '2026 年客户费用说明列明基础补偿为 $50,000，按书面协议执行。' },
      { title: '月度津贴', amount: '$300 /月', text: '客户费用说明列明月度非实报销津贴 $300，发放时间以书面协议为准。' },
      { title: '福利预计总额', amount: '$11,000', text: '当前 2026 年客户费用预估列为基础补偿之外的福利/支持参考，最终项目和金额以协议为准。' },
    ],
    packageTitle: '代孕补偿方案：基础报酬、月度津贴与常见福利',
    packageIntro: '以下是当前客户费用预估中的示例和常见类别。最终方案受书面协议、获批项目、实际费用和相关专业审核约束。',
    packageBenefits: [
      { title: '胚胎移植津贴', subtitle: '每次移植', amount: '$2,000' },
      { title: '签约奖金', subtitle: '合同签署后', amount: '$1,000' },
      { title: '注射用药津贴', subtitle: '每个周期', amount: '$1,200' },
      { title: '获批报销', subtitle: '出行、托育与医疗项目', amount: '按个案确定' },
      { title: '孕期服装津贴', subtitle: '多胎增加 $200', amount: '$1,000' },
      { title: '代孕健康支持', subtitle: '身心照护', amount: '$1,000' },
      { title: '家政/清洁津贴', subtitle: '孕期第 28 周起', amount: '$1,200' },
    ],
    addonsTitle: '奖金与医疗附加项',
    addonsBody: '补偿方案可能根据书面协议包含医疗事件项目或获批支持。多胎、剖宫产、卧床、家务协助、托育、泌乳选择、误工或其他经医疗确认的情况，可能作为单独补偿或报销项目处理。准父母的费用估算把双胎 $10,000 和剖宫产 $5,000 列为视个案发生的项目，另列模拟周期 $500、周期取消 $500。协议适用时，泵奶按每周 $300 计。协议应明确每个项目的触发条件、材料要求、审批路径和付款时间。',
    factorsTitle: '哪些因素影响补偿？代孕补偿因素',
    factorsIntro: '补偿会因个案而变。总代孕补偿反映经验、地区与医疗需求。完整方案还包含获批费用支持与清晰付款时间表。简而言之，补偿奖励的是时间、健康与责任。',
    regionLeadCa: '想了解加州的补偿？请看',
    regionLinkCa: '加州代孕妈妈补偿',
    regionLeadSoCal: '。在南加州，请看',
    regionLinkSoCal: '成为南加州代孕妈妈',
    regionTail: '。',
    factors: [
      { title: '首次与重复代孕补偿', text: '首次和重复代孕妈妈可能适用不同项目条款，但经验本身不会单独决定最终方案。医疗记录、诊所清关、所在地区、保险、匹配情况、协议条款和个案事件也会影响安排。应比较完整的书面方案，而不是只看一个表面金额。' },
      { title: '地区、保险与法律配置', text: '加州与其他州可能在法律流程、协议审核、诊所资源、保险适配、出行、当地费用和项目要求上存在差异。保险专业人士应审查除外责任、自付额、共保、保费、理赔和补充或现金支付方案。独立律师应说明协议和州别法律问题。州别本身不能确定统一补偿标准。' },
      { title: '妊娠细节与医疗因素', text: '妊娠情况和医疗事件可能影响哪些支持或报销项目适用。额外监测、医疗操作、手术分娩、卧床、获批出行、托育或泌乳选择，应与协议对应，并在需要时留存材料。应确认哪些属于补偿、哪些属于报销，以及适用什么审批或票据规则。' },
      { title: '机构支持 vs 独立进行', text: '机构可以协调匹配、时间线、沟通与文件。独立托管或信托机构可依据书面协议发放分期补偿和获批报销。应比较完整方案、专业人员职责、支付控制、支持范围和审核流程，不要只根据“最高补偿”标题选择项目。' },
    ],
    compareEyebrow: '直接答案',
    compareTitle: '哪些代孕机构给的报酬最高？',
    compareAnswer: '没有独立来源给代孕机构按报酬排名。各家公布的数字口径不同：有的是基础报酬，有的是含津贴的总额，有的是“最高可达”，前提是有过代孕经历，或者发生双胎、剖宫产这类情况。Yunda Surrogacy（孕达代孕）不给其他机构排名，也不自称报酬最高。它 2026 年列出的是 $50,000 基础补偿，另有预估 $11,000 的福利支持。',
    compareDetail: '比较时把书面方案逐行对照，不要只看一个数字。下表把本页的项目按发放方式分成四类。',
    compareColumns: ['怎么发', '孕达代孕 2026 年列出的项目'],
    compareRows: [
      ['金额已列明', '基础补偿 $50,000；月度津贴 $300；签约奖金 $1,000；孕期服装津贴 $1,000；代孕健康支持 $1,000；家政/清洁津贴 $1,200（孕期第 28 周起）'],
      ['每发生一次计一次', '胚胎移植津贴每次 $2,000；注射用药津贴每个周期 $1,200'],
      ['视情况发生', '准父母的费用估算把双胎 $10,000、剖宫产 $5,000、模拟周期 $500、周期取消 $500 列为视个案发生的项目。卧床、误工等按书面协议处理。多胎时孕期服装津贴增加 $200；协议适用时，泵奶按每周 $300 计'],
      ['凭材料报销', '获批的出行、托育与医疗项目，按个案确定'],
    ],
    compareFootnote: '以上是本页 2026 年 12 月 24 日列出的孕达代孕 2026 年预估，供审核参考，不是普遍标准，也不是保证报价；最终条款以书面协议为准。',
    compareLinkLabel: '怎样逐行比较两份补偿方案',
    scheduleTitle: '代孕付款时间表：资金何时到位？',
    scheduleIntro: '有偿代孕应遵循书面的付款时间表。意向父母可向独立的第三方信托入账，由其依据协议发放获批的分期款项和报销。发放时间取决于托管机构的流程和个案文件。',
    scheduleNote: '本页不发布家庭侧入账时间表，也不把家庭预算写成代孕妈妈收入。',
    scheduleCostLead: '家庭侧费用见',
    scheduleCostLink: '代孕费用指南',
    scheduleCostTail: '。',
    scheduleCards: [
      { title: '孕期分期发放', text: '达到协议规定的里程碑和材料要求后，可发放获批的分期款项。诊所确认医疗节点，托管或信托机构按自身流程办理发放。应事先确认付款延迟或个案情况变化时该联系谁。' },
      { title: '报销与日常费用', text: '获批的旅程费用（如必要就诊期间的托育、医生要求的卧床支持、监测相关出行）可按协议要求的材料提交。应确认哪些项目需要事先批准、票据或医疗证明。', text2: '获批报销应与书面协议对应，并可能需要票据、医生证明、出行记录或其他材料。支付记录应显示项目、审批路径、发放日期及其与协议的关系。' },
    ],
    protectionsTitle: '保险、托管与法律：保护你的补偿',
    protectionsIntro: '当保障体系清晰时，代孕补偿才更可靠。保险审查、法律协调、托管入账和书面报销规则有助于保护付款时间，并减少旅程中的不确定。',
    protections: [
      { title: '保险：为妊娠代孕量身设计', paragraphs: ['保险适配取决于个案。保险专业人士应针对旅程审查保单除外责任、自付额、共保、保费、理赔流程、补充方案和现金支付预案。保单名称或所在州本身不能证明已获得覆盖。'] },
      { title: '托管：按协议里程碑发放', paragraphs: [
        '第三方托管或信托机构可按协议规定的里程碑保管资金，并发放分期和获批报销。应确认谁持有资金、谁提供账单、哪些发放需要审批、票据或其他材料，变化或延迟如何处理，以及何时提供最终结算。',
        '托管机构的服务范围、发放控制、账单和结算流程取决于托管方及书面协议。独立律师负责法律意见，保险专业人士负责保障问题。Yunda Surrogacy（孕达代孕）在支持范围内协调沟通和个案文件。',
        '加州家庭法第 7961 条要求，不是律师的代孕中介（例如代孕机构）必须让客户把全部客户资金存入由持牌、独立、有保证金的托管公司开设的独立托管账户，或者存入律师管理的信托账户；中介不得在这家托管公司拥有经济利益。Yunda Surrogacy（孕达代孕）不是托管公司，资金由 SeedTrust、Clarity Trust 这类独立托管机构保管，并依据协议发放。',
      ] },
      { title: '法律：独立律师与亲权裁定', paragraphs: [
        '各方都应有独立律师。律师负责解释并起草协议、处理州别相关的亲权问题，并确定个案所需文件。Yunda Surrogacy（孕达代孕）围绕法律工作协调信息和时间安排，法律意见和法律步骤由律师提供并确认。',
        '在加州，家庭法第 7962 条要求代孕妈妈和准父母在签署之前分别由各自选定的独立执业律师代理；协议全部签好之前，不能进行胚胎移植，也不能为移植开始注射用药。在孕达代孕 2026 年的准父母费用估算里，代孕妈妈律师的合同审阅费列在准父母的法律费用里。',
      ] },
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
    faqTitle: '代孕补偿 FAQ：补偿、福利、付款、保险与州别差异',
    faqItems: [
      { q: '代孕妈妈会获得补偿吗？', a: '会。在美国大多数代孕项目中，代孕妈妈会获得结构化补偿与报销。条款会写入法律协议，并按明确时间线执行发放。' },
      { q: '代孕妈妈获得的是“工资”吗？', a: '通常不是传统工资，而是补偿方案。也就是说，付款依据里程碑和约定支持项目执行，而不是按小时计薪。' },
      { q: '代孕补偿可以按月发放吗？', a: '多数情况下可以。很多项目采用里程碑付款机制，基础补偿通常在关键妊娠确认后按月分期发放。Yunda Surrogacy（孕达代孕）2026 年的准父母费用估算写的是：代孕妈妈的基础补偿常见为按协议分 10 个月等额支付。' },
      { q: '如果发生流产，代孕妈妈还能拿到补偿吗？', a: '取决于妊娠阶段和合同条款。很多协议会明确已产生补偿如何处理，以及妊娠提前结束时的发放规则。Yunda Surrogacy（孕达代孕）2026 年的准父母费用估算列出的流产相关补偿是：12 周前 $1,000（含 D&C 则 $2,000），12 周后或死胎 $2,000。最终条款以书面协议为准。' },
      { q: '代孕妈妈一般能拿多少补偿？', a: 'Yunda Surrogacy（孕达代孕）2026 年为符合条件的代孕妈妈候选人列出 $50,000 基础补偿，另有预估 $11,000 的福利支持。美国各地的代孕补偿会因机构、州、经验、保险、协议条款和孕期事件而不同。最终金额取决于资格、协议审核和获批项目。' },
      { q: '哪些代孕机构给的报酬最高？', a: '没有独立来源给代孕机构按报酬排名。各家公布数字的口径不同，有的是基础报酬，有的是“最高可达”的总额，前提是有过代孕经历或者发生双胎、剖宫产。Yunda Surrogacy（孕达代孕）不自称报酬最高：它 2026 年列出的是 $50,000 基础补偿，另有预估 $11,000 的福利支持。比较时请把书面方案逐行对照。' },
      { q: '确认怀孕之前，代孕妈妈会拿到哪些款项？', a: '在孕达代孕 2026 年的预估里，有三项对应确认怀孕之前的步骤：合同签署后的签约奖金 $1,000、每次移植 $2,000 的胚胎移植津贴，以及每个周期 $1,200 的注射用药津贴。每月 $300 的津贴按书面协议约定的时间发放；基础补偿的分期可能在协议规定的妊娠节点之后开始。' },
      { q: '代孕妈妈一年能赚多少？', a: '代孕补偿通常不是“固定年收入”，因为时间线会跨越多个月，且受匹配和诊所排期影响。更建议看整段旅程的预计总额。' },
      { q: '我作为代孕妈妈大概能拿多少？', a: '取决于你是首次还是有经验代孕、所在州、以及医疗和保险档案情况，也与是否顺利通过筛查和匹配有关。' },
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
  // 2026-12-11：补三篇本主题文章（规格第 6 节），两种语言的文章都已上线
  {
    to: '/blog/Average-Compensation-Surrogacy-Cost-in-California',
    title: locale.value === 'zh' ? '加州代孕费用与平均补偿' : 'Surrogate Cost and Average Compensation in California',
    description: locale.value === 'zh'
      ? '加州代孕的常见费用，以及代孕妈妈补偿在其中的位置。'
      : 'Typical California surrogacy costs and how surrogate compensation fits into them.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1761716620530-82fdj9.webp',
    date: locale.value === 'zh' ? '2025年10月29日' : 'October 29, 2025',
  },
  {
    to: '/blog/First-Time-vs-Experienced-Surrogates-2025-Pay-Benefits-Compared',
    title: locale.value === 'zh' ? '首次与有经验代孕妈妈的补偿比较' : 'First-Time vs. Experienced Surrogate Pay',
    description: locale.value === 'zh'
      ? '经验、病史和书面协议如何影响补偿方案。'
      : 'How experience, medical history and the written agreement shape a compensation package.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1761377387541-apezqc.jpg',
    date: locale.value === 'zh' ? '2025年10月25日' : 'October 25, 2025',
  },
  {
    to: '/blog/Surrogate-Payment-Schedule-and-Surrogate-Payment-Structure-in-California',
    title: locale.value === 'zh' ? '加州代孕付款时间表' : 'Surrogate Payment Schedule in California',
    description: locale.value === 'zh'
      ? '加州代孕过程中各笔款项的支付时间，以及时间表如何确定。'
      : 'When payments are made during a California surrogacy journey and how the schedule is set.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1763691586548-zl2okp.webp',
    date: locale.value === 'zh' ? '2025年11月21日' : 'November 21, 2025',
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
  dateModified: '2026-12-24',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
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

// 首屏金额上方的标签：英文两段之间要空格，中文不要
const heroPayLabel = computed(() => [c.value.heroPayLabelLine1, c.value.heroPayLabelLine2].join(locale.value === 'zh' ? '' : ' '))

function pad(value: number) {
  return String(value).padStart(2, '0')
}

// “$300 /month” 拆成金额和单位两段，只为了让单位用小一号的字；文字本身不变
function splitAmount(amount: string) {
  const index = amount.indexOf(' ')
  return index === -1
    ? { value: amount, unit: '' }
    : { value: amount.slice(0, index), unit: amount.slice(index) }
}

// “Case-specific / 按个案确定”这类不含数字的金额用文字样式
function isTextAmount(amount: string) {
  return !/\d/.test(amount)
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
  <div class="ipg cp">
    <AppHeader />
    <!-- ipg-crumbs 让面包屑条和版心对齐（样式在 ip-guide.css），组件和条目不变 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈' : 'For Surrogates' },
        { label: locale === 'zh' ? '代孕妈妈补偿' : 'Surrogate Compensation' },
      ]"
    />

    <main>
      <!-- 首屏（2026-12-12 重做）：深色通栏。左边眉标、H1、导语、基础补偿金额、三条说明和两个按钮；右边带描边框的照片和“本页你将了解”目录 -->
      <section class="ipg-band ipg-band--ink cp-hero">
        <span class="ipg-rings cp-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap cp-hero__grid">
          <div>
            <p class="ipg-eyebrow">
              {{ locale === 'zh' ? '代孕妈妈' : 'For Surrogates' }}
            </p>
            <h1 class="ipg-h1 cp-hero__title">
              {{ c.heroTitle }}
            </h1>
            <p class="ipg-lead cp-hero__lead">
              {{ c.heroSubtitle }}
            </p>

            <!-- 手机端顺序：金额、说明、按钮、三条说明；桌面端金额和三条说明并排，按钮在下面 -->
            <div class="cp-hero__deck">
              <div class="cp-hero__pay">
                <p class="ipg-label">
                  {{ heroPayLabel }}
                </p>
                <p class="ipg-figure ipg-figure--xl cp-hero__amount">
                  {{ c.heroPayAmount }}
                </p>
              </div>
              <!-- 金额旁边复用概览一节的预估说明（同一条文案，不是新文字） -->
              <p class="cp-hero__caveat">
                {{ c.overviewNote }}
              </p>
              <div class="ipg-btn-row cp-hero__actions">
                <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                  {{ c.secondaryCta }}
                </NuxtLink>
                <a href="#compensation-overview" class="ipg-btn ipg-btn--ghost">
                  {{ c.primaryCta }}
                  <Icon name="radix-icons:arrow-down" class="cp-icon" />
                </a>
              </div>
              <ul class="ipg-checklist cp-hero__features">
                <li v-for="(feature, index) in c.features" :key="`feature-${index}`">
                  {{ feature }}
                </li>
              </ul>
            </div>
          </div>

          <div class="cp-hero__side">
            <!-- 首图属性由 scripts/verify-priority-images.cjs 检查，不要改 -->
            <div class="ipg-frame cp-hero__frame">
              <div class="cp-hero__media">
                <OptimizedPicture
                  :src="PAGE_ASSETS.hero"
                  :srcset="HERO_SRCSET"
                  :avif-srcset="HERO_AVIF_SRCSET"
                  :sizes="HERO_SIZES"
                  :alt="c.heroImageAlt"
                  :width="896"
                  :height="1082"
                  picture-class="contents"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
            </div>

            <nav class="cp-toc" aria-labelledby="cp-toc-title">
              <p id="cp-toc-title" class="ipg-label">
                {{ c.onPageTitle }}
              </p>
              <ul class="cp-toc__list">
                <li v-for="(item, index) in c.onPageItems" :key="`onpage-${index}`">
                  <a :href="`#${ON_PAGE_TARGETS[index]}`" class="cp-toc__link">
                    <span>{{ item }}</span>
                    <span class="cp-toc__arrow" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <!-- 审阅说明细带：组件和参数不变，样式见 ip-guide.css 的 .ipg-trust -->
      <div class="ipg-trust ipg-wrap">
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

      <!-- 01 概览：三个金额排成一行大数字，细线分隔；预估说明紧跟在数字下面 -->
      <section id="compensation-overview" class="ipg-band ipg-band--paper">
        <div class="ipg-wrap">
          <div class="ipg-head cp-head">
            <div>
              <p class="ipg-eyebrow cp-index" aria-hidden="true">
                01
              </p>
              <h2 class="ipg-h2 cp-h2 cp-h2--plain">
                {{ c.overviewTitle }}
              </h2>
            </div>
            <div class="cp-intro">
              <p class="ipg-lead">
                {{ c.overviewIntro }}
              </p>
              <p class="ipg-body">
                {{ c.overviewIntro2 }}
              </p>
            </div>
          </div>

          <div class="ipg-panel cp-figures">
            <ul class="cp-figures__row">
              <li
                v-for="(card, index) in c.overviewCards"
                :key="`overview-${index}`"
                class="cp-figure"
              >
                <h3 class="cp-figure__title">
                  {{ card.title }}
                </h3>
                <p class="ipg-figure cp-figure__amount">
                  {{ splitAmount(card.amount).value }}<span v-if="splitAmount(card.amount).unit" class="cp-figure__unit">{{ splitAmount(card.amount).unit }}</span>
                </p>
                <p class="ipg-body cp-figure__text">
                  {{ card.text }}
                </p>
              </li>
            </ul>
            <p class="cp-figures__note">
              {{ c.overviewNote }}
            </p>
          </div>
        </div>
      </section>

      <!-- 02 补偿方案：左边标题和导语（桌面端吸附），右边账单式清单，金额右对齐；附加项用提示块 -->
      <section id="compensation-package" class="ipg-band ipg-band--cream">
        <div class="ipg-wrap cp-split">
          <div class="cp-split__head">
            <p class="ipg-eyebrow cp-index" aria-hidden="true">
              02
            </p>
            <h2 class="ipg-h2 cp-h2">
              {{ c.packageTitle }}
            </h2>
            <p class="ipg-body cp-split__intro">
              {{ c.packageIntro }}
            </p>
          </div>

          <div>
            <ul class="ipg-panel cp-ledger">
              <li
                v-for="(item, index) in c.packageBenefits"
                :key="`benefit-${index}`"
                class="cp-ledger__row"
              >
                <div>
                  <h3 class="cp-ledger__title">
                    {{ item.title }}
                  </h3>
                  <p class="cp-ledger__when">
                    {{ item.subtitle }}
                  </p>
                </div>
                <p class="ipg-amount cp-ledger__amount" :class="{ 'cp-ledger__amount--text': isTextAmount(item.amount) }">
                  {{ item.amount }}
                </p>
              </li>
            </ul>

            <div class="ipg-callout cp-addons">
              <h3 class="ipg-h3">
                {{ c.addonsTitle }}
              </h3>
              <p class="ipg-body cp-addons__body">
                {{ c.addonsBody }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 03 影响补偿的因素：编号 01–04 的细线列表 -->
      <section id="compensation-factors" class="ipg-band ipg-band--sand">
        <div class="ipg-wrap">
          <div class="ipg-head cp-head">
            <div>
              <p class="ipg-eyebrow cp-index" aria-hidden="true">
                03
              </p>
              <h2 class="ipg-h2 cp-h2">
                {{ c.factorsTitle }}
              </h2>
            </div>
            <div class="cp-intro">
              <p class="ipg-lead">
                {{ c.factorsIntro }}
              </p>
              <!-- 2026-12-10：加州的报酬词归加州页，南加州城市的归南加州页（映射方案决定 10） -->
              <p class="ipg-body">
                {{ c.regionLeadCa }}
                <NuxtLink :to="localePath('/become-surrogate-california')" class="ipg-inline-link">
                  {{ c.regionLinkCa }}</NuxtLink>{{ c.regionLeadSoCal }}
                <NuxtLink :to="localePath('/become-a-surrogate')" class="ipg-inline-link">
                  {{ c.regionLinkSoCal }}</NuxtLink>{{ c.regionTail }}
              </p>
            </div>
          </div>

          <ol class="cp-factors">
            <li
              v-for="(factor, index) in c.factors"
              :key="`factor-${index}`"
              class="cp-factor"
            >
              <span class="ipg-num ipg-num--sm cp-factor__num" aria-hidden="true">{{ pad(index + 1) }}</span>
              <h3 class="ipg-h3">
                {{ factor.title }}
              </h3>
              <p class="ipg-body cp-factor__text">
                {{ factor.text }}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <!-- 直接答案（2026-12-24，EN-SU-05）：哪些机构报酬最高。不排名、不列同行数字，把本页的项目按发放方式归类，并链到站内的比较文章。不占编号 -->
      <IpgAnswerBlock
        id="highest-paying"
        tone="paper"
        :eyebrow="c.compareEyebrow"
        :title="c.compareTitle"
        :answer="c.compareAnswer"
        :details="[c.compareDetail]"
        :columns="c.compareColumns"
        :rows="c.compareRows"
        :footnote="c.compareFootnote"
        :link="{ label: c.compareLinkLabel, to: localePath('/blog/Highest-Paying-Surrogacy-Agencies-in-2026-What-to-Compare') }"
      />

      <!-- 04 付款时间线：深色通栏；手机端竖排，桌面端三列两行，连接线只画在节点之间；下面是申请按钮 -->
      <section id="payment-timeline" class="ipg-band ipg-band--ink">
        <div class="ipg-wrap">
          <div class="cp-timeline__head">
            <p class="ipg-eyebrow cp-index" aria-hidden="true">
              04
            </p>
            <h2 class="ipg-h2 cp-h2">
              {{ c.timelineTitle }}
            </h2>
          </div>

          <ol class="ipg-timeline cp-steps">
            <li
              v-for="(item, index) in c.timelineItems"
              :key="`timeline-${index}`"
              class="cp-step"
            >
              <span class="ipg-node" aria-hidden="true">{{ index + 1 }}</span>
              <h3 class="ipg-h3 cp-step__title">
                {{ item.title }}
              </h3>
              <div class="cp-step__body">
                <p
                  v-for="(line, lineIndex) in item.lines"
                  :key="`timeline-line-${index}-${lineIndex}`"
                  class="ipg-body"
                >
                  {{ line }}
                </p>
              </div>
            </li>
          </ol>

          <div class="ipg-btn-row cp-timeline__actions">
            <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
              {{ c.timelineCta }}
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- 05 付款时间表：左边标题、导语和家庭侧费用说明，右边两条带分隔线的条目 -->
      <section id="payment-schedule" class="ipg-band ipg-band--paper">
        <div class="ipg-wrap cp-split">
          <div class="cp-split__head">
            <p class="ipg-eyebrow cp-index" aria-hidden="true">
              05
            </p>
            <h2 class="ipg-h2 cp-h2">
              {{ c.scheduleTitle }}
            </h2>
            <p class="ipg-body cp-split__intro">
              {{ c.scheduleIntro }}
            </p>
            <p class="ipg-body ipg-callout cp-schedule__note">
              {{ c.scheduleNote }}
              {{ c.scheduleCostLead }}
              <NuxtLink :to="localePath('/surrogacy-cost')" class="ipg-inline-link">
                {{ c.scheduleCostLink }}</NuxtLink>{{ c.scheduleCostTail }}
            </p>
          </div>

          <div class="cp-entries">
            <article
              v-for="(card, index) in c.scheduleCards"
              :key="`schedule-${index}`"
              class="cp-entry"
            >
              <h3 class="ipg-h3">
                {{ card.title }}
              </h3>
              <p class="ipg-body">
                {{ card.text }}
              </p>
              <p v-if="'text2' in card" class="ipg-body">
                {{ card.text2 }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- 06 保险、托管与法律：标题区在上，四个条目排成 2 × 2 的细线网格 -->
      <section id="protections" class="ipg-band ipg-band--sage">
        <div class="ipg-wrap">
          <div class="ipg-head cp-head">
            <div>
              <p class="ipg-eyebrow cp-index" aria-hidden="true">
                06
              </p>
              <h2 class="ipg-h2 cp-h2">
                {{ c.protectionsTitle }}
              </h2>
            </div>
            <p class="ipg-lead cp-lead">
              {{ c.protectionsIntro }}
            </p>
          </div>

          <div class="cp-protect">
            <article
              v-for="(item, index) in c.protections"
              :key="`protection-${index}`"
              class="cp-protect__item"
            >
              <h3 class="ipg-h3">
                {{ item.title }}
              </h3>
              <p
                v-for="(paragraph, paragraphIndex) in item.paragraphs"
                :key="`protection-${index}-${paragraphIndex}`"
                class="ipg-body"
              >
                {{ paragraph }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- 07 常见问题：单栏，原生 details；答案始终在 HTML 里，第一条默认展开 -->
      <section id="faq" class="ipg-band ipg-band--cream">
        <div class="ipg-wrap ipg-wrap--narrow">
          <div class="cp-faq__head">
            <p class="ipg-eyebrow cp-index" aria-hidden="true">
              07
            </p>
            <h2 class="ipg-h2 cp-h2">
              {{ c.faqTitle }}
            </h2>
          </div>
          <div>
            <details
              v-for="(item, index) in c.faqItems"
              :key="`faq-${index}`"
              class="ipg-faq"
              :open="index === 0"
            >
              <summary>
                <h3 class="ipg-faq__q">
                  {{ item.q }}
                </h3>
                <span class="ipg-faq__icon" aria-hidden="true" />
              </summary>
              <div class="ipg-faq__a">
                <p class="ipg-body ipg-reading">
                  {{ item.a }}
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <!-- 延伸阅读：组件和参数不变，只改底色 -->
      <div class="cp-related">
        <RelatedGuides
          :title="locale === 'zh' ? '继续确认补偿、资格与申请节奏' : 'Continue With Pay, Eligibility, and Application Timing'"
          :intro="locale === 'zh' ? '了解福利与补偿后，建议继续确认自己是否符合基础资格、筛查会包含什么，以及申请后每个阶段如何推进。' : 'After reviewing pay and benefits, confirm basic eligibility, screening expectations, and how each application stage moves forward.'"
          :links="relatedGuides"
        />
      </div>

      <!-- 结尾申请：深色通栏，左边标题、说明和按钮，右边带描边框的合影 -->
      <section class="ipg-band ipg-band--ink cp-cta">
        <span class="ipg-rings cp-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap cp-cta__grid">
          <div>
            <h2 class="ipg-h2 cp-cta__title">
              {{ c.ctaTitle }}
            </h2>
            <p class="ipg-lead cp-cta__lead">
              {{ c.ctaBody }}
            </p>
            <div class="ipg-btn-row cp-cta__actions">
              <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                <span>{{ c.ctaButton }}</span>
                <Icon name="radix-icons:arrow-right" class="cp-icon" />
              </NuxtLink>
            </div>
          </div>

          <div class="ipg-frame cp-cta__frame">
            <div class="cp-cta__media">
              <OptimizedPicture
                :src="PAGE_ASSETS.cta"
                :avif-src="avifSrc(PAGE_ASSETS.cta)"
                :alt="c.ctaTitle"
                :width="1068"
                :height="601"
                picture-class="contents"
                loading="lazy"
                decoding="async"
              />
            </div>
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
 * /surrogate-compensation 页面专用版式（2026-12-12 重做，“数字优先，像一张对账单”）
 * 共用的 ipg- 类在 assets/css/ip-guide.css；这里只放本页布局和少量覆盖。
 * 覆盖共用样式的地方：
 * - 眉标和小标签从 12px 放大到 13px（本轮要求小标签不小于 13px）；
 * - 时间线不用 .ipg-timeline::before 的整条竖线，改成只画在节点之间的连接线（竖排和桌面横排各一套）；
 * - 中文页的金额和编号优先用 Cormorant 数字，与英文页一致；
 * - 窄屏时错位描边框收小到 10px。
 * 对共用组件（SeoTrustNote、RelatedGuides、OptimizedPicture）只在外面包一层，或改底色和图片裁切。
 */

/* ---------- 通用 ---------- */
.cp {
  min-height: 100vh;
}

.cp .ipg-eyebrow,
.cp .ipg-label {
  font-size: 13px;
}

.cp :is(.ipg-h1, .ipg-h2, .ipg-h3, .cp-ledger__title) {
  text-wrap: balance;
}

.cp :is(.ipg-lead, .ipg-body, .ipg-faq__q) {
  text-wrap: pretty;
}

/* 中文标题只在标点和空格处换行，放不下时才在字间断开 */
:lang(zh) .cp :is(.ipg-h1, .ipg-h2, .ipg-h3, .ipg-faq__q, .cp-ledger__title) {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* 结尾的中文 H2 是一整句，没有标点可断：改回普通断行，由 balance 把两行排匀，不会在行尾剩一两个字 */
:lang(zh) .cp .cp-cta__title {
  word-break: normal;
}

/* 概览的中文 H2 同样没有标点可断（12 个字）：窄一些的桌面宽度按屏宽收字号，始终排成一行，不把词拆开 */
@media (min-width: 1024px) {
  :lang(zh) .cp .cp-h2--plain {
    font-size: min(38px, 3.2vw);
  }
}

/* 中文 H2 在手机上最长的一段有 13 个字，27px 时比版心宽 1px，收到 26px；更窄的手机按屏宽再缩 */
@media (max-width: 1023px) {
  :lang(zh) .cp .ipg-h2 {
    font-size: min(26px, 6.8vw);
  }
}

:lang(zh) .cp :is(.ipg-figure, .ipg-amount, .ipg-num, .ipg-node, .cp-index) {
  font-family: 'Cormorant', var(--font-display);
}

.cp-index {
  font-variant-numeric: lining-nums tabular-nums;
}

.cp-h2 {
  margin-top: 16px;
}

.cp-icon {
  flex: none;
  width: 16px;
  height: 16px;
}

.cp-intro {
  display: grid;
  gap: 16px;
}

.cp-intro .ipg-lead,
.cp-lead {
  color: rgba(60, 36, 21, 0.9);
}

@media (min-width: 1024px) {
  .cp-h2 {
    margin-top: 20px;
  }

  /* 标题区改为顶部对齐（共用样式是底部对齐）；右栏让出眉标的高度，第一行和 H2 第一行齐平 */
  .cp-head {
    align-items: start;
  }

  .cp-head > :last-child {
    padding-top: 50px;
  }
}

@media (max-width: 639px) {
  .cp .ipg-frame::before {
    transform: translate(10px, 10px);
  }
}

/* ---------- 首屏 ---------- */
.cp-hero {
  padding-block: 40px 64px;
}

.cp-hero__rings {
  display: none;
}

.cp-hero__grid {
  position: relative;
  display: grid;
  gap: 44px;
}

.cp-hero__title {
  margin-top: 20px;
}

.cp-hero__lead {
  max-width: 36em;
  margin-top: 20px;
  color: rgba(250, 241, 224, 0.86);
}

.cp-hero__deck {
  display: grid;
  margin-top: 28px;
  padding-top: 26px;
  border-top: 1px solid var(--ipg-line-light);
}

.cp-hero__amount {
  margin-top: 10px;
  font-size: 68px;
  color: var(--ipg-accent-on-dark);
}

.cp-hero__caveat {
  margin-top: 12px;
  font-size: 16px;
  line-height: 1.55;
  color: rgba(250, 241, 224, 0.84);
}

.cp-hero__actions {
  margin-top: 28px;
}

.cp-hero__features {
  margin-top: 28px;
  font-size: 16px;
  line-height: 1.5;
  color: rgba(250, 241, 224, 0.9);
}

.cp-hero__side {
  display: grid;
  gap: 40px;
}

.cp-hero__frame {
  margin-right: 10px;
}

.cp-hero__media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: var(--ipg-radius);
  background: var(--ipg-bark);
}

.cp-hero__media :deep(img) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 32%;
}

/* “本页你将了解”：细线分隔的锚点列表 */
.cp-toc__list {
  margin-top: 14px;
  border-top: 1px solid var(--ipg-line-light);
}

.cp-toc__list > li {
  border-bottom: 1px solid var(--ipg-line-light);
}

.cp-toc__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 48px;
  padding: 11px 0;
  font-size: 16px;
  line-height: 1.45;
  color: rgba(250, 241, 224, 0.9);
  transition: color 0.2s ease;
}

.cp-toc__link:hover {
  color: #fff;
}

.cp-toc__arrow {
  flex: none;
  width: 10px;
  height: 14px;
  background: var(--ipg-accent-on-dark);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 14'%3E%3Cpath d='M5 0v12M1 8.5 5 12.5 9 8.5' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 14'%3E%3Cpath d='M5 0v12M1 8.5 5 12.5 9 8.5' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
  transition: transform 0.2s ease;
}

.cp-toc__link:hover .cp-toc__arrow {
  transform: translateY(3px);
}

@media (min-width: 640px) {
  .cp-hero__features {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 28px;
  }

  .cp-hero__frame {
    margin-right: 16px;
  }

  .cp-hero__media {
    aspect-ratio: 16 / 9;
  }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .cp-toc__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 40px;
    border-top: 0;
    border-bottom: 1px solid var(--ipg-line-light);
  }

  .cp-toc__list > li {
    border-top: 1px solid var(--ipg-line-light);
    border-bottom: 0;
  }
}

@media (min-width: 1024px) {
  .cp-hero {
    padding-block: 72px 96px;
  }

  .cp-hero__rings {
    display: block;
    top: -280px;
    right: -200px;
  }

  .cp-hero__grid {
    grid-template-columns: minmax(0, 1.22fr) minmax(0, 0.78fr);
    column-gap: 72px;
    align-items: start;
  }

  .cp-hero__title {
    margin-top: 22px;
  }

  .cp-hero__lead {
    margin-top: 24px;
  }

  .cp-hero__deck {
    margin-top: 34px;
    padding-top: 30px;
  }

  .cp-hero__amount {
    font-size: 88px;
  }

  .cp-hero__actions {
    margin-top: 32px;
  }

  .cp-hero__side {
    gap: 44px;
    padding-top: 8px;
  }

  .cp-hero__media {
    aspect-ratio: 5 / 4;
  }

  .cp-toc__link {
    min-height: 44px;
    padding: 10px 0;
    font-size: 15px;
  }
}

/* 窄一些的桌面宽度：英文 H1 收一号，免得排成四行把金额挤出首屏 */
@media (min-width: 1024px) and (max-width: 1279px) {
  .cp-hero__title:not(:lang(zh)) {
    font-size: 52px;
  }
}

/* 宽屏：金额和三条说明并排，中间一条竖线；预估说明和按钮在下面通栏 */
@media (min-width: 1200px) {
  .cp-hero__deck {
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-areas:
      'pay features'
      'caveat caveat'
      'actions actions';
    column-gap: 28px;
  }

  .cp-hero__pay {
    grid-area: pay;
  }

  .cp-hero__caveat {
    grid-area: caveat;
    margin-top: 18px;
  }

  .cp-hero__actions {
    grid-area: actions;
  }

  .cp-hero__features {
    grid-area: features;
    display: grid;
    align-self: center;
    gap: 12px;
    margin-top: 0;
    padding-left: 28px;
    border-left: 1px solid var(--ipg-line-light);
    font-size: 15px;
  }
}

/* ---------- 01 概览：三个金额 ---------- */
.cp-figures {
  overflow: hidden;
}

.cp-figures__row {
  display: grid;
}

.cp-figure {
  padding: 28px 24px;
}

.cp-figure + .cp-figure {
  border-top: 1px solid var(--ipg-line);
}

.cp-figure__title {
  font-family: var(--font-text);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

:lang(zh) .cp-figure__title {
  font-size: 14px;
  letter-spacing: 0.12em;
}

.cp-figure__amount {
  margin-top: 14px;
  font-size: 54px;
}

.cp-figure__unit {
  font-size: 0.42em;
  letter-spacing: 0;
}

.cp-figure__text {
  margin-top: 14px;
}

/* 预估说明是合规提示：紧跟数字，字号和颜色都不弱化 */
.cp-figures__note {
  padding: 18px 24px;
  border-top: 1px solid var(--ipg-line-strong);
  background: rgba(193, 124, 69, 0.09);
  box-shadow: inset 3px 0 0 var(--ipg-maple);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.6;
  color: var(--ipg-bark);
}

/* 平板：每个金额一行，左边标题和数字，右边说明 */
@media (min-width: 640px) and (max-width: 1023px) {
  .cp-figure {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-areas:
      'title text'
      'amount text';
    column-gap: 32px;
    padding: 30px 32px;
  }

  .cp-figure__title {
    grid-area: title;
  }

  .cp-figure__amount {
    grid-area: amount;
  }

  .cp-figure__text {
    grid-area: text;
    align-self: center;
    margin-top: 0;
  }

  .cp-figures__note {
    padding: 18px 32px;
  }
}

@media (min-width: 1024px) {
  .cp-figures__row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .cp-figure {
    padding: 40px 36px 38px;
  }

  .cp-figure + .cp-figure {
    border-top: 0;
    border-left: 1px solid var(--ipg-line);
  }

  .cp-figure__amount {
    margin-top: 18px;
    font-size: clamp(58px, 4.7vw, 68px);
  }

  .cp-figure__text {
    margin-top: 18px;
  }

  .cp-figures__note {
    padding: 20px 36px;
    font-size: 17px;
  }
}

/* ---------- 左标题、右内容的两栏（02 补偿方案、05 付款时间表） ---------- */
.cp-split {
  display: grid;
  gap: 36px;
}

.cp-split__intro {
  margin-top: 18px;
}

/* 桌面端各版块右栏的起点都和 .ipg-head 的右栏对齐（5fr / 6fr，间距 64px） */
@media (min-width: 1024px) {
  .cp-split {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    column-gap: 64px;
    align-items: start;
  }

  .cp-split__head {
    position: sticky;
    top: 140px;
  }

  .cp-split__intro {
    margin-top: 24px;
  }
}

/* 窄一些的桌面宽度：英文 H2 全页收到 40px，左栏里的长标题不至于排到五行 */
@media (min-width: 1024px) and (max-width: 1279px) {
  .cp .ipg-h2:not(:lang(zh)) {
    font-size: 40px;
  }
}

/* ---------- 02 补偿方案：账单式清单 ---------- */
.cp-ledger {
  padding: 6px 22px;
}

.cp-ledger__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 18px 0;
}

.cp-ledger__row + .cp-ledger__row {
  border-top: 1px solid var(--ipg-line);
}

.cp-ledger__title {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.25;
}

:lang(zh) .cp-ledger__title {
  font-size: 18px;
  line-height: 1.45;
}

.cp-ledger__when {
  margin-top: 4px;
  font-size: 15px;
  line-height: 1.5;
  color: rgba(60, 36, 21, 0.74);
}

.cp-ledger__amount {
  flex: none;
  font-size: 27px;
  text-align: right;
}

.cp-ledger__amount--text {
  font-size: 19px;
  font-style: italic;
  color: var(--ipg-accent);
}

:lang(zh) .cp-ledger__amount--text {
  font-family: var(--font-display);
  font-size: 17px;
  font-style: normal;
}

.cp-addons {
  margin-top: 36px;
}

.cp-addons__body {
  margin-top: 10px;
}

@media (min-width: 1024px) {
  .cp-ledger {
    padding: 10px 36px;
  }

  .cp-ledger__row {
    gap: 32px;
    padding: 22px 0;
  }

  .cp-ledger__title {
    font-size: 24px;
  }

  :lang(zh) .cp-ledger__title {
    font-size: 20px;
  }

  .cp-ledger__amount {
    font-size: 32px;
  }

  .cp-ledger__amount--text {
    font-size: 22px;
  }

  :lang(zh) .cp-ledger__amount--text {
    font-size: 19px;
  }

  .cp-addons {
    margin-top: 44px;
  }
}

/* ---------- 03 影响补偿的因素：编号列表 ---------- */
.cp-factors {
  border-top: 1px solid var(--ipg-line-strong);
}

.cp-factor {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 14px 18px;
  padding: 28px 0;
  border-bottom: 1px solid var(--ipg-line);
}

.cp-factor__text {
  grid-column: 1 / -1;
}

@media (min-width: 1024px) {
  /* 第三列的宽度等于 .ipg-head 右栏的宽度，正文和上面的导语左边对齐 */
  .cp-factor {
    grid-template-columns: 96px minmax(0, 1fr) calc((100% - 64px) * 6 / 11);
    align-items: start;
    column-gap: 40px;
    padding: 40px 0;
  }

  .cp-factor__num {
    padding-top: 2px;
  }

  .cp-factor__text {
    grid-column: auto;
  }
}

/* ---------- 04 付款时间线 ---------- */
.cp-timeline__head {
  max-width: 900px;
  margin-bottom: 40px;
}

/* 共用样式的整条竖线会一直画到最后一个节点下面，这里关掉，改成节点之间的连接线 */
.cp-steps::before {
  display: none;
}

.cp-step {
  padding-bottom: 34px;
}

.cp-step:last-child {
  padding-bottom: 0;
}

.cp-step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 48px;
  bottom: 8px;
  left: 19.5px;
  width: 1px;
  background: rgba(227, 178, 135, 0.4);
}

.cp-step__title {
  padding-top: 5px;
}

.cp-step__body {
  display: grid;
  gap: 8px;
  margin-top: 8px;
}

.cp-timeline__actions {
  margin-top: 40px;
  padding-top: 32px;
  border-top: 1px solid var(--ipg-line-light);
}

@media (min-width: 1024px) {
  .cp-timeline__head {
    margin-bottom: 64px;
  }

  .cp-steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 56px;
  }

  /* 每一步占两行（标题、正文），用 subgrid 让同一行三步的正文起点对齐；不支持 subgrid 的浏览器只是不对齐 */
  .cp-steps > .cp-step {
    display: grid;
    grid-template-rows: subgrid;
    grid-row: span 2;
    align-content: start;
    padding: 66px 0 0;
  }

  .cp-steps > .cp-step:nth-child(n + 4) {
    margin-top: 60px;
  }

  /* 连接线从本节点右侧画到同一行下一个节点左侧；每行最后一个不画 */
  .cp-step:not(:last-child)::after {
    top: 20px;
    right: -40px;
    bottom: auto;
    left: 56px;
    width: auto;
    height: 1px;
  }

  .cp-step:nth-child(3n)::after {
    display: none;
  }

  .cp-step__title {
    padding-top: 0;
  }

  .cp-step__body {
    margin-top: 12px;
  }

  .cp-timeline__actions {
    margin-top: 56px;
    padding-top: 40px;
  }
}

/* ---------- 05 付款时间表：带分隔线的条目 ---------- */
.cp-schedule__note {
  margin-top: 24px;
}

.cp-entries {
  display: grid;
  gap: 36px;
}

.cp-entry {
  padding-top: 26px;
  border-top: 1px solid var(--ipg-line-strong);
}

.cp-entry > .ipg-body {
  margin-top: 12px;
}

@media (min-width: 1024px) {
  .cp-entries {
    gap: 48px;
  }

  .cp-entry {
    padding-top: 32px;
  }

  .cp-entry > .ipg-body {
    margin-top: 14px;
  }
}

/* ---------- 06 保险、托管与法律：2 × 2 细线网格 ---------- */
.cp-protect {
  display: grid;
  border-top: 1px solid var(--ipg-line-strong);
}

.cp-protect__item {
  padding: 28px 0;
}

.cp-protect__item + .cp-protect__item {
  border-top: 1px solid var(--ipg-line);
}

.cp-protect__item > .ipg-body {
  margin-top: 12px;
}

@media (min-width: 1024px) {
  /* 竖线落在 .ipg-head 两栏间距的正中，右列文字和上面的导语左边对齐 */
  .cp-protect {
    grid-template-columns: calc((100% - 64px) * 5 / 11 + 32px) minmax(0, 1fr);
  }

  .cp-protect__item {
    padding: 40px 32px 40px 0;
  }

  .cp-protect__item + .cp-protect__item {
    border-top: 0;
  }

  .cp-protect__item:nth-child(even) {
    padding: 40px 0 40px 32px;
    border-left: 1px solid var(--ipg-line);
  }

  .cp-protect__item:nth-child(n + 3) {
    border-top: 1px solid var(--ipg-line);
  }

  .cp-protect__item > .ipg-body {
    margin-top: 14px;
  }
}

/* ---------- 07 常见问题 ---------- */
.cp-faq__head {
  margin-bottom: 32px;
}

@media (min-width: 1024px) {
  .cp-faq__head {
    margin-bottom: 48px;
  }

  /* 共用样式里中文问题一律 18px，桌面端放大到 20px */
  :lang(zh) .cp .ipg-faq__q {
    font-size: 20px;
  }
}

/* ---------- 延伸阅读（RelatedGuides）：只改底色 ---------- */
.cp-related :deep(section) {
  background: var(--ipg-paper);
}

/* ---------- 结尾申请 ---------- */
.cp-cta__rings {
  display: none;
}

.cp-cta__grid {
  position: relative;
  display: grid;
  align-items: center;
  gap: 44px;
}

.cp-cta__lead {
  max-width: 32em;
  margin-top: 18px;
  color: rgba(250, 241, 224, 0.86);
}

.cp-cta__actions {
  margin-top: 30px;
}

.cp-cta__frame {
  margin-right: 10px;
}

.cp-cta__media {
  aspect-ratio: 1068 / 601;
  overflow: hidden;
  border-radius: var(--ipg-radius);
  background: var(--ipg-bark);
}

.cp-cta__media :deep(img) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (min-width: 640px) {
  .cp-cta__frame {
    margin-right: 16px;
  }
}

@media (min-width: 1024px) {
  .cp-cta__rings {
    display: block;
    bottom: -360px;
    left: -240px;
  }

  .cp-cta__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 88px;
  }

  .cp-cta__lead {
    margin-top: 22px;
  }

  .cp-cta__actions {
    margin-top: 36px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cp-toc__link,
  .cp-toc__arrow {
    transition: none;
  }

  .cp-toc__link:hover .cp-toc__arrow {
    transform: none;
  }
}
</style>

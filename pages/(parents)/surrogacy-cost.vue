<script setup lang="ts">
import { useHead } from '#imports'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import RelatedGuides from '@/components/base/RelatedGuides.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import IpgProofBand from '@/components/ip-guide/IpgProofBand.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

/**
 * 改版说明：`修改/2026-06-18-2/cost页面改版/cost 页面改版.docx`
 * 2026-12-11 版式重做：改用 `assets/css/ip-guide.css` 的 ipg- 共用版式，去掉首屏会议照片和各版块的小图标。
 * 2026-12-12（竞品对标，用户批准第 1、2、3、4、7 项）：加信任证明带、审阅人头像；结尾 CTA 换成办公室实拍照
 * （`public/images/pages/become-a-surrogate/community-story.jpg`）；环形图按分项金额重算并标出百分比。
 */

interface PaymentLineItem {
  text: string
  subItems?: string[]
}

interface PaymentStep {
  id: string
  label: string
  title: string
  amount: string
  items: PaymentLineItem[]
  note?: string
}

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const translations = {
  en: {
    metaTitle: 'Surrogacy Cost in California & the U.S. | Yunda Surrogacy',
    metaDesc:
      'Surrogacy cost in California and the U.S.: a 2026 estimated program total of $142,750, with IVF clinic fees and newborn care separate. See the full breakdown.',
    breadcrumb: ['For Intended Parents', 'Surrogacy Cost'],
    hero: {
      title: 'Surrogacy Cost in California: How Much Does Surrogacy Cost in the U.S.?',
      lead:
        'Clear, planning-focused surrogacy cost guidance for California and across the U.S. so you can compare included, separate, and case-dependent expenses.',
      primary: 'Get a Personalized Cost Estimate',
      secondary: 'Become a Parent',
      totalLabel: 'Estimated Program Total',
      totalAmount: '$142,750',
      disclaimer: 'IVF clinic fees and newborn medical care are typically separate.',
    },
    anchors: [
      { id: 'top', label: 'Cost Overview' },
      { id: 'ca-vs-us', label: 'What Changes the Cost' },
      { id: 'cost-breakdown', label: 'Cost Breakdown' },
      { id: 'payments', label: 'Payment Timeline' },
      { id: 'whats-not-included', label: 'What\'s Not Included' },
      { id: 'financing', label: 'Financing & Budget' },
      { id: 'faq', label: 'FAQ' },
    ],
    navLabel: 'On this page',
    ca: {
      title: 'Surrogacy Cost in California vs. the U.S.: What Changes the Cost?',
      drivers: [
        {
          id: 'legal',
          title: 'Legal & Court Process',
          content:
            'California is generally a well-established state for surrogacy, and the legal path is often straightforward—but your surrogacy cost in California can still shift depending on your specific situation. That’s why when we explain surrogacy fees, we separate legal work from court parentage steps.',
        },
        {
          id: 'compensation',
          title: 'Surrogate Compensation',
          content:
            'A big part of surrogacy cost breakdown is surrogate compensation. In California (and some nearby markets), compensation expectations and cost-of-living can be higher than many other states—so the total cost of surrogacy may trend higher there.',
        },
        {
          id: 'insurance',
          title: 'Insurance',
          content:
            'When intended parents ask me how much does surrogacy costs in the U.S., insurance is usually the biggest wildcard. Even in California, coverage can vary a lot depending on the surrogate’s plan, exclusions, deductibles, and out-of-pocket maximums.',
        },
        {
          id: 'medical',
          title: 'Medical Variables',
          content:
            'No matter where you’re doing surrogacy, certain medical outcomes can change the cost. Twins, a C-section, or special medical needs can add to surrogacy expenses.',
        },
      ],
    },
    breakdown: {
      title: 'Surrogacy Cost Breakdown: Surrogacy Fees Explained (California & U.S.)',
      totalLabel: 'Estimated Program Total',
      totalAmount: '$142,750',
      cards: [
        {
          title: 'Agency Service Fee',
          amount: '$50,000',
          description:
            'Covers recruitment, screening, matching, case management, coordination, communication, and support throughout the surrogacy journey.',
        },
        // 2026-12-12：补上这一行（用户确认），金额取自本页已公开的分项，让明细加总到 $142,750
        {
          title: 'Screening & Pregnancy-Stage Coordination',
          amount: '$8,400',
          description:
            'Psychological evaluation $2,500, surrogate background investigation $900, and pregnancy-stage coordination $5,000.',
        },
        {
          title: 'Trust Account Management',
          amount: '$2,000',
          description:
            'Covers the administration and tracking of trust funds, helping payments and reimbursements stay organized and transparent.',
        },
        {
          title: 'Insurance Review & Coverage Setup',
          amount: '$12,600',
          description:
            'Includes insurance review, coverage planning, life insurance allocation, and estimated health insurance premium support.',
        },
        {
          title: 'Legal Fees',
          // 2026-12-12：由 'Itemized estimate' 改为合计金额：$3,750 + $1,500 + $3,500（本页已公开的分项）
          amount: '$8,750',
          description:
            'Includes agreement drafting and review, surrogate attorney contract review, and prenatal parentage legal service/PBO. Each line follows the 2026 customer estimate and the written agreement.',
        },
        {
          title: 'Surrogate Compensation',
          amount: '$50,000 + estimated $11,000 support',
          description:
            'Covers base surrogate compensation and related support. Final compensation may vary depending on match details and case circumstances.',
        },
      ],
      fixedTitle: 'Included in the Estimated Program Total',
      fixedIntro: 'These are the main program costs shown in the 2026 estimate. The estimate is for planning and is not a fixed quote:',
      fixedList: [
        'Agency service fee',
        'Screening and pregnancy-stage coordination',
        'Trust account management',
        'Insurance review and coverage setup',
        'Legal fees',
        'Surrogate compensation',
      ],
      variableTitle: 'Case-Dependent Costs',
      variableIntro: 'These costs vary depending on your unique journey and are usually paid as incurred:',
      variableList: [
        'Medical screening travel',
        'Embryo transfer travel',
        'Surrogate life insurance',
        'Surrogate medical insurance premiums',
        'Twins or multiples',
        'C-section compensation',
        'Mock cycle or cycle cancellation',
        'Breast milk support',
        'Miscarriage-related compensation',
      ],
      donutTitle: 'Where Costs Usually Go',
      donutLegend: [
        'Agency service fee',
        'Surrogate compensation',
        'Legal and parentage services',
        'Insurance and support',
        'Trust management',
        'Screening and pregnancy-stage coordination',
      ],
      donutNote: 'Shares of the $142,750 estimate, calculated from the itemized 2026 figures on this page and rounded to whole percentages.',
      fixed: [
        {
          title: '1) Surrogacy Agency Service fee',
          amount: '$50,000',
          description:
            'This is the core surrogacy agency fee for recruitment, screening, matching, and full journey coordination/case management.',
          subItems: [
            'Within this program structure, required screening line-items are listed separately: psychological evaluation $2,500 and surrogate background investigation $900.',
          ],
        },
        {
          title: '2) Trust Account Management',
          amount: '$2,000',
          description:
            'This is the trust/escrow account management fee (how funds are administered and tracked).',
          subItems: [
            'Separate from this, the plan also notes a trust “reserve deposit” used for certain reimbursable costs; see the “Included vs. Not Included” section below.',
          ],
        },
        {
          title: '3) Insurance Review & Coverage Setup',
          amount: '$12,600',
          description: 'To keep insurance-related costs clear and easy to track, I break them into three lines:',
          subItems: [
            'Health insurance professional review & management: $2,000',
            'Surrogate life insurance (reimbursable): $600',
            'Surrogate health insurance premium (reimbursable): $10,000',
          ],
        },
        {
          title: '4) Legal Fees (Surrogacy Agreement)',
          amount: 'Itemized estimate',
          description: 'To make legal costs easy to compare, the 2026 estimate lists these itemized legal lines:',
          subItems: [
            'Surrogacy Agreement Drafting & Review: $3,750',
            'Surrogate’s Attorney Contract Review: $1,500',
            'California Parentage / PBO: $3,500',
          ],
        },
        {
          title: '5) Surrogate Compensation',
          amount: '$50,000 + estimated $11,000 support',
          description:
            'This is one of the biggest drivers of surrogacy costs in California and across the U.S., and it can vary by match and circumstances.',
        },
      ],
      variable: [
        {
          id: 'screening-travel',
          title: '6) Necessary Travel Expenses During the Medical Screening Stage',
          amount: '',
          description:
            'This is reimbursable, pay-as-incurred. Only required travel is covered, paid from trust with valid receipts.',
          caseDependent: true,
        },
        {
          id: 'transfer-travel',
          title: '7) Necessary Travel Expenses Related to the Embryo Transfer Cycle',
          amount: '',
          description:
            'This is reimbursable, pay-as-incurred. Only necessary transfer-cycle travel is covered, reimbursed with documentation.',
          caseDependent: true,
        },
        {
          id: 'life-insurance',
          title: '8) Surrogate Life Insurance',
          amount: '',
          description:
            'This is reimbursable, pay-as-incurred. Premiums are paid from trust based on actual invoices; $0 if not incurred.',
          caseDependent: true,
        },
        {
          id: 'medical-premiums',
          title: '9) Surrogate Medical Insurance Premiums',
          amount: '',
          description:
            'This is reimbursable, pay-as-incurred. Premiums only (not medical bills), paid from trust per billing; reconciled to actuals.',
          caseDependent: true,
        },
      ],
      additional: [
        'Multiples (twins): $10,000',
        'C-section compensation: $5,000',
        'Mock cycle: $500; Cycle cancellation: $500',
        'Breast milk: $300/week',
        'Miscarriage: before 12 weeks $1,000 (or $2,000 with D&C); after 12 weeks / stillbirth $2,000',
      ],
      included: [
        'This is an estimate—you are responsible for actual costs incurred during the journey.',
        'Any unused funds are reconciled and returned after final accounting.',
      ],
      notIncluded: [
        'IVF clinic fees are not included.',
        'Newborn medical care after birth is not included.',
      ],
    },
    payments: {
      title: 'Surrogacy Payments Timeline: When You Pay Each Cost (California & U.S.)',
      intro:
        'If you are asking how much do you pay for surrogacy, the timing matters just as much as the total. Here’s the clear timeline.',
      trustButton: 'How the trust account works',
      trustTitle: 'How Trust Payments Protect You',
      trustPoints: [
        {
          title: 'Funds Stay in a Trust Account',
          text: 'Funds are held securely and released according to the approved surrogacy plan.',
        },
        {
          title: 'Reimbursable Items Are Paid as Incurred',
          text: 'Case-dependent expenses are documented and reimbursed according to program guidelines.',
        },
        {
          title: 'Unused Funds Are Reconciled and Returned',
          text: 'After final accounting, any remaining unused funds are reconciled and returned to you.',
        },
      ],
      labels: {
        milestone: 'Milestone',
        deposit: 'Deposit amount',
        covers: 'What it covers',
        notes: 'Notes',
      },
      steps: [
        {
          id: 'payment-1',
          label: 'Payment #1',
          title: 'Payment #1 — $42,400 (After Medical Records Pre-Review Approval)',
          amount: '$42,400',
          items: [
            { text: 'Project management & service support (Part 1 of 2)' },
            { text: 'Psychological evaluation' },
            { text: 'Surrogate background investigation' },
            { text: 'Trust account management service' },
            { text: 'Medical insurance professional review & management' },
          ],
          note: 'This is the “foundation” payment that gets the case moving in an organized way.',
        },
        {
          id: 'payment-2',
          label: 'Payment #2',
          title: 'Payment #2 — $66,850 (After Legal Documents Are Effective / Surrogacy Agreement Notarized)',
          amount: '$66,850',
          items: [
            { text: 'Project management & service support (Part 2 of 2)' },
            {
              text: 'Legal fees (surrogacy agreement)',
              subItems: ['Intended Parents’ attorney', 'Surrogate’s attorney'],
            },
            { text: 'Base surrogate compensation (deposit, Part 1 of 2)' },
            { text: 'Surrogate benefits/support plan (estimated)' },
            { text: 'Surrogate life insurance premium (pay-as-incurred)' },
            { text: 'Surrogate medical insurance premium allocation (pay-as-incurred)' },
          ],
          note:
            'This stage typically makes the budget feel more “real” because the legal and compensation structure is fully in place.',
        },
        {
          id: 'payment-3',
          label: 'Payment #3',
          title: 'Payment #3 — $33,500 (After Heartbeat Confirmation)',
          amount: '$33,500',
          items: [
            { text: 'Pregnancy-stage cycle management (coordination)' },
            { text: 'California parentage / PBO' },
            { text: 'Base surrogate compensation (deposit, Part 2 of 2)' },
            { text: 'Surrogate medical insurance premium allocation (pay-as-incurred)' },
          ],
          note:
            'Base compensation is often paid out in equal monthly installments per the legal agreement (commonly across 10 months).',
        },
      ],
    },
    whatsNotIncluded: {
      title: 'Important Notes — What’s Not Included',
      intro:
        'Some costs are separate from the surrogacy program estimate. Understanding these items upfront helps you compare quotes more accurately and plan your full budget with confidence.',
      items: [
        {
          id: 'ivf',
          title: 'IVF Clinic and Donor Egg Costs',
          text: 'IVF clinic fees are not included and are set by your clinic. They may include IVF procedures, embryo creation, medications, monitoring, transfer-related clinic services, and other fertility clinic charges. Donor egg costs are not included either. If your plan uses donor eggs, donor-program or egg-bank fees and related clinic charges are separate and should be itemized by the clinic or donor program.',
        },
        {
          title: 'Newborn Medical Care',
          text: 'Newborn medical care is not included. Delivery hospital fees, pediatric care, NICU care, vaccinations, and newborn-related medical costs are typically separate.',
        },
        {
          title: 'Insurance Timing',
          text: 'Insurance availability, premium costs, and coverage details may change during the journey. Timing and plan availability can affect the final budget.',
        },
        {
          title: 'Reserve Deposit',
          text: 'Some cases may require an additional reserve deposit for reimbursable or unpredictable expenses. Any unused funds are reconciled after final accounting.',
        },
      ],
    },
    why: {
      title: 'Why Is Surrogacy Expensive?',
      intro:
        'If you’ve found yourself asking “why is surrogacy expensive?”, you’re not being picky—you’re being responsible. Surrogacy is a coordinated medical-legal journey with real protections, real risks, and real human effort involved. Here’s the simplest, most honest explanation.',
      reasons: [
        {
          id: 'reason-1',
          title: 'You’re paying for a full, managed journey—not one transaction',
          description:
            'A big part of surrogacy costs is the work required to coordinate screening, timelines, communication, and problem-solving across multiple parties—so the process stays clear and controlled.',
          bullets: [
            'Program management & service support: $50,000 (often structured as $35,000 + $15,000)',
            'Pregnancy-stage coordination: $5,000',
          ],
        },
        {
          id: 'reason-2',
          title: 'Surrogate compensation reflects the reality of pregnancy',
          description:
            'Compensation is usually one of the biggest components because it reflects the surrogate’s time, commitment, and the physical demands of pregnancy.',
          bullets: [
            'Base surrogate compensation: $50,000 (commonly deposited as $30,000 + $20,000)',
            'Benefits/support plan (estimated total): $11,000 (e.g., signing bonus, monthly allowance, maternity clothing, health support, housekeeping support, and certain transfer-cycle stipends)',
          ],
        },
        {
          id: 'reason-3',
          title: 'Legal protection isn’t optional—especially for parentage',
          description:
            'Legal steps protect everyone involved and help secure parentage correctly, including California’s parentage process.',
          bullets: ['Legal agreement: $5,250 (IP attorney $3,750 + surrogate attorney $1,500)', 'Court parentage / PBO: $3,500'],
        },
        {
          id: 'reason-4',
          title: 'Insurance and risk planning are major cost drivers',
          description:
            'Insurance is often a key variable because timing and plan availability differ, and some items are paid as incurred—so escrow budgeting helps keep it predictable.',
          bullets: [
            'Medical insurance premium budgeting: $10,000 (often split $5,000 + $5,000)',
            'Life insurance premium budgeting: $600',
            'Insurance review & management: $2,000',
          ],
        },
        {
          id: 'reason-5',
          title: 'Real-life outcomes can add cost (and they shouldn’t be hidden)',
          description:
            'Some journeys include medical outcomes that change costs. Listing these up front keeps your cost breakdown honest.',
          bullets: [
            'Twins: $10,000',
            'C-section: $5,000',
            'Medically-required support may include documented lost-wage reimbursement, childcare (e.g., $100/child/day), and approved spouse/companion support (e.g., $500/week).',
          ],
        },
      ],
    },
    // 2026-12-24（提示词 EN-CO-04）：标题不变。标题下先回答“能不能分期、有没有贷款和资助”，再给一张“几种办法”的表。
    // 资助项目的金额和条件取自各机构官网，2026-12-24 核对；来源见 seo-project/05-content/briefs/2026-12-24-geo-prompts-ip-pages-brief.md。
    // 原来 intro 末尾“不推荐具体贷款……”一句移到 footnote，文字不变。
    financing: {
      title: 'How to Finance Surrogacy Costs: Loans, Grants & Budget Planning',
      answer:
        'Surrogacy can be paid for in stages, and both loans and grants exist; many families combine several sources. Yunda Surrogacy’s 2026 estimate of $142,750 is paid in three milestone deposits: $42,400 after medical-record pre-review approval, $66,850 once the legal documents are effective, and $33,500 after heartbeat confirmation. Grants and loans come from outside organizations; Yunda Surrogacy does not lend money.',
      intro:
        'Build a dated cash-flow plan before comparing financial help. The current 2026 program estimate of $142,750 is for planning. Add separate IVF/ART, donor egg, embryo, newborn, and case-dependent medical budgets before deciding how much funding may be needed.',
      columns: ['Option', 'How it works', 'What to check first'],
      rows: [
        ['Milestone payments', 'Yunda Surrogacy’s 2026 estimate is paid in three deposits that follow milestones rather than calendar dates: $42,400, $66,850 and $33,500. IVF clinic fees are billed by your clinic', 'Which milestone triggers each deposit, and how much cash you need ready before the next one'],
        ['Baby Quest Foundation grant', 'Surrogacy grants generally do not exceed $20,000 and are awarded twice a year. They pay future costs such as escrow, legal work, insurance and transfer fees, and do not cover creating embryos', 'You need embryos already created and an agency chosen before you apply, and the grant must be issued before embryo transfer. Applicants must be permanent U.S. residents'],
        ['Cade Foundation Family Building Grant', 'Up to $10,000 per funded family, offered twice a year. A gestational carrier is an eligible use', 'It requires an infertility diagnosis from your doctor and U.S. citizenship or permanent residency'],
        ['Gift of Parenthood grant', 'Up to $20,000, awarded quarterly, for fertility treatment, gestational surrogacy or adoption', 'Applicants must live in the United States, Canada or the United Kingdom and show financial need'],
        ['Men Having Babies (GPAP)', 'The Gay Parenting Assistance Program, run by the nonprofit Men Having Babies, helps gay prospective parents with provider discounts in Stage I and a pro bono program in Stage II. Yunda Surrogacy’s profile in the Men Having Babies directory lists a discount', 'Men Having Babies decides eligibility and places'],
        ['Employer benefits', 'Some employers reimburse family-building costs', 'Ask HR in writing whether the benefit covers gestational surrogacy as well as IVF, and what the lifetime limit is'],
        ['Loans', 'Banks, credit unions and specialist lenders offer personal loans and home-equity borrowing. Yunda Surrogacy does not arrange loans', 'APR, fees, term and total repayment. A home-equity loan uses your home as collateral'],
      ],
      footnote:
        'Grant terms are as each organization published them on December 24, 2026, and they change. Yunda Surrogacy does not recommend a specific loan, lender, grant, financial product, or partner, and takes no part in award or lending decisions.',
      sourcesLabel: 'Sources:',
      sources: [
        { label: 'Baby Quest Foundation: surrogacy grants', href: 'https://babyquestfoundation.org/surrogacy/' },
        { label: 'Cade Foundation: Family Building Grant', href: 'https://cadefoundation.org/familygrant' },
        { label: 'Gift of Parenthood: grant program', href: 'https://give.giftofparenthood.org/grant-program/' },
        { label: 'Men Having Babies: assistance program', href: 'https://menhavingbabies.org/assistance/' },
        { label: 'RESOLVE: scholarships and grants', href: 'https://resolve.org/learn/financial-resources/fertility-treatment-scholarships-and-grants/' },
      ],
      items: [
        {
          title: 'Compare the full funding mix',
          text:
            'Compare savings, employer family-building benefits, grants or scholarships, crowdfunding, personal installment loans, and secured borrowing by eligibility, timing, liquidity, total cost, and risk. Verify each benefit or award directly and do not count unconfirmed funds in the budget.',
        },
        {
          title: 'Review every loan term',
          text:
            'Compare APR and interest rate, origination or documentation fees, optional insurance, late fees, fixed or variable rate, term, monthly payment, total scheduled repayment, first payment date, prepayment terms, net amount received, and any co-borrower responsibility.',
        },
        {
          title: 'Understand collateral and repayment risk',
          text:
            'A home-equity loan or line of credit uses the home as collateral, so missed repayment can put the home at risk. A longer term may reduce the monthly payment while increasing total repayment. Model delays, higher case costs, and the timing of any unused-fund reconciliation.',
        },
        {
          title: 'Keep each budget layer separate',
          text:
            'Keep the program estimate and the $42,400, $66,850, and $33,500 planning stages separate from IVF clinic fees, egg retrieval, donor egg services, embryo creation or testing, storage, transfer, newborn medical care, and case-dependent medical, travel, or insurance expenses.',
        },
      ],
      note:
        'The $12,600 insurance review and premium planning budget is also a planning estimate. Financing approval, insurance coverage, clinic charges, medical events, fees, and final accounting can change the amount a family needs. Consider independent financial, tax, and legal review when the decision involves substantial debt, collateral, or agreement obligations.',
    },
    faq: {
      title: 'Surrogacy Cost FAQ (California, U.S., Insurance, IVF, Payments)',
      intro: 'Use the search to find the exact question you are looking for, then expand any answer for the full explanation.',
      placeholder: 'Search FAQs (California, insurance, IVF, payments)',
      matchWord: 'matches',
    },
    footer: {
      title: 'Ready to estimate your California surrogacy cost?',
      body: 'Start with a clear breakdown, then get a personalized estimate based on your goals and timeline.',
      primary: 'Get a Personalized Surrogacy Cost Estimate',
      secondary: 'Become a Parent',
    },
  },
  zh: {
    metaTitle: '加州代孕费用：美国代孕要花多少钱？',
    metaDesc: '加州代孕费用：Yunda Surrogacy 2026 年项目预估总额 $142,750，IVF 诊所费用和新生儿医疗另计。查看费用拆分、三笔付款节点和不包含的项目。',
    breadcrumb: ['准父母指南', '代孕费用'],
    hero: {
      title: '加州代孕费用：美国代孕要花多少钱？',
      lead: '透明、全面的加州及全美代孕定价，让你更有信心、更清晰地规划预算。',
      primary: '获取个性化费用估算',
      secondary: '成为父母',
      totalLabel: '项目预估总额',
      totalAmount: '$142,750',
      disclaimer: 'IVF 诊所费用和新生儿医疗通常单独计算。',
    },
    anchors: [
      { id: 'top', label: '费用总览' },
      { id: 'ca-vs-us', label: '费用影响因素' },
      { id: 'cost-breakdown', label: '费用拆分' },
      { id: 'payments', label: '付款时间线' },
      { id: 'whats-not-included', label: '不包含项目' },
      { id: 'financing', label: '融资与预算' },
      { id: 'faq', label: '常见问题' },
    ],
    navLabel: '本页内容',
    ca: {
      title: '加州 vs 美国：哪些因素影响代孕费用？',
      drivers: [
        {
          id: 'legal',
          title: '法律与法院流程',
          content:
            '加州代孕法律路径成熟，但费用仍会因你的具体情况而变化。因此我们拆分法律工作与法院亲子关系步骤，让费用构成更清晰。',
        },
        {
          id: 'compensation',
          title: '代孕补偿',
          content:
            '补偿是费用大头。加州及周边的补偿期望与生活成本更高，总成本可能高于其他州。',
        },
        {
          id: 'insurance',
          title: '保险',
          content:
            '保险通常是最大不确定性。即使在加州，覆盖范围、排除条款、免赔额和自付上限也会因代孕者计划而异。',
        },
        {
          id: 'medical',
          title: '医疗变量',
          content:
            '无论在何处进行代孕，双胎、剖宫产或特殊医疗需求都可能增加费用。',
        },
      ],
    },
    breakdown: {
      title: '代孕费用拆分：费用说明（加州 & 美国）',
      totalLabel: '项目预估总额',
      totalAmount: '$142,750',
      cards: [
        {
          title: '机构服务费',
          amount: '$50,000',
          description: '涵盖招募、筛选、匹配、个案管理、协调、沟通及全程支持。',
        },
        // 2026-12-12：补上这一行（用户确认），金额取自本页已公开的分项
        {
          title: '筛查与孕期阶段协调',
          amount: '$8,400',
          description: '心理评估 $2,500、代孕者背景调查 $900，以及孕期阶段协调 $5,000。',
        },
        {
          title: '信托账户管理',
          amount: '$2,000',
          description: '涵盖信托资金的管理与追踪，让付款与报销更有序、更透明。',
        },
        {
          title: '保险审查与保障设置',
          amount: '$12,600',
          description: '包含保险审查、保障规划、人寿保险配置及健康保险保费预估支持。',
        },
        {
          title: '法律费用',
          // 2026-12-12：由“按项目明细列示”改为合计金额：$3,750 + $1,500 + $3,500
          amount: '$8,750',
          description: '包含协议起草与审核、代孕律师合同审核及出生前亲权法律服务/PBO。各项以 2026 年客户费用说明和书面协议为准。',
        },
        {
          title: '代孕补偿',
          amount: '$50,000 + 预估 $11,000 福利支持',
          description: '涵盖基础代孕补偿及相关支持，最终金额因匹配与个案情况而异。',
        },
      ],
      fixedTitle: '项目预估总额中的包含项目',
      fixedIntro: '以下为 2026 年费用预估中的主要项目。该金额用于规划，不是固定报价：',
      fixedList: [
        '机构服务费',
        '筛查与孕期阶段协调',
        '信托账户管理',
        '保险审查与保障设置',
        '法律费用',
        '代孕补偿',
      ],
      variableTitle: '案例依赖费用',
      variableIntro: '以下费用因旅程不同而变化，通常按实际发生支付：',
      variableList: [
        '医疗筛查差旅',
        '胚胎移植差旅',
        '代孕人寿保险',
        '代孕医疗保险保费',
        '双胎或多胎',
        '剖宫产补偿',
        '模拟周期或周期取消',
        '母乳支持',
        '流产相关补偿',
      ],
      donutTitle: '费用通常的分布',
      donutLegend: ['机构服务费', '代孕补偿', '法律与亲权服务', '保险与支持', '信托管理', '筛查与孕期阶段协调'],
      donutNote: '按本页列出的 2026 年分项金额计算，占 $142,750 预估总额的比例，四舍五入取整。',
      fixed: [
        {
          title: '1）代孕机构服务费',
          amount: '$50,000',
          description: '招募、筛选、匹配、全程协调管理。',
          subItems: [
            '在该项目结构中，必要的筛查项单独列示：心理评估 $2,500；代孕者背景调查 $900。',
          ],
        },
        {
          title: '2）信托账户管理',
          amount: '$2,000',
          description: '信托/托管账户管理费（资金如何管理与追踪）。',
          subItems: [
            '另有“信托预留存款”用于部分可报销费用，详见下方“包含/不包含”。',
          ],
        },
        {
          title: '3）保险审查与保险范围设置',
          amount: '$12,600',
          description: '为了让保险相关成本清晰且易于追踪，我将其分为三项：',
          subItems: [
            '健康保险专业审核与管理：$2,000',
            '代孕人寿保险（可报销）：$600',
            '代孕健康保险费（可报销）：$10,000',
          ],
        },
        {
          title: '4）法律费用（代孕协议）',
          amount: '按项目明细列示',
          description: '为便于比较，拆分如下：',
          subItems: [
            '代孕协议起草与审核：3750美元',
            '代孕律师合同审查：1500美元',
            '加利福尼亚亲子关系/亲子关系令：3500美元',
          ],
        },
        {
          title: '5）代孕补偿',
          amount: '$50,000 + 预估 $11,000 福利支持',
          description: '代孕费用的重要驱动之一，会随匹配情况而变化。',
        },
      ],
      variable: [
        {
          id: 'screening-travel',
          title: '6）医疗筛查阶段必要差旅费用',
          amount: '',
          description: '可报销，按发生支付。仅覆盖必要差旅，凭有效票据由信托支付。',
          caseDependent: true,
        },
        {
          id: 'transfer-travel',
          title: '7）胚胎移植周期相关必要差旅费用',
          amount: '',
          description: '可报销，按发生支付。仅覆盖必要差旅，凭文件报销。',
          caseDependent: true,
        },
        {
          id: 'life-insurance',
          title: '8）代孕人寿保险',
          amount: '',
          description: '可报销，按发生支付。保费按实际账单由信托支付；未发生则为 $0。',
          caseDependent: true,
        },
        {
          id: 'medical-premiums',
          title: '9）代孕医疗保险保费',
          amount: '',
          description: '可报销，按发生支付。仅保费（非医疗账单），按账单支付并与实际结算。',
          caseDependent: true,
        },
      ],
      additional: [
        '多胎（双胎）：$10,000',
        '剖宫产补偿：$5,000',
        '模拟周期：$500；周期取消：$500',
        '母乳：$300/周',
        '流产：12 周前 $1,000（含 D&C 则 $2,000）；12 周后/死胎 $2,000',
      ],
      included: [
        '这是估算，实际费用按发生承担。',
        '未使用资金在最终结算后退回。',
      ],
      notIncluded: [
        '不含 IVF 诊所费用。',
        '不含新生儿出生后的医疗费用。',
      ],
    },
    payments: {
      title: '代孕付款时间线：每笔费用何时支付（加州 & 美国）',
      intro: '时间与总额同样重要：何时付、付多少、包含什么。',
      trustButton: '信托如何运作',
      trustTitle: '信托付款如何保护你',
      trustPoints: [
        {
          title: '资金存放在信托账户',
          text: '资金安全托管，并按获批的代孕计划释放。',
        },
        {
          title: '可报销项目按发生支付',
          text: '案例依赖费用凭文件报销，并遵循项目指引。',
        },
        {
          title: '未用资金结算后退回',
          text: '最终结算后，剩余未用资金将核对并退回给你。',
        },
      ],
      labels: {
        milestone: '里程碑',
        deposit: '存款金额',
        covers: '包含内容',
        notes: '备注',
      },
      steps: [
        {
          id: 'payment-1',
          label: '付款 #1',
          title: '付款 #1 — $42,400（医疗记录预审通过后）',
          amount: '$42,400',
          items: [
            { text: '项目管理与服务支持（第 1/2 阶段）' },
            { text: '心理评估' },
            { text: '代孕者背景调查' },
            { text: '信托账户管理服务' },
            { text: '医疗保险专业审核与管理' },
          ],
          note: '这是“基础款”，让项目以有序方式启动并推进。',
        },
        {
          id: 'payment-2',
          label: '付款 #2',
          title: '付款 #2 — $66,850（法律文件生效/代孕协议公证后）',
          amount: '$66,850',
          items: [
            { text: '项目管理与服务支持（第 2/2 阶段）' },
            {
              text: '法律费用（代孕协议）',
              subItems: ['准父母律师', '代孕者律师'],
            },
            { text: '基础代孕补偿（存款，第 1/2 部分）' },
            { text: '代孕福利/支持计划（估算）' },
            { text: '代孕人寿保险保费（按发生支付）' },
            { text: '代孕医疗保险保费预留（按发生支付）' },
          ],
          note: '此阶段通常让预算更“真实”，因为法律与补偿结构已完整建立。',
        },
        {
          id: 'payment-3',
          label: '付款 #3',
          title: '付款 #3 — $33,500（心跳确认后）',
          amount: '$33,500',
          items: [
            { text: '孕期阶段周期管理（协调）' },
            { text: '加州亲子关系 / PBO' },
            { text: '基础代孕补偿（存款，第 2/2 部分）' },
            { text: '代孕医疗保险保费预留（按发生支付）' },
          ],
          note: '基础补偿通常按协议等额月付（常见为 10 个月）。',
        },
      ],
    },
    whatsNotIncluded: {
      title: '重要说明 — 不包含项目',
      intro:
        '部分费用不在代孕项目估算范围内。提前了解这些项目，有助于更准确比较报价并规划完整预算。',
      items: [
        {
          id: 'ivf',
          title: 'IVF 诊所费用',
          text: '不含 IVF 诊所费用，可能包括取卵、胚胎创建、用药、监测、移植相关诊所服务及其他生育诊所收费。',
        },
        {
          title: '新生儿医疗',
          text: '不含新生儿医疗费用。分娩医院费、儿科护理、NICU、疫苗及新生儿相关医疗通常单独计算。',
        },
        {
          title: '保险生效时间',
          text: '保险可购性、保费与保障细节可能在旅程中变化，生效时间与计划可用性会影响最终预算。',
        },
        {
          title: '预留存款',
          text: '部分案例可能需要额外预留存款用于可报销或不可预测费用，未用资金在最终结算后退回。',
        },
      ],
    },
    why: {
      title: '为什么代孕费用高？',
      intro:
        '如果你也在问“为什么代孕这么贵？”，这不是挑剔，而是负责任。代孕是一个医疗与法律协同的完整旅程，涉及真实保障、真实风险和大量真实的人力投入。下面是最直接、最诚实的解释。',
      reasons: [
        {
          id: 'reason-1',
          title: '你支付的是完整的全程管理，而不是一次性交易',
          description: '代孕费用的一大部分来自多方协同管理：筛查、时间线、沟通与问题处理，确保流程清晰、可控。',
          bullets: ['项目管理与服务支持：$50,000（常见结构为 $35,000 + $15,000）', '孕期阶段协调：$5,000'],
        },
        {
          id: 'reason-2',
          title: '代孕补偿反映怀孕的真实付出',
          description: '补偿通常是总费用中的最大组成之一，因为它对应代孕者的时间投入、承诺和身体负担。',
          bullets: [
            '基础代孕补偿：$50,000（常见分两笔存入：$30,000 + $20,000）',
            '福利/支持计划（预估总额）：$11,000（如签约奖励、月度津贴、孕装、健康支持、家务支持及部分移植周期补贴）',
          ],
        },
        {
          id: 'reason-3',
          title: '法律保护并非可选，尤其是亲子关系确立',
          description: '法律流程用于保护各方权益，并确保亲子关系依法成立（包括加州亲子关系流程）。',
          bullets: ['法律协议：$5,250（准父母律师 $3,750 + 代孕者律师 $1,500）', '法院亲子关系 / PBO：$3,500'],
        },
        {
          id: 'reason-4',
          title: '保险与风险规划是重要成本驱动',
          description: '保险通常是关键变量，因为生效时间和可用计划不同，且许多项目按实际发生支付；托管预算可提升可预期性。',
          bullets: ['医疗保险保费预算：$10,000（常见为 $5,000 + $5,000）', '人寿保险保费预算：$600', '保险审核与管理：$2,000'],
        },
        {
          id: 'reason-5',
          title: '真实医疗结果会带来额外费用（且不应被隐藏）',
          description: '有些旅程会出现会改变费用的医疗结果。提前列明这些项目，才能让费用拆分真正透明。',
          bullets: ['双胎：$10,000', '剖宫产：$5,000', '医学必要支持可能包括有凭证的误工补偿、儿童照护（如 $100/child/day）以及经批准的配偶/陪护支持（如 $500/week）'],
        },
      ],
    },
    // 2026-12-24（提示词 EN-CO-04）：与英文同步，中文先定稿。原来 intro 末尾“不推荐具体贷款……”一句移到 footnote，文字不变。
    financing: {
      title: '代孕融资与预算：贷款、补助和现金流规划',
      answer:
        '代孕费用可以分期支付，也有贷款和资助，很多家庭是几种办法一起用。Yunda Surrogacy 2026 年的项目估算 $142,750 按里程碑分三笔存入：医疗记录预审通过后 $42,400，法律文件生效后 $66,850，确认胎心后 $33,500。贷款和资助来自外部机构，Yunda Surrogacy 不放贷。',
      intro:
        '在比较资金帮助前，先建立按日期和里程碑列示的现金流计划。当前 2026 年项目预估总额 $142,750 仅供规划。应把 IVF/ART、供卵、胚胎、新生儿和个案医疗预算单独列出。',
      columns: ['办法', '怎么运作', '先核对什么'],
      rows: [
        ['按里程碑付款', 'Yunda Surrogacy 2026 年的估算分三笔存入，跟着里程碑走，不按日历日期：$42,400、$66,850、$33,500。IVF 诊所费用由诊所另外收取', '每一笔由哪个节点触发，下一笔到期前要准备好多少现金'],
        ['Baby Quest Foundation 资助', '代孕资助一般不超过 $20,000，每年评审两次。只支付之后发生的费用，例如托管、法律、保险和移植费用，不包括建胚', '申请前要已经有胚胎并选定机构，资助须在胚胎移植前发放；申请人须为美国常住居民（permanent U.S. resident）'],
        ['Cade Foundation 成家资助', '每个获资助家庭最多 $10,000，每年两期，可以用于妊娠代孕', '须有医生出具的不孕诊断，申请人须为美国公民或永久居民'],
        ['Gift of Parenthood 资助', '最多 $20,000，按季度评审，可用于生育治疗、妊娠代孕或收养', '申请人须住在美国、加拿大或英国，并说明经济需要'],
        ['Men Having Babies 援助项目（GPAP）', '由非营利组织 Men Having Babies 开办，面向男同准父母：第一阶段是参与机构提供的折扣，第二阶段是公益援助。Yunda Surrogacy 在该组织目录的资料页上列有折扣', '资格和名额由 Men Having Babies 决定'],
        ['雇主福利', '有些雇主报销成家相关的费用', '请人事部门书面说明：妊娠代孕算不算在内（不只是 IVF），终身上限是多少'],
        ['贷款', '银行、信用合作社和专门的贷款机构提供个人贷款和房屋净值贷款。Yunda Surrogacy 不代办贷款', '年化利率、手续费、期限和总还款额；房屋净值贷款以房屋作抵押'],
      ],
      footnote:
        '各资助项目的条件按各机构 2026 年 12 月 24 日公布的内容整理，之后可能调整。Yunda Surrogacy 不推荐具体贷款、金融机构、grant、金融产品或合作方，也不参与任何资助或放贷决定。',
      sourcesLabel: '来源：',
      sources: [
        { label: 'Baby Quest Foundation：代孕资助', href: 'https://babyquestfoundation.org/surrogacy/' },
        { label: 'Cade Foundation：成家资助', href: 'https://cadefoundation.org/familygrant' },
        { label: 'Gift of Parenthood：资助项目', href: 'https://give.giftofparenthood.org/grant-program/' },
        { label: 'Men Having Babies：援助项目', href: 'https://menhavingbabies.org/assistance/' },
        { label: 'RESOLVE：奖助清单', href: 'https://resolve.org/learn/financial-resources/fertility-treatment-scholarships-and-grants/' },
      ],
      items: [
        {
          title: '比较完整的资金组合',
          text:
            '可将储蓄、雇主家庭建设福利、grant 或奖学金、众筹、个人分期贷款和抵押借款按资格、时间、流动性、总成本与风险比较。每项福利或补助都应直接核实，未确认的资金不应计入预算。',
        },
        {
          title: '逐项查看贷款条件',
          text:
            '比较 APR 与利率、发起费或文件费、可选保险、逾期费用、固定或浮动利率、期限、月付款、总还款、首次付款日期、提前还款条件、扣费后的实际到账金额，以及共同借款人责任。',
        },
        {
          title: '理解抵押和还款风险',
          text:
            '房屋净值贷款或信用额度以房屋作为抵押，未能还款可能使房屋面临风险。较长期限可能降低月付款，却增加总还款。预算应模拟旅程延迟、个案费用增加以及未使用资金结算的时间。',
        },
        {
          title: '分开估算每一层费用',
          text:
            '将项目预估和 $42,400、$66,850、$33,500 三个规划阶段，与 IVF 诊所费用、取卵、供卵、胚胎创建或检测、储存、移植、新生儿医疗，以及个案医疗、差旅或保险费用分开记录。',
        },
      ],
      note:
        '$12,600 保险审查与保费规划预算同样只是规划估算。融资批准、保险覆盖、诊所收费、医疗事件、手续费和最终结算都可能改变家庭所需金额。涉及大额债务、抵押或协议义务时，可考虑由独立的财务、税务和法律专业人士审查。',
    },
    faq: {
      title: '代孕费用常见问题（加州、美国、保险、IVF、付款）',
      intro: '用搜索快速定位，然后展开查看答案。',
      placeholder: '搜索 FAQ（加州/保险/IVF/付款）',
      matchWord: '条结果',
    },
    footer: {
      title: '准备好估算你的加州代孕费用了吗？',
      body: '先看清晰拆分，再获取个性化估算。',
      primary: '获取个性化代孕费用估算',
      secondary: '成为父母',
    },
  },
}

const t = computed(() => translations[locale.value as 'en' | 'zh'] || translations.en)

useHead(() => ({
  title: t.value.metaTitle,
  meta: [{ name: 'description', content: t.value.metaDesc }],
}))

const anchors = computed(() => t.value.anchors)
const activeAnchor = ref(anchors.value[0]?.id || 'top')

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * 环形图占比（2026-12-12 按本页分项金额重算，合计 $142,750）：
 * 机构服务费 $50,000；代孕补偿 $50,000 + 预估支持 $11,000 = $61,000；
 * 法律与亲权 $3,750 + $1,500 + $3,500 = $8,750；保险审核与保费 $2,000 + $600 + $10,000 = $12,600；
 * 信托管理 $2,000；筛查与孕期阶段协调 = 心理评估 $2,500 + 背景调查 $900 + 孕期阶段协调 $5,000 = $8,400。
 * 顺序与 donutLegend 一致；四舍五入后合计 100。原来的 35/42/10/10/3 是近似值，且漏了筛查与孕期协调。
 */
const donutAmounts = [50000, 61000, 8750, 12600, 2000, 8400]
const DONUT_TOTAL = 142750
const donutShares = donutAmounts.map(amount => Math.round((amount / DONUT_TOTAL) * 100))
const donutStyle = donutShares.map((share, index) => `--p${index + 1}:${share}`).join('; ')
const donutAriaLabel = computed(() => `${t.value.breakdown.donutTitle}: ${t.value.breakdown.donutLegend
  .map((label, index) => `${label} ${donutShares[index]}%`)
  .join(locale.value === 'zh' ? '，' : ', ')}`)

// 各版块眉标复用目录里的编号和名称（01–07）
const anchorMeta = computed(() =>
  Object.fromEntries(anchors.value.map((anchor, index) => [anchor.id, { num: pad(index + 1), label: anchor.label }])),
)

// 首屏面板里三笔付款的比例条，只按已有金额计算宽度
const amountValue = (amount: string) => Number(amount.replace(/\D/g, '')) || 1

const driverCards = computed(() => t.value.ca.drivers)

const breakdownCards = computed(() => t.value.breakdown.cards)

const paymentSteps = computed<PaymentStep[]>(() => t.value.payments.steps)
const trustPoints = computed(() => t.value.payments.trustPoints)
const notIncludedItems = computed(() => t.value.whatsNotIncluded.items)
const reasons = computed(() => t.value.why.reasons)

const faqItems = computed(() =>
  locale.value === 'zh'
    ? [
        {
          question: '加州代孕要花多少钱？',
          answer:
            'Yunda Surrogacy 2026 年的项目规划估算是 $142,750，IVF 诊所费用和新生儿医疗另计。加州的总额主要由机构服务费、代孕妈妈补偿、法律、保险、信托管理和个案医疗情况决定。比较报价时先看包含范围，再按胚胎状态、保险和孕期情况调整预算。',
        },
        {
          question: '美国代孕要花多少钱？',
          answer:
            '要把两部分加起来：代孕项目费和 IVF 诊所费。项目费方面，Yunda Surrogacy 2026 年的估算是 $142,750；我们在 2026 年 12 月 9 日核对过的几家公开标价的美国机构里，不含 IVF 诊所费的项目价在 $142,750 到 $196,500 之间。IVF 诊所费、供卵和新生儿医疗由诊所、供卵项目和医院分别收取。各州的差别主要在法律流程、保险和当地补偿水平。',
        },
        {
          question: '代孕费用包含什么？',
          answer:
            '以 $142,750 的 2026 年估算为例，包括：机构服务费 $50,000，筛查与孕期协调 $8,400，信托账户管理 $2,000，保险审查与保费预算 $12,600，法律费用 $8,750，代孕妈妈基础补偿 $50,000 和预估 $11,000 福利支持。其他机构的范围可能不同，要以书面清单为准。',
        },
        {
          question: '代孕费用不包含什么？',
          answer:
            '$142,750 不包含三类费用：IVF 诊所费用（取卵、胚胎创建、检测、冷冻、储存和移植）、供卵、新生儿出生后的医疗。另外，双胎 $10,000、剖宫产 $5,000，以及卧床、误工、托儿和筛查移植差旅等按个案发生，也不在总额里。',
        },
        {
          question: '洛杉矶代孕机构的全包价格是多少，一般包括哪些费用？',
          answer:
            '“全包”没有统一标准，要看合同写了什么。Yunda Surrogacy 总部在洛杉矶，2026 年公开的项目估算是 $142,750，包括机构服务、筛查、法律、保险预算、信托管理和代孕妈妈补偿，不包括 IVF 诊所费、供卵和新生儿医疗。看到“全包价”时，请对方书面写明：这三项算不算在内，双胎、重新匹配或再次移植怎么收费，没用完的钱退不退。',
        },
        {
          question: '为什么不同代孕机构的报价差这么多？',
          answer:
            '因为各家放进总价的项目不一样。差别通常在四处：是否包含 IVF 诊所费和供卵；代孕妈妈补偿按多少估算；保险是列预算还是按实际账单支付；双胎、重新匹配和再次移植怎么收费。我们在 2026 年 12 月 9 日核对过的公开价格里，不含 IVF 的项目价在 $142,750 到 $196,500 之间，包含 IVF 的从 $197,000 起。请各家按同一张清单填写，再比总价。',
        },
        {
          question: '为什么代孕费用高？',
          answer:
            '代孕费用高，是因为它同时涉及医疗协调、代母补偿、法律保护、保险规划、托管管理和真实风险准备。双胎、剖宫产、卧床、保险排除或额外移植都可能影响总预算，因此透明范围比低价更重要。',
        },
        {
          question: '能用通俗的话解释代孕费用吗？',
          answer:
            '可以：机构费用于协调和管理，补偿支持代孕者孕程，法律费用保障各方并确立亲子关系，保险预算帮助避免意外自付。这就是最简单的费用说明。',
        },
        {
          question: '代孕付款怎么进行？什么时候付？',
          answer:
            '分三笔存入信托账户：医疗记录预审通过后 $42,400，法律文件生效、代孕协议公证后 $66,850，确认胎心后 $33,500。之后按协议从账户支付给相关方，代孕妈妈的基础补偿常见为分 10 个月等额支付。费用说明另列总计 $20,000 的预存金（分两期各 $10,000），用于筛查、移植和孕期的实际支出。没有用完的资金在最终结算后退回。',
        },
        {
          question: 'IVF 是否包含？IVF + 代孕一共要多少钱？',
          answer:
            'IVF 诊所费用通常与代孕项目费用分开。更准确的预算方式是拆成两层：代孕项目费用加 IVF 诊所方案费用，包括胚胎创建、用药、PGT、储存、移植次数和可能的供卵路径。',
        },
        {
          question: '含 IVF 的代孕费用要多少？',
          answer:
            '主要取决于诊所路径（移植次数、用药方案、是否使用捐卵）。因此建议将代孕费用拆分与诊所账单分开比较，确保对齐范围。',
        },
        {
          question: '有保险的代孕费用是多少？',
          answer:
            '有保险并不代表没有代孕相关医疗费用。费用会因保险资格、排除条款、免赔额、自付上限、等待期和是否需要额外保单而变化。保险审查越早完成，越容易避免后期预算意外。',
        },
        {
          question: '代孕有哪些融资方式？',
          answer:
            '可以比较储蓄、雇主家庭建设福利、grant 或奖学金、众筹、个人分期贷款和抵押借款。比较时应看资格、资金到账时间、流动性、总成本、还款风险和未使用资金结算，不应把尚未确认的福利或补助直接从预算中扣除。',
        },
        // 2026-12-24（提示词 EN-CO-04）：点名资助项目和金额；“能不能分期”单独一问。条件核对于 2026-12-24。
        {
          question: '有专门给代孕的资助或贷款吗？',
          answer:
            '有。写明可用于妊娠代孕的资助包括：Baby Quest Foundation，代孕资助一般不超过 $20,000；Cade Foundation 成家资助，每个家庭最多 $10,000；Gift of Parenthood，最多 $20,000，按季度评审。Baby Quest 和 Cade Foundation 要求申请人住在美国或具有美国身份，Gift of Parenthood 接受美国、加拿大和英国的居民，住在其他国家的家庭通常不符合条件。以上条件核对于 2026 年 12 月 24 日。贷款由银行、信用合作社和专门的贷款机构提供，Yunda Surrogacy 不放贷，也不推荐贷款机构。资助或贷款确认到手之前，不要计入预算。',
        },
        {
          question: '代孕可以分期付款吗？Yunda Surrogacy 提供贷款吗？',
          answer:
            '可以分期。项目费用按里程碑分三笔存入：医疗记录预审通过后 $42,400，法律文件生效后 $66,850，确认胎心后 $33,500，合计就是 $142,750 的规划估算。付款跟着里程碑走，不按日历日期。Yunda Surrogacy 不放贷，不代办贷款，也不推荐贷款机构。IVF 诊所费用由诊所另外收取。',
        },
        {
          question: '选择代孕贷款需要看什么？',
          answer:
            '应查看 APR、利率、发起费或文件费、逾期费、期限、月付款、总还款、扣费后的实际到账金额、固定或浮动利率、提前还款条件、抵押物、共同借款人责任、资金到账时间，以及旅程延迟或未使用资金结算时的还款安排。',
        },
        {
          question: '如何估算代孕和相关程序的总费用？',
          answer:
            '先用当前 $142,750 项目预估作为规划起点，再分别加入 IVF/ART、供卵、胚胎创建或检测、储存、移植、新生儿医疗和个案医疗或差旅预算。只有已确认的福利或 grant 才能从资金需求中扣除，并把每笔金额对应到付款日期和现金储备。',
        },
        {
          question: '$142,750 是融资报价吗？',
          answer:
            '不是。$142,750 是当前 2026 年费用页显示的项目规划估算，不是最终报价、保险承保、融资批准或最终结算金额。融资利息与手续费、诊所收费、保险覆盖、医疗事件和协议条款都可能改变家庭实际需要的金额。',
        },
      ]
    : [
        {
          question: 'How much does surrogacy cost in California?',
          answer:
            'Yunda Surrogacy’s 2026 program planning estimate is $142,750, with IVF clinic fees and newborn medical care separate. Surrogacy cost in California depends on agency coordination, surrogate compensation, legal work, insurance review, escrow, IVF clinic fees, and case-specific medical factors. Intended parents should compare estimates by scope first, then adjust for insurance, embryo status, clinic pathway, and pregnancy scenarios.',
        },
        {
          question: 'How much does surrogacy cost in the U.S.?',
          answer:
            'Yunda Surrogacy’s 2026 program planning estimate is $142,750, with IVF clinic fees and newborn medical care separate. Surrogacy cost in the U.S. usually includes agency services, surrogate compensation, legal coordination, insurance planning, escrow administration, allowances, and case-dependent items. State-by-state differences often come from legal process, insurance availability, local compensation expectations, court timing, and clinic logistics.',
        },
        {
          question: 'How much does a surrogate cost?',
          answer:
            'For intended parents, the cost of working with a surrogate covers the whole program; her compensation is one part of it. Yunda Surrogacy’s 2026 program planning estimate is $142,750. It includes a $50,000 agency service fee, $50,000 in base surrogate compensation plus an estimated $11,000 support package, legal fees, insurance review and premiums, and trust account management. IVF clinic fees and newborn medical care are separate. The estimate is for planning and is not a fixed quote.',
        },
        {
          question: 'How much does a surrogate mother charge?',
          answer:
            'In Yunda Surrogacy’s 2026 estimate, base surrogate compensation is $50,000, with an estimated $11,000 support package. Case-dependent items are listed separately, such as $10,000 for twins and $5,000 for a C-section. Final amounts depend on the match and the written agreement. Compensation is one part of the $142,750 program estimate.',
        },
        {
          question: 'What is included in surrogacy cost?',
          answer:
            'In Yunda Surrogacy’s 2026 estimate, $142,750 includes a $50,000 agency service fee, $8,400 for screening and pregnancy-stage coordination, $2,000 for trust account management, $12,600 for insurance review and premium planning, $8,750 in legal fees, $50,000 in base surrogate compensation and an estimated $11,000 support package. Other agencies draw the line differently, so ask for the written list.',
        },
        {
          question: 'What is not included in surrogacy cost?',
          answer:
            'The $142,750 estimate leaves out three things: IVF clinic fees (retrieval, embryo creation, testing, freezing, storage and transfer), donor eggs, and newborn medical care. Case-dependent items are also separate, such as $10,000 for twins, $5,000 for a C-section, bed rest, lost wages, childcare, and travel for screening and transfer.',
        },
        {
          question: 'Why do surrogacy prices vary so much between agencies?',
          answer:
            'Agencies put different things in the headline price. The gaps usually come from four places: whether IVF clinic fees and donor eggs are included, how much surrogate compensation is assumed, whether insurance is a budget or billed at actual cost, and how twins, a rematch or another transfer are charged. In the published prices we checked on December 9, 2026, programs without IVF ran from $142,750 to $196,500, and programs that include IVF started at $197,000. Ask each agency to fill in the same list before you compare totals.',
        },
        {
          question: 'What does an all-inclusive surrogacy price in Los Angeles usually cover?',
          answer:
            'There is no standard meaning for “all-inclusive,” so go by the contract. Yunda Surrogacy is headquartered in Los Angeles, and its 2026 estimate of $142,750 covers agency services, screening, legal work, an insurance budget, trust account management and surrogate compensation. It does not cover IVF clinic fees, donor eggs or newborn medical care. When you see an all-inclusive price, ask in writing whether those three are in it, what twins, a rematch or a second transfer would cost, and whether unused funds are returned.',
        },
        {
          question: 'Why is surrogacy expensive?',
          answer:
            'Surrogacy is expensive because it combines medical coordination, surrogate compensation, legal protection, insurance planning, escrow administration, and risk planning. Twins, C-section, bed rest, insurance exclusions, or extra transfers can change the budget, so clarity matters more than the lowest headline number.',
        },
        {
          question: 'Can you explain surrogacy fees in plain English?',
          answer:
            'Yes: agency fees fund coordination and case management, compensation supports the surrogate’s pregnancy journey, legal fees protect everyone and secure parentage, and insurance budgeting helps avoid surprise out-of-pocket expenses. That’s the simplest surrogacy fees explained framework.',
        },
        {
          question: 'How do surrogacy payments work? When do I pay?',
          answer:
            'You make three deposits into a trust account: $42,400 after medical-record pre-review approval, $66,850 once the legal documents are effective and the surrogacy agreement is notarized, and $33,500 after heartbeat confirmation. The account then pays each party under the agreement; base surrogate compensation is commonly paid in equal monthly amounts over 10 months. The estimate also lists a $20,000 reserve, in two deposits of $10,000, for actual screening, transfer and pregnancy expenses. Unused funds are returned after the final accounting.',
        },
        {
          question: 'Is IVF included? How much does IVF and surrogacy cost together?',
          answer:
            'IVF clinic fees are typically separate from surrogacy program costs. To estimate IVF and surrogacy together, build a two-layer budget: surrogacy program costs plus clinic costs such as embryo creation, medications, PGT, storage, transfer attempts, and donor egg needs if applicable.',
        },
        {
          question: 'How much is surrogacy with IVF?',
          answer:
            'It depends mostly on your clinic pathway (number of transfers, medication protocol, and whether donor eggs are involved). That’s why we recommend separating surrogacy cost breakdown from clinic billing—so you can compare apples-to-apples.',
        },
        {
          question: 'How much is surrogacy cost with insurance?',
          answer:
            'Surrogacy cost with insurance varies because insurance plans differ in eligibility, exclusions, deductibles, waiting periods, and out-of-pocket maximums. Having insurance does not remove all costs; early review helps determine whether extra coverage or budget reserves may be needed.',
        },
        // 2026-12-24 (prompt EN-CO-04): names the grant programs and amounts; payment plans get their own question. Terms checked 2026-12-24.
        {
          question: 'Are there specific loans or grants available for surrogacy?',
          answer:
            'Yes. Grants that list gestational surrogacy include Baby Quest Foundation, where surrogacy grants generally do not exceed $20,000; the Cade Foundation Family Building Grant, up to $10,000 per funded family; and Gift of Parenthood, up to $20,000 and awarded quarterly. Baby Quest and the Cade Foundation require U.S. residence or status, and Gift of Parenthood accepts residents of the United States, Canada and the United Kingdom, so families living elsewhere usually do not qualify. These terms were checked on December 24, 2026. Banks, credit unions and specialist lenders offer loans; Yunda Surrogacy does not lend money or recommend a lender. Count a grant or loan in your budget only once it is confirmed.',
        },
        {
          question: 'Does Yunda Surrogacy offer payment plans or financing?',
          answer:
            'The program is paid in three milestone deposits: $42,400 after medical-record pre-review approval, $66,850 once the legal documents are effective, and $33,500 after heartbeat confirmation. Together they make up the $142,750 planning estimate, and they follow milestones rather than calendar dates. Yunda Surrogacy does not lend money, arrange loans or recommend a lender. IVF clinic fees are billed separately by your clinic.',
        },
        {
          question: 'What are the best options for financing surrogacy costs?',
          answer:
            'The suitable funding mix depends on household liquidity, income, existing debt, risk tolerance, timing, and confirmed benefits or grants. Compare savings, employer benefits, grants, crowdfunding, unsecured loans, and secured borrowing by total cost, repayment risk, funding timing, and flexibility.',
        },
        {
          question: 'What should I consider when choosing a surrogacy loan or financial help?',
          answer:
            'Review APR, interest rate, origination or documentation fees, late fees, term, monthly payment, total repayment, net amount received, fixed or variable rate, prepayment terms, collateral, co-borrower responsibility, eligibility, funding timing, privacy, refund timing, and what happens if the journey is delayed or costs more.',
        },
        {
          question: 'How can I estimate the total expenses for surrogacy and related procedures?',
          answer:
            'Start with the current $142,750 program planning estimate, then add separate IVF/ART, donor egg, embryo creation or testing, storage, transfer, newborn, and case-dependent medical or travel budgets. Subtract only confirmed benefits or grants, and map each amount to its payment date and required reserve.',
        },
        {
          question: 'Is the $142,750 amount a financing quote?',
          answer:
            'No. It is the current 2026 planning estimate shown on the cost page, not a final quote, insurance commitment, financing approval, or final accounting. Financing interest and fees, clinic charges, insurance coverage, medical events, and agreement terms can change the amount a family needs.',
        },
      ],
)
const relatedPerformanceLinks = computed(() => [
  {
    to: '/blog/Average-Compensation-Surrogacy-Cost-in-California',
    title: locale.value === 'zh' ? '加州平均补偿与代孕费用' : 'Average Compensation & Surrogacy Cost in California',
    description: locale.value === 'zh'
      ? '继续了解加州代孕预算、代孕妈妈补偿，以及会改变总费用的因素。'
      : 'California surrogacy budget items, surrogate compensation, and the variables that change the total.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1761716620530-82fdj9.webp',
    date: locale.value === 'zh' ? '2025年10月29日' : 'October 29, 2025',
  },
  {
    to: '/blog/How-Much-Is-Surrogacy-Understanding-the-Real-Cost-of-Building-a-Family',
    title: locale.value === 'zh' ? '美国代孕真实费用' : 'How Much Is Surrogacy?',
    description: locale.value === 'zh'
      ? '美国代孕预算包含哪些项目，以及家庭做预算时常见的问题。'
      : 'What a U.S. surrogacy budget includes and the questions families ask when planning it.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1761881438525-s95lbq.webp',
    date: locale.value === 'zh' ? '2025年10月31日' : 'October 31, 2025',
  },
  {
    // Replaces the former cost-and-pricing post, which now 301s to the post above (data/blog-redirects.json).
    to: '/blog/how-to-afford-surrogacy',
    title: locale.value === 'zh' ? '如何负担代孕费用' : 'How to Afford Surrogacy',
    description: locale.value === 'zh'
      ? '确定代孕项目前，可以先了解的预算规划和融资方式。'
      : 'Budget planning and financing options to review before committing to a surrogacy program.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1762924140689-h2c0x8.webp',
    date: locale.value === 'zh' ? '2025年11月7日' : 'November 7, 2025',
  },
])
const pagePath = '/surrogacy-cost'
const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: pagePath,
  name: t.value.hero.title,
  description: t.value.metaDesc,
  about: 'Gestational surrogacy cost planning and cost breakdown',
  audience: 'Intended parents',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  dateModified: '2026-12-24',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  service: {
    name: 'Gestational Surrogacy Cost Planning Support',
    serviceType: 'Gestational surrogacy cost planning',
    audience: 'Intended parents',
    description: 'Gestational surrogacy cost planning support for intended parents, including agency fees, gestational carrier compensation, legal coordination, insurance guidance, escrow planning, payment timeline, and estimated budget breakdown.',
  },
  breadcrumbs: [
    { name: 'Home', url: '/' },
    { name: 'For Intended Parents', url: '/intended-parents' },
    { name: 'Surrogacy Cost', url: pagePath },
  ],
  faqs: faqItems.value,
}))

useHead(() => ({
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-surrogacy-cost-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))

const faqQuery = ref('')
const stickyVisible = ref(false)
const stickyClosed = ref(false)
const navScroller = ref<HTMLElement | null>(null)

const filteredFaqs = computed(() => {
  const query = faqQuery.value.trim().toLowerCase()
  if (!query)
    return faqItems.value
  return faqItems.value.filter(item =>
    item.question.toLowerCase().includes(query) || item.answer.toLowerCase().includes(query),
  )
})

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

// 跳转位置由 ip-guide.css 的 scroll-margin-top 让出固定页头和吸顶目录
function scrollToSection(id: string) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: scrollBehavior() })
    history.replaceState(null, '', '#top')
    return
  }
  const target = document.getElementById(id)
  if (!target)
    return
  target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

// 当前版块 = 顶边已经越过吸顶目录下沿的最后一个锚点
function updateActiveAnchor() {
  const threshold = 200
  let current = anchors.value[0]?.id || 'top'
  for (const anchor of anchors.value) {
    const element = document.getElementById(anchor.id)
    if (element && element.getBoundingClientRect().top <= threshold)
      current = anchor.id
  }
  activeAnchor.value = current
}

// 手机底部按钮条：滚过首屏后出现，结尾 CTA 进入视口后收起，避免挡住页尾内容
function updateStickyVisibility() {
  if (stickyClosed.value) {
    stickyVisible.value = false
    return
  }
  const hero = document.getElementById('top')
  const estimate = document.getElementById('estimate')
  const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > window.innerHeight * 0.7
  const nearEnd = estimate ? estimate.getBoundingClientRect().top < window.innerHeight : false
  stickyVisible.value = pastHero && !nearEnd
}

let scrollFrame = 0

function handleScroll() {
  if (scrollFrame)
    return
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0
    updateActiveAnchor()
    updateStickyVisibility()
  })
}

// 手机上目录横向滚动时，让当前项保持可见
watch(activeAnchor, (id) => {
  const scroller = navScroller.value
  const item = scroller?.querySelector<HTMLElement>(`[data-anchor="${id}"]`)
  if (!scroller || !item || scroller.scrollWidth <= scroller.clientWidth)
    return
  const offset = item.getBoundingClientRect().left - scroller.getBoundingClientRect().left
  scroller.scrollTo({ left: scroller.scrollLeft + offset - 20, behavior: scrollBehavior() })
})

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function restoreStickyState() {
  stickyClosed.value = sessionStorage.getItem('surrogacy-cost-sticky-cta') === '1'
}

onMounted(async () => {
  restoreStickyState()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll, { passive: true })
  await nextTick()
  updateActiveAnchor()
  updateStickyVisibility()

  const hash = window.location.hash
  if (hash.startsWith('#faq-')) {
    // 常见问题用原生 details，带锚点打开时先展开对应问题
    const target = document.getElementById(hash.slice(1))
    if (target instanceof HTMLDetailsElement)
      target.open = true
    target?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
  }
  else if (hash) {
    const id = hash.replace('#', '')
    const anchorIds = anchors.value.map(anchor => anchor.id)
    if (id === 'top' || id === 'estimate' || anchorIds.includes(id))
      document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
  if (scrollFrame)
    window.cancelAnimationFrame(scrollFrame)
})
</script>

<template>
  <div class="ipg cost-page">
    <AppHeader />
    <!-- 2026-12-12：ipg-crumbs 让面包屑条融入页面（样式在 ip-guide.css），组件本身不改 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/intended-parents', label: locale === 'zh' ? '准父母' : 'For Intended Parents' },
        { label: locale === 'zh' ? '费用指南' : 'Cost Guide' },
      ]"
    />

    <main>
      <!-- 01 首屏：深色通栏，左边标题与按钮，右边浅色金额面板（总额 + 三笔付款） -->
      <section id="top" class="ipg-band ipg-band--ink cost-hero">
        <span class="ipg-rings cost-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap cost-hero__grid">
          <div class="cost-hero__copy">
            <p class="ipg-eyebrow">
              {{ locale === 'zh' ? '费用指南' : 'Cost Guide' }}
            </p>
            <h1 class="ipg-h1 cost-hero__title">
              {{ t.hero.title }}
            </h1>
            <p class="ipg-lead cost-hero__lead">
              {{ t.hero.lead }}
            </p>
            <div class="ipg-btn-row cost-hero__actions">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ t.hero.primary }}
              </NuxtLink>
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--ghost">
                {{ t.hero.secondary }}
              </NuxtLink>
            </div>
          </div>

          <aside class="ipg-panel cost-hero__panel" :aria-label="t.hero.totalLabel">
            <p class="ipg-label">
              {{ t.hero.totalLabel }}
            </p>
            <p class="ipg-figure ipg-figure--xl cost-hero__total">
              {{ t.hero.totalAmount }}
            </p>
            <div class="cost-hero__bar" aria-hidden="true">
              <span
                v-for="step in paymentSteps"
                :key="step.id"
                :style="{ flexGrow: amountValue(step.amount) }"
              />
            </div>
            <ol class="cost-hero__ledger">
              <li v-for="step in paymentSteps" :key="step.id">
                <span class="cost-hero__ledger-label">
                  {{ step.label }}
                </span>
                <span class="ipg-amount">
                  {{ step.amount }}
                </span>
              </li>
            </ol>
            <p class="cost-hero__note">
              {{ t.hero.disclaimer }}
            </p>
          </aside>
        </div>
      </section>

      <!-- 吸顶目录只在正文范围内吸顶，到结尾 CTA 前松开 -->
      <div class="cost-body">
        <nav class="ipg-nav" :aria-label="t.navLabel">
          <div ref="navScroller" class="ipg-wrap ipg-nav__scroller">
            <ol class="ipg-nav__list">
              <li v-for="(anchor, index) in anchors" :key="anchor.id">
                <a
                  :href="`#${anchor.id}`"
                  class="ipg-nav__item"
                  :class="{ 'ipg-nav__item--active': activeAnchor === anchor.id }"
                  :aria-current="activeAnchor === anchor.id ? 'true' : undefined"
                  :data-anchor="anchor.id"
                  @click.prevent="scrollToSection(anchor.id)"
                >
                  <span class="ipg-nav__index" aria-hidden="true">
                    {{ pad(index + 1) }}
                  </span>
                  {{ anchor.label }}
                </a>
              </li>
            </ol>
          </div>
        </nav>

        <!-- 审阅说明细带：组件和参数不变，样式见 ip-guide.css 的 .ipg-trust -->
        <div class="ipg-trust ipg-wrap">
          <SeoTrustNote
            :updated="locale === 'zh' ? '最后更新：2026年12月24日' : 'Last updated: December 24, 2026'"
            :reviewed-by="locale === 'zh' ? 'Kayla Luo（联合创始人兼首席运营官）审阅' : 'Reviewed by Kayla Luo, Co-Founder & COO'"
            reviewer-image="/images/pages/about/kayla-luo-avatar-96.jpg"
            reviewer-image-srcset="/images/pages/about/kayla-luo-avatar-96.jpg 1x, /images/pages/about/kayla-luo-avatar-192.jpg 2x"
            :reviewer-href="`${localePath('/about')}#kayla-luo`"
            :note="locale === 'zh' ? '本页用于解释代孕费用类别、估算范围和付款规划。实际费用会因 IVF 诊所、保险、法律、医疗情况和个案安排而变化，最终预算应结合专业审查确认。' : 'This page explains surrogacy cost categories, estimate ranges, and payment planning. Actual costs vary by IVF clinic, insurance, legal, medical, and case-specific factors, and final budgets should be confirmed through professional review.'"
            :sources="[
              { label: locale === 'zh' ? '代孕流程' : 'Surrogacy process', href: localePath('/surrogacy-process') },
              { label: locale === 'zh' ? '加州代孕保护' : 'California protection', href: localePath('/surrogacy-protection-california') },
              { label: locale === 'zh' ? 'CDC ART 说明' : 'CDC ART overview', href: 'https://www.cdc.gov/art/about/index.html' },
              { label: locale === 'zh' ? '加州家庭法' : 'California Family Code', href: 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=FAM&division=12.&title=&part=7.&chapter=&article=' },
            ]"
          />
        </div>

        <!-- 简短结论：左边眉标 + H2，右边导语 -->
        <section class="ipg-band ipg-band--paper cost-answer">
          <div class="ipg-wrap">
            <div class="ipg-head cost-answer__head">
              <div>
                <p class="ipg-eyebrow">
                  {{ locale === 'zh' ? '权威结论' : 'Authority Summary' }}
                </p>
                <h2 class="ipg-h2 cost-h2">
                  {{ locale === 'zh' ? '代孕费用先看范围，再看总价。' : 'Start with scope, then compare total cost.' }}
                </h2>
              </div>
              <p class="ipg-lead cost-answer__lead">
                {{ locale === 'zh' ? '按 Yunda Surrogacy 2026 年的规划估算，在加州做代孕的项目总额是 $142,750，分三笔支付：$42,400、$66,850 和 $33,500。这笔钱包括 $50,000 机构服务费、代孕妈妈 $50,000 基础补偿和约 $11,000 福利支持，以及筛查、法律、保险和信托账户管理。IVF 诊所费用、供卵和新生儿医疗不在其中，要另外做预算；双胎、剖宫产、卧床或再次移植也会增加费用。这是规划估算，不是报价。比较不同机构时，先核对各自包含哪些项目，再比总价。' : 'Yunda Surrogacy’s 2026 planning estimate for a California surrogacy program is $142,750, paid in three stages of $42,400, $66,850 and $33,500. It covers the $50,000 agency fee, $50,000 in base surrogate compensation plus about $11,000 in support, and the screening, legal, insurance and trust account costs. IVF clinic fees, donor eggs and newborn medical care are separate, and twins, a C-section, bed rest or another transfer can add to the total. It is an estimate for planning, not a quote. When you compare agencies, check what each price includes before you compare totals.' }}
              </p>
            </div>
          </div>
        </section>

        <!-- 02 影响费用的四个因素：2 × 2 细线网格 + 镂空编号 -->
        <section id="ca-vs-us" class="ipg-band ipg-band--cream">
          <div class="ipg-wrap">
            <div class="cost-head">
              <p class="ipg-eyebrow">
                <span class="cost-eyebrow__num" aria-hidden="true">
                  {{ anchorMeta['ca-vs-us']?.num }}
                </span>
                {{ anchorMeta['ca-vs-us']?.label }}
              </p>
              <h2 class="ipg-h2 cost-h2">
                {{ t.ca.title }}
              </h2>
            </div>

            <ol class="cost-drivers">
              <li v-for="(card, index) in driverCards" :key="card.id" class="cost-driver">
                <span class="ipg-num cost-driver__num" aria-hidden="true">
                  {{ pad(index + 1) }}
                </span>
                <h3 class="ipg-h3 cost-driver__title">
                  {{ card.title }}
                </h3>
                <p class="ipg-body cost-driver__text">
                  {{ card.content }}
                </p>
                <p v-if="card.id === 'compensation'" class="cost-driver__more">
                  <NuxtLink :to="localePath('/surrogate-compensation')" class="ipg-link">
                    {{ locale === 'zh' ? '查看代孕妈妈补偿指南' : 'See the surrogate compensation guide' }}
                  </NuxtLink>
                </p>
              </li>
            </ol>
          </div>
        </section>

        <!-- 03 费用拆分：账单式表格 + 环形图，下面是包含项目与按实际发生两列 -->
        <section id="cost-breakdown" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap">
            <div class="cost-head">
              <p class="ipg-eyebrow">
                <span class="cost-eyebrow__num" aria-hidden="true">
                  {{ anchorMeta['cost-breakdown']?.num }}
                </span>
                {{ anchorMeta['cost-breakdown']?.label }}
              </p>
              <h2 id="cost-breakdown-title" class="ipg-h2 cost-h2">
                {{ t.breakdown.title }}
              </h2>
            </div>

            <div class="cost-breakdown">
              <table class="ipg-table cost-ledger" aria-labelledby="cost-breakdown-title">
                <tbody>
                  <tr v-for="card in breakdownCards" :key="card.title">
                    <td>
                      <h3 class="cost-ledger__title">
                        {{ card.title }}
                      </h3>
                      <p class="cost-ledger__desc">
                        {{ card.description }}
                      </p>
                    </td>
                    <td class="ipg-amount cost-ledger__amount" :class="{ 'cost-ledger__amount--text': !/\d/.test(card.amount) }">
                      {{ card.amount }}
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td class="cost-ledger__total-label">
                      {{ t.breakdown.totalLabel }}
                    </td>
                    <td class="ipg-amount cost-ledger__total">
                      {{ t.breakdown.totalAmount }}
                    </td>
                  </tr>
                </tfoot>
              </table>

              <div class="ipg-panel cost-donut-card">
                <h3 class="ipg-h3">
                  {{ t.breakdown.donutTitle }}
                </h3>
                <div
                  class="cost-donut"
                  role="img"
                  :aria-label="donutAriaLabel"
                  :style="donutStyle"
                />
                <ul class="cost-donut__legend">
                  <li v-for="(item, idx) in t.breakdown.donutLegend" :key="item">
                    <span class="cost-donut__dot" :class="`cost-donut__dot--${idx + 1}`" aria-hidden="true" />
                    <span class="cost-donut__label">{{ item }}</span>
                    <span class="cost-donut__share">{{ donutShares[idx] }}%</span>
                  </li>
                </ul>
                <p class="ipg-small cost-donut__note">
                  {{ t.breakdown.donutNote }}
                </p>
              </div>
            </div>

            <div class="cost-scope">
              <div>
                <h3 class="ipg-h3">
                  {{ t.breakdown.fixedTitle }}
                </h3>
                <p class="ipg-body cost-scope__intro">
                  {{ t.breakdown.fixedIntro }}
                </p>
                <ul class="ipg-checklist cost-scope__list">
                  <li v-for="item in t.breakdown.fixedList" :key="item">
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div>
                <h3 class="ipg-h3">
                  {{ t.breakdown.variableTitle }}
                </h3>
                <p class="ipg-body cost-scope__intro">
                  {{ t.breakdown.variableIntro }}
                </p>
                <ul class="ipg-list cost-scope__list cost-scope__list--split">
                  <li v-for="item in t.breakdown.variableList" :key="item">
                    {{ item }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- 04 付款时间线：三笔同时可见；桌面横向时间线，手机竖向 -->
        <section id="payments" class="ipg-band ipg-band--ink cost-pay">
          <span class="ipg-rings cost-pay__rings" aria-hidden="true" />
          <div class="ipg-wrap cost-pay__wrap">
            <div class="ipg-head cost-head--wide">
              <div>
                <p class="ipg-eyebrow">
                  <span class="cost-eyebrow__num" aria-hidden="true">
                    {{ anchorMeta.payments?.num }}
                  </span>
                  {{ anchorMeta.payments?.label }}
                </p>
                <h2 class="ipg-h2 cost-h2">
                  {{ t.payments.title }}
                </h2>
              </div>
              <p class="ipg-lead cost-pay__intro">
                {{ t.payments.intro }}
              </p>
            </div>

            <ol class="cost-pay__steps">
              <li
                v-for="(payment, index) in paymentSteps"
                :id="payment.id"
                :key="payment.id"
                class="cost-pay__step"
              >
                <span class="ipg-node cost-pay__node" aria-hidden="true">
                  {{ index + 1 }}
                </span>
                <div class="cost-pay__head">
                  <p class="ipg-label cost-pay__labels">
                    <span>
                      {{ payment.label }}
                    </span>
                    <span>
                      {{ t.payments.labels.deposit }}
                    </span>
                  </p>
                  <p class="ipg-figure ipg-figure--lg cost-pay__amount">
                    {{ payment.amount }}
                  </p>
                </div>
                <div class="cost-pay__row">
                  <p class="ipg-label">
                    {{ t.payments.labels.milestone }}
                  </p>
                  <h3 class="cost-pay__title">
                    {{ payment.title }}
                  </h3>
                </div>
                <div class="cost-pay__row">
                  <p class="ipg-label">
                    {{ t.payments.labels.covers }}
                  </p>
                  <ul class="ipg-list cost-pay__list">
                    <li v-for="item in payment.items" :key="item.text">
                      {{ item.text }}
                      <ul v-if="item.subItems" class="cost-pay__sublist">
                        <li v-for="sub in item.subItems" :key="sub">
                          {{ sub }}
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
                <div class="cost-pay__row">
                  <p class="ipg-label">
                    {{ t.payments.labels.notes }}
                  </p>
                  <p class="cost-pay__note">
                    {{ payment.note }}
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <!-- 信托付款：三列要点 -->
        <section class="ipg-band ipg-band--sage cost-trust">
          <div class="ipg-wrap">
            <h2 class="ipg-h2 cost-trust__title">
              {{ t.payments.trustTitle }}
            </h2>
            <ul class="cost-trust__points">
              <li v-for="point in trustPoints" :key="point.title" class="cost-trust__point">
                <h3 class="ipg-h3">
                  {{ point.title }}
                </h3>
                <p class="ipg-body cost-trust__text">
                  {{ point.text }}
                </p>
              </li>
            </ul>
          </div>
        </section>

        <!-- 05 不包含项目：左侧标题吸附，右侧编号清单 -->
        <section id="whats-not-included" class="ipg-band ipg-band--cream">
          <div class="ipg-wrap cost-excl">
            <div class="cost-excl__head">
              <p class="ipg-eyebrow">
                <span class="cost-eyebrow__num" aria-hidden="true">
                  {{ anchorMeta['whats-not-included']?.num }}
                </span>
                {{ anchorMeta['whats-not-included']?.label }}
              </p>
              <h2 class="ipg-h2 cost-h2">
                {{ t.whatsNotIncluded.title }}
              </h2>
              <p class="ipg-lead cost-excl__intro">
                {{ t.whatsNotIncluded.intro }}
              </p>
            </div>

            <ol class="cost-excl__list">
              <li v-for="(item, index) in notIncludedItems" :key="item.title" class="cost-excl__item">
                <span class="cost-excl__num" aria-hidden="true">
                  {{ pad(index + 1) }}
                </span>
                <h3 class="ipg-h3 cost-excl__title">
                  {{ item.title }}
                </h3>
                <p class="ipg-body cost-excl__text">
                  {{ item.text }}
                </p>
                <ul v-if="item.id === 'ivf' && locale !== 'zh'" class="cost-excl__links">
                  <li>
                    <NuxtLink :to="localePath('/partner-ivf-clinics')" class="ipg-link">
                      How we coordinate with IVF clinics
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink :to="localePath('/egg-donation')" class="ipg-link">
                      Donor egg planning guide
                    </NuxtLink>
                  </li>
                </ul>
              </li>
            </ol>
          </div>
        </section>

        <!-- 海外准父母（仅英文页） -->
        <section v-if="locale !== 'zh'" class="ipg-band ipg-band--sky ipg-band--tight cost-intl">
          <div class="ipg-wrap ipg-wrap--narrow">
            <h2 class="ipg-h2 cost-intl__title">
              Surrogacy Cost for International Intended Parents
            </h2>
            <p class="ipg-lead cost-intl__text">
              Yunda Surrogacy works with intended parents in the United States and abroad. The $142,750 planning estimate and the three payments of $42,400, $66,850 and $33,500 are the same figures shown in our <NuxtLink :to="localePath('/california-surrogacy-consultation')" class="ipg-inline-link">guide for international intended parents</NuxtLink>. If you live outside the United States, plan separately for travel, translation and document timing. Have any insurance plan from your home country reviewed, because an international policy does not automatically replace the surrogate’s U.S. health plan. Our bilingual team supports English and Mandarin communication. Citizenship, passport and immigration rules vary by country and must be confirmed by licensed legal professionals.
            </p>
          </div>
        </section>

        <!-- 为什么费用高：五个原因全部展开，编号行 -->
        <section id="why-expensive" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap">
            <div class="ipg-head">
              <h2 class="ipg-h2">
                {{ t.why.title }}
              </h2>
              <p class="ipg-lead cost-why__intro">
                {{ t.why.intro }}
              </p>
            </div>

            <!-- 2026-12-12（第三轮第 10 项）：中段放一张站上现有的面谈实拍照，打断长篇文字；装饰图，alt 为空 -->
            <div class="ipg-frame cost-why__photo">
              <picture>
                <source srcset="/images/pages/become-a-surrogate/local-care.webp" type="image/webp">
                <img
                  src="/images/pages/become-a-surrogate/local-care.jpg"
                  alt=""
                  width="1280"
                  height="722"
                  loading="lazy"
                  decoding="async"
                  class="ipg-photo"
                >
              </picture>
            </div>

            <ol class="cost-reasons">
              <li v-for="(reason, index) in reasons" :key="reason.id" class="cost-reason">
                <span class="ipg-num cost-reason__num" aria-hidden="true">
                  {{ pad(index + 1) }}
                </span>
                <p class="cost-reason__title">
                  {{ reason.title }}
                </p>
                <p class="ipg-body cost-reason__text">
                  {{ reason.description }}
                </p>
                <ul class="ipg-list cost-reason__bullets">
                  <li v-for="bullet in reason.bullets" :key="bullet">
                    {{ bullet }}
                  </li>
                </ul>
              </li>
            </ol>

            <div class="ipg-btn-row cost-reasons__cta">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ t.hero.primary }}
              </NuxtLink>
            </div>
          </div>
        </section>

        <!-- 06 融资与预算（2026-12-24，提示词 EN-CO-04）：标题文字不变，改用共用的直接答案版块，
             先给结论和“几种办法”的表；原来的导语作为补充段落。锚点 #financing 留在这个版块上 -->
        <IpgAnswerBlock
          id="financing"
          tone="cream"
          :title="t.financing.title"
          :answer="t.financing.answer"
          :details="[t.financing.intro]"
          :columns="t.financing.columns"
          :rows="t.financing.rows"
          wide-middle
          :footnote="t.financing.footnote"
          :sources-label="t.financing.sourcesLabel"
          :sources="t.financing.sources"
        >
          <template #eyebrow>
            <p class="ipg-eyebrow">
              <span class="cost-eyebrow__num" aria-hidden="true">
                {{ anchorMeta.financing?.num }}
              </span>
              {{ anchorMeta.financing?.label }}
            </p>
          </template>
        </IpgAnswerBlock>

        <!-- 融资与预算（续）：原来的四条说明和提示，文字不变；两列细线 + 小号提示 -->
        <section class="ipg-band ipg-band--cream ipg-band--tight">
          <div class="ipg-wrap">
            <ul class="cost-finance">
              <li v-for="item in t.financing.items" :key="item.title" class="cost-finance__item">
                <h3 class="ipg-h3">
                  {{ item.title }}
                </h3>
                <p class="ipg-body cost-finance__text">
                  {{ item.text }}
                </p>
              </li>
            </ul>

            <p class="ipg-callout cost-finance__note">
              {{ t.financing.note }}
            </p>
          </div>
        </section>

        <!-- 07 常见问题：左侧标题与搜索吸附，右侧单列原生 details，答案始终在 HTML 里 -->
        <section id="faq" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap cost-faq">
            <div class="cost-faq__head">
              <p class="ipg-eyebrow">
                <span class="cost-eyebrow__num" aria-hidden="true">
                  {{ anchorMeta.faq?.num }}
                </span>
                {{ anchorMeta.faq?.label }}
              </p>
              <h2 class="ipg-h2 cost-h2">
                {{ t.faq.title }}
              </h2>
              <p class="ipg-lead cost-faq__intro">
                {{ t.faq.intro }}
              </p>

              <div class="cost-faq__search">
                <input
                  v-model="faqQuery"
                  type="search"
                  :placeholder="t.faq.placeholder"
                  :aria-label="t.faq.placeholder"
                  class="cost-faq__input"
                >
                <p class="cost-faq__count" aria-live="polite">
                  {{ filteredFaqs.length }} {{ t.faq.matchWord }}
                </p>
              </div>
            </div>

            <div class="cost-faq__list">
              <details
                v-for="item in filteredFaqs"
                :id="`faq-${slugify(item.question)}`"
                :key="item.question"
                class="ipg-faq"
              >
                <summary>
                  <h3 class="ipg-faq__q">
                    {{ item.question }}
                  </h3>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <div class="ipg-faq__a">
                  <p class="ipg-body">
                    {{ item.answer }}
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>

      <!-- 信任证明带：四个数字 + 机构 logo（共用组件，2026-12-12） -->
      <IpgProofBand tone="sand" />

      <!-- 结尾 CTA：深色通栏 + 办公室实拍照（装饰图，alt 为空） -->
      <section id="estimate" class="ipg-band ipg-band--ink cost-cta">
        <span class="ipg-rings cost-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap cost-cta__grid">
          <div>
            <p class="cost-cta__title">
              {{ t.footer.title }}
            </p>
            <p class="ipg-lead cost-cta__body">
              {{ t.footer.body }}
            </p>
            <div class="ipg-btn-row cost-cta__actions">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ t.footer.primary }}
              </NuxtLink>
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--ghost">
                {{ t.footer.secondary }}
              </NuxtLink>
            </div>
          </div>
          <div class="ipg-frame cost-cta__frame">
            <img
              src="/images/pages/become-a-surrogate/community-story.jpg"
              alt=""
              width="1600"
              height="1028"
              loading="lazy"
              decoding="async"
              class="cost-cta__photo"
            >
          </div>
        </div>
      </section>

      <!-- 2026-12-12：related-guides--editorial 换成新版卡片样式（样式在 ip-guide.css），组件本身不改 -->

      <RelatedGuides

        class="related-guides--editorial"
        :title="locale === 'zh' ? '继续了解代孕费用与预算' : 'Continue With Surrogacy Cost Planning'"
        :intro="locale === 'zh' ? '如果你正在比较代孕费用，下面的内容可以帮助你进一步理解总预算、补偿项目和加州相关费用差异。' : 'If you are comparing surrogacy costs, these reads help clarify total budget, compensation items, and California cost differences.'"
        :links="relatedPerformanceLinks"
      />
    </main>

    <AppFooter />

    <!-- 手机底部按钮条：复用首屏两个按钮的文字 -->
    <Transition name="slide-up">
      <div v-if="stickyVisible" class="cost-sticky ipg-on-dark md:hidden">
        <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary cost-sticky__primary">
          {{ t.hero.primary }}
        </NuxtLink>
        <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--ghost cost-sticky__ghost">
          {{ t.hero.secondary }}
        </NuxtLink>
      </div>
    </Transition>
  </div>
</template>

<style src="@/assets/css/ip-guide.css"></style>

<style scoped>
/*
 * /surrogacy-cost 页面样式（2026-12-11 版式重做）
 * 共用版式在 assets/css/ip-guide.css，这里只写本页的组合。
 * 覆盖共用样式的地方：
 * - 费用表的金额允许换行（.ipg-amount 默认不换行，手机上长金额会撑破表格）；
 * - “权威结论”的 .ipg-head 改为顶部对齐（右侧段落很长）；
 * - .ipg-link 用 ::before 把点击区域扩到 44px 以上，外观不变；
 * - 中文页的大号金额和编号优先用 Cormorant 数字，与英文页一致。
 */

/* ---------- 通用 ---------- */
.cost-h2 {
  margin-top: 16px;
}

@media (min-width: 1024px) {
  .cost-h2 {
    margin-top: 20px;
  }
}

.cost-head {
  max-width: 880px;
  margin-bottom: 40px;
}

@media (min-width: 1024px) {
  .cost-head {
    margin-bottom: 64px;
  }
}

.cost-eyebrow__num {
  font-variant-numeric: lining-nums;
}

.cost-eyebrow__num::after {
  content: '\00B7';
  margin-left: 14px;
}

.ipg-link {
  position: relative;
}

.ipg-link::before {
  content: '';
  position: absolute;
  inset: -12px -6px;
}

:lang(zh) :is(.ipg-figure, .ipg-amount, .ipg-num, .ipg-node, .ipg-nav__index, .cost-excl__num) {
  font-family: 'Cormorant', var(--font-display);
}

/* 标题平衡换行，避免中文标题末行只剩一两个字 */
:is(.ipg-h1, .ipg-h2, .ipg-h3, .cost-cta__title, .cost-reason__title, .cost-pay__title, .cost-ledger__title) {
  text-wrap: balance;
}

:is(.ipg-lead, .ipg-body, .ipg-faq__q) {
  text-wrap: pretty;
}

/* 中文标题只在标点和空格处换行（放不下时才在字间断开），避免把“范围”“加州”这类词拆开 */
:lang(zh) :is(.ipg-h1, .ipg-h2, .ipg-h3, .ipg-faq__q, .cost-reason__title, .cost-pay__title, .cost-ledger__title) {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* 标题长、导语短的版块，让标题列宽一些 */
@media (min-width: 1024px) {
  .cost-head--wide {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  }
}

/* ---------- 首屏 ---------- */
.cost-hero {
  padding-block: 56px 64px;
}

@media (min-width: 1024px) {
  .cost-hero {
    padding-block: 96px 112px;
  }
}

.cost-hero__rings {
  display: none;
}

@media (min-width: 1024px) {
  .cost-hero__rings {
    display: block;
    top: -250px;
    right: -170px;
  }
}

.cost-hero__grid {
  position: relative;
  display: grid;
  gap: 44px;
}

/* 2026-12-12（第三轮第 8 项）：文字栏加宽、数字面板收窄，让 H1 在桌面端排成三行；
 * 1200px 以下文字栏不够宽，首屏改为上下排列（面板用平板的左右排版） */
@media (min-width: 1200px) {
  .cost-hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 400px);
    column-gap: 64px;
    align-items: center;
  }
}

.cost-hero__title {
  margin-top: 22px;
}

.cost-hero__lead {
  max-width: 36em;
  margin-top: 22px;
  color: rgba(250, 241, 224, 0.84);
}

.cost-hero__actions {
  margin-top: 34px;
}

.cost-hero__panel {
  padding: 28px 24px 24px;
}

@media (min-width: 640px) {
  .cost-hero__panel {
    padding: 40px 40px 32px;
  }
}

/* 平板和 1200px 以下的小桌面：面板横排，左边总额，右边三笔付款 */
@media (min-width: 640px) and (max-width: 1199px) {
  .cost-hero__panel {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 48px;
  }

  .cost-hero__panel > .ipg-label,
  .cost-hero__total,
  .cost-hero__bar {
    grid-column: 1;
  }

  .cost-hero__ledger {
    grid-column: 2;
    grid-row: 1 / span 3;
    align-self: center;
    margin-top: 0;
  }

  .cost-hero__note {
    grid-column: 1 / -1;
    margin-top: 24px;
  }
}

.cost-hero__total {
  margin-top: 14px;
}

@media (min-width: 1024px) {
  .cost-hero__total {
    font-size: 84px;
  }
}

.cost-hero__bar {
  display: flex;
  gap: 4px;
  height: 8px;
  margin-top: 26px;
}

.cost-hero__bar > span {
  flex-basis: 0;
  border-radius: 999px;
  background: var(--ipg-maple-deep);
}

.cost-hero__bar > span:nth-child(2) {
  background: var(--ipg-maple);
}

.cost-hero__bar > span:nth-child(3) {
  background: var(--ipg-harvest);
}

.cost-hero__ledger {
  margin-top: 16px;
}

.cost-hero__ledger > li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-block: 12px;
}

.cost-hero__ledger > li + li {
  border-top: 1px solid var(--ipg-line);
}

.cost-hero__ledger-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 600;
}

.cost-hero__ledger-label::before {
  content: '';
  flex: none;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ipg-maple-deep);
}

.cost-hero__ledger > li:nth-child(2) .cost-hero__ledger-label::before {
  background: var(--ipg-maple);
}

.cost-hero__ledger > li:nth-child(3) .cost-hero__ledger-label::before {
  background: var(--ipg-harvest);
}

.cost-hero__note {
  display: flex;
  gap: 12px;
  margin-top: 14px;
  padding-top: 18px;
  border-top: 1px solid var(--ipg-line-strong);
  font-size: 16px;
  line-height: 1.55;
  color: rgba(60, 36, 21, 0.8);
}

.cost-hero__note::before {
  content: '!';
  content: '!' / '';
  flex: none;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-size: 12px;
  font-weight: 700;
  line-height: 20px;
  text-align: center;
  color: var(--ipg-accent);
}

/* ---------- 简短结论 ---------- */
.cost-answer__head {
  align-items: start;
  margin-bottom: 0;
}

.cost-answer__lead {
  color: rgba(60, 36, 21, 0.86);
}

/* ---------- 02 影响因素 ---------- */
.cost-drivers {
  display: grid;
  border-bottom: 1px solid var(--ipg-line-strong);
}

@media (min-width: 1024px) {
  .cost-drivers {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 88px;
  }
}

/* 手机：编号与标题同一行，正文占满整行；桌面：编号单独一列 */
.cost-driver {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: 18px;
  padding-block: 32px 36px;
  border-top: 1px solid var(--ipg-line-strong);
}

.cost-driver__text,
.cost-driver__more {
  grid-column: 1 / -1;
}

@media (min-width: 1024px) {
  .cost-driver {
    grid-template-columns: 112px minmax(0, 1fr);
    grid-template-rows: auto auto 1fr;
    align-items: start;
    column-gap: 16px;
    padding-block: 44px 52px;
  }

  .cost-driver__num {
    grid-row: 1 / -1;
  }

  .cost-driver__text,
  .cost-driver__more {
    grid-column: 2;
  }
}

.cost-driver__text {
  margin-top: 14px;
}

.cost-driver__more {
  margin-top: 20px;
}

/* ---------- 03 费用拆分 ---------- */
.cost-breakdown {
  display: grid;
  gap: 48px;
}

@media (min-width: 1024px) {
  .cost-breakdown {
    grid-template-columns: minmax(0, 1fr) 340px;
    column-gap: 72px;
    align-items: start;
  }
}

.cost-ledger {
  border-top: 2px solid var(--ipg-bark);
}

.cost-ledger td {
  padding-block: 22px;
}

@media (min-width: 1024px) {
  .cost-ledger td {
    padding-block: 28px;
  }
}

.cost-ledger__title {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.25;
}

@media (min-width: 1024px) {
  .cost-ledger__title {
    font-size: 25px;
  }
}

:lang(zh) .cost-ledger__title {
  font-size: 19px;
  line-height: 1.45;
}

@media (min-width: 1024px) {
  :lang(zh) .cost-ledger__title {
    font-size: 21px;
  }
}

.cost-ledger__desc {
  max-width: 44em;
  margin-top: 8px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(60, 36, 21, 0.78);
}

.cost-ledger__amount {
  width: 36%;
  font-size: 21px;
  white-space: normal;
}

@media (min-width: 640px) {
  .cost-ledger__amount {
    width: 30%;
    font-size: 26px;
  }
}

.cost-ledger__amount--text {
  font-size: 18px;
  font-style: italic;
  color: var(--ipg-accent);
}

:lang(zh) .cost-ledger__amount--text {
  font-style: normal;
}

@media (min-width: 640px) {
  .cost-ledger__amount--text {
    font-size: 21px;
  }
}

.cost-ledger tfoot td {
  vertical-align: baseline;
}

/* 手机：标题与金额同一行（放不下时金额自动换到下一行右对齐），说明占满整行 */
@media (max-width: 639px) {
  .cost-ledger,
  .cost-ledger tbody,
  .cost-ledger tfoot {
    display: block;
  }

  .cost-ledger tr {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    column-gap: 16px;
    padding-block: 22px;
    border-bottom: 1px solid var(--ipg-line);
  }

  .cost-ledger td {
    display: block;
    padding: 0;
    border: 0;
  }

  .cost-ledger tbody td:first-child {
    display: contents;
  }

  .cost-ledger__title {
    flex: 1 1 0;
    min-width: 55%;
  }

  .cost-ledger__amount {
    width: auto;
    margin-left: auto;
  }

  .cost-ledger__desc {
    flex-basis: 100%;
    order: 1;
  }

  .cost-ledger tbody tr:last-child {
    border-bottom: 0;
  }

  .cost-ledger tfoot tr {
    justify-content: space-between;
    border-top: 2px solid var(--ipg-bark);
    border-bottom: 0;
  }
}

.cost-ledger__total-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

.cost-ledger__total {
  font-size: 40px;
}

@media (min-width: 1024px) {
  .cost-ledger__total {
    font-size: 56px;
  }
}

.cost-donut-card {
  padding: 32px 28px;
}

@media (min-width: 640px) and (max-width: 1023px) {
  .cost-donut-card {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    column-gap: 48px;
    align-items: center;
    padding: 36px 40px;
  }

  .cost-donut-card > h3 {
    grid-column: 1 / -1;
  }
}

@media (min-width: 1024px) {
  .cost-donut-card {
    position: sticky;
    top: 190px;
    padding: 36px 36px 40px;
  }
}

.cost-donut {
  width: min(220px, 72%);
  aspect-ratio: 1;
  margin: 28px auto 0;
  border-radius: 50%;
  /* 六段：顺序与图例一致；最后一段用 360deg 收尾，避免四舍五入留缝 */
  background: conic-gradient(
    var(--ipg-bark) 0 calc(var(--p1) * 3.6deg),
    var(--ipg-maple) 0 calc((var(--p1) + var(--p2)) * 3.6deg),
    var(--ipg-harvest) 0 calc((var(--p1) + var(--p2) + var(--p3)) * 3.6deg),
    var(--ipg-accent-on-dark) 0 calc((var(--p1) + var(--p2) + var(--p3) + var(--p4)) * 3.6deg),
    var(--ipg-accent) 0 calc((var(--p1) + var(--p2) + var(--p3) + var(--p4) + var(--p5)) * 3.6deg),
    #7f9792 0 360deg
  );
  -webkit-mask: radial-gradient(circle at center, transparent 56%, #000 57%);
  mask: radial-gradient(circle at center, transparent 56%, #000 57%);
}

@media (min-width: 640px) and (max-width: 1023px) {
  .cost-donut {
    width: 100%;
  }
}

.cost-donut__legend {
  display: grid;
  gap: 12px;
  margin-top: 28px;
}

.cost-donut__legend > li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  line-height: 1.45;
}

.cost-donut__label {
  flex: 1;
  min-width: 0;
}

.cost-donut__share {
  flex: none;
  min-width: 3ch;
  font-family: 'Cormorant', var(--font-display);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  text-align: right;
  font-variant-numeric: lining-nums tabular-nums;
  color: var(--ipg-bark);
}

.cost-donut__note {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--ipg-line);
}

.cost-donut__dot {
  flex: none;
  width: 12px;
  height: 12px;
  border-radius: 3px;
}

.cost-donut__dot--1 {
  background: var(--ipg-bark);
}

.cost-donut__dot--2 {
  background: var(--ipg-maple);
}

.cost-donut__dot--3 {
  background: var(--ipg-harvest);
}

.cost-donut__dot--4 {
  background: var(--ipg-accent-on-dark);
}

.cost-donut__dot--5 {
  background: var(--ipg-accent);
}

.cost-donut__dot--6 {
  background: #7f9792;
}

.cost-scope {
  display: grid;
  gap: 44px;
  margin-top: 56px;
  padding-top: 48px;
  border-top: 1px solid var(--ipg-line);
}

@media (min-width: 1024px) {
  .cost-scope {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 72px;
    margin-top: 88px;
    padding-top: 64px;
  }
}

.cost-scope__intro {
  margin-top: 12px;
}

.cost-scope__list {
  margin-top: 24px;
}

@media (min-width: 640px) {
  .cost-scope__list--split {
    display: block;
    columns: 2;
    column-gap: 40px;
  }

  .cost-scope__list--split > li {
    margin-bottom: 10px;
    break-inside: avoid;
  }
}

/* ---------- 04 付款时间线（深色） ---------- */
.cost-pay__rings {
  display: none;
}

@media (min-width: 1024px) {
  .cost-pay__rings {
    display: block;
    bottom: -320px;
    left: -260px;
  }
}

.cost-pay__wrap {
  position: relative;
}

.cost-pay__intro {
  color: rgba(250, 241, 224, 0.84);
}

.cost-pay__steps {
  position: relative;
  display: grid;
  gap: 56px;
}

.cost-pay__steps::before {
  content: '';
  position: absolute;
  top: 20px;
  bottom: 0;
  left: 19px;
  width: 1px;
  background: var(--ipg-line-light);
}

.cost-pay__step {
  position: relative;
  display: grid;
  gap: 24px;
  padding-left: 64px;
}

.cost-pay__labels {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  padding-top: 11px;
}

.cost-pay__labels > span + span {
  color: rgba(250, 241, 224, 0.66);
}

.cost-pay__labels > span + span::before {
  content: '\00B7';
  margin-right: 12px;
}

.cost-pay__amount {
  margin-top: 14px;
  color: var(--ipg-cream);
}

.cost-pay__row {
  padding-top: 20px;
  border-top: 1px solid var(--ipg-line-light);
}

.cost-pay__row > .ipg-label + * {
  margin-top: 10px;
}

.cost-pay__title {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-cream);
}

:lang(zh) .cost-pay__title {
  font-size: 18px;
  line-height: 1.55;
}

.cost-pay__list {
  gap: 8px;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(250, 241, 224, 0.84);
}

.cost-pay__list > li::before {
  background: var(--ipg-accent-on-dark);
}

.cost-pay__sublist {
  display: grid;
  gap: 4px;
  margin-top: 6px;
  color: rgba(250, 241, 224, 0.74);
}

.cost-pay__sublist > li {
  position: relative;
  padding-left: 18px;
}

.cost-pay__sublist > li::before {
  content: '';
  position: absolute;
  top: 0.8em;
  left: 0;
  width: 10px;
  height: 1px;
  background: currentColor;
}

.cost-pay__note {
  font-size: 16px;
  font-style: italic;
  line-height: 1.7;
  color: rgba(250, 241, 224, 0.76);
}

:lang(zh) .cost-pay__note {
  font-style: normal;
}

@media (min-width: 1024px) {
  .cost-pay__steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(4, auto);
    column-gap: 56px;
    row-gap: 0;
    padding-top: 80px;
  }

  .cost-pay__steps::before {
    top: 20px;
    right: 0;
    bottom: auto;
    left: 0;
    width: auto;
    height: 1px;
  }

  .cost-pay__step {
    grid-row: span 4;
    grid-template-rows: subgrid;
    row-gap: 24px;
    padding-left: 0;
  }

  .cost-pay__node {
    top: -80px;
  }

  .cost-pay__labels {
    padding-top: 0;
  }
}

/* ---------- 信托付款（浅绿） ---------- */
.cost-trust__title {
  max-width: 14em;
}

.cost-trust__points {
  display: grid;
  margin-top: 36px;
}

.cost-trust__point {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  align-content: start;
  column-gap: 18px;
  padding-block: 26px;
  border-top: 1px solid var(--ipg-line-strong);
}

.cost-trust__point::before {
  content: '';
  grid-row: span 2;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--ipg-maple-deep)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.6 6.3 5 8.6 9.5 3.7' fill='none' stroke='%23fff' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    center / 16px no-repeat;
}

.cost-trust__text {
  margin-top: 8px;
}

@media (min-width: 1024px) {
  .cost-trust__points {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 48px;
    margin-top: 56px;
  }

  .cost-trust__point {
    grid-template-columns: minmax(0, 1fr);
    padding-block: 32px 0;
  }

  .cost-trust__point::before {
    grid-row: auto;
    margin-bottom: 22px;
  }
}

/* ---------- 05 不包含项目 ---------- */
.cost-excl {
  display: grid;
  gap: 40px;
}

@media (min-width: 1024px) {
  .cost-excl {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 88px;
    align-items: start;
  }

  .cost-excl__head {
    position: sticky;
    top: 200px;
  }
}

.cost-excl__intro {
  margin-top: 22px;
}

.cost-excl__list {
  border-top: 1px solid var(--ipg-line-strong);
}

.cost-excl__item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: baseline;
  column-gap: 16px;
  padding-block: 30px;
  border-bottom: 1px solid var(--ipg-line);
}

.cost-excl__text,
.cost-excl__links {
  grid-column: 1 / -1;
}

@media (min-width: 1024px) {
  .cost-excl__item {
    grid-template-columns: 76px minmax(0, 1fr);
    grid-template-rows: auto auto 1fr;
    padding-block: 36px 40px;
  }

  .cost-excl__num {
    grid-row: 1 / -1;
  }

  .cost-excl__text,
  .cost-excl__links {
    grid-column: 2;
  }
}

.cost-excl__num {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  line-height: 1;
  color: var(--ipg-accent);
  font-variant-numeric: lining-nums;
}

.cost-excl__text {
  margin-top: 12px;
}

.cost-excl__links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  margin-top: 22px;
}

/* ---------- 海外准父母（浅蓝，仅英文页） ---------- */
.cost-intl__title {
  font-size: 28px;
  text-align: center;
}

@media (min-width: 1024px) {
  .cost-intl__title {
    font-size: 38px;
  }
}

.cost-intl__title::before {
  content: '';
  display: block;
  width: 40px;
  height: 1px;
  margin: 0 auto 24px;
  background: var(--ipg-maple);
}

.cost-intl__text {
  max-width: 40em;
  margin: 24px auto 0;
}

/* ---------- 为什么费用高 ---------- */
/* 2026-12-12（第三轮第 10 项）：中段实拍照，桌面端 21:9 宽幅，手机 4:3；描边向右下错位 16px，右侧留出同样距离 */
.cost-why__photo {
  margin: 0 16px 48px 0;
}

.cost-why__photo img {
  height: auto;
  aspect-ratio: 4 / 3;
  object-position: 50% 35%;
}

@media (min-width: 768px) {
  .cost-why__photo {
    margin-bottom: 56px;
  }

  .cost-why__photo img {
    aspect-ratio: 21 / 9;
  }
}

.cost-reasons {
  border-top: 1px solid var(--ipg-line-strong);
}

/* 手机：编号与标题同一行，说明和要点占满整行；桌面：编号 | 标题与说明 | 要点 */
.cost-reason {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: 18px;
  padding-block: 32px;
  border-bottom: 1px solid var(--ipg-line);
}

.cost-reason__text,
.cost-reason__bullets {
  grid-column: 1 / -1;
}

.cost-reason__bullets {
  align-self: start;
  margin-top: 18px;
  font-size: 16px;
  line-height: 1.7;
}

@media (min-width: 1024px) {
  .cost-reason {
    grid-template-columns: 120px minmax(0, 5fr) minmax(0, 6fr);
    grid-template-rows: auto 1fr;
    align-items: start;
    column-gap: 40px;
    padding-block: 44px 48px;
  }

  .cost-reason__num {
    grid-row: 1 / -1;
  }

  .cost-reason__title {
    grid-column: 2;
    grid-row: 1;
  }

  .cost-reason__text {
    grid-column: 2;
    grid-row: 2;
  }

  .cost-reason__bullets {
    grid-column: 3;
    grid-row: 1 / -1;
    margin-top: 0;
    padding-top: 6px;
  }
}

.cost-reason__title {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.25;
}

@media (min-width: 1024px) {
  .cost-reason__title {
    font-size: 28px;
  }
}

:lang(zh) .cost-reason__title {
  font-size: 20px;
  line-height: 1.5;
}

@media (min-width: 1024px) {
  :lang(zh) .cost-reason__title {
    font-size: 23px;
  }
}

.cost-reason__text {
  margin-top: 12px;
}

.cost-reasons__cta {
  margin-top: 44px;
}

/* ---------- 06 融资与预算 ---------- */
.cost-finance {
  display: grid;
  border-bottom: 1px solid var(--ipg-line);
}

@media (min-width: 768px) {
  .cost-finance {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 64px;
  }
}

@media (min-width: 1024px) {
  .cost-finance {
    column-gap: 88px;
  }
}

.cost-finance__item {
  padding-block: 30px 34px;
  border-top: 1px solid var(--ipg-line);
}

@media (min-width: 1024px) {
  .cost-finance__item {
    padding-block: 40px 44px;
  }
}

.cost-finance__text {
  margin-top: 12px;
}

.cost-finance__note {
  max-width: 62em;
  margin-top: 40px;
  font-size: 16px;
  line-height: 1.75;
  color: rgba(60, 36, 21, 0.78);
}

/* ---------- 07 常见问题 ---------- */
.cost-faq {
  display: grid;
  gap: 32px;
}

@media (min-width: 1024px) {
  .cost-faq {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 80px;
    align-items: start;
  }

  .cost-faq__head {
    position: sticky;
    top: 190px;
  }
}

.cost-faq__intro {
  margin-top: 20px;
}

.cost-faq__search {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  margin-top: 32px;
}

.cost-faq__input {
  flex: 1 1 100%;
  min-width: 0;
  min-height: 52px;
  padding: 12px 16px 12px 46px;
  border: 1px solid var(--ipg-line-strong);
  border-radius: 999px;
  background: #fff
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='8.5' cy='8.5' r='6' fill='none' stroke='%238a4f24' stroke-width='1.6'/%3E%3Cpath d='m13 13 5 5' stroke='%238a4f24' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E")
    18px center / 18px no-repeat;
  font-size: 16px;
  color: var(--ipg-bark);
  transition: border-color 0.2s ease;
}

.cost-faq__input::placeholder {
  color: rgba(60, 36, 21, 0.7);
}

.cost-faq__input:hover,
.cost-faq__input:focus {
  border-color: var(--ipg-maple);
}

.cost-faq__count {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--ipg-accent);
}

/* ---------- 结尾 CTA（深色） ---------- */
.cost-cta__rings {
  display: none;
}

@media (min-width: 1024px) {
  .cost-cta__rings {
    display: block;
    top: -300px;
    left: -240px;
  }
}

.cost-cta__grid {
  position: relative;
  display: grid;
  gap: 56px;
  align-items: center;
}

@media (min-width: 768px) {
  .cost-cta__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 48px;
  }
}

@media (min-width: 1024px) {
  .cost-cta__grid {
    column-gap: 96px;
  }
}

.cost-cta__title {
  max-width: 14em;
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.01em;
}

@media (min-width: 1024px) {
  .cost-cta__title {
    font-size: 60px;
  }
}

:lang(zh) .cost-cta__title {
  max-width: 9em;
  font-size: 30px;
  line-height: 1.35;
  letter-spacing: 0;
  text-wrap: wrap;
}

@media (min-width: 1024px) {
  :lang(zh) .cost-cta__title {
    font-size: 44px;
  }
}

.cost-cta__body {
  max-width: 34em;
  margin-top: 22px;
  color: rgba(250, 241, 224, 0.84);
}

.cost-cta__actions {
  margin-top: 36px;
}

.cost-cta__frame {
  width: calc(100% - 16px);
  max-width: 460px;
}

/* 错位描边向右下偏 16px，右侧留出同样的距离，让描边与版心右缘对齐 */
@media (min-width: 768px) {
  .cost-cta__frame {
    justify-self: end;
    margin-right: 16px;
  }
}

/* 2026-12-12：换成办公室实拍照（暖色），用 img 懒加载，不再写在背景里 */
.cost-cta__photo {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 50% 35%;
  border-radius: var(--ipg-radius);
}

/* ---------- 手机底部按钮条 ---------- */
.cost-sticky {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 45;
  display: flex;
  gap: 8px;
  padding: 10px 12px calc(10px + env(safe-area-inset-bottom));
  background: rgba(42, 26, 16, 0.97);
  box-shadow: 0 -12px 30px rgba(42, 26, 16, 0.22);
}

.cost-sticky .ipg-btn {
  min-height: 48px;
  padding: 8px 16px;
  font-size: 14px;
  line-height: 1.2;
}

.cost-sticky__primary {
  flex: 1 1 auto;
  box-shadow: none;
}

.cost-sticky__ghost {
  flex: 0 0 auto;
  white-space: nowrap;
}

.cost-sticky a:focus-visible {
  outline-color: var(--ipg-accent-on-dark);
}

@media (min-width: 768px) {
  .cost-sticky {
    display: none;
  }
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

@media (prefers-reduced-motion: reduce) {
  .slide-up-enter-active,
  .slide-up-leave-active {
    transition: none;
  }
}
</style>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

const ASRM_URL = 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/'
const CA_FAMILY_CODE_URL = 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=FAM&division=12.&title=&part=7.&chapter=&article='

const { locale } = useI18n()
const localePath = useLocalePath()
const isZh = computed(() => (locale.value || '').startsWith('zh'))
const tt = (en: string, zh: string) => (isZh.value ? zh : en)

// SEO 配置
const pageTitle = computed(() =>
  tt(
    'Become a Surrogate in California | Requirements & Surrogate Pay',
    '在加州成为代孕妈妈 | 要求与补偿',
  ),
)
const pageDescription = computed(() =>
  tt(
    'Learn the requirements, pay and support for becoming a surrogate in California. Eligibility, medical and legal decisions are reviewed case by case.',
    '了解加州妊娠代孕要求、项目步骤与协调支持。资格、医疗和法律决定需要结合个案审核。',
  ),
)

useHead(() => ({
  title: pageTitle.value,
  meta: [
    {
      name: 'description',
      content: pageDescription.value,
    },
    {
      property: 'og:title',
      content: pageTitle.value,
    },
    {
      property: 'og:description',
      content: tt(
        'Learn about California surrogate requirements, program steps, compensation questions, and coordination support. Eligibility and professional decisions are reviewed case by case.',
        '了解加州代孕妈妈要求、项目步骤、补偿问题与协调支持。资格及专业决定需要结合个案审核。',
      ),
    },
    {
      property: 'og:type',
      content: 'website',
    },
    {
      name: 'keywords',
      content: tt(
        'surrogate California, gestational surrogacy California, surrogacy agency California, surrogate compensation California',
        '加州代孕妈妈, 妊娠代孕 加州, 加州代孕机构, 加州代孕补偿',
      ),
    },
  ],
}))
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

// FAQ 數據
const faqs = computed(() => [
  {
    question: tt('What does "surrogate" mean?', '“代孕”是什么意思？'),
    answer: tt(
      'A surrogate is a woman who carries a baby for someone who cannot do it on their own. She helps the intended parents bring a child into the world by carrying the pregnancy and giving birth on their behalf. In gestational surrogacy, the surrogate is not genetically related to the baby — she simply provides a safe and caring environment for the baby to grow.',
      '代孕妈妈是为无法自行怀孕的家庭承担妊娠与分娩的女性。在妊娠代孕中，代孕妈妈与婴儿没有遗传关系，她提供一个安全、温暖的孕育环境来帮助宝宝成长。',
    ),
  },
  {
    question: tt('Is surrogacy legal in California?', '在加州代孕合法吗？'),
    // 2026-12-24：改成先答结论，按加州家庭法第 7960–7962 条原文写（EN-SU-01）
    answer: tt(
      'Yes. Gestational surrogacy is legal in California under Family Code §§7960–7962. The law requires a written agreement, separate independent attorneys for the surrogate and the intended parents, signatures that are notarized or witnessed by an equivalent method, and that no embryo transfer or injectable medication for it starts until the agreement is fully signed. When the agreement complies, a court can issue a judgment before or after the birth confirming that the intended parents are the child’s parents and the surrogate is not. Your own attorney explains how this applies to you.',
      '合法。妊娠代孕在加州是合法的，依据是加州家庭法第 7960 至 7962 条。法律要求有书面协议，代孕妈妈和准父母各有独立律师，签名经过公证或以同等方式见证，并且在协议全部签好之前不进行胚胎移植，也不为移植开始注射用药。协议符合规定时，法院可以在孩子出生前或出生后作出判决，确认准父母是孩子的父母，代孕妈妈不是。具体到你的情况，由你的独立律师解释。',
    ),
  },
  {
    question: tt('How much do surrogates get paid in California?', '加州代孕妈妈能获得多少补偿？'),
    // 2026-12-24：先给本机构的数字和几项分项（EN-SU-02）；数字与补偿页一致
    answer: tt(
      'Yunda Surrogacy’s 2026 estimate lists $50,000 in base compensation plus an estimated $11,000 in benefits and support for qualified surrogates. The listed support items include a $300 monthly allowance, a $2,000 stipend per embryo transfer and a $1,000 signing bonus. Compensation, reimbursements and benefits vary with program terms, experience, location, personal circumstances and the written agreement, so review the payment schedule with your independent attorney before signing.',
      'Yunda Surrogacy（孕达代孕）2026 年为符合条件的代孕妈妈列出的是 $50,000 基础补偿，另有预估 $11,000 的福利支持。列出的支持项目包括每月 $300 的津贴、每次胚胎移植 $2,000 的津贴和 $1,000 的签约奖金。补偿、报销和福利会因项目条款、经验、地区、个人情况和书面协议而不同，签署前应与独立律师审核付款安排。',
    ),
  },
  {
    question: tt('How do I apply to be a surrogate in California?', '如何在加州申请成为代孕妈妈？'),
    // 2026-12-24：改成按步骤回答，步骤与“如何申请”一节的五步一致（EN-SU-01）
    answer: tt(
      'To apply to become a surrogate in California with Yunda Surrogacy: first, fill in the online application; second, the team reviews it and schedules a short call; third, you complete medical and psychological screening; fourth, you match with intended parents and sign the agreement with your own attorney; fifth, the IVF cycle begins. Applying is not a commitment. Eligibility, screening, matching, and timing remain case-specific, and most journeys run about 16–18 months from application to postpartum check-ins.',
      '在 Yunda Surrogacy 申请成为加州代孕妈妈分五步：第一步，填写线上申请表；第二步，团队审核资料并安排一次简短的电话沟通；第三步，完成医疗与心理筛查；第四步，与意向父母匹配，并在自己的律师陪同下签署协议；第五步，开始 IVF 周期。提交申请不代表承诺。资格、筛查、匹配和时间安排都取决于个案，从申请到产后回访通常约 16–18 个月。',
    ),
  },
  // 2026-12-24：新增（EN-SU-01“去哪里申请”）
  {
    question: tt('Where should I apply to be a surrogate in California?', '在加州应该去哪里申请做代孕妈妈？'),
    answer: tt(
      'You can apply to a surrogacy agency or to a fertility clinic that runs its own surrogate program. To apply with Yunda Surrogacy, a California surrogacy agency headquartered in Los Angeles, use the online application; it starts a private eligibility review and is not a commitment. Before you apply anywhere, check who holds the money, whether you get your own attorney, and whether the compensation is itemized in writing.',
      '可以向代孕机构申请，也可以向自己设有代孕项目的生殖诊所申请。向 Yunda Surrogacy（孕达代孕）申请，填写线上申请表即可；孕达代孕是总部在洛杉矶的加州代孕机构，提交只是开始一次私密的资格评估，不代表承诺。无论向哪一家申请，都先确认钱由谁保管、你有没有自己的律师、补偿有没有逐项写明。',
    ),
  },
  {
    question: tt('Can I find a surrogate mother near me in California?', '我能在加州附近找到代孕妈妈吗？'),
    answer: tt(
      'A “surrogate mother near me in California” search does not establish that a suitable candidate is available nearby. Location can affect clinic access, travel, communication, screening, legal coordination, and timing. Yunda Surrogacy can review the case and current program intake, but matching, pregnancy, legal, and medical outcomes remain case-specific and are not guaranteed.',
      '搜索“加州附近的代孕妈妈”并不代表附近一定有合适候选人。地区可能影响诊所就诊、出行、沟通、筛查、法律协调和时间安排。Yunda Surrogacy 可以了解个案与当前项目受理情况，但匹配、妊娠、法律和医疗结果都取决于个案，无法预先保证。',
    ),
  },
])

// 滾動到指定區域
function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const applicationSteps = computed(() => [
  {
    title: tt('Complete a short surrogate application', '完成简短申请'),
    description: tt(
      'Fill out our secure online surrogate application with basic health and pregnancy history. It takes just a few minutes.',
      '填写安全的线上申请表，包含基本健康与妊娠史，仅需几分钟。',
    ),
  },
  {
    title: tt('Quick eligibility review', '快速资格审核'),
    description: tt(
      'Our team reviews your answers against California surrogate requirements and schedules a short call if you qualify.',
      '团队会对照加州代孕妈妈要求审核资料，符合条件会安排简短电话沟通。',
    ),
  },
  {
    title: tt('Medical and psychological screening', '医疗与心理筛查'),
    description: tt(
      'We coordinate OB/GYN records, fertility tests and a counseling session to make sure you feel ready and supported.',
      '我们协调产科记录、相关检查与咨询，确保你准备充分且被支持。',
    ),
  },
  {
    title: tt('Match with intended parents and sign your contract', '匹配意向父母并签署合同'),
    description: tt(
      'You’ll meet a family who fits your preferences and work with your own lawyer to review and sign the surrogacy agreement.',
      '你将与符合偏好的家庭见面，并在独立律师协助下审核并签署代孕协议。',
    ),
  },
  {
    title: tt('Begin your IVF cycle and pregnancy', '开始 IVF 周期与妊娠'),
    description: tt(
      'After the required approvals, the clinic directs medications, embryo transfer, and prenatal care. Yunda Surrogacy coordinates communication, scheduling, and case updates within the agreed program scope.',
      '完成所需审核后，由诊所指导用药、胚胎移植和孕期照护。Yunda Surrogacy 在约定的项目范围内协调沟通、排期和个案更新。',
    ),
  },
])

/**
 * 2026-12-24：按 GEO 提示词结果新增（EN-SU-01“怎样在加州成为代孕妈妈、去哪里申请”，EN-SU-02“2026 年加州代孕妈妈拿多少”）。
 * - quickAnswer + stepFacts：审阅说明下面的“直接答案”一节。五步的标题沿用 applicationSteps，另加“做什么”和“谁来决定”；
 * - applyChecks：申请任何一家机构之前先确认的五件事，法条部分按加州家庭法第 7961、7962 条原文写（2026-12-24 查阅）；
 * - payItems：补偿一节的分项短表，数字与 /surrogate-compensation 逐项相同。
 * 条件、金额和时长都是本站已有的事实（品牌事实底稿 F06、F21–F23、F26）。法律段落另列给律师看，见
 * seo-project/05-content/briefs/2026-12-24-geo-prompts-surrogate-pages-brief.md 第 6 节。
 */
const quickAnswer = computed(() => ({
  eyebrow: tt('Direct answer', '直接答案'),
  title: tt('How do you become a surrogate in California, and where do you apply?', '在加州怎样成为代孕妈妈？去哪里申请？'),
  answer: tt(
    'Becoming a surrogate in California with Yunda Surrogacy takes five steps: an online application, an eligibility review, medical and psychological screening, matching with intended parents and signing the agreement with your own attorney, and then the IVF cycle and pregnancy. Most journeys run about 16–18 months from application to postpartum check-ins.',
    '在加州通过 Yunda Surrogacy（孕达代孕）成为代孕妈妈分五步：线上申请、资格审核、医疗与心理筛查、与准父母匹配并在自己的律师陪同下签署协议，然后开始 IVF 周期与妊娠。从申请到产后回访通常约 16–18 个月。',
  ),
  detail: tt(
    'Yunda Surrogacy’s baseline is age 21–38, a BMI under 32, at least one full-term pregnancy with no major complications, U.S. citizenship or permanent residency, and no smoking. Age and BMI are subject to clinic review, and the IVF clinic decides medical clearance.',
    '孕达代孕的基础条件是年龄 21–38 岁、BMI 低于 32、至少一次无重大并发症的足月妊娠、美国公民或永久居民、不吸烟。年龄和 BMI 以诊所审核为准，医学上是否通过由 IVF 诊所决定。',
  ),
  columns: [tt('Step', '步骤'), tt('What happens', '做什么'), tt('Who decides', '谁来决定')],
  whereTitle: tt('Where to apply', '去哪里申请'),
  whereBody: tt(
    'You can apply to a surrogacy agency or to a fertility clinic that runs its own surrogate program. To apply with Yunda Surrogacy, a California surrogacy agency headquartered in Los Angeles, fill in the online application. It starts a private eligibility review and is not a commitment. Yunda Surrogacy works with surrogates across Southern and Northern California, including Los Angeles, Orange County, the Inland Empire, San Diego, Sacramento, San Jose and the Bay Area.',
    '可以向代孕机构申请，也可以向自己设有代孕项目的生殖诊所申请。向 Yunda Surrogacy（孕达代孕）申请，直接填写线上申请表；提交只是开始一次私密的资格评估，不代表承诺。孕达代孕是总部在洛杉矶的加州代孕机构，在南加州和北加州都招募代孕妈妈，包括洛杉矶、橙县、内陆帝国、圣迭戈、萨克拉门托、圣何塞和湾区。',
  ),
  applyCta: tt('Start the online application', '开始线上申请'),
  detailsLink: tt('See each step in detail', '查看每一步的详细说明'),
}))

// 与 applicationSteps 按顺序一一对应
const stepFacts = computed(() => [
  {
    what: tt('Share basic health and pregnancy history in the online application. Applying starts a private eligibility review and is not a commitment.', '在线上申请表里填写基本健康情况和妊娠史。提交只是开始一次私密的资格评估，不代表承诺。'),
    decides: tt('You decide whether to continue.', '由你决定是否继续。'),
  },
  {
    what: tt('The Yunda Surrogacy team reviews your answers against the baseline requirements and schedules a short call if the basics fit.', '孕达代孕团队对照基础条件审核你的资料，基本符合就安排一次简短的电话沟通。'),
    decides: tt('Yunda Surrogacy does the first review. It is not a final approval.', '孕达代孕做初步审核，这不是最终批准。'),
  },
  {
    what: tt('OB/GYN records review, medical screening and a psychological evaluation.', '产科病历审核、医学筛查和心理评估。'),
    decides: tt('The IVF clinic decides medical clearance. A licensed mental health professional does the psychological evaluation.', '医学上是否通过由 IVF 诊所决定。心理评估由持证心理健康专业人士完成。'),
  },
  {
    what: tt('You meet a family who fits your preferences. You and the intended parents each have your own independent attorney, signatures are notarized or witnessed by an equivalent method, and no embryo transfer or injectable medication for it starts until the agreement is fully signed.', '你与符合偏好的家庭见面。你和准父母各有自己的独立律师；签名经过公证或以同等方式见证；协议全部签好之前，不进行胚胎移植，也不为移植开始注射用药。'),
    decides: tt('You and the intended parents, each with your own attorney (California Family Code §7962(b)–(d)).', '你和准父母，各自在自己的律师协助下决定（加州家庭法第 7962 条 (b)(c)(d) 款）。'),
  },
  {
    what: tt('The clinic directs medication, embryo transfer and prenatal care. Compensation is paid under the written agreement through an independent escrow or trust provider.', '诊所指导用药、胚胎移植和孕期照护。补偿按书面协议，通过独立托管或信托机构发放。'),
    decides: tt('The clinic and your OB make the medical decisions. The escrow provider releases payments under the agreement.', '医疗决定由诊所和产科医生作出。托管机构按协议付款。'),
  },
])

const applyChecks = computed(() => [
  {
    title: tt('Who holds the money', '钱由谁保管'),
    body: tt(
      'California Family Code §7961 requires a non-attorney surrogacy facilitator, such as an agency, to direct clients to deposit all client funds either in an independent, bonded escrow depository maintained by a licensed, independent, bonded escrow company or in a trust account maintained by an attorney. The facilitator may not have a financial interest in the escrow company.',
      '加州家庭法第 7961 条要求，不是律师的代孕中介（例如代孕机构）必须让客户把全部客户资金存入由持牌、独立、有保证金的托管公司开设的独立托管账户，或者存入律师管理的信托账户。中介不得在这家托管公司拥有经济利益。',
    ),
  },
  {
    title: tt('Whether you get your own attorney', '你有没有自己的律师'),
    body: tt(
      // 2026-12-24 第二步：后一句取自线上的费用页（代孕妈妈律师的合同审阅费列在准父母的法律费用里），没有写金额
      'California Family Code §7962(b) requires the surrogate and the intended parents to be represented by separate independent licensed attorneys of their choosing before signing. In Yunda Surrogacy’s 2026 intended-parent cost estimate, the surrogate’s attorney contract review is a legal line in the intended parents’ budget.',
      '加州家庭法第 7962 条 (b) 款要求，签署之前代孕妈妈和准父母分别由各自选定的独立执业律师代理。在孕达代孕 2026 年的准父母费用估算里，代孕妈妈律师的合同审阅费列在准父母的法律费用里。',
    ),
  },
  {
    title: tt('Whether treatment waits for the signed agreement', '是不是签好协议才开始治疗'),
    body: tt(
      'California Family Code §7962(d) bars any embryo transfer, or injectable medication to prepare for one, until the agreement is fully signed.',
      '加州家庭法第 7962 条 (d) 款规定，协议全部签好之前，不能进行胚胎移植，也不能为移植开始注射用药。',
    ),
  },
  {
    title: tt('Whether pay is itemized in writing', '补偿有没有逐项写明'),
    body: tt(
      'Look at base compensation, benefits and support, event-dependent items and reimbursements separately. Yunda Surrogacy’s 2026 estimate lists $50,000 in base compensation plus an estimated $11,000 in benefits and support, itemized on the compensation page.',
      '把基础补偿、福利支持、视情况发生的项目和报销分开看。孕达代孕 2026 年列出的是 $50,000 基础补偿，另有预估 $11,000 的福利支持，分项见补偿页。',
    ),
  },
  {
    title: tt('Who decides medical clearance', '医学上谁说了算'),
    body: tt(
      'The IVF clinic decides medical clearance, not the agency.',
      '医学上是否通过由 IVF 诊所决定，不由机构决定。',
    ),
  },
])

const payItems = computed(() => [
  { label: tt('Monthly allowance', '月度津贴'), amount: tt('$300 per month', '每月 $300') },
  { label: tt('Embryo transfer stipend', '胚胎移植津贴'), amount: tt('$2,000 per transfer', '每次移植 $2,000') },
  { label: tt('Signing bonus', '签约奖金'), amount: '$1,000' },
  { label: tt('Injection medication stipend', '注射用药津贴'), amount: tt('$1,200 per cycle', '每个周期 $1,200') },
  { label: tt('Maternity clothing stipend', '孕期服装津贴'), amount: tt('$1,000, plus $200 for multiples', '$1,000，多胎增加 $200') },
  { label: tt('Surrogate health support', '代孕健康支持'), amount: '$1,000' },
  { label: tt('Housekeeping or cleaning stipend', '家政/清洁津贴'), amount: tt('$1,200, from week 28 of pregnancy', '$1,200，孕期第 28 周起') },
  { label: tt('Breast milk pumping, where the agreement provides for it', '泵奶（协议适用时）'), amount: tt('$300 per week', '每周 $300') },
])

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: '/become-surrogate-california',
  name: 'Become a Surrogate in California: Requirements, Pay and Support',
  description: pageDescription.value,
  about: 'Become a gestational carrier in California',
  audience: 'Potential gestational carriers / surrogate applicants',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  dateModified: '2026-12-24',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  service: {
    name: 'California Gestational Carrier Application Support',
    serviceType: 'Gestational carrier recruitment and support in California',
    areaServed: ['California', 'United States'],
    audience: 'Potential gestational carriers / surrogate applicants',
    description: 'Coordination for women who want to become gestational carriers in California, including eligibility review, surrogate requirements, compensation guidance, independent legal review, medical and psychological screening coordination, matching discussions, IVF preparation, and pregnancy updates.',
  },
  breadcrumbs: [
    { name: 'Home', url: '/' },
    { name: 'For Surrogates', url: '/surrogates' },
    { name: 'Detailed Surrogate Guides', url: '/surrogates' },
    { name: 'Become a Surrogate in California', url: '/become-surrogate-california' },
  ],
  faqs: faqs.value,
  itemList: {
    name: 'How to Apply to Become a Surrogate in California',
    items: applicationSteps.value.map((step, index) => ({
      position: index + 1,
      name: step.title,
      description: step.description,
      url: '/become-surrogate-california',
    })),
  },
}))

useHead(() => ({
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-become-surrogate-california-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))

interface CoverageCity {
  id: string
  name: string
  area: string
  cx: number
  cy: number
}

const coverageCities = computed<CoverageCity[]>(() => [
  { id: 'la', name: tt('Los Angeles', '洛杉矶'), area: tt('Southern California — Los Angeles County', '南加州 — 洛杉矶县'), cx: 85, cy: 145 },
  { id: 'oc', name: tt('Orange County', '橙县'), area: tt('Southern California — Beach Cities & OC', '南加州 — 海滨城市与橙县'), cx: 100, cy: 150 },
  { id: 'ie', name: tt('Inland Empire', '内陆帝国'), area: tt('Southern California — Riverside & San Bernardino', '南加州 — 河滨与圣贝纳迪诺'), cx: 115, cy: 130 },
  { id: 'sd', name: tt('San Diego', '圣迭戈'), area: tt('Southern California — Coastal & North County', '南加州 — 海岸与北县'), cx: 105, cy: 180 },
  { id: 'sac', name: tt('Sacramento', '萨克拉门托'), area: tt('Northern California — Capital Region', '北加州 — 首府区域'), cx: 85, cy: 80 },
  { id: 'sj', name: tt('San Jose & Bay Area', '圣何塞与湾区'), area: tt('Northern California — Silicon Valley & Bay Area', '北加州 — 硅谷与湾区'), cx: 65, cy: 95 },
])

const activeCityId = ref(coverageCities.value[0].id)
const activeCity = computed(
  () => coverageCities.value.find(city => city.id === activeCityId.value) ?? coverageCities.value[0],
)

function setActiveCity(city: CoverageCity) {
  activeCityId.value = city.id
}
// 2026-12-10 整页重做：吸顶目录与各版块的编号标签共用这份列表
const pad = (value: number) => String(value).padStart(2, '0')

// 2026-12-11：首屏下方要点条，沿用 /become-a-surrogate 的版式与措辞。
// 四项都取自本页正文：年龄、BMI、生育经历见「加州代孕妈妈基础条件」，金额见「加州代孕补偿与福利」。
const heroFacts = computed(() => [
  {
    label: tt('Age', '年龄'),
    value: tt('21–38', '21–38 岁'),
    note: tt('Years old, subject to clinic review', '以诊所审核为准'),
  },
  {
    label: 'BMI',
    value: tt('Under 32', '低于 32'),
    note: tt('Subject to clinic review', '以诊所审核为准'),
  },
  {
    label: tt('Base compensation', '基础补偿'),
    value: '$50,000',
    note: tt('2026 customer estimate, plus an estimated $11,000 benefits/support package', '2026 年客户费用说明，另有预估 $11,000 福利支持方案'),
  },
  {
    label: tt('Prior birth', '生育经历'),
    value: tt('At least one', '至少一次'),
    note: tt('Healthy, full-term baby', '健康足月分娩'),
  },
])

const heroFactsNote = computed(() =>
  tt(
    'Final amounts depend on eligibility, approved items, actual costs, and the written agreement.',
    '最终金额取决于资格、获批项目、实际费用和书面协议。',
  ),
)

const pageSections = computed(() => [
  { id: 'what-is', label: tt('What Is Surrogacy', '什么是代孕') },
  { id: 'why-yunda', label: tt('Why Yunda Surrogacy', '为什么选择我们') },
  { id: 'compensation', label: tt('Compensation', '补偿与福利') },
  { id: 'requirements', label: tt('Requirements', '要求') },
  { id: 'support', label: tt('Support', '支持系统') },
  { id: 'coverage', label: tt('Where in California', '覆盖地区') },
  { id: 'faq', label: tt('FAQ', '常见问题') },
  { id: 'apply', label: tt('How to Apply', '如何申请') },
])

const activeSection = ref(pageSections.value[0].id)

function handleScroll() {
  const offsets = pageSections.value.map((section) => {
    const element = document.getElementById(section.id)
    if (!element)
      return { id: section.id, distance: Number.POSITIVE_INFINITY }
    return { id: section.id, distance: Math.abs(element.getBoundingClientRect().top - 160) }
  })
  activeSection.value = offsets.reduce((prev, current) => (current.distance < prev.distance ? current : prev)).id
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="sl min-h-screen">
    <AppHeader />
    <BreadcrumbNav
      :items="[
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈' : 'For Surrogates' },
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈补充指南' : 'Detailed Surrogate Guides' },
        { label: locale === 'zh' ? '在加州成为代孕妈妈' : 'Become a Surrogate in California' },
      ]"
    />

    <main>
      <!-- 首屏：浅色整幅 + 拱形照片（2026-12-10 整页重做） -->
      <section class="relative overflow-hidden bg-[#faf1e0]">
        <span class="sl-rings sl-rings--light hidden -right-52 -top-40 lg:block" aria-hidden="true" />
        <div class="sl-wrap relative grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20 lg:pb-28 lg:pt-20">
          <div>
            <p class="sl-eyebrow">
              {{ tt('California surrogate guide', '加州代孕妈妈指南') }}
            </p>
            <h1 class="sl-h1 mt-6">
              {{ tt('Become a Surrogate in California: Requirements, Pay and Support', '在加州成为代孕妈妈：要求、补偿与支持') }}
            </h1>
            <p class="sl-lead mt-7 max-w-xl text-[#3c2415]/90">
              {{ tt('Becoming a surrogate in California is more than a journey — it\'s a gift of love and compassion. Many women choose this path because they want to help others build families while reaching new goals for themselves.', '在加州成为代孕妈妈不仅是一段旅程，更是一份爱与善意的礼物。许多女性选择这条路，是为了帮助他人建立家庭，也为自己实现新的目标。') }}
            </p>
            <div class="mt-9 flex flex-wrap gap-4">
              <NuxtLink :to="localePath('/be-surrogate')" class="sl-btn sl-btn--primary">
                {{ tt('Apply to Become a Surrogate', '申请成为代孕妈妈') }}
                <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
              </NuxtLink>
              <button type="button" class="sl-btn sl-btn--ghost" @click="scrollToSection('requirements')">
                {{ tt('Check Requirements', '查看要求') }}
              </button>
            </div>
            <p class="sl-body sl-rule mt-9 max-w-xl pt-7">
              {{ tt('Programs commonly review prior pregnancy and delivery history, health information, lifestyle, and support circumstances. Requirements and compensation terms vary by program and case. Yunda Surrogacy helps explain the information to prepare and coordinates next steps, while medical and legal decisions stay with the responsible professionals.', '项目通常会审核既往妊娠与分娩经历、健康资料、生活方式和支持环境。要求与补偿条款会因项目和个案而不同。Yunda Surrogacy 协助说明需要准备的资料并协调下一步，医疗和法律决定由相应专业人士负责。') }}
            </p>
          </div>
          <div class="mx-auto max-w-[430px] w-full pb-5 pr-5">
            <div class="sl-frame sl-frame--arch">
              <img
                src="/images/pages/become-surrogate-california/hero.jpg"
                :alt="tt('Yunda Surrogacy supporting a client at a California fertility clinic', 'Yunda Surrogacy（孕达代孕）在加州生殖诊所陪伴客户')"
                width="1080"
                height="1080"
                class="sl-photo aspect-[4/5]"
                loading="eager"
                decoding="async"
                fetchpriority="high"
              >
            </div>
          </div>
        </div>
      </section>

      <!-- 要点条：首屏是浅色，所以放在正常文档流里，不像 /become-a-surrogate 那样压住首屏下沿 -->
      <div class="sl-wrap pb-10 lg:pb-14">
        <div class="sl-facts">
          <div v-for="fact in heroFacts" :key="fact.label">
            <p class="sl-label">
              {{ fact.label }}
            </p>
            <p class="sl-facts__value mt-3">
              {{ fact.value }}
            </p>
            <p class="mt-3 text-[13.5px] text-[#3c2415]/75 leading-[1.6]">
              {{ fact.note }}
            </p>
          </div>
        </div>
        <p class="mt-4 px-1 text-[13px] text-[#3c2415]/65 leading-[1.6]">
          {{ heroFactsNote }}
        </p>
      </div>

      <SeoTrustNote
        :updated="tt('Last updated: December 24, 2026', '最后更新：2026年12月24日')"
        :reviewed-by="tt('Reviewed by Kayla Luo, Co-Founder & COO', 'Kayla Luo（联合创始人兼首席运营官）审阅')"
        :note="tt('This page explains California surrogate requirements, program steps, compensation questions, and coordination support. Eligibility and professional decisions are reviewed case by case. Yunda Surrogacy provides education, coordination, and case-management support and is not a law firm or medical provider.', '本页说明加州代孕妈妈要求、项目步骤、补偿问题与协调支持。资格及专业决定需要结合个案审核。Yunda Surrogacy（孕达代孕）提供教育、协调和个案管理支持，不是律师事务所或医疗机构。')"
        :sources="[
          { label: tt('Surrogate requirements', '代孕妈妈资格要求'), href: localePath('/surrogate-requirements') },
          { label: tt('Surrogate compensation', '代孕妈妈补偿'), href: localePath('/surrogate-compensation') },
          { label: tt('California protection guide', '加州代孕保护指南'), href: localePath('/surrogacy-protection-california') },
          { label: tt('ASRM carrier guidance', 'ASRM 妊娠载体指南'), href: ASRM_URL },
          { label: tt('California Family Code', '加州家庭法'), href: CA_FAMILY_CODE_URL },
        ]"
      />

      <!-- 直接答案（2026-12-24，EN-SU-01）：标题就是问题；先给结论，再给五步表（做什么、谁来决定）和去哪里申请。不进吸顶目录，下面各节的编号不变 -->
      <section id="quick-answer" class="sl-band sl-band--paper scroll-mt-36">
        <div class="sl-wrap">
          <div class="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div>
              <p class="sl-eyebrow">
                {{ quickAnswer.eyebrow }}
              </p>
              <h2 class="sl-h2 mt-5">
                {{ quickAnswer.title }}
              </h2>
            </div>
            <div class="space-y-4">
              <p class="sl-lead text-[#3c2415]/90">
                {{ quickAnswer.answer }}
              </p>
              <p class="sl-body">
                {{ quickAnswer.detail }}
              </p>
            </div>
          </div>

          <div class="sl-panel ca-panel mt-10 lg:mt-14">
            <table class="ca-table">
              <thead>
                <tr>
                  <th v-for="column in quickAnswer.columns" :key="column" scope="col">
                    {{ column }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(step, index) in applicationSteps" :key="`answer-step-${index}`">
                  <th scope="row">
                    <span class="ca-table__num">{{ index + 1 }}.</span> {{ step.title }}
                  </th>
                  <td :data-label="quickAnswer.columns[1]">
                    {{ stepFacts[index]?.what }}
                  </td>
                  <td :data-label="quickAnswer.columns[2]">
                    {{ stepFacts[index]?.decides }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="sl-rule grid mt-10 items-start gap-5 pt-8 lg:grid-cols-[0.82fr_1.18fr] lg:mt-14 lg:gap-20 lg:pt-10">
            <h3 class="sl-h3">
              {{ quickAnswer.whereTitle }}
            </h3>
            <div>
              <p class="sl-body">
                {{ quickAnswer.whereBody }}
              </p>
              <div class="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
                <NuxtLink :to="localePath('/be-surrogate')" class="sl-btn sl-btn--primary">
                  {{ quickAnswer.applyCta }}
                  <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
                </NuxtLink>
                <a href="#apply" class="sl-link" @click.prevent="scrollToSection('apply')">
                  {{ quickAnswer.detailsLink }}
                  <Icon name="radix-icons:arrow-down" class="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 导语：深色引言带 -->
      <section class="sl-band sl-band--dark">
        <div class="sl-wrap">
          <span class="block text-center text-[88px] text-[#c17c45] leading-[0.6] font-display" aria-hidden="true">“</span>
          <p class="sl-quote mx-auto mt-2 max-w-5xl text-center">
            {{ tt('As a surrogate, you open the door to someone\'s dream of parenthood. You bring hope, joy, and life into a story that might not exist without you.', '作为代孕妈妈，你为他人打开成为父母的梦想之门。你带来希望、喜悦与生命，让原本可能不存在的故事得以发生。') }}
          </p>
          <div class="sl-rule grid mt-14 gap-8 pt-12 lg:grid-cols-3 lg:mt-20 lg:gap-12 lg:pt-14">
            <p class="sl-body">
              {{ tt('At Yunda Surrogacy, we explain the program steps, coordinate communication, and help keep records and appointments organized. California cases involve independent legal counsel and medical professionals who review the applicable requirements and care plan.', '在 Yunda Surrogacy，我们说明项目步骤、协调沟通，并帮助整理记录和预约。加州个案会由独立律师和医疗专业人士审核适用要求与照护计划。') }}
            </p>
            <p class="sl-body">
              {{ tt('Our team walks beside every woman who decides to become a surrogate in California. From the first call to the moment a baby arrives, we make sure you feel valued and cared for. Many surrogates say the experience changes their lives — not only because of the financial rewards but also because of the deep emotional fulfillment that comes from helping another family grow.', '我们陪伴每一位选择在加州成为代孕妈妈的女性。从第一通电话到宝宝出生，我们确保你被珍视与关怀。许多代孕妈妈表示，这段经历改变了她们的人生——不仅因为经济回报，更因为帮助他人家庭成长带来的深层情感满足。') }}
            </p>
            <p class="sl-body">
              {{ tt('If you\'ve ever felt called to do something meaningful, this may be the moment. Becoming a surrogate lets you share your strength, kindness, and heart in a way few others can.', '如果你一直渴望做一件有意义的事，也许现在就是契机。成为代孕妈妈，让你以独特的方式分享力量、善意与真心。') }}
            </p>
          </div>
        </div>
      </section>

      <div class="relative">
        <!-- 吸顶目录 -->
        <nav class="sl-nav" :aria-label="tt('Page sections', '页面目录')">
          <div class="sl-wrap overflow-x-auto">
            <div class="sl-nav__list">
              <a
                v-for="(item, index) in pageSections"
                :key="item.id"
                :href="`#${item.id}`"
                class="sl-nav__item"
                :class="{ 'sl-nav__item--active': activeSection === item.id }"
                :aria-current="activeSection === item.id ? 'true' : undefined"
              >
                <span class="sl-nav__index">{{ pad(index + 1) }}</span>
                {{ item.label }}
              </a>
            </div>
          </div>
        </nav>

        <!-- 01 什么是代孕：左侧标题吸附，右侧两段正文，下接通栏照片 -->
        <section id="what-is" class="sl-band sl-band--cream scroll-mt-36">
          <div class="sl-wrap">
            <div class="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
              <div class="self-start lg:sticky lg:top-44">
                <p class="sl-eyebrow">
                  {{ pad(1) }} · {{ pageSections[0].label }}
                </p>
                <h2 class="sl-h2 mt-5">
                  {{ tt('What Is Surrogacy and Who Can Become a Surrogate?', '什么是代孕？谁可以成为代孕妈妈？') }}
                </h2>
              </div>
              <div>
                <article class="grid gap-5 pb-10 md:grid-cols-[96px_1fr] lg:pb-12">
                  <span class="sl-num" aria-hidden="true">{{ pad(1) }}</span>
                  <div>
                    <h3 class="sl-h3">
                      {{ tt('Understanding Gestational Surrogacy in California', '了解加州妊娠代孕') }}
                    </h3>
                    <div class="mt-4 space-y-3.5">
                      <p class="sl-body">
                        {{ tt('Surrogacy means carrying a baby for someone who cannot do it on their own. In gestational surrogacy, which is the model used in California, the surrogate carries a baby created from the intended parents’ or donors’ embryos and is not genetically related to the child.', '代孕是为无法自行怀孕的人承担孕育与分娩的过程。在加州采用的是妊娠代孕模式，代孕妈妈怀孕的胚胎来自意向父母或捐赠者，与孩子没有遗传关系。') }}
                      </p>
                      <p class="sl-body">
                        {{ tt('California is known for leading the way in gestational surrogacy. The process is well-supported by experienced fertility specialists, legal experts, and caring surrogacy agencies. This makes the entire journey smoother and safer for every surrogate.', '加州在妊娠代孕领域处于领先地位，流程由经验丰富的生育专家、法律顾问和专业机构共同支持，让每位代孕妈妈的旅程更顺畅、更安全。') }}
                      </p>
                      <p class="sl-body">
                        {{ tt('When you become a surrogate in California, the program can coordinate communication and updates across the agreed steps. Medical guidance comes from the responsible clinic and emotional-support resources depend on the program and case. The experience and timing are different for every person.', '在加州成为代孕妈妈后，项目可以在约定步骤中协调沟通与进度更新。医疗指导由相应诊所提供，情感支持资源取决于项目和个案。每个人的经历和时间安排都不同。') }}
                      </p>
                    </div>
                  </div>
                </article>
                <article class="sl-rule grid gap-5 pt-10 md:grid-cols-[96px_1fr] lg:pt-12">
                  <span class="sl-num" aria-hidden="true">{{ pad(2) }}</span>
                  <div>
                    <h3 class="sl-h3">
                      {{ tt('California Surrogacy Legal and Program Context', '加州代孕法律与项目环境') }}
                    </h3>
                    <div class="mt-4 space-y-3.5">
                      <p class="sl-body">
                        {{ tt('California has a legal framework for gestational surrogacy. The agreement, independent legal representation, parentage steps, and payment terms should be reviewed for the individual case. Yunda Surrogacy can coordinate information and communication, while an independent attorney explains rights and legal obligations.', '加州有适用于妊娠代孕的法律框架。协议、独立法律代表、亲权步骤和付款条款都应结合个案审核。Yunda Surrogacy 可以协调资料与沟通，独立律师负责解释权利和法律义务。') }}
                      </p>
                      <p class="sl-body">
                        {{ tt('Clinic access, professional availability, travel, and support resources vary by case. Ask the relevant clinic and professionals which services, requirements, and costs apply to your journey.', '诊所资源、专业方可用性、出行和支持资源会因个案而不同。应向相关诊所和专业人士确认你的旅程适用哪些服务、要求与费用。') }}
                      </p>
                      <p class="sl-body">
                        {{ tt('For many women, becoming a surrogate in California means joining a warm, supportive network — one that values compassion, respect, and trust. You\'re not just helping others have a child; you\'re becoming part of a community that celebrates the beauty of giving life.', '对许多女性来说，在加州成为代孕妈妈意味着加入一个温暖、互相支持的群体——这里重视善意、尊重与信任。你不仅是在帮助他人拥有孩子，更是在加入一个珍视生命与奉献的社区。') }}
                      </p>
                    </div>
                  </div>
                </article>
                <p v-if="isZh" class="sl-body mt-8 md:pl-[116px]">
                  如果您是准父母，想了解加州代孕，请看<NuxtLink :to="localePath('/california-surrogacy-consultation')" class="text-[var(--sl-maple-deep)] font-semibold underline underline-offset-4">加州代孕咨询</NuxtLink>。
                </p>
              </div>
            </div>
            <img
              src="/images/pages/become-surrogate-california/yunda-community-event-1920.jpg"
              srcset="/images/pages/become-surrogate-california/yunda-community-event-960.jpg 960w, /images/pages/become-surrogate-california/yunda-community-event-1920.jpg 1920w"
              sizes="(min-width: 1240px) 1160px, calc(100vw - 48px)"
              :alt="tt('Yunda Surrogacy community event', 'Yunda Surrogacy 社群活动')"
              width="1920"
              height="1080"
              class="sl-photo mt-14 aspect-[16/9] lg:mt-20"
              loading="lazy"
              decoding="async"
            >
          </div>
        </section>

        <!-- 02 为什么选择 Yunda Surrogacy：居中标题 + 三栏竖线分隔 + 深色行动条 -->
        <section id="why-yunda" class="sl-band sl-band--paper scroll-mt-36">
          <div class="sl-wrap">
            <div class="mx-auto max-w-3xl text-center">
              <p class="sl-eyebrow">
                {{ pad(2) }} · {{ pageSections[1].label }}
              </p>
              <h2 class="sl-h2 mt-5">
                {{ tt('Why Become a Surrogate with Yunda Surrogacy', '为什么选择 Yunda Surrogacy 成为代孕妈妈') }}
              </h2>
              <p class="sl-lead mt-6 text-[#3c2415]/85">
                {{ tt('Choosing to become a surrogate in California is a big decision — one that deserves care, trust, and the right support system. At Yunda Surrogacy, we believe every surrogate should feel respected, valued, and empowered throughout her journey.', '在加州成为代孕妈妈是一项重要决定，值得被认真对待、被信任并获得合适的支持体系。Yunda Surrogacy 相信每位代孕妈妈在旅程中都应被尊重、被认可并充满力量。') }}
              </p>
            </div>
            <div class="grid mt-14 gap-y-12 lg:grid-cols-3 lg:mt-20">
              <article class="lg:pr-10">
                <span class="h-14 w-14 inline-flex items-center justify-center border border-[#c17c45] rounded-full text-[#a8652f]">
                  <Icon name="radix-icons:star" class="h-6 w-6" />
                </span>
                <h3 class="sl-h3 mt-6">
                  {{ tt('Emotional Rewards and Fair Surrogate Pay', '情感回报与公平补偿') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p class="sl-body">
                    {{ tt('Alongside emotional fulfillment, surrogate pay in California reflects the time, risk and commitment you invest. Surrogacy changes lives — not just for the families you help but also for you as a surrogate. Many women say it\'s one of the most fulfilling things they\'ve ever done.', '除了情感满足，加州代孕补偿也体现了你投入的时间、风险与承诺。代孕会改变人生——不仅是你帮助的家庭，也包括你自己。许多女性说，这是她们做过最有意义的事情之一。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('Alongside emotional fulfillment, surrogacy offers strong financial benefits. In California, surrogates receive compensation that reflects their commitment, time, and dedication.', '在情感满足之外，代孕也提供稳健的经济回报。在加州，代孕妈妈的补偿与她们的投入、时间和付出相匹配。') }}
                  </p>
                </div>
              </article>
              <article class="lg:border-l lg:border-[#3c2415]/16 lg:px-10">
                <span class="h-14 w-14 inline-flex items-center justify-center border border-[#c17c45] rounded-full text-[#a8652f]">
                  <Icon name="radix-icons:person" class="h-6 w-6" />
                </span>
                <h3 class="sl-h3 mt-6">
                  {{ tt('A Supportive and Ethical Agency', '值得信赖且合规的机构') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p class="sl-body">
                    {{ tt('Not every agency treats surrogates the same way. At Yunda Surrogacy, our focus is always on your well-being. We follow strict ethical standards to ensure fairness, safety, and open communication.', '并非所有机构都以同样方式对待代孕妈妈。Yunda Surrogacy 始终把你的福祉放在首位，并遵循严格的伦理标准，确保公平、安全与坦诚沟通。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('You\'ll never feel like "just a number." You\'ll have a dedicated coordinator who knows your name, understands your needs, and keeps in touch with you every week.', '你不会被当成“编号”。你将拥有专属协调员，了解你的需求，并每周保持联系。') }}
                  </p>
                </div>
              </article>
              <article class="lg:border-l lg:border-[#3c2415]/16 lg:pl-10">
                <span class="h-14 w-14 inline-flex items-center justify-center border border-[#c17c45] rounded-full text-[#a8652f]">
                  <Icon name="radix-icons:heart" class="h-6 w-6" />
                </span>
                <h3 class="sl-h3 mt-6">
                  {{ tt('A Journey Filled with Meaning', '一段充满意义的旅程') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p class="sl-body">
                    {{ tt('Being a surrogate is about more than carrying a child — it\'s about carrying hope, love, and courage. Every pregnancy is a promise fulfilled for someone who has been waiting for years.', '成为代孕妈妈不仅是孕育生命，更是传递希望、爱与勇气。每一次妊娠，都是为等待多年的家庭实现承诺。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('Our team takes care of every detail so you can focus on what you do best — creating life. From your first call to the moment of delivery, we guide you with compassion, honesty, and expertise.', '我们处理所有细节，让你专注于最重要的事情——孕育生命。从第一通电话到分娩那一刻，我们以关怀、真诚与专业陪伴你。') }}
                  </p>
                </div>
              </article>
            </div>
            <div class="sl-panel-dark sl-on-dark grid mt-16 items-center gap-8 p-9 lg:grid-cols-[1fr_auto] lg:mt-20 lg:gap-14 lg:p-14">
              <div>
                <h3 class="sl-h2">
                  {{ tt('Ready to do something extraordinary?', '准备好做一件非凡的事吗？') }}
                </h3>
                <p class="sl-body mt-4 max-w-2xl">
                  {{ tt('Join Yunda Surrogacy and become a surrogate in California — where your kindness changes lives, and your courage inspires new beginnings.', '加入 Yunda Surrogacy，在加州成为代孕妈妈——你的善意改变生命，你的勇气开启新篇章。') }}
                </p>
              </div>
              <NuxtLink :to="localePath('/be-surrogate')" class="sl-btn sl-btn--primary justify-self-start">
                {{ tt('Start Your Journey', '开启旅程') }}
                <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
              </NuxtLink>
            </div>
          </div>
        </section>

        <!-- 三个要点：深色带，大字三栏 -->
        <section id="stats-section" class="sl-band sl-band--dark">
          <div class="sl-wrap">
            <div class="grid items-end gap-8 lg:grid-cols-2 lg:gap-20">
              <h2 class="sl-h2">
                {{ tt('Why California Surrogates Choose Yunda Surrogacy', '为什么加州代孕妈妈选择 Yunda Surrogacy') }}
              </h2>
              <p class="sl-body">
                {{ tt('Review the California program steps, requirements, and compensation terms before deciding whether to apply.', '决定是否申请前，先了解加州项目步骤、要求与补偿条款。') }}
              </p>
            </div>
            <div class="sl-rule grid mt-14 md:grid-cols-3">
              <div class="py-10 md:pr-10">
                <h3 class="sl-label">
                  {{ tt('Compensation Terms', '补偿条款') }}
                </h3>
                <div class="mt-5 text-[42px] font-semibold leading-none font-display lg:text-[56px]">
                  {{ tt('Case-specific', '按个案确定') }}
                </div>
                <p class="sl-body mt-5">
                  {{ tt('Review base compensation, benefits, reimbursements, and triggers in the written agreement', '在书面协议中确认基础补偿、福利、报销与触发条件') }}
                </p>
              </div>
              <div class="border-t border-[#faf1e0]/18 py-10 md:border-l md:border-t-0 md:px-10">
                <h3 class="sl-label">
                  {{ tt('Program Scope', '项目范围') }}
                </h3>
                <div class="mt-5 text-[42px] font-semibold leading-none font-display lg:text-[56px]">
                  {{ tt('Written', '书面') }}
                </div>
                <p class="sl-body mt-5">
                  {{ tt('Confirm which coordination, communication, and handoffs are included', '确认包含哪些协调、沟通与专业方衔接') }}
                </p>
              </div>
              <div class="border-t border-[#faf1e0]/18 py-10 md:border-l md:border-t-0 md:pl-10">
                <h3 class="sl-label">
                  {{ tt('Journey Factors', '旅程因素') }}
                </h3>
                <div class="mt-5 text-[42px] font-semibold leading-none font-display lg:text-[56px]">
                  {{ tt('Individual', '个案') }}
                </div>
                <p class="sl-body mt-5">
                  {{ tt('Screening, matching, timing, and outcomes depend on the individual case', '筛查、匹配、时间与结果取决于具体个案') }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- 03 补偿与福利：左侧两段正文，右侧竖幅照片 -->
        <section id="compensation" class="sl-band sl-band--cream scroll-mt-36">
          <div class="sl-wrap">
            <div class="grid items-end gap-8 lg:grid-cols-2 lg:gap-20">
              <div>
                <p class="sl-eyebrow">
                  {{ pad(3) }} · {{ pageSections[2].label }}
                </p>
                <h2 class="sl-h2 mt-5">
                  {{ tt('Surrogate Compensation and Benefits in California', '加州代孕补偿与福利') }}
                </h2>
              </div>
              <div class="space-y-3.5">
                <!-- 2026-12-10：按映射方案决定 10 补上报酬数字，数字以 /surrogacy-cost 为准。2026-12-24：金额提到本节第一句，并写明是谁的数字（EN-SU-02） -->
                <p class="sl-lead text-[#3c2415]/90">
                  {{ tt('Yunda Surrogacy’s 2026 estimate lists $50,000 in base compensation plus an estimated $11,000 in benefits and support for qualified surrogates. Final amounts depend on eligibility, approved items, actual costs, and the written agreement.', 'Yunda Surrogacy（孕达代孕）2026 年为符合条件的代孕妈妈列出的是 $50,000 基础补偿，另有预估 $11,000 的福利支持。最终金额取决于资格、获批项目、实际费用和书面协议。') }}
                </p>
                <p class="sl-body">
                  {{ tt('Surrogate compensation in California should be reviewed as a written package of base compensation, allowances, reimbursements, and case-dependent items. Payment timing and conditions depend on the agreement and the escrow arrangements used for the case.', '加州代孕妈妈补偿应作为由基础补偿、补贴、报销和个案项目组成的书面方案审核。付款时间和条件取决于协议及个案采用的托管安排。') }}
                </p>
                <p class="sl-body">
                  {{ tt('At Yunda Surrogacy, we make sure every woman understands what her dedication and care are truly worth. California’s legal and medical environment allows us to offer compensation packages that recognize your time, effort, and heart. You can feel confident knowing your work is honored with fairness and respect from the very start.', '在 Yunda Surrogacy，我们确保每位女性都清楚自己的付出与关怀真正价值。加州完善的法律与医疗环境让我们能够提供认可你时间、努力与爱心的补偿方案，让你从一开始就感到公平与尊重。') }}
                </p>
              </div>
            </div>

            <!-- 分项短表（2026-12-24，EN-SU-02）：数字与 /surrogate-compensation 逐项相同；按决定 10 本页只保留一小节，完整说明在补偿页 -->
            <div class="sl-panel mt-12 p-7 lg:mt-16 lg:p-10">
              <h3 class="sl-label">
                {{ tt('Support items listed in the 2026 estimate', '2026 年预估列出的支持项目') }}
              </h3>
              <dl class="ca-pay mt-5">
                <div v-for="item in payItems" :key="item.label" class="ca-pay__item">
                  <dt>{{ item.label }}</dt>
                  <dd>{{ item.amount }}</dd>
                </div>
              </dl>
              <p class="mt-6 text-[13px] text-[#3c2415]/70 leading-[1.7]">
                {{ tt('These are estimates for review, not a universal rate or a guaranteed offer. The written agreement sets the final items and amounts.', '以上是供审核参考的预估，不是普遍标准，也不是保证报价。最终项目和金额以书面协议为准。') }}
              </p>
            </div>

            <div class="sl-rule grid mt-14 items-start gap-12 pt-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20 lg:pt-16">
              <div>
                <article class="pb-10">
                  <h3 class="sl-h3">
                    {{ tt('How Surrogate Compensation and Pay Work in California', '加州代孕补偿如何发放') }}
                  </h3>
                  <div class="mt-4 space-y-3.5">
                    <p class="sl-body">
                      {{ tt('In California, surrogate compensation is designed to reflect both your commitment and your comfort. A compensation package combines base pay with allowances for health care, maternity needs, travel, and more, as set out in the written agreement.', '在加州，代孕补偿旨在体现你的投入并保障你的舒适度。补偿方案由基础补偿和医疗、孕期需求、出行等补贴组成，具体以书面协议为准。') }}
                    </p>
                    <p class="sl-body">
                      {{ tt('While each journey is unique, most surrogates earn a range that reflects California\'s leadership in fair and ethical compensation. The total depends on experience, location, personal circumstances and the written agreement.', '虽然每段旅程都不同，大多数代孕妈妈的补偿区间体现了加州在公平合规方面的领先地位。总补偿取决于经验、地区、个人情况和书面协议。') }}
                    </p>
                    <p class="sl-body">
                      {{ tt('When escrow is used, the written agreement and escrow provider’s process should explain how approved payments and reimbursements are documented and released. Yunda Surrogacy can help coordinate the related information but does not replace the escrow provider or independent legal counsel.', '如果个案使用托管，书面协议和托管机构流程应说明获批付款与报销如何记录和发放。Yunda Surrogacy 可以协助协调相关资料，但不替代托管机构或独立法律顾问。') }}
                    </p>
                  </div>
                </article>
                <article class="sl-rule pt-10">
                  <h3 class="sl-h3">
                    {{ tt('Benefits Beyond Surrogate Pay', '超越补偿的福利') }}
                  </h3>
                  <div class="mt-4 space-y-3.5">
                    <p class="sl-body">
                      {{ tt('A California surrogacy plan may involve fertility, obstetric, mental-health, legal, and escrow professionals. The responsible providers explain their services, requirements, availability, and costs for the individual case.', '加州代孕计划可能涉及生殖、产科、心理健康、法律和托管专业人士。相应服务方会结合个案说明服务、要求、可用性和费用。') }}
                    </p>
                    <p class="sl-body">
                      {{ tt('Yunda Surrogacy can coordinate agreed check-ins, scheduling updates, and communication with the relevant parties. The frequency and channel of updates depend on the program scope and individual case.', 'Yunda Surrogacy 可以协调约定的跟进、排期更新以及与相关方的沟通。更新频率和沟通渠道取决于项目范围与个案情况。') }}
                    </p>
                    <p class="sl-body">
                      {{ tt('You\'ll also join a network of strong women across California who share the same purpose: helping families grow. Many of them stay connected long after their surrogacy experience.', '你还将加入遍布加州的代孕妈妈支持网络，大家共同的目标是帮助家庭成长。许多人在旅程结束后仍保持联系。') }}
                    </p>
                  </div>
                </article>
                <!-- 按映射方案决定 10，与补偿页互链 -->
                <NuxtLink :to="localePath('/surrogate-compensation')" class="sl-link mt-10">
                  {{ tt('See the full surrogate compensation guide', '查看完整的代孕妈妈补偿指南') }}
                  <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
                </NuxtLink>
              </div>
              <div class="mr-5 lg:sticky lg:top-44">
                <div class="sl-frame">
                  <img
                    src="/images/pages/become-surrogate-california/community-1.jpg"
                    :alt="tt('Surrogacy community conference in California', '加州代孕社区会议现场')"
                    width="1600"
                    height="1200"
                    class="sl-photo aspect-[4/3] lg:aspect-[4/5]"
                    loading="lazy"
                    decoding="async"
                  >
                </div>
              </div>
            </div>

            <article class="mt-16 rounded-[28px] bg-[#dfe6e2] p-8 lg:mt-24 lg:p-14">
              <h3 class="sl-h3">
                {{ tt('California surrogacy program context', '加州代孕项目环境') }}
              </h3>
              <div class="grid mt-5 gap-x-14 gap-y-3.5 md:grid-cols-2">
                <div class="space-y-3.5">
                  <p class="sl-body">
                    {{ tt('California family law includes provisions relevant to gestational surrogacy. The applicable legal process and protections depend on the agreement, the parties, and current law, so independent counsel should review the case.', '加州家庭法包含与妊娠代孕相关的规定。适用的法律流程与保护取决于协议、相关方和现行法律，应由独立律师审核个案。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('Parentage steps may include a pre-birth order or other documents, depending on the case. Your attorney should explain the required filings, timing, and limits before any commitment.', '亲权步骤可能包括产前裁定或其他文件，具体取决于个案。你的律师应在作出承诺前解释所需申请、时间和适用边界。') }}
                  </p>
                </div>
                <div class="space-y-3.5">
                  <p class="sl-body">
                    {{ tt('Local support, clinic access, travel, communication, and community resources can differ by location. Discuss practical needs and available resources with the program and relevant professionals.', '当地支持、诊所可达性、出行、沟通和社区资源会因地区而不同。应与项目和相关专业人士讨论实际需求与可用资源。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('Medical, mental-health, legal, and payment resources should be assessed for the individual case. The program can help coordinate questions and handoffs without predicting a medical, legal, pregnancy, or payment outcome.', '医疗、心理健康、法律和付款资源都应结合个案评估。项目可以协助整理问题和衔接专业方，但不能预判医疗、法律、妊娠或付款结果。') }}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <!-- 04 要求：左侧深色清单面板，右侧两段分隔线正文 -->
        <section id="requirements" class="sl-band sl-band--paper scroll-mt-36">
          <div class="sl-wrap">
            <div class="max-w-4xl">
              <p class="sl-eyebrow">
                {{ pad(4) }} · {{ pageSections[3].label }}
              </p>
              <h2 class="sl-h2 mt-5">
                {{ tt('Surrogate Requirements: Who Qualifies to Become a Surrogate in California', '代孕要求：谁符合在加州成为代孕妈妈的条件') }}
              </h2>
              <p class="sl-body mt-6">
                {{ tt('Becoming a surrogate in California is a special calling — one that takes love, strength, and a deep sense of purpose. California welcomes women who want to help others grow their families while building something meaningful for themselves.', '在加州成为代孕妈妈是一种特别的召唤，需要爱、力量与明确的目标感。加州欢迎那些希望帮助他人家庭成长、同时为自己创造意义的女性。') }}
              </p>
              <p class="sl-body mt-3.5">
                {{ tt('We welcome surrogates from across Southern California and Northern California, including Los Angeles, Orange County, and surrounding areas. If you are searching for a “surrogate mother near me in California” opportunity, share your location and current availability so the team can review whether the program currently serves your area. Location alone does not determine eligibility, intended-parent fit, or timing, and an inquiry does not guarantee a nearby candidate, a match, pregnancy, or a legal or medical outcome.', '我们欢迎来自南加州与北加州的代孕妈妈，包括洛杉矶、橙县及周边地区。如果你正在寻找“加州附近成为代孕妈妈”的机会，可以提供所在地区和当前时间安排，让团队了解项目目前是否覆盖你的地区。地区本身不能决定资格、意向父母匹配或时间安排，提交咨询也不代表一定有附近候选人、匹配、妊娠或法律、医疗结果。') }}
              </p>
              <!-- 2026-12-10：与要求页互链 -->
              <NuxtLink :to="localePath('/surrogate-requirements')" class="sl-link mt-6">
                {{ tt('See the full surrogate requirements', '查看完整的代孕妈妈要求') }}
                <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
              </NuxtLink>
            </div>
            <div class="grid mt-12 items-start gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
              <article class="sl-panel-dark sl-on-dark p-8 lg:p-11">
                <h3 class="sl-h3">
                  {{ tt('Basic Qualifications for Surrogates in California', '加州代孕妈妈基础条件') }}
                </h3>
                <ul class="mt-6 list-none p-0 space-y-3.5">
                  <li class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ tt('Age 21–38, subject to clinic review', '年龄 21–38 岁，以诊所审核为准') }}</span>
                  </li>
                  <li class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ tt('BMI under 32, subject to clinic review', 'BMI 低于 32，以诊所审核为准') }}</span>
                  </li>
                  <li class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ tt('U.S. citizens or permanent residents', '美国公民或永久居民') }}</span>
                  </li>
                  <li class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ tt('Have given birth to at least one healthy, full-term baby', '至少有一次健康足月分娩经历') }}</span>
                  </li>
                  <li class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ tt('Living a healthy lifestyle — no smoking, no drug use', '健康生活方式——不吸烟、不使用毒品') }}</span>
                  </li>
                  <li class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ tt('Free from major medical or psychological conditions', '无重大身心健康问题') }}</span>
                  </li>
                  <li class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ tt('Supported by family or a stable home environment', '家庭支持或稳定的居住环境') }}</span>
                  </li>
                </ul>
                <NuxtLink :to="localePath('/be-surrogate')" class="sl-btn sl-btn--primary mt-9">
                  {{ tt('Apply to Become a Surrogate', '申请成为代孕妈妈') }}
                  <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
                </NuxtLink>
              </article>
              <div>
                <article class="pb-10">
                  <h3 class="sl-h3">
                    {{ tt('Health and Emotional Screening', '健康与心理筛查') }}
                  </h3>
                  <div class="mt-4 space-y-3.5">
                    <p class="sl-body">
                      {{ tt('The clinic and other qualified professionals determine which health evaluations are required before a journey begins. These may include physical exams, OB/GYN records review, and additional tests based on the case.', '诊所和其他合格专业人士会确定旅程开始前需要哪些健康评估，可能包括体检、产科记录审核和根据个案安排的额外检查。') }}
                    </p>
                    <p class="sl-body">
                      {{ tt('Emotional-readiness discussions may be part of the program or clinic review. Ask which qualified professional conducts the discussion, what it covers, and how related information is used.', '心理准备沟通可能属于项目或诊所审核的一部分。应询问由哪位合格专业人士进行、涵盖哪些内容，以及相关资料如何使用。') }}
                    </p>
                  </div>
                </article>
                <article class="sl-rule py-10">
                  <h3 class="sl-h3">
                    {{ tt('Legal and Financial Security for California Surrogates', '加州代孕妈妈的法律与财务保障') }}
                  </h3>
                  <div class="mt-4 space-y-3.5">
                    <p class="sl-body">
                      {{ tt('A California surrogacy agreement should set out the parties’ responsibilities, payment terms, reimbursements, and other case-specific conditions. Independent legal counsel should review the agreement and explain the available protections and limits.', '加州代孕协议应载明相关方责任、付款条款、报销及其他个案条件。独立法律顾问应审核协议，并解释适用的保护与边界。') }}
                    </p>
                    <p class="sl-body">
                      {{ tt('Before you start your journey, ask how independent legal representation is arranged, who pays the legal fee, and which agreement terms your attorney will review. Your attorney should explain your rights and obligations.', '开始旅程前，应确认独立法律代表如何安排、律师费用由谁承担，以及律师会审核哪些协议条款。律师应解释你的权利与义务。') }}
                    </p>
                  </div>
                </article>
                <article class="sl-rule pt-10">
                  <h3 class="sl-h3">
                    {{ tt('Why California Surrogates Stand Out', '加州代孕妈妈为何与众不同') }}
                  </h3>
                  <div class="mt-4 space-y-3.5">
                    <p class="sl-body">
                      {{ tt('California surrogates are known for their compassion, strength, and professionalism. Many women here have been through the process more than once — not for money, but because they loved helping others so much the first time.', '加州代孕妈妈以善良、坚韧与专业著称。许多女性会多次参与，不是为了金钱，而是因为第一次帮助他人的体验太美好。') }}
                    </p>
                    <p class="sl-body">
                      {{ tt('The state\'s surrogacy community is also incredibly connected. You\'ll find online and local support groups where women share experiences, celebrate milestones, and help new surrogates feel welcome.', '加州的代孕社区联系紧密。你会找到线上与线下的支持小组，大家分享经验、庆祝里程碑，并帮助新代孕妈妈融入。') }}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <!-- 05 支持系统：三张白卡 + 错位描边照片配「Yunda 的不同之处」 -->
        <section id="support" class="sl-band sl-band--sand scroll-mt-36">
          <div class="sl-wrap">
            <div class="grid items-end gap-8 lg:grid-cols-2 lg:gap-20">
              <div>
                <p class="sl-eyebrow">
                  {{ pad(5) }} · {{ pageSections[4].label }}
                </p>
                <h2 class="sl-h2 mt-5">
                  {{ tt('Your Support System: Legal, Medical, and Emotional Care', '你的支持系统：法律、医疗与情感关怀') }}
                </h2>
              </div>
              <p class="sl-body">
                {{ tt('When you become a surrogate in California, you deserve to feel safe, supported, and valued at every step. Yunda Surrogacy was built around one simple promise — to take care of our surrogates like family.', '在加州成为代孕妈妈，你理应在每一步都感到安全、被支持、被珍视。Yunda Surrogacy 的核心承诺很简单——像家人一样照顾每位代孕妈妈。') }}
              </p>
            </div>
            <div class="grid mt-14 items-start gap-6 lg:grid-cols-3">
              <article class="sl-panel p-8 lg:p-9">
                <span class="h-14 w-14 inline-flex items-center justify-center rounded-full bg-[#2a1a10] text-[#e3b287]">
                  <Icon name="radix-icons:lock-closed" class="h-6 w-6" />
                </span>
                <h3 class="sl-h3 mt-6">
                  {{ tt('Legal Protection You Can Count On in California', '加州可靠的法律保障') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p class="sl-body">
                    {{ tt('California law includes a framework for gestational surrogacy. Each surrogate should have independent legal counsel to review the agreement, explain rights and obligations, and clarify who pays legal fees under the case terms.', '加州法律包含妊娠代孕相关框架。每位代孕妈妈都应由独立法律顾问审核协议、解释权利义务，并根据个案条款确认法律费用由谁承担。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('California\'s surrogacy laws allow for pre-birth orders, meaning legal parentage is established before the baby is born. This gives both you and the intended parents full clarity and protection.', '加州允许产前亲权裁定，这意味着宝宝出生前法律亲权已确定，让你和意向父母都清晰安心。') }}
                  </p>
                </div>
              </article>
              <article class="sl-panel p-8 lg:p-9">
                <span class="h-14 w-14 inline-flex items-center justify-center rounded-full bg-[#2a1a10] text-[#e3b287]">
                  <Icon name="radix-icons:plus-circled" class="h-6 w-6" />
                </span>
                <h3 class="sl-h3 mt-6">
                  {{ tt('Medical care from the responsible clinic and providers', '由相应诊所与专业方提供医疗照护') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p class="sl-body">
                    {{ tt('California has some of the world\'s most advanced fertility and maternity care. As a gestational surrogate, you\'ll receive personalized medical attention from top fertility doctors and OB/GYNs.', '加州拥有全球领先的生殖与产科医疗资源。作为妊娠代孕妈妈，你将获得顶级生殖医生与产科医生的个性化照护。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('Every medical appointment, procedure, and test is carefully coordinated by your case manager, so you never have to navigate it alone.', '每一次就诊、检查与流程都会由专属协调员精心安排，你无需独自应对。') }}
                  </p>
                </div>
              </article>
              <article class="sl-panel p-8 lg:p-9">
                <span class="h-14 w-14 inline-flex items-center justify-center rounded-full bg-[#2a1a10] text-[#e3b287]">
                  <Icon name="radix-icons:heart" class="h-6 w-6" />
                </span>
                <h3 class="sl-h3 mt-6">
                  {{ tt('Emotional Care and Community Connection', '情感关怀与社群连接') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p class="sl-body">
                    {{ tt('The surrogacy journey is emotional — filled with joy, hope, and sometimes a few nerves. That\'s why emotional support is just as important as medical care.', '代孕旅程充满情感——有喜悦、有希望，也难免紧张。这就是为什么情感支持与医疗照护同样重要。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('Emotional-support resources and peer programs depend on the program and individual case. Ask which providers are available, when support begins, and how to contact them.', '情感支持资源和同伴项目取决于项目与个案。应询问有哪些服务方、何时开始以及如何联系。') }}
                  </p>
                </div>
              </article>
            </div>

            <div class="grid mt-16 items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:mt-24 lg:gap-20">
              <div class="sl-frame sl-frame--left ml-5">
                <img
                  src="/images/pages/become-surrogate-california/community-2.jpg"
                  :alt="tt('Surrogacy organizations at a California community event', '加州代孕社区活动中的相关机构')"
                  width="1440"
                  height="1080"
                  class="sl-photo aspect-[4/3]"
                  loading="lazy"
                  decoding="async"
                >
              </div>
              <article>
                <h3 class="sl-h2">
                  {{ tt('The Yunda Surrogacy Difference', 'Yunda Surrogacy 的不同之处') }}
                </h3>
                <div class="mt-5 space-y-3.5">
                  <p class="sl-body">
                    {{ tt('At Yunda Surrogacy, we combine California\'s strong legal foundation with our own personal approach. We listen. We care. We stay by your side from the first call to the last hug. Our mission is to make sure every surrogate feels protected, appreciated, and proud of her journey.', '在 Yunda Surrogacy，我们将加州坚实的法律基础与贴心服务结合。我们倾听、关心，并从第一通电话到最后的拥抱全程陪伴。我们的使命是让每位代孕妈妈都感到被保护、被肯定并为旅程自豪。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('Surrogacy in California works so well because it\'s built on trust — between the surrogate, the agency, the medical team, and the intended parents. Yunda Surrogacy keeps that trust strong by offering clear communication, transparent compensation, and heartfelt gratitude for everything you do.', '加州代孕之所以顺利，是因为建立在代孕妈妈、机构、医疗团队与意向父母之间的信任之上。Yunda Surrogacy 通过清晰沟通、透明补偿以及真诚感谢来维系这份信任。') }}
                  </p>
                  <p class="sl-body">
                    {{ tt('Becoming a surrogate in California isn\'t just about helping others — it\'s about being part of something bigger, something beautiful. With Yunda Surrogacy, you\'ll always have a strong support system, every step of the way.', '在加州成为代孕妈妈不仅是帮助他人，更是参与一件更伟大、更美好的事情。有 Yunda Surrogacy 陪伴，你在每一步都拥有强大的支持系统。') }}
                  </p>
                </div>
                <div class="sl-rule mt-8 pt-7">
                  <h4 class="sl-label">
                    {{ tt('Our Promise to You:', '我们的承诺：') }}
                  </h4>
                  <ul class="grid mt-4 list-none gap-x-8 gap-y-3 p-0 sm:grid-cols-2">
                    <li class="sl-check">
                      <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                      <span>{{ tt('Personalized care and attention', '个性化关怀与关注') }}</span>
                    </li>
                    <li class="sl-check">
                      <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                      <span>{{ tt('Agreed communication channels and update schedule', '约定的沟通渠道与更新频率') }}</span>
                    </li>
                    <li class="sl-check">
                      <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                      <span>{{ tt('Transparent and fair compensation', '透明且公平的补偿') }}</span>
                    </li>
                    <li class="sl-check">
                      <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                      <span>{{ tt('Independent legal review and case-specific terms', '独立法律审阅与个案条款') }}</span>
                    </li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <!-- 06 覆盖地区：深色版块 + 互动地图 -->
        <section id="coverage" class="sl-band sl-band--dark scroll-mt-36">
          <div class="sl-wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p class="sl-eyebrow">
                {{ pad(6) }} · {{ tt('California coverage', '加州覆盖范围') }}
              </p>
              <h2 class="sl-h2 mt-5">
                {{ tt('Where in California You Can Be a Surrogate', '在加州哪些地区可以成为代孕妈妈') }}
              </h2>
              <p class="sl-body mt-6">
                {{ tt('Yunda Surrogacy works with surrogates across Southern California and Northern California. Many of our surrogates live in Los Angeles, Orange County, Inland Empire, San Diego, Sacramento, San Jose and nearby cities.', 'Yunda Surrogacy（孕达代孕）在南加州和北加州均招募代孕妈妈。我们的代孕妈妈分布在洛杉矶、橙县、内陆帝国、圣迭戈、萨克拉门托、圣何塞及周边城市。') }}
              </p>
              <p class="sl-body mt-3.5">
                {{ tt('You don’t need to live next to a fertility clinic. As long as you live in California and can travel for key appointments, our team will coordinate local monitoring, travel arrangements and reimbursements.', '你无需居住在生殖诊所附近。只要在加州并可配合关键就诊出行，我们会协调本地监测、出行安排与费用报销。') }}
              </p>
              <!-- 与南加州页 /become-a-surrogate 互链 -->
              <div class="sl-rule mt-9 pt-7">
                <p class="sl-body">
                  {{ tt('Live in Southern California?', '住在南加州？') }}
                </p>
                <NuxtLink :to="localePath('/become-a-surrogate')" class="sl-link mt-3">
                  {{ tt('See the local guide: Become a Surrogate in Southern California', '查看本地指南：成为南加州代孕妈妈') }}
                  <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
                </NuxtLink>
              </div>
            </div>
            <div class="border border-[#faf1e0]/16 rounded-[28px] bg-[#33200f] p-7 lg:p-10">
              <div class="flex items-center gap-3">
                <span class="h-11 w-11 inline-flex shrink-0 items-center justify-center border border-[#e3b287] rounded-full text-sm text-[#e3b287] font-bold">
                  CA
                </span>
                <span class="sl-label">{{ tt('Interactive coverage map', '互动覆盖地图') }}</span>
              </div>
              <div class="mt-6 flex flex-wrap gap-2.5">
                <button
                  v-for="city in coverageCities"
                  :key="city.id"
                  type="button"
                  class="coverage-chip"
                  :class="{ 'coverage-chip--active': activeCity?.id === city.id }"
                  @mouseenter="setActiveCity(city)"
                  @focus="setActiveCity(city)"
                  @click="setActiveCity(city)"
                >
                  {{ city.name }}
                </button>
              </div>
              <div class="relative mt-6 overflow-hidden rounded-[20px] bg-[#2a1a10] px-6 pb-30 pt-6">
                <svg
                  class="h-60 w-full text-[#faf1e0] opacity-80"
                  viewBox="0 0 200 220"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path d="M50 25l90 20-10 35 20 80-40 30-30-10-25 15-30-40 10-60-20-40z" stroke-width="2" />
                  <g v-for="city in coverageCities" :key="`dot-${city.id}`">
                    <circle
                      :cx="city.cx"
                      :cy="city.cy"
                      r="6"
                      class="map-dot"
                      :class="{ 'map-dot--active': activeCity?.id === city.id }"
                      @mouseenter="setActiveCity(city)"
                    />
                  </g>
                </svg>
                <div class="map-tooltip">
                  <p class="map-tooltip__label">
                    {{ tt('Now highlighting', '当前显示') }}
                  </p>
                  <p class="text-xl text-[#3c2415] font-semibold font-display">
                    {{ activeCity?.name }}
                  </p>
                  <p class="text-[13px] text-[#3c2415]/80">
                    {{ activeCity?.area }}
                  </p>
                </div>
              </div>
              <p class="mt-5 text-center text-[12px] text-[#faf1e0]/65 font-bold tracking-wide uppercase">
                {{ tt('Hover or tap on a city to see coverage details', '悬停或点击城市查看覆盖详情') }}
              </p>
            </div>
          </div>
        </section>

        <!-- 07 常见问题：左侧标题吸附，右侧分隔线问答 -->
        <section id="faq" class="sl-band sl-band--paper scroll-mt-36">
          <div class="sl-wrap grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <div class="self-start lg:sticky lg:top-44">
              <p class="sl-eyebrow">
                {{ pad(7) }} · {{ pageSections[6].label }}
              </p>
              <h2 class="sl-h2 mt-5">
                {{ tt('Surrogate FAQs for California', '加州代孕妈妈常见问题') }}
              </h2>
            </div>
            <div>
              <details v-for="faq in faqs" :key="faq.question" class="sl-faq sl-rule first:border-t-0">
                <summary class="flex items-center justify-between gap-6 py-7">
                  <h3 class="sl-h3">
                    {{ faq.question }}
                  </h3>
                  <span class="sl-faq__icon" aria-hidden="true">+</span>
                </summary>
                <p class="sl-body pb-8 lg:pr-16">
                  {{ faq.answer }}
                </p>
              </details>
            </div>
          </div>
        </section>

        <!-- 08 如何申请：五步横向编号 -->
        <section id="apply" class="sl-band sl-band--cream scroll-mt-36">
          <div class="sl-wrap">
            <div class="grid items-end gap-8 lg:grid-cols-2 lg:gap-20">
              <div>
                <p class="sl-eyebrow">
                  {{ pad(8) }} · {{ pageSections[7].label }}
                </p>
                <h2 class="sl-h2 mt-5">
                  {{ tt('How to Apply to Become a Surrogate in California', '如何在加州申请成为代孕妈妈') }}
                </h2>
              </div>
              <p class="sl-body">
                {{ tt('These five steps outline a typical path from application to embryo transfer. Requirements, approvals, timing, and available coordination vary by case. Most journeys run about 16–18 months from application to postpartum check-ins.', '以下五步概述从申请到胚胎移植的常见路径。要求、审核、时间和协调内容会因个案而不同。从申请到产后回访通常约 16–18 个月。') }}
              </p>
            </div>
            <ol class="grid mt-14 list-none gap-y-10 p-0 lg:grid-cols-5">
              <li
                v-for="(step, index) in applicationSteps"
                :key="`${index}-${step.title}`"
                class="grid grid-cols-[56px_1fr] gap-x-5 lg:block lg:pr-7"
              >
                <div class="flex items-center lg:mb-7">
                  <span class="h-14 w-14 inline-flex shrink-0 items-center justify-center border border-[#c17c45] rounded-full bg-[#faf1e0] text-[24px] text-[#a8652f] font-semibold leading-none font-display" aria-hidden="true">{{ index + 1 }}</span>
                  <span v-if="index < applicationSteps.length - 1" class="ml-3 hidden h-px flex-1 bg-[#3c2415]/18 lg:block" aria-hidden="true" />
                </div>
                <div>
                  <span class="sl-label">{{ tt('Step', '步骤') }} {{ index + 1 }}</span>
                  <h3 class="mt-2.5 text-[21px] font-semibold leading-snug font-display lg:text-[22px]">
                    {{ step.title }}
                  </h3>
                  <p class="sl-body mt-3 !text-[14.5px]">
                    {{ step.description }}
                  </p>
                </div>
              </li>
            </ol>

            <!-- 申请前先确认的五件事（2026-12-24，EN-SU-01）：法条部分按加州家庭法第 7961、7962 条原文写 -->
            <div class="sl-panel mt-14 p-7 lg:mt-20 lg:p-12">
              <h3 class="sl-h3">
                {{ tt('Before you apply to any agency, check five things', '申请任何一家机构之前，先确认五件事') }}
              </h3>
              <ol class="ca-checks">
                <li v-for="(check, index) in applyChecks" :key="check.title" class="ca-checks__item">
                  <span class="ca-checks__num" aria-hidden="true">{{ index + 1 }}</span>
                  <div>
                    <h4 class="ca-checks__title">
                      {{ check.title }}
                    </h4>
                    <p class="sl-body mt-1.5">
                      {{ check.body }}
                    </p>
                  </div>
                </li>
              </ol>
              <p class="mt-7 text-[13px] text-[#3c2415]/70 leading-[1.7]">
                {{ tt('Statute references are to California Family Code §§7961–7962, read December 24, 2026. This is general information, not legal advice; your own attorney explains how the law applies to you.', '法条指加州家庭法第 7961、7962 条，2026 年 12 月 24 日查阅。以上是一般性说明，不构成法律意见；适用于你的法律由你自己的律师解释。') }}
              </p>
            </div>
          </div>
        </section>
      </div>

      <!-- 结尾 CTA -->
      <section class="sl-band sl-band--dark text-center">
        <span class="sl-rings left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        <div class="sl-wrap relative">
          <div class="mx-auto max-w-3xl">
            <h3 class="sl-h2">
              {{ tt('Review the California Surrogacy Program', '了解加州代孕项目') }}
            </h3>
            <p class="sl-body mx-auto mt-7 max-w-2xl">
              {{ tt('Every life-changing story begins with one decision — to act with courage and compassion. By choosing to become a surrogate in California, you open the door to hope for another family while creating a new chapter for yourself.', '每个改变人生的故事都源于一个决定——以勇气与善意行动。选择在加州成为代孕妈妈，你为另一个家庭打开希望之门，也为自己开启新的篇章。') }}
            </p>
            <p class="sl-body mx-auto mt-4 max-w-2xl">
              {{ tt('Yunda Surrogacy provides education, communication, coordination, and case-management support. Independent attorneys, clinics, mental-health professionals, insurance professionals, and escrow providers confirm decisions within their own fields.', 'Yunda Surrogacy 提供教育、沟通、协调与个案管理支持。独立律师、诊所、心理健康专业人士、保险专业人士和托管机构分别确认其专业领域内的决定。') }}
            </p>
            <p class="sl-body mx-auto mt-4 max-w-2xl">
              {{ tt('If your heart tells you this is your time, don\'t wait. 💬 Apply today, and let\'s start this journey together. Because every miracle starts with one brave woman — and that woman could be you.', '如果你的内心告诉你现在就是时候，就别再等待。💬 现在申请，让我们一起开始这段旅程。每一个奇迹都始于一位勇敢的女性——而那个人可能就是你。') }}
            </p>
            <NuxtLink :to="localePath('/be-surrogate')" class="sl-btn sl-btn--primary mt-10">
              {{ tt('Apply Today', '立即申请') }}
              <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
            </NuxtLink>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<style src="@/assets/css/surrogate-landing.css"></style>

<style scoped>
/*
 * 2026-12-24 新增的三处版块（直接答案的五步表、补偿分项、申请前五件事）。
 * 本页用 surrogate-landing.css（sl-），没有引 ip-guide.css，所以表格样式写在这里；写法参照 IpgAnswerBlock：
 * 桌面三列；手机上每一步变成一张卡片，表头只对读屏保留，每格前面用 data-label 显示对应的表头。
 */
.ca-panel {
  padding: 6px 28px 10px;
}

.ca-table {
  width: 100%;
  border-collapse: collapse;
}

.ca-table thead th {
  padding: 18px 24px 14px 0;
  border-bottom: 1px solid rgba(60, 36, 21, 0.3);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  line-height: 1.4;
  text-align: left;
  text-transform: uppercase;
  color: #a8652f;
}

:lang(zh) .ca-table thead th {
  letter-spacing: 0.08em;
}

.ca-table tbody th,
.ca-table tbody td {
  padding: 20px 24px 20px 0;
  text-align: left;
  vertical-align: top;
}

.ca-table tbody tr + tr > * {
  border-top: 1px solid rgba(60, 36, 21, 0.16);
}

.ca-table tbody th {
  width: 27%;
  font-family: 'Cormorant', serif;
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
  color: #3c2415;
}

:lang(zh) .ca-table tbody th {
  font-size: 18px;
  line-height: 1.55;
}

.ca-table tbody td {
  font-size: 15.5px;
  line-height: 1.75;
  color: rgba(60, 36, 21, 0.86);
}

.ca-table tbody td:last-child,
.ca-table thead th:last-child {
  padding-right: 0;
}

.ca-table__num {
  color: #a8652f;
  font-variant-numeric: lining-nums;
}

@media (min-width: 768px) {
  .ca-table tbody td:not(:last-child) {
    width: 41%;
  }
}

@media (max-width: 767px) {
  .ca-panel {
    padding: 4px 20px;
  }

  .ca-table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .ca-table,
  .ca-table tbody,
  .ca-table tr,
  .ca-table tbody th,
  .ca-table tbody td {
    display: block;
    width: auto;
  }

  .ca-table tbody tr {
    padding: 18px 0;
  }

  .ca-table tbody tr + tr {
    border-top: 1px solid rgba(60, 36, 21, 0.16);
  }

  .ca-table tbody tr + tr > * {
    border-top: 0;
  }

  .ca-table tbody th,
  .ca-table tbody td {
    padding: 0;
  }

  .ca-table tbody td {
    margin-top: 10px;
  }

  .ca-table tbody td::before {
    content: attr(data-label);
    display: block;
    font-size: 12px;
    font-weight: 700;
    line-height: 1.6;
    color: #a8652f;
  }
}

/* 补偿分项：名称在上、金额在下；手机一列，平板两列，桌面四列，细线分隔 */
.ca-pay {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0 32px;
}

.ca-pay__item {
  padding: 14px 0;
  border-top: 1px solid rgba(60, 36, 21, 0.16);
}

.ca-pay dt {
  font-size: 13.5px;
  line-height: 1.5;
  color: rgba(60, 36, 21, 0.75);
}

.ca-pay dd {
  margin: 4px 0 0;
  font-family: 'Cormorant', serif;
  font-size: 22px;
  font-weight: 600;
  line-height: 1.25;
  color: #3c2415;
  font-variant-numeric: lining-nums;
}

:lang(zh) .ca-pay dd {
  font-size: 19px;
  line-height: 1.45;
}

@media (min-width: 640px) {
  .ca-pay {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .ca-pay {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

/* 申请前五件事：编号 + 标题 + 说明，桌面两列 */
.ca-checks {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 22px 48px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
}

.ca-checks__item {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}

.ca-checks__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid #c17c45;
  border-radius: 50%;
  font-family: 'Cormorant', serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 1;
  color: #a8652f;
  font-variant-numeric: lining-nums;
}

.ca-checks__title {
  font-size: 16.5px;
  font-weight: 700;
  line-height: 1.45;
  color: #3c2415;
}

@media (min-width: 1024px) {
  .ca-checks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* 覆盖地图：沿用原有交互，样式改为深色版块用色 */
.coverage-chip {
  border: 1px solid rgba(250, 241, 224, 0.35);
  color: #faf1e0;
  border-radius: 9999px;
  padding: 0.55rem 1.05rem;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  background: transparent;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.coverage-chip--active {
  background: #c17c45;
  color: #fff;
  border-color: transparent;
}

.map-dot {
  fill: rgba(227, 178, 135, 0.45);
  stroke: none;
  transition: fill 0.2s ease;
}

.map-dot--active {
  fill: #faf1e0;
}

.map-tooltip {
  position: absolute;
  left: 50%;
  bottom: 1.25rem;
  transform: translateX(-50%);
  background: white;
  border-radius: 14px;
  padding: 0.65rem 1.3rem;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.28);
  text-align: center;
  white-space: nowrap;
}

.map-tooltip__label {
  color: #a8652f;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
</style>

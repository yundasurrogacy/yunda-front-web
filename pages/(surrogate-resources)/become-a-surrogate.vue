<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas, buildFAQPageSchema, buildItemListSchema } from '~/utils/schema'

const ASRM_URL = 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/'

// 定义 block 接口
interface ParagraphBlock {
  type: 'paragraph'
  text: string
}

interface ListBlock {
  type: 'list'
  icon: string
  items: string[]
  label?: string
}

type Block = ParagraphBlock | ListBlock

// 类型守卫函数
function isListBlock(block: Block): block is ListBlock {
  return block.type === 'list'
}
const { locale } = useI18n()
const localePath = useLocalePath()
const isZh = computed(() => (locale.value || '').startsWith('zh'))
const tt = (en: string, zh: string) => (isZh.value ? zh : en)

const pageTitle = computed(() =>
  tt(
    'Become a Surrogate in Southern California | Requirements & Pay',
    '南加州代孕妈妈：流程、要求与补偿 | Yunda Surrogacy',
  ),
)
const pageDescription = computed(() =>
  tt(
    'Become a surrogate in Southern California with Yunda Surrogacy. Learn the process, requirements and pay, with IVF clinic support in Los Angeles and San Diego.',
    '了解南加州代孕妈妈流程、基本要求与补偿，Yunda Surrogacy（孕达代孕）提供洛杉矶与圣地亚哥 IVF 诊所协作支持。',
  ),
)

useHead(() => ({
  title: pageTitle.value,
  meta: [
    {
      name: 'description',
      content: pageDescription.value,
    },
  ],
}))
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const surrogacyTabs = computed(() => [
  {
    id: 'meaning',
    heading: tt('Surrogacy Meaning', '代孕的意义'),
    title: tt('Surrogacy Meaning: A Clear Way to Help a Family', '代孕的意义：让一个家庭圆梦'),
    content: [
      tt(
        'You want your pregnancy experience to matter. Surrogacy meaning comes down to one idea: you carry so another family can hold their child.',
        '你希望怀孕这段经历有意义。代孕的意义很简单：你孕育，帮助另一个家庭迎接孩子。',
      ),
      tt(
        'You ask, what does surrogate mean in real life? It means you choose to help, and you keep your voice at every step.',
        '你会问：现实中“代孕”到底意味着什么？意味着你选择帮助他人，同时在每一步都拥有话语权。',
      ),
    ],
  },
  {
    id: 'gestational',
    heading: tt('Gestational Surrogacy', '妊娠代孕'),
    title: tt('What Is Gestational Surrogacy?', '什么是妊娠代孕？'),
    content: [
      tt(
        'You may also ask what is gestational surrogacy. In this path, doctors create an embryo from the intended parents or donors, then place it with a gestational carrier. You do not share genetics with the baby.',
        '妊娠代孕中，胚胎由意向父母或供卵/供精者形成，再移植至代孕妈妈体内，你与宝宝没有遗传关系。',
      ),
      tt(
        'People sometimes mention traditional surrogacy, which uses the carrier\'s egg. That is rare and not the standard in modern programs.',
        '传统代孕使用代孕妈妈的卵子，但如今非常少见，也不是主流。',
      ),
      tt(
        'Most agencies and clinics focus on clear, ethical care and a simple, science-first approach.',
        '大多数机构和诊所都坚持透明、合规、以科学为先的流程。',
      ),
    ],
  },
  {
    id: 'motivation',
    heading: tt('Why Women Step Forward', '为什么女性选择代孕'),
    title: tt('Why Women Step Forward', '为什么女性选择代孕'),
    content: [
      tt(
        'You want to change a life. You also want structure and respect. Women choose this path because the journey offers purpose, teamwork, and steady guidance.',
        '你想改变一个家庭的命运，也希望得到尊重与秩序。代孕之所以被选择，是因为它提供了意义、团队支持与清晰指引。',
      ),
      tt(
        'You meet a family. You set boundaries. You get support through each phase. Many candidates also ask about surrogate compensation.',
        '你会见到一个家庭，设定边界，并在每个阶段获得支持。许多候选人也会关心代孕补偿。',
      ),
      tt(
        'Programs outline compensation in a contract and tie payments to real milestones. The goal is simple: match your effort with reliable support while you focus on your health.',
        '补偿会写入合同，并与真实里程碑挂钩。目标很简单：在你关注健康的同时，获得可靠支持与回报。',
      ),
    ],
  },
  {
    id: 'voice',
    heading: tt('Your Voice, Your Choice', '你的选择，你的声音'),
    title: tt('Your Voice, Your Choice', '你的选择，你的声音'),
    content: [
      tt(
        'You choose who you match with. You review the plan with your own advisor. You ask questions until everything feels right.',
        '你可以选择匹配对象，与自己的顾问一起审核计划，直到一切安心。',
      ),
      tt(
        'You can say yes when the fit feels good, and you can step back when it does not. You bring kindness, strength, and real experience to the table.',
        '合适就答应，不合适也可拒绝。你的善意、坚韧和真实经验，是这段旅程的核心。',
      ),
      tt(
        'Families feel that. This is why so many women with healthy pregnancies choose to carry again for someone who needs them.',
        '家庭能感受到这一切，因此很多有健康孕产史的女性会再次选择代孕。',
      ),
    ],
  },
])

const compensationTabs = computed(() => [
  { id: 'coverage', title: tt('Coverage', '覆盖范围') },
  { id: 'payments', title: tt('Payments', '支付方式') },
  { id: 'benefits', title: tt('Benefits', '福利') },
  { id: 'protection', title: tt('Protection', '保障') },
])

const quickFitChecks = computed(() => [
  tt('You are 21 to 38 years old, subject to clinic review.', '年龄 21–38 岁，以诊所审核为准。'),
  tt('You have a BMI under 32, subject to clinic review.', 'BMI 低于 32，以诊所审核为准。'),
  tt('You don\'t smoke, vape, or use drugs.', '不吸烟、不电子烟、不使用毒品。'),
  tt('You don\'t misuse alcohol.', '无滥用酒精习惯。'),
  tt('You manage stress well and have steady sleep and nutrition.', '压力管理良好，作息与营养稳定。'),
  tt('You feel ready for screenings and a planned pregnancy.', '愿意配合筛查并进行计划性妊娠。'),
])

const clinicChecks = computed(() => [
  tt('Prior full-term birth with good recovery.', '有足月分娩且恢复良好。'),
  tt('No more than the program\'s limit on prior C-sections.', '既往剖宫产次数不超过项目上限。'),
  tt('Up-to-date Pap and OB visits.', '宫颈筛查及产科就诊记录更新。'),
  tt('Vaccines per clinic policy.', '疫苗接种符合诊所要求。'),
  tt('Support system at home for appointments and travel.', '家中有支持系统可协助就诊与出行。'),
])

const whatThisMeans = computed(() => [
  tt('You choose your match; you can say no.', '你可以选择匹配对象，也可以说不。'),
  tt('You get independent legal counsel.', '你会有独立律师提供建议。'),
  tt('You receive clear payment schedules and escrow details.', '你会拿到清晰的付款计划和托管细节。'),
  tt('You keep a coordinator who answers texts and calls.', '有专属协调人随时回应电话和消息。'),
  tt('You stay close to home for OB care when possible; you travel only for key clinic visits.', '尽量就近产检，只在关键诊所就诊时出行。'),
])

interface RequirementDropdown {
  id: string
  title: string
  blocks: Block[]
}

const requirementDropdowns = computed<RequirementDropdown[]>(() => [
  {
    id: 'who',
    title: tt('Who Can Be a Surrogate?', '谁可以成为代孕妈妈？'),
    blocks: [
      {
        type: 'paragraph',
        text: tt(
          'We welcome surrogates from across Southern California, including Los Angeles, Orange County, San Diego and the Inland Empire, as long as you meet the basic surrogate requirements below. You ask, who can be a surrogate. You qualify when you meet clear surrogate requirements and qualifications set by clinics and your legal team. You\'ve had at least one full-term birth. You feel healthy. You want to help a family. You understand gestational surrogacy and the role of a gestational surrogate.',
          '我们欢迎来自南加州各地的代孕妈妈，包括洛杉矶、橙县、圣地亚哥和内陆帝国地区，只要符合以下基本要求。你会问“谁可以成为代孕妈妈？”当你满足诊所与法律团队设定的清晰要求时，你就具备资格：至少有一次足月分娩，身体健康，愿意帮助家庭，并理解妊娠代孕的角色。',
        ),
      },
      { type: 'paragraph', text: tt('Quick fit check:', '快速匹配检查：') },
      {
        type: 'list',
        icon: 'radix-icons:check-circled',
        items: quickFitChecks.value,
      },
    ],
  },
  {
    id: 'health',
    title: tt('Health and Lifestyle Checklist', '健康与生活方式清单'),
    blocks: [
      {
        type: 'paragraph',
        text: tt(
          'We look at your real life, not just forms. You share your OB records and your delivery history. We review any C-sections and note how you healed. We confirm no major complications like severe preeclampsia or uncontrolled diabetes. You complete a mental-health eval. You finish labs and a background check. You meet a coordinator who explains each step in plain English.',
          '我们关注真实情况，而不仅是表格。你会提交产科记录与分娩史，我们审核剖宫产记录及恢复情况，确认无严重并发症（如重度子痫前期或糖尿病失控）。你会完成心理评估、化验和背景审核，并由协调员以清晰语言说明每一步。',
        ),
      },
      { type: 'paragraph', text: tt('Clinic-driven checks:', '诊所重点检查：') },
      {
        type: 'list',
        icon: 'radix-icons:check-circled',
        items: clinicChecks.value,
      },
      {
        type: 'paragraph',
        text: tt(
          'Mental-health evaluations, lab work, and background checks ensure everyone starts with aligned expectations.',
          '心理评估、化验与背景审核确保各方在同一预期下开始旅程。',
        ),
      },
    ],
  },
  {
    id: 'legal',
    title: tt('Location, Legal, and Support', '地理、法律与支持'),
    blocks: [
      {
        type: 'paragraph',
        text: tt(
          'Because our program is based in Southern California, most surrogates live within driving distance of Los Angeles or San Diego, which keeps clinic visits and support simple. Where you live matters. Many programs match within surrogate friendly states so lawyers can secure parentage on time. You work with your own attorney. You review your contract line by line. You approve every clause before you move forward.',
          '我们的项目位于南加州，多数代孕妈妈居住在洛杉矶或圣地亚哥附近，便于就诊与支持。居住地很重要，很多项目会在代孕友好州内匹配，以便律师及时确立亲权。你会有自己的律师，逐条审阅合同并在确认后推进。',
        ),
      },
      { type: 'paragraph', text: tt('What this means for you:', '对你意味着：') },
      {
        type: 'list',
        icon: 'radix-icons:dot-filled',
        items: whatThisMeans.value,
      },
    ],
  },
  {
    id: 'beyond',
    title: tt('What We Look For Beyond the Basics', '基本要求之外我们看重什么'),
    blocks: [
      {
        type: 'paragraph',
        text: tt(
          'You bring heart and follow-through. You show up for monitoring. You ask questions when something feels off. You protect your time and your body. You carry with purpose. That mindset sets a great surrogate mom apart.',
          '我们看重责任心与执行力：按时监测、及时提问、保护自己的时间与身体、带着使命感完成旅程。这样的心态成就优秀的代孕妈妈。',
        ),
      },
    ],
  },
])

// 2026-12-10 整页重做：吸顶目录与各版块的编号标签共用这份列表
const pageSections = computed(() => [
  { id: 'why', label: tt('Why Surrogacy', '为什么选择代孕') },
  { id: 'requirements', label: tt('Requirements', '要求与资格') },
  { id: 'journey', label: tt('Steps & Timeline', '步骤与时间线') },
  { id: 'compensation', label: tt('Compensation', '补偿与福利') },
  { id: 'areas', label: tt('Service Areas', '服务地区') },
  { id: 'why-yunda', label: tt('Why Yunda Surrogacy', '为什么选择 Yunda Surrogacy') },
])

const pad = (value: number) => String(value).padStart(2, '0')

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

// 首屏下方要点条：四个数字都取自本页正文（年龄、BMI 见「谁可以成为代孕妈妈」，金额见「支付方式」，时长见「步骤与时间线」）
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
    label: tt('Journey length', '旅程时长'),
    value: tt('16–18 months', '16–18 个月'),
    note: tt('Most journeys, from application to postpartum check-ins', '多数旅程，从申请到产后回访'),
  },
])

const heroFactsNote = computed(() =>
  tt(
    'Final amounts depend on eligibility, approved items, actual costs, and the written agreement.',
    '最终金额取决于资格、获批项目、实际费用和书面协议。',
  ),
)

// 服务地区的大字列表：地名与本版块正文一致
const serviceAreas = computed(() => {
  const inlandEmpire = tt('Inland Empire', '内陆帝国')
  return [
    { name: tt('Los Angeles', '洛杉矶'), region: '' },
    { name: tt('Orange County', '橙县'), region: '' },
    { name: tt('San Diego', '圣地亚哥'), region: '' },
    { name: tt('Riverside', '河滨'), region: inlandEmpire },
    { name: tt('Temecula', '特曼库拉'), region: inlandEmpire },
    { name: tt('San Bernardino', '圣贝纳迪诺'), region: inlandEmpire },
    { name: tt('Corona', '科罗纳'), region: inlandEmpire },
  ]
})

const journeyIntro = computed(() =>
  tt(
    'Surrogates often ask what the surrogate process looks like in Southern California. Here is a clear map of the steps, from application and screening to legal, IVF and delivery. You move through seven stages with a steady team, simple checklists, and honest timelines. These surrogate steps keep the process calm and predictable.',
    '许多代孕妈妈会问：南加州的代孕流程是什么样？以下是从申请与筛查到法律、IVF 与分娩的清晰地图。你将经历七个阶段，团队稳定、清单清晰、时间线坦诚，让过程更可控、更安心。',
  ),
)

const journeySteps = computed(() => [
  {
    title: tt('Step 1: Apply & Pre-Qualify', '步骤 1：申请与预评估'),
    details: [
      tt('Surrogate completes a short form and shares birth history.', '填写简短申请并分享分娩史。'),
      tt('A coordinator calls to learn goals and answer basics.', '协调员来电了解目标并回答基础问题。'),
      tt('You get a clean overview of the surrogacy timeline and what happens next.', '获得清晰的时间线与下一步说明。'),
      tt('If the fit looks right, we open your file and schedule records review.', '匹配合适后，我们建立档案并安排病历审核。'),
    ],
  },
  {
    title: tt('Step 2: Records & Screening', '步骤 2：病历与筛查'),
    details: [
      tt('Surrogate sends OB records and prior delivery notes.', '提交产科记录与分娩情况。'),
      tt('You finish labs, a mental-health evaluation, and a background check.', '完成化验、心理评估和背景审核。'),
      tt('The clinic confirms readiness for a planned pregnancy.', '诊所确认你适合计划性妊娠。'),
      tt('You get plain-English guidance on travel, scheduling, and insurance.', '获得关于出行、排期与保险的清晰指导。'),
    ],
  },
  {
    title: tt('Step 3: Matching & Social Fit', '步骤 3：匹配与契合'),
    details: [
      tt('We introduce intended parents who match your values.', '介绍与你价值观匹配的意向父母。'),
      tt('You meet on a guided video call. You ask every question.', '在引导的视频沟通中见面，提出所有问题。'),
      tt('If the match feels right, we move forward.', '匹配合适后即可推进。'),
      tt('We also offer fast-track matching for experienced surrogates when embryos and calendars line up.', '若胚胎与排期匹配，经验型代孕妈妈可快速匹配。'),
    ],
  },
  {
    title: tt('Step 4: Legal & Escrow Setup', '步骤 4：法律与托管'),
    details: [
      tt('You work with your own attorney.', '由你自己的律师提供建议。'),
      tt('You review the contract line by line.', '逐条审阅合同。'),
      tt('Funds move into a third-party trust according to the written agreement.', '资金按照书面协议进入第三方托管账户。'),
      tt('We coordinate insurance with sector experts like ART Risk.', '与 ART Risk 等保险专家协作。'),
      tt('You see clear schedules, categories, and milestones before you start medication.', '在用药前看到清晰的时间表、类别与里程碑。'),
    ],
  },
  {
    title: tt('Step 5: IVF Calendar & Embryo Transfer', '步骤 5：IVF 日历与移植'),
    details: [
      tt('The clinic issues your calendar for meds and monitoring.', '诊所发放用药与监测日历。'),
      tt('This is IVF surrogacy, so the embryo comes from the intended parents or donors.', '这是 IVF 代孕，胚胎来自意向父母或供卵/供精者。'),
      tt('The team prepares for embryo transfer surrogacy with a simple, step-by-step plan.', '团队以清晰步骤准备胚胎移植。'),
      tt('Many people call this embryo transfer to surrogate; your nurse walks you through each visit.', '护士会逐次指导每次就诊与移植流程。'),
      tt('We track your surrogate embryo transfer date and confirm next appointments.', '我们跟踪移植日期并确认后续预约。'),
      tt('Clinics discuss surrogacy embryo transfer success rate in detail; numbers vary by embryo quality and medical history.', '诊所会说明成功率，具体数值因胚胎质量与病史而异。'),
    ],
  },
  {
    title: tt('Step 6: Pregnancy Care & Check-Ins', '步骤 6：孕期照护与沟通'),
    details: [
      tt('You see a local OB for routine care.', '本地产检为主。'),
      tt('We keep a tight update rhythm with you and the family.', '与您和家庭保持稳定更新节奏。'),
      tt('We handle travel for special visits.', '特殊就诊安排交通。'),
      tt('We answer texts and calls quickly.', '及时响应消息与电话。'),
      tt('We solve logistics so you can focus on a healthy pregnancy.', '我们处理后勤，你专注健康妊娠。'),
    ],
  },
  {
    title: tt('Step 7: Birth & Postpartum Support', '步骤 7：分娩与产后支持'),
    details: [
      tt('We finalize the birth plan early.', '提前确定分娩计划。'),
      tt('Legal steps and hospital notes sit in your file before due date.', '在预产期前完成法律与医院文件。'),
      tt('We stay on call through delivery.', '分娩全程待命。'),
      tt('After birth, we help with forms, reimbursements, and any agreed support such as pumping supplies or short-term childcare.', '产后协助表单、报销及泵奶/短期看护等约定支持。'),
    ],
  },
])

const timelineParagraphs = computed(() => [
  tt('Most journeys run about 16–18 months from application to postpartum check-ins. Matching speed, clinic calendars, and embryo readiness can shift timing.', '从申请到产后回访通常约 16–18 个月。匹配速度、诊所排期与胚胎准备度都会影响时间。'),
  tt('We share dates in writing and adjust with you. If you like tools, try a surrogacy due date calculator once the clinic confirms your transfer date. This keeps the process of surrogacy pregnancy simple and easy to follow.', '我们会书面确认时间并与你协同调整。若你喜欢工具，可在确认移植日期后使用预产期计算器，流程更清晰。'),
])

const communicationParagraph = computed(() =>
  tt(
    'We keep updates weekly during screening and matching, then follow your clinic cadence in pregnancy. Coordinators stay reachable by phone, text, and email. We provide bilingual support when needed. The goal stays the same: a smooth path, steady care, and a clear surrogacy timeline you can trust.',
    '在筛查与匹配阶段我们每周更新，孕期按诊所节奏沟通。协调员可通过电话、短信和邮件联系，必要时提供双语支持。目标始终是：流程顺畅、照护稳定、时间线清晰可信。',
  ),
)

const compensationCoverParagraphs = computed(() => [
  tt('Surrogate gives time, health, and heart. Surrogate compensation reflects that work.', '代孕妈妈付出时间、健康与心力，补偿体现这份投入。'),
  tt('The package includes base surrogate pay, monthly living stipends, and event-based amounts. It also includes travel, meals, and lodging for clinic visits.', '补偿包含基础报酬、月度津贴与事件性费用，也包含诊所就诊的差旅、餐食与住宿。'),
  tt('Programs add childcare and wage-loss support when a doctor orders bedrest. This is paid surrogacy with clear categories, not guesswork.', '若医生建议卧床，会增加托育与收入补偿支持。所有类别清晰，不是模糊估算。'),
])

const typicalInclusions = computed(() => [
  tt('Base surrogate income with milestone timing', '基础补偿按里程碑发放'),
  tt('Monthly stipend for everyday costs', '日常费用月度津贴'),
  tt('Maternity clothing allowance', '孕期服装补贴'),
  tt('Travel and childcare reimbursement for required appointments', '就诊所需差旅与托育报销'),
  tt('Bedrest support when medically necessary', '必要时卧床支持'),
  tt('Pumping/breast-milk stipend if you choose to pump', '若选择泵奶，提供相应补贴'),
  tt('Separate amounts for procedures like C-section', '剖宫产等特殊程序单独补偿'),
])

const paymentsParagraphs = computed(() => [
  tt('We keep money predictable. Intended parents place funds in a third-party trust according to the written agreement.', '费用可预测，意向父母按照书面协议将资金存入第三方托管账户。'),
  tt('We align each payment to a real step on the calendar. Contracts define start points and dates.', '每笔付款对应真实里程碑，合同明确起点与日期。'),
  tt('Many journeys trigger monthly payments after heartbeat confirmation. We publish the schedule, and we follow it.', '多数项目在心跳确认后启动月度支付，时间表公开并严格执行。'),
  tt('Do surrogates get paid? Yes—by contract, by milestone, and through secure escrow for surrogacy payments.', '代孕妈妈会按合同、按里程碑、通过安全托管得到支付。'),
  tt('The 2026 customer estimate lists $50,000 in base compensation plus an estimated $11,000 benefits/support package. Final amounts depend on eligibility, approved items, actual costs, and the written agreement.', '2026 年客户费用说明列出 $50,000 基础补偿与预估 $11,000 福利支持方案。最终金额取决于资格、获批项目、实际费用和书面协议。'),
])

const benefitsIntroParagraphs = computed(() => [
  tt('Surrogate deserves support beyond a single number. We coordinate real-life help so the journey stays calm.', '代孕妈妈需要的不只是一个数字，我们会协调实际支持，让旅程更安心。'),
])

const supportExamples = computed(() => [
  tt('Case manager on call for fast answers', '专属个案经理随时响应'),
  tt('Door-to-door travel for transfer and key scans', '移植及关键检查提供门到门出行'),
  tt('Meal, hotel, and mileage coverage per policy', '按政策报销餐食、住宿与里程'),
  tt('Partner wage-loss support when the clinic requires a companion', '诊所要求陪同时提供伴侣误工支持'),
  tt('Local OB care whenever possible, with clinic check-ins by plan', '尽量本地产检，按计划安排诊所复查'),
])

const benefitsClosingParagraph = computed(() =>
  tt('These bedrest support benefits and travel perks free up time and energy. You can focus on your health and daily life.', '卧床支持与出行补贴可释放精力，让代孕妈妈专注健康与生活。'),
)

const milestonesList = computed(() => [
  tt('Legal clearance signed', '法律放行签署'),
  tt('Start of medications', '开始用药'),
  tt('Embryo transfer to surrogate completed', '完成胚胎移植'),
  tt('Surrogate embryo transfer follow-up', '移植后随访'),
  tt('Heartbeat confirmation and monthly cadence', '心跳确认及月度节奏'),
  tt('Trimester checkpoints', '孕期阶段性检查'),
  tt('Delivery and postpartum items', '分娩与产后事项'),
])

const experiencedCarrierParagraph = computed(() =>
  tt(
    'Experienced carriers often qualify for higher packages. If you carried before, ask about fast-track matching for experienced surrogates and enhanced levels. This path can increase surrogate compensation when the profile and clinic approve.',
    '有经验的代孕妈妈通常可获得更高补偿。如果你曾代孕，可咨询快速匹配和升级补偿方案，需诊所审核通过。',
  ),
)

const legalProtectionParagraph = computed(() =>
  tt(
    'Surrogate meets with an independent attorney. You read every clause. You approve before anything starts. Insurance partners like ART Risk help structure coverage for pregnancy care. We coordinate claims so bills route to the right plan. We document every reimbursement. We keep records clean and easy to audit.',
    '代孕妈妈会与独立律师沟通，逐条审阅并在开始前确认。ART Risk 等保险伙伴协助设计孕期保障，我们协调理赔并记录每一笔报销，账目清晰可追溯。',
  ),
)

const clarityParagraphs = computed(() => [
  tt('We do not inflate numbers. We do not hide fees. We publish categories, schedules, and examples in writing. We align with clinic policy and state law. If a detail changes, we update the contract and the calendar.', '我们不虚高数字、不隐藏费用，所有类别、时间表与示例均书面呈现，并与诊所和州法律对齐。若细节变化，将同步更新合同与日历。'),
  tt('If you want to get paid to be a surrogate with confidence, this structure makes it real and reliable—without surprises.', '如果你希望安心获得代孕补偿，这套结构真实、可靠且无意外。'),
])

const yundaPillars = computed(() => [
  {
    title: tt('Trusted Partners, Transparent Escrow', '可信伙伴，透明托管'),
    body: tt(
      'Surrogate wants clear money flow. We work with sector leaders like ART Risk and SeedTrust so funds, insurance, and risk plans stay organized and trackable. Intended parents fund a dedicated trust account. The account covers surrogate compensation, insurance, legal, and reimbursable items. We align disbursements to milestones and keep the ledger tidy.',
      '代孕妈妈需要清晰的资金流。我们与 ART Risk、SeedTrust 等伙伴合作，让资金、保险与风险计划清晰可追踪。意向父母存入专用信托账户，用于补偿、保险、法律与报销，并按里程碑发放。',
    ),
  },
  {
    title: tt('Top Fertility Clinics in Southern California', '南加州顶尖生殖诊所'),
    body: tt(
      'We coordinate with proven IVF centers in Los Angeles and San Diego. California Fertility Partners (CFP) brings decades of third-party reproduction experience and advanced lab outcomes. Gen 5 Fertility Center in San Diego focuses on complex cases and embryo science, led by internationally recognized physicians. Surrogate benefits from strong clinical teams and clear calendars.',
      '我们与洛杉矶和圣地亚哥的 IVF 中心协作。CFP 拥有多年第三方生殖经验与先进实验室；圣地亚哥的 Gen 5 擅长复杂病例与胚胎科学。代孕妈妈可获得强大的医疗团队与清晰排期。',
    ),
  },
  {
    title: tt('Clear Legal Path in California', '加州清晰的法律路径'),
    body: tt(
      'California offers a stable framework for gestational surrogacy. Your legal team drafts and reviews the agreement, then secures a pre-birth order when appropriate. This protects parentage before delivery and keeps hospital planning smooth.',
      '加州为妊娠代孕提供稳定法律框架。法律团队起草并审阅协议，必要时办理预产前裁定，确保亲权在分娩前确立，医院流程更顺畅。',
    ),
  },
  {
    title: tt('Local Surrogacy Agencies vs. Big Networks', '本地机构 vs. 大型网络'),
    body: tt(
      'Many candidates compare local surrogacy agencies with national networks and even browse best paying surrogacy agencies. We keep it simple: publish the categories, tie payments to milestones, and route funds through escrow so surrogate can focus on health. If you want to become a surrogate in Southern California, this structure keeps the process steady and the support close to home.',
      '很多候选人会对比本地机构与全国网络。我们的方式很简单：公开类别、按里程碑支付、通过托管发放，让代孕妈妈专注健康。如果你在南加州代孕，这样的结构更稳定、支持更贴近。',
    ),
  },
])

function blockToText(block: Block) {
  if (isListBlock(block))
    return `${block.label ? `${block.label} ` : ''}${block.items.join(' ')}`
  return block.text
}

const journeySchemaSteps = computed(() => journeySteps.value.map((step, index) => ({
  position: index + 1,
  name: step.title,
  description: step.details.join(' '),
  url: '/become-a-surrogate',
})))

const requirementFaqs = computed(() => requirementDropdowns.value.map(section => ({
  question: section.title,
  answer: section.blocks.map(block => blockToText(block)).join(' '),
})))

const journeyItemListSchema = computed(() => buildItemListSchema({
  name: pageTitle.value,
  description: journeyIntro.value,
  items: journeySchemaSteps.value,
  baseUrl: siteUrl.value || undefined,
  locale: locale.value,
}))

const faqSchema = computed(() => buildFAQPageSchema({
  name: tt('Southern California Surrogate Requirements FAQ', '南加州代孕要求常见问答'),
  description: tt(
    'Answers about who can become a surrogate, clinic expectations, and legal protections in Southern California.',
    '关于谁可以成为代孕妈妈、诊所要求与南加州法律保护的解答。',
  ),
  faqs: requirementFaqs.value,
  baseUrl: siteUrl.value || undefined,
  url: '/become-a-surrogate',
  locale: locale.value,
}))

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: '/become-a-surrogate',
  name: pageTitle.value,
  description: pageDescription.value,
  dateModified: '2026-12-11',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  about: tt('Southern California surrogate requirements, process, and pay', '南加州代孕妈妈要求、流程与补偿'),
  audience: [
    tt('Surrogate candidates in Southern California', '南加州代孕妈妈候选人'),
    tt('Women considering becoming a surrogate', '正在考虑成为代孕妈妈的女性'),
  ],
  service: {
    name: tt('Southern California Surrogate Program', '南加州代孕妈妈项目'),
    description: tt(
      'Yunda Surrogacy explains surrogate requirements, process steps, compensation, clinic expectations, legal protection, and support for women considering surrogacy in Southern California.',
      'Yunda Surrogacy（孕达代孕）为正在考虑南加州代孕的女性说明代孕要求、流程步骤、补偿、诊所要求、法律保护和支持。',
    ),
    serviceType: tt('Surrogate education and application support', '代孕妈妈教育与申请支持'),
    areaServed: ['Southern California', 'Los Angeles', 'Orange County', 'San Diego', 'Inland Empire', 'Riverside', 'Temecula', 'San Bernardino', 'California'],
  },
  breadcrumbs: [
    { name: tt('Home', '首页'), url: '/' },
    { name: tt('For Surrogates', '代孕妈妈指南'), url: '/surrogates' },
    { name: tt('Detailed Surrogate Guides', '代孕妈妈补充指南'), url: '/surrogates' },
    { name: tt('Southern California Surrogates', '南加州代孕妈妈'), url: '/become-a-surrogate' },
  ],
  locale: locale.value,
}))

useHead(() => {
  const scripts = []
  coreServicePageSchemas.value.forEach((schema, index) => {
    scripts.push({
      key: `schema-become-surrogate-core-${index}`,
      type: 'application/ld+json',
      children: JSON.stringify(schema),
    })
  })
  if (journeyItemListSchema.value) {
    scripts.push({
      key: 'schema-become-surrogate-journey-item-list',
      type: 'application/ld+json',
      children: JSON.stringify(journeyItemListSchema.value),
    })
  }
  if (faqSchema.value) {
    scripts.push({
      key: 'schema-become-surrogate-faq',
      type: 'application/ld+json',
      children: JSON.stringify(faqSchema.value),
    })
  }
  return scripts.length ? { script: scripts } : {}
})
</script>

<template>
  <div class="sl min-h-screen">
    <AppHeader />
    <BreadcrumbNav
      :items="[
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈' : 'For Surrogates' },
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈补充指南' : 'Detailed Surrogate Guides' },
        { label: locale === 'zh' ? '南加州代孕妈妈' : 'Southern California Surrogates' },
      ]"
    />

    <main>
      <!-- 首屏：深色整幅 + 两张照片拼贴（2026-12-10 整页重做） -->
      <section class="sl-band--dark relative">
        <span class="sl-rings hidden -right-44 -top-60 lg:block" aria-hidden="true" />
        <div class="sl-wrap relative grid items-center gap-12 pb-32 pt-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:pb-44 lg:pt-20">
          <div>
            <p class="sl-eyebrow">
              {{ tt('Southern California Surrogate Program', '南加州代孕妈妈项目') }}
            </p>
            <h1 class="sl-h1 mt-6">
              {{ tt('Become a Surrogate in Southern California: A Supported, Transparent Path with Yunda Surrogacy', '成为南加州代孕妈妈：Yunda Surrogacy（孕达代孕）提供清晰、透明的支持路径') }}
            </h1>
            <p class="sl-lead mt-7 max-w-xl text-[#faf1e0]/85">
              {{ tt('Thinking about becoming a surrogate in Southern California? This page walks through the surrogate process, basic requirements and what surrogate pay typically looks like, with support from top IVF clinics in Los Angeles and San Diego.', '想在南加州成为代孕妈妈？这里介绍代孕流程、基本要求与补偿概况，并由洛杉矶和圣地亚哥顶级 IVF 诊所支持。') }}
            </p>
            <div class="mt-10 flex flex-wrap gap-4">
              <NuxtLink :to="localePath('/be-surrogate')" class="sl-btn sl-btn--primary">
                {{ tt('Start Application', '开始申请') }}
                <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
              </NuxtLink>
              <NuxtLink :to="localePath('/referral')" class="sl-btn sl-btn--ghost">
                {{ tt('Talk to a Coordinator', '与顾问沟通') }}
              </NuxtLink>
            </div>
          </div>

          <div class="relative mx-auto max-w-[540px] w-full pb-16 pl-8 lg:pb-20 lg:pl-14">
            <div class="sl-frame">
              <img
                src="/images/pages/become-a-surrogate/community-story.jpg"
                :alt="tt('Yunda Surrogacy team member meeting with clients', 'Yunda Surrogacy 团队与客户见面')"
                width="1600"
                height="1028"
                class="sl-photo aspect-[5/4]"
                loading="eager"
                decoding="async"
                fetchpriority="high"
              >
            </div>
            <img
              src="/images/pages/become-a-surrogate/hero.jpg"
              :alt="tt('Yunda Surrogacy presenting a surrogate journey story at a community event', 'Yunda Surrogacy 在社区活动中分享代孕旅程故事')"
              width="1600"
              height="1067"
              class="absolute bottom-0 left-0 aspect-[4/3] w-[48%] border-[6px] border-[#2a1a10] rounded-[20px] object-cover shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
              loading="eager"
              decoding="async"
            >
          </div>
        </div>
      </section>

      <!-- 要点条：压在首屏下沿 -->
      <div class="sl-wrap -mt-20 lg:-mt-24">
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

      <div class="mt-8 lg:mt-10">
        <SeoTrustNote
          :updated="tt('Last updated: December 11, 2026', '最后更新：2026年12月11日')"
          :reviewed-by="tt('Reviewed by Kayla Luo, Vice President, North America', 'Kayla Luo（北美区副总裁）审阅')"
          :note="tt('This page explains the process, requirements, and pay for becoming a surrogate in Southern California. Age, BMI, and health criteria are subject to clinic review, and final amounts depend on eligibility, approved items, actual costs, and the written agreement.', '本页说明在南加州成为代孕妈妈的流程、要求与补偿。年龄、BMI 和健康条件以诊所审核为准；最终金额取决于资格、获批项目、实际费用和书面协议。')"
          :sources="[
            { label: tt('Surrogate requirements', '代孕妈妈资格要求'), href: localePath('/surrogate-requirements') },
            { label: tt('Surrogate compensation', '代孕妈妈补偿'), href: localePath('/surrogate-compensation') },
            { label: tt('Surrogate process', '代孕妈妈流程'), href: localePath('/journey') },
            { label: tt('ASRM carrier guidance', 'ASRM 妊娠载体指南'), href: ASRM_URL },
          ]"
        />
      </div>

      <div class="relative mt-12 lg:mt-16">
        <!-- 吸顶目录 -->
        <nav class="sl-nav" :aria-label="tt('On this page', '本页内容')">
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

        <!-- 01 为什么选择代孕：左侧标题吸附，右侧四段编号正文 -->
        <section id="why" class="sl-band sl-band--cream scroll-mt-36">
          <div class="sl-wrap grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div class="self-start lg:sticky lg:top-44">
              <p class="sl-eyebrow">
                {{ pad(1) }} · {{ pageSections[0].label }}
              </p>
              <h2 class="sl-h2 mt-5">
                {{ tt('Why Women Become Surrogates', '为什么女性选择成为代孕妈妈') }}
              </h2>
              <p class="sl-lead mt-6 text-[#3c2415]/85">
                {{ tt('Explore what surrogacy means today, why women step forward, and how you stay in control at every stage.', '了解代孕的意义、女性选择代孕的原因，以及你如何在每个阶段保持掌控。') }}
              </p>
            </div>
            <div>
              <article
                v-for="(tab, index) in surrogacyTabs"
                :key="tab.id"
                class="sl-rule grid gap-5 py-9 md:grid-cols-[96px_1fr] first:border-t-0 lg:py-11 first:pt-0"
              >
                <span class="sl-num" aria-hidden="true">{{ pad(index + 1) }}</span>
                <div>
                  <p v-if="tab.heading !== tab.title" class="sl-label mb-2">
                    {{ tab.heading }}
                  </p>
                  <h3 class="sl-h3">
                    {{ tab.title }}
                  </h3>
                  <div class="mt-4 space-y-3.5">
                    <p v-for="paragraph in tab.content" :key="paragraph" class="sl-body">
                      {{ paragraph }}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <!-- 02 要求与资格：左侧深色清单面板，右侧三段分隔线正文 -->
        <section id="requirements" class="sl-band sl-band--paper scroll-mt-36">
          <div class="sl-wrap">
            <div class="max-w-3xl">
              <p class="sl-eyebrow">
                {{ pad(2) }} · {{ pageSections[1].label }}
              </p>
              <h2 class="sl-h2 mt-5">
                {{ tt('Surrogate Requirements & Qualifications', '代孕妈妈要求与资格') }}
              </h2>
            </div>
            <div class="grid mt-12 items-start gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
              <div>
                <article class="sl-panel-dark sl-on-dark p-8 lg:p-11">
                  <h3 class="sl-h3">
                    {{ requirementDropdowns[0].title }}
                  </h3>
                  <div class="mt-5 space-y-5">
                    <template v-for="(block, blockIndex) in requirementDropdowns[0].blocks" :key="`who-${blockIndex}`">
                      <p v-if="block.type === 'paragraph'" class="sl-body">
                        {{ block.text }}
                      </p>
                      <ul v-else-if="isListBlock(block)" class="list-none p-0 space-y-3.5">
                        <li v-for="item in block.items" :key="item" class="sl-check">
                          <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                          <span>{{ item }}</span>
                        </li>
                      </ul>
                    </template>
                  </div>
                  <NuxtLink :to="localePath('/be-surrogate')" class="sl-btn sl-btn--primary mt-9">
                    {{ tt('Start Application', '开始申请') }}
                    <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
                  </NuxtLink>
                </article>
                <article class="mt-10 px-1 lg:mt-12">
                  <h3 class="sl-h3">
                    {{ requirementDropdowns[3].title }}
                  </h3>
                  <div class="mt-4 space-y-4">
                    <template v-for="(block, blockIndex) in requirementDropdowns[3].blocks" :key="`beyond-${blockIndex}`">
                      <p v-if="block.type === 'paragraph'" class="sl-body">
                        {{ block.text }}
                      </p>
                    </template>
                  </div>
                  <!-- 2026-12-10：与要求页互链 -->
                  <NuxtLink :to="localePath('/surrogate-requirements')" class="sl-link mt-7">
                    {{ tt('See the full surrogate requirements', '查看完整的代孕妈妈要求') }}
                    <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
                  </NuxtLink>
                  <!-- 2026-12-11：链到本主题的文章（规格第 6 节） -->
                  <div class="mt-4">
                    <NuxtLink :to="localePath('/blog/Can-You-Become-a-Surrogate-in-California-Key-Requirements-Explained')" class="sl-link">
                      {{ tt('California surrogate requirements explained', '加州代孕妈妈关键要求详解') }}
                      <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
                    </NuxtLink>
                  </div>
                </article>
              </div>

              <div>
                <article
                  v-for="dropdown in requirementDropdowns.slice(1, 3)"
                  :key="dropdown.id"
                  class="sl-rule py-9 first:border-t-0 lg:py-10 first:pt-0"
                >
                  <h3 class="sl-h3">
                    {{ dropdown.title }}
                  </h3>
                  <div class="mt-4 space-y-4">
                    <template v-for="(block, blockIndex) in dropdown.blocks" :key="`${dropdown.id}-${blockIndex}`">
                      <p v-if="block.type === 'paragraph'" class="sl-body">
                        {{ block.text }}
                      </p>
                      <ul v-else-if="isListBlock(block)" class="grid list-none gap-x-8 gap-y-3 p-0 sm:grid-cols-2">
                        <li v-for="item in block.items" :key="item" class="sl-check">
                          <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                          <span>{{ item }}</span>
                        </li>
                      </ul>
                    </template>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <!-- 03 步骤与时间线：通栏编号行 -->
        <section id="journey" class="sl-band sl-band--cream scroll-mt-36">
          <div class="sl-wrap">
            <div class="grid items-end gap-8 lg:grid-cols-2 lg:gap-20">
              <div>
                <p class="sl-eyebrow">
                  {{ pad(3) }} · {{ pageSections[2].label }}
                </p>
                <h2 class="sl-h2 mt-5">
                  {{ tt('The Surrogate Process: Steps & Timeline', '代孕妈妈流程：步骤与时间线') }}
                </h2>
              </div>
              <p class="sl-body">
                {{ journeyIntro }}
              </p>
            </div>

            <ol class="mt-14 list-none p-0">
              <li
                v-for="(step, index) in journeySteps"
                :key="step.title"
                class="sl-rule grid grid-cols-[60px_1fr] items-center gap-x-4 gap-y-4 py-7 lg:grid-cols-[120px_0.82fr_1.18fr] lg:items-start lg:gap-10 lg:py-9"
              >
                <span class="sl-num" aria-hidden="true">{{ pad(index + 1) }}</span>
                <h3 class="sl-h3">
                  {{ step.title }}
                </h3>
                <ul class="col-span-2 list-none p-0 lg:col-span-1 space-y-2.5">
                  <li v-for="detail in step.details" :key="detail" class="sl-body flex items-start gap-3">
                    <span class="sl-dot" />
                    <span>{{ detail }}</span>
                  </li>
                </ul>
              </li>
            </ol>

            <div class="grid mt-4 gap-6 lg:grid-cols-2">
              <div class="sl-panel p-8 lg:p-10">
                <Icon name="radix-icons:calendar" class="h-7 w-7 text-[#c17c45]" />
                <div class="mt-5 space-y-3.5">
                  <p v-for="paragraph in timelineParagraphs" :key="paragraph" class="sl-body">
                    {{ paragraph }}
                  </p>
                </div>
              </div>
              <div class="sl-panel p-8 lg:p-10">
                <Icon name="radix-icons:chat-bubble" class="h-7 w-7 text-[#c17c45]" />
                <p class="sl-body mt-5">
                  {{ communicationParagraph }}
                </p>
              </div>
            </div>
            <!-- 2026-12-11：链到本主题的文章（规格第 6 节） -->
            <NuxtLink :to="localePath('/blog/How-to-Become-a-Surrogate-Step-by-Step-Guide')" class="sl-link mt-10">
              {{ tt('Read the step-by-step guide to becoming a surrogate', '阅读：如何成为代孕妈妈的分步指南') }}
              <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
            </NuxtLink>
          </div>
        </section>

        <!-- 04 补偿与福利：深色版块 + 大号金额 -->
        <section id="compensation" class="sl-band sl-band--dark scroll-mt-36">
          <span class="sl-rings top-24 hidden -left-72 lg:block" aria-hidden="true" />
          <div class="sl-wrap relative">
            <div class="grid items-end gap-8 lg:grid-cols-2 lg:gap-20">
              <div>
                <p class="sl-eyebrow">
                  {{ pad(4) }} · {{ pageSections[3].label }}
                </p>
                <h2 class="sl-h2 mt-5">
                  {{ tt('Compensation & Benefits', '补偿与福利') }}
                </h2>
              </div>
              <p class="sl-body">
                {{ tt('This section explains how surrogate pay works in Southern California, what is covered and how your payments are protected.', '2026 年客户费用说明列出 $50,000 基础补偿与预估 $11,000 福利支持方案，具体按资格、获批项目和书面协议执行。本节说明补偿如何支付、涵盖哪些内容以及如何保障款项。') }}
              </p>
            </div>

            <div class="sl-rule grid mt-14 gap-12 pt-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20 lg:pt-16">
              <div>
                <h3 class="sl-label">
                  {{ tt('Base Compensation', '基础补偿') }}
                </h3>
                <p class="mt-5 font-semibold font-display">
                  <span class="block text-[76px] leading-[0.9] lg:text-[132px]">$50,000</span>
                  <span class="mt-4 block text-[22px] text-[#e3b287] leading-snug lg:text-[30px]">{{ tt('base + estimated $11,000 support', '基础补偿 + 预估 $11,000 福利支持') }}</span>
                </p>
                <p class="sl-label mt-7">
                  {{ tt('First-time packages', '首次代孕常见区间') }}
                </p>
                <p class="sl-body mt-3 max-w-xl">
                  {{ tt('Our Southern California surrogate compensation packages are milestone-based, funded through secure escrow and clearly mapped out before you begin.', '南加州代孕补偿以里程碑发放，通过安全托管支付，开始前即可清晰了解。') }}
                </p>
              </div>
              <div>
                <div class="pb-8">
                  <div class="flex items-center gap-3">
                    <Icon name="radix-icons:calendar" class="h-5 w-5 text-[#e3b287]" />
                    <h3 class="sl-label">
                      {{ tt('Monthly Support', '月度支持') }}
                    </h3>
                  </div>
                  <p class="mt-4 text-[34px] font-semibold leading-none font-display lg:text-[42px]">
                    {{ tt('Ongoing', '持续') }}
                  </p>
                  <p class="mt-3 text-[14px] text-[#faf1e0]/70 font-bold">
                    {{ tt('Living stipends', '生活津贴') }}
                  </p>
                  <p class="sl-body mt-2">
                    {{ tt('Monthly stipends for everyday costs, plus maternity clothing and travel allowances.', '每月生活津贴，含孕期服装与出行补贴。') }}
                  </p>
                </div>
                <div class="sl-rule pt-8">
                  <div class="flex items-center gap-3">
                    <Icon name="radix-icons:heart" class="h-5 w-5 text-[#e3b287]" />
                    <h3 class="sl-label">
                      {{ tt('Additional Benefits', '额外福利') }}
                    </h3>
                  </div>
                  <p class="mt-4 text-[34px] font-semibold leading-none font-display lg:text-[42px]">
                    {{ tt('Comprehensive', '全面') }}
                  </p>
                  <p class="mt-3 text-[14px] text-[#faf1e0]/70 font-bold">
                    {{ tt('Full support', '完整支持') }}
                  </p>
                  <p class="sl-body mt-2">
                    {{ tt('Travel, childcare, bedrest support, and pumping supplies when needed.', '包含出行、托育、卧床支持及泵奶用品等。') }}
                  </p>
                </div>
              </div>
            </div>

            <div class="grid mt-16 gap-px overflow-hidden rounded-[28px] bg-[#faf1e0]/16 lg:grid-cols-2">
              <!-- Coverage -->
              <article class="bg-[#33200f] p-8 lg:p-11">
                <p class="sl-label">
                  {{ compensationTabs[0].title }}
                </p>
                <h3 class="sl-h3 mt-3">
                  {{ tt('What Surrogate Compensation Covers', '补偿覆盖范围') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p v-for="paragraph in compensationCoverParagraphs" :key="paragraph" class="sl-body">
                    {{ paragraph }}
                  </p>
                </div>
                <h4 class="sl-label mt-7">
                  {{ tt('Typical Inclusions', '常见包含项') }}
                </h4>
                <ul class="mt-4 list-none p-0 space-y-3">
                  <li v-for="item in typicalInclusions" :key="item" class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </article>

              <!-- Payments -->
              <article class="bg-[#33200f] p-8 lg:p-11">
                <p class="sl-label">
                  {{ compensationTabs[1].title }}
                </p>
                <h3 class="sl-h3 mt-3">
                  {{ tt('How Payments Work', '支付方式') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p v-for="paragraph in paymentsParagraphs" :key="paragraph" class="sl-body">
                    {{ paragraph }}
                  </p>
                </div>
                <h4 class="sl-label mt-7">
                  {{ tt('Payment Timeline', '付款时间线') }}
                </h4>
                <ol class="mt-4 list-none p-0 space-y-3">
                  <li v-for="(milestone, index) in milestonesList" :key="milestone" class="flex items-baseline gap-4 text-[15px] font-semibold leading-[1.5]">
                    <span class="w-7 shrink-0 text-[20px] text-[#e3b287] font-semibold leading-none font-display">{{ pad(index + 1) }}</span>
                    <span>{{ milestone }}</span>
                  </li>
                </ol>
              </article>

              <!-- Benefits -->
              <article class="bg-[#33200f] p-8 lg:p-11">
                <p class="sl-label">
                  {{ compensationTabs[2].title }}
                </p>
                <h3 class="sl-h3 mt-3">
                  {{ tt('Benefits That Make Life Easier', '让生活更轻松的福利') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p v-for="paragraph in benefitsIntroParagraphs" :key="paragraph" class="sl-body">
                    {{ paragraph }}
                  </p>
                  <p class="sl-body">
                    {{ benefitsClosingParagraph }}
                  </p>
                </div>
                <h4 class="sl-label mt-7">
                  {{ tt('Support Examples', '支持示例') }}
                </h4>
                <ul class="mt-4 list-none p-0 space-y-3">
                  <li v-for="item in supportExamples" :key="item" class="sl-check">
                    <Icon name="radix-icons:check-circled" class="sl-check__icon" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </article>

              <!-- Protection -->
              <article class="bg-[#33200f] p-8 lg:p-11">
                <p class="sl-label">
                  {{ compensationTabs[3].title }}
                </p>
                <h3 class="sl-h3 mt-3">
                  {{ tt('Legal, Insurance, and Protection', '法律、保险与保障') }}
                </h3>
                <div class="mt-4 space-y-3.5">
                  <p class="sl-body">
                    {{ legalProtectionParagraph }}
                  </p>
                  <p class="sl-body">
                    {{ experiencedCarrierParagraph }}
                  </p>
                </div>
                <h4 class="sl-label mt-7">
                  {{ tt('Our Promise', '我们的承诺') }}
                </h4>
                <div class="mt-4 space-y-3.5">
                  <p v-for="paragraph in clarityParagraphs" :key="paragraph" class="sl-body">
                    {{ paragraph }}
                  </p>
                </div>
              </article>
            </div>
            <!-- 2026-12-10：按映射方案决定 10，与补偿页互链 -->
            <NuxtLink :to="localePath('/surrogate-compensation')" class="sl-link mt-10">
              {{ tt('See the full surrogate compensation guide', '查看完整的代孕妈妈补偿指南') }}
              <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
            </NuxtLink>
            <!-- 2026-12-11：链到本主题的文章（规格第 6 节） -->
            <div class="mt-4">
              <NuxtLink :to="localePath('/blog/orange-county-surrogate-costs-surrogate-mother-pay-2025-guide')" class="sl-link">
                {{ tt('Orange County surrogate pay guide', '橙县代孕妈妈补偿指南') }}
                <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
              </NuxtLink>
            </div>
          </div>
        </section>

        <!-- 05 南加州服务地区：大字地名列表；与全州页 /become-surrogate-california 互链 -->
        <section id="areas" class="sl-band sl-band--sky scroll-mt-36">
          <div class="sl-wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p class="sl-eyebrow">
                {{ pad(5) }} · {{ pageSections[4].label }}
              </p>
              <h2 class="sl-h2 mt-5">
                {{ tt('Where in Southern California You Can Be a Surrogate', '在南加州哪些地区可以成为代孕妈妈') }}
              </h2>
              <p class="sl-body mt-6">
                {{ tt('Yunda Surrogacy reviews applications from surrogates across Southern California, including Los Angeles, Orange County, San Diego, and the Inland Empire cities of Riverside, Temecula, San Bernardino and Corona.', 'Yunda Surrogacy（孕达代孕）接受南加州各地代孕妈妈的申请，包括洛杉矶、橙县、圣地亚哥，以及内陆帝国的河滨（Riverside）、特曼库拉（Temecula）、圣贝纳迪诺和科罗纳。') }}
              </p>
              <p class="sl-body mt-3.5">
                {{ tt('You don’t need to live next to a fertility clinic. If you can travel for key appointments, our team coordinates local monitoring, travel arrangements and reimbursements.', '你无需居住在生殖诊所附近。只要可以配合关键就诊出行，我们会协调本地监测、出行安排与费用报销。') }}
              </p>
              <div class="sl-rule mt-9 pt-7">
                <p class="sl-body">
                  {{ tt('Live elsewhere in California?', '住在加州其他地区？') }}
                </p>
                <NuxtLink :to="localePath('/become-surrogate-california')" class="sl-link mt-3">
                  {{ tt('See the statewide guide: Become a Surrogate in California', '查看全州指南：在加州成为代孕妈妈') }}
                  <Icon name="radix-icons:arrow-right" class="h-4 w-4 shrink-0" />
                </NuxtLink>
              </div>
            </div>
            <ul class="list-none self-center p-0">
              <li
                v-for="area in serviceAreas"
                :key="area.name"
                class="sl-rule flex items-baseline justify-between gap-6 py-5 first:border-t-0 lg:py-6"
              >
                <span class="text-[30px] font-semibold leading-none font-display lg:text-[42px]">{{ area.name }}</span>
                <span v-if="area.region" class="sl-label shrink-0 text-right">{{ area.region }}</span>
              </li>
            </ul>
          </div>
        </section>

        <!-- 06 为什么选择 Yunda：错位描边照片 + 四条编号 -->
        <section id="why-yunda" class="sl-band sl-band--paper scroll-mt-36">
          <div class="sl-wrap">
            <div class="grid items-center gap-12 lg:grid-cols-[0.96fr_1.04fr] lg:gap-20">
              <div class="sl-frame sl-frame--left ml-5">
                <picture class="block">
                  <source srcset="/images/pages/become-a-surrogate/local-care.webp" type="image/webp">
                  <img
                    src="/images/pages/become-a-surrogate/local-care.jpg"
                    :alt="tt('Why Yunda Surrogacy', '为什么选择 Yunda Surrogacy')"
                    width="1280"
                    height="722"
                    class="sl-photo aspect-[4/3]"
                    loading="lazy"
                    decoding="async"
                  >
                </picture>
              </div>
              <div>
                <p class="sl-eyebrow">
                  {{ pad(6) }} · {{ pageSections[5].label }}
                </p>
                <h2 class="sl-h2 mt-5">
                  {{ tt('Why Yunda Surrogacy', '为什么选择 Yunda Surrogacy') }}
                </h2>
                <p class="sl-lead mt-6 text-[#3c2415]/85">
                  {{ tt('Yunda Surrogacy is a focused Southern California surrogacy program rather than a nationwide call center. You work with a small, local team that knows the clinics, hospitals and legal framework in this region.', 'Yunda Surrogacy 是扎根南加州的代孕项目，而不是全国呼叫中心。你将与熟悉本地区诊所、医院和法律体系的小型本地团队合作。') }}
                </p>
              </div>
            </div>
            <div class="grid mt-16 gap-x-16 md:grid-cols-2 lg:mt-20">
              <article
                v-for="(pillar, index) in yundaPillars"
                :key="pillar.title"
                class="sl-rule py-9 lg:py-10"
              >
                <span class="text-[22px] text-[#a8652f] font-semibold leading-none font-display" aria-hidden="true">{{ pad(index + 1) }}</span>
                <h3 class="sl-h3 mt-3">
                  {{ pillar.title }}
                </h3>
                <p class="sl-body mt-4">
                  {{ pillar.body }}
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>

      <!-- 结尾 CTA -->
      <section class="sl-band sl-band--dark text-center">
        <span class="sl-rings left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        <div class="sl-wrap relative">
          <div class="mx-auto max-w-3xl">
            <h2 class="sl-h2">
              {{ tt('Ready to Carry with Confidence?', '准备好自信开启代孕之旅？') }}
            </h2>
            <p class="sl-lead mx-auto mt-6 max-w-2xl text-[#faf1e0]/85">
              {{ tt('Start with a plan that centers your voice, honors your experience, and delivers for the family you choose to help.', '从一个以你为中心、尊重你的经验、并帮助你所选择家庭的计划开始。') }}
            </p>
            <div class="mt-10 flex flex-wrap justify-center gap-4">
              <NuxtLink :to="localePath('/be-surrogate')" class="sl-btn sl-btn--primary">
                {{ tt('Start Application', '开始申请') }}
                <Icon name="radix-icons:arrow-right" class="h-4 w-4" />
              </NuxtLink>
              <NuxtLink :to="localePath('/journey')" class="sl-btn sl-btn--ghost">
                {{ tt('Explore the Journey', '了解流程') }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<style src="@/assets/css/surrogate-landing.css"></style>

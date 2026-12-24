<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
// Vue composables are auto-imported in Nuxt 3
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import { useScrollAnimation } from '~/composables/useScrollAnimation'
import { buildCoreServicePageSchemas } from '~/utils/schema'

const ASRM_URL = 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/'

useScrollAnimation()

const { locale } = useI18n()
const localePath = useLocalePath()
const isZh = computed(() => (locale.value || '').startsWith('zh'))
const tt = (en: string, zh: string) => (isZh.value ? zh : en)

const ASSET = '/images/surrogate-requirements/redesign'

const pageTitle = computed(() =>
  tt(
    'Surrogate Requirements & Qualifications Before You Apply | Yunda Surrogacy',
    '代孕妈妈要求与资格：申请前先看 | Yunda Surrogacy',
  ),
)
const pageDescription = computed(() =>
  tt(
    'Yunda Surrogacy surrogate requirements: age 21–38, BMI under 32, at least one full-term pregnancy, U.S. citizen or permanent resident. See if you may qualify.',
    'Yunda Surrogacy（孕达代孕）代孕妈妈要求：年龄 21–38 岁、BMI 低于 32、至少一次足月妊娠、美国公民或永久居民。申请前先看你是否符合条件。',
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
      content: pageDescription.value,
    },
    {
      name: 'twitter:title',
      content: pageTitle.value,
    },
    {
      name: 'twitter:description',
      content: pageDescription.value,
    },
  ],
}))
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const sections = computed(() => [
  { id: 'intro', label: tt('Overview', '概览') },
  { id: 'quick-eligibility', label: tt('Quick Eligibility', '快速资格') },
  { id: 'medical-lifestyle', label: tt('Medical & Lifestyle', '医疗与生活方式') },
  { id: 'disqualify', label: tt('Disqualification Section', '不符合情况') },
  { id: 'process', label: tt('Screening Steps', '筛查步骤') },
  { id: 'how-to-apply', label: tt('How to Apply', '如何申请') },
  { id: 'before-apply', label: tt('Before You Apply', '申请之前') },
  { id: 'compensation', label: tt('Compensation & Support', '补偿与支持') },
  { id: 'faq', label: tt('FAQ', '常见问题') },
])

const activeSection = ref(sections.value[0].id)
const navScroller = ref<HTMLElement | null>(null)

function pad(value: number) {
  return String(value).padStart(2, '0')
}

// 各版块的眉标沿用吸顶目录里的序号和名称，不新增文案
function sectionMeta(id: string) {
  const index = sections.value.findIndex(section => section.id === id)
  return { num: pad(index + 1), label: sections.value[index]?.label || '' }
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

// 跳转位置由 ip-guide.css 的 scroll-margin-top 让出固定页头和吸顶目录
function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el)
    el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
}

// 当前版块 = 顶边已经越过吸顶目录下沿的最后一个锚点
function updateActiveSection() {
  const threshold = 200
  let current = sections.value[0].id
  for (const section of sections.value) {
    const element = document.getElementById(section.id)
    if (element && element.getBoundingClientRect().top <= threshold)
      current = section.id
  }
  activeSection.value = current
}

let scrollFrame = 0

function handleScroll() {
  if (scrollFrame)
    return
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0
    updateActiveSection()
  })
}

// 手机上目录横向滚动时，让当前项保持可见
watch(activeSection, (id) => {
  const scroller = navScroller.value
  const item = scroller?.querySelector<HTMLElement>(`[data-anchor="${id}"]`)
  if (!scroller || !item || scroller.scrollWidth <= scroller.clientWidth)
    return
  const offset = item.getBoundingClientRect().left - scroller.getBoundingClientRect().left
  const inset = Number.parseFloat(getComputedStyle(scroller).paddingLeft) || 20
  scroller.scrollTo({ left: scroller.scrollLeft + offset - inset, behavior: scrollBehavior() })
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll, { passive: true })
  updateActiveSection()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
  if (scrollFrame)
    window.cancelAnimationFrame(scrollFrame)
})

// 首屏下沿「私密资格审核」后面的四个主题（原来各配一个小图标，2026-12-12 改版去掉图标）
const reviewTopics = computed(() => [
  tt('Age', '年龄'),
  tt('Health', '健康'),
  tt('Support', '支持'),
  tt('Screening readiness', '筛查准备'),
])

const quickEligibilityCards = computed(() => [
  {
    icon: `${ASSET}/s3-1.png`,
    title: tt('Core Surrogate Requirements', '核心代孕妈妈要求'),
    items: [
      tt('Age 21–38 for most Yunda Surrogacy surrogate candidates, subject to clinic review.', '年龄 21–38 岁（多数孕达代孕候选人范围，以诊所审核为准）。'),
      tt('At least one full-term pregnancy with no major complications.', '至少一次足月顺产或剖腹产史，无重大妊娠并发症。'),
      tt('BMI under 32, subject to clinic review.', 'BMI 低于 32，以诊所审核为准。'),
      tt('No smoking, vaping, or drug use.', '不吸烟、不电子烟、不使用毒品。'),
      tt('Reliable transportation and a stable schedule.', '交通可靠且日程稳定。'),
      tt('These are baseline surrogate requirements and surrogate qualifications, not a final approval decision.', '以上是基础代孕要求与资格，不代表最终批准。'),
    ],
  },
  {
    icon: `${ASSET}/s3-2.png`,
    title: tt('Citizenship & Location', '国籍与居住地'),
    items: [
      tt('U.S. citizens or permanent residents may be reviewed.', '美国公民或永久居民可进入审核。'),
      tt('You live in a state where clinics and attorneys can support the process.', '居住在诊所与律师可支持流程的州。'),
      tt('You can travel for screening and embryo transfer when needed.', '可在需要时出行完成筛查与胚胎移植。'),
      tt('State rules and logistics are part of the requirements for surrogate candidates.', '州法规与执行条件也是候选人要求的一部分。'),
    ],
  },
  {
    icon: `${ASSET}/s3-3.png`,
    title: tt('Health & Lifestyle Fit', '健康与生活方式匹配'),
    items: [
      tt('You manage health conditions under a doctor’s care.', '如有健康状况，需在医生管理下稳定。'),
      tt('You wait until breastfeeding has ended before medications and embryo transfer.', '哺乳结束后再开始用药与胚胎移植。'),
      tt('You keep a healthy routine around sleep, nutrition, and movement.', '保持健康作息：睡眠、营养与运动。'),
      tt('This profile supports safer gestational surrogacy and stronger surrogate qualifications.', '这样的状态支持更安全的妊娠代孕和更好的资格。'),
    ],
  },
  {
    icon: `${ASSET}/s3-4.png`,
    title: tt('Support & Readiness', '支持与准备度'),
    items: [
      tt('Your home offers steady support.', '家庭支持稳定。'),
      tt('A partner, family member, or trusted support person can help with rides and childcare.', '伴侣、家人或可信赖的支持者能协助接送与托育。'),
      tt('You feel ready for appointments, communication, and matching with intended parents.', '准备好就诊、沟通并与准父母匹配。'),
      tt('You understand the commitment before you apply to become a surrogate.', '在申请成为代孕妈妈前理解这份承诺。'),
    ],
  },
])

// 2026-12-09：由 /eligibility 并入的「基础要求」清单。年龄、BMI、身份、分娩史四项以申请页文案（pages/be-surrogate/_/translation.ts 的 ifYouAreItems）为准，用户当日确认；
// 「无犯罪记录」一项与本页不一致，未搬（见工单）。
const basicRequirementsLead = computed(() => tt(
  'To support a healthy and secure journey, our surrogate requirements start with a few minimum standards. If you’re asking what are the requirements to be a surrogate, here are the basics:',
  '为保障旅程健康且安全，我们会先看几项最低标准。如果你在问“成为代孕妈妈需要什么条件”，这里是核心基础：',
))
const basicRequirementItems = computed(() => [
  tt('Be 21 to 38 years old, subject to clinic review', '年龄 21–38 岁，以诊所审核为准'),
  tt('Have a BMI under 32', 'BMI 低于 32'),
  tt('Have had at least one full-term pregnancy, with no major complications', '至少有一次足月顺产或剖腹产史，无重大妊娠并发症'),
  tt('Live in a stable home with reliable support', '拥有稳定的家庭环境与可靠的支持系统'),
  tt('Be a U.S. citizen or permanent resident', '为美国公民或永久居民'),
  tt('Live a healthy lifestyle, including being a non-smoker', '生活方式健康，包括不吸烟'),
])
const basicRequirementsOutro = computed(() => tt(
  'These requirements to be a surrogate help protect you, the baby, and the intended parents from the very beginning.',
  '这些代孕妈妈要求从一开始就用于保护你、宝宝以及准父母。',
))

/**
 * 2026-12-24：按 GEO 提示词结果新增的两段直接答案（EN-SU-03“需要什么条件”、EN-SU-07“剖宫产或 BMI 超过 30”）。
 * 只用本页已经写着的条件，并写明由谁确认；没有新增医学表述。
 * 剖宫产和分娩次数上限、间隔、用药等要等医学审核后再加，见
 * seo-project/05-content/briefs/2026-12-24-surrogate-medical-framework-for-review.md。
 */
const requirementsAnswer = computed(() => ({
  eyebrow: tt('Direct answer', '直接答案'),
  title: tt('What are the requirements to be a surrogate?', '成为代孕妈妈需要什么条件？'),
  answer: tt(
    'Yunda Surrogacy’s baseline requirements are age 21–38, a BMI under 32, at least one full-term pregnancy with no major complications, U.S. citizenship or permanent residency, and no smoking, vaping or drug use. Age and BMI are subject to clinic review. These are baseline requirements, not a final approval: the IVF clinic decides medical clearance after reviewing your OB records and screening results.',
    'Yunda Surrogacy（孕达代孕）的基础条件是：年龄 21–38 岁，BMI 低于 32，至少一次无重大并发症的足月妊娠，美国公民或永久居民，不吸烟、不用电子烟、不使用毒品。年龄和 BMI 以诊所审核为准。这些是基础条件，不是最终批准：医学上是否通过，由 IVF 诊所在审核产科病历和筛查结果之后决定。',
  ),
  columns: [
    tt('Requirement', '条件'),
    tt('Yunda Surrogacy baseline', '孕达代孕的基础标准'),
    tt('Who confirms it', '由谁确认'),
  ],
  rows: [
    [tt('Age', '年龄'), tt('21–38', '21–38 岁'), tt('The IVF clinic', 'IVF 诊所')],
    [tt('BMI', 'BMI'), tt('Under 32. A BMI of 32 or higher is listed as a temporary delay', '低于 32；达到或超过 32 列为临时延后'), tt('The IVF clinic, at medical screening', 'IVF 诊所在医学筛查时审核')],
    [tt('Pregnancy history', '妊娠史'), tt('At least one full-term pregnancy with no major complications', '至少一次足月妊娠，无重大并发症'), tt('The IVF clinic, from your OB records', 'IVF 诊所审核产科病历')],
    [tt('Status', '身份'), tt('U.S. citizen or permanent resident', '美国公民或永久居民'), tt('Yunda Surrogacy, at the first review', '孕达代孕初审')],
    [tt('Lifestyle', '生活方式'), tt('No smoking, vaping or drug use', '不吸烟、不用电子烟、不使用毒品'), tt('The clinic, at screening', '诊所筛查')],
    [tt('Transportation and schedule', '交通和时间'), tt('Reliable transportation and a stable schedule; able to travel for screening and embryo transfer when needed', '交通可靠、日程稳定，需要时可以出行完成筛查和胚胎移植'), tt('Yunda Surrogacy, at the first review', '孕达代孕初审')],
    [tt('Support at home', '家庭支持'), tt('A stable home with reliable support', '稳定的家庭环境和可靠的支持'), tt('Reviewed in the psychological evaluation', '心理评估时了解')],
    [tt('Screening', '筛查'), tt('Willing to complete OB records review, medical screening, a psychological evaluation, a background check, and legal and insurance review', '愿意完成产科病历审核、医学筛查、心理评估、背景调查，以及法律和保险审核'), tt('The clinic, a licensed mental health professional, independent attorneys and insurance professionals', '诊所、持证心理健康专业人士、独立律师和保险专业人士')],
  ],
  footnote: tt(
    'These are Yunda Surrogacy’s baseline requirements as listed on this page on December 24, 2026. Final eligibility depends on OB records, clinic medical clearance, psychological screening, legal review, insurance review, and program requirements.',
    '以上是本页 2026 年 12 月 24 日列出的孕达代孕基础条件。最终资格取决于产科病历、诊所医疗清关、心理筛查、法律审核、保险审查和项目要求。',
  ),
}))

const csectionBmiAnswer = computed(() => ({
  eyebrow: tt('C-section and BMI', '剖宫产与 BMI'),
  title: tt('Can you be a surrogate after a C-section or with a BMI over 30?', '有剖宫产史，或者 BMI 超过 30，还能做代孕妈妈吗？'),
  answer: tt(
    'Sometimes, yes. A prior C-section does not rule you out as a surrogate by itself, and Yunda Surrogacy’s BMI baseline is under 32, not 30. The IVF clinic makes the final decision after reviewing your OB and delivery records.',
    '有些情况下可以。有剖宫产史不等于不能申请做代孕妈妈；Yunda Surrogacy（孕达代孕）的 BMI 基础条件是低于 32，不是 30。最终由 IVF 诊所在审核你的产科和分娩记录之后决定。',
  ),
  columns: [
    tt('Your situation', '你的情况'),
    tt('What is reviewed', '看什么'),
    tt('Who decides', '由谁决定'),
  ],
  rows: [
    [tt('A prior C-section', '有过剖宫产'), tt('How many C-sections you have had, how you healed, and whether your prior pregnancies were otherwise uncomplicated', '剖宫产的次数、恢复情况，以及既往妊娠是否总体平稳'), tt('The IVF clinic, after reviewing your OB and delivery records', 'IVF 诊所审核产科和分娩记录后决定')],
    [tt('A BMI of 30 or 31', 'BMI 是 30 或 31'), tt('Your BMI against the baseline of under 32; 30 and 31 are within it', '对照“低于 32”的基础条件；30 和 31 在范围之内'), tt('The IVF clinic, at medical screening', 'IVF 诊所在医学筛查时审核')],
    [tt('A BMI of 32 or higher', 'BMI 达到或超过 32'), tt('Listed as a temporary delay, not a permanent disqualification', '列为临时延后，不是永久不符合'), tt('The IVF clinic', 'IVF 诊所')],
  ],
  // 2026-12-24 第二步：用户当晚说明医学框架已确认后加的四条说明（框架 A1、A3、B1、B2）。
  // ASRM 的两处表述 2026-12-24 对照原文核对过；项目自己的剖宫产和分娩次数上限没有拿到数字，没有写。
  notes: [
    tt(
      'The 2022 recommendations of the American Society for Reproductive Medicine (ASRM) say a gestational carrier should ideally have had at least one term, uncomplicated pregnancy, and ideally no more than five previous deliveries or three cesarean deliveries. These are a professional society’s recommendations, not Yunda Surrogacy’s or any one clinic’s cutoff. A clinic may set a stricter limit, and the IVF clinic decides.',
      '美国生殖医学学会（ASRM）2022 年的建议是：妊娠载体（即代孕妈妈）最好有过至少一次足月、无并发症的妊娠，既往分娩总数最好不超过 5 次，剖宫产最好不超过 3 次。这是学会的建议，不是孕达代孕或某一家诊所的标准；诊所的上限可能更严，最终由 IVF 诊所判定。',
    ),
    tt(
      'With a prior C-section, the clinic reviews the operative report: how many you have had, the type of uterine incision, how you healed, and how long ago your last delivery was.',
      '有剖宫产史时，诊所会看手术记录：做过几次、子宫切口的类型、恢复情况，以及距离上次分娩多久。',
    ),
    tt(
      'ASRM’s 2022 committee opinion does not set a BMI number; each IVF clinic sets its own limit. Yunda Surrogacy’s baseline is a BMI under 32, subject to clinic review.',
      'ASRM 2022 年的这份建议没有给出 BMI 数字，BMI 上限由各家 IVF 诊所自己定。孕达代孕的基础条件是 BMI 低于 32，以诊所审核为准。',
    ),
    tt(
      'If your BMI is 32 or higher, you can apply again once it is under 32. The height and weight measured at the clinic’s screening are the ones that count.',
      'BMI 达到或超过 32 的申请人，降到 32 以下后可以重新申请；以诊所筛查时测量的身高体重为准。',
    ),
  ],
  footnote: tt(
    'Based on the requirements listed on this page and on ASRM’s 2022 committee opinion, both read December 24, 2026. Yunda Surrogacy is not a medical provider; the IVF clinic decides medical clearance.',
    '依据本页列出的条件和 ASRM 2022 年的委员会意见，均为 2026 年 12 月 24 日查阅。孕达代孕不是医疗机构，医学上是否通过由 IVF 诊所决定。',
  ),
  linkLabel: tt('See what screening involves', '了解筛查包括什么'),
  sourcesLabel: tt('Source:', '来源：'),
  sources: [
    { label: tt('ASRM, Recommendations for practices using gestational carriers (2022)', 'ASRM 妊娠载体指南（2022 年委员会意见，英文）'), href: ASRM_URL },
  ],
}))

// 首屏清单里的年龄和 BMI 数字单独放大显示；只拆分渲染，文字和顺序不变
const FIGURE_PATTERN = /(21 to 38|under 32|21–38|32)/

function figureParts(text: string) {
  return text
    .split(FIGURE_PATTERN)
    .filter(Boolean)
    .map(part => ({ text: part, figure: FIGURE_PATTERN.test(part) }))
}

const medicalLifestyleCards = computed(() => [
  {
    title: tt('Reproductive History & Overall Health', '生育史与整体健康'),
    body: tt('You meet the surrogacy requirements best when you have at least one full-term birth and stable prenatal records. Clinics review C-section history, pregnancy complications, cycle regularity, and current health to confirm surrogate qualifications for gestational surrogacy.', '至少一次足月分娩并有稳定产检记录，最符合代孕要求。诊所会审核剖宫产史、妊娠并发症、月经规律与当前健康，以确认妊娠代孕资格。'),
  },
  {
    title: tt('Medical Screening', '医学筛查'),
    body: tt('Your screening starts with OB records. The clinic reviews your pregnancy history and current health, then schedules medical exams for you and, when needed, your partner. Doctors decide whether you meet transfer criteria and issue medical clearance before matching.', '筛查从产科病历开始。诊所审核孕产史与当前健康，随后为你（必要时含伴侣）安排体检。医生判断是否符合移植标准，并在匹配前出具医疗清关。'),
  },
  {
    title: tt('Mental Health & Support', '心理健康与支持'),
    body: tt('You meet with a licensed therapist to review support, expectations, motivation, and stress management. This helps confirm that becoming a surrogate is emotionally and practically appropriate before the journey moves forward.', '你将与持证心理咨询师面谈，评估支持系统、期望、动机与压力管理，确认成为代孕妈妈在情感和实际层面都合适后再推进。'),
  },
])

// 2026-12-09：并入 /eligibility 的「常见不符合因素」清单，与本页原有两张卡合成一份，不重复列。
// BMI 用用户确认的「低于 32」；「抗抑郁药」「经济稳定」两项与本页不一致，未搬（见工单）。
const disqualifyCards = computed(() => [
  {
    tone: 'stop',
    title: tt('Possible Disqualifying Factors', '可能导致不通过的因素'),
    lead: tt(
      'If you’re asking what disqualifies you from being a surrogate, these are some common reasons someone may not qualify:',
      '如果你在问“哪些情况会影响成为代孕妈妈”，以下是较常见的不符合原因：',
    ),
    items: [
      tt('Never having given birth', '从未有过分娩经历'),
      tt('Serious complications in previous pregnancies', '既往妊娠中出现过严重并发症'),
      tt('Uncontrolled medical conditions', '未控制的疾病'),
      tt('Current nicotine or drug use', '当前使用尼古丁或药物'),
      tt('No steady support at home', '缺乏稳定的家庭支持'),
      tt('Living in a state that restricts surrogacy (our team can help verify)', '居住在限制代孕的州（我们的团队可协助核实）'),
      tt('Unsafe logistics or legal constraints', '执行条件不安全或存在法律限制'),
      tt('Clinic concerns after records review', '病历审核后诊所提出顾虑'),
    ],
  },
  {
    tone: 'wait',
    title: tt('Temporary Delays', '临时延后'),
    lead: tt('Temporary delays may include:', '临时延后的情况可能包括：'),
    items: [
      tt('Breastfeeding', '哺乳期'),
      tt('Recent childbirth', '刚分娩'),
      tt('Recent tattoos or piercings', '近期纹身或穿孔'),
      tt('Pending records', '病历待补'),
      tt('BMI of 32 or higher', 'BMI 达到或超过 32'),
    ],
  },
])

const processSteps = computed(() => [
  {
    icon: `${ASSET}/s6-1.png`,
    title: tt('Records Review & Medical Screening', '病历审核与医学筛查'),
    text: tt('Yunda Surrogacy starts with your OB records. The clinic checks your pregnancy history and current health to confirm surrogate qualifications.', '孕达代孕从产科病历开始，诊所核查孕产史与当前健康以确认资格。'),
  },
  {
    icon: `${ASSET}/s6-2.png`,
    title: tt('Psychological Evaluation', '心理评估'),
    text: tt('You meet with a licensed therapist to review expectations, support, motivation, and readiness.', '与持证心理咨询师面谈，评估期望、支持、动机与准备度。'),
  },
  {
    icon: `${ASSET}/s6-3.png`,
    title: tt('Legal Clearance', '法律清关'),
    text: tt('After medical clearance, attorneys draft and review your contract and insurance documents.', '医疗清关后，律师起草并审核合同与保险文件。'),
  },
  {
    icon: `${ASSET}/s6-4.png`,
    title: tt('Cycle Prep & Embryo Transfer', '周期准备与胚胎移植'),
    text: tt('Your doctor starts pre-transfer medications and monitoring before embryo transfer.', '医生在胚胎移植前启动移植前用药与监测。'),
  },
  {
    icon: `${ASSET}/s6-5.png`,
    title: tt('Pregnancy Monitoring', '妊娠监测'),
    text: tt('After transfer, you complete HCG testing, heartbeat confirmation, and ongoing OB care.', '移植后完成 HCG 检测、心跳确认与持续产检。'),
  },
  {
    icon: `${ASSET}/s6-6.png`,
    title: tt('Ongoing Coordination', '持续协调'),
    text: tt('A dedicated project manager helps with schedules, milestone reminders, updates, and support.', '专属项目经理协助排期、里程碑提醒、进度更新与支持。'),
  },
])

// 2026-12-09：由 /eligibility 并入的申请步骤（不含与本页不一致的数字标准和时长）。
const applyFlowSteps = computed(() => [
  tt('Apply', '申请'),
  tt('Pre-Qualify', '预评估'),
  tt('Consult', '咨询'),
  tt('Screening', '筛查'),
  tt('Match', '匹配'),
  tt('Start the Journey', '开启旅程'),
])

const applySteps = computed(() => [
  {
    title: tt('Step 1 — Initial surrogate application', '步骤 1 — 初始申请'),
    body: tt(
      'To apply to be a surrogate, start with the surrogate application. This first step covers basic contact info, where you live, your pregnancy history, and a few health and lifestyle questions.',
      '想申请成为代孕妈妈，先从代孕妈妈申请开始。第一步包括基础联系方式、居住地、既往妊娠经历，以及少量健康与生活方式问题。',
    ),
  },
  {
    title: tt('Step 2 — Secure follow-up and portal tasks', '步骤 2 — 安全补充与门户任务'),
    body: tt(
      'After your surrogate application, we’ll send secure next steps. This may include uploading records, confirming medications, and answering a few follow-up questions. These portal tasks help us review eligibility and guide you through the process to become a surrogate.',
      '提交申请后，我们会发送后续的安全步骤。通常包括上传记录、确认用药信息，以及补充少量问题。这些门户任务有助于我们审核资格，并引导你完成成为代孕妈妈的流程。',
    ),
  },
  {
    title: tt('Step 3 — Consultation (your questions + your timeline)', '步骤 3 — 咨询沟通（你的问题 + 你的时间线）'),
    body: tt(
      'Next, you’ll have a consultation to talk through the journey, your support system, and what you can expect. We’ll review your goals, explain screening and matching, and make sure you feel comfortable before moving forward. This step keeps the process clear, respectful, and steady.',
      '接下来会安排咨询，沟通旅程节奏、你的支持系统，以及你将会经历什么。我们会一起确认你的目标，说明筛查与匹配逻辑，并在你进入下一步前确保你感到舒适和安心。这一步让流程保持清晰、尊重且稳定。',
    ),
  },
])

const beforeApplyItems = computed(() => [
  {
    title: tt('Application Is Not a Commitment', '申请不代表承诺'),
    body: tt('Starting the application simply opens a private eligibility review. You can ask questions and decide whether to continue before any agreement is signed.', '开始申请只是开启一次私密资格审核。在签署任何协议前，你都可以提问并决定是否继续。'),
  },
  {
    title: tt('Expect a Detailed Application', '申请表比较详细'),
    body: tt('The surrogate application asks about contact details, pregnancy history, health, lifestyle, preferences, legal/admin items, photos, and consent. Your draft is saved as you move through the form.', '申请会询问联系方式、孕产史、健康、生活方式、偏好、法律/行政事项、照片和同意条款。填写过程中草稿会自动保存。'),
  },
  {
    title: tt('Your Information Is Reviewed Privately', '你的信息将被私密审核'),
    body: tt('Yunda Surrogacy reviews your information for eligibility and next-step coordination. If you may qualify, a coordinator explains records review, screening, legal, insurance, escrow, and matching.', '孕达代孕审核你的信息以评估资格并协调下一步。若可能符合条件，协调员会为你说明病历审核、筛查、法律、保险、托管与匹配。'),
  },
])

const faqItems = computed(() => [
  {
    question: tt('What are the basic requirements to be a surrogate?', '成为代孕妈妈的基本要求是什么？'),
    // 2026-12-24：改成带数字的回答（原来只列类别）。数字与首屏清单、下一条问答一致
    answer: tt('Yunda Surrogacy’s baseline requirements are age 21–38, a BMI under 32, at least one full-term pregnancy with no major complications, U.S. citizenship or permanent residency, and no smoking, vaping or drug use. Candidates also need reliable transportation, support at home, and readiness for medical, psychological, legal, and insurance screening. Age and BMI are subject to clinic review, and the IVF clinic decides medical clearance.', '孕达代孕的基础条件是：年龄 21–38 岁，BMI 低于 32，至少一次无重大并发症的足月妊娠，美国公民或永久居民，不吸烟、不用电子烟、不使用毒品。另外需要交通可靠、有家庭支持，并为医学、心理、法律和保险筛查做好准备。年龄和 BMI 以诊所审核为准，医学上是否通过由 IVF 诊所决定。'),
  },
  {
    question: tt('What are the surrogate qualifications for age, BMI, and birth history?', '年龄、BMI 和分娩史的资格标准是什么？'),
    answer: tt('Yunda Surrogacy generally reviews candidates ages 21–38, at least one full-term pregnancy with no major complications, and BMI under 32. OB records, current health, medications, prior complications, and clinic guidance also matter.', '孕达代孕一般审核 21–38 岁、至少一次足月顺产或剖腹产史且无重大妊娠并发症、BMI 低于 32 的候选人。产科病历、当前健康、用药、既往并发症和诊所意见也很重要。'),
  },
  {
    question: tt('What can disqualify someone from becoming a surrogate?', '哪些情况会导致无法成为代孕妈妈？'),
    answer: tt('Possible disqualifying factors include uncontrolled medical conditions, severe pregnancy complications, current nicotine or drug use, unsafe logistics, legal constraints, or clinic concerns after records review.', '可能包括未控制的疾病、严重妊娠并发症、当前使用尼古丁或药物、执行条件不安全、法律限制，或病历审核后诊所提出的顾虑。'),
  },
  {
    question: tt('Can I apply if I am breastfeeding or recently gave birth?', '哺乳期或刚生完孩子可以申请吗？'),
    answer: tt('You may be able to start a conversation, but clinics usually wait until breastfeeding has ended and your body has had enough recovery time before medications and embryo transfer.', '可以先开始沟通，但诊所通常会等哺乳结束、身体充分恢复后，再开始用药与胚胎移植。'),
  },
  {
    question: tt('Do I have to be a U.S. citizen to meet surrogate requirements?', '必须是美国公民才符合代孕妈妈要求吗？'),
    answer: tt('Yunda Surrogacy reviews U.S. citizens and permanent residents. Your state, travel ability, identity or residency status, and legal logistics all affect whether you can move forward.', '孕达代孕审核美国公民及永久居民。所在州、出行能力、身份或居住状态及法律执行条件都会影响能否推进。'),
  },
  {
    question: tt('What happens after I start the surrogate application?', '开始申请后会发生什么？'),
    answer: tt('Yunda Surrogacy privately reviews your information. If you may qualify, a coordinator follows up to explain OB records review, medical screening, psychological evaluation, legal coordination, insurance review, escrow payment protection, and matching.', '孕达代孕会私密审核你的信息。若可能符合条件，协调员会跟进说明产科病历审核、医学筛查、心理评估、法律协调、保险审查、托管付款保障与匹配。'),
  },
])

// 2026-12-09：由 /eligibility 并入的常见问题（只搬不含冲突数字的条目）。
const mergedEligibilityFaqItems = computed(() => [
  {
    question: tt('What is the surrogate age limit?', '代孕妈妈年龄限制是多少？'),
    answer: tt('Yunda Surrogacy generally reviews candidates ages 21–38. Most programs use a set age range because pregnancy risk changes over time. Your clinic will confirm eligibility based on age, health, and prior pregnancy history.', '孕达代孕一般审核 21–38 岁的候选人。多数项目会设置年龄范围，因为妊娠风险会随时间变化。最终是否符合资格，仍由诊所结合年龄、健康状况与既往妊娠史确认。'),
  },
  {
    question: tt('Can I apply if I’m under 21?', '未满 21 岁可以申请吗？'),
    answer: tt('Usually no. Age minimums exist to protect your health and support safer pregnancy outcomes.', '通常不可以。最低年龄门槛是为了更好保护你的健康，并支持更安全的妊娠结局。'),
  },
  {
    question: tt('How many times can you be a surrogate?', '一个人最多可以做几次代孕妈妈？'),
    // 2026-12-24 第二步：末尾补 ASRM 的参考（框架 A1）
    answer: tt('There’s no single universal number. It depends on your overall pregnancy history, recovery, and the clinic’s medical assessment for another journey. For reference, the American Society for Reproductive Medicine (ASRM) recommends that a gestational carrier ideally have had no more than five previous deliveries or three cesarean deliveries.', '没有统一的固定次数。需要根据你的整体妊娠史、恢复情况以及诊所对再次旅程的医学评估来判断。作为参考，美国生殖医学学会（ASRM）建议妊娠载体（即代孕妈妈）的既往分娩总数最好不超过 5 次，剖宫产最好不超过 3 次。'),
  },
  {
    question: tt('If I’ve had a C-section, can I still be a surrogate?', '如果我有剖宫产经历，还能做代孕妈妈吗？'),
    // 2026-12-24 第二步：末尾补 ASRM 的参考（框架 A1）
    answer: tt('Sometimes yes. Clinics look at how many C-sections you’ve had, how you healed, and whether your prior pregnancies were otherwise uncomplicated. For reference, the American Society for Reproductive Medicine (ASRM) recommends ideally no more than three cesarean deliveries, and a clinic may set a stricter limit.', '有些情况下可以。诊所会重点评估剖宫产次数、恢复情况，以及既往妊娠是否总体平稳。作为参考，美国生殖医学学会（ASRM）建议剖宫产最好不超过 3 次，诊所的上限可能更严。'),
  },
  // 2026-12-24：新增（EN-SU-07）。只用本页已有的 BMI 条件和“临时延后”的说法
  {
    question: tt('Can I be a surrogate if my BMI is over 30?', 'BMI 超过 30 可以做代孕妈妈吗？'),
    answer: tt('Yunda Surrogacy’s baseline is a BMI under 32, subject to clinic review, so a BMI of 30 or 31 is within the baseline. A BMI of 32 or higher is listed as a temporary delay, not a permanent disqualification. The IVF clinic reviews BMI at medical screening and makes the final decision. The American Society for Reproductive Medicine (ASRM) does not set a BMI number in its 2022 committee opinion on gestational carriers, and each IVF clinic sets its own limit. If your BMI is 32 or higher, you can apply again once it is under 32.', '孕达代孕的基础条件是 BMI 低于 32，以诊所审核为准，所以 BMI 30 或 31 在基础条件之内。BMI 达到或超过 32 列为临时延后，不是永久不符合。BMI 由 IVF 诊所在医学筛查时审核，最终由诊所决定。美国生殖医学学会（ASRM）2022 年关于妊娠载体的委员会意见没有给出 BMI 数字，上限由各家 IVF 诊所自己定。BMI 达到或超过 32 的，降到 32 以下后可以重新申请。'),
  },
  {
    question: tt('What if I had complications in a past pregnancy?', '如果过去妊娠有并发症怎么办？'),
    answer: tt('Serious prior complications can affect eligibility, because safety comes first. A records review helps the clinic decide what’s medically reasonable.', '严重既往并发症可能影响资格，因为安全始终是第一位。通过病历审核，诊所会判断医学上是否适合继续。'),
  },
  {
    question: tt('How long should it be since my last pregnancy?', '距离上次妊娠多久更合适？'),
    answer: tt('Clinics usually want enough recovery time before starting a new journey. The exact timing depends on your delivery and postpartum health.', '诊所通常希望有足够恢复时间后再开始新旅程。具体间隔需要结合你的分娩方式与产后恢复状况。'),
  },
  {
    question: tt('What if I live in a state that restricts surrogacy?', '如果我住在限制代孕的州怎么办？'),
    answer: tt('Some states have legal or practical barriers. Our team can help verify your state and explain your options before you apply.', '部分州在法律或实操上存在限制。我们的团队可以先帮你核实所在州，并在申请前说明可行选项。'),
  },
])

const allFaqItems = computed(() => [...faqItems.value, ...mergedEligibilityFaqItems.value])

const surrogateRequirementItemNames = [
  'Records Review & Medical Screening',
  'Psychological Evaluation',
  'Legal Clearance',
  'Cycle Prep & Embryo Transfer',
  'Pregnancy Monitoring',
  'Ongoing Coordination',
]

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: '/surrogate-requirements',
  name: 'Surrogate Requirements & Qualifications: See If You May Qualify Before You Apply',
  description: pageDescription.value,
  dateModified: '2026-12-24',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  about: 'Gestational carrier requirements and surrogate qualifications',
  audience: 'Potential gestational carriers / surrogate applicants',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  service: {
    name: 'Gestational Carrier Requirements and Qualification Review',
    serviceType: 'Gestational carrier eligibility and qualification guidance',
    areaServed: ['California', 'United States'],
    audience: 'Potential gestational carriers / surrogate applicants',
    description: 'Guidance for potential gestational carriers on surrogate requirements, qualifications, medical and lifestyle criteria, disqualifying factors, medical clearance, psychological evaluation, legal clearance, cycle preparation, embryo transfer, pregnancy monitoring, and ongoing coordination.',
  },
  breadcrumbs: [
    { name: 'Home', url: '/' },
    { name: 'For Surrogates', url: '/surrogates' },
    { name: 'Surrogate Requirements', url: '/surrogate-requirements' },
  ],
  faqs: allFaqItems.value,
  itemList: {
    name: 'Screening & Clearance Steps: IVF Surrogacy Process',
    items: [
      ...surrogateRequirementItemNames.map((name, index) => ({
        position: index + 1,
        name,
        description: processSteps.value[index]?.text,
        url: '/surrogate-requirements',
      })),
      ...((quickEligibilityCards.value[0]?.items || []).slice(0, 5).map((name, index) => ({
        position: surrogateRequirementItemNames.length + index + 1,
        name: name.replace(/\.$/, ''),
        url: '/surrogate-requirements',
      }))),
    ],
  },
}))

useHead(() => ({
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-surrogate-requirements-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="bg-[var(--yunda-petal)] text-[var(--yunda-bark)]">
    <AppHeader />
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈' : 'For Surrogates' },
        { label: locale === 'zh' ? '代孕妈妈资格要求' : 'Surrogate Requirements' },
      ]"
    />

    <main class="ipg rq-page">
      <!-- 首屏：深色通栏。左边标题、导语和按钮；右边浅色面板放六项基础要求（直接回答），下沿一行放「申请不代表承诺」的说明 -->
      <section class="ipg-band ipg-band--ink rq-hero">
        <span class="ipg-rings rq-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap">
          <div class="rq-hero__grid">
            <div class="rq-hero__copy">
              <p class="ipg-eyebrow">
                {{ locale === 'zh' ? '代孕妈妈' : 'For Surrogates' }}
              </p>
              <h1 class="ipg-h1 rq-hero__title rq-phrase">
                {{ tt('Surrogate Requirements & Qualifications: See If You May Qualify Before You Apply', '代孕妈妈要求与资格：申请前先看你是否符合条件') }}
              </h1>
              <p class="ipg-lead rq-hero__lead">
                {{ tt('Wondering whether you meet the surrogate requirements? Start here. This guide explains the surrogate qualifications and requirements Yunda Surrogacy reviews first, including age, prior birth history, BMI, health, lifestyle, U.S. status, screening readiness, and home support.', '想知道自己是否符合代孕妈妈要求？从这里开始。本指南解释孕达代孕优先审核的代孕资格与要求，包括年龄、既往分娩史、BMI、健康、生活方式、美国身份、筛查准备度和家庭支持。') }}
              </p>
              <div class="rq-hero__cta">
                <div class="ipg-btn-row rq-hero__actions">
                  <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                    {{ tt('Start My Private Eligibility Review', '开始我的私密资格审核') }}
                  </NuxtLink>
                  <a
                    href="#quick-eligibility"
                    class="ipg-btn ipg-btn--ghost"
                    @click.prevent="scrollToSection('quick-eligibility')"
                  >
                    {{ tt('Take the 60-Second Qualification Check', '60 秒快速资格自测') }}
                  </a>
                </div>
                <p class="rq-hero__assure">
                  {{ tt('Applying is private and not a commitment.', '申请是私密的，也不代表承诺。') }}
                </p>
              </div>
            </div>

            <!-- 2026-12-09 由 /eligibility 并入的「基础要求」清单；2026-12-12 从正文移到首屏面板 -->
            <div class="ipg-panel rq-basics">
              <p class="ipg-label">
                {{ sectionMeta('quick-eligibility').label }}
              </p>
              <p class="rq-basics__lead">
                {{ basicRequirementsLead }}
              </p>
              <ul class="rq-basics__list">
                <li v-for="item in basicRequirementItems" :key="item">
                  <template v-for="(part, partIndex) in figureParts(item)" :key="partIndex">
                    <span v-if="part.figure" class="rq-basics__figure">{{ part.text }}</span>
                    <template v-else>
                      {{ part.text }}
                    </template>
                  </template>
                </li>
              </ul>
              <p class="rq-basics__outro">
                {{ basicRequirementsOutro }}
              </p>
            </div>
          </div>

          <div class="rq-assure">
            <p class="rq-assure__note">
              {{ tt('Submitting an application does not mean you are committing to a surrogacy journey. It simply helps Yunda Surrogacy review whether you may be a fit before records review, screening, legal coordination, insurance review, or matching begins.', '提交申请并不意味着你承诺开始代孕旅程，只是帮助孕达代孕在病历审核、筛查、法律协调、保险审查或匹配开始前，先评估你是否合适。') }}
            </p>
            <div class="rq-assure__review">
              <p class="ipg-label">
                {{ tt('Private eligibility review', '私密资格审核') }}
              </p>
              <ul class="rq-assure__topics">
                <li v-for="topic in reviewTopics" :key="topic" class="ipg-chip">
                  {{ topic }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- 审阅说明细带：组件和参数不变，样式见 ip-guide.css 的 .ipg-trust -->
      <div class="ipg-trust ipg-wrap">
        <SeoTrustNote
          :updated="tt('Last updated: December 24, 2026', '最后更新：2026年12月24日')"
          :reviewed-by="tt('Reviewed by Kayla Luo, Co-Founder & COO', 'Kayla Luo（联合创始人兼首席运营官）审阅')"
          :note="tt('This page explains the surrogate requirements and qualifications Yunda Surrogacy reviews first. Final eligibility depends on OB records, clinic medical clearance, psychological screening, legal review, insurance review, and program requirements.', '本页说明 Yunda Surrogacy（孕达代孕）最先审核的代孕妈妈要求与资格。最终资格取决于产科病历、诊所医疗清关、心理筛查、法律审核、保险审查和项目要求。')"
          :sources="[
            { label: tt('Surrogate process', '代孕妈妈流程'), href: localePath('/journey') },
            { label: tt('Screening guide', '筛查指南'), href: localePath('/screening') },
            { label: tt('Surrogate compensation', '代孕妈妈补偿'), href: localePath('/surrogate-compensation') },
            { label: tt('ASRM carrier guidance', 'ASRM 妊娠载体指南'), href: ASRM_URL },
          ]"
        />
      </div>

      <!-- 吸顶目录只在正文范围内吸顶，到结尾 CTA 前松开 -->
      <div class="rq-body">
        <nav class="ipg-nav" :aria-label="tt('Page sections', '页面目录')">
          <div ref="navScroller" class="ipg-wrap ipg-nav__scroller rq-nav__scroller">
            <ol class="ipg-nav__list rq-nav__list">
              <li v-for="(item, index) in sections" :key="item.id">
                <a
                  :href="`#${item.id}`"
                  class="ipg-nav__item"
                  :class="{ 'ipg-nav__item--active': activeSection === item.id }"
                  :aria-current="activeSection === item.id ? 'true' : undefined"
                  :data-anchor="item.id"
                  @click.prevent="scrollToSection(item.id)"
                >
                  <span class="ipg-nav__index" aria-hidden="true">
                    {{ pad(index + 1) }}
                  </span>
                  {{ item.label }}
                </a>
              </li>
            </ol>
          </div>
        </nav>

        <!-- 01 概览：左边一句大字，右边一段导语 -->
        <section id="intro" class="ipg-band ipg-band--paper ipg-band--tight">
          <div class="ipg-wrap rq-intro">
            <div>
              <p class="ipg-eyebrow">
                <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('intro').num }}</span>{{ sectionMeta('intro').label }}
              </p>
              <p class="rq-intro__statement rq-phrase">
                {{ tt('Most surrogate requirements begin with one practical question: is it safe and realistic for you to move into a full review?', '大多数代孕妈妈要求都始于一个实际问题：进入全面审核对你来说是否安全、可行？') }}
              </p>
            </div>
            <p class="ipg-lead ipg-reading rq-intro__body">
              {{ tt('Yunda Surrogacy reviews surrogate qualifications in stages. The first step looks at age, pregnancy history, BMI, current health, lifestyle, state logistics, transportation, home support, and appointment readiness. If the basics fit, the next step is a private application and OB records review before any commitment is made.', '孕达代孕分阶段审核代孕资格。第一步查看年龄、孕产史、BMI、当前健康、生活方式、所在州执行条件、交通、家庭支持和就诊配合度。如果基础条件合适，下一步是私密申请与产科病历审核，之后才谈任何承诺。') }}
            </p>
          </div>
        </section>

        <!-- 直接答案（2026-12-24，EN-SU-03）：一句带数字的回答 + 条件表（标准、由谁确认）。不进吸顶目录，编号不变 -->
        <IpgAnswerBlock
          id="requirements-answer"
          tone="sand"
          :eyebrow="requirementsAnswer.eyebrow"
          :title="requirementsAnswer.title"
          :answer="requirementsAnswer.answer"
          :columns="requirementsAnswer.columns"
          :rows="requirementsAnswer.rows"
          :footnote="requirementsAnswer.footnote"
          wide-middle
        />

        <!-- 02 快速资格：四组要求排成 2 × 2 编号网格，细线分隔 -->
        <section id="quick-eligibility" class="ipg-band ipg-band--cream">
          <div class="ipg-wrap">
            <div class="rq-head">
              <p class="ipg-eyebrow">
                <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('quick-eligibility').num }}</span>{{ sectionMeta('quick-eligibility').label }}
              </p>
              <h2 class="ipg-h2 rq-h2">
                {{ tt('Surrogacy Requirements and Surrogate Qualifications', '代孕要求与代孕妈妈资格') }}
              </h2>
              <p class="ipg-lead rq-head__lead">
                {{ tt('Use this quick check to compare your situation with the surrogate requirements that usually receive the first review.', '用这份快速清单，对照通常最先审核的代孕妈妈要求，看看你的情况是否匹配。') }}
              </p>
            </div>
            <ul class="rq-groups">
              <li
                v-for="(card, index) in quickEligibilityCards"
                :key="card.title"
                class="rq-group"
              >
                <span class="ipg-num ipg-num--sm rq-group__num" aria-hidden="true">
                  {{ pad(index + 1) }}
                </span>
                <h3 class="ipg-h3 rq-group__title">
                  {{ card.title }}
                </h3>
                <ul class="ipg-list ipg-body rq-group__list">
                  <li v-for="item in card.items" :key="item">
                    {{ item }}
                  </li>
                </ul>
              </li>
            </ul>
            <div class="rq-regional">
              <!-- 2026-12-09：带加州城市名的要求类查询由 /become-surrogate-california 承接 -->
              <p class="ipg-callout rq-regional__item">
                {{ tt('Applying from California?', '在加州申请？') }}
                <NuxtLink :to="localePath('/become-surrogate-california')" class="ipg-inline-link rq-regional__link">
                  {{ tt('See requirements, pay and support for becoming a surrogate in California', '查看在加州成为代孕妈妈的要求、补偿与支持') }}
                </NuxtLink>
              </p>
              <!-- 2026-12-10：南加州城市的查询由 /become-a-surrogate 承接（映射方案决定 9、10） -->
              <p class="ipg-callout rq-regional__item">
                {{ tt('In Southern California?', '在南加州？') }}
                <NuxtLink :to="localePath('/become-a-surrogate')" class="ipg-inline-link rq-regional__link">
                  {{ tt('See becoming a surrogate in Southern California', '查看成为南加州代孕妈妈的本地指南') }}
                </NuxtLink>
              </p>
            </div>
          </div>
        </section>

        <!-- 03 医疗与生活方式：浅色底上三栏，栏间细线 -->
        <section id="medical-lifestyle" class="ipg-band ipg-band--sage">
          <div class="ipg-wrap">
            <div class="ipg-head">
              <div>
                <p class="ipg-eyebrow">
                  <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('medical-lifestyle').num }}</span>{{ sectionMeta('medical-lifestyle').label }}
                </p>
                <h2 class="ipg-h2 rq-h2">
                  {{ tt('Medical and Lifestyle Requirements for Gestational Surrogacy', '妊娠代孕的医疗与生活方式要求') }}
                </h2>
              </div>
              <p class="ipg-body">
                {{ tt('Medical and lifestyle review helps clinics decide whether gestational surrogacy is safe to consider. Records, pregnancy history, BMI, medication needs, nicotine or drug use, mental health readiness, and home support all matter before clearance.', '医疗与生活方式审核帮助诊所判断是否适合考虑妊娠代孕。病历、孕产史、BMI、用药需求、尼古丁或药物使用、心理准备和家庭支持都会影响清关。') }}
              </p>
            </div>
            <ul class="rq-cols">
              <li v-for="card in medicalLifestyleCards" :key="card.title" class="rq-col">
                <h3 class="ipg-h3">
                  {{ card.title }}
                </h3>
                <p class="ipg-body rq-col__body">
                  {{ card.body }}
                </p>
              </li>
            </ul>
          </div>
        </section>

        <!-- 04 不符合情况：左栏「可能不通过」，右栏「只是延后」，两栏用不同的底和标记区分 -->
        <section id="disqualify" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap">
            <div class="rq-head">
              <p class="ipg-eyebrow">
                <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('disqualify').num }}</span>{{ sectionMeta('disqualify').label }}
              </p>
              <h2 class="ipg-h2 rq-h2">
                {{ tt('What Can Disqualify You From Becoming a Surrogate', '哪些情况会导致无法成为代孕妈妈') }}
              </h2>
              <p class="ipg-lead rq-head__lead">
                {{ tt('Some factors can prevent approval, while others only delay the process. Final eligibility depends on OB records, clinic medical clearance, psychological screening, legal review, insurance review, and program requirements.', '有些因素会阻止批准，有些只是延后流程。最终资格取决于产科病历、诊所医疗清关、心理筛查、法律审核、保险审查和项目要求。') }}
              </p>
            </div>
            <div class="rq-compare">
              <article
                v-for="card in disqualifyCards"
                :key="card.title"
                class="rq-compare__col"
                :class="`rq-compare__col--${card.tone}`"
              >
                <h3 class="ipg-h3 rq-compare__title">
                  {{ card.title }}
                </h3>
                <p class="ipg-body rq-compare__lead">
                  {{ card.lead }}
                </p>
                <ul class="rq-compare__list">
                  <li v-for="item in card.items" :key="item">
                    {{ item }}
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <!-- 剖宫产与 BMI（2026-12-24，EN-SU-07）：只用本页已有的说法回答；次数上限等医学细项等医学审核后再加 -->
        <IpgAnswerBlock
          id="c-section-bmi"
          tone="sky"
          :eyebrow="csectionBmiAnswer.eyebrow"
          :title="csectionBmiAnswer.title"
          :answer="csectionBmiAnswer.answer"
          :columns="csectionBmiAnswer.columns"
          :rows="csectionBmiAnswer.rows"
          :notes="csectionBmiAnswer.notes"
          :footnote="csectionBmiAnswer.footnote"
          :link="{ label: csectionBmiAnswer.linkLabel, to: localePath('/screening') }"
          :sources-label="csectionBmiAnswer.sourcesLabel"
          :sources="csectionBmiAnswer.sources"
          wide-middle
        />

        <!-- 05 筛查步骤：左边标题吸附，右边六步竖向时间线 -->
        <section id="process" class="ipg-band ipg-band--cream">
          <div class="ipg-wrap rq-process">
            <div class="rq-process__head">
              <p class="ipg-eyebrow">
                <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('process').num }}</span>{{ sectionMeta('process').label }}
              </p>
              <h2 class="ipg-h2 rq-h2">
                {{ tt('What Happens After You Meet the Basic Surrogate Requirements', '满足基础代孕要求之后会发生什么') }}
              </h2>
            </div>
            <ol class="ipg-timeline rq-timeline">
              <li v-for="(step, index) in processSteps" :key="step.title">
                <span class="ipg-node" aria-hidden="true">
                  {{ index + 1 }}
                </span>
                <h3 class="ipg-h3 rq-timeline__title">
                  {{ step.title }}
                </h3>
                <p class="ipg-body rq-timeline__body">
                  {{ step.text }}
                </p>
              </li>
            </ol>
          </div>
        </section>

        <!-- 06 如何申请（2026-12-09 由 /eligibility 并入）：流程一行 + 三个大编号步骤 -->
        <section id="how-to-apply" class="ipg-band ipg-band--sand">
          <div class="ipg-wrap">
            <div class="rq-head rq-head--wide">
              <p class="ipg-eyebrow">
                <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('how-to-apply').num }}</span>{{ sectionMeta('how-to-apply').label }}
              </p>
              <h2 class="ipg-h2 rq-h2 rq-h2--apply rq-phrase">
                {{ tt('Surrogate Application: How to Apply to Be a Surrogate (Step-by-Step)', '代孕妈妈申请：如何分步骤申请成为代孕妈妈') }}
              </h2>
            </div>
            <ol class="rq-route" :aria-label="tt('Process at a glance', '流程一览')">
              <li v-for="flowStep in applyFlowSteps" :key="flowStep">
                {{ flowStep }}
              </li>
            </ol>
            <ol class="rq-steps">
              <li v-for="(step, index) in applySteps" :key="step.title" class="rq-step">
                <span class="ipg-num rq-step__num" aria-hidden="true">
                  {{ index + 1 }}
                </span>
                <h3 class="ipg-h3 rq-step__title">
                  {{ step.title }}
                </h3>
                <p class="ipg-body rq-step__body">
                  {{ step.body }}
                </p>
              </li>
            </ol>
            <p class="ipg-body rq-related">
              {{ tt('Related pages:', '相关页面：') }}
              <NuxtLink :to="localePath('/be-surrogate')" class="ipg-inline-link">
                {{ tt('Apply now', '立即申请') }}
              </NuxtLink>{{ tt(',', '、') }}
              <NuxtLink :to="localePath('/screening')" class="ipg-inline-link">
                {{ tt('Screening guide', '筛查指南') }}
              </NuxtLink>{{ tt(', and', '以及') }}
              <NuxtLink :to="localePath('/journey')" class="ipg-inline-link">
                {{ tt('surrogate process overview', '代孕妈妈流程总览') }}
              </NuxtLink>{{ tt('.', '。') }}
            </p>
          </div>
        </section>

        <!-- 07 申请之前：三点直接展开，右边带描边框的照片 -->
        <section id="before-apply" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap rq-before">
            <div>
              <p class="ipg-eyebrow">
                <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('before-apply').num }}</span>{{ sectionMeta('before-apply').label }}
              </p>
              <h2 class="ipg-h2 rq-h2">
                {{ tt('Before You Apply to Be a Surrogate', '申请成为代孕妈妈之前') }}
              </h2>
              <p class="ipg-lead rq-before__lead">
                {{ tt('If the surrogate requirements look like a fit, the next step is a private application. It helps Yunda Surrogacy understand your surrogate qualifications before records review, screening, legal coordination, insurance review, escrow planning, or matching begins.', '如果这些代孕要求与你的情况匹配，下一步就是私密申请。它帮助孕达代孕在病历审核、筛查、法律协调、保险审查、托管规划或匹配开始前了解你的资格。') }}
              </p>
              <ul class="rq-points">
                <li v-for="item in beforeApplyItems" :key="item.title" class="rq-point">
                  <p class="rq-point__title">
                    {{ item.title }}
                  </p>
                  <p class="ipg-body">
                    {{ item.body }}
                  </p>
                </li>
              </ul>
              <div class="ipg-btn-row rq-before__actions">
                <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                  {{ tt('Start My Private Application', '开始我的私密申请') }}
                </NuxtLink>
                <a
                  href="#quick-eligibility"
                  class="ipg-btn ipg-btn--ghost"
                  @click.prevent="scrollToSection('quick-eligibility')"
                >
                  {{ tt('Check Basic Qualifications First', '先自测基础资格') }}
                </a>
              </div>
            </div>
            <div class="ipg-frame rq-before__frame">
              <img
                :src="`${ASSET}/before-apply.png`"
                :alt="tt('A surrogate receiving flowers', '代孕妈妈收到鲜花')"
                width="977"
                height="1024"
                loading="lazy"
                decoding="async"
                class="ipg-photo rq-before__photo"
              >
            </div>
          </div>
        </section>

        <!-- 08 补偿与支持：左边白色面板放大号金额，右边标题和两段说明 -->
        <section id="compensation" class="ipg-band ipg-band--sky">
          <div class="ipg-wrap rq-comp">
            <div class="rq-comp__head">
              <p class="ipg-eyebrow">
                <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('compensation').num }}</span>{{ sectionMeta('compensation').label }}
              </p>
              <h2 class="ipg-h2 rq-h2">
                {{ tt('Compensation, Protection, and Support', '补偿、保障与支持') }}
              </h2>
            </div>
            <div class="ipg-panel rq-comp__panel">
              <!-- 金额这一句只拆成几个 span 做排版，文字和顺序不变；span 之间的空格要留着，所以写在同一行 -->
              <!-- 2026-12-24：三处单位原来写死英文，中文页也显示英文；改成按语言显示，中文用词与下面一段正文一致（基础补偿、预估、福利支持）。英文不变 -->
              <p class="rq-comp__sum">
                <span class="rq-comp__line"><span class="ipg-figure ipg-figure--xl rq-comp__break">$50,000</span> <span class="rq-comp__unit">{{ tt('base compensation', '基础补偿') }}</span></span> <span class="rq-comp__line rq-comp__line--plus"><span class="rq-comp__break"><span class="rq-comp__plus">+</span> <span class="rq-comp__unit">{{ tt('estimated', '预估') }}</span></span> <span class="ipg-figure ipg-figure--lg">$11,000</span> <span class="rq-comp__unit">{{ tt('support', '福利支持') }}</span></span>
              </p>
              <p class="ipg-label rq-comp__label">
                {{ tt('Total Compensation Package', '总补偿方案') }}
              </p>
            </div>
            <div class="rq-comp__text">
              <p class="ipg-body">
                {{ tt('Qualified surrogate candidates may receive a $50,000 base compensation amount plus an estimated $11,000 benefits/support package through Yunda Surrogacy. Exact amounts depend on eligibility, agreement terms, medical events, approved reimbursements, state logistics, and program requirements.', '符合条件的候选人可通过孕达代孕获得 $50,000 基础补偿 + 预估 $11,000 福利支持方案。具体金额取决于资格、协议条款、医疗事件、获批报销、州执行条件和项目要求。') }}
              </p>
              <p class="ipg-body">
                {{ tt('Compensation and reimbursements are handled through clear agreement terms and escrow or trust account coordination. Legal protection, insurance review, and dedicated support are explained before the journey moves forward.', '补偿与报销通过清晰的协议条款和托管/信托账户协调处理。法律保障、保险审查与专属支持会在旅程推进前讲清楚。') }}
              </p>
            </div>
          </div>
        </section>

        <!-- 09 常见问题：单栏原生 details，答案始终在服务端 HTML 里，第一条默认展开 -->
        <section id="faq" class="ipg-band ipg-band--cream">
          <div class="ipg-wrap ipg-wrap--narrow">
            <div class="rq-faq__head">
              <p class="ipg-eyebrow">
                <span class="rq-eyebrow__num" aria-hidden="true">{{ sectionMeta('faq').num }}</span>{{ sectionMeta('faq').label }}
              </p>
              <h2 class="ipg-h2 rq-h2">
                {{ tt('Surrogate Requirements FAQ', '代孕妈妈要求常见问题') }}
              </h2>
            </div>
            <div class="rq-faq">
              <details
                v-for="(item, index) in allFaqItems"
                :key="item.question"
                class="ipg-faq"
                :open="index === 0"
              >
                <summary>
                  <span class="rq-faq__num">{{ index + 1 }}.</span>
                  <span class="ipg-faq__q">{{ item.question }}</span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <p class="ipg-faq__a ipg-body">
                  {{ item.answer }}
                </p>
              </details>
            </div>
          </div>
        </section>
      </div>

      <!-- 结尾行动条：深色底，左文右图（原首屏照片移到这里，懒加载） -->
      <section class="ipg-band ipg-band--ink rq-cta">
        <span class="ipg-rings rq-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap rq-cta__grid">
          <div>
            <h2 class="ipg-h2">
              {{ tt('Ready to Review Your Surrogate Qualifications?', '准备好审核你的代孕资格了吗？') }}
            </h2>
            <p class="ipg-lead rq-cta__lead">
              {{ tt('If these surrogate requirements match your situation, start a private application. We will review your information, explain next steps, and help you decide whether becoming a surrogate is the right path for you.', '如果这些代孕要求与你的情况匹配，就开始一次私密申请。我们会审核你的信息、说明后续步骤，并帮助你判断成为代孕妈妈是否适合你。') }}
            </p>
            <div class="ipg-btn-row rq-cta__actions">
              <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                {{ tt('Start My Private Application', '开始我的私密申请') }}
              </NuxtLink>
              <NuxtLink :to="localePath('/journey')" class="ipg-btn ipg-btn--ghost">
                {{ tt('Explore the Surrogate Journey', '了解代孕妈妈旅程') }}
              </NuxtLink>
            </div>
          </div>
          <div class="ipg-frame rq-cta__frame">
            <img
              :src="`${ASSET}/hero.png`"
              :alt="tt('A surrogate candidate talking with a Yunda Surrogacy coordinator', '代孕候选人与孕达代孕协调员交流')"
              width="579"
              height="679"
              loading="lazy"
              decoding="async"
              class="ipg-photo rq-cta__photo"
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
 * /surrogate-requirements 页面样式（2026-12-12 版式重做）
 * 共用版式在 assets/css/ip-guide.css（ipg-），这里只写本页的 rq- 组合。
 * 覆盖共用样式的地方：
 * - 首屏 H1 桌面端收到 54px（中文 46px）：标题较长，用共用的 62px 会排到五行；
 * - .ipg-timeline 的竖线改成只画到最后一个节点（共用样式画到列表底部）；
 * - 窄屏把 .ipg-frame 的错位描边收到 10px，不贴屏幕边；
 * - 首屏下沿的 .ipg-chip 字重、底色按深色底微调；
 * - 中文页的大号金额和编号优先用 Cormorant 数字，与英文页一致。
 */

/* ---------- 通用 ---------- */
:is(.ipg-h1, .ipg-h2, .ipg-h3, .rq-intro__statement) {
  text-wrap: balance;
}

:is(.ipg-lead, .ipg-body, .ipg-faq__q) {
  text-wrap: pretty;
}

/* 带冒号的中文标题在标点处换行（放不下时才在字间断开）；没有标点的中文标题不加，交给 balance 平分两行 */
:lang(zh) .rq-phrase {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

:lang(zh) :is(.ipg-figure, .ipg-num, .ipg-node, .ipg-nav__index, .rq-basics__figure, .rq-faq__num, .rq-comp__plus) {
  font-family: 'Cormorant', var(--font-display);
}

/* 手机和平板上眉标、小标签放到 13px（共用样式是 12px），字距略收，最长的一条仍排一行 */
@media (max-width: 1023px) {
  :is(.ipg-eyebrow, .ipg-label) {
    font-size: 13px;
    letter-spacing: 0.15em;
  }

  :lang(zh) :is(.ipg-eyebrow, .ipg-label) {
    letter-spacing: 0.1em;
  }
}

.rq-eyebrow__num {
  font-variant-numeric: lining-nums;
}

.rq-eyebrow__num::after {
  content: '\00B7';
  margin-left: 14px;
}

.rq-h2 {
  margin-top: 16px;
}

.rq-head {
  max-width: 860px;
  margin-bottom: 36px;
}

.rq-head--wide {
  max-width: 980px;
}

.rq-head__lead {
  max-width: 40em;
  margin-top: 18px;
  color: rgba(60, 36, 21, 0.86);
}

@media (min-width: 1024px) {
  .rq-h2 {
    margin-top: 20px;
  }

  .rq-head {
    margin-bottom: 56px;
  }

  .rq-head__lead {
    margin-top: 22px;
  }
}

@media (max-width: 639px) {
  .ipg-frame::before {
    transform: translate(10px, 10px);
  }
}

/* ---------- 吸顶目录 ---------- */
/* 英文九项在桌面端一行放不下，可以横向滚动；右缘渐隐提示后面还有内容 */
.rq-nav__scroller {
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 56px), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 56px), transparent);
}

.rq-nav__list {
  padding-right: 40px;
}

@media (min-width: 1024px) {
  .rq-nav__scroller {
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 64px), transparent);
    mask-image: linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 64px), transparent);
  }

  .rq-nav__list {
    gap: 0;
  }

  .rq-nav__list .ipg-nav__item {
    padding-inline: 12px;
  }
}

/* ---------- 首屏 ---------- */
.rq-hero {
  padding-block: 44px 0;
}

.rq-hero__rings {
  display: none;
}

.rq-hero__grid {
  position: relative;
  display: grid;
  gap: 40px;
}

.rq-hero__title {
  margin-top: 18px;
}

/* H1 较长：手机端英文收到 34px（四行），中文收到 28px（两行，在冒号处换行） */
@media (max-width: 639px) {
  .rq-hero__title {
    font-size: 34px;
    line-height: 1.1;
  }

  :lang(zh) .rq-hero__title {
    font-size: 28px;
    line-height: 1.35;
  }
}

.rq-hero__lead {
  max-width: 36em;
  margin-top: 18px;
  color: rgba(250, 241, 224, 0.86);
}

.rq-hero__cta {
  margin-top: 28px;
}

/* 「申请是私密的」紧挨按钮，前面的小锁是 CSS 画的 */
.rq-hero__assure {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 16px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--ipg-accent-on-dark);
}

.rq-hero__assure::before {
  content: '';
  flex: none;
  width: 16px;
  height: 18px;
  background: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 18'%3E%3Crect x='1.5' y='7.5' width='13' height='9' rx='2' fill='none' stroke='%23000' stroke-width='1.5'/%3E%3Cpath d='M4.5 7.5V5a3.5 3.5 0 0 1 7 0v2.5' fill='none' stroke='%23000' stroke-width='1.5'/%3E%3Ccircle cx='8' cy='12' r='1.2'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 18'%3E%3Crect x='1.5' y='7.5' width='13' height='9' rx='2' fill='none' stroke='%23000' stroke-width='1.5'/%3E%3Cpath d='M4.5 7.5V5a3.5 3.5 0 0 1 7 0v2.5' fill='none' stroke='%23000' stroke-width='1.5'/%3E%3Ccircle cx='8' cy='12' r='1.2'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

@media (min-width: 1024px) {
  .rq-hero {
    padding-block: 76px 0;
  }

  .rq-hero__rings {
    display: block;
    top: -270px;
    right: -190px;
  }

  .rq-hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 468px);
    column-gap: 72px;
    align-items: center;
  }

  .rq-hero__title {
    margin-top: 22px;
    font-size: 54px;
    line-height: 1.06;
  }

  :lang(zh) .rq-hero__title {
    font-size: 46px;
    line-height: 1.3;
  }

  .rq-hero__lead {
    margin-top: 24px;
  }

  .rq-hero__cta {
    margin-top: 34px;
  }

  /* 桌面端两颗按钮上下排，宽度取较长的一颗 */
  .rq-hero__actions {
    flex-direction: column;
    align-items: stretch;
    width: max-content;
    max-width: 100%;
  }
}

/* 小桌面（1024–1279）：左栏较窄，H1 再收一档 */
@media (min-width: 1024px) and (max-width: 1279px) {
  .rq-hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 440px);
    column-gap: 56px;
  }

  .rq-hero__title {
    font-size: 46px;
  }

  :lang(zh) .rq-hero__title {
    font-size: 40px;
  }
}

/* 六项基础要求面板 */
.rq-basics {
  padding: 26px 20px 24px;
}

.rq-basics__lead {
  margin-top: 12px;
  font-size: 16px;
  line-height: 1.65;
  color: rgba(60, 36, 21, 0.8);
}

.rq-basics__list {
  margin-top: 18px;
  border-top: 1px solid var(--ipg-line-strong);
}

.rq-basics__list > li {
  position: relative;
  padding: 12px 0 12px 34px;
  border-bottom: 1px solid var(--ipg-line);
  font-size: 16.5px;
  font-weight: 600;
  line-height: 1.5;
  text-wrap: balance;
}

.rq-basics__list > li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 15px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--ipg-maple-deep)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.6 6.3 5 8.6 9.5 3.7' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    center / 12px no-repeat;
}

.rq-basics__figure {
  font-family: 'Cormorant', var(--font-display);
  font-size: 1.65em;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.01em;
  font-variant-numeric: lining-nums;
}

.rq-basics__outro {
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.65;
  color: rgba(60, 36, 21, 0.78);
}

@media (min-width: 640px) {
  .rq-basics {
    padding: 34px 36px 32px;
  }
}

/* 平板：清单排两栏，面板不至于太高 */
@media (min-width: 640px) and (max-width: 1023px) {
  .rq-basics__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 36px;
  }
}

@media (min-width: 1024px) {
  .rq-basics__lead,
  .rq-basics__outro {
    font-size: 15px;
  }
}

/* 首屏下沿：申请不代表承诺 + 私密资格审核的四个主题 */
.rq-assure {
  position: relative;
  display: grid;
  gap: 22px;
  margin-top: 40px;
  padding-block: 26px 40px;
  border-top: 1px solid var(--ipg-line-light);
}

.rq-assure__note {
  max-width: 64ch;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(250, 241, 224, 0.8);
}

.rq-assure__topics {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.rq-assure__topics > .ipg-chip {
  padding: 6px 14px;
  font-size: 14px;
  background: rgba(227, 178, 135, 0.16);
  color: #f0cfae;
}

@media (min-width: 1024px) {
  .rq-assure {
    grid-template-columns: minmax(0, 1fr) minmax(0, 468px);
    column-gap: 72px;
    align-items: start;
    margin-top: 64px;
    padding-block: 30px 48px;
  }

  .rq-assure__note {
    font-size: 15px;
  }
}

/* ---------- 01 概览 ---------- */
.rq-intro {
  display: grid;
  gap: 20px;
}

.rq-intro__statement {
  margin-top: 16px;
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 600;
  line-height: 1.22;
  letter-spacing: -0.005em;
}

:lang(zh) .rq-intro__statement {
  font-size: 22px;
  line-height: 1.5;
  letter-spacing: 0;
}

@media (max-width: 1023px) {
  :lang(zh) .rq-intro__statement {
    word-break: normal;
  }
}

.rq-intro__body {
  color: rgba(60, 36, 21, 0.86);
}

@media (min-width: 1024px) {
  .rq-intro {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    column-gap: 72px;
    align-items: end;
  }

  .rq-intro__statement {
    margin-top: 20px;
    font-size: 36px;
  }

  :lang(zh) .rq-intro__statement {
    font-size: 30px;
  }

  .rq-intro__body {
    font-size: 17.5px;
    line-height: 1.75;
  }
}

/* ---------- 02 快速资格：2 × 2 编号网格 ---------- */
.rq-groups {
  display: grid;
  border-bottom: 1px solid var(--ipg-line-strong);
}

.rq-group {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 16px;
  align-items: center;
  padding-block: 28px;
  border-top: 1px solid var(--ipg-line-strong);
}

.rq-group__list {
  grid-column: 1 / -1;
  margin-top: 18px;
}

.rq-regional {
  display: grid;
  gap: 20px;
  margin-top: 32px;
}

.rq-regional__item {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.6;
}

.rq-regional__link {
  display: block;
  width: fit-content;
  padding-block: 10px 9px;
  font-weight: 600;
}

@media (min-width: 768px) {
  .rq-groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .rq-group {
    align-content: start;
    column-gap: 20px;
    padding: 36px 40px 40px 0;
  }

  .rq-group:nth-child(even) {
    padding-right: 0;
    padding-left: 40px;
    border-left: 1px solid var(--ipg-line);
  }

  .rq-regional {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 80px;
    margin-top: 40px;
  }
}

@media (min-width: 1024px) {
  .rq-group__list {
    grid-column: 2;
  }
}

/* ---------- 03 医疗与生活方式：三栏细线 ---------- */
.rq-cols {
  display: grid;
}

.rq-col {
  position: relative;
  padding-block: 26px;
  border-top: 1px solid var(--ipg-line-strong);
}

.rq-col::before {
  content: '';
  position: absolute;
  top: -2px;
  left: 0;
  width: 44px;
  height: 3px;
  background: var(--ipg-maple);
}

.rq-col__body {
  margin-top: 12px;
}

@media (min-width: 900px) {
  .rq-cols {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 48px;
  }

  .rq-col {
    padding-block: 32px 0;
  }

  .rq-col__body {
    margin-top: 16px;
  }
}

/* ---------- 04 不符合情况：两栏对照 ---------- */
.rq-compare {
  display: grid;
  gap: 20px;
}

.rq-compare__col {
  padding: 28px 22px 26px;
  border-radius: var(--ipg-radius);
}

.rq-compare__col--stop {
  background: #fff;
  box-shadow: var(--ipg-shadow);
}

.rq-compare__col--wait {
  border: 1px solid var(--ipg-line-strong);
  background: rgba(243, 230, 203, 0.45);
}

.rq-compare__title {
  display: flex;
  align-items: center;
  gap: 14px;
}

.rq-compare__title::before {
  content: '';
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
}

.rq-compare__col--stop .rq-compare__title::before {
  background: var(--ipg-bark)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M3.6 3.6l4.8 4.8M8.4 3.6 3.6 8.4' fill='none' stroke='%23faf1e0' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")
    center / 18px no-repeat;
}

.rq-compare__col--wait .rq-compare__title::before {
  border: 1.5px solid var(--ipg-maple-deep);
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M6 2.8V6l2.1 1.4' fill='none' stroke='%23a8652f' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    center / 20px no-repeat;
}

.rq-compare__lead {
  margin-top: 14px;
}

.rq-compare__list {
  display: grid;
  gap: 0;
  margin-top: 18px;
  border-top: 1px solid var(--ipg-line);
}

.rq-compare__list > li {
  position: relative;
  padding: 12px 0 12px 32px;
  border-bottom: 1px solid var(--ipg-line);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.55;
}

.rq-compare__list > li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 15px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
}

.rq-compare__col--stop .rq-compare__list > li::before {
  border: 1.5px solid var(--ipg-bark);
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M3.8 3.8l4.4 4.4M8.2 3.8 3.8 8.2' fill='none' stroke='%233c2415' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")
    center / 14px no-repeat;
}

.rq-compare__col--wait .rq-compare__list > li::before {
  border: 1.5px solid var(--ipg-maple-deep);
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M6 3V6l2 1.3' fill='none' stroke='%23a8652f' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    center / 14px no-repeat;
}

@media (min-width: 640px) {
  .rq-compare__col {
    padding: 36px 36px 32px;
  }

  .rq-compare__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 36px;
  }
}

/* 宽屏并排：左栏 8 项排两列，右栏 5 项排一列，两栏高度接近 */
@media (min-width: 1200px) {
  .rq-compare {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: 32px;
  }

  /* 两栏等高：较矮一栏的清单拉满面板，行高平均分配，底部不留空 */
  .rq-compare__col {
    display: flex;
    flex-direction: column;
    padding: 44px 44px 40px;
  }

  .rq-compare__list {
    flex: 1;
  }

  .rq-compare__col--wait .rq-compare__list {
    grid-template-columns: minmax(0, 1fr);
  }

  .rq-compare__col--wait .rq-compare__list > li {
    display: flex;
    align-items: center;
  }

  .rq-compare__col--wait .rq-compare__list > li::before {
    top: 50%;
    transform: translateY(-50%);
  }
}

/* ---------- 05 筛查步骤：竖向时间线 ---------- */
.rq-process {
  display: grid;
  gap: 36px;
}

/* 竖线只画到最后一个节点 */
.rq-timeline::before {
  display: none;
}

.rq-timeline > li {
  padding-bottom: 34px;
}

.rq-timeline > li:last-child {
  padding-bottom: 0;
}

.rq-timeline > li:not(:last-child)::before {
  content: '';
  position: absolute;
  top: 44px;
  bottom: -4px;
  left: 19.5px;
  width: 1px;
  background: var(--ipg-line-strong);
}

.rq-timeline__title {
  padding-top: 4px;
}

.rq-timeline__body {
  max-width: 34em;
  margin-top: 8px;
}

@media (min-width: 1024px) {
  .rq-process {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    column-gap: 88px;
    align-items: start;
  }

  .rq-process__head {
    position: sticky;
    top: 188px;
  }

  .rq-timeline > li {
    padding-bottom: 40px;
    padding-left: 68px;
  }
}

/* ---------- 06 如何申请：流程一行 + 三个大编号 ---------- */
/* 中文 H2 手机端收到 26px，冒号后的半句正好排一行 */
@media (max-width: 639px) {
  :lang(zh) .rq-h2--apply {
    font-size: 26px;
  }
}

.rq-route {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 0;
  padding-block: 16px;
  border-block: 1px solid var(--ipg-line-strong);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: 0.03em;
}

.rq-route > li {
  display: inline-flex;
  align-items: center;
}

.rq-route > li:not(:last-child)::after {
  content: '';
  flex: none;
  width: 18px;
  height: 10px;
  margin-inline: 12px;
  background: var(--ipg-maple-deep);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 10'%3E%3Cpath d='M0 5h16M12.5 1 16.5 5 12.5 9' fill='none' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 10'%3E%3Cpath d='M0 5h16M12.5 1 16.5 5 12.5 9' fill='none' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

.rq-steps {
  display: grid;
  margin-top: 8px;
}

.rq-step {
  padding-block: 30px;
  border-bottom: 1px solid var(--ipg-line);
}

.rq-step__num {
  display: block;
  font-size: 76px;
  line-height: 0.82;
}

/* 不用 balance：否则英文「follow-up」会在连字符处断开 */
.rq-step__title {
  margin-top: 18px;
  text-wrap: pretty;
}

.rq-step__body {
  margin-top: 10px;
}

.rq-step:last-child {
  border-bottom: 0;
}

.rq-related {
  padding-top: 22px;
  border-top: 1px solid var(--ipg-line-strong);
}

.rq-related .ipg-inline-link {
  position: relative;
  font-weight: 700;
}

/* 点击区域上下各补 11px（合计 44px），外观不变 */
.rq-related .ipg-inline-link::after {
  content: '';
  position: absolute;
  inset: -11px -3px;
}

@media (min-width: 900px) {
  .rq-route {
    font-size: 15px;
  }

  .rq-route > li:not(:last-child)::after {
    margin-inline: 18px;
  }

  .rq-steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 56px;
    margin-top: 52px;
  }

  .rq-step {
    padding-block: 0 48px;
    border-bottom: 0;
  }

  .rq-step__num {
    font-size: 124px;
  }

  .rq-step__title {
    margin-top: 26px;
  }

  .rq-step__body {
    margin-top: 14px;
  }

  .rq-related {
    padding-top: 26px;
  }
}

/* ---------- 07 申请之前 ---------- */
.rq-before {
  display: grid;
  gap: 44px;
}

.rq-before__lead {
  margin-top: 18px;
  color: rgba(60, 36, 21, 0.86);
}

.rq-points {
  margin-top: 28px;
  border-top: 1px solid var(--ipg-line-strong);
}

.rq-point {
  display: grid;
  gap: 6px;
  padding-block: 20px;
  border-bottom: 1px solid var(--ipg-line);
}

.rq-point__title {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
  text-wrap: balance;
}

:lang(zh) .rq-point__title {
  font-size: 18px;
  line-height: 1.5;
}

.rq-before__actions {
  margin-top: 32px;
}

.rq-before__frame {
  width: calc(100% - 10px);
  max-width: 440px;
  justify-self: center;
}

.rq-before__photo {
  height: auto;
  aspect-ratio: 5 / 4;
  object-position: 58% 40%;
}

@media (min-width: 768px) {
  .rq-point {
    grid-template-columns: minmax(0, 220px) minmax(0, 1fr);
    column-gap: 32px;
    padding-block: 22px;
  }

  .rq-point__title {
    font-size: 22px;
  }

  :lang(zh) .rq-point__title {
    font-size: 19px;
  }
}

@media (min-width: 1024px) {
  .rq-before__lead {
    margin-top: 22px;
  }
}

/* 1100px 起左文右图（再窄两颗按钮排不下一行） */
@media (min-width: 1100px) {
  .rq-before {
    grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
    column-gap: 80px;
    align-items: center;
  }

  .rq-before__frame {
    width: calc(100% - 16px);
    justify-self: end;
    margin-right: 16px;
  }

  .rq-before__photo {
    aspect-ratio: 4 / 5;
  }
}

/* ---------- 08 补偿与支持 ---------- */
/* HTML 顺序是标题、金额面板、说明（手机按这个顺序排）；桌面端面板放左栏，跨两行 */
.rq-comp {
  display: grid;
  gap: 28px;
}

.rq-comp__panel {
  display: flex;
  flex-direction: column;
  padding: 28px 24px 26px;
}

/* 标签在 HTML 里排在金额后面（与原来一致），视觉上放到金额上方 */
.rq-comp__label {
  order: -1;
  margin-bottom: 16px;
}

.rq-comp__line {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 12px;
}

.rq-comp__line--plus {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--ipg-line);
}

/* 独占一行：$50,000，以及「+ estimated」 */
.rq-comp__break {
  flex-basis: 100%;
}

.rq-comp__unit {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
}

.rq-comp__plus {
  margin-right: 4px;
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 600;
  line-height: 1;
  color: var(--ipg-accent);
}

.rq-comp__text {
  display: grid;
  gap: 16px;
}

@media (min-width: 640px) {
  .rq-comp__panel {
    padding: 40px 44px 38px;
  }
}

/* 平板：面板横跨整行，两组金额左右并排 */
@media (min-width: 640px) and (max-width: 1023px) {
  .rq-comp__sum {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: end;
  }

  .rq-comp__line--plus {
    margin-top: 0;
    padding-top: 0;
    padding-left: 40px;
    border-top: 0;
    border-left: 1px solid var(--ipg-line);
  }
}

@media (min-width: 1024px) {
  .rq-comp {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    grid-template-rows: auto auto;
    column-gap: 80px;
    row-gap: 24px;
    align-items: start;
  }

  .rq-comp__panel {
    grid-column: 1;
    grid-row: 1 / span 2;
    align-self: center;
  }

  .rq-comp__head {
    grid-column: 2;
    align-self: end;
  }

  .rq-comp__text {
    grid-column: 2;
  }

  .rq-comp__unit {
    font-size: 17px;
  }
}

/* ---------- 09 常见问题 ---------- */
.rq-faq__head {
  display: grid;
  justify-items: center;
  margin-bottom: 32px;
  text-align: center;
}

.rq-faq summary {
  gap: 14px;
}

.rq-faq__num {
  flex: none;
  min-width: 30px;
  padding-top: 4px;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-accent);
  font-variant-numeric: lining-nums tabular-nums;
}

.rq-faq .ipg-faq__q {
  flex: 1;
  min-width: 0;
}

@media (min-width: 768px) {
  .rq-faq .ipg-faq__a {
    padding-left: 44px;
  }
}

@media (min-width: 1024px) {
  .rq-faq__head {
    margin-bottom: 44px;
  }

  .rq-faq__num {
    padding-top: 6px;
  }

  :lang(zh) .ipg-faq__q {
    font-size: 20px;
  }
}

/* 中文问题平分两行，末行不只剩两三个字 */
:lang(zh) .ipg-faq__q {
  text-wrap: balance;
}

/* ---------- 结尾行动条 ---------- */
.rq-cta__rings {
  display: none;
}

.rq-cta__grid {
  position: relative;
  display: grid;
  gap: 44px;
}

.rq-cta__lead {
  max-width: 36em;
  margin-top: 20px;
  color: rgba(250, 241, 224, 0.84);
}

.rq-cta__actions {
  margin-top: 30px;
}

.rq-cta__frame {
  width: calc(100% - 10px);
  max-width: 420px;
}

.rq-cta__photo {
  height: auto;
  aspect-ratio: 5 / 4;
  object-position: 50% 34%;
}

@media (min-width: 1024px) {
  .rq-cta__rings {
    display: block;
    bottom: -330px;
    left: -220px;
  }

  .rq-cta__grid {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    column-gap: 72px;
    align-items: center;
  }

  .rq-cta__lead {
    margin-top: 24px;
  }

  .rq-cta__actions {
    margin-top: 36px;
  }

  .rq-cta__frame {
    width: calc(100% - 16px);
    justify-self: end;
    margin-right: 16px;
  }

  .rq-cta__photo {
    aspect-ratio: 1 / 1;
  }
}
</style>

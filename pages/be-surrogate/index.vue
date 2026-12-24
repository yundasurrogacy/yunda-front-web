<script setup lang="ts">
import type { BeSurrogateForm } from '~/composables/useBeSurrogateForm'
import type { SurrogateMotherApplicationData } from '~/types/api'
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import FormCheckbox from '@/components/form/FormCheckbox.vue'
import FormDatePicker from '@/components/form/FormDatePicker.vue'
import FormInput from '@/components/form/FormInput.vue'
import FormPhoneInput from '@/components/form/FormPhoneInput.vue'
import FormRadio from '@/components/form/FormRadio.vue'
import FormSelect from '@/components/form/FormSelect.vue'
import AssociationSection from '@/components/home/AssociationSection.vue'
import GcInformationSection from '@/components/home/GcInformationSection.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import { useApi } from '~/composables/useApi'
import {
  applyFormFromStorage,

  buildEthnicityPayload,
  buildFullPayload,
  calculatedBMI,
  createEmptyForm,
  emptyDelivery,
  fillFormFromDraft,
} from '~/composables/useBeSurrogateForm'
import { getStatesByCountry } from '~/data/countries-states'
import { translations } from '~/pages/be-surrogate/_/translation'
import { useBeSurrogateV2Storage } from '~/pages/be-surrogate/_/useBeSurrogateV2Storage'
import { uploadFilesToQiniu } from '~/utils/qiniuDirectUpload'
import { buildCoreServicePageSchemas } from '~/utils/schema'

const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const router = useRouter()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

// 页面内联多语言（与 privacy-policy 相同方式，无需插件，SSR 友好）
const t = computed(() => translations[locale.value === 'zh' ? 'zh' : 'en'])
const isZh = computed(() => locale.value === 'zh')
function tt(en: string, zh: string) {
  return isZh.value ? zh : en
}
const shouldNoindexStepUrl = computed(() => {
  const step = Number(route.query.step)
  return route.query.id != null || (!Number.isNaN(step) && step > 1)
})
useHead(() => ({
  title: tt(
    'Apply to Be a Surrogate With Clear Pay, Protection, and Support | Yunda Surrogacy',
    '在清晰补偿、保障与支持下申请成为代孕妈妈 | 孕达代孕',
  ),
  meta: [
    {
      name: 'description',
      content: tt(
        'Start your private surrogate application with Yunda Surrogacy. Learn about compensation, eligibility, legal protection, insurance review, escrow and screening.',
        '通过 Yunda Surrogacy 开始私密代孕妈妈申请，了解补偿、资格、法律保护、保险审查、托管、筛查与匹配流程。',
      ),
    },
    ...(shouldNoindexStepUrl.value
      ? [{
          name: 'robots',
          content: 'noindex,follow',
        }]
      : []),
  ],
}))
const states = computed(() => getStatesByCountry('US'))

const form = reactive(createEmptyForm()) as BeSurrogateForm
const { save: saveToStorage, load: loadFromStorage, clear: clearStorage } = useBeSurrogateV2Storage()

const TOTAL_STEPS = 13
const currentStep = ref(1)
const applicationId = ref<number | null>(null)
const isSubmitting = ref(false)
const uploadingPhotos = ref(false)
const validationError = ref('')
const MAX_UPLOAD_PHOTOS = 10
const fileInputRef = ref<HTMLInputElement | null>(null)

const step1Ref = ref<Element | null>(null)
const step2Ref = ref<Element | null>(null)
const step3Ref = ref<Element | null>(null)
const step4Ref = ref<Element | null>(null)
const step5Ref = ref<Element | null>(null)
const step6Ref = ref<Element | null>(null)
const step7Ref = ref<Element | null>(null)
const step8Ref = ref<Element | null>(null)
const step9Ref = ref<Element | null>(null)
const step10Ref = ref<Element | null>(null)
const step11Ref = ref<Element | null>(null)
const step12Ref = ref<Element | null>(null)
const step13Ref = ref<Element | null>(null)
const stepRefs = [step1Ref, step2Ref, step3Ref, step4Ref, step5Ref, step6Ref, step7Ref, step8Ref, step9Ref, step10Ref, step11Ref, step12Ref, step13Ref]

const { submitSurrogateApplication, getApplicationById, updateApplicationById } = useApi()

const computedBMI = computed(() => calculatedBMI(form))

const heroSupportIcons = [
  'M12 3v18m4-14H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  'M12 3 3 7v5c0 5 9 9 9 9s9-4 9-9V7l-9-4Zm-4 9 3 3 5-6',
  'M12 3v18M5 21h14M4 7h16M6 7l-4 7h8L6 7Zm12 0-4 7h8l-4-7Z',
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
]
const surrogateGuidePaths = ['/journey', '/surrogate-requirements', '/surrogate-compensation']

const v2ProtectionPillars = computed(() => [
  {
    title: tt('Legal Protection', '法律保护'),
    body: tt('We coordinate with independent attorneys, who explain your rights, review agreements, and provide legal advice before you move forward.', '我们协助对接独立律师，由律师在你继续前解释权利、审查协议并提供法律建议。'),
  },
  {
    title: tt('Insurance Review', '保险审查'),
    body: tt('We help coordinate review by independent insurance professionals so you can understand coverage, exclusions, and responsibilities.', '我们协助安排独立保险专业人士审查，让你了解保险范围、除外责任及各方责任。'),
  },
  {
    title: tt('Escrow Payments', '托管付款'),
    body: tt('An independent escrow provider administers funds and payments under the agreement. We help coordinate the process and payment questions.', '独立托管机构依据协议管理资金和付款，我们协助协调流程并跟进付款问题。'),
  },
  {
    title: tt('Private Team Review', '私密团队审核'),
    body: tt('Your application is reviewed privately by the Yunda Surrogacy team, with a coordinator available to discuss questions and next steps.', '你的申请由 Yunda Surrogacy（孕达代孕）团队私密审核，协调员会协助解答问题并说明后续步骤。'),
  },
])

/**
 * 2026-12-24：按 GEO 提示词结果新增的“第一次做代孕妈妈能得到哪些支持”（EN-SU-04）。
 * 九行都是本页、补偿页和代孕妈妈流程页已有的事实；机构名字见品牌事实底稿 F28；律师一行按加州家庭法第 7962 条 (b) 款原文写。
 * 不写“最好”“最适合”这类自评。
 * 2026-12-24 第二步：律师一行补了“律师审阅费列在准父母预算里”，款项一行补了“周期取消 $500”，都取自线上的费用页。
 */
const firstTimeAnswer = computed(() => ({
  eyebrow: tt('First-time surrogates', '第一次做代孕妈妈'),
  title: tt('What support does a first-time surrogate get at Yunda Surrogacy?', '第一次做代孕妈妈，在 Yunda Surrogacy 能得到哪些支持？'),
  answer: tt(
    'A first-time surrogate at Yunda Surrogacy starts with a private eligibility review that is not a commitment, then works with a coordinator who explains each step. Her own independent attorney reviews the agreement, an independent escrow provider holds and pays the funds, and the IVF clinic makes the medical decisions. Prior surrogacy experience is not one of Yunda Surrogacy’s baseline requirements.',
    '第一次做代孕妈妈，在 Yunda Surrogacy（孕达代孕）先从一次私密的资格评估开始，提交不代表承诺；之后由协调员说明每一步。协议由你自己的独立律师审阅，资金由独立托管机构保管和发放，医疗决定由 IVF 诊所作出。有没有代孕经历不在孕达代孕的基础条件里。',
  ),
  columns: [
    tt('What you may ask', '你可能想问'),
    tt('What happens at Yunda Surrogacy', '在 Yunda Surrogacy 怎么做'),
    tt('Who is responsible', '由谁负责'),
  ],
  rows: [
    [
      tt('Is applying a commitment?', '提交申请就算承诺了吗？'),
      tt('No. Applying starts a private eligibility review and does not create a contract or obligation.', '不算。提交只是开始一次私密的资格评估，不形成合同或义务。'),
      tt('You decide whether to continue', '你自己决定是否继续'),
    ],
    [
      tt('Who explains each step?', '谁来讲清楚每一步？'),
      tt('A coordinator contacts you, answers questions, and explains compensation, records review, screening, legal coordination, insurance review, escrow and matching before you make a commitment.', '协调员会联系你、解答问题，并在你作出承诺之前说明补偿、病历审核、筛查、法律协调、保险审查、托管和匹配。'),
      tt('The Yunda Surrogacy team', 'Yunda Surrogacy 团队'),
    ],
    [
      tt('Who decides whether I qualify?', '谁决定我能不能通过？'),
      tt('The IVF clinic decides medical clearance after reviewing your records and screening results. A licensed mental health professional does the psychological evaluation.', '医学上是否通过，由 IVF 诊所在审核病历和筛查结果之后决定。心理评估由持证心理健康专业人士完成。'),
      tt('The clinic and licensed professionals', '诊所和持证专业人士'),
    ],
    [
      tt('Do I get my own attorney?', '我有自己的律师吗？'),
      tt('Yes. In California, Family Code §7962(b) requires the surrogate and the intended parents to be represented by separate independent licensed attorneys of their choosing before signing. In Yunda Surrogacy’s 2026 intended-parent cost estimate, the surrogate’s attorney contract review is a legal line in the intended parents’ budget.', '有。在加州，家庭法第 7962 条 (b) 款要求代孕妈妈和准父母在签署之前分别由各自选定的独立执业律师代理。在 Yunda Surrogacy 2026 年的准父母费用估算里，代孕妈妈律师的合同审阅费列在准父母的法律费用里。'),
      tt('Your independent attorney', '你的独立律师'),
    ],
    [
      tt('Who holds the money?', '钱由谁保管？'),
      tt('An independent escrow provider, such as SeedTrust or Clarity Trust, administers funds and payments under the agreement. Yunda Surrogacy is not an escrow company.', '由 SeedTrust、Clarity Trust 这类独立托管机构依据协议管理资金和付款。Yunda Surrogacy 不是托管公司。'),
      tt('The independent escrow provider', '独立托管机构'),
    ],
    [
      tt('Who checks my insurance?', '保险谁来看？'),
      tt('Independent insurance professionals, such as ART Risk, review coverage, exclusions and responsibilities.', '由 ART Risk 这类独立保险专业人士审查保险范围、除外责任和各方责任。'),
      tt('Independent insurance professionals', '独立保险专业人士'),
    ],
    [
      tt('What is paid before a confirmed pregnancy?', '确认怀孕之前会发什么？'),
      tt('The 2026 estimate lists a $1,000 signing bonus upon contract signing, a $2,000 embryo transfer stipend per transfer and a $1,200 injection medication stipend per cycle. The intended-parent cost estimate also lists $500 for a cancelled cycle. Payment timing follows the written agreement.', '2026 年的预估列出：合同签署后的签约奖金 $1,000、每次移植 $2,000 的胚胎移植津贴、每个周期 $1,200 的注射用药津贴。准父母的费用估算另列周期取消 $500。发放时间以书面协议为准。'),
      tt('The escrow provider, under the agreement', '托管机构按协议发放'),
    ],
    [
      tt('Can I talk with other surrogates?', '能和其他代孕妈妈交流吗？'),
      tt('Yes. The Facebook community includes current and former surrogates who share real experiences.', '可以。Facebook 社群里有现任和往届代孕妈妈分享真实经历。'),
      tt('Your choice to join', '是否加入由你决定'),
    ],
    [
      tt('How long does it take?', '大概要多久？'),
      tt('Most journeys run about 16–18 months from application to postpartum check-ins.', '从申请到产后回访通常约 16–18 个月。'),
      tt('Timing depends on screening, matching and the clinic schedule', '具体时间取决于筛查、匹配和诊所排期'),
    ],
  ],
  footnote: tt(
    'Yunda Surrogacy provides education, coordination and case-management support. It is not a law firm, medical provider, IVF clinic, insurance company or escrow company. Final eligibility depends on medical records, screening, legal review, and program requirements.',
    'Yunda Surrogacy（孕达代孕）提供教育、协调和个案管理支持，不是律师事务所、医疗机构、IVF 诊所、保险公司或托管公司。最终资格取决于病历、筛查、法律审核与项目要求。',
  ),
  linkLabel: tt('See the full compensation and benefits guide', '查看完整的补偿与福利说明'),
}))

const v2AfterApplySteps = computed(() => [
  tt('We privately review your eligibility and application details.', '我们会私密审核你的资格和申请信息。'),
  tt('A coordinator contacts you to answer questions and confirm next steps.', '协调员会联系你解答问题并确认下一步。'),
  tt('If there is a fit, we guide you through records, screening, legal, insurance, and matching.', '如果初步符合，我们会协助你完成病历、筛查、法律、保险与匹配流程。'),
  tt('You decide whether to continue before any commitment is made.', '在做出任何承诺前，你可以决定是否继续。'),
])

const v2FaqItems = computed(() => [
  {
    q: tt('How much can I earn as a surrogate with Yunda Surrogacy?', '通过 Yunda Surrogacy 成为代孕妈妈可以获得多少补偿？'),
    a: tt('Qualified surrogate candidates may receive a $50,000 base compensation amount plus an estimated $11,000 benefits/support package through Yunda Surrogacy. Exact amounts depend on eligibility, agreement terms, medical events, approved reimbursements, and program requirements.', '符合条件的代孕妈妈候选人可通过 Yunda Surrogacy 获得 $50,000 基础补偿 + 预估 $11,000 福利支持，包括基础补偿和支持福利。具体金额取决于资格、协议条款、医疗事件、获批报销和项目要求。'),
  },
  {
    q: tt('Is submitting the application a commitment?', '提交申请是否代表已经承诺？'),
    a: tt('No. Submitting the surrogate application only starts a private eligibility review. It does not create a contract or obligation. You can ask questions, understand compensation and screening, and decide whether to continue before any agreement is signed.', '不是。提交代孕妈妈申请只是开始私密资格评估，不会形成合同或义务。在签署任何协议前，你可以提问、了解补偿和筛查流程，并决定是否继续。'),
  },
  {
    q: tt('Why do you ask detailed health and pregnancy questions?', '为什么需要填写详细健康和怀孕问题？'),
    a: tt('Detailed health and pregnancy questions help Yunda Surrogacy understand whether surrogacy may be medically appropriate to review further. Final eligibility still depends on OB records, clinic medical clearance, psychological screening, legal review, and program requirements.', '详细健康和怀孕问题帮助 Yunda Surrogacy 初步判断是否值得进一步评估代孕适合度。最终资格仍取决于产科病历、诊所医学清关、心理筛查、法律审核和项目要求。'),
  },
  {
    q: tt('Who sees my application information?', '谁会看到我的申请信息？'),
    a: tt('Your application information is reviewed privately by the Yunda Surrogacy team for eligibility review and next-step coordination. It is not sold or shared publicly. If you continue, information may be used only as needed for screening, matching, legal, insurance, or medical coordination.', '你的申请信息由 Yunda Surrogacy 团队私密审阅，用于资格评估和后续协调，不会出售或公开分享。如果你继续推进，信息只会在筛查、匹配、法律、保险或医疗协调需要时使用。'),
  },
  {
    q: tt('What happens after I apply?', '提交后会发生什么？'),
    a: tt('After you apply, Yunda Surrogacy privately reviews your eligibility details and contacts you for follow-up. If you may qualify, the team explains compensation, records review, screening, legal coordination, insurance review, escrow payment protection, and matching before you make a commitment.', '提交后，Yunda Surrogacy 会私密审核你的资格信息并联系你跟进。如果你可能符合条件，团队会在你做出承诺前说明补偿、病历审核、筛查、法律协调、保险审查、托管付款保障和匹配流程。'),
  },
  // 2026-12-24：新增（EN-SU-04）。条件与 /surrogate-requirements 一致；“首次与重复可能适用不同条款”取自补偿页
  {
    q: tt('Can I apply if I have never been a surrogate before?', '我从没做过代孕妈妈，可以申请吗？'),
    a: tt('Yes. Prior surrogacy experience is not one of Yunda Surrogacy’s baseline requirements, which are age 21–38, a BMI under 32, at least one full-term pregnancy with no major complications, and U.S. citizenship or permanent residency. First-time and repeat surrogates may have different program terms. The IVF clinic decides medical clearance.', '可以。有没有代孕经历不在 Yunda Surrogacy 的基础条件里。基础条件是：年龄 21–38 岁，BMI 低于 32，至少一次无重大并发症的足月妊娠，美国公民或永久居民。首次和重复代孕妈妈可能适用不同的项目条款。医学上是否通过由 IVF 诊所决定。'),
  },
])

const surrogateCoreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: '/be-surrogate',
  name: tt('Apply to Be a Surrogate', '申请成为代孕妈妈'),
  description: tt(
    'Private surrogate application page for compensation, eligibility, legal protection, insurance review, escrow, screening, and matching support.',
    '私密代孕妈妈申请页，说明补偿、资格、法律保护、保险审查、托管、筛查和匹配支持。',
  ),
  about: tt('Surrogate application, compensation, eligibility, and support', '代孕妈妈申请、补偿、资格与支持'),
  dateModified: '2026-12-24',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  audience: [
    tt('Surrogate candidates', '代孕妈妈候选人'),
    tt('Women considering surrogacy', '正在考虑代孕的女性'),
  ],
  service: {
    name: tt('Surrogate Program', '代孕妈妈项目'),
    description: tt(
      'Yunda Surrogacy supports qualified surrogate candidates with private eligibility review, compensation education, medical screening coordination, legal coordination, insurance review, escrow payment protection, and matching.',
      'Yunda Surrogacy 为符合条件的代孕妈妈候选人提供私密资格评估、补偿说明、医学筛查协调、法律协调、保险审查、托管付款保障和匹配支持。',
    ),
    serviceType: tt('Surrogate application and support services', '代孕妈妈申请与支持服务'),
    areaServed: ['California', 'United States'],
    audience: [
      tt('Surrogate candidates', '代孕妈妈候选人'),
      tt('Women considering surrogacy', '正在考虑代孕的女性'),
    ],
  },
  breadcrumbs: [
    { name: tt('Home', '首页'), url: '/' },
    { name: tt('For Surrogates', '代孕妈妈指南'), url: '/surrogates' },
    { name: tt('Apply to Be a Surrogate', '申请成为代孕妈妈'), url: '/be-surrogate' },
  ],
  faqs: v2FaqItems.value.map(item => ({
    question: item.q,
    answer: item.a,
  })),
  itemList: {
    name: tt('Surrogate application next steps', '代孕妈妈申请后续步骤'),
    items: v2AfterApplySteps.value.map((step, index) => ({
      position: index + 1,
      name: step,
      url: '/be-surrogate',
    })),
  },
  locale: locale.value,
}))

useHead(() => ({
  script: surrogateCoreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-be-surrogate-core-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))

/** 防抖保存到 localStorage，表单或步骤变化时自动保存 */
let saveTimeout: ReturnType<typeof setTimeout> | null = null
watch(
  [() => form, currentStep, applicationId],
  () => {
    if (saveTimeout)
      clearTimeout(saveTimeout)
    saveTimeout = setTimeout(() => {
      saveToStorage(form, applicationId.value, currentStep.value)
      saveTimeout = null
    }, 500)
  },
  { deep: true },
)

function syncUrlId(id: number | null) {
  const q = { ...route.query }
  if (id != null)
    q.id = String(id)
  else
    delete q.id
  router.replace({ path: route.path, query: q })
}

function syncUrlStep(step: number) {
  const q = { ...route.query }
  q.step = String(step)
  router.replace({ path: route.path, query: q })
}

function scrollToStepAndFocus(stepEl: Element | null, dataField?: string) {
  if (!stepEl)
    return
  nextTick(() => {
    let target: HTMLElement | null = null
    if (dataField) {
      const wrapper = stepEl.querySelector(`[data-field="${dataField}"]`)
      if (wrapper)
        target = wrapper.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input:not([type="hidden"]):not([type="submit"]):not([type="button"]), select, textarea') ?? wrapper as HTMLElement
    }
    if (!target)
      target = stepEl.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input:not([type="hidden"]):not([type="submit"]):not([type="button"]), select, textarea')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
      target.focus()
    }
    else {
      stepEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
}

function addDelivery() {
  if (form.delivery_history.length < 10)
    form.delivery_history.push(emptyDelivery())
}

function removeDelivery(idx: number) {
  form.delivery_history.splice(idx, 1)
}

async function uploadImages(files: File[]): Promise<string[]> {
  const results = await uploadFilesToQiniu(files)
  return results.map(r => r.url).filter(Boolean)
}

async function addPhotos(files: File[]) {
  if (uploadingPhotos.value || form.uploadPhotos.length >= MAX_UPLOAD_PHOTOS)
    return

  const remain = MAX_UPLOAD_PHOTOS - form.uploadPhotos.length
  const imageFiles = files
    .filter(file => file.type.startsWith('image/'))
    .slice(0, remain)
  if (imageFiles.length === 0)
    return

  validationError.value = ''
  uploadingPhotos.value = true
  try {
    const urls = await uploadImages(imageFiles)
    form.uploadPhotos.push(...urls)
  }
  catch (error) {
    console.error('Photo upload failed:', error)
    validationError.value = t.value.form.uploadPhotosFailed
  }
  finally {
    uploadingPhotos.value = false
  }
}

async function onPhotoChange(e: Event) {
  const input = e.target as HTMLInputElement
  const files = input.files
  try {
    if (files?.length)
      await addPhotos(Array.from(files))
  }
  finally {
    input.value = ''
  }
}

async function handleDrop(e: DragEvent) {
  const files = e.dataTransfer?.files
  if (!files || files.length === 0)
    return
  await addPhotos(Array.from(files))
}

function removePhoto(idx: number) {
  form.uploadPhotos.splice(idx, 1)
}

function validateStep1(): true | string {
  const g = form.general_info
  const fields: Array<{ v: unknown, key: string }> = [
    { v: g.full_name?.trim(), key: 'full_name' },
    { v: g.email?.trim(), key: 'email' },
    { v: g.phone?.trim(), key: 'phone' },
    { v: g.dob, key: 'dob' },
    { v: g.state_of_residence, key: 'state_of_residence' },
    { v: g.marital_status, key: 'marital_status' },
    { v: g.us_citizen_or_resident, key: 'us_citizen_or_resident' },
    { v: g.occupation_type, key: 'occupation_type' },
    { v: g.height_feet || g.height_inches || g.weight, key: 'height_weight' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || String(f.v).trim() === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[0].value as Element | null, first.key)
    return first.key
  }
  if ((g.occupation_type === 'employed' || g.occupation_type === 'unemployed') && !g.occupation_specify?.trim()) {
    scrollToStepAndFocus(stepRefs[0].value as Element | null, 'occupation_specify')
    return 'occupation_specify'
  }
  if (g.marital_status === 'single' && !g.single_partner_info?.trim()) {
    scrollToStepAndFocus(stepRefs[0].value as Element | null, 'single_partner_info')
    return 'single_partner_info'
  }
  const ep = buildEthnicityPayload(form)
  if (!ep.labels.length) {
    scrollToStepAndFocus(stepRefs[0].value as Element | null, 'ethnicity')
    return 'ethnicity'
  }
  if (form.general_info.ethnicity.other && !form.general_info.ethnicity.otherText?.trim()) {
    scrollToStepAndFocus(stepRefs[0].value as Element | null, 'ethnicity_other')
    return 'ethnicity_other'
  }
  return true
}

function validateStep2(): true | string {
  const pbh = form.pregnancy_birth_history
  if (pbh.total_children === '' || pbh.total_children === undefined) {
    scrollToStepAndFocus(stepRefs[1].value as Element | null, 'total_children')
    return 'total_children'
  }
  if (pbh.miscarriages === '') {
    scrollToStepAndFocus(stepRefs[1].value as Element | null, 'miscarriages')
    return 'miscarriages'
  }
  if (pbh.abortions === '') {
    scrollToStepAndFocus(stepRefs[1].value as Element | null, 'abortions')
    return 'abortions'
  }
  return true
}

function validateStep3(): true | string {
  const pbh = form.pregnancy_birth_history
  if (pbh.been_surrogate_before === '') {
    scrollToStepAndFocus(stepRefs[2].value as Element | null, 'been_surrogate_before')
    return 'been_surrogate_before'
  }
  const hasChildren = Number(pbh.total_children) > 0
  if (hasChildren && form.delivery_history.length === 0) {
    scrollToStepAndFocus(stepRefs[2].value as Element | null, 'delivery_history')
    return 'delivery_history'
  }
  for (let i = 0; i < form.delivery_history.length; i++) {
    const d = form.delivery_history[i]
    if (!d.delivery_date || !d.gender?.trim() || !d.birth_weight?.trim() || !d.number_of_weeks?.trim() || !d.delivery_type?.trim() || !d.hospital?.trim()) {
      scrollToStepAndFocus(stepRefs[2].value as Element | null, `delivery_${i}`)
      return 'delivery_record'
    }
  }
  return true
}

function validateStep4(): true | string {
  const pm = form.pregnancy_medical
  const fields: Array<{ v: unknown, key: string }> = [
    { v: pm.anemia, key: 'anemia' },
    { v: pm.severe_vomiting_3mo, key: 'severe_vomiting_3mo' },
    { v: pm.bp_during_pregnancy?.trim(), key: 'bp_during_pregnancy' },
    { v: pm.preeclampsia, key: 'preeclampsia' },
    { v: pm.gestational_diabetes, key: 'gestational_diabetes' },
    { v: pm.hypertension_pregnancy, key: 'hypertension_pregnancy' },
    { v: pm.blood_transfusion, key: 'blood_transfusion' },
    { v: pm.seizures, key: 'seizures' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[3].value as Element | null, first.key)
    return first.key
  }
  return true
}

function validateStep5(): true | string {
  const mh = form.medical_health
  const fields: Array<{ v: unknown, key: string }> = [
    { v: mh.regular_menstrual_cycles, key: 'regular_menstrual_cycles' },
    { v: mh.birth_control, key: 'birth_control' },
    { v: mh.taking_medications, key: 'taking_medications' },
    { v: mh.last_pap_smear?.trim(), key: 'last_pap_smear' },
    { v: mh.covid_vaccinated, key: 'covid_vaccinated' },
    { v: mh.hep_b_vaccinated, key: 'hep_b_vaccinated' },
    { v: mh.varicella_vaccinated, key: 'varicella_vaccinated' },
    { v: mh.ongoing_medical_treatment, key: 'ongoing_medical_treatment' },
    { v: mh.surgeries_past_2y, key: 'surgeries_past_2y' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[4].value as Element | null, first.key)
    return first.key
  }
  if (mh.birth_control === 'yes' && !mh.birth_control_type?.trim()) {
    scrollToStepAndFocus(stepRefs[4].value as Element | null, 'birth_control_type')
    return 'birth_control_type'
  }
  if (mh.taking_medications === 'yes' && !mh.medications_list?.trim()) {
    scrollToStepAndFocus(stepRefs[4].value as Element | null, 'medications_list')
    return 'medications_list'
  }
  if (mh.surgeries_past_2y === 'yes' && !mh.surgeries_specify?.trim()) {
    scrollToStepAndFocus(stepRefs[4].value as Element | null, 'surgeries_specify')
    return 'surgeries_specify'
  }
  return true
}

function validateStep6(): true | string {
  const ment = form.mental_health
  const fields: Array<{ v: unknown, key: string }> = [
    { v: ment.anxiety_depression, key: 'anxiety_depression' },
    { v: ment.bipolar_schizo_personality, key: 'bipolar_schizo_personality' },
    { v: ment.adhd, key: 'adhd' },
    { v: ment.meds_anxiety_depression, key: 'meds_anxiety_depression' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[5].value as Element | null, first.key)
    return first.key
  }
  if (ment.meds_anxiety_depression === 'yes' && !ment.meds_specify?.trim()) {
    scrollToStepAndFocus(stepRefs[5].value as Element | null, 'meds_specify')
    return 'meds_specify'
  }
  return true
}

function validateStep7(): true | string {
  const su = form.substance_use
  const fields: Array<{ v: unknown, key: string }> = [
    { v: su.drug_use_pregnancy, key: 'drug_use_pregnancy' },
    { v: su.marijuana_current, key: 'marijuana_current' },
    { v: su.smoked_vaped_pregnancy, key: 'smoked_vaped_pregnancy' },
    { v: su.alcohol, key: 'alcohol' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[6].value as Element | null, first.key)
    return first.key
  }
  if (su.marijuana_current === 'yes' && !su.marijuana_last_use?.trim()) {
    scrollToStepAndFocus(stepRefs[6].value as Element | null, 'marijuana_last_use')
    return 'marijuana_last_use'
  }
  if (su.alcohol === 'yes' && !su.alcohol_frequency?.trim()) {
    scrollToStepAndFocus(stepRefs[6].value as Element | null, 'alcohol_frequency')
    return 'alcohol_frequency'
  }
  if (su.drug_use_pregnancy === 'yes') {
    const has = su.drug_marijuana || su.drug_fentanyl || su.drug_methamphetamine || su.drug_mdma || !!su.drug_other?.trim()
    if (!has) {
      scrollToStepAndFocus(stepRefs[6].value as Element | null, 'drug_types')
      return 'drug_types'
    }
  }
  return true
}

function validateStep8(): true | string {
  const inf = form.infectious_disease
  const fields: Array<{ v: unknown, key: string }> = [
    { v: inf.syphilis, key: 'syphilis' },
    { v: inf.hepatitis_b_c, key: 'hepatitis_b_c' },
    { v: inf.genital_herpes, key: 'genital_herpes' },
    { v: inf.hiv, key: 'hiv' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[7].value as Element | null, first.key)
    return first.key
  }
  return true
}

function validateStep9(): true | string {
  const om = form.other_medical
  const fields: Array<{ v: unknown, key: string }> = [
    { v: om.asthma, key: 'asthma' },
    { v: om.heart_conditions, key: 'heart_conditions' },
    { v: om.cancer_history, key: 'cancer_history' },
    { v: om.scoliosis, key: 'scoliosis' },
    { v: om.endometrial_ablation, key: 'endometrial_ablation' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[8].value as Element | null, first.key)
    return first.key
  }
  if (om.asthma === 'yes' && !om.asthma_inhaler_per_week?.trim()) {
    scrollToStepAndFocus(stepRefs[8].value as Element | null, 'asthma_inhaler_per_week')
    return 'asthma_inhaler_per_week'
  }
  return true
}

function validateStep10(): true | string {
  const prefs = form.preferences
  const fields: Array<{ v: unknown, key: string }> = [
    { v: prefs.availability?.trim(), key: 'availability' },
    { v: prefs.health_insurance?.trim(), key: 'health_insurance' },
    { v: prefs.open_twins, key: 'open_twins' },
    { v: prefs.open_fetal_reduction, key: 'open_fetal_reduction' },
    { v: prefs.open_termination, key: 'open_termination' },
    { v: prefs.open_amniocentesis_cvs, key: 'open_amniocentesis_cvs' },
    { v: prefs.open_same_sex_single_ip, key: 'open_same_sex_single_ip' },
    { v: prefs.willing_pump_breast_milk, key: 'willing_pump_breast_milk' },
    { v: prefs.open_ip_hiv, key: 'open_ip_hiv' },
    { v: prefs.open_ip_hepatitis_b, key: 'open_ip_hepatitis_b' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[9].value as Element | null, first.key)
    return first.key
  }
  return true
}

function validateStep11(): true | string {
  const legal = form.legal_admin
  const fields: Array<{ v: unknown, key: string }> = [
    { v: legal.pending_legal, key: 'pending_legal' },
    { v: legal.criminal_record, key: 'criminal_record' },
    { v: legal.emergency_contact?.trim(), key: 'emergency_contact' },
    { v: legal.government_assistance, key: 'government_assistance' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[10].value as Element | null, first.key)
    return first.key
  }
  return true
}

function validateStep12(): true | string {
  const notes = form.notes
  const fields: Array<{ v: unknown, key: string }> = [
    { v: notes.referred_by?.trim(), key: 'referred_by' },
    { v: notes.medical_records_source, key: 'medical_records_source' },
  ]
  const first = fields.find(f => f.v === undefined || f.v === null || f.v === '')
  if (first) {
    scrollToStepAndFocus(stepRefs[11].value as Element | null, first.key)
    return first.key
  }
  return true
}

function validateStep13(): true | string {
  if (!form.finalConsent) {
    scrollToStepAndFocus(stepRefs[12].value as Element | null, 'finalConsent')
    return 'finalConsent'
  }
  return true
}

// 最后一步：仅当同意勾选时 Submit 才可点击
const isStep13Valid = computed(() => form.finalConsent)

/**
 * 换步后让申请卡从新一步的开头显示（2026-12-13）。首屏保持改版前的样子，申请卡仍是内部滚动的卡片：
 * - 卡片内部滚动回到顶部，新一步从标题开始，而不是停在上一步滚到的位置；
 * - 卡片顶部已经在页头下方、屏幕上半部分时，页面不动；卡片顶部被页头挡住或在屏幕下半部分以下时，把卡片顶部滚到页头下方。
 * 只在用户点“下一步 / 上一步”之后执行：onMounted 恢复已保存的步骤时不执行（stepScrollReady 在 onMounted 的最后一行才设为 true）。
 * flush: 'sync' 让判断发生在步骤改变的那一刻，滚动等 DOM 更新之后再做。不移动焦点，不碰路由和表单。
 */
let stepScrollReady = false
watch(currentStep, () => {
  if (!stepScrollReady)
    return
  nextTick(() => {
    const card = document.getElementById('gc-application')
    if (!card)
      return
    card.scrollTop = 0
    const top = card.getBoundingClientRect().top
    const margin = Number.parseFloat(window.getComputedStyle(card).scrollMarginTop) || 0
    if (top >= margin - 24 && top <= window.innerHeight / 2)
      return
    card.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  })
}, { flush: 'sync' })

onMounted(async () => {
  const stored = loadFromStorage()
  if (stored?.form) {
    applyFormFromStorage(form, stored.form as Record<string, unknown>)
    if (stored.currentStep >= 1 && stored.currentStep <= TOTAL_STEPS)
      currentStep.value = stored.currentStep
    if (stored.applicationId != null)
      applicationId.value = stored.applicationId
  }

  const idParam = route.query.id
  const stepParam = route.query.step
  if (idParam) {
    const id = Number(idParam)
    if (!Number.isNaN(id) && id >= 1) {
      try {
        const res = await getApplicationById(id)
        const data = (res as { data?: { application_data?: SurrogateMotherApplicationData } })?.data
        if (data?.application_data) {
          fillFormFromDraft(form, data.application_data)
          applicationId.value = id
          if (stepParam) {
            const s = Number(stepParam)
            if (!Number.isNaN(s) && s >= 1 && s <= TOTAL_STEPS)
              currentStep.value = s
          }
          syncUrlId(id)
          syncUrlStep(currentStep.value)
        }
      }
      catch {
        applicationId.value = null
        clearStorage()
        syncUrlId(null)
      }
    }
  }
  else if (stored?.applicationId != null) {
    syncUrlId(stored.applicationId)
  }
  syncUrlStep(currentStep.value)

  if (form.delivery_history.length === 0)
    form.delivery_history.push(emptyDelivery())
  stepScrollReady = true
})

function goPrev() {
  if (currentStep.value <= 1)
    return
  currentStep.value--
  syncUrlStep(currentStep.value)
}

const validators = [validateStep1, validateStep2, validateStep3, validateStep4, validateStep5, validateStep6, validateStep7, validateStep8, validateStep9, validateStep10, validateStep11, validateStep12]

function getFieldLabel(key: string): string {
  const labels = t.value.fieldLabels as Record<string, string>
  return labels[key] ?? key
}

function getErrorMessage(error: unknown) {
  if (shouldCreateNewDraftAfterUpdate(error)) {
    return locale.value === 'zh'
      ? '当前草稿已失效，请重新保存后再提交。'
      : 'This draft is no longer available. Please save again before submitting.'
  }
  if (error instanceof Error && error.message)
    return error.message
  return locale.value === 'zh'
    ? '保存草稿失败，请稍后再试。'
    : 'Unable to save your draft. Please try again.'
}

function shouldCreateNewDraftAfterUpdate(error: unknown) {
  const err = error as { status?: number, statusCode?: number, response?: { status?: number, statusCode?: number, data?: { code?: number, message?: string, statusCode?: number } }, message?: string }
  const status = err.statusCode ?? err.status ?? err.response?.statusCode ?? err.response?.status ?? err.response?.data?.statusCode ?? err.response?.data?.code
  const message = `${err.response?.data?.message ?? err.message ?? ''}`.toLowerCase()
  return status === 404 || message.includes('not found') || message.includes('not exist') || message.includes('未找到')
}

async function createApplication(payload: SurrogateMotherApplicationData, status: 'draft' | 'pending') {
  const res = await submitSurrogateApplication({
    application_type: 'surrogate_mother',
    application_data: payload,
    status,
  })
  const data = (res as { data?: { id?: number } })?.data ?? (res as { success?: boolean, data?: { id?: number } })?.data
  const id = data?.id
  if (id == null)
    throw new Error(locale.value === 'zh' ? '保存申请失败：未返回申请 ID。' : 'Unable to save application: missing application ID.')
  applicationId.value = id
  syncUrlId(id)
}

async function createDraft(payload: SurrogateMotherApplicationData) {
  await createApplication(payload, 'draft')
}

async function saveDraft(payload: SurrogateMotherApplicationData) {
  if (applicationId.value == null) {
    await createDraft(payload)
    return
  }

  try {
    await updateApplicationById(applicationId.value, { application_data: payload, status: 'draft' })
  }
  catch (error) {
    if (!shouldCreateNewDraftAfterUpdate(error))
      throw error
    applicationId.value = null
    syncUrlId(null)
    await createDraft(payload)
  }
}

async function goNext() {
  validationError.value = ''
  const step = currentStep.value
  if (step >= 1 && step <= 12) {
    const result = validators[step - 1]()
    if (result !== true) {
      validationError.value = t.value.validationRequiredWithField(getFieldLabel(result))
      return
    }
  }

  isSubmitting.value = true
  try {
    const payload = buildFullPayload(form)
    await saveDraft(payload)
    currentStep.value = step + 1
    syncUrlStep(currentStep.value)
  }
  catch (error) {
    validationError.value = getErrorMessage(error)
  }
  finally {
    isSubmitting.value = false
  }
}

async function submitFinal() {
  validationError.value = ''
  const result = validateStep13()
  if (result !== true) {
    validationError.value = t.value.validationRequiredWithField(getFieldLabel(result))
    return
  }
  if (uploadingPhotos.value)
    return

  isSubmitting.value = true
  try {
    const payload = buildFullPayload(form)
    if (applicationId.value == null) {
      await createApplication(payload, 'pending')
    }
    else {
      try {
        await updateApplicationById(applicationId.value, {
          application_data: payload,
          status: 'pending',
        })
      }
      catch (error) {
        if (!shouldCreateNewDraftAfterUpdate(error))
          throw error
        applicationId.value = null
        syncUrlId(null)
        await createApplication(payload, 'pending')
      }
    }
    clearStorage()
    await router.push(localePath('/be-surrogate/success'))
  }
  catch (error) {
    validationError.value = getErrorMessage(error)
  }
  finally {
    isSubmitting.value = false
  }
}

function focusApplication() {
  if (typeof window === 'undefined')
    return
  const application = document.getElementById('gc-application')
  if (!application)
    return
  application.focus({ preventScroll: true })
  application.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  })
}
</script>

<template>
  <div class="min-h-screen bg-[var(--yunda-petal)]">
    <AppHeader />
    <main>
      <!--
        首屏（2026-12-13 按要求保持改版前的样子）：背景照片、斜体标题、两个金额、补偿条件折叠、补偿总览链接、四个入口、
        内部滚动的申请卡和底部四个关键词，标记和类名与改版前相同（申请卡里 13 步的表单一字未改）。
        只有两处看不见的改动：校验提示外面一层 aria-live；换步后申请卡从新一步的开头显示（见 script 里的 watch(currentStep)）。
        首屏以下的各节放在 .ipg.gca 里，首屏不在里面，不受 ip-guide.css 的字体和颜色影响。
      -->
      <!-- 首屏内容撑开背景，申请区独立滚动，保留当前步骤与草稿。 -->
      <section class="w-full overflow-x-hidden">
        <div class="relative min-h-[min(82svh,780px)] w-full lg:min-h-[min(94svh,1080px)]">
          <img
            class="pointer-events-none absolute inset-0 block h-full max-w-none w-full object-cover object-center"
            src="/images/pages/be-surrogate/hero.jpg"
            :alt="t.landing.heroImageAlt"
            width="1920"
            height="1080"
            decoding="async"
            fetchpriority="high"
          >
          <div
            class="relative min-h-0 min-w-0 w-full flex flex-col from-black/65 via-black/60 to-black/65 bg-gradient-to-b"
          >
            <div
              class="mx-auto max-w-[1600px] min-w-0 w-full grid grid-cols-1 items-start gap-8 px-4 pb-4 pt-22 sm:px-6 md:pt-26 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-10 lg:pt-18 xl:gap-14 xl:px-14 xl:pt-20"
            >
              <div
                class="order-1 max-w-xl min-w-0 w-full flex flex-col items-center self-center justify-self-center text-center space-y-4 lg:space-y-3"
                style="text-shadow: 0 2px 14px rgba(0, 0, 0, 0.45)"
              >
                <h1
                  id="be-surrogate-hero"
                  class="font-display text-[32px] text-white font-semibold italic leading-[1.1] sm:text-[40px] lg:text-[50px] xl:text-[3.2rem] xl:leading-tight"
                >
                  {{ tt('Apply to Be a Surrogate With Clear Pay, Protection, and Support', '在清晰补偿、保障与支持下申请成为代孕妈妈') }}
                </h1>
                <div class="w-full text-left" style="font-family: var(--font-text)">
                  <p class="flex flex-wrap items-baseline justify-center gap-x-3 text-center text-white">
                    <strong class="text-[48px] text-[var(--yunda-maple)] font-bold leading-tight lg:text-[64px] sm:text-[60px]">$50,000</strong>
                    <span class="text-4.5 font-semibold">{{ t.landing.heroCompensationBaseDescription }}</span>
                  </p>
                  <p class="mt-1 flex flex-wrap items-baseline justify-center gap-x-3 text-center text-white">
                    <strong class="text-[36px] text-[var(--yunda-maple)] font-bold leading-tight sm:text-[44px]">$11,000</strong>
                    <span class="text-4 font-semibold">{{ t.landing.heroCompensationSupportDescription }}</span>
                  </p>
                  <details class="mx-auto mt-3 max-w-120 text-center text-base text-white font-normal leading-[1.75] md:text-[17px]">
                    <summary class="cursor-pointer underline underline-offset-4">
                      {{ tt('Compensation Eligibility & Conditions', '补偿资格与条件') }}
                    </summary>
                    <p class="mt-2">
                      {{ t.landing.heroCompensationNote }}
                    </p>
                  </details>
                  <NuxtLink
                    :to="localePath('/surrogate-compensation')"
                    class="mx-auto mt-2 block w-fit text-center text-3.5 text-white underline underline-offset-4 transition-colors hover:text-[var(--yunda-maple)]"
                  >
                    {{ tt('View Compensation & Benefits Overview', '查看补偿与福利总览') }}
                  </NuxtLink>
                </div>
                <ul class="grid w-full grid-cols-1 gap-x-5 gap-y-3 min-[380px]:grid-cols-2">
                  <li
                    v-for="(point, index) in t.landing.heroSupportPoints"
                    :key="point.label"
                    class="flex items-center gap-3 border border-white/30 rounded-3 bg-white/15 px-4 py-3 text-left text-3.5 text-white font-semibold leading-snug backdrop-blur-sm sm:text-4"
                  >
                    <svg class="h-7 w-7 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path :d="heroSupportIcons[index]" />
                    </svg>
                    <NuxtLink
                      :to="localePath(point.to)"
                      class="underline underline-offset-4 transition hover:text-[var(--yunda-maple)]"
                    >
                      {{ point.label }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>

              <div
                id="gc-application"
                tabindex="-1"
                :aria-label="t.pageTitle"
                class="order-2 mb-2 max-h-[42rem] min-h-0 min-w-0 w-full scroll-mt-28 overflow-y-auto overscroll-y-contain border border-white/30 rounded-5 bg-[rgba(253,251,245,0.96)] shadow-[0_28px_64px_rgba(0,0,0,0.22)] backdrop-blur-md sm:mb-4 lg:mb-0 lg:max-h-[min(80svh,64rem)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                :class="currentStep === 1 ? 'p-4 sm:p-5 md:p-5 lg:p-4 xl:p-5' : 'p-6 sm:p-8 lg:p-10'"
              >
                <div
                  class="flex items-center justify-between gap-4"
                  :class="currentStep === 1 ? 'mb-2 lg:mb-2' : 'mb-6'"
                >
                  <span class="text-[var(--yunda-bark)] text-5 font-medium">
                    {{ t.stepIndicator(currentStep, TOTAL_STEPS) }}
                  </span>
                  <div class="max-w-80 flex flex-1 gap-2">
                    <span
                      v-for="s in TOTAL_STEPS"
                      :key="s"
                      class="h-2 flex-1 rounded-full"
                      :class="currentStep >= s ? 'bg-[var(--yunda-bark)]' : 'bg-gray-200'"
                    />
                  </div>
                </div>

                <div v-if="currentStep === 1" class="mb-3 rounded-3 bg-[rgba(234,232,208,0.32)] p-3 text-[var(--yunda-bark)]">
                  <p class="text-4 font-bold leading-snug">
                    {{ tt('Start With a Private Eligibility Review', '从私密资格评估开始') }}
                  </p>
                  <p class="mt-1 text-3.5 leading-relaxed">
                    {{ tt('This application helps us understand your health history, pregnancy experience, timeline, and preferences. There is no obligation to move forward.', '这份申请会帮助我们了解你的健康情况、怀孕经历、时间安排和偏好。提交申请不代表你必须继续。') }}
                  </p>
                  <p class="mt-2 text-3 text-[var(--yunda-bark)]/75">
                    {{ tt('Your progress is saved automatically. You can return later if you need more time.', '进度会自动保存。如果需要更多时间，你可以稍后回来继续填写。') }}
                  </p>
                </div>

                <!-- Step 1: 一、基本信息（首屏紧凑排版，便于落在背景图区域内） -->
                <div v-show="currentStep === 1" ref="step1Ref" class="scroll-mt-10 space-y-2 lg:space-y-2 sm:space-y-2">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold sm:text-[22px] lg:text-[24px] lg:leading-snug" style="font-family: var(--font-text)">
                    {{ t.step1Title }}
                  </h2>
                  <p class="text-3.5 text-[var(--yunda-bark)]/80 leading-relaxed">
                    {{ tt('First, tell us how to reach you and confirm a few basics. We use this information only to review your fit and guide the next step.', '首先，请告诉我们如何联系你，并确认几个基础信息。我们只会用这些信息评估你是否适合并指导下一步。') }}
                  </p>
                  <div class="grid grid-cols-1 gap-2 lg:grid-cols-2 sm:gap-2 lg:gap-x-10 lg:gap-y-2">
                    <div data-field="full_name">
                      <FormInput v-model="form.general_info.full_name" compact :label="t.gcIntake.fullName" required />
                    </div>
                    <div data-field="email">
                      <FormInput v-model="form.general_info.email" compact :label="t.gcIntake.email" type="email" required />
                    </div>
                    <div data-field="phone">
                      <FormPhoneInput
                        v-model="form.general_info.phone"
                        v-model:country-code="form.general_info.country_code"
                        :label="t.gcIntake.phone"
                        required
                        default-country="US"
                      />
                    </div>
                    <div data-field="dob">
                      <FormDatePicker v-model="form.general_info.dob" :label="t.gcIntake.dob" :placeholder="t.datePlaceholder" :locale="locale" :show-format-hint="false" required />
                    </div>
                    <div data-field="state_of_residence">
                      <FormSelect
                        v-model="form.general_info.state_of_residence"
                        :label="t.gcIntake.stateOfResidence"
                        :options="states"
                        :placeholder="states.length ? t.form.selectStateProvince : t.form.noStatesAvailable"
                        required
                      />
                    </div>
                    <div data-field="place_of_birth">
                      <FormInput v-model="form.general_info.place_of_birth" compact :label="t.gcIntake.placeOfBirth" />
                    </div>
                    <div data-field="home_address" class="lg:col-span-2">
                      <FormInput v-model="form.general_info.home_address" compact :label="t.gcIntake.homeAddress" />
                    </div>
                    <div data-field="height_weight" class="lg:col-span-2">
                      <label class="text-[var(--yunda-bark)] mb-2 block text-3.5 leading-5 sm:mb-3 sm:text-4 sm:leading-6">{{ t.gcIntake.heightWeight }} <span class="text-red-500">*</span></label>
                      <div class="flex flex-wrap gap-4">
                        <div class="flex items-center gap-2">
                          <input v-model="form.general_info.height_feet" type="number" min="4" max="7" placeholder="5" class="h-15 w-20 rounded-2.5 border-none bg-[rgba(234.35,232.57,208.37,0.20)] px-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1),inset_0_-2px_4px_rgba(255,255,255,0.6)] outline-none placeholder:text-black/60 focus:ring-2 focus:ring-[var(--yunda-bark)]">
                          <span class="text-gray-600">{{ t.form.units.feet }}</span>
                        </div>
                        <div class="flex items-center gap-2">
                          <input v-model="form.general_info.height_inches" type="number" min="0" max="11" placeholder="6" class="h-15 w-20 rounded-2.5 border-none bg-[rgba(234.35,232.57,208.37,0.20)] px-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1),inset_0_-2px_4px_rgba(255,255,255,0.6)] outline-none placeholder:text-black/60 focus:ring-2 focus:ring-[var(--yunda-bark)]">
                          <span class="text-gray-600">{{ t.form.units.inches }}</span>
                        </div>
                        <div class="flex items-center gap-2">
                          <input v-model="form.general_info.weight" type="number" min="80" max="300" placeholder="140" class="h-15 w-24 rounded-2.5 border-none bg-[rgba(234.35,232.57,208.37,0.20)] px-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1),inset_0_-2px_4px_rgba(255,255,255,0.6)] outline-none placeholder:text-black/60 focus:ring-2 focus:ring-[var(--yunda-bark)]">
                          <span class="text-gray-600">{{ t.form.units.pounds }}</span>
                        </div>
                      </div>
                      <p class="mt-1 text-xs text-gray-500 lg:mt-0.5">
                        {{ t.form.bmiAutoCalculated }}: {{ computedBMI }}
                      </p>
                    </div>
                    <div data-field="occupation_type">
                      <p class="mb-1.5 lg:mb-1.5 sm:mb-2">
                        {{ t.gcIntake.occupationSource }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex flex-wrap gap-3 lg:gap-2">
                        <FormRadio v-model="form.general_info.occupation_type" name="occ_v2" value="employed" :label="t.gcIntake.occupationEmployed" />
                        <FormRadio v-model="form.general_info.occupation_type" name="occ_v2" value="stay_at_home" :label="t.gcIntake.occupationStayAtHome" />
                        <FormRadio v-model="form.general_info.occupation_type" name="occ_v2" value="unemployed" :label="t.gcIntake.occupationUnemployed" />
                      </div>
                      <FormInput v-if="form.general_info.occupation_type === 'employed' || form.general_info.occupation_type === 'unemployed'" v-model="form.general_info.occupation_specify" compact class="mt-2" required />
                    </div>
                    <div data-field="marital_status">
                      <p class="mb-1.5 lg:mb-1.5 sm:mb-2">
                        {{ t.gcIntake.maritalStatus }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex flex-wrap gap-3 lg:gap-2">
                        <FormRadio v-model="form.general_info.marital_status" name="mar_v2" value="married" :label="t.gcIntake.maritalMarried" />
                        <FormRadio v-model="form.general_info.marital_status" name="mar_v2" value="single" :label="t.gcIntake.maritalSingle" />
                        <FormRadio v-model="form.general_info.marital_status" name="mar_v2" value="cohabitating" :label="t.gcIntake.maritalCohabitating" />
                        <FormRadio v-model="form.general_info.marital_status" name="mar_v2" value="divorced" :label="t.gcIntake.maritalDivorced" />
                      </div>
                      <FormInput v-if="form.general_info.marital_status === 'single'" v-model="form.general_info.single_partner_info" compact :label="t.gcIntake.singlePartnerInfo" class="mt-2" data-field="single_partner_info" />
                    </div>
                    <div data-field="us_citizen_or_resident">
                      <p class="mb-2 lg:mb-1.5">
                        {{ t.gcIntake.usCitizenOrResident }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-6 lg:gap-8">
                        <FormRadio v-model="form.general_info.us_citizen_or_resident" name="us_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.general_info.us_citizen_or_resident" name="us_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="ethnicity" class="lg:col-span-2">
                      <p class="mb-1.5 lg:mb-1 sm:mb-2">
                        {{ t.gcIntake.ethnicity.label }} <span class="text-red-500">*</span>
                      </p>
                      <div class="grid grid-cols-1 gap-2 gap-x-4 lg:grid-cols-3 sm:grid-cols-2">
                        <FormCheckbox v-model="form.general_info.ethnicity.asian" :label="t.gcIntake.ethnicity.options.asian" />
                        <FormCheckbox v-model="form.general_info.ethnicity.white" :label="t.gcIntake.ethnicity.options.white" />
                        <FormCheckbox v-model="form.general_info.ethnicity.black" :label="t.gcIntake.ethnicity.options.black" />
                        <FormCheckbox v-model="form.general_info.ethnicity.hispanic" :label="t.gcIntake.ethnicity.options.hispanic" />
                        <FormCheckbox v-model="form.general_info.ethnicity.middleEastern" :label="t.gcIntake.ethnicity.options.middleEastern" />
                        <FormCheckbox v-model="form.general_info.ethnicity.nativeAmerican" :label="t.gcIntake.ethnicity.options.nativeAmerican" />
                        <FormCheckbox v-model="form.general_info.ethnicity.pacificIslander" :label="t.gcIntake.ethnicity.options.pacificIslander" />
                        <FormCheckbox v-model="form.general_info.ethnicity.mixedRace" :label="t.gcIntake.ethnicity.options.mixedRace" />
                        <FormCheckbox v-model="form.general_info.ethnicity.preferNotToSay" :label="t.gcIntake.ethnicity.options.preferNotToSay" />
                        <FormCheckbox v-model="form.general_info.ethnicity.other" :label="t.gcIntake.ethnicity.options.other" />
                      </div>
                      <FormInput v-if="form.general_info.ethnicity.other" v-model="form.general_info.ethnicity.otherText" compact :label="t.gcIntake.ethnicitySelfDescribe" class="mt-2" data-field="ethnicity_other" />
                    </div>
                  </div>
                </div>

                <!-- Step 2: 二、怀孕与分娩史 -->
                <div v-show="currentStep === 2" ref="step2Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step2Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <FormInput v-model="form.pregnancy_birth_history.total_children" :label="t.gcIntake.totalChildren" type="number" data-field="total_children" required />
                    <FormInput v-model="form.pregnancy_birth_history.total_vaginal" :label="t.gcIntake.totalVaginal" type="number" />
                    <FormInput v-model="form.pregnancy_birth_history.total_c_sections" :label="t.gcIntake.totalCSections" type="number" />
                    <div data-field="miscarriages">
                      <p class="mb-4">
                        {{ t.gcIntake.miscarriages }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_birth_history.miscarriages" name="misc_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_birth_history.miscarriages" name="misc_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.pregnancy_birth_history.miscarriages === 'yes'" v-model="form.pregnancy_birth_history.miscarriages_detail" :label="t.gcIntake.miscarriagesDetail" class="mt-4" />
                    </div>
                    <div data-field="abortions">
                      <p class="mb-4">
                        {{ t.gcIntake.abortions }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_birth_history.abortions" name="abor_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_birth_history.abortions" name="abor_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.pregnancy_birth_history.abortions === 'yes'" v-model="form.pregnancy_birth_history.abortions_detail" :label="t.gcIntake.abortionsDetail" class="mt-4" />
                    </div>
                  </div>
                </div>

                <!-- Step 3: 三、分娩记录 -->
                <div v-show="currentStep === 3" ref="step3Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step3Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <div data-field="been_surrogate_before">
                      <p class="mb-4">
                        {{ t.gcIntake.beenSurrogateBefore }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_birth_history.been_surrogate_before" name="been_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_birth_history.been_surrogate_before" name="been_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.pregnancy_birth_history.been_surrogate_before === 'yes'" v-model="form.pregnancy_birth_history.been_surrogate_when" :label="t.gcIntake.beenSurrogateWhen" class="mt-4" />
                    </div>
                  </div>
                  <div class="mt-8 space-y-4" data-field="delivery_history">
                    <div v-for="(d, idx) in form.delivery_history" :key="idx" :data-field="`delivery_${idx}`" class="rounded-3 bg-[rgba(234,232,208,0.15)] p-6">
                      <div class="mb-4 flex justify-between">
                        <span class="font-semibold">{{ t.gcIntake.babyNum(idx + 1) }}</span>
                        <button type="button" class="text-4 text-[var(--yunda-bark)] hover:underline" @click="removeDelivery(idx)">
                          {{ t.gcIntake.removeDelivery }}
                        </button>
                      </div>
                      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        <FormDatePicker v-model="d.delivery_date" :label="t.gcIntake.deliveryDate" :placeholder="t.datePlaceholder" :locale="locale" />
                        <FormInput v-model="d.gender" :label="t.gcIntake.gender" />
                        <FormInput v-model="d.birth_weight" :label="t.gcIntake.birthWeight" />
                        <FormInput v-model="d.number_of_weeks" :label="t.gcIntake.numberOfWeeks" />
                        <FormInput v-model="d.delivery_type" :label="t.gcIntake.deliveryType" />
                        <FormInput v-model="d.hospital" :label="t.gcIntake.deliveryHospital" />
                      </div>
                    </div>
                    <button type="button" class="rounded-2 bg-[var(--yunda-bark)] px-8 py-3 text-[var(--yunda-petal)] font-bold shadow transition disabled:cursor-not-allowed disabled:opacity-50 hover:opacity-90" :disabled="form.delivery_history.length >= 10" @click="addDelivery">
                      {{ t.gcIntake.addDelivery }}
                    </button>
                  </div>
                </div>

                <!-- Step 4: 四、孕期相关病史 -->
                <div v-show="currentStep === 4" ref="step4Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step4Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <div data-field="anemia">
                      <p class="mb-2">
                        {{ t.gcIntake.anemia }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_medical.anemia" name="anemia_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_medical.anemia" name="anemia_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="severe_vomiting_3mo">
                      <p class="mb-2">
                        {{ t.gcIntake.severeVomiting3mo }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_medical.severe_vomiting_3mo" name="sev_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_medical.severe_vomiting_3mo" name="sev_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <FormInput v-model="form.pregnancy_medical.bp_during_pregnancy" :label="t.gcIntake.bpDuringPregnancy" data-field="bp_during_pregnancy" required />
                    <div data-field="preeclampsia">
                      <p class="mb-2">
                        {{ t.gcIntake.preeclampsia }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_medical.preeclampsia" name="pre_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_medical.preeclampsia" name="pre_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="gestational_diabetes">
                      <p class="mb-2">
                        {{ t.gcIntake.gestationalDiabetes }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_medical.gestational_diabetes" name="gd_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_medical.gestational_diabetes" name="gd_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="hypertension_pregnancy">
                      <p class="mb-2">
                        {{ t.gcIntake.hypertensionPregnancy }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_medical.hypertension_pregnancy" name="hyp_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_medical.hypertension_pregnancy" name="hyp_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="blood_transfusion">
                      <p class="mb-2">
                        {{ t.gcIntake.bloodTransfusion }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_medical.blood_transfusion" name="bt_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_medical.blood_transfusion" name="bt_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="seizures">
                      <p class="mb-2">
                        {{ t.gcIntake.seizures }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.pregnancy_medical.seizures" name="seiz_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.pregnancy_medical.seizures" name="seiz_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Step 5: 五、医疗与健康史 -->
                <div v-show="currentStep === 5" ref="step5Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step5Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <div data-field="regular_menstrual_cycles">
                      <p class="mb-2">
                        {{ t.gcIntake.regularMenstrualCycles }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.medical_health.regular_menstrual_cycles" name="men_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.medical_health.regular_menstrual_cycles" name="men_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="birth_control">
                      <p class="mb-2">
                        {{ t.gcIntake.birthControl }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.medical_health.birth_control" name="bc_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.medical_health.birth_control" name="bc_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.medical_health.birth_control === 'yes'" v-model="form.medical_health.birth_control_type" :label="t.gcIntake.birthControlType" class="mt-4" data-field="birth_control_type" />
                    </div>
                    <div data-field="taking_medications">
                      <p class="mb-2">
                        {{ t.gcIntake.takingMedications }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.medical_health.taking_medications" name="tm_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.medical_health.taking_medications" name="tm_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.medical_health.taking_medications === 'yes'" v-model="form.medical_health.medications_list" :label="t.gcIntake.medicationsList" class="mt-4" data-field="medications_list" />
                    </div>
                    <FormInput v-model="form.medical_health.last_pap_smear" :label="t.gcIntake.lastPapSmear" data-field="last_pap_smear" required />
                    <div data-field="covid_vaccinated">
                      <p class="mb-2">
                        {{ t.gcIntake.covidVaccinated }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.medical_health.covid_vaccinated" name="cov_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.medical_health.covid_vaccinated" name="cov_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="hep_b_vaccinated">
                      <p class="mb-2">
                        {{ t.gcIntake.hepBVaccinated }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.medical_health.hep_b_vaccinated" name="hep_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.medical_health.hep_b_vaccinated" name="hep_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="varicella_vaccinated">
                      <p class="mb-2">
                        {{ t.gcIntake.varicellaVaccinated }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.medical_health.varicella_vaccinated" name="var_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.medical_health.varicella_vaccinated" name="var_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="ongoing_medical_treatment">
                      <p class="mb-2">
                        {{ t.gcIntake.ongoingMedicalTreatment }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.medical_health.ongoing_medical_treatment" name="omt_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.medical_health.ongoing_medical_treatment" name="omt_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="surgeries_past_2y">
                      <p class="mb-2">
                        {{ t.gcIntake.surgeriesPast2y }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.medical_health.surgeries_past_2y" name="sur_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.medical_health.surgeries_past_2y" name="sur_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.medical_health.surgeries_past_2y === 'yes'" v-model="form.medical_health.surgeries_specify" :label="t.gcIntake.surgeriesSpecify" class="mt-4" data-field="surgeries_specify" />
                    </div>
                  </div>
                </div>

                <!-- Step 6: 六、心理健康史 -->
                <div v-show="currentStep === 6" ref="step6Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step6Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <div data-field="anxiety_depression">
                      <p class="mb-2">
                        {{ t.gcIntake.anxietyDepression }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.mental_health.anxiety_depression" name="anx_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.mental_health.anxiety_depression" name="anx_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="bipolar_schizo_personality">
                      <p class="mb-2">
                        {{ t.gcIntake.bipolarSchizoPersonality }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.mental_health.bipolar_schizo_personality" name="bip_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.mental_health.bipolar_schizo_personality" name="bip_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="adhd">
                      <p class="mb-2">
                        {{ t.gcIntake.adhd }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.mental_health.adhd" name="adhd_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.mental_health.adhd" name="adhd_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="meds_anxiety_depression">
                      <p class="mb-2">
                        {{ t.gcIntake.medsAnxietyDepression }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.mental_health.meds_anxiety_depression" name="meds_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.mental_health.meds_anxiety_depression" name="meds_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.mental_health.meds_anxiety_depression === 'yes'" v-model="form.mental_health.meds_specify" :label="t.gcIntake.medsSpecify" class="mt-4" data-field="meds_specify" />
                    </div>
                  </div>
                </div>

                <!-- Step 7: 七、药物使用史 -->
                <div v-show="currentStep === 7" ref="step7Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step7Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <div data-field="drug_use_pregnancy">
                      <p class="mb-2">
                        {{ t.gcIntake.drugUsePregnancy }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.substance_use.drug_use_pregnancy" name="drug_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.substance_use.drug_use_pregnancy" name="drug_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <div v-if="form.substance_use.drug_use_pregnancy === 'yes'" class="mt-4 flex flex-wrap gap-4">
                        <FormCheckbox v-model="form.substance_use.drug_marijuana" :label="t.gcIntake.drugMarijuana" />
                        <FormCheckbox v-model="form.substance_use.drug_fentanyl" :label="t.gcIntake.drugFentanyl" />
                        <FormCheckbox v-model="form.substance_use.drug_methamphetamine" :label="t.gcIntake.drugMethamphetamine" />
                        <FormCheckbox v-model="form.substance_use.drug_mdma" :label="t.gcIntake.drugMDMA" />
                        <FormInput v-model="form.substance_use.drug_other" :label="t.gcIntake.drugOther" />
                      </div>
                    </div>
                    <div data-field="marijuana_current">
                      <p class="mb-2">
                        {{ t.gcIntake.marijuanaCurrent }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.substance_use.marijuana_current" name="marj_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.substance_use.marijuana_current" name="marj_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.substance_use.marijuana_current === 'yes'" v-model="form.substance_use.marijuana_last_use" :label="t.gcIntake.marijuanaLastUse" class="mt-4" data-field="marijuana_last_use" />
                    </div>
                    <div data-field="smoked_vaped_pregnancy">
                      <p class="mb-2">
                        {{ t.gcIntake.smokedVapedPregnancy }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.substance_use.smoked_vaped_pregnancy" name="smoke_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.substance_use.smoked_vaped_pregnancy" name="smoke_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="alcohol">
                      <p class="mb-2">
                        {{ t.gcIntake.alcohol }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.substance_use.alcohol" name="alc_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.substance_use.alcohol" name="alc_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.substance_use.alcohol === 'yes'" v-model="form.substance_use.alcohol_frequency" :label="t.gcIntake.alcoholFrequency" class="mt-4" data-field="alcohol_frequency" />
                    </div>
                  </div>
                </div>

                <!-- Step 8: 八、传染病史 -->
                <div v-show="currentStep === 8" ref="step8Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step8Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <div data-field="syphilis">
                      <p class="mb-2">
                        {{ t.gcIntake.syphilis }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.infectious_disease.syphilis" name="syp_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.infectious_disease.syphilis" name="syp_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="hepatitis_b_c">
                      <p class="mb-2">
                        {{ t.gcIntake.hepatitisBC }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.infectious_disease.hepatitis_b_c" name="hepbc_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.infectious_disease.hepatitis_b_c" name="hepbc_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="genital_herpes">
                      <p class="mb-2">
                        {{ t.gcIntake.genitalHerpes }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.infectious_disease.genital_herpes" name="herp_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.infectious_disease.genital_herpes" name="herp_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="hiv">
                      <p class="mb-2">
                        {{ t.gcIntake.hiv }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.infectious_disease.hiv" name="hiv_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.infectious_disease.hiv" name="hiv_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Step 9: 九、其他医疗状况 -->
                <div v-show="currentStep === 9" ref="step9Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step9Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <div data-field="asthma">
                      <p class="mb-2">
                        {{ t.gcIntake.asthma }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.other_medical.asthma" name="ast_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.other_medical.asthma" name="ast_v2" value="yes" :label="t.form.yes" />
                      </div>
                      <FormInput v-if="form.other_medical.asthma === 'yes'" v-model="form.other_medical.asthma_inhaler_per_week" :label="t.gcIntake.asthmaInhaler" class="mt-4" data-field="asthma_inhaler_per_week" />
                    </div>
                    <div data-field="heart_conditions">
                      <p class="mb-2">
                        {{ t.gcIntake.heartConditions }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.other_medical.heart_conditions" name="heart_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.other_medical.heart_conditions" name="heart_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="cancer_history">
                      <p class="mb-2">
                        {{ t.gcIntake.cancerHistory }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.other_medical.cancer_history" name="can_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.other_medical.cancer_history" name="can_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="scoliosis">
                      <p class="mb-2">
                        {{ t.gcIntake.scoliosis }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.other_medical.scoliosis" name="sco_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.other_medical.scoliosis" name="sco_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="endometrial_ablation">
                      <p class="mb-2">
                        {{ t.gcIntake.endometrialAblation }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.other_medical.endometrial_ablation" name="endo_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.other_medical.endometrial_ablation" name="endo_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Step 10: 十、偏好与匹配考量 -->
                <div v-show="currentStep === 10" ref="step10Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step10Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <FormInput v-model="form.preferences.availability" :label="t.gcIntake.availability" data-field="availability" required />
                    <FormInput v-model="form.preferences.health_insurance" :label="t.gcIntake.healthInsurance" data-field="health_insurance" required />
                    <div data-field="open_twins">
                      <p class="mb-2">
                        {{ t.gcIntake.openTwins }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.preferences.open_twins" name="twins_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.preferences.open_twins" name="twins_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="open_fetal_reduction">
                      <p class="mb-2">
                        {{ t.gcIntake.openFetalReduction }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.preferences.open_fetal_reduction" name="red_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.preferences.open_fetal_reduction" name="red_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="open_termination">
                      <p class="mb-2">
                        {{ t.gcIntake.openTermination }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.preferences.open_termination" name="term_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.preferences.open_termination" name="term_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="open_amniocentesis_cvs">
                      <p class="mb-2">
                        {{ t.gcIntake.openAmniocentesisCVS }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.preferences.open_amniocentesis_cvs" name="cvs_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.preferences.open_amniocentesis_cvs" name="cvs_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="open_same_sex_single_ip">
                      <p class="mb-2">
                        {{ t.gcIntake.openSameSexSingleIP }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.preferences.open_same_sex_single_ip" name="ss_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.preferences.open_same_sex_single_ip" name="ss_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="willing_pump_breast_milk">
                      <p class="mb-2">
                        {{ t.gcIntake.willingPumpBreastMilk }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.preferences.willing_pump_breast_milk" name="pump_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.preferences.willing_pump_breast_milk" name="pump_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="open_ip_hiv">
                      <p class="mb-2">
                        {{ t.gcIntake.openIPHIV }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.preferences.open_ip_hiv" name="iphiv_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.preferences.open_ip_hiv" name="iphiv_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                    <div data-field="open_ip_hepatitis_b">
                      <p class="mb-2">
                        {{ t.gcIntake.openIPHepatitisB }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.preferences.open_ip_hepatitis_b" name="iphep_v2" value="yes" :label="t.form.yes" />
                        <FormRadio v-model="form.preferences.open_ip_hepatitis_b" name="iphep_v2" value="no" :label="t.form.no" />
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Step 11: 十一、法律与行政 -->
                <div v-show="currentStep === 11" ref="step11Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step11Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <div data-field="pending_legal">
                      <p class="mb-2">
                        {{ t.gcIntake.pendingLegal }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.legal_admin.pending_legal" name="legal_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.legal_admin.pending_legal" name="legal_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="criminal_record">
                      <p class="mb-2">
                        {{ t.gcIntake.criminalRecord }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.legal_admin.criminal_record" name="crim_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.legal_admin.criminal_record" name="crim_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <div data-field="government_assistance">
                      <p class="mb-2">
                        {{ t.gcIntake.governmentAssistance }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex gap-8">
                        <FormRadio v-model="form.legal_admin.government_assistance" name="gov_v2" value="no" :label="t.form.no" />
                        <FormRadio v-model="form.legal_admin.government_assistance" name="gov_v2" value="yes" :label="t.form.yes" />
                      </div>
                    </div>
                    <FormInput v-model="form.legal_admin.emergency_contact" :label="t.gcIntake.emergencyContact" class="lg:col-span-2" data-field="emergency_contact" required />
                  </div>
                </div>

                <!-- Step 12: 十二、备注 -->
                <div v-show="currentStep === 12" ref="step12Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step12Title }}
                  </h2>
                  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-28">
                    <FormInput v-model="form.notes.referred_by" :label="t.gcIntake.referredBy" data-field="referred_by" required />
                    <div data-field="medical_records_source">
                      <p class="mb-2">
                        {{ t.gcIntake.medicalRecordsSource }} <span class="text-red-500">*</span>
                      </p>
                      <div class="flex flex-wrap gap-4">
                        <FormRadio v-model="form.notes.medical_records_source" name="mrs_v2" value="patient_portal" :label="t.gcIntake.medicalRecordsPatientPortal" />
                        <FormRadio v-model="form.notes.medical_records_source" name="mrs_v2" value="clinic" :label="t.gcIntake.medicalRecordsClinic" />
                        <FormRadio v-model="form.notes.medical_records_source" name="mrs_v2" value="other" :label="t.gcIntake.medicalRecordsOther" />
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Step 13: 上传照片与同意 -->
                <div v-show="currentStep === 13" ref="step13Ref" class="scroll-mt-24 space-y-6">
                  <h2 class="font-sans text-[20px] text-[var(--yunda-bark)] font-bold lg:text-[24px]" style="font-family: var(--font-text)">
                    {{ t.step13Title }}
                  </h2>
                  <div data-field="uploadPhotos" class="space-y-4">
                    <p class="rounded-3 bg-[rgba(234,232,208,0.28)] p-4 text-4 text-[var(--yunda-bark)] leading-relaxed">
                      {{ tt('Photos help our team prepare a complete profile if you move forward after eligibility review. They are reviewed privately by Yunda Surrogacy and are not sold or shared publicly.', '照片会帮助我们在你通过资格评估并决定继续后准备完整资料。照片由 Yunda Surrogacy 团队私密审核，不会出售或公开分享。') }}
                    </p>
                    <p class="font-medium">
                      {{ t.form.uploadPhotos }} <span class="text-red-500">*</span> ({{ t.form.uploadPhotosMinTip }})
                    </p>
                    <div v-if="form.uploadPhotos.length" class="flex flex-wrap gap-4">
                      <div v-for="(photo, idx) in form.uploadPhotos" :key="idx" class="group relative">
                        <img :src="photo" :alt="`${t.form.uploadPhotos} ${idx + 1}`" class="h-24 w-24 border rounded-2 object-cover">
                        <button type="button" class="absolute right-1 top-1 h-6 w-6 flex items-center justify-center rounded-full bg-black/60 text-white hover:bg-red-500" @click.stop="removePhoto(idx)">
                          <svg width="12" height="12" viewBox="0 0 20 20" fill="none"><path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
                        </button>
                      </div>
                    </div>
                    <div
                      class="flex flex-col cursor-pointer items-center justify-center border-2 rounded-4 border-dashed py-10 transition"
                      :class="form.uploadPhotos.length >= MAX_UPLOAD_PHOTOS || uploadingPhotos ? 'border-gray-300 cursor-not-allowed bg-gray-50' : 'border-[var(--yunda-bark)] hover:bg-[rgba(234,232,208,0.25)]'"
                      @dragover.prevent
                      @drop.prevent="handleDrop"
                      @click="form.uploadPhotos.length < MAX_UPLOAD_PHOTOS && !uploadingPhotos && fileInputRef?.click()"
                    >
                      <span v-if="form.uploadPhotos.length >= MAX_UPLOAD_PHOTOS" class="text-gray-500">{{ t.form.uploadPhotosMaxTip }}</span>
                      <span v-else-if="uploadingPhotos" class="text-gray-500">{{ t.form.uploadPhotosUploading }}</span>
                      <template v-else>
                        <span class="mb-2 block text-6 text-[var(--yunda-bark)]">+</span>
                        <span class="text-5 text-gray-600">{{ t.form.uploadPhotosTip }}</span>
                      </template>
                      <input ref="fileInputRef" type="file" multiple accept="image/*" class="hidden" @change="onPhotoChange">
                    </div>
                  </div>
                  <p class="text-4 text-[var(--yunda-bark)] leading-relaxed">
                    {{ tt('Before submitting, please confirm that we may review your information and contact you about your application. This is a request for review, not a contract or commitment.', '提交前，请确认我们可以审核你的信息并就申请与你联系。这是资格评估申请，不是合同或承诺。') }}
                  </p>
                  <div data-field="finalConsent" class="rounded-3 bg-[rgba(234,232,208,0.2)] p-6">
                    <FormCheckbox
                      v-model="form.finalConsent"
                      :label="t.form.finalConsent.text"
                    />
                    <p class="mt-2 text-13px italic">
                      {{ t.form.finalConsent.disclaimer }}
                    </p>
                  </div>
                </div>

                <!-- 校验提示 <div v-if="validationError">：外面包一层常驻的 aria-live 区域（2026-12-13），提示一出现读屏就会播报；外层没有样式，不影响排版 -->
                <div aria-live="assertive">
                  <div v-if="validationError" class="mt-4 rounded-3 bg-red-50 px-4 py-3 text-sm text-red-600 sm:mt-6 sm:text-base">
                    {{ validationError }}
                  </div>
                </div>

                <div class="flex flex-wrap gap-3 sm:gap-4" :class="currentStep === 1 ? 'mt-4 sm:mt-5 lg:mt-4' : 'mt-10 sm:mt-12'">
                  <button
                    v-if="currentStep > 1"
                    type="button"
                    class="rounded-2 bg-[var(--yunda-bark)] px-8 py-3 text-[var(--yunda-petal)] transition hover:opacity-90"
                    @click="goPrev"
                  >
                    {{ t.btnPrev }}
                  </button>
                  <template v-if="currentStep < TOTAL_STEPS">
                    <button
                      type="button"
                      class="rounded-2 bg-[var(--yunda-bark)] px-8 py-3 text-[var(--yunda-petal)] font-semibold transition disabled:opacity-50 hover:opacity-90"
                      :disabled="isSubmitting"
                      @click="goNext"
                    >
                      {{ t.btnNext }}
                    </button>
                  </template>
                  <template v-else>
                    <button
                      type="button"
                      class="rounded-2 bg-[var(--yunda-bark)] px-8 py-3 text-[var(--yunda-petal)] font-semibold transition disabled:opacity-50 hover:opacity-90"
                      :disabled="!isStep13Valid || isSubmitting || uploadingPhotos"
                      :class="{ 'opacity-50 cursor-not-allowed': !isStep13Valid }"
                      @click="submitFinal"
                    >
                      {{ t.btnSubmit }}
                    </button>
                  </template>
                </div>
              </div>
            </div>

            <p
              class="shrink-0 px-4 pb-7 pt-3 text-center text-3.5 text-white font-medium leading-[1.65] tracking-wide sm:pb-8 md:text-4.5 sm:text-4"
              style="font-family: var(--font-text); text-shadow: 0 1px 12px rgba(0, 0, 0, 0.55)"
            >
              {{ t.landing.heroPillars }}
            </p>
          </div>
        </div>
      </section>

      <div class="ipg gca">
        <!-- 合作机构（Where Trust Meets Standards）：2026-12-13 按要求放在首屏正下方。共用组件不改，只在外面包一层，用 :deep 调间距、底色和标题字号 -->
        <div class="gca-assoc">
          <AssociationSection variant="plain" />
        </div>

        <!-- 审阅说明细带：组件和参数不变，样式见 ip-guide.css 的 .ipg-trust -->
        <div class="ipg-trust ipg-wrap">
          <SeoTrustNote
            :updated="tt('Last updated: December 24, 2026', '最后更新：2026年12月24日')"
            :reviewed-by="tt('Reviewed by Kayla Luo, Co-Founder & COO', 'Kayla Luo（联合创始人兼首席运营官）审阅')"
            :note="tt('This page explains Yunda Surrogacy’s surrogate application support, compensation education, eligibility review, escrow coordination, insurance review, and matching support. Final eligibility depends on medical records, screening, legal review, and program requirements.', '本页说明 Yunda Surrogacy 为代孕妈妈申请者提供的申请支持、补偿说明、资格评估、托管协调、保险审查与匹配支持。最终资格取决于病历、筛查、法律审核与项目要求。')"
            :sources="[
              { label: tt('Surrogate requirements', '代孕妈妈资格'), href: localePath('/surrogate-requirements') },
              { label: tt('Surrogate compensation', '代孕补偿'), href: localePath('/surrogate-compensation') },
              { label: tt('ASRM carrier guidance', 'ASRM 妊娠载体指南'), href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/' },
              { label: tt('ASRM ethics opinion', 'ASRM 伦理意见'), href: 'https://www.asrm.org/practice-guidance/ethics-opinions/consideration-of-the-gestational-carrier-an-ethics-committee-opinion-2023/' },
            ]"
          />
        </div>

        <!-- 提交申请后：深色通栏。左边眉标、H2 和说明；右边 01–04 四步和“开始私密评估”（回到申请卡）。照片仍在首屏，这里不重复放 -->
        <section class="ipg-band ipg-band--ink gca-after">
          <div class="ipg-wrap gca-after__grid">
            <div class="gca-after__head">
              <p class="ipg-eyebrow">
                {{ tt('After You Apply', '提交申请后') }}
              </p>
              <h2 class="ipg-h2 gca-title">
                {{ tt('What Happens After You Submit the Application', '提交申请后会发生什么') }}
              </h2>
              <p class="ipg-lead gca-after__lead">
                {{ tt('After applying, Yunda Surrogacy reviews your information privately and explains next steps before any commitment. If you may qualify, the team walks you through records, screening, compensation, legal coordination, insurance review, escrow, and matching.', '提交后，Yunda Surrogacy 会私密审核你的信息，并在任何承诺前说明下一步。如果你可能符合条件，团队会解释病历、筛查、补偿、法律协调、保险审查、托管和匹配流程。') }}
              </p>
            </div>
            <div class="gca-after__body">
              <ol class="gca-steps">
                <li
                  v-for="(step, index) in v2AfterApplySteps"
                  :key="step"
                  class="gca-step gca-rise"
                >
                  <span class="ipg-num gca-step__num" aria-hidden="true">0{{ index + 1 }}</span>
                  <p class="gca-step__text">
                    {{ step }}
                  </p>
                </li>
              </ol>
              <button
                type="button"
                class="ipg-btn ipg-btn--primary gca-after__cta"
                @click="focusApplication"
              >
                {{ tt('Start Private Review', '开始私密评估') }}
              </button>
            </div>
          </div>
        </section>

        <!-- 保障与支持：纸白色带。标题区左右分栏；四项保障在宽屏排成一行（平板 2 × 2，手机单列），细线分隔 -->
        <section class="ipg-band ipg-band--paper gca-protect">
          <div class="ipg-wrap">
            <div class="ipg-head gca-protect__head">
              <div>
                <p class="ipg-eyebrow">
                  {{ tt('Protection and Support', '保障与支持') }}
                </p>
                <h2 class="ipg-h2 gca-title gca-phrase">
                  {{ tt('You Should Understand Your Protection Before Saying Yes', '在同意前，你应该清楚自己的保障') }}
                </h2>
              </div>
              <p class="ipg-lead gca-protect__lead">
                {{ tt('Yunda Surrogacy coordinates the practical details that matter most to surrogate candidates: legal support, insurance review, escrow, screening, and communication.', 'Yunda Surrogacy 会协调代孕妈妈最关心的实际事项：法律支持、保险审查、托管、筛查和沟通。') }}
              </p>
            </div>
            <ul class="gca-pillars">
              <li
                v-for="pillar in v2ProtectionPillars"
                :key="pillar.title"
                class="gca-pillar gca-rise"
              >
                <p class="gca-pillar__title">
                  {{ pillar.title }}
                </p>
                <p class="ipg-body gca-pillar__body">
                  {{ pillar.body }}
                </p>
              </li>
            </ul>
          </div>
        </section>

        <!-- 第一次做代孕妈妈能得到哪些支持（2026-12-24，EN-SU-04）：直接答案 + 九行表（怎么做、由谁负责），都是站内已有的事实 -->
        <IpgAnswerBlock
          id="first-time-surrogates"
          tone="cream"
          :eyebrow="firstTimeAnswer.eyebrow"
          :title="firstTimeAnswer.title"
          :answer="firstTimeAnswer.answer"
          :columns="firstTimeAnswer.columns"
          :rows="firstTimeAnswer.rows"
          :footnote="firstTimeAnswer.footnote"
          :link="{ label: firstTimeAnswer.linkLabel, to: localePath('/surrogate-compensation') }"
          wide-middle
        />

        <!-- 三个短视频：沙色带。iframe 的 src、title、loading 不变；手机上文字在左、竖版视频在右，桌面三列 -->
        <section class="ipg-band ipg-band--sand gca-videos">
          <div class="ipg-wrap">
            <div class="ipg-head gca-videos__head">
              <h2 class="ipg-h2">
                {{ tt('Understand the Details Before You Move Forward', '继续前先了解关键细节') }}
              </h2>
              <p class="ipg-lead">
                {{ tt('These short videos explain the practical topics most surrogate candidates ask about first: insurance, legal coordination, and escrow payment protection.', '这些短视频会说明代孕妈妈候选人最先关心的实际问题：保险、法律协调和托管付款保障。') }}
              </p>
            </div>
            <ul class="gca-videos__list">
              <li class="gca-video gca-rise">
                <div class="gca-video__text">
                  <p class="gca-video__title">
                    {{ t.landing.shortInsurance }}
                  </p>
                  <p class="gca-video__desc">
                    {{ tt('What coverage review means and why it matters before medical steps begin.', '说明保险审查的含义，以及为什么它应在医疗步骤前明确。') }}
                  </p>
                </div>
                <div class="gca-video__frame">
                  <iframe
                    class="gca-video__iframe"
                    src="https://www.youtube.com/embed/mOwFngnTZvo"
                    title="Yunda Surrogacy — Insurance"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                  />
                </div>
              </li>
              <li class="gca-video gca-rise">
                <div class="gca-video__text">
                  <p class="gca-video__title">
                    {{ t.landing.shortLegal }}
                  </p>
                  <p class="gca-video__desc">
                    {{ tt('How legal coordination helps clarify rights, responsibilities, and decisions.', '说明法律协调如何帮助明确权利、责任和决策边界。') }}
                  </p>
                </div>
                <div class="gca-video__frame">
                  <iframe
                    class="gca-video__iframe"
                    src="https://www.youtube.com/embed/TN4rMZfbhGg"
                    title="Yunda Surrogacy — Legal"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                  />
                </div>
              </li>
              <li class="gca-video gca-rise">
                <div class="gca-video__text">
                  <p class="gca-video__title">
                    {{ t.landing.shortEscrow }}
                  </p>
                  <p class="gca-video__desc">
                    {{ tt('How escrow helps protect compensation handling during the journey.', '说明托管账户如何在流程中保障补偿付款安排。') }}
                  </p>
                </div>
                <div class="gca-video__frame">
                  <iframe
                    class="gca-video__iframe"
                    src="https://www.youtube.com/embed/1oBL9IwOONg"
                    title="Yunda Surrogacy — Escrow"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                  />
                </div>
              </li>
            </ul>
          </div>
        </section>

        <!-- 指南与社群：灰绿色带。三篇指南是一行大号链接（id 和 aria-label 不变）；下面是 Facebook 社群面板：深色底，照片在一侧（装饰图，alt 为空） -->
        <section class="ipg-band ipg-band--sage gca-more">
          <div class="ipg-wrap">
            <nav
              id="surrogate-guides"
              class="gca-guides"
              :aria-label="t.landing.guidesLabel"
            >
              <NuxtLink
                v-for="(guide, index) in t.landing.guides"
                :key="surrogateGuidePaths[index]"
                :to="localePath(surrogateGuidePaths[index])"
                class="gca-guide gca-rise"
              >
                <span class="gca-guide__label">{{ guide.label }}</span>
              </NuxtLink>
            </nav>

            <section class="gca-community" aria-labelledby="surrogate-facebook-group-title">
              <img
                class="gca-community__photo"
                src="/images/pages/be-surrogate/facebook-community.jpg"
                alt=""
                width="1920"
                height="1280"
                loading="lazy"
                decoding="async"
              >
              <div class="ipg-on-dark gca-community__body">
                <p class="ipg-eyebrow">
                  {{ t.landing.facebookGroupEyebrow }}
                </p>
                <h2 id="surrogate-facebook-group-title" class="ipg-h2 gca-community__title gca-phrase">
                  {{ t.landing.facebookGroupTitle }}
                </h2>
                <p class="ipg-body gca-community__text">
                  {{ t.landing.facebookGroupDescription }}
                </p>
                <a
                  href="https://www.facebook.com/share/g/19M2Zx7XzD/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ipg-btn gca-community__cta"
                >
                  {{ t.landing.facebookGroupCta }}
                </a>
              </div>
            </section>
          </div>
        </section>

        <!-- 申请前常见问题：纸白色带。左边眉标、H2 和说明（桌面吸附），右边原生 details，第一条默认展开，答案始终在服务端 HTML 里；问题不是标题 -->
        <section class="ipg-band ipg-band--paper gca-faq">
          <div class="ipg-wrap gca-faq__grid">
            <div class="gca-faq__head">
              <p class="ipg-eyebrow">
                {{ tt('Questions Before Applying', '申请前常见问题') }}
              </p>
              <h2 class="ipg-h2 gca-title gca-phrase">
                {{ tt('Get Clear Answers Before Sharing Your Application', '填写申请前，先获得清晰答案') }}
              </h2>
              <p class="ipg-body gca-faq__intro">
                {{ tt('The application starts a private review. These answers help clarify pay, privacy, commitment, and what happens next.', '提交申请会开启私密评估。以下内容帮助你先了解补偿、隐私、承诺和后续流程。') }}
              </p>
            </div>
            <div class="gca-faq__list">
              <details
                v-for="(item, index) in v2FaqItems"
                :key="item.q"
                class="ipg-faq"
                :open="index === 0"
              >
                <summary>
                  <span class="ipg-faq__q">{{ item.q }}</span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <p class="ipg-faq__a ipg-body">
                  {{ item.a }}
                </p>
              </details>
            </div>
          </div>
        </section>

        <!-- 结尾行动条：深色通栏，居中的标题、说明和“开始我的申请”（回到申请卡）；同心圆只在桌面显示，在文字右侧外面 -->
        <section class="ipg-band ipg-band--ink gca-close">
          <span class="ipg-rings gca-close__rings" aria-hidden="true" />
          <div class="ipg-wrap gca-close__inner">
            <h2 class="ipg-h2 gca-close__title">
              {{ tt('Ready for a Private Eligibility Review?', '准备开始私密资格评估了吗？') }}
            </h2>
            <p class="ipg-lead gca-close__lead">
              {{ tt('Share your application with Yunda Surrogacy and our team will help you understand whether this journey may be a fit.', '向 Yunda Surrogacy 提交申请，我们的团队会帮助你了解这段旅程是否可能适合你。') }}
            </p>
            <button
              type="button"
              class="ipg-btn ipg-btn--primary gca-close__cta"
              @click="focusApplication"
            >
              {{ tt('Start My Application', '开始我的申请') }}
            </button>
          </div>
        </section>
      </div>
    </main>

    <GcInformationSection />

    <AppFooter />
  </div>
</template>

<style src="@/assets/css/ip-guide.css"></style>

<style scoped>
/*
 * 代孕妈妈申请页专用样式（2026-12-13）。首屏（背景照片、标题、金额、补偿条件和申请卡）按要求保持改版前的样子，
 * 只用模板里的工具类，这里没有它的样式；这里是首屏以下各节（都在 .ipg.gca 里）的样式。
 * 共用版式来自 ip-guide.css（ipg-），这里只放本页的 gca- 类和几处覆盖：
 * - .ipg-eyebrow：12px → 13px（小标签不小于 13px）；
 * - .ipg-h2、.ipg-body / .ipg-lead：加 text-wrap；.ipg-num：中文页也用 Cormorant 数字；
 * - 本页锚点的 scroll-margin-top 只让出固定页头（共用的 150 / 170px 是给吸顶目录留的，本页没有）；
 * - 胶囊按钮聚焦时保持圆角（共用的焦点样式把圆角改成 6px）；
 * - .gca-community 里的颜色按深色底调整。
 * 动效都写在文件末尾的 prefers-reduced-motion: no-preference 里；随滚动出现的效果再包一层 @supports (animation-timeline: view())。
 */

/* ---------- 通用 ---------- */
.ipg-eyebrow {
  font-size: 13px;
}

.ipg-h2 {
  text-wrap: balance;
}

/* 中文标题没有空格，balance 会为了等长把词拆开；没有标点可断的中文 H2 改用 pretty */
:lang(zh) .ipg-h2:not(.gca-phrase) {
  text-wrap: pretty;
}

.ipg-body,
.ipg-lead {
  text-wrap: pretty;
}

/* 数字在中英文里都用 Cormorant，中文页的数字字形和英文页一致 */
.ipg-num {
  font-family: 'Cormorant', var(--font-display);
}

/* 带标点或空格的中文标题只在这些位置换行；放不下时仍允许任意处换行，不会溢出 */
:lang(zh) .gca-phrase {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

.gca {
  /* 固定页头的高度（手机 80px，平板起 100px），和 ipg-wrap 的左右内边距 */
  --gca-head: 80px;
  --gca-pad: 20px;
  --gca-col-gap: 56px;
}

@media (min-width: 640px) {
  .gca {
    --gca-pad: 28px;
  }
}

@media (min-width: 768px) {
  .gca {
    --gca-head: 100px;
  }
}

@media (min-width: 1024px) {
  .gca {
    --gca-pad: 40px;
  }
}

@media (min-width: 1280px) {
  .gca {
    --gca-col-gap: 72px;
  }
}

.gca-title {
  margin-top: 16px;
}

/* 胶囊按钮聚焦时保持圆角（共用样式里的焦点框把圆角改成了 6px） */
.gca .ipg-btn:focus-visible {
  border-radius: 999px;
}

/* 本页没有吸顶目录：锚点只让出固定页头 */
.gca #surrogate-guides,
.gca #surrogate-facebook-group-title {
  scroll-margin-top: calc(var(--gca-head) + 24px);
}

/* ---------- 提交申请后（深色） ---------- */
.gca-after__grid {
  position: relative;
  display: grid;
  grid-template-areas:
    'head'
    'body';
  row-gap: 36px;
}

.gca-after::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(50% 60% at 0% 100%, rgba(193, 124, 69, 0.18), rgba(193, 124, 69, 0) 72%);
  pointer-events: none;
}

.gca-after__head {
  grid-area: head;
}

.gca-after__lead {
  max-width: 34em;
  margin-top: 18px;
  color: rgba(250, 241, 224, 0.86);
}

.gca-after__body {
  grid-area: body;
}

.gca-steps {
  position: relative;
  display: grid;
}

.gca-step {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr);
  column-gap: 16px;
  align-items: start;
  padding-block: 20px;
  border-top: 1px solid var(--ipg-line-light);
}

.gca-step:last-child {
  border-bottom: 1px solid var(--ipg-line-light);
}

.gca-step__num {
  font-size: 48px;
  line-height: 0.86;
}

.gca-step__text {
  padding-top: 2px;
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--ipg-cream);
}

:lang(zh) .gca-step__text {
  font-size: 17px;
  line-height: 1.7;
}

.gca-after__cta {
  margin-top: 30px;
}

@media (max-width: 639px) {
  .gca-after__cta {
    width: 100%;
  }
}

@media (min-width: 1024px) {
  .gca-after__grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-areas: 'head body';
    column-gap: 88px;
    row-gap: 48px;
    align-items: start;
  }

  .gca-step {
    grid-template-columns: 96px minmax(0, 1fr);
    column-gap: 28px;
    padding-block: 30px;
  }

  .gca-step__num {
    font-size: 72px;
  }

  .gca-step__text {
    padding-top: 8px;
    font-size: 27px;
    line-height: 1.28;
  }

  :lang(zh) .gca-step__text {
    font-size: 21px;
    line-height: 1.65;
  }

  .gca-after__cta {
    margin-top: 40px;
  }
}

/* ---------- 保障与支持（纸白） ---------- */
.gca-protect__lead {
  color: rgba(60, 36, 21, 0.88);
}

.gca-pillars {
  display: grid;
  border-top: 2px solid var(--ipg-bark);
}

.gca-pillar {
  padding-block: 24px;
  border-bottom: 1px solid var(--ipg-line);
}

.gca-pillar__title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
}

:lang(zh) .gca-pillar__title {
  font-size: 20px;
  line-height: 1.45;
}

/* 标题前一个枫色小菱形 */
.gca-pillar__title::before {
  content: '';
  flex: none;
  width: 7px;
  height: 7px;
  background: var(--ipg-maple);
  rotate: 45deg;
}

.gca-pillar__body {
  margin-top: 10px;
}

@media (min-width: 768px) {
  .gca-pillars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 48px;
  }

  .gca-pillar {
    padding-block: 30px;
  }
}

@media (min-width: 1200px) {
  .gca-pillars {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 0;
    border-bottom: 1px solid var(--ipg-line);
  }

  .gca-pillar {
    padding: 34px 28px 10px;
    border-bottom: 0;
  }

  .gca-pillar:first-child {
    padding-left: 0;
  }

  .gca-pillar + .gca-pillar {
    border-left: 1px solid var(--ipg-line);
  }

  .gca-pillar__body {
    margin-top: 14px;
  }
}

/* ---------- 短视频（沙色） ---------- */
.gca-videos__list {
  display: grid;
  border-top: 1px solid var(--ipg-line-strong);
}

.gca-video {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 42%;
  column-gap: 18px;
  align-items: center;
  padding-block: 22px;
  border-bottom: 1px solid var(--ipg-line);
}

.gca-video__title {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

:lang(zh) .gca-video__title {
  letter-spacing: 0.12em;
}

.gca-video__desc {
  margin-top: 10px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.3;
  text-wrap: pretty;
}

:lang(zh) .gca-video__desc {
  font-size: 16px;
  line-height: 1.7;
}

.gca-video__frame {
  overflow: hidden;
  aspect-ratio: 9 / 16;
  border-radius: 16px;
  background: var(--ipg-ink);
  box-shadow: 0 18px 40px rgba(42, 26, 16, 0.18);
}

.gca-video__iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

@media (min-width: 900px) {
  /* 三列各 300px 宽、两端对齐：竖版视频占满整列，列顶的粗线和视频同宽 */
  .gca-videos__list {
    grid-template-columns: repeat(3, minmax(0, 300px));
    justify-content: space-between;
    column-gap: 40px;
    border-top: 0;
  }

  .gca-video {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    align-items: start;
    row-gap: 22px;
    padding: 26px 0 0;
    border-top: 2px solid var(--ipg-bark);
    border-bottom: 0;
  }

  .gca-video__frame {
    width: 100%;
    max-width: 300px;
    border-radius: 20px;
  }

  .gca-video__desc {
    font-size: 22px;
  }

  :lang(zh) .gca-video__desc {
    font-size: 17px;
  }
}

/* ---------- 指南与社群（灰绿） ---------- */
.gca-guides {
  display: grid;
  border-top: 2px solid var(--ipg-bark);
}

.gca-guide {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 76px;
  padding-block: 16px;
  border-bottom: 1px solid var(--ipg-line-strong);
  color: var(--ipg-bark);
}

.gca-guide__label {
  padding-bottom: 3px;
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: 600;
  line-height: 1.2;
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
}

:lang(zh) .gca-guide__label {
  font-size: 20px;
  line-height: 1.45;
}

/* 行尾：描边圆圈里一个箭头（装饰） */
.gca-guide::after {
  content: '';
  flex: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--ipg-line-strong);
  border-radius: 50%;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%238a4f24' stroke-width='1.4'/%3E%3C/svg%3E")
    center / 16px 12px no-repeat;
}

.gca-guide:hover .gca-guide__label,
.gca-guide:focus-visible .gca-guide__label {
  background-size: 100% 1px;
}

.gca-guide:hover::after,
.gca-guide:focus-visible::after {
  border-color: var(--ipg-maple-deep);
  background-color: var(--ipg-maple-deep);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23fff' stroke-width='1.4'/%3E%3C/svg%3E");
}

.gca-community {
  position: relative;
  display: grid;
  margin-top: 44px;
  overflow: hidden;
  border-radius: var(--ipg-radius);
  background: var(--ipg-ink);
  color: var(--ipg-cream);
  box-shadow: 0 30px 70px rgba(42, 26, 16, 0.2);
}

.gca-community__photo {
  display: block;
  width: 100%;
  height: 220px;
  object-fit: cover;
  object-position: center 45%;
}

/* 照片和深色文字区之间的渐变过渡 */
.gca-community::after {
  content: '';
  position: absolute;
  top: 120px;
  right: 0;
  left: 0;
  height: 101px;
  background: linear-gradient(180deg, rgba(42, 26, 16, 0), var(--ipg-ink));
  pointer-events: none;
}

.gca-community__body {
  position: relative;
  z-index: 1;
  padding: 8px 22px 32px;
}

.gca-community__title {
  margin-top: 14px;
}

.gca-community__text {
  max-width: 34em;
  margin-top: 14px;
}

.gca-community__cta {
  margin-top: 26px;
  background: var(--ipg-cream);
  color: var(--ipg-ink);
}

.gca-community__cta:hover {
  background: #fff;
}

.gca-community a:focus-visible {
  outline-color: var(--ipg-accent-on-dark);
}

@media (max-width: 639px) {
  .gca-community__cta {
    width: 100%;
  }
}

@media (min-width: 900px) {
  .gca-guides {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 40px;
    border-top: 0;
  }

  .gca-guide {
    min-height: 96px;
    padding-block: 22px;
    border-top: 2px solid var(--ipg-bark);
    border-bottom: 1px solid var(--ipg-line-strong);
  }

  .gca-community {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    min-height: 440px;
    margin-top: 64px;
  }

  .gca-community__photo {
    grid-column: 2;
    grid-row: 1;
    height: 100%;
  }

  .gca-community::after {
    top: 0;
    right: auto;
    bottom: 0;
    left: calc(100% * 6 / 11 - 1px);
    width: 140px;
    height: auto;
    background: linear-gradient(90deg, var(--ipg-ink), rgba(42, 26, 16, 0));
  }

  .gca-community__body {
    grid-column: 1;
    grid-row: 1;
    align-self: center;
    padding: 56px 40px 56px 56px;
  }
}

/* ---------- 合作机构（共用组件，只改间距、底色和标题） ---------- */
.gca-assoc :deep(section[class]) {
  padding: 56px var(--gca-pad) !important;
  border-top: 1px solid var(--ipg-line);
  background: var(--ipg-cream) !important;
}

.gca-assoc :deep(section > div) {
  max-width: 1160px;
}

.gca-assoc :deep(h2) {
  margin-bottom: 36px;
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.12;
  text-wrap: balance;
}

:lang(zh) .gca-assoc :deep(h2) {
  font-size: 27px;
  line-height: 1.35;
}

@media (min-width: 1024px) {
  .gca-assoc :deep(section[class]) {
    padding-block: 88px !important;
  }

  .gca-assoc :deep(h2) {
    margin-bottom: 52px;
    font-size: 46px;
  }

  :lang(zh) .gca-assoc :deep(h2) {
    font-size: 38px;
  }
}

/* ---------- 常见问题（纸白） ---------- */
.gca-faq__grid {
  display: grid;
  gap: 28px;
}

.gca-faq__intro {
  max-width: 34em;
  margin-top: 16px;
}

.gca-faq .ipg-faq__q {
  flex: 1;
  min-width: 0;
}

.gca-faq .ipg-faq > summary:hover .ipg-faq__q {
  color: var(--ipg-accent);
}

.gca-faq .ipg-faq > summary:hover .ipg-faq__icon {
  border-color: var(--ipg-maple);
}

@media (min-width: 1024px) {
  .gca-faq__grid {
    grid-template-columns: minmax(0, 4.4fr) minmax(0, 7.6fr);
    column-gap: 72px;
    align-items: start;
  }

  .gca-faq__head {
    position: sticky;
    top: calc(var(--gca-head) + 36px);
  }

  :lang(zh) .gca .ipg-faq__q {
    font-size: 20px;
  }
}

/* ---------- 结尾行动条（深色，居中） ---------- */
.gca-close::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(55% 80% at 50% 100%, rgba(193, 124, 69, 0.22), rgba(193, 124, 69, 0) 72%);
  pointer-events: none;
}

.gca-close__rings {
  display: none;
  top: 50%;
  right: -300px;
  margin-top: -310px;
}

.gca-close__inner {
  position: relative;
  display: grid;
  justify-items: center;
  text-align: center;
}

.gca-close__title {
  max-width: 16em;
}

.gca-close__lead {
  max-width: 32em;
  margin-top: 18px;
  color: rgba(250, 241, 224, 0.86);
  text-wrap: balance;
}

.gca-close__cta {
  margin-top: 30px;
}

@media (max-width: 639px) {
  .gca-close__cta {
    width: 100%;
  }
}

@media (min-width: 1024px) {
  .gca-close {
    padding-block: 112px;
  }

  .gca-close__rings {
    display: block;
  }

  .gca-close__title {
    font-size: 58px;
    line-height: 1.06;
  }

  :lang(zh) .gca-close__title {
    font-size: 44px;
    line-height: 1.3;
  }

  .gca-close__lead {
    margin-top: 22px;
  }

  .gca-close__cta {
    margin-top: 38px;
  }
}

/* ---------- 动效（渐进增强） ----------
 * 只在用户没有要求减少动效时生效；只动 opacity、transform 和下划线的 background-size，不改变布局。
 * 随滚动出现的效果只用 animation-timeline: view()，不支持的浏览器直接显示静态页面。首屏没有动效。
 */
@media (prefers-reduced-motion: no-preference) {
  /* 链接：箭头滑动、下划线画出 */
  .gca-guide::after {
    transition:
      color 0.2s ease,
      translate 0.25s ease,
      background-color 0.25s ease,
      border-color 0.25s ease;
  }

  .gca-guide:hover::after,
  .gca-guide:focus-visible::after {
    translate: 4px 0;
  }

  .gca-guide__label {
    transition: background-size 0.4s ease;
  }

  .gca-faq .ipg-faq__q {
    transition: color 0.2s ease;
  }

  /* 结尾的同心圆很慢地漂移（只在桌面显示，在文字右侧外面） */
  .gca-close__rings {
    animation: gca-drift 24s ease-in-out infinite alternate;
  }

  @supports (animation-timeline: view()) {
    /* 各块滚动进入视口时上浮并淡入；露出 220px 时已完全显示 */
    .gca-rise {
      animation: gca-rise linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 100%;
      animation-range: entry 0% entry min(100%, 220px);
    }

    /* 四项保障、三篇指南在宽屏横排时依次出现 */
    @media (min-width: 900px) {
      .gca-guide:nth-child(2),
      .gca-video:nth-child(2) {
        animation-range: entry 40px entry 260px;
      }

      .gca-guide:nth-child(3),
      .gca-video:nth-child(3) {
        animation-range: entry 80px entry 300px;
      }
    }

    @media (min-width: 1200px) {
      .gca-pillar:nth-child(2) {
        animation-range: entry 40px entry 260px;
      }

      .gca-pillar:nth-child(3) {
        animation-range: entry 80px entry 300px;
      }

      .gca-pillar:nth-child(4) {
        animation-range: entry 120px entry 340px;
      }
    }
  }
}

@keyframes gca-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
}

@keyframes gca-drift {
  to {
    transform: translate3d(-18px, 14px, 0) scale(1.04);
  }
}
</style>

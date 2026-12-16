<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import DisclosureGroup from '@/components/base/DisclosureGroup.vue'
import MessageModal from '@/components/base/MessageModal.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import FormCheckbox from '@/components/form/FormCheckbox.vue'
import FormDatePicker from '@/components/form/FormDatePicker.vue'
import FormInput from '@/components/form/FormInput.vue'
import FormPhoneInput from '@/components/form/FormPhoneInput.vue'
import FormRadio from '@/components/form/FormRadio.vue'
import FormSelect from '@/components/form/FormSelect.vue'
import IpgProofBand from '@/components/ip-guide/IpgProofBand.vue'
import { useApi } from '~/composables/useApi'
import { getAllCountries, getPhoneCodeByCountry, getStatesByCountry } from '~/data/countries-states'
import { buildCoreServicePageSchemas, buildFAQPageSchema, buildItemListSchema } from '~/utils/schema'

const form = reactive({
  // 基本信息 - 保留用于fullLegalName合并
  lastName: '',
  firstName: '',

  // API字段
  accountId: 0,
  dateOfBirth: '',
  email: '',
  phoneNumber: '',
  countryCode: '+1',
  city: '',
  country: 'US',
  stateProvince: '',

  // 身份信息
  genderIdentity: '',
  genderSelfDescribe: '',
  pronouns: '',
  pronounsSelfDescribe: '',
  sexualOrientation: '',
  sexualOrientationSelfDescribe: '',

  // 种族 - 保留对象形式，提交时转换
  ethnicity: {
    asian: false,
    white: false,
    black: false,
    hispanic: false,
    middleEastern: false,
    nativeAmerican: false,
    pacificIslander: false,
    mixedRace: false,
    preferNotToSay: false,
    other: false,
    otherText: '',
  },
  ethnicitySelfDescribe: '', // 添加用于其他种族描述

  // 语言 - 保留对象形式，提交时转换
  languages: {
    english: false,
    mandarin: false,
    cantonese: false,
    spanish: false,
    french: false,
    korean: false,
    japanese: false,
    hindi: false,
    vietnamese: false,
    russian: false,
    arabic: false,
    portuguese: false,
    tagalog: false,
    german: false,
    italian: false,
    other: false,
    otherText: '',
  },
  otherLanguage: '', // 添加用于其他语言描述

  // 项目意向
  desiredChildrenCount: '',
  journeyStartTiming: '',
  programInterests: '',
  initialQuestions: '',

  // 胚胎与医疗情况
  hasEmbryos: '',
  embryoClinicName: '',
  embryoCount: '',
  pgtStatus: '',
  hasFertilityClinic: '',
  fertilityClinicName: '',

  // 联系来源
  referralSource: '',

  // 联系偏好
  preferredContactMethod: [] as string[], // Phone, Email, Others

  // 关系状态
  relationshipStatus: '',

  // 同意条款
  consentAgreement: false,
  consentTermsAndPrivacy: false, // 新增：同意 Terms of Service 和 Privacy Policy
  consentSMS: false,
})

const countries = computed(() => getAllCountries())

const states = computed(() => {
  return getStatesByCountry(form.country)
})

watch(() => form.country, (newCountry) => {
  form.stateProvince = ''

  const phoneCode = getPhoneCodeByCountry(newCountry)
  if (phoneCode) {
    form.countryCode = phoneCode
  }
})

const { submitParentApplication } = useApi()
const { t, locale } = useI18n()
const { $fbPixel } = useNuxtApp()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
const router = useRouter()
const localePath = useLocalePath()

function tt(en: string, zh: string) {
  return locale.value === 'zh' ? zh : en
}

const heroProofPoints = computed(() => [
  tt('California-centered U.S. surrogacy agency', '以加州为核心的美国代孕机构'),
  tt('English / Mandarin bilingual support', '英文 / 中文双语支持'),
  tt('Legal, insurance, escrow, and IVF coordination', '法律、保险、托管与 IVF 协调'),
  tt('Support for international, LGBTQ+, and single intended parents', '支持国际、LGBTQ+ 与单身意向父母'),
])

// 版式装饰用的两位编号（aria-hidden）
function pad(value: number) {
  return String(value).padStart(2, '0')
}

const intendedParentAudiences = computed(() => [
  {
    icon: 'lucide:flask-conical',
    title: tt('You already have embryos', '你已经有胚胎'),
    copy: tt(
      'We help coordinate surrogate matching, screening, legal steps, escrow setup, transfer planning, and pregnancy support with your IVF clinic.',
      '我们可协助与 IVF 诊所衔接代孕妈妈匹配、筛查、法律步骤、托管账户、移植计划与孕期支持。',
    ),
  },
  {
    icon: 'lucide:building-2',
    title: tt('You are still choosing an IVF clinic', '你仍在选择 IVF 诊所'),
    copy: tt(
      'We can help you understand clinic coordination, donor egg options, embryo creation timelines, and what to prepare before matching.',
      '我们可以帮助你了解诊所协调、供卵选择、胚胎创建时间线，以及匹配前需要准备的事项。',
    ),
  },
  {
    icon: 'lucide:languages',
    title: tt('You are international or Chinese-speaking', '你是国际或中文家庭'),
    copy: tt(
      'Our bilingual team supports English and Mandarin communication and helps international intended parents understand the U.S. surrogacy process.',
      '我们的双语团队支持英文与中文沟通，帮助国际意向父母理解美国代孕流程。',
    ),
  },
  {
    icon: 'lucide:heart-handshake',
    title: tt('You are LGBTQ+ or a single intended parent', '你是 LGBTQ+ 或单身意向父母'),
    copy: tt(
      'We support inclusive family-building paths and help you understand donor coordination, parentage planning, and agency support.',
      '我们支持多元家庭路径，帮助你了解捐赠者协调、亲权规划与机构支持。',
    ),
  },
  {
    icon: 'lucide:search-check',
    title: tt('You are comparing surrogacy agencies', '你正在比较代孕机构'),
    copy: tt(
      'We help you compare timeline, cost, protection, communication, and what is included before you choose an agency.',
      '我们帮助你在选择机构前比较时间线、费用、保障、沟通方式与服务包含内容。',
    ),
  },
])

const afterApplySteps = computed(() => [
  {
    title: tt('Tell us where you are now', '告诉我们你目前在哪一步'),
    copy: tt(
      'Share your goals, timeline, family profile, embryo or clinic status, and early questions.',
      '分享你的目标、时间线、家庭情况、胚胎或诊所状态，以及早期问题。',
    ),
  },
  {
    title: tt('Receive a private team review', '获得团队私密评估'),
    copy: tt(
      'Our team reviews your information and identifies the most relevant next steps for your surrogacy journey.',
      '我们的团队会审阅你的信息，并梳理与你的代孕旅程最相关的下一步。',
    ),
  },
  {
    title: tt('Get personalized guidance', '获得个性化指导'),
    copy: tt(
      'We follow up with a personalized information package and, if helpful, a private consultation. No pressure and no commitment.',
      '我们会发送个性化资料包；如适合，也可安排私密咨询。无压力，无承诺。',
    ),
  },
])

const protectionPillars = computed(() => [
  {
    icon: 'lucide:users',
    title: tt('Surrogate matching', '代孕妈妈匹配'),
    copy: tt(
      'We help align preferences, expectations, readiness, and communication style so the match starts with clarity.',
      '我们帮助协调偏好、期待、准备度与沟通方式，让匹配从清晰开始。',
    ),
  },
  {
    icon: 'lucide:receipt-text',
    title: tt('Cost planning', '费用规划'),
    copy: tt(
      'We explain agency services, surrogate compensation, IVF clinic costs, legal fees, insurance needs, escrow, and case-dependent expenses.',
      '我们说明机构服务、代孕妈妈补偿、IVF 诊所费用、法律费用、保险需求、托管与个案相关费用。',
    ),
  },
  {
    icon: 'lucide:scale',
    title: tt('Legal coordination', '法律协调'),
    copy: tt(
      'We coordinate with qualified legal professionals around contracts, parentage planning, and key timing milestones.',
      '我们与合格法律专业人士协调合同、亲权规划与关键时间节点。',
    ),
  },
  {
    icon: 'lucide:shield-check',
    title: tt('Insurance review', '保险审查'),
    copy: tt(
      'We help review pregnancy coverage, newborn insurance planning, and the insurance questions that can affect total cost.',
      '我们协助审查孕期保险、新生儿保险规划，以及可能影响总费用的保险问题。',
    ),
  },
  {
    icon: 'lucide:landmark',
    title: tt('Escrow and trust account support', '托管与信托账户支持'),
    copy: tt(
      'Milestone-based fund management helps keep payments organized, documented, and easier to understand.',
      '基于里程碑的资金管理让付款更有序、更可记录，也更易理解。',
    ),
  },
  {
    icon: 'lucide:clipboard-check',
    title: tt('IVF clinic coordination', 'IVF 诊所协调'),
    copy: tt(
      'We support communication around embryo status, donor egg needs, transfer timing, clinic requirements, and pregnancy updates.',
      '我们支持围绕胚胎状态、供卵需求、移植时间、诊所要求与孕期更新的沟通。',
    ),
  },
])

const parentTestimonials = computed(() => [
  {
    quote: tt(
      'We felt genuinely supported at every step. The team was transparent, kind, and professional.',
      '从每一步中，我们都感受到真诚支持。团队透明、温暖且专业。',
    ),
    author: tt('Intended Parent', '意向父母'),
  },
  {
    quote: tt(
      'Clear communication, strong coordination with clinic and legal partners, and true care for both surrogates and parents.',
      '清晰沟通、与诊所及法律伙伴的强协调，以及对代母和父母双方真正的关怀。',
    ),
    author: tt('Growing Family', '成长中的家庭'),
  },
])

const landingFaqItems = computed(() => [
  {
    question: tt('Do I need embryos before applying?', '申请前必须已经有胚胎吗？'),
    answer: tt(
      'No. Intended parents can contact Yunda Surrogacy before or after embryos are created. Some families already have embryos, while others are still choosing an IVF clinic, considering donor eggs, or comparing timelines. The application helps us understand your current stage and recommend the next practical step.',
      '不必须。准父母可以在已有胚胎前或已有胚胎后联系 Yunda Surrogacy。有些家庭已经有胚胎，有些仍在选择 IVF 诊所、考虑供卵或比较时间线。申请表帮助我们了解你当前阶段，并建议下一步。',
    ),
  },
  {
    question: tt('Can I apply if I am still choosing an IVF clinic?', '如果我还在选择 IVF 诊所，可以申请吗？'),
    answer: tt(
      'Yes. You can apply while you are still choosing an IVF clinic. Yunda Surrogacy can help you understand how clinic selection, embryo creation, donor egg options, transfer planning, legal timing, and surrogate matching fit together before you commit to a full journey.',
      '可以。即使你仍在选择 IVF 诊所，也可以先提交申请。Yunda Surrogacy 可以帮助你理解诊所选择、胚胎创建、供卵选择、移植计划、法律时间节点和代孕妈妈匹配如何衔接。',
    ),
  },
  {
    question: tt('How much does surrogacy usually cost?', '代孕通常需要多少钱？'),
    answer: tt(
      'Surrogacy cost depends on IVF clinic fees, embryo status, surrogate compensation, legal work, insurance review, escrow, and pregnancy-related expenses. Yunda Surrogacy helps intended parents compare cost categories and scope clearly, because a low headline number may not include the same services.',
      '代孕费用取决于 IVF 诊所费用、胚胎状态、代孕妈妈补偿、法律工作、保险审查、托管和孕期相关费用。Yunda Surrogacy 帮助准父母清晰比较费用类别和服务范围，因为较低的总价不一定包含同样内容。',
    ),
  },
  {
    question: tt('What happens after I submit the application?', '提交申请后会发生什么？'),
    answer: tt(
      'After you submit the application, Yunda Surrogacy reviews your information privately, identifies your current stage, and follows up with relevant guidance. If your situation is a fit for a consultation, the team may share a personalized information package and invite you to discuss next steps.',
      '提交申请后，Yunda Surrogacy 会私密审阅你的信息，判断你当前所处阶段，并提供相关指导。如果适合进一步咨询，团队可能会发送个性化资料包，并邀请你沟通下一步。',
    ),
  },
  {
    question: tt('Will I be pressured to sign with Yunda Surrogacy?', '提交后会被催促签约吗？'),
    answer: tt(
      'No. Submitting the intended parent application is not a contract and does not create an obligation. It starts a private review so you can understand your options, questions, likely timeline, and cost planning before making any commitment.',
      '不会。提交准父母申请不是合同，也不会形成义务。它只是开启私密评估，帮助你在承诺前了解选择、问题、可能时间线和费用规划。',
    ),
  },
  {
    question: tt('Do you support international or Chinese-speaking intended parents?', '你们支持国际或中文意向父母吗？'),
    answer: tt(
      'Yes. Yunda Surrogacy supports international and Chinese-speaking intended parents with English and Mandarin communication, U.S. clinic coordination, timeline planning, travel-related context, and help understanding legal, insurance, escrow, and newborn-document steps.',
      '支持。Yunda Surrogacy 为国际和中文准父母提供英文与中文沟通、美国诊所协调、时间线规划、旅行相关说明，并帮助理解法律、保险、托管和新生儿文件步骤。',
    ),
  },
  {
    question: tt('Do you support LGBTQ+ couples and single parents?', '你们支持 LGBTQ+ 伴侣和单身父母吗？'),
    answer: tt(
      'Yes. Yunda Surrogacy supports LGBTQ+ couples, single intended parents, and families with different paths to parenthood. Depending on your situation, coordination may include donor egg or donor sperm planning, IVF clinic communication, surrogate matching, and parentage planning with legal professionals.',
      '支持。Yunda Surrogacy 支持 LGBTQ+ 伴侣、单身准父母以及不同家庭路径。根据你的情况，协调内容可能包括供卵或供精规划、IVF 诊所沟通、代孕妈妈匹配，以及由法律专业人士参与的亲权规划。',
    ),
  },
  {
    question: tt('How are legal, insurance, and escrow steps handled?', '法律、保险和托管步骤如何处理？'),
    answer: tt(
      'Yunda Surrogacy coordinates around legal, insurance, escrow, and fertility steps so intended parents understand timing and responsibilities. Licensed professionals handle legal, medical, insurance, and escrow decisions; Yunda Surrogacy helps keep communication, documents, and milestones organized.',
      'Yunda Surrogacy 围绕法律、保险、托管和生育环节进行协调，帮助准父母理解时间节点与责任。法律、医疗、保险和托管决定由相应持证专业人士处理；Yunda Surrogacy 帮助沟通、文件和里程碑保持有序。',
    ),
  },
])

const parentApplicationSteps = computed(() => [
  {
    title: t('parent.application.sections.basicInfo'),
    text: t('parent.application.welcome.message1'),
  },
  {
    title: t('parent.application.sections.familyProfile'),
    text: t('parent.application.welcome.message2'),
  },
  {
    title: t('parent.application.sections.programInterests'),
    text: t('parent.application.welcome.scrollPrompt'),
  },
  {
    title: t('parent.application.sections.consent'),
    text: t('parent.application.form.consentAgreement.label'),
  },
])

const parentFaqItems = computed(() => [
  ...landingFaqItems.value,
])

const parentApplicationItemListSchema = computed(() => buildItemListSchema({
  name: t('parent.application.pageTitle'),
  description: t('parent.application.welcome.message1'),
  items: parentApplicationSteps.value.map((step, index) => ({
    position: index + 1,
    name: step.title,
    description: step.text,
    url: '/be-parents',
  })),
  baseUrl: siteUrl.value || undefined,
  locale: locale.value,
}))

const parentFaqSchema = computed(() => buildFAQPageSchema({
  name: `${t('parent.application.pageTitle')} FAQ`,
  description: t('parent.application.welcome.message2'),
  faqs: parentFaqItems.value,
  baseUrl: siteUrl.value || undefined,
  url: '/be-parents',
  locale: locale.value,
}))

const parentCoreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: '/be-parents',
  name: tt('Surrogacy for Intended Parents', '准父母代孕服务'),
  description: tt(
    'Private surrogacy guidance for intended parents, including matching, IVF clinic coordination, legal steps, insurance review, escrow, and bilingual care.',
    '为准父母提供私密代孕指导，包括匹配、IVF 诊所协调、法律步骤、保险审查、托管和双语支持。',
  ),
  about: tt('Intended parent surrogacy application and private consultation pathway', '准父母代孕申请与私密咨询路径'),
  dateModified: '2026-12-13',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  audience: [
    tt('Intended parents', '准父母'),
    tt('International intended parents', '国际准父母'),
    tt('LGBTQ+ intended parents', 'LGBTQ+ 准父母'),
    tt('Single intended parents', '单身准父母'),
  ],
  service: {
    name: tt('Intended Parent Surrogacy Program', '准父母代孕项目'),
    description: tt(
      'Yunda Surrogacy supports intended parents with surrogate matching, IVF clinic coordination, cost planning, legal coordination, insurance review, escrow support, and case management.',
      'Yunda Surrogacy 为准父母提供代孕妈妈匹配、IVF 诊所协调、费用规划、法律协调、保险审查、托管支持和个案管理。',
    ),
    serviceType: tt('Intended parent surrogacy services', '准父母代孕服务'),
    areaServed: ['California', 'United States', 'International intended parents'],
  },
  breadcrumbs: [
    { name: tt('Home', '首页'), url: '/' },
    { name: tt('For Intended Parents', '准父母指南'), url: '/intended-parents' },
    { name: tt('Become a Parent', '成为父母'), url: '/be-parents' },
  ],
  locale: locale.value,
}))

useHead(() => {
  const scripts = []
  parentCoreServicePageSchemas.value.forEach((schema, index) => {
    scripts.push({
      key: `schema-parent-core-${index}`,
      type: 'application/ld+json',
      children: JSON.stringify(schema),
    })
  })
  if (parentApplicationItemListSchema.value) {
    scripts.push({
      key: 'schema-parent-application-item-list',
      type: 'application/ld+json',
      children: JSON.stringify(parentApplicationItemListSchema.value),
    })
  }
  if (parentFaqSchema.value) {
    scripts.push({
      key: 'schema-parent-faq',
      type: 'application/ld+json',
      children: JSON.stringify(parentFaqSchema.value),
    })
  }
  return {
    title: tt(
      'Surrogacy for Intended Parents | Private Guidance from Yunda Surrogacy',
      '准父母代孕申请 | 孕达代孕',
    ),
    meta: [
      {
        name: 'description',
        content: tt(
          'Start your surrogacy journey with private guidance from Yunda Surrogacy: matching, IVF clinic coordination, legal steps, insurance, escrow, and bilingual care.',
          '通过孕达代孕开启你的代孕旅程。我们为准父母提供匹配、IVF 诊所协调、法律步骤、保险审查、托管和双语支持。',
        ),
      },
    ],
    ...(scripts.length ? { script: scripts } : {}),
  }
})

// Modal state
const showModal = ref(false)
const modalConfig = reactive({
  type: 'success' as 'success' | 'error',
  title: '',
  message: '' as string | string[],
  buttonText: t('parent.application.form.submitButton'),
})
const isSubmitting = ref(false)
const hasTriedSubmit = ref(false)
const pendingSuccessRedirect = ref<null | { path: string, query: Record<string, string> }>(null)

function hasValue(value: string) {
  return value.trim().length > 0
}

function isValidEmail(value: string) {
  const email = value.trim()
  if (!email || email.includes(' ')) {
    return false
  }

  const parts = email.split('@')
  if (parts.length !== 2) {
    return false
  }

  const [local, domain] = parts
  if (!local || !domain || domain.startsWith('.') || domain.endsWith('.')) {
    return false
  }

  return domain.includes('.')
}

const hasSelectedLanguage = computed(() =>
  Object.entries(form.languages).some(([key, value]) => key !== 'otherText' && value === true),
)

const requiredFieldErrors = computed(() => {
  const isStateRequired = states.value.length > 0
  const errors: string[] = []

  if (!hasValue(form.firstName))
    errors.push(t('parent.application.form.firstName'))
  if (!hasValue(form.lastName))
    errors.push(t('parent.application.form.lastName'))
  if (!hasValue(form.dateOfBirth))
    errors.push(t('parent.application.form.dateOfBirth'))
  if (!hasValue(form.phoneNumber))
    errors.push(t('parent.application.form.cellPhone'))
  if (!hasValue(form.email))
    errors.push(t('parent.application.form.email'))
  else if (!isValidEmail(form.email.trim()))
    errors.push(locale.value === 'zh' ? '邮箱格式不正确' : 'Email format is invalid')
  if (!hasValue(form.genderIdentity))
    errors.push(t('parent.application.form.genderIdentity.label'))
  if (!hasSelectedLanguage.value)
    errors.push(t('parent.application.form.languages.label'))
  if (!hasValue(form.sexualOrientation))
    errors.push(t('parent.application.form.sexualOrientation.label'))
  if (!hasValue(form.city))
    errors.push(t('parent.application.form.city'))
  if (!hasValue(form.country))
    errors.push(t('parent.application.form.country'))
  if (isStateRequired && !hasValue(form.stateProvince))
    errors.push(t('parent.application.form.stateProvince'))
  if (!hasValue(form.programInterests))
    errors.push(t('parent.application.form.services.question'))
  if (!hasValue(form.journeyStartTiming))
    errors.push(t('parent.application.form.timing.question'))
  if (!hasValue(form.desiredChildrenCount))
    errors.push(t('parent.application.form.childrenCount.question'))
  if (!form.consentTermsAndPrivacy)
    errors.push(t('parent.application.form.consentTermsAndPrivacy.label'))
  if (!form.consentAgreement)
    errors.push(t('parent.application.form.consentAgreement.label'))

  return errors
})

const isFormReadyToSubmit = computed(() => requiredFieldErrors.value.length === 0)

function openSuccessModal(queryParams: Record<string, string>) {
  modalConfig.type = 'success'
  modalConfig.title = t('modal.success.parent.title')
  modalConfig.message = t('modal.success.parent.message')
  modalConfig.buttonText = 'Finish'
  pendingSuccessRedirect.value = {
    path: localePath('/be-parents/thanks'),
    query: queryParams,
  }
  showModal.value = true
}

async function handleModalClose() {
  if (modalConfig.type !== 'success' || !pendingSuccessRedirect.value) {
    return
  }

  const next = pendingSuccessRedirect.value
  pendingSuccessRedirect.value = null
  await router.push(next)
}

async function handleSubmit() {
  if (isSubmitting.value)
    return
  hasTriedSubmit.value = true
  if (!isFormReadyToSubmit.value) {
    modalConfig.type = 'error'
    modalConfig.title = t('modal.error.title')
    modalConfig.message = requiredFieldErrors.value.length > 0
      ? requiredFieldErrors.value
      : (locale.value === 'zh' ? '请先填写所有带 * 的必填项后再提交。' : 'Please complete all required fields (*) before submitting.')
    modalConfig.buttonText = t('modal.error.ok')
    showModal.value = true
    return
  }
  isSubmitting.value = true
  try {
  // Validate consent agreements
    if (!form.consentAgreement) {
      modalConfig.type = 'error'
      modalConfig.title = t('modal.error.consentRequired.title')
      modalConfig.message = t('modal.error.consentRequired.message')
      modalConfig.buttonText = t('modal.error.ok')
      showModal.value = true
      return
    }

    if (!form.consentTermsAndPrivacy) {
      modalConfig.type = 'error'
      modalConfig.title = t('modal.error.consentRequired.title')
      modalConfig.message = t('modal.error.termsAndPrivacyRequired.message')
      modalConfig.buttonText = t('modal.error.ok')
      showModal.value = true
      return
    }

    // 转换种族数据
    const ethnicities: string[] = []
    const ethnicityMap: Record<string, string> = {
      asian: 'ASIAN',
      white: 'WHITE',
      black: 'BLACK',
      hispanic: 'HISPANIC',
      middleEastern: 'MIDDLE_EASTERN',
      nativeAmerican: 'NATIVE_AMERICAN',
      pacificIslander: 'PACIFIC_ISLANDER',
      mixedRace: 'MIXED_RACE',
      preferNotToSay: 'PREFER_NOT_TO_SAY',
      other: 'OTHER',
    }

    Object.entries(form.ethnicity).forEach(([key, value]) => {
      if (value && key !== 'otherText' && ethnicityMap[key]) {
        ethnicities.push(ethnicityMap[key])
      }
    })

    // 转换语言数据
    const languages: string[] = []
    const languageMap: Record<string, string> = {
      english: 'ENGLISH',
      mandarin: 'MANDARIN',
      cantonese: 'CANTONESE',
      spanish: 'SPANISH',
      french: 'FRENCH',
      korean: 'KOREAN',
      japanese: 'JAPANESE',
      hindi: 'HINDI',
      vietnamese: 'VIETNAMESE',
      russian: 'RUSSIAN',
      arabic: 'ARABIC',
      portuguese: 'PORTUGUESE',
      tagalog: 'TAGALOG',
      german: 'GERMAN',
      italian: 'ITALIAN',
      other: 'OTHER',
    }

    Object.entries(form.languages).forEach(([key, value]) => {
      if (value && key !== 'otherText' && languageMap[key]) {
        languages.push(languageMap[key])
      }
    })

    // 构建最新 GraphQL 类型结构的 API 请求数据
    // 枚举类型转换
    const { Pronouns, GenderIdentity, Ethnicity, PrimaryLanguage, SexualOrientation, ProgramInterest, JourneyStartTiming, DesiredChildrenCount } = await import('~/types/api')

    const applicationData = {
      basic_information: {
        firstName: form.firstName,
        lastName: form.lastName,
        pronouns: form.pronouns,
        pronouns_selected_key: Pronouns[form.pronouns as keyof typeof Pronouns],
        gender_identity: form.genderIdentity,
        gender_identity_selected_key: GenderIdentity[form.genderIdentity as keyof typeof GenderIdentity],
        date_of_birth: form.dateOfBirth,
        ethnicity: ethnicities.join(','),
        ethnicity_selected_key: Ethnicity[ethnicities[0] as keyof typeof Ethnicity] || Ethnicity.OTHER,
      },
      contact_information: {
        cell_phone_country_code: form.countryCode,
        cell_phone: form.phoneNumber,
        is_agree_cell_phone_receive_messages: form.consentSMS,
        email_address: form.email,
        primary_languages: languages,
        primary_languages_selected_keys: languages.map(l => PrimaryLanguage[l as keyof typeof PrimaryLanguage]),
        preferred_contact_method: form.preferredContactMethod.join(','),
      },
      family_profile: {
        sexual_orientation: form.sexualOrientation,
        sexual_orientation_selected_key: SexualOrientation[form.sexualOrientation as keyof typeof SexualOrientation],
        relationship_status: form.relationshipStatus,
        city: form.city,
        country: form.country,
        country_selected_key: form.country,
        state_or_province: form.stateProvince,
        state_or_province_selected_key: form.stateProvince,
      },
      program_interests: {
        interested_services: form.programInterests,
        interested_services_selected_keys: ProgramInterest[form.programInterests as keyof typeof ProgramInterest],
        journey_start_timing: form.journeyStartTiming,
        journey_start_timing_selected_key: JourneyStartTiming[form.journeyStartTiming as keyof typeof JourneyStartTiming],
        desired_children_count: form.desiredChildrenCount,
        desired_children_count_selected_key: DesiredChildrenCount[form.desiredChildrenCount as keyof typeof DesiredChildrenCount],
      },
      embryo_medical_status: {
        has_embryos: form.hasEmbryos,
        embryo_clinic_name: form.embryoClinicName,
        embryo_count: form.embryoCount,
        pgt_status: form.pgtStatus,
        has_fertility_clinic: form.hasFertilityClinic,
        fertility_clinic_name: form.fertilityClinicName,
      },
      referral: {
        referral_source: form.referralSource,
        initial_questions: form.initialQuestions,
      },
    }

    const response = await submitParentApplication({
      application_type: 'intended_parent',
      application_data: applicationData,
    })

    // 只有在 API 真正成功时才追踪 Facebook Pixel CompleteRegistration 事件
    // 使用独立的 try-catch 确保追踪失败不影响主流程
    if (response && response.data?.id) {
      if ($fbPixel?.trackSubmitApplication) {
        try {
          await $fbPixel.trackSubmitApplication({
            content_name: 'Intended Parent Application',
            content_category: 'Application Form',
            content_ids: [String(response.data.id)],
            value: 0,
            currency: 'USD',
            status: true,
            // 自定义数据
            applicationId: String(response.data.id),
            applicationType: 'intended_parent',
          })
        }
        catch (trackingError) {
          // 静默处理追踪错误，不影响用户体验
          console.warn('Facebook Pixel tracking failed:', trackingError)
        }
      }
    }

    // 跳转到 Thank-you 页面，传递用户信息用于预填预约表单
    const fullName = `${form.firstName} ${form.lastName}`.trim()
    const queryParams: Record<string, string> = {}
    if (fullName) {
      queryParams.name = fullName
    }
    if (form.email) {
      queryParams.email = form.email
    }

    openSuccessModal(queryParams)
  }
  catch (error: any) {
    console.error('Submission error:', error)

    // Handle error response
    modalConfig.type = 'error'
    modalConfig.title = t('modal.error.title')

    if (error.response?.data?.errors && Array.isArray(error.response.data.errors)) {
      // Handle validation errors
      const errorMessages = error.response.data.errors.map((err: any) =>
        err.field ? `${err.field}: ${err.message}` : err.message,
      )
      modalConfig.message = errorMessages
    }
    else if (error.response?.data?.message) {
      // Handle general error message
      modalConfig.message = error.response.data.message
    }
    else if (error.message) {
      // Handle network or other errors
      modalConfig.message = error.message
    }
    else {
      // Fallback error message
      modalConfig.message = t('modal.error.unexpectedError')
    }

    modalConfig.buttonText = t('modal.error.tryAgain')
    showModal.value = true
  }
  finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="ipg bp-page">
    <AppHeader />
    <!-- 2026-12-13（第三批第 9 项）：可见面包屑，名称与本页 BreadcrumbList 结构化数据一致；样式在 ip-guide.css 的 .ipg-crumbs，组件本身不改 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/intended-parents', label: tt('For Intended Parents', '准父母指南') },
        { label: tt('Become a Parent', '成为父母') },
      ]"
    />

    <main>
      <!-- 首屏（第 7 项）：深色通栏。左边眉标（复用面包屑的本页名称，同 LGBTQ 页）、H1、两段导语、两个按钮和安心说明，文字一律左对齐；
           右边是原来只以 24% 透明度垫在底下的超声照片，现在完整显示在错位描边框里（480 / 800 / 1200 副本，不懒加载，fetchpriority=high），
           “Yunda Surrogacy 协助协调”卡片压在照片下沿。手机上照片裁成 16:9，卡片接在后面，保证申请表的位置（第 5 项） -->
      <section class="ipg-band ipg-band--ink bp-hero">
        <span class="ipg-rings bp-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap bp-hero__grid">
          <div class="bp-hero__copy">
            <p class="ipg-eyebrow">
              {{ tt('Become a Parent', '成为父母') }}
            </p>
            <h1 class="ipg-h1 bp-hero__title">
              {{ tt('Start Your Surrogacy Journey With Clear, Private Guidance', '用清晰、私密的指导开启你的代孕旅程') }}
            </h1>
            <p class="ipg-lead bp-hero__lead">
              {{ tt('Yunda Surrogacy helps intended parents plan a gestational surrogacy journey with coordinated support for matching, IVF clinics, legal steps, insurance review, escrow, and ongoing case management.', '孕达代孕帮助准父母规划妊娠代孕旅程，协调匹配、IVF 诊所、法律步骤、保险审查、托管账户和全程个案管理。') }}
            </p>
            <p class="bp-hero__text">
              {{ tt('Whether you are in the U.S. or abroad, already have embryos, are still choosing a clinic, or need egg donor guidance, our team helps you understand the next step before you commit.', '无论你在美国或海外、已经有胚胎、仍在选择诊所，或需要供卵路径指导，我们都会帮助你在承诺前先理解下一步。') }}
            </p>
            <div class="ipg-btn-row bp-hero__actions">
              <a href="#application-form" class="ipg-btn ipg-btn--primary">
                {{ tt('Get My Personalized Surrogacy Plan', '获取我的个性化代孕方案') }}
              </a>
              <NuxtLink :to="localePath('/surrogacy-cost')" class="ipg-btn ipg-btn--ghost">
                {{ tt('Review Surrogacy Costs', '先了解代孕费用') }}
              </NuxtLink>
            </div>
            <p class="bp-hero__note">
              {{ tt('Private review within 24-48 hours. No pressure. No commitment.', '24-48 小时内私密评估。无压力，无承诺。') }}
            </p>
          </div>

          <div class="bp-hero__media">
            <div class="ipg-frame bp-hero__frame">
              <picture class="bp-hero__picture">
                <source
                  type="image/webp"
                  srcset="/images/pages/be-parents/hero-480.webp 480w, /images/pages/be-parents/hero-800.webp 800w, /images/pages/be-parents/hero-1200.webp 1200w"
                  sizes="(min-width: 1280px) 444px, (min-width: 1024px) 404px, (min-width: 640px) calc(58vw - 40px), calc(100vw - 50px)"
                >
                <img
                  src="/images/pages/be-parents/hero-800.jpg"
                  srcset="/images/pages/be-parents/hero-480.jpg 480w, /images/pages/be-parents/hero-800.jpg 800w, /images/pages/be-parents/hero-1200.jpg 1200w"
                  sizes="(min-width: 1280px) 444px, (min-width: 1024px) 404px, (min-width: 640px) calc(58vw - 40px), calc(100vw - 50px)"
                  width="1200"
                  height="812"
                  :alt="tt('Private surrogacy guidance for intended parents', '为准父母提供私密代孕指导')"
                  class="ipg-photo bp-hero__photo"
                  fetchpriority="high"
                  decoding="async"
                >
              </picture>
            </div>
            <aside class="ipg-panel bp-hero__card">
              <p class="ipg-label">
                {{ tt('What Yunda Surrogacy helps coordinate', 'Yunda Surrogacy 协助协调') }}
              </p>
              <ul class="ipg-checklist bp-hero__points">
                <li v-for="point in heroProofPoints" :key="point">
                  {{ point }}
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <!-- 审阅说明细带（第 2、3 项）：原有参数不变，只更新日期，并加审阅人头像和简介链接；样式见 ip-guide.css 的 .ipg-trust -->
      <div class="ipg-trust ipg-wrap">
        <SeoTrustNote
          :updated="tt('Last updated: December 13, 2026', '最后更新：2026年12月13日')"
          :reviewed-by="tt('Reviewed by Kayla Luo, Vice President, North America', 'Kayla Luo（北美区副总裁）审阅')"
          reviewer-image="/images/pages/about/kayla-luo-avatar-96.jpg"
          reviewer-image-srcset="/images/pages/about/kayla-luo-avatar-96.jpg 1x, /images/pages/about/kayla-luo-avatar-192.jpg 2x"
          :reviewer-href="`${localePath('/about')}#kayla-luo`"
          :note="tt('This page explains Yunda Surrogacy coordination services for intended parents. Medical, legal, insurance, and escrow decisions should be reviewed with the relevant licensed professionals before commitment.', '本页说明 Yunda Surrogacy 为准父母提供的协调服务。医疗、法律、保险与托管决定应在承诺前由相应持证专业人士审阅。')"
          :sources="[
            { label: tt('Surrogacy cost guide', '代孕费用指南'), href: localePath('/surrogacy-cost') },
            { label: tt('Surrogacy process', '代孕流程'), href: localePath('/surrogacy-process') },
            { label: tt('ASRM carrier guidance', 'ASRM 妊娠载体指南'), href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/' },
            { label: tt('CDC ART overview', 'CDC ART 说明'), href: 'https://www.cdc.gov/art/about/index.html' },
            { label: tt('California Family Code', '加州家庭法'), href: 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=FAM&division=12.&title=&part=7.&chapter=&article=' },
          ]"
        />
      </div>

      <!-- 申请表（第 5、6 项，“表单优先”）：锚点 #application-form 不变（滚动留出固定页头）。
           桌面端（≥1024px）左边眉标、H2、说明和三条私密承诺（视口够高时吸附在页头下方），右边白色表单卡片；手机上先说明后表单。
           表单本身的字段、绑定、name / value、必填、校验、提交和弹窗都没有改，只换了外层排版和本页样式（见 <style> 的“申请表”部分） -->
      <section id="application-form" class="ipg-band ipg-band--sand bp-apply">
        <div class="ipg-wrap bp-apply__grid">
          <div class="bp-apply__intro">
            <p class="ipg-eyebrow">
              {{ tt('Private intended parent application', '准父母私密申请') }}
            </p>
            <h2 class="ipg-h2 bp-h2">
              {{ tt('Start With a Private Intended Parent Application', '从一份私密准父母申请开始') }}
            </h2>
            <p class="ipg-lead bp-apply__lead">
              {{ tt('Complete this private intake so our team can understand your goals, timeline, embryo or clinic status, and the kind of guidance you need. After submission, we will review your information and follow up with a personalized information package.', '完成这份私密信息表，让我们的团队了解你的目标、时间线、胚胎或诊所状态，以及你需要的指导。提交后，我们会审阅你的信息并发送个性化资料包。') }}
            </p>
            <ul class="bp-apply__chips">
              <li class="bp-apply__chip">
                <span class="bp-apply__chip-icon" aria-hidden="true">
                  <Icon name="lucide:lock-keyhole" />
                </span>
                {{ tt('Private review by the Yunda Surrogacy team', 'Yunda Surrogacy 团队私密审阅') }}
              </li>
              <li class="bp-apply__chip">
                <span class="bp-apply__chip-icon" aria-hidden="true">
                  <Icon name="lucide:hand-heart" />
                </span>
                {{ tt('No pressure and no commitment', '无压力，无承诺') }}
              </li>
              <li class="bp-apply__chip">
                <span class="bp-apply__chip-icon" aria-hidden="true">
                  <Icon name="lucide:languages" />
                </span>
                {{ tt('Bilingual support available', '可提供双语支持') }}
              </li>
            </ul>
          </div>

          <div class="bp-card bp-form">
            <form data-allow-automatic-events="false" @submit.prevent="handleSubmit">
              <!-- 01 Basic Information -->
              <div class="bp-sec">
                <div class="bp-sec__head">
                  <span class="bp-sec__num" aria-hidden="true">01</span>
                  <h3 class="bp-sec__title">
                    {{ $t('parent.application.sections.basicInfo') }}
                  </h3>
                </div>

                <div class="bp-fields">
                  <div class="bp-pair">
                    <FormInput v-model="form.firstName" :label="$t('parent.application.form.firstName')" required />
                    <FormInput v-model="form.lastName" :label="$t('parent.application.form.lastName')" required />
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.pronouns.label') }}
                    </p>
                    <div class="bp-opts bp-opts--short">
                      <FormRadio v-model="form.pronouns" name="pronouns" value="SHE_HER" :label="$t('parent.application.form.pronouns.options.sheHer')" />
                      <FormRadio v-model="form.pronouns" name="pronouns" value="HE_HIM" :label="$t('parent.application.form.pronouns.options.heHim')" />
                      <FormRadio v-model="form.pronouns" name="pronouns" value="THEY_THEM" :label="$t('parent.application.form.pronouns.options.theyThem')" />
                      <div class="bp-opts__other">
                        <FormRadio v-model="form.pronouns" name="pronouns" value="OTHER" :label="$t('parent.application.form.pronouns.options.other')" />
                        <input
                          v-if="form.pronouns === 'OTHER'"
                          v-model="form.pronounsSelfDescribe"
                          type="text"
                          placeholder=""
                          class="bp-other"
                        >
                      </div>
                    </div>
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.genderIdentity.label') }} <span class="text-red-500">*</span>
                    </p>
                    <div class="bp-opts bp-opts--zh2">
                      <FormRadio v-model="form.genderIdentity" name="genderIdentity" value="MALE" :label="$t('parent.application.form.genderIdentity.options.male')" />
                      <FormRadio v-model="form.genderIdentity" name="genderIdentity" value="FEMALE" :label="$t('parent.application.form.genderIdentity.options.female')" />
                      <FormRadio v-model="form.genderIdentity" name="genderIdentity" value="TRANSGENDER_MALE" :label="$t('parent.application.form.genderIdentity.options.transMale')" />
                      <FormRadio v-model="form.genderIdentity" name="genderIdentity" value="TRANSGENDER_FEMALE" :label="$t('parent.application.form.genderIdentity.options.transFemale')" />
                      <FormRadio v-model="form.genderIdentity" name="genderIdentity" value="NON_BINARY" :label="$t('parent.application.form.genderIdentity.options.nonBinary')" />
                      <div class="bp-opts__other">
                        <FormRadio v-model="form.genderIdentity" name="genderIdentity" value="OTHER" :label="$t('parent.application.form.genderIdentity.options.preferSelfDescribe')" />
                        <input
                          v-if="form.genderIdentity === 'OTHER'"
                          v-model="form.genderSelfDescribe"
                          type="text"
                          placeholder=""
                          class="bp-other"
                        >
                      </div>
                    </div>
                  </div>

                  <div class="bp-pair">
                    <FormDatePicker v-model="form.dateOfBirth" :label="$t('parent.application.form.dateOfBirth')" required />
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.ethnicity.label') }} <span class="bp-q__hint">{{ $t('parent.application.form.ethnicity.selectAll') }}</span>
                    </p>
                    <div class="bp-opts">
                      <FormCheckbox v-model="form.ethnicity.asian" :label="$t('parent.application.form.ethnicity.options.asian')" />
                      <FormCheckbox v-model="form.ethnicity.white" :label="$t('parent.application.form.ethnicity.options.white')" />
                      <FormCheckbox v-model="form.ethnicity.black" :label="$t('parent.application.form.ethnicity.options.black')" />
                      <FormCheckbox v-model="form.ethnicity.hispanic" :label="$t('parent.application.form.ethnicity.options.hispanic')" />
                      <FormCheckbox v-model="form.ethnicity.middleEastern" :label="$t('parent.application.form.ethnicity.options.middleEastern')" />
                      <FormCheckbox v-model="form.ethnicity.nativeAmerican" :label="$t('parent.application.form.ethnicity.options.nativeAmerican')" />
                      <FormCheckbox v-model="form.ethnicity.pacificIslander" :label="$t('parent.application.form.ethnicity.options.pacificIslander')" />
                      <FormCheckbox v-model="form.ethnicity.mixedRace" :label="$t('parent.application.form.ethnicity.options.mixedRace')" />
                      <FormCheckbox v-model="form.ethnicity.preferNotToSay" :label="$t('parent.application.form.ethnicity.options.preferNotToSay')" />
                      <div class="bp-opts__other">
                        <FormCheckbox v-model="form.ethnicity.other" :label="$t('parent.application.form.ethnicity.options.other')" />
                        <input
                          v-if="form.ethnicity.other"
                          v-model="form.ethnicitySelfDescribe"
                          type="text"
                          placeholder=""
                          class="bp-other"
                        >
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 02 Contact Information -->
              <div class="bp-sec">
                <div class="bp-sec__head">
                  <span class="bp-sec__num" aria-hidden="true">02</span>
                  <h3 class="bp-sec__title">
                    {{ $t('parent.application.sections.contactInfo') }}
                  </h3>
                </div>

                <div class="bp-fields">
                  <div class="bp-pair">
                    <FormPhoneInput
                      v-model="form.phoneNumber"
                      v-model:country-code="form.countryCode"
                      :label="$t('parent.application.form.cellPhone')"
                      required
                      :default-country="form.country || 'US'"
                    />
                    <FormInput v-model="form.email" :label="$t('parent.application.form.email')" type="email" required />
                  </div>

                  <div class="bp-q">
                    <div class="bp-opts bp-opts--wide">
                      <FormCheckbox v-model="form.consentSMS" :label="$t('parent.application.form.smsConsent.label')" />
                    </div>
                    <p class="bp-note bp-note--indent">
                      {{ $t('parent.application.form.smsConsent.disclaimer') }}
                    </p>
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__kicker">
                      {{ $t('parent.application.form.contactPreference.label') }}
                    </p>
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.contactPreference.preferredContactMethod') }}
                    </p>
                    <div class="bp-opts bp-opts--short bp-opts--three">
                      <FormCheckbox
                        :label="$t('parent.application.form.contactPreference.options.phone')"
                        :model-value="form.preferredContactMethod.includes('Phone')"
                        @update:model-value="(val) => {
                          if (val) {
                            if (!form.preferredContactMethod.includes('Phone')) {
                              form.preferredContactMethod.push('Phone')
                            }
                          }
                          else {
                            form.preferredContactMethod = form.preferredContactMethod.filter((m: string) => m !== 'Phone')
                          }
                        }"
                      />
                      <FormCheckbox
                        :label="$t('parent.application.form.contactPreference.options.email')"
                        :model-value="form.preferredContactMethod.includes('Email')"
                        @update:model-value="(val) => {
                          if (val) {
                            if (!form.preferredContactMethod.includes('Email')) {
                              form.preferredContactMethod.push('Email')
                            }
                          }
                          else {
                            form.preferredContactMethod = form.preferredContactMethod.filter((m: string) => m !== 'Email')
                          }
                        }"
                      />
                      <FormCheckbox
                        :label="$t('parent.application.form.contactPreference.options.others')"
                        :model-value="form.preferredContactMethod.includes('Others')"
                        @update:model-value="(val) => {
                          if (val) {
                            if (!form.preferredContactMethod.includes('Others')) {
                              form.preferredContactMethod.push('Others')
                            }
                          }
                          else {
                            form.preferredContactMethod = form.preferredContactMethod.filter((m: string) => m !== 'Others')
                          }
                        }"
                      />
                    </div>
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.languages.label') }} <span class="text-red-500">*</span>
                    </p>
                    <div class="bp-opts bp-opts--short bp-opts--three bp-opts--four">
                      <FormCheckbox v-model="form.languages.english" :label="$t('parent.application.form.languages.options.english')" />
                      <FormCheckbox v-model="form.languages.mandarin" :label="$t('parent.application.form.languages.options.mandarin')" />
                      <FormCheckbox v-model="form.languages.cantonese" :label="$t('parent.application.form.languages.options.cantonese')" />
                      <FormCheckbox v-model="form.languages.spanish" :label="$t('parent.application.form.languages.options.spanish')" />
                      <FormCheckbox v-model="form.languages.french" :label="$t('parent.application.form.languages.options.french')" />
                      <FormCheckbox v-model="form.languages.korean" :label="$t('parent.application.form.languages.options.korean')" />
                      <FormCheckbox v-model="form.languages.japanese" :label="$t('parent.application.form.languages.options.japanese')" />
                      <FormCheckbox v-model="form.languages.hindi" :label="$t('parent.application.form.languages.options.hindi')" />
                      <FormCheckbox v-model="form.languages.vietnamese" :label="$t('parent.application.form.languages.options.vietnamese')" />
                      <FormCheckbox v-model="form.languages.russian" :label="$t('parent.application.form.languages.options.russian')" />
                      <FormCheckbox v-model="form.languages.arabic" :label="$t('parent.application.form.languages.options.arabic')" />
                      <FormCheckbox v-model="form.languages.portuguese" :label="$t('parent.application.form.languages.options.portuguese')" />
                      <FormCheckbox v-model="form.languages.tagalog" :label="$t('parent.application.form.languages.options.tagalog')" />
                      <FormCheckbox v-model="form.languages.german" :label="$t('parent.application.form.languages.options.german')" />
                      <FormCheckbox v-model="form.languages.italian" :label="$t('parent.application.form.languages.options.italian')" />
                      <div class="bp-opts__other">
                        <FormCheckbox v-model="form.languages.other" :label="$t('parent.application.form.languages.options.other')" />
                      </div>
                      <input
                        v-if="form.languages.other"
                        v-model="form.otherLanguage"
                        type="text"
                        placeholder=""
                        class="bp-other"
                      >
                    </div>
                  </div>

                  <p class="bp-note">
                    {{ $t('parent.application.form.languages.note') }}
                  </p>
                </div>
              </div>

              <!-- 03 Family Profile -->
              <div class="bp-sec">
                <div class="bp-sec__head">
                  <span class="bp-sec__num" aria-hidden="true">03</span>
                  <h3 class="bp-sec__title">
                    {{ $t('parent.application.sections.familyProfile') }}
                  </h3>
                </div>

                <div class="bp-fields">
                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.sexualOrientation.label') }} <span class="text-red-500">*</span>
                    </p>
                    <div class="bp-opts bp-opts--three bp-opts--zh2">
                      <FormRadio v-model="form.sexualOrientation" name="sexualOrientation" value="HETEROSEXUAL" :label="$t('parent.application.form.sexualOrientation.options.heterosexual')" />
                      <FormRadio v-model="form.sexualOrientation" name="sexualOrientation" value="LGBTQIA" :label="$t('parent.application.form.sexualOrientation.options.lgbtqia')" />
                      <div class="bp-opts__other">
                        <FormRadio v-model="form.sexualOrientation" name="sexualOrientation" value="OTHER" :label="$t('parent.application.form.sexualOrientation.options.preferSelfDescribe')" />
                        <input
                          v-if="form.sexualOrientation === 'OTHER'"
                          v-model="form.sexualOrientationSelfDescribe"
                          type="text"
                          placeholder=""
                          class="bp-other"
                        >
                      </div>
                    </div>
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.relationshipStatus.label') }}
                    </p>
                    <div class="bp-opts bp-opts--short bp-opts--three">
                      <FormRadio v-model="form.relationshipStatus" name="relationshipStatus" value="Married" :label="$t('parent.application.form.relationshipStatus.options.married')" />
                      <FormRadio v-model="form.relationshipStatus" name="relationshipStatus" value="Single" :label="$t('parent.application.form.relationshipStatus.options.single')" />
                      <FormRadio v-model="form.relationshipStatus" name="relationshipStatus" value="Partnered" :label="$t('parent.application.form.relationshipStatus.options.partnered')" />
                    </div>
                  </div>

                  <div class="bp-pair">
                    <FormInput v-model="form.city" :label="$t('parent.application.form.city')" required />
                    <FormSelect
                      v-model="form.country"
                      :label="$t('parent.application.form.country')"
                      :options="countries"
                      required
                    />
                    <FormSelect
                      v-model="form.stateProvince"
                      :label="$t('parent.application.form.stateProvince')"
                      :options="states"
                      :disabled="!form.country || states.length === 0"
                      :placeholder="states.length === 0 ? $t('parent.application.form.noStatesAvailable') : $t('parent.application.form.selectStateProvince')"
                      required
                    />
                  </div>
                </div>
              </div>

              <!-- 04 Program Interests -->
              <div class="bp-sec">
                <div class="bp-sec__head">
                  <span class="bp-sec__num" aria-hidden="true">04</span>
                  <h3 class="bp-sec__title">
                    {{ $t('parent.application.sections.programInterests') }}
                  </h3>
                </div>

                <div class="bp-fields">
                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.services.question') }} <span class="text-red-500">*</span>
                    </p>
                    <div class="bp-opts bp-opts--wide">
                      <FormRadio v-model="form.programInterests" name="programInterests" value="SURROGACY_EGG_DONOR" :label="$t('parent.application.form.services.options.surrogacyEggDonor')" />
                      <FormRadio v-model="form.programInterests" name="programInterests" value="SURROGACY_ONLY" :label="$t('parent.application.form.services.options.surrogacyOnly')" />
                      <FormRadio v-model="form.programInterests" name="programInterests" value="EGG_DONOR_ONLY" :label="$t('parent.application.form.services.options.eggDonorOnly')" />
                      <FormRadio v-model="form.programInterests" name="programInterests" value="THIRD_PARTY_SURROGATE" :label="$t('parent.application.form.services.options.thirdPartySurrogate')" />
                      <FormRadio v-model="form.programInterests" name="programInterests" value="BRING_YOUR_OWN_SURROGATE" :label="$t('parent.application.form.services.options.bringYourOwnSurrogate')" />
                      <FormRadio v-model="form.programInterests" name="programInterests" value="BRING_YOUR_OWN_SURROGATE_EGG" :label="$t('parent.application.form.services.options.bringYourOwnSurrogateEgg')" />
                      <FormRadio v-model="form.programInterests" name="programInterests" value="NOT_SURE" :label="$t('parent.application.form.services.options.notSure')" />
                    </div>
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.timing.question') }} <span class="text-red-500">*</span>
                    </p>
                    <div class="bp-opts bp-opts--zh2">
                      <FormRadio v-model="form.journeyStartTiming" name="journeyStartTiming" value="ASAP" :label="$t('parent.application.form.timing.options.asap')" />
                      <FormRadio v-model="form.journeyStartTiming" name="journeyStartTiming" value="NEXT_6_MONTHS" :label="$t('parent.application.form.timing.options.next6Months')" />
                      <FormRadio v-model="form.journeyStartTiming" name="journeyStartTiming" value="NEXT_YEAR" :label="$t('parent.application.form.timing.options.nextYear')" />
                      <FormRadio v-model="form.journeyStartTiming" name="journeyStartTiming" value="NOT_SURE" :label="$t('parent.application.form.timing.options.notSure')" />
                    </div>
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.childrenCount.question') }} <span class="text-red-500">*</span>
                    </p>
                    <div class="bp-opts bp-opts--short">
                      <FormRadio v-model="form.desiredChildrenCount" name="desiredChildrenCount" value="ONE_CHILD" :label="$t('parent.application.form.childrenCount.options.oneChild')" />
                      <FormRadio v-model="form.desiredChildrenCount" name="desiredChildrenCount" value="TWINS" :label="$t('parent.application.form.childrenCount.options.twins')" />
                      <FormRadio v-model="form.desiredChildrenCount" name="desiredChildrenCount" value="MORE_THAN_TWO" :label="$t('parent.application.form.childrenCount.options.moreThanTwo')" />
                      <FormRadio v-model="form.desiredChildrenCount" name="desiredChildrenCount" value="NOT_SURE" :label="$t('parent.application.form.childrenCount.options.notSure')" />
                    </div>
                  </div>
                </div>
              </div>

              <!-- 05 Embryo & Medical Status -->
              <div class="bp-sec">
                <div class="bp-sec__head">
                  <span class="bp-sec__num" aria-hidden="true">05</span>
                  <h3 class="bp-sec__title">
                    {{ $t('parent.application.sections.embryoMedicalStatus') }}
                  </h3>
                </div>

                <div class="bp-fields">
                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.embryoMedicalStatus.hasEmbryos.question') }}
                    </p>
                    <div class="bp-opts bp-opts--short">
                      <FormRadio v-model="form.hasEmbryos" name="hasEmbryos" value="Yes" :label="$t('parent.application.form.embryoMedicalStatus.hasEmbryos.yes')" />
                      <FormRadio v-model="form.hasEmbryos" name="hasEmbryos" value="No" :label="$t('parent.application.form.embryoMedicalStatus.hasEmbryos.no')" />
                    </div>
                  </div>

                  <div v-if="form.hasEmbryos === 'Yes'" class="bp-fields">
                    <div class="bp-pair">
                      <FormInput v-model="form.embryoClinicName" :label="$t('parent.application.form.embryoMedicalStatus.embryoClinicName')" />
                      <FormInput v-model="form.embryoCount" :label="$t('parent.application.form.embryoMedicalStatus.embryoCount')" type="number" />
                    </div>

                    <div class="bp-q">
                      <p class="bp-q__label">
                        {{ $t('parent.application.form.embryoMedicalStatus.pgtStatus.label') }}
                      </p>
                      <div class="bp-opts bp-opts--short">
                        <FormRadio v-model="form.pgtStatus" name="pgtStatus" value="Yes" :label="$t('parent.application.form.embryoMedicalStatus.pgtStatus.yes')" />
                        <FormRadio v-model="form.pgtStatus" name="pgtStatus" value="No" :label="$t('parent.application.form.embryoMedicalStatus.pgtStatus.no')" />
                      </div>
                    </div>
                  </div>

                  <div class="bp-q">
                    <p class="bp-q__label">
                      {{ $t('parent.application.form.embryoMedicalStatus.hasFertilityClinic.question') }}
                    </p>
                    <div class="bp-opts bp-opts--zh2 bp-opts--dense">
                      <div class="bp-opts__other">
                        <FormRadio v-model="form.hasFertilityClinic" name="hasFertilityClinic" value="Yes" :label="$t('parent.application.form.embryoMedicalStatus.hasFertilityClinic.yes')" />
                        <input
                          v-if="form.hasFertilityClinic === 'Yes'"
                          v-model="form.fertilityClinicName"
                          type="text"
                          :placeholder="$t('parent.application.form.embryoMedicalStatus.hasFertilityClinic.clinicName')"
                          class="bp-other"
                        >
                      </div>
                      <FormRadio v-model="form.hasFertilityClinic" name="hasFertilityClinic" value="No" :label="$t('parent.application.form.embryoMedicalStatus.hasFertilityClinic.no')" />
                    </div>
                  </div>
                </div>
              </div>

              <!-- 06 Referral -->
              <div class="bp-sec">
                <div class="bp-sec__head">
                  <span class="bp-sec__num" aria-hidden="true">06</span>
                  <h3 class="bp-sec__title">
                    {{ $t('parent.application.sections.referral') }}
                  </h3>
                </div>

                <div class="bp-fields">
                  <FormInput v-model="form.referralSource" :label="$t('parent.application.form.referralSource')" />
                  <FormInput v-model="form.initialQuestions" :label="$t('parent.application.form.initialQuestions')" />
                </div>
              </div>

              <!-- 07 Consent -->
              <div class="bp-sec">
                <div class="bp-sec__head">
                  <span class="bp-sec__num" aria-hidden="true">07</span>
                  <h4 class="bp-sec__title">
                    {{ $t('parent.application.sections.consent') }}
                  </h4>
                </div>

                <div class="bp-fields">
                  <!-- Terms of Service and Privacy Policy Consent (Required) -->
                  <div class="bp-q">
                    <div class="bp-opts bp-opts--wide">
                      <FormCheckbox
                        v-model="form.consentTermsAndPrivacy"
                        :label="$t('parent.application.form.consentTermsAndPrivacy.label')"
                        required
                      />
                    </div>
                    <p class="bp-note bp-note--indent">
                      <NuxtLink :to="localePath('/terms-of-service')" class="bp-inline-link" target="_blank">
                        {{ $t('parent.application.form.consentTermsAndPrivacy.termsLink') }}
                      </NuxtLink>
                      {{ $t('parent.application.form.consentTermsAndPrivacy.and') }}
                      <NuxtLink :to="localePath('/privacy-policy')" class="bp-inline-link" target="_blank">
                        {{ $t('parent.application.form.consentTermsAndPrivacy.privacyLink') }}
                      </NuxtLink>
                      {{ $t('parent.application.form.consentTermsAndPrivacy.suffix') }}
                    </p>
                  </div>

                  <!-- Privacy Policy Consent -->
                  <div class="bp-q">
                    <div class="bp-opts bp-opts--wide">
                      <FormCheckbox
                        v-model="form.consentAgreement"
                        :label="$t('parent.application.form.consentAgreement.label')"
                        required
                      />
                    </div>
                    <p class="bp-note bp-note--indent bp-note--em">
                      {{ $t('parent.application.form.consentAgreement.disclaimer') }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Submit Button：type、文字、:disabled 和 :class 逻辑不变，只换了外观（整行宽、深色） -->
              <div class="bp-submit-row">
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="yunda-type-button bp-submit"
                  :class="isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 cursor-pointer'"
                >
                  {{ isSubmitting ? $t('parent.application.form.submittingButton') : $t('parent.application.form.submitButton') }}
                </button>
              </div>
              <p class="bp-submit-note">
                {{ tt('By submitting, you are requesting private guidance from Yunda Surrogacy. This does not create a contract or obligation to begin a surrogacy program. Medical and legal decisions should be made with qualified professionals.', '提交后，你是在向孕达代孕请求私密指导。这不会形成合同，也不代表你必须开始代孕项目。医疗和法律决定应与合格专业人士共同做出。') }}
              </p>
              <div
                v-if="hasTriedSubmit && requiredFieldErrors.length > 0 && !isSubmitting"
                class="bp-errors"
              >
                <p class="bp-errors__title">
                  {{ locale === 'zh' ? '请完善以下字段后再提交：' : 'Please fix the following fields before submitting:' }}
                </p>
                <ul class="bp-errors__list">
                  <li v-for="field in requiredFieldErrors" :key="field" class="bp-errors__item">
                    <span class="bp-errors__dot">•</span>
                    <span>{{ field }}</span>
                  </li>
                </ul>
              </div>
            </form>
          </div>
        </div>
      </section>

      <!-- 提交后会发生什么：深色通栏，三步横向时间线（手机竖排）。原有按钮仍回到申请表，在 HTML 里排在三步之后；
           桌面端用网格放到导语下方（这一带只有这一个可聚焦元素，键盘顺序不受影响） -->
      <section class="ipg-band ipg-band--ink bp-next">
        <span class="ipg-rings bp-next__rings" aria-hidden="true" />
        <div class="ipg-wrap bp-next__wrap">
          <div class="bp-next__heading">
            <p class="ipg-eyebrow">
              {{ tt('No pressure next step', '无压力的下一步') }}
            </p>
            <h2 class="ipg-h2 bp-h2">
              {{ tt('What Happens After You Submit the Application', '提交申请后会发生什么') }}
            </h2>
          </div>
          <p class="ipg-lead bp-next__intro">
            {{ tt('This application is not a contract. It gives our team enough context to guide you responsibly and prepare information that fits your situation.', '这份申请不是合同。它只是让我们的团队有足够背景，以负责任的方式为你准备适合你情况的信息。') }}
          </p>
          <ol class="ipg-timeline bp-next__steps">
            <li v-for="(step, index) in afterApplySteps" :key="step.title" class="bp-next__step">
              <span class="ipg-node" aria-hidden="true">{{ index + 1 }}</span>
              <h3 class="bp-next__title">
                {{ step.title }}
              </h3>
              <p class="ipg-body bp-next__body">
                {{ step.copy }}
              </p>
            </li>
          </ol>
          <div class="ipg-btn-row bp-next__cta">
            <a href="#application-form" class="ipg-btn ipg-btn--primary">
              {{ tt('Get My Personalized Surrogacy Plan', '获取我的个性化代孕方案') }}
            </a>
          </div>
        </div>
      </section>

      <!-- 信任证明带（第 3 项）：替换原来的合作机构 logo 栏，原栏那句话放进组件的默认插槽（组件不改） -->
      <IpgProofBand tone="cream">
        {{ tt('Trusted coordination across fertility, legal, insurance, and escrow partners', '在生殖、法律、保险与托管环节提供可信协调') }}
      </IpgProofBand>

      <!-- 咨询会覆盖什么：左边眉标与 H2（桌面端吸附），右边长段落放在阅读宽度里，左侧一条枫色细线 -->
      <section class="ipg-band ipg-band--paper bp-overview">
        <div class="ipg-wrap bp-overview__grid">
          <div class="bp-overview__head">
            <p class="ipg-eyebrow">
              {{ tt('Consultation overview', '咨询重点') }}
            </p>
            <h2 class="ipg-h2 bp-h2">
              {{ tt('What does an intended parent consultation cover?', '准父母代孕咨询会覆盖什么？') }}
            </h2>
          </div>
          <p class="bp-overview__text">
            {{ tt('Yunda Surrogacy’s intended parent consultation helps prospective parents understand where they are in the U.S. gestational surrogacy process and what decisions come next. The private review can cover embryo status, IVF clinic coordination, donor egg or embryo planning, surrogate matching preferences, estimated budget range, legal coordination, insurance review, escrow planning, timeline risks, and bilingual communication needs for international or Chinese-speaking families. The application is not a contract; it gives Yunda Surrogacy enough context to prepare relevant guidance and identify whether a consultation is appropriate. Medical, legal, insurance, escrow, and IVF treatment decisions should be confirmed with the appropriate licensed professionals before commitment. This structure helps families ask better questions, compare agency support more clearly, and avoid moving forward before cost, timing, and professional-review dependencies are understood.', 'Yunda Surrogacy 的准父母咨询帮助准父母理解自己处在美国妊娠代孕流程的哪一步，以及接下来需要做哪些决定。私密评估可覆盖胚胎状态、IVF 诊所协调、供卵或胚胎规划、代孕妈妈匹配偏好、预算范围、法律协调、保险审查、托管规划、时间线风险，以及国际或中文家庭的双语沟通需求。申请不是合同，而是帮助 Yunda Surrogacy 准备更相关的指导并判断是否适合进一步咨询。医疗、法律、保险、托管和 IVF 治疗决定应在承诺前由相应持证专业人士确认。') }}
          </p>
        </div>
      </section>

      <!-- 代孕不应该像迷宫：居中的眉标、H2 与导语，下面两段左右排、中间一条细线；第二段用标题字体作为结论句 -->
      <section class="ipg-band ipg-band--sage bp-maze">
        <div class="ipg-wrap">
          <div class="bp-maze__head">
            <p class="ipg-eyebrow bp-eyebrow--center">
              {{ tt('Private intended parent guidance', '准父母私密指导') }}
            </p>
            <h2 class="ipg-h2 bp-h2">
              {{ tt('Surrogacy Should Not Feel Like a Maze', '代孕不应该像一座迷宫') }}
            </h2>
            <p class="ipg-lead bp-maze__lead">
              {{ tt('A clear intended parent journey should explain matching, IVF coordination, legal timing, insurance review, escrow, cost planning, and case management before you commit.', '清晰的准父母代孕旅程应在承诺前说明匹配、IVF 协调、法律时间、保险审查、托管、费用规划和个案管理。') }}
            </p>
          </div>
          <div class="bp-maze__cols">
            <p class="ipg-body bp-maze__text">
              {{ tt('For intended parents, surrogacy can feel overwhelming before it even begins. You may be comparing agencies, reviewing IVF options, trying to understand legal parentage, estimating costs, or wondering how surrogate matching works.', '对准父母来说，代孕在真正开始前就可能令人不知所措。你可能正在比较机构、评估 IVF 选择、理解法律亲权、估算费用，或想知道代孕妈妈匹配如何进行。') }}
            </p>
            <p class="bp-maze__statement">
              {{ tt('You should not have to coordinate every clinic, legal, insurance, escrow, and timeline detail alone. Yunda Surrogacy helps bring those moving parts into one clear path, so you can make decisions with more confidence and fewer surprises.', '你不应该独自协调诊所、法律、保险、托管和时间线的每个细节。Yunda Surrogacy 帮助把这些复杂环节纳入清晰路径，让你更有信心地做决定，并减少意外。') }}
            </p>
          </div>
        </div>
      </section>

      <!-- 五种情况：标题区左 H2 右导语；下面是细线分隔的行（图标 | H3 | 说明），手机上图标与标题同一行 -->
      <section class="ipg-band ipg-band--cream bp-fit">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2">
              {{ tt('Wherever You Are in the Journey, We Can Help You Understand the Next Step', '无论你处在哪个阶段，我们都能帮你看清下一步') }}
            </h2>
            <p class="ipg-lead bp-lead">
              {{ tt('You do not need to have every answer before reaching out. The application helps us understand where you are now, what matters most, and what kind of support would be useful.', '联系前你不需要已经有所有答案。申请表会帮助我们了解你目前的阶段、最在意的问题，以及你需要什么支持。') }}
            </p>
          </div>
          <ul class="bp-fit__list">
            <li v-for="item in intendedParentAudiences" :key="item.title" class="bp-fit__item">
              <span class="bp-fit__icon" aria-hidden="true">
                <Icon :name="item.icon" />
              </span>
              <h3 class="bp-fit__title">
                {{ item.title }}
              </h3>
              <p class="ipg-body bp-fit__text">
                {{ item.copy }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- 六项保障：深色通栏，3 × 2 细线网格（平板两列、手机一列），镂空编号 + 线描图标 -->
      <section class="ipg-band ipg-band--ink bp-pillars">
        <span class="ipg-rings bp-pillars__rings" aria-hidden="true" />
        <div class="ipg-wrap bp-pillars__wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2">
              {{ tt('A Surrogacy Journey Needs More Than Matching', '代孕旅程需要的不只是匹配') }}
            </h2>
            <p class="ipg-lead bp-pillars__intro">
              {{ tt('Yunda Surrogacy supports intended parents across the practical, financial, legal, medical, and emotional details that shape a safer journey.', 'Yunda Surrogacy 在实际操作、费用、法律、医疗和情绪支持等关键细节中陪伴准父母，让旅程更清晰、更有保护。') }}
            </p>
          </div>
          <ul class="bp-pillars__grid">
            <li v-for="(pillar, index) in protectionPillars" :key="pillar.title" class="bp-pillar">
              <div class="bp-pillar__top">
                <span class="ipg-num ipg-num--sm" aria-hidden="true">{{ pad(index + 1) }}</span>
                <span class="bp-pillar__icon" aria-hidden="true">
                  <Icon :name="pillar.icon" />
                </span>
              </div>
              <h3 class="bp-pillar__title">
                {{ pillar.title }}
              </h3>
              <p class="ipg-body bp-pillar__text">
                {{ pillar.copy }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- 费用与时间线：两栏，中间一条细线（手机上下排），各带线描图标和文字链接 -->
      <section class="ipg-band ipg-band--sand bp-plan">
        <div class="ipg-wrap bp-plan__grid">
          <article class="bp-plan__col">
            <span class="bp-plan__icon" aria-hidden="true">
              <Icon name="lucide:receipt-text" />
            </span>
            <h2 class="bp-plan__title">
              {{ tt('Understand the Cost Before You Commit', '承诺前，先理解费用') }}
            </h2>
            <p class="ipg-body bp-plan__text">
              {{ tt('Surrogacy cost depends on your embryo status, IVF clinic, surrogate match, legal path, insurance needs, escrow, and pregnancy-related expenses. Yunda Surrogacy helps you separate included program costs from case-dependent costs and ask better questions before you move forward.', '代孕费用取决于胚胎状态、IVF 诊所、代孕妈妈匹配、法律路径、保险需求、托管与孕期相关费用。Yunda Surrogacy 帮助你区分项目预估中的包含项目和个案相关费用，并在推进前提出更清晰的问题。') }}
            </p>
            <p class="bp-plan__more">
              <NuxtLink :to="localePath('/surrogacy-cost')" class="ipg-link">
                {{ tt('Review Surrogacy Cost Breakdown', '查看代孕费用拆解') }}
              </NuxtLink>
            </p>
          </article>

          <article class="bp-plan__col">
            <span class="bp-plan__icon" aria-hidden="true">
              <Icon name="lucide:calendar-clock" />
            </span>
            <h2 class="bp-plan__title">
              {{ tt('Move Forward With a Clearer Timeline', '用更清晰的时间线推进') }}
            </h2>
            <p class="ipg-body bp-plan__text">
              {{ tt('Yunda Surrogacy emphasizes no-waitlist matching and personalized coordination. Your exact timeline depends on medical readiness, clinic schedule, legal path, insurance needs, and the type of match that feels right for your family.', 'Yunda Surrogacy 强调无等待名单匹配与个性化协调。你的实际时间线取决于医疗准备、诊所安排、法律路径、保险需求，以及适合你家庭的匹配类型。') }}
            </p>
            <p class="bp-plan__more">
              <NuxtLink :to="localePath('/surrogacy-process')" class="ipg-link">
                {{ tt('See the Surrogacy Process', '查看代孕流程') }}
              </NuxtLink>
            </p>
          </article>
        </div>
      </section>

      <!-- 专项支持：两行图文交错，照片放进错位描边框（国际家庭照片用 480 / 800 副本，不再下载 994 KB 原图），全部懒加载 -->
      <section class="ipg-band ipg-band--paper bp-support">
        <div class="ipg-wrap bp-support__list">
          <article class="bp-feature">
            <div class="ipg-frame ipg-frame--left bp-feature__frame">
              <picture class="bp-feature__picture">
                <source
                  type="image/webp"
                  srcset="/images/pages/be-parents/international-support-480.webp 480w, /images/pages/be-parents/international-support-800.webp 800w"
                  sizes="(min-width: 1240px) 372px, (min-width: 900px) calc(31vw - 30px), (min-width: 640px) 560px, calc(100vw - 50px)"
                >
                <img
                  src="/images/pages/be-parents/international-support-800.jpg"
                  srcset="/images/pages/be-parents/international-support-480.jpg 480w, /images/pages/be-parents/international-support-800.jpg 800w"
                  sizes="(min-width: 1240px) 372px, (min-width: 900px) calc(31vw - 30px), (min-width: 640px) 560px, calc(100vw - 50px)"
                  width="800"
                  height="1071"
                  :alt="tt('International intended parent support', '国际准父母支持')"
                  class="ipg-photo bp-feature__photo bp-feature__photo--portrait"
                  loading="lazy"
                  decoding="async"
                >
              </picture>
            </div>
            <div class="bp-feature__copy">
              <h2 class="bp-feature__title">
                {{ tt('Support for International and Chinese-Speaking Intended Parents', '支持国际与中文准父母') }}
              </h2>
              <p class="ipg-body bp-feature__text">
                {{ tt('Cross-border surrogacy can bring extra questions: language, time zones, travel planning, U.S. clinic coordination, legal timing, insurance, escrow, and newborn paperwork. Yunda Surrogacy helps make the process easier to understand with bilingual English and Mandarin support.', '跨境代孕会带来额外问题：语言、时差、旅行规划、美国诊所协调、法律时间节点、保险、托管与新生儿文件。Yunda Surrogacy 以英文和中文双语支持，让流程更容易理解。') }}
              </p>
              <p class="bp-feature__more">
                <a href="#application-form" class="ipg-link">
                  {{ tt('Talk to a Bilingual Coordinator', '与双语顾问沟通') }}
                </a>
              </p>
            </div>
          </article>

          <article class="bp-feature bp-feature--flip">
            <div class="ipg-frame bp-feature__frame">
              <img
                src="/images/pages/single-parents-lgbtq/inclusive-support.webp"
                width="900"
                height="600"
                :alt="tt('Inclusive surrogacy support', '包容性代孕支持')"
                class="ipg-photo bp-feature__photo bp-feature__photo--landscape"
                loading="lazy"
                decoding="async"
              >
            </div>
            <div class="bp-feature__copy">
              <h2 class="bp-feature__title">
                {{ tt('Inclusive Surrogacy Support for LGBTQ+ and Single Intended Parents', '支持 LGBTQ+ 与单身准父母') }}
              </h2>
              <p class="ipg-body bp-feature__text">
                {{ tt('Yunda Surrogacy supports intended parents from many family structures, including LGBTQ+ couples and single parents. We help you understand the surrogacy process, donor egg or donor sperm coordination if needed, and parentage planning with appropriate legal professionals.', 'Yunda Surrogacy 支持多种家庭结构的准父母，包括 LGBTQ+ 伴侣和单身父母。我们帮助你理解代孕流程、必要时的供卵或供精协调，以及由合适法律专业人士参与的亲权规划。') }}
              </p>
              <p class="bp-feature__more">
                <NuxtLink :to="localePath('/single-parents-lgbtq')" class="ipg-link">
                  {{ tt('Explore LGBTQ+ and Single Parent Surrogacy', '了解 LGBTQ+ 与单身父母代孕') }}
                </NuxtLink>
              </p>
            </div>
          </article>
        </div>
      </section>

      <!-- 沟通与团队：左边 H2、导语和两条引语（标题字体、细线分隔），右边深色团队面板（头像改用 96 / 192 px 小图，不再下载 402 KB 原图） -->
      <section class="ipg-band ipg-band--cream bp-voices">
        <div class="ipg-wrap bp-voices__grid">
          <div>
            <h2 class="ipg-h2">
              {{ tt('Clear Communication Matters When the Stakes Are This High', '在如此重要的决定中，清晰沟通很关键') }}
            </h2>
            <p class="ipg-lead bp-lead bp-voices__lead">
              {{ tt('Intended parents need timely answers, transparent next steps, and coordinated communication between the agency, clinic, legal, insurance, and escrow teams. This reduces uncertainty during a high-stakes family-building process.', '准父母需要及时回答、透明下一步，以及机构、诊所、法律、保险和托管团队之间的协调沟通。这能减少高风险家庭建设过程中的不确定。') }}
            </p>
            <div class="bp-quotes">
              <blockquote v-for="item in parentTestimonials" :key="item.quote" class="bp-quote">
                <p class="bp-quote__text">
                  “{{ item.quote }}”
                </p>
                <footer class="bp-quote__by">
                  {{ item.author }}
                </footer>
              </blockquote>
            </div>
          </div>

          <article class="ipg-panel-dark ipg-on-dark bp-founder">
            <img
              src="/images/pages/about/kayla-luo-avatar-96.jpg"
              srcset="/images/pages/about/kayla-luo-avatar-96.jpg 1x, /images/pages/about/kayla-luo-avatar-192.jpg 2x"
              width="96"
              height="96"
              :alt="tt('Kayla Luo, Yunda Surrogacy', 'Kayla Luo，孕达代孕')"
              class="bp-founder__avatar"
              loading="lazy"
              decoding="async"
            >
            <h2 class="bp-founder__title">
              {{ tt('Guidance From a Team That Understands the Journey', '来自真正理解这段旅程的团队') }}
            </h2>
            <p class="bp-founder__text">
              {{ tt('Yunda Surrogacy’s North America leadership brings assisted reproduction experience, bilingual cross-border support, and personal understanding of the surrogacy journey. That perspective shapes clear communication, ethical coordination, careful planning, and respectful support.', 'Yunda Surrogacy 北美团队拥有辅助生殖经验、双语跨境支持，以及对代孕旅程的切身理解。这种视角塑造了清晰沟通、伦理协调、谨慎规划和尊重式支持。') }}
            </p>
            <p class="bp-founder__more">
              <NuxtLink :to="localePath('/about')" class="ipg-link">
                {{ tt('Meet the Yunda Surrogacy Team', '了解 Yunda Surrogacy 团队') }}
              </NuxtLink>
            </p>
          </article>
        </div>
      </section>

      <!-- 常见问题：桌面端左边标题与说明吸附，右边单栏原生 details（与其他准父母指南页一致），答案始终在服务端 HTML 里 -->
      <section class="ipg-band ipg-band--paper bp-faq">
        <div class="ipg-wrap bp-faq__grid">
          <div class="bp-faq__head">
            <h2 class="ipg-h2">
              {{ tt('Questions Intended Parents Often Ask Before Applying', '准父母申请前常见问题') }}
            </h2>
            <p class="ipg-lead bp-lead bp-faq__intro">
              {{ tt('These answers summarize common intended parent questions about embryos, IVF clinics, cost, legal coordination, bilingual support, LGBTQ+ and single-parent paths, and what happens after applying.', '以下回答总结准父母常见问题，包括胚胎、IVF 诊所、费用、法律协调、双语支持、LGBTQ+ 与单身父母路径，以及提交申请后的流程。') }}
            </p>
          </div>
          <div class="bp-faq__list">
            <DisclosureGroup>
              <details v-for="item in landingFaqItems" :key="item.question" class="ipg-faq">
                <summary>
                  <span class="ipg-faq__q">{{ item.question }}</span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <div class="ipg-faq__a">
                  <p class="ipg-body">
                    {{ item.answer }}
                  </p>
                </div>
              </details>
            </DisclosureGroup>
          </div>
        </div>
      </section>

      <!-- 结尾 CTA（第 8 项）：深色通栏 + 同心圆，居中；复用已有的“获取我的个性化代孕方案”作为大号链接回到申请表，下面重复首屏的安心说明 -->
      <section class="ipg-band ipg-band--ink bp-close">
        <span class="ipg-rings bp-close__rings" aria-hidden="true" />
        <div class="ipg-wrap bp-close__inner">
          <a href="#application-form" class="bp-close__link">
            <span class="bp-close__text">{{ tt('Get My Personalized Surrogacy Plan', '获取我的个性化代孕方案') }}</span>
            <span class="bp-close__arrow" aria-hidden="true" />
          </a>
          <p class="bp-close__note">
            {{ tt('Private review within 24-48 hours. No pressure. No commitment.', '24-48 小时内私密评估。无压力，无承诺。') }}
          </p>
        </div>
      </section>
    </main>

    <AppFooter />

    <!-- Response Modal -->
    <MessageModal
      v-model="showModal"
      :type="modalConfig.type"
      :title="modalConfig.title"
      :message="modalConfig.message"
      :button-text="modalConfig.buttonText"
      @close="handleModalClose"
    />
  </div>
</template>

<style src="@/assets/css/ip-guide.css"></style>

<style scoped>
/*
 * /be-parents 页面样式（2026-12-13 版式重做，第三批第 1–9 项）
 * 共用版式在 assets/css/ip-guide.css（只读），这里只写本页的组合和申请表的外观。
 * 覆盖共用样式的地方：
 * - #application-form 的滚动留白按固定页头算（共用的 .ipg [id] 是给带吸顶目录的页面用的，留得太多）；
 * - .ipg-link 用 ::before 把点击区域扩到 44px 以上，外观不变（同费用页、IVF 页）；
 * - .ipg-frame：手机上错位描边收到 10px（同 IVF 页）；
 * - 中文页的编号和节点数字用 Cormorant，与英文页一致。
 * 申请表：共用表单组件（components/form/*）不改，只用 :deep() 在本页改外观——选项变成选项块（选中、键盘焦点都看得见，
 * 单选是圆形标记），输入框 ≥16px 字号、52px 高、清楚的边框和焦点环，提交按钮整行宽。
 */

/* ---------- 通用 ---------- */
.bp-h2 {
  margin-top: 16px;
}

@media (min-width: 1024px) {
  .bp-h2 {
    margin-top: 20px;
  }
}

.bp-lead {
  color: rgba(60, 36, 21, 0.82);
}

.ipg-link {
  position: relative;
}

.ipg-link::before {
  content: '';
  position: absolute;
  inset: -12px -6px;
}

.ipg-h1,
.ipg-h2,
.bp-sec__title,
.bp-next__title,
.bp-fit__title,
.bp-pillar__title,
.bp-plan__title,
.bp-feature__title,
.bp-founder__title {
  text-wrap: balance;
}

.ipg-lead,
.ipg-body,
.ipg-faq__q,
.bp-hero__text,
.bp-overview__text,
.bp-maze__statement,
.bp-quote__text,
.bp-founder__text {
  text-wrap: pretty;
}

/* 中文标题只在标点和空格处换行（放不下时才在字间断开），避免把词拆到两行 */
:lang(zh) .ipg-h1,
:lang(zh) .ipg-h2,
:lang(zh) .ipg-faq__q,
:lang(zh) .bp-sec__title,
:lang(zh) .bp-next__title,
:lang(zh) .bp-fit__title,
:lang(zh) .bp-pillar__title,
:lang(zh) .bp-plan__title,
:lang(zh) .bp-feature__title,
:lang(zh) .bp-founder__title,
:lang(zh) .bp-close__text {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* 没有中间标点的中文标题改回正常断行 + 平衡换行：首屏 H1 排成“用清晰、私密的指导 / 开启你的代孕旅程”，
   “准父母代孕咨询 / 会覆盖什么？”；申请区 H2 限宽 8 个字，排成“从一份私密准父母 / 申请开始”，不留两字尾行 */
:lang(zh) :is(.bp-hero__title, .bp-overview__head .ipg-h2) {
  word-break: normal;
  overflow-wrap: normal;
}

:lang(zh) .bp-apply__intro .ipg-h2 {
  max-width: 8.2em;
}

:lang(zh) :is(.ipg-num, .ipg-node, .bp-sec__num) {
  font-family: 'Cormorant', var(--font-display);
}

/* 居中的眉标：两侧各一条短线 */
.bp-eyebrow--center {
  justify-content: center;
}

.bp-eyebrow--center::after {
  content: '';
  flex: none;
  width: 40px;
  height: 1px;
  background: currentColor;
}

/* ---------- 首屏（深色） ---------- */
.bp-hero {
  padding-block: 40px 52px;
}

@media (min-width: 1024px) {
  .bp-hero {
    padding-block: 56px 72px;
  }
}

.bp-hero__rings {
  display: none;
}

@media (min-width: 1024px) {
  .bp-hero__rings {
    display: block;
    top: -250px;
    right: -190px;
  }
}

.bp-hero__grid {
  position: relative;
  display: grid;
  gap: 40px;
}

@media (min-width: 1024px) {
  .bp-hero__grid {
    grid-template-columns: minmax(0, 1fr) 420px;
    column-gap: 64px;
    align-items: center;
  }
}

@media (min-width: 1280px) {
  .bp-hero__grid {
    grid-template-columns: minmax(0, 1fr) 460px;
    column-gap: 88px;
  }
}

.bp-hero__title {
  margin-top: 20px;
}

@media (min-width: 1024px) {
  .bp-hero__title {
    font-size: 58px;
  }

  :lang(zh) .bp-hero__title {
    font-size: 46px;
  }
}

.bp-hero__lead {
  max-width: 36em;
  margin-top: 20px;
  color: rgba(250, 241, 224, 0.9);
}

.bp-hero__text {
  max-width: 40em;
  margin-top: 14px;
  font-size: 16px;
  line-height: 1.75;
  color: rgba(250, 241, 224, 0.76);
}

.bp-hero__actions {
  margin-top: 26px;
}

/* 安心说明：前面一条枫色短线，与眉标呼应 */
.bp-hero__note {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-top: 16px;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(250, 241, 224, 0.76);
}

.bp-hero__note::before {
  content: '';
  flex: none;
  width: 20px;
  height: 1px;
  transform: translateY(-4px);
  background: var(--ipg-accent-on-dark);
}

/* 右栏：照片在错位描边框里，协调卡片压在照片下沿，向左探出 */
.bp-hero__media {
  position: relative;
}

.bp-hero__frame {
  margin-right: 10px;
}

.bp-hero__picture {
  display: block;
}

.bp-hero__photo {
  height: auto;
  aspect-ratio: 2 / 1;
  object-position: 50% 42%;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
}

.bp-hero__card {
  position: relative;
  z-index: 1;
  margin: -32px 12px 0;
  padding: 20px 20px 22px;
}

.bp-hero__points {
  margin-top: 14px;
  font-size: 16px;
  line-height: 1.5;
}

@media (max-width: 639px) {
  .ipg-frame::before {
    transform: translate(10px, 10px);
  }
}

/* 平板：照片与卡片左右排，卡片向左压住照片一角 */
@media (min-width: 640px) and (max-width: 1023px) {
  .bp-hero__media {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: center;
  }

  .bp-hero__frame {
    margin-right: 16px;
  }

  .bp-hero__photo {
    aspect-ratio: 4 / 3;
  }

  .bp-hero__card {
    margin: 48px 0 0 -72px;
    padding: 26px 26px 28px;
  }
}

@media (min-width: 1024px) {
  .bp-hero__frame {
    margin-right: 16px;
  }

  .bp-hero__photo {
    aspect-ratio: 4 / 3;
  }

  .bp-hero__card {
    width: calc(100% - 8px);
    margin: -84px 0 0 -44px;
    padding: 26px 28px 28px;
  }
}

/* ---------- 申请表 ---------- */
/* 锚点跳转只让出固定页头；本色带自己的上内边距就是留白 */
.bp-page .bp-apply {
  scroll-margin-top: var(--site-header-height);
}

.bp-apply {
  padding-block: 40px 56px;
}

@media (min-width: 1024px) {
  .bp-apply {
    padding-block: 48px 72px;
  }
}

.bp-apply__grid {
  display: grid;
  gap: 28px;
}

@media (min-width: 1024px) {
  .bp-apply__grid {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    column-gap: 48px;
    align-items: start;
  }
}

@media (min-width: 1280px) {
  .bp-apply__grid {
    column-gap: 64px;
  }
}

/* 视口够高时，左栏说明吸附在页头下方，长表单往下填时一直看得到 */
@media (min-width: 1024px) and (min-height: 820px) {
  .bp-apply__intro {
    position: sticky;
    top: calc(var(--site-header-height) + 32px);
  }
}

.bp-apply__intro .ipg-eyebrow {
  align-items: flex-start;
  gap: 12px;
  letter-spacing: 0.12em;
}

.bp-apply__intro .ipg-eyebrow::before {
  width: 28px;
  margin-top: 0.68em;
}

.bp-apply__lead {
  margin-top: 18px;
  color: rgba(60, 36, 21, 0.84);
}

@media (min-width: 1024px) {
  .bp-apply__lead {
    font-size: 17px;
    line-height: 1.75;
  }
}

.bp-apply__chips {
  display: grid;
  margin-top: 24px;
  border-top: 1px solid var(--ipg-line-strong);
}

.bp-apply__chip {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 46px;
  padding-block: 6px;
  border-bottom: 1px solid var(--ipg-line);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
}

.bp-apply__chip-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-size: 16px;
  color: var(--ipg-accent);
}

/* 表单卡片：白底、大圆角、柔和阴影；用容器查询按卡片自身宽度排列字段和选项 */
.bp-card {
  container-type: inline-size;
  padding: 22px 18px 28px;
  border: 1px solid rgba(60, 36, 21, 0.08);
  border-radius: var(--ipg-radius);
  background: #fff;
  box-shadow: 0 30px 70px rgba(42, 26, 16, 0.1);
}

@media (min-width: 640px) {
  .bp-card {
    padding: 36px 32px 40px;
  }
}

@media (min-width: 1280px) {
  .bp-card {
    padding: 40px 44px 48px;
  }
}

.bp-form {
  color: var(--ipg-bark);
  font-size: 16px;
  line-height: 1.55;
}

/* 七个分节：分节之间一条细线；编号 01–07 只是装饰（aria-hidden），标题层级和文字不变 */
.bp-sec + .bp-sec {
  margin-top: 28px;
  padding-top: 28px;
  border-top: 1px solid var(--ipg-line);
}

@media (min-width: 640px) {
  .bp-sec + .bp-sec {
    margin-top: 32px;
    padding-top: 32px;
  }
}

.bp-sec__head {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-bottom: 20px;
}

.bp-sec__num {
  flex: none;
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 600;
  line-height: 1;
  color: var(--ipg-accent);
  font-variant-numeric: lining-nums;
}

.bp-sec__title {
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--ipg-bark);
}

:lang(zh) .bp-sec__title {
  font-size: 21px;
  line-height: 1.4;
}

@media (min-width: 640px) {
  .bp-sec__num {
    font-size: 32px;
  }

  .bp-sec__title {
    font-size: 28px;
  }

  :lang(zh) .bp-sec__title {
    font-size: 22px;
  }
}

/* 显式 minmax(0, 1fr)：自动轨道会被电话号码框的固有宽度（约 20 个字符）撑宽，内容超出卡片 */
.bp-fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
}

/* 成对的短字段（名 / 姓、电话 / 邮箱、城市 / 国家 / 州）：卡片够宽时两列 */
.bp-pair {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 22px 20px;
}

@container (min-width: 480px) {
  .bp-pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.bp-q__kicker {
  margin-bottom: 6px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

:lang(zh) .bp-q__kicker {
  letter-spacing: 0.1em;
}

.bp-q__label {
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.45;
}

.bp-q__hint {
  font-weight: 400;
  font-style: italic;
  color: rgba(60, 36, 21, 0.72);
}

:lang(zh) .bp-q__hint {
  font-style: normal;
}

.bp-note {
  font-size: 14px;
  line-height: 1.65;
  color: rgba(60, 36, 21, 0.74);
}

/* 说明文字与选项块里的文字对齐（13 + 20 + 12 = 45px） */
.bp-note--indent {
  margin-top: 10px;
  padding-left: 45px;
}

.bp-note--em {
  font-style: italic;
}

:lang(zh) .bp-note--em {
  font-style: normal;
}

.bp-inline-link {
  color: var(--ipg-accent);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

.bp-inline-link:hover {
  color: var(--ipg-bark);
}

/* 选项块网格：默认一列，卡片够宽时两列；短选项手机上也两列；语言等短选项宽卡片里三列 */
.bp-opts {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
}

.bp-opts--short {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@container (min-width: 440px) {
  .bp-opts:not(.bp-opts--wide) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* 选择器写成两个类，压过上面 .bp-opts:not(.bp-opts--wide) 的两列 */
@container (min-width: 560px) {
  .bp-opts.bp-opts--three {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* 语言选项：中文标签很短，卡片够宽时排四列；英文标签长，最多三列 */
@container (min-width: 480px) {
  :lang(zh) .bp-opts.bp-opts--four {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

/* 中文选项标签短（性别、性取向、时间、诊所）：卡片很窄时也排两列 */
@container (max-width: 439px) {
  :lang(zh) .bp-opts.bp-opts--zh2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* 英文语言列表三列时，最后的“Other (please specify):”单独占一整行，不再挤成三行 */
@container (min-width: 560px) {
  .bp-opts--four .bp-opts__other :deep(label) {
    grid-column: 1 / -1;
  }

  :lang(zh) .bp-opts--four .bp-opts__other :deep(label) {
    grid-column: auto;
  }
}

/* “已有诊所”这一组：输入框出现时排在“是 / 否”下面一整行，两个选项仍并排 */
.bp-opts--dense {
  grid-auto-flow: row dense;
}

/* “其他 / 自我描述”的外层不占格子，选项块和随后出现的输入框各自进网格 */
.bp-opts__other {
  display: contents;
}

/* 选项块：整块可点（原生 label），最小高度 48px，细线边框 */
.bp-opts :deep(label) {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 9px 13px;
  border: 1px solid var(--ipg-line-strong);
  border-radius: 12px;
  background: #fff;
  color: var(--ipg-bark);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

.bp-opts :deep(label:hover) {
  border-color: var(--ipg-maple);
  background: #fffaf2;
}

.bp-opts :deep(label > span) {
  min-width: 0;
  font-size: 16px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

/* 标记：复选框是圆角方块，单选是圆形 */
.bp-opts :deep(label > div) {
  width: 20px;
  height: 20px;
  border: 1.5px solid rgba(60, 36, 21, 0.55);
  border-radius: 5px;
  background: #fff;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.bp-opts :deep(label:has(> input[type='radio']) > div) {
  border-radius: 50%;
}

/* 选中：深色边框 + 浅色底，标记填成深色，里面的圆点 / 勾是白色 */
.bp-opts :deep(label:has(> input:checked)) {
  border-color: var(--ipg-bark);
  background: #fbf3e4;
  box-shadow: inset 0 0 0 1px var(--ipg-bark);
}

.bp-opts :deep(label:has(> input:checked) > div) {
  border-color: var(--ipg-bark);
  background: var(--ipg-bark);
}

.bp-opts :deep(label > div > div) {
  width: 8px;
  height: 8px;
  background: #fff;
}

.bp-opts :deep(label > div > svg path) {
  stroke: #fff;
}

/* 键盘焦点：真实的 input 是 sr-only，焦点环画在整块上 */
.bp-opts :deep(label:has(> input:focus-visible)) {
  outline: 2px solid var(--ipg-maple-deep);
  outline-offset: 2px;
}

/* 文本输入、日期、电话、下拉：1px 边框、52px 高、16px 以上字号、清楚的焦点。
   电话区号下拉里的搜索框（h-8）和国家列表按钮不在内；本页模板里的“其他”输入框（.bp-other）一并适用 */
.bp-form :deep(input[type='text']:not(.h-8)),
.bp-form :deep(input[type='email']),
.bp-form :deep(input[type='tel']),
.bp-form :deep(input[type='date']),
.bp-form :deep(input[type='number']),
.bp-form :deep(select),
.bp-form :deep(.w-30 > button) {
  height: 52px;
  border: 1px solid var(--ipg-line-strong);
  border-radius: 12px;
  background-color: #fff;
  box-shadow: none;
  backdrop-filter: none;
  font-family: var(--font-text);
  font-size: 16px;
  color: var(--ipg-bark);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.bp-form :deep(input[type='text']:not(.h-8):hover),
.bp-form :deep(input[type='email']:hover),
.bp-form :deep(input[type='tel']:hover),
.bp-form :deep(input[type='date']:hover),
.bp-form :deep(input[type='number']:hover),
.bp-form :deep(select:not(:disabled):hover),
.bp-form :deep(.w-30 > button:hover) {
  border-color: var(--ipg-maple);
}

.bp-form :deep(input[type='text']:not(.h-8):focus),
.bp-form :deep(input[type='email']:focus),
.bp-form :deep(input[type='tel']:focus),
.bp-form :deep(input[type='date']:focus),
.bp-form :deep(input[type='number']:focus),
.bp-form :deep(select:focus),
.bp-form :deep(.w-30 > button:focus-visible) {
  border-color: var(--ipg-bark);
  outline: 2px solid var(--ipg-maple-deep);
  outline-offset: 2px;
  box-shadow: none;
}

.bp-form :deep(select:disabled) {
  background-color: #f7f3ec;
  color: rgba(60, 36, 21, 0.55);
  cursor: not-allowed;
}

/* 电话：区号按钮收窄、不再被挤压；号码框允许收缩（输入框默认有约 20 个字符的最小宽度，会顶出本栏） */
.bp-form :deep(.w-30) {
  flex: none;
  width: 104px;
}

.bp-form :deep(input[type='tel']) {
  min-width: 0;
}

@media (min-width: 1024px) {
  .bp-form :deep(input[type='text']:not(.h-8)),
  .bp-form :deep(input[type='email']),
  .bp-form :deep(input[type='tel']),
  .bp-form :deep(input[type='date']),
  .bp-form :deep(input[type='number']),
  .bp-form :deep(select) {
    font-size: 17px;
  }
}

/* 字段名：组件里的 label（带 block 类的是字段名，选项块的 label 没有） */
.bp-form :deep(label.block) {
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.45;
}

@media (min-width: 1024px) {
  .bp-form :deep(label.block) {
    font-size: 15px;
  }
}

.bp-form :deep(.text-red-500) {
  color: #b42318;
}

/* “其他”输入框（本页模板里的，不在共用组件里）：选中后出现，占满整行；外观用上面输入框的样式 */
.bp-other {
  grid-column: 1 / -1;
  width: 100%;
  min-width: 0;
  padding: 0 14px;
}

.bp-other::placeholder {
  color: rgba(60, 36, 21, 0.6);
}

/* 提交：整行宽、深色、至少 52px 高；说明和错误清单紧跟在下面 */
.bp-submit-row {
  margin-top: 36px;
  padding-top: 32px;
  border-top: 1px solid var(--ipg-line-strong);
}

.bp-submit {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 56px;
  padding: 14px 24px;
  border-radius: 999px;
  background: var(--ipg-ink);
  color: var(--ipg-cream);
  font-size: 16px;
  letter-spacing: 0.04em;
  box-shadow: 0 16px 34px rgba(42, 26, 16, 0.22);
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

.bp-submit:not(:disabled):hover {
  background: var(--ipg-bark);
  transform: translateY(-1px);
}

.bp-submit:focus-visible {
  outline: 2px solid var(--ipg-maple-deep);
  outline-offset: 3px;
}

.bp-submit-note {
  margin-top: 16px;
  font-size: 14px;
  line-height: 1.65;
  text-align: center;
  color: rgba(60, 36, 21, 0.74);
}

.bp-errors {
  margin-top: 16px;
  padding: 16px 18px;
  border: 1px solid rgba(180, 35, 24, 0.24);
  border-left: 3px solid #b42318;
  border-radius: 12px;
  background: #fdf4f2;
  color: #8c1d18;
  font-size: 14px;
  line-height: 1.6;
}

.bp-errors__title {
  font-weight: 700;
}

.bp-errors__list {
  display: grid;
  gap: 4px;
  margin-top: 8px;
}

.bp-errors__item {
  display: flex;
  align-items: flex-start;
}

.bp-errors__dot {
  margin-right: 8px;
}

/* ---------- 信息版块的节奏 ---------- */
/* 桌面端信息版块上下留白统一 72px（共用 .ipg-band 是 88px），标题区与内容之间 44px（共用 .ipg-head 是 56px）：
   表单前移后页面不至于变长太多；信任证明带是共用组件，保持原样 */
@media (min-width: 1024px) {
  .bp-page :is(.bp-next, .bp-overview, .bp-maze, .bp-fit, .bp-pillars, .bp-plan, .bp-support, .bp-voices, .bp-faq) {
    padding-block: 72px;
  }

  .bp-page :is(.bp-fit, .bp-pillars) .ipg-head {
    margin-bottom: 44px;
  }
}

/* ---------- 提交后会发生什么（深色，三步时间线） ---------- */
.bp-next__rings {
  display: none;
}

@media (min-width: 1024px) {
  .bp-next__rings {
    display: block;
    bottom: -330px;
    left: -250px;
  }
}

.bp-next__wrap {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.bp-next__intro {
  margin-top: 20px;
  color: rgba(250, 241, 224, 0.84);
}

.bp-next__steps {
  gap: 34px;
  margin-top: 40px;
}

.bp-next__title {
  padding-top: 6px;
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--ipg-cream);
}

:lang(zh) .bp-next__title {
  font-size: 20px;
  line-height: 1.45;
}

.bp-next__body {
  margin-top: 10px;
}

.bp-next__cta {
  margin-top: 40px;
}

@media (min-width: 1024px) {
  .bp-next__wrap {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    column-gap: 64px;
  }

  .bp-next__heading {
    grid-column: 1;
    grid-row: 1 / span 2;
    align-self: end;
  }

  .bp-next__intro {
    grid-column: 2;
    grid-row: 1;
    align-self: end;
    margin-top: 0;
  }

  .bp-next__cta {
    grid-column: 2;
    grid-row: 2;
    margin-top: 24px;
  }

  .bp-next__steps {
    grid-column: 1 / -1;
    grid-row: 3;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 56px;
    margin-top: 56px;
    padding-top: 72px;
  }

  .bp-next__steps::before {
    top: 20px;
    right: 0;
    bottom: auto;
    left: 0;
    width: auto;
    height: 1px;
  }

  .bp-next__step {
    padding-left: 0;
  }

  .bp-next__steps .ipg-node {
    top: -72px;
  }

  .bp-next__title {
    padding-top: 0;
    font-size: 27px;
  }

  :lang(zh) .bp-next__title {
    font-size: 22px;
  }
}

/* ---------- 咨询会覆盖什么 ---------- */
.bp-overview__grid {
  display: grid;
  gap: 28px;
}

@media (min-width: 1024px) {
  .bp-overview__grid {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    column-gap: 72px;
    align-items: start;
  }

  .bp-overview__head {
    position: sticky;
    top: calc(var(--site-header-height) + 50px);
  }
}

.bp-overview__text {
  padding-left: 22px;
  border-left: 2px solid var(--ipg-maple);
  font-size: 17px;
  line-height: 1.8;
  color: rgba(60, 36, 21, 0.88);
}

@media (min-width: 1024px) {
  .bp-overview__text {
    padding-left: 36px;
    font-size: 17.5px;
    line-height: 1.8;
  }
}

/* ---------- 代孕不应该像迷宫 ---------- */
.bp-maze__head {
  display: grid;
  justify-items: center;
  max-width: 860px;
  margin-inline: auto;
  text-align: center;
}

.bp-maze__lead {
  max-width: 40em;
  margin-top: 20px;
  color: rgba(60, 36, 21, 0.84);
}

.bp-maze__cols {
  display: grid;
  gap: 28px;
  margin-top: 40px;
  padding-top: 36px;
  border-top: 1px solid var(--ipg-line-strong);
}

.bp-maze__statement {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.42;
  color: var(--ipg-bark);
}

:lang(zh) .bp-maze__statement {
  font-size: 19px;
  line-height: 1.75;
}

@media (min-width: 768px) {
  .bp-maze__cols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 0;
  }

  .bp-maze__text {
    padding-right: 48px;
  }

  .bp-maze__statement {
    padding-left: 48px;
    border-left: 1px solid var(--ipg-line-strong);
  }
}

@media (min-width: 1024px) {
  .bp-maze__cols {
    margin-top: 40px;
    padding-top: 36px;
  }

  .bp-maze__text {
    padding-right: 72px;
  }

  .bp-maze__statement {
    padding-left: 72px;
    font-size: 27px;
  }

  :lang(zh) .bp-maze__statement {
    font-size: 21px;
  }
}

/* ---------- 五种情况：细线分隔的行 ---------- */
.bp-fit__list {
  border-top: 1px solid var(--ipg-line-strong);
}

.bp-fit__item {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  align-items: center;
  column-gap: 16px;
  padding-block: 24px 28px;
  border-bottom: 1px solid var(--ipg-line);
}

.bp-fit__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-size: 21px;
  color: var(--ipg-accent);
}

.bp-fit__title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.25;
}

:lang(zh) .bp-fit__title {
  font-size: 19px;
  line-height: 1.5;
}

.bp-fit__text {
  grid-column: 1 / -1;
  margin-top: 12px;
}

@media (min-width: 1024px) {
  .bp-fit__item {
    grid-template-columns: 52px minmax(0, 5fr) minmax(0, 7fr);
    align-items: start;
    column-gap: 32px;
    padding-block: 20px 22px;
  }

  .bp-fit__icon {
    width: 52px;
    height: 52px;
    font-size: 23px;
  }

  .bp-fit__title {
    padding-top: 10px;
    font-size: 26px;
  }

  :lang(zh) .bp-fit__title {
    font-size: 21px;
  }

  .bp-fit__text {
    grid-column: auto;
    margin-top: 0;
    padding-top: 10px;
  }
}

/* ---------- 六项保障（深色网格） ---------- */
.bp-pillars__rings {
  display: none;
}

@media (min-width: 1024px) {
  .bp-pillars__rings {
    display: block;
    top: -260px;
    right: -220px;
  }
}

.bp-pillars__wrap {
  position: relative;
}

.bp-pillars__intro {
  color: rgba(250, 241, 224, 0.84);
}

.bp-pillars__grid {
  display: grid;
  border-top: 1px solid rgba(250, 241, 224, 0.34);
}

.bp-pillar {
  padding-block: 28px 32px;
  border-bottom: 1px solid var(--ipg-line-light);
}

.bp-pillar__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.bp-pillar__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(227, 178, 135, 0.55);
  border-radius: 50%;
  font-size: 20px;
  color: var(--ipg-accent-on-dark);
}

.bp-pillar__title {
  margin-top: 20px;
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--ipg-cream);
}

:lang(zh) .bp-pillar__title {
  font-size: 20px;
  line-height: 1.45;
}

.bp-pillar__text {
  margin-top: 10px;
}

@media (min-width: 768px) {
  .bp-pillars__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bp-pillar {
    padding: 34px 36px 38px 0;
  }

  .bp-pillar:nth-child(even) {
    padding: 34px 0 38px 36px;
    border-left: 1px solid var(--ipg-line-light);
  }
}

@media (min-width: 1024px) {
  .bp-pillars__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .bp-pillar,
  .bp-pillar:nth-child(even) {
    padding: 34px 40px 38px;
    border-left: 1px solid var(--ipg-line-light);
  }

  .bp-pillar:nth-child(3n + 1) {
    padding-left: 0;
    border-left: 0;
  }

  .bp-pillar:nth-child(3n) {
    padding-right: 0;
  }

  .bp-pillar__title {
    font-size: 26px;
  }

  :lang(zh) .bp-pillar__title {
    font-size: 21px;
  }
}

/* ---------- 费用与时间线：两栏 ---------- */
.bp-plan__grid {
  display: grid;
}

.bp-plan__col {
  padding-bottom: 40px;
}

.bp-plan__col + .bp-plan__col {
  padding: 40px 0 0;
  border-top: 1px solid var(--ipg-line-strong);
}

@media (min-width: 900px) {
  .bp-plan__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bp-plan__col {
    padding: 0 56px 0 0;
  }

  .bp-plan__col + .bp-plan__col {
    padding: 0 0 0 56px;
    border-top: 0;
    border-left: 1px solid var(--ipg-line-strong);
  }
}

@media (min-width: 1024px) {
  .bp-plan__col {
    padding-right: 80px;
  }

  .bp-plan__col + .bp-plan__col {
    padding-left: 80px;
  }
}

.bp-plan__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-size: 24px;
  color: var(--ipg-accent);
}

.bp-plan__title {
  margin-top: 22px;
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.15;
}

:lang(zh) .bp-plan__title {
  font-size: 24px;
  line-height: 1.45;
}

@media (min-width: 1024px) {
  .bp-plan__title {
    font-size: 38px;
  }

  :lang(zh) .bp-plan__title {
    font-size: 30px;
  }
}

.bp-plan__text {
  margin-top: 16px;
}

.bp-plan__more {
  margin-top: 26px;
}

/* ---------- 专项支持：图文交错 ---------- */
.bp-support__list {
  display: grid;
  gap: 64px;
}

@media (min-width: 1024px) {
  .bp-support__list {
    gap: 72px;
  }
}

.bp-feature {
  display: grid;
  gap: 32px;
  align-items: center;
}

.bp-feature__frame {
  margin-left: 10px;
}

.bp-feature--flip .bp-feature__frame {
  margin: 0 10px 0 0;
}

.bp-feature__picture {
  display: block;
}

.bp-feature__photo {
  height: auto;
  aspect-ratio: 4 / 3;
}

.bp-feature__photo--portrait {
  object-position: 50% 22%;
}

.bp-feature__title {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.15;
}

:lang(zh) .bp-feature__title {
  font-size: 24px;
  line-height: 1.45;
}

.bp-feature__text {
  margin-top: 16px;
}

.bp-feature__more {
  margin-top: 26px;
}

@media (min-width: 640px) {
  .bp-feature__frame {
    width: min(100%, 576px);
    margin-left: 16px;
  }

  .bp-feature--flip .bp-feature__frame {
    margin: 0 16px 0 0;
  }
}

@media (min-width: 900px) {
  .bp-feature {
    grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
    column-gap: 72px;
  }

  .bp-feature--flip {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  }

  .bp-feature--flip .bp-feature__frame {
    order: 2;
  }

  .bp-feature__frame {
    width: auto;
  }

  .bp-feature__photo--portrait {
    aspect-ratio: 1 / 1;
  }

  .bp-feature__photo--landscape {
    aspect-ratio: 3 / 2;
  }
}

@media (min-width: 1024px) {
  .bp-feature {
    column-gap: 96px;
  }

  .bp-feature__title {
    font-size: 40px;
  }

  :lang(zh) .bp-feature__title {
    font-size: 30px;
  }
}

/* ---------- 沟通与团队 ---------- */
.bp-voices__grid {
  display: grid;
  gap: 48px;
}

@media (min-width: 1024px) {
  .bp-voices__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 80px;
    align-items: start;
  }
}

.bp-voices__lead {
  margin-top: 22px;
}

.bp-quotes {
  margin-top: 36px;
  border-top: 1px solid var(--ipg-line-strong);
}

.bp-quote {
  padding-block: 24px 26px;
  border-bottom: 1px solid var(--ipg-line);
}

.bp-quote__text {
  font-family: var(--font-display);
  font-size: 23px;
  font-style: italic;
  font-weight: 500;
  line-height: 1.4;
  color: var(--ipg-bark);
}

:lang(zh) .bp-quote__text {
  font-size: 19px;
  font-style: normal;
  line-height: 1.7;
}

@media (min-width: 1024px) {
  .bp-quote__text {
    font-size: 27px;
  }

  :lang(zh) .bp-quote__text {
    font-size: 21px;
  }
}

.bp-quote__by {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 14px;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

.bp-quote__by::before {
  content: '';
  flex: none;
  width: 24px;
  height: 1px;
  background: currentColor;
}

:lang(zh) .bp-quote__by {
  letter-spacing: 0.1em;
}

.bp-founder {
  padding: 32px 26px 34px;
}

@media (min-width: 640px) {
  .bp-founder {
    padding: 44px 44px 46px;
  }
}

@media (min-width: 1024px) {
  .bp-founder {
    position: sticky;
    top: calc(var(--site-header-height) + 50px);
  }
}

.bp-founder__avatar {
  display: block;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 4px rgba(250, 241, 224, 0.14);
}

.bp-founder__title {
  margin-top: 26px;
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.18;
  color: var(--ipg-cream);
}

:lang(zh) .bp-founder__title {
  font-size: 24px;
  line-height: 1.45;
}

.bp-founder__text {
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.8;
  color: rgba(250, 241, 224, 0.84);
}

.bp-founder__more {
  margin-top: 26px;
}

/* ---------- 常见问题 ---------- */
.bp-faq__grid {
  display: grid;
  gap: 32px;
}

.bp-faq__intro {
  margin-top: 20px;
}

@media (min-width: 1024px) {
  .bp-faq__grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 88px;
    align-items: start;
  }

  .bp-faq__head {
    position: sticky;
    top: calc(var(--site-header-height) + 50px);
  }

  :lang(zh) .ipg-faq__q {
    font-size: 20px;
  }
}

/* ---------- 结尾 CTA（深色） ---------- */
.bp-close {
  text-align: center;
}

@media (min-width: 1024px) {
  .bp-close {
    padding-block: 96px 104px;
  }
}

.bp-close__rings {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.bp-close__inner {
  position: relative;
}

/* 整句就是链接：大号标题字体 + 下划细线 + 圆形箭头 */
.bp-close__link {
  display: inline-flex;
  align-items: center;
  gap: 18px;
  max-width: 100%;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(227, 178, 135, 0.55);
  color: var(--ipg-cream);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.bp-close__text {
  min-width: 0;
  font-family: var(--font-display);
  font-size: 34px;
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.01em;
  text-align: left;
  text-wrap: balance;
}

:lang(zh) .bp-close__text {
  font-size: 28px;
  line-height: 1.4;
  letter-spacing: 0;
}

.bp-close__arrow {
  flex: none;
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--ipg-maple-deep);
  box-shadow: 0 14px 30px rgba(168, 101, 47, 0.32);
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;
}

.bp-close__arrow::after {
  content: '';
  position: absolute;
  inset: 0;
  margin: auto;
  width: 18px;
  height: 13px;
  background: #fff;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

.bp-close__link:hover {
  border-color: var(--ipg-accent-on-dark);
  color: #fff;
}

.bp-close__link:hover .bp-close__arrow {
  background: var(--ipg-accent);
  transform: translateX(4px);
}

.bp-close__link:focus-visible {
  outline: 2px solid var(--ipg-accent-on-dark);
  outline-offset: 6px;
}

/* 1024px 以下标题会折成两行：改成居中的上下排列（文字在上、圆形箭头在下），与下方说明对齐 */
@media (max-width: 1023px) {
  .bp-close__link {
    flex-direction: column;
    gap: 22px;
    padding-bottom: 0;
    border-bottom: 0;
  }

  .bp-close__text {
    text-align: center;
  }

  .bp-close__link:hover .bp-close__arrow {
    transform: translateY(3px);
  }
}

@media (min-width: 768px) {
  .bp-close__text {
    font-size: 46px;
  }

  :lang(zh) .bp-close__text {
    font-size: 38px;
  }

  .bp-close__arrow {
    width: 60px;
    height: 60px;
  }
}

@media (min-width: 1024px) {
  .bp-close__text {
    font-size: 58px;
  }

  :lang(zh) .bp-close__text {
    font-size: 46px;
  }
}

.bp-close__note {
  margin-top: 24px;
  font-size: 15px;
  line-height: 1.6;
  color: rgba(250, 241, 224, 0.76);
}

/* ---------- 减少动效 ---------- */
@media (prefers-reduced-motion: reduce) {
  .bp-opts :deep(label),
  .bp-opts :deep(label > div),
  .bp-submit,
  .bp-close__link,
  .bp-close__arrow {
    transition: none;
  }

  .bp-submit:not(:disabled):hover,
  .bp-close__link:hover .bp-close__arrow {
    transform: none;
  }
}
</style>

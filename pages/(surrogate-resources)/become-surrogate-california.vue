<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

const { locale } = useI18n()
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
    'Explore gestational surrogacy requirements, program steps, and coordination support in California. Eligibility, medical, and legal decisions are reviewed case by case.',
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
      content: pageDescription.value,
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
    answer: tt(
      'California has a legal framework that recognizes gestational surrogacy, but the legal path, agreement, and parentage steps depend on current law and individual facts. An independent attorney should explain the applicable process and your rights before you proceed.',
      '加州有承认妊娠代孕的法律框架，但具体法律路径、协议和亲权步骤取决于现行法律与个案情况。开始前应由独立律师解释适用流程和你的权利。',
    ),
  },
  {
    question: tt('How much do surrogates get paid in California?', '加州代孕妈妈能获得多少补偿？'),
    answer: tt(
      'Surrogate compensation, reimbursements, and benefits vary with current program terms, experience, location, personal circumstances, and the written agreement. Review the payment schedule and related terms with your independent attorney before signing.',
      '代孕妈妈的补偿、报销和福利会因当前项目条款、经验、地区、个人情况和书面协议而不同。签署前应与独立律师审核付款安排及相关条款。',
    ),
  },
  {
    question: tt('How do I apply to be a surrogate in California?', '如何在加州申请成为代孕妈妈？'),
    answer: tt(
      'To apply to become a surrogate in California with Yunda Surrogacy, start with the online application form. The team can review the information and discuss an initial call. If the initial information fits the program criteria, the next stages may include medical and psychological screening, independent legal review, and intended-parent matching. Eligibility, screening, matching, and timing remain case-specific.',
      '在 Yunda 申请成为加州代孕妈妈，可以先填写线上申请表。团队会审核资料并沟通初步电话安排。如果初步资料符合项目条件，后续可能包括医疗与心理筛查、独立法律审阅和意向父母匹配。资格、筛查、匹配和时间安排都取决于个案。',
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

// FAQ 展開狀態
const expandedFaqs = ref<number[]>([])

// 切換 FAQ 展開狀態
function toggleFaq(index: number) {
  const expandedIndex = expandedFaqs.value.indexOf(index)
  if (expandedIndex > -1) {
    expandedFaqs.value.splice(expandedIndex, 1)
  }
  else {
    expandedFaqs.value.push(index)
  }
}

// 滾動到指定區域
function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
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
      'After the required approvals, the clinic directs medications, embryo transfer, and prenatal care. Yunda coordinates communication, scheduling, and case updates within the agreed program scope.',
      '完成所需审核后，由诊所指导用药、胚胎移植和孕期照护。Yunda 在约定的项目范围内协调沟通、排期和个案更新。',
    ),
  },
])

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: '/become-surrogate-california',
  name: 'Become a Surrogate in California: Requirements, Pay and Support',
  description: pageDescription.value,
  about: 'Become a gestational carrier in California',
  audience: 'Potential gestational carriers / surrogate applicants',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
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
    { name: 'California Requirements', url: '/become-surrogate-california' },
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
// 滾動進度條
const scrollProgress = ref(0)

// 更新滾動進度
function updateScrollProgress() {
  const scrollTop = window.pageYOffset
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const scrollPercent = (scrollTop / docHeight) * 100
  scrollProgress.value = Math.min(scrollPercent, 100)
}

onMounted(() => {
  // 添加滾動監聽器
  window.addEventListener('scroll', updateScrollProgress)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollProgress)
})
</script>

<template>
  <div class="min-h-screen bg-[var(--yunda-petal)]">
    <!-- 滾動進度條 -->
    <div class="fixed left-0 top-0 z-50 h-1 w-full bg-gray-200">
      <div
        class="h-full bg-[var(--yunda-bark)] transition-all duration-300 ease-out"
        :style="{ width: `${scrollProgress}%` }"
      />
    </div>

    <AppHeader />
    <BreadcrumbNav
      :items="[
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈' : 'For Surrogates' },
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈补充指南' : 'Detailed Surrogate Guides' },
        { label: locale === 'zh' ? '加州代孕妈妈要求' : 'California Requirements' },
      ]"
    />

    <!-- Hero Section -->
    <section class="relative overflow-hidden from-[var(--yunda-petal)] to-[var(--yunda-petal)] bg-gradient-to-b py-20">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-5">
        <div class="absolute left-10 top-20 h-32 w-32 rounded-full bg-[var(--yunda-bark)]" />
        <div class="absolute right-20 top-40 h-24 w-24 rounded-full bg-[var(--primary-brown)]" />
        <div class="absolute bottom-20 left-1/4 h-20 w-20 rounded-full bg-[var(--olive-green)]" />
      </div>

      <div class="container relative z-10 mx-auto max-w-7xl px-4">
        <div class="grid items-center gap-12 lg:grid-cols-2">
          <div class="text-center lg:text-left">
            <h1 class="mb-6 text-5xl text-[var(--yunda-bark)] font-bold leading-tight md:text-7xl" >
              {{ tt('Become a Surrogate in California: Requirements, Pay and Support', '在加州成为代孕妈妈：要求、补偿与支持') }}
            </h1>
            <p class="mb-8 text-xl text-[var(--primary-brown)] leading-relaxed md:text-2xl">
              {{ tt('Becoming a surrogate in California is more than a journey — it\'s a gift of love and compassion. Many women choose this path because they want to help others build families while reaching new goals for themselves.', '在加州成为代孕妈妈不仅是一段旅程，更是一份爱与善意的礼物。许多女性选择这条路，是为了帮助他人建立家庭，也为自己实现新的目标。') }}
            </p>
            <p class="mb-8 text-lg text-[var(--primary-brown)] leading-relaxed md:text-xl">
              {{ tt('Programs commonly review prior pregnancy and delivery history, health information, lifestyle, and support circumstances. Requirements and compensation terms vary by program and case. Yunda helps explain the information to prepare and coordinates next steps, while medical and legal decisions stay with the responsible professionals.', '项目通常会审核既往妊娠与分娩经历、健康资料、生活方式和支持环境。要求与补偿条款会因项目和个案而不同。Yunda 协助说明需要准备的资料并协调下一步，医疗和法律决定由相应专业人士负责。') }}
            </p>
            <div class="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <NuxtLink
                to="/be-surrogate"
                class="transform rounded-lg bg-[var(--yunda-bark)] px-8 py-4 text-lg text-white font-semibold shadow-lg transition-opacity transition-transform hover:scale-105 hover:opacity-90"
              >
                {{ tt('Apply to Become a Surrogate', '申请成为代孕妈妈') }}
              </NuxtLink>
              <button
                class="border-2 border-[var(--yunda-bark)] rounded-lg px-8 py-4 text-lg text-[var(--yunda-bark)] font-semibold transition-colors hover:bg-[var(--yunda-bark)] hover:text-white"
                @click="scrollToSection('requirements')"
              >
                {{ tt('Check Requirements', '查看要求') }}
              </button>
            </div>
          </div>

          <!-- Hero Image Placeholder -->
          <div class="relative">
            <div class="rounded-2xl from-[var(--yunda-petal)] to-[var(--yunda-bark)] bg-gradient-to-br p-8 shadow-2xl">
              <div class="aspect-square flex items-center justify-center border-2 border-[var(--yunda-bark)] rounded-xl border-dashed bg-white">
                <div class="text-center">
                  <img src="/images/pages/become-surrogate-california/hero.jpg" :alt="tt('Yunda supporting a client at a California fertility clinic', '孕达在加州生殖诊所陪伴客户')">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Introduction Section -->
    <section class="bg-white py-20">
      <div class="container mx-auto max-w-6xl px-4">
        <div class="max-w-none text-center prose prose-lg">
          <p class="mb-8 text-xl text-[var(--primary-brown)] leading-relaxed">
            {{ tt('As a surrogate, you open the door to someone\'s dream of parenthood. You bring hope, joy, and life into a story that might not exist without you.', '作为代孕妈妈，你为他人打开成为父母的梦想之门。你带来希望、喜悦与生命，让原本可能不存在的故事得以发生。') }}
          </p>
          <p class="mb-8 text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('At Yunda Surrogacy, we explain the program steps, coordinate communication, and help keep records and appointments organized. California cases involve independent legal counsel and medical professionals who review the applicable requirements and care plan.', '在 Yunda，我们说明项目步骤、协调沟通，并帮助整理记录和预约。加州个案会由独立律师和医疗专业人士审核适用要求与照护计划。') }}
          </p>
          <p class="mb-8 text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('Our team walks beside every woman who decides to become a surrogate in California. From the first call to the moment a baby arrives, we make sure you feel valued and cared for. Many surrogates say the experience changes their lives — not only because of the financial rewards but also because of the deep emotional fulfillment that comes from helping another family grow.', '我们陪伴每一位选择在加州成为代孕妈妈的女性。从第一通电话到宝宝出生，我们确保你被珍视与关怀。许多代孕妈妈表示，这段经历改变了她们的人生——不仅因为经济回报，更因为帮助他人家庭成长带来的深层情感满足。') }}
          </p>
          <p class="text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('If you\'ve ever felt called to do something meaningful, this may be the moment. Becoming a surrogate lets you share your strength, kindness, and heart in a way few others can.', '如果你一直渴望做一件有意义的事，也许现在就是契机。成为代孕妈妈，让你以独特的方式分享力量、善意与真心。') }}
          </p>
        </div>
      </div>
    </section>

    <!-- What Is Surrogacy Section -->
    <section class="bg-[var(--yunda-petal)] py-20">
      <div class="container mx-auto max-w-7xl px-4">
        <div class="mb-16 text-center">
          <h2 class="mb-6 text-4xl text-[var(--yunda-bark)] font-bold md:text-5xl" >
            {{ tt('What Is Surrogacy and Who Can Become a Surrogate?', '什么是代孕？谁可以成为代孕妈妈？') }}
          </h2>
        </div>

        <div class="grid mb-16 gap-12 lg:grid-cols-2">
          <!-- Understanding Gestational Surrogacy -->
          <div class="rounded-xl bg-white p-8 shadow-lg">
            <h3 class="mb-6 text-2xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('Understanding Gestational Surrogacy in California', '了解加州妊娠代孕') }}
            </h3>
            <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Surrogacy means carrying a baby for someone who cannot do it on their own. In gestational surrogacy, which is the model used in California, the surrogate carries a baby created from the intended parents’ or donors’ embryos and is not genetically related to the child.', '代孕是为无法自行怀孕的人承担孕育与分娩的过程。在加州采用的是妊娠代孕模式，代孕妈妈怀孕的胚胎来自意向父母或捐赠者，与孩子没有遗传关系。') }}
            </p>
            <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('California is known for leading the way in gestational surrogacy. The process is well-supported by experienced fertility specialists, legal experts, and caring surrogacy agencies. This makes the entire journey smoother and safer for every surrogate.', '加州在妊娠代孕领域处于领先地位，流程由经验丰富的生育专家、法律顾问和专业机构共同支持，让每位代孕妈妈的旅程更顺畅、更安全。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('When you become a surrogate in California, the program can coordinate communication and updates across the agreed steps. Medical guidance comes from the responsible clinic and emotional-support resources depend on the program and case. The experience and timing are different for every person.', '在加州成为代孕妈妈后，项目可以在约定步骤中协调沟通与进度更新。医疗指导由相应诊所提供，情感支持资源取决于项目和个案。每个人的经历和时间安排都不同。') }}
            </p>
          </div>

          <!-- California legal and program context -->
          <div class="rounded-xl bg-white p-8 shadow-lg">
            <h3 class="mb-6 text-2xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('California Surrogacy Legal and Program Context', '加州代孕法律与项目环境') }}
            </h3>
            <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('California has a legal framework for gestational surrogacy. The agreement, independent legal representation, parentage steps, and payment terms should be reviewed for the individual case. Yunda can coordinate information and communication, while an independent attorney explains rights and legal obligations.', '加州有适用于妊娠代孕的法律框架。协议、独立法律代表、亲权步骤和付款条款都应结合个案审核。Yunda 可以协调资料与沟通，独立律师负责解释权利和法律义务。') }}
            </p>
            <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Clinic access, professional availability, travel, and support resources vary by case. Ask the relevant clinic and professionals which services, requirements, and costs apply to your journey.', '诊所资源、专业方可用性、出行和支持资源会因个案而不同。应向相关诊所和专业人士确认你的旅程适用哪些服务、要求与费用。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('For many women, becoming a surrogate in California means joining a warm, supportive network — one that values compassion, respect, and trust. You\'re not just helping others have a child; you\'re becoming part of a community that celebrates the beauty of giving life.', '对许多女性来说，在加州成为代孕妈妈意味着加入一个温暖、互相支持的群体——这里重视善意、尊重与信任。你不仅是在帮助他人拥有孩子，更是在加入一个珍视生命与奉献的社区。') }}
            </p>
          </div>
        </div>

        <!-- Image Placeholder -->
        <div class="rounded-2xl from-[var(--yunda-petal)] to-[var(--yunda-bark)] bg-gradient-to-r p-8 shadow-lg">
          <div class="aspect-video flex items-center justify-center border-2 border-[var(--yunda-bark)] rounded-xl border-dashed bg-white">
            <div class="text-center">
              <img
                src="/images/pages/become-surrogate-california/yunda-community-event-1920.jpg"
                srcset="/images/pages/become-surrogate-california/yunda-community-event-960.jpg 960w, /images/pages/become-surrogate-california/yunda-community-event-1920.jpg 1920w"
                sizes="(min-width: 1280px) 1120px, calc(100vw - 96px)"
                :alt="tt('Yunda Surrogacy community event', 'Yunda Surrogacy 社群活动')"
                class="h-auto w-full rounded-lg object-cover"
                loading="lazy"
                decoding="async"
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Yunda Section -->
    <section class="bg-white py-20">
      <div class="container mx-auto max-w-7xl px-4">
        <div class="mb-16 text-center">
          <h2 class="mb-6 text-4xl text-[var(--yunda-bark)] font-bold md:text-5xl" >
            {{ tt('Why Become a Surrogate with Yunda Surrogacy', '为什么选择 Yunda 成为代孕妈妈') }}
          </h2>
          <p class="mx-auto max-w-4xl text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('Choosing to become a surrogate in California is a big decision — one that deserves care, trust, and the right support system. At Yunda Surrogacy, we believe every surrogate should feel respected, valued, and empowered throughout her journey.', '在加州成为代孕妈妈是一项重要决定，值得被认真对待、被信任并获得合适的支持体系。Yunda 相信每位代孕妈妈在旅程中都应被尊重、被认可并充满力量。') }}
          </p>
        </div>

        <div class="grid mb-16 gap-8 lg:grid-cols-3">
          <!-- Emotional and Financial Rewards -->
          <div class="group cursor-pointer rounded-xl bg-[var(--yunda-petal)] p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div class="mb-6 h-16 w-16 flex items-center justify-center rounded-full bg-[var(--yunda-bark)] transition-colors duration-300 group-hover:bg-[var(--primary-brown)]">
              <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <h3 class="mb-4 text-xl text-[var(--yunda-bark)] font-bold transition-colors duration-300 group-hover:text-[var(--primary-brown)]" >
              {{ tt('Emotional Rewards and Fair Surrogate Pay', '情感回报与公平补偿') }}
            </h3>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Alongside emotional fulfillment, surrogate pay in California reflects the time, risk and commitment you invest. Surrogacy changes lives — not just for the families you help but also for you as a surrogate. Many women say it\'s one of the most fulfilling things they\'ve ever done.', '除了情感满足，加州代孕补偿也体现了你投入的时间、风险与承诺。代孕会改变人生——不仅是你帮助的家庭，也包括你自己。许多女性说，这是她们做过最有意义的事情之一。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Alongside emotional fulfillment, surrogacy offers strong financial benefits. In California, surrogates receive compensation that reflects their commitment, time, and dedication.', '在情感满足之外，代孕也提供稳健的经济回报。在加州，代孕妈妈的补偿与她们的投入、时间和付出相匹配。') }}
            </p>
          </div>

          <!-- Supportive Agency -->
          <div class="group cursor-pointer rounded-xl bg-[var(--yunda-petal)] p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div class="mb-6 h-16 w-16 flex items-center justify-center rounded-full bg-[var(--yunda-bark)] transition-colors duration-300 group-hover:bg-[var(--primary-brown)]">
              <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 class="mb-4 text-xl text-[var(--yunda-bark)] font-bold transition-colors duration-300 group-hover:text-[var(--primary-brown)]" >
              {{ tt('A Supportive and Ethical Agency', '值得信赖且合规的机构') }}
            </h3>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Not every agency treats surrogates the same way. At Yunda Surrogacy, our focus is always on your well-being. We follow strict ethical standards to ensure fairness, safety, and open communication.', '并非所有机构都以同样方式对待代孕妈妈。Yunda 始终把你的福祉放在首位，并遵循严格的伦理标准，确保公平、安全与坦诚沟通。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('You\'ll never feel like "just a number." You\'ll have a dedicated coordinator who knows your name, understands your needs, and keeps in touch with you every week.', '你不会被当成“编号”。你将拥有专属协调员，了解你的需求，并每周保持联系。') }}
            </p>
          </div>

          <!-- Meaningful Journey -->
          <div class="group cursor-pointer rounded-xl bg-[var(--yunda-petal)] p-8 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
            <div class="mb-6 h-16 w-16 flex items-center justify-center rounded-full bg-[var(--yunda-bark)] transition-colors duration-300 group-hover:bg-[var(--primary-brown)]">
              <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="mb-4 text-xl text-[var(--yunda-bark)] font-bold transition-colors duration-300 group-hover:text-[var(--primary-brown)]" >
              {{ tt('A Journey Filled with Meaning', '一段充满意义的旅程') }}
            </h3>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Being a surrogate is about more than carrying a child — it\'s about carrying hope, love, and courage. Every pregnancy is a promise fulfilled for someone who has been waiting for years.', '成为代孕妈妈不仅是孕育生命，更是传递希望、爱与勇气。每一次妊娠，都是为等待多年的家庭实现承诺。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Our team takes care of every detail so you can focus on what you do best — creating life. From your first call to the moment of delivery, we guide you with compassion, honesty, and expertise.', '我们处理所有细节，让你专注于最重要的事情——孕育生命。从第一通电话到分娩那一刻，我们以关怀、真诚与专业陪伴你。') }}
            </p>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="rounded-xl bg-[var(--yunda-bark)] p-12 text-center">
          <h3 class="mb-6 text-3xl text-white font-bold" >
            {{ tt('Ready to do something extraordinary?', '准备好做一件非凡的事吗？') }}
          </h3>
          <p class="mb-8 text-lg text-white">
            {{ tt('Join Yunda Surrogacy and become a surrogate in California — where your kindness changes lives, and your courage inspires new beginnings.', '加入 Yunda，在加州成为代孕妈妈——你的善意改变生命，你的勇气开启新篇章。') }}
          </p>
          <NuxtLink
            to="/be-surrogate"
            class="rounded-lg bg-white px-12 py-4 text-xl text-[var(--yunda-bark)] font-semibold shadow-lg transition-opacity hover:opacity-90"
          >
            {{ tt('Start Your Journey', '开启旅程') }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section id="stats-section" class="bg-[var(--yunda-bark)] py-20">
      <div class="container mx-auto max-w-7xl px-4">
        <div class="mb-16 text-center">
          <h2 class="mb-6 text-4xl text-white font-bold md:text-5xl" >
            {{ tt('Why California Surrogates Choose Yunda', '为什么加州代孕妈妈选择 Yunda') }}
          </h2>
          <p class="mx-auto max-w-4xl text-xl text-white leading-relaxed opacity-90">
            {{ tt('Review the California program steps, requirements, and compensation terms before deciding whether to apply.', '决定是否申请前，先了解加州项目步骤、要求与补偿条款。') }}
          </p>
        </div>

        <div class="grid gap-8 md:grid-cols-3">
          <!-- Average Compensation -->
          <div class="rounded-xl bg-white bg-opacity-20 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-opacity-30">
            <div class="mx-auto mb-6 h-20 w-20 flex items-center justify-center rounded-full bg-white bg-opacity-20">
              <svg class="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <div class="mb-2 text-5xl text-white font-bold" >
              {{ tt('Case-specific', '按个案确定') }}
            </div>
            <h3 class="mb-2 text-xl text-white font-semibold">
              {{ tt('Compensation Terms', '补偿条款') }}
            </h3>
            <p class="text-white opacity-90">
              {{ tt('Review base compensation, benefits, reimbursements, and triggers in the written agreement', '在书面协议中确认基础补偿、福利、报销与触发条件') }}
            </p>
          </div>

          <!-- Years of Experience -->
          <div class="rounded-xl bg-white bg-opacity-20 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-opacity-30">
            <div class="mx-auto mb-6 h-20 w-20 flex items-center justify-center rounded-full bg-white bg-opacity-20">
              <svg class="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="mb-2 text-5xl text-white font-bold" >
              {{ tt('Written', '书面') }}
            </div>
            <h3 class="mb-2 text-xl text-white font-semibold">
              {{ tt('Program Scope', '项目范围') }}
            </h3>
            <p class="text-white opacity-90">
              {{ tt('Confirm which coordination, communication, and handoffs are included', '确认包含哪些协调、沟通与专业方衔接') }}
            </p>
          </div>

          <!-- Families Helped -->
          <div class="rounded-xl bg-white bg-opacity-20 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-opacity-30">
            <div class="mx-auto mb-6 h-20 w-20 flex items-center justify-center rounded-full bg-white bg-opacity-20">
              <svg class="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div class="mb-2 text-5xl text-white font-bold" >
              {{ tt('Individual', '个案') }}
            </div>
            <h3 class="mb-2 text-xl text-white font-semibold">
              {{ tt('Journey Factors', '旅程因素') }}
            </h3>
            <p class="text-white opacity-90">
              {{ tt('Screening, matching, timing, and outcomes depend on the individual case', '筛查、匹配、时间与结果取决于具体个案') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Compensation Section -->
    <section class="bg-[var(--yunda-petal)] py-20">
      <div class="container mx-auto max-w-7xl px-4">
        <div class="mb-16 text-center">
          <h2 class="mb-6 text-4xl text-[var(--yunda-bark)] font-bold md:text-5xl" >
            {{ tt('Surrogate Compensation and Benefits in California', '加州代孕补偿与福利') }}
          </h2>
          <p class="mx-auto max-w-4xl text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('Surrogate compensation in California should be reviewed as a written package of base compensation, allowances, reimbursements, and case-dependent items. Payment timing and conditions depend on the agreement and the escrow arrangements used for the case.', '加州代孕妈妈补偿应作为由基础补偿、补贴、报销和个案项目组成的书面方案审核。付款时间和条件取决于协议及个案采用的托管安排。') }}
            <br>
            {{ tt('At Yunda Surrogacy, we make sure every woman understands what her dedication and care are truly worth. California’s legal and medical environment allows us to offer compensation packages that recognize your time, effort, and heart. You can feel confident knowing your work is honored with fairness and respect from the very start.', '在 Yunda，我们确保每位女性都清楚自己的付出与关怀真正价值。加州完善的法律与医疗环境让我们能够提供认可你时间、努力与爱心的补偿方案，让你从一开始就感到公平与尊重。') }}
          </p>
        </div>

        <div class="grid mb-16 gap-12 lg:grid-cols-2">
          <!-- How Compensation Works -->
          <div class="rounded-xl bg-white p-8 shadow-lg">
            <h3 class="mb-6 text-2xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('How Surrogate Compensation and Pay Work in California', '加州代孕补偿如何发放') }}
            </h3>
            <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('In California, surrogate compensation is designed to reflect both your commitment and your comfort. Every surrogate receives a base pay plus additional allowances for health care, maternity needs, travel, and more.', '在加州，代孕补偿旨在体现你的投入并保障你的舒适度。每位代孕妈妈都有基础补偿，并包含医疗、孕期需求、出行等额外补贴。') }}
            </p>
            <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('While each journey is unique, most surrogates earn a range that reflects California\'s leadership in fair and ethical compensation. The total value typically falls within the high five figures, depending on experience, location, and personal circumstances.', '虽然每段旅程都不同，大多数代孕妈妈的补偿区间体现了加州在公平合规方面的领先地位。总补偿通常为五位数高段，取决于经验、地区和个人情况。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('When escrow is used, the written agreement and escrow provider’s process should explain how approved payments and reimbursements are documented and released. Yunda can help coordinate the related information but does not replace the escrow provider or independent legal counsel.', '如果个案使用托管，书面协议和托管机构流程应说明获批付款与报销如何记录和发放。Yunda 可以协助协调相关资料，但不替代托管机构或独立法律顾问。') }}
            </p>
          </div>

          <!-- Benefits Beyond Financial -->
          <div class="rounded-xl bg-white p-8 shadow-lg">
            <h3 class="mb-6 text-2xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('Benefits Beyond Surrogate Pay', '超越补偿的福利') }}
            </h3>
            <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('A California surrogacy plan may involve fertility, obstetric, mental-health, legal, and escrow professionals. The responsible providers explain their services, requirements, availability, and costs for the individual case.', '加州代孕计划可能涉及生殖、产科、心理健康、法律和托管专业人士。相应服务方会结合个案说明服务、要求、可用性和费用。') }}
            </p>
            <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Yunda can coordinate agreed check-ins, scheduling updates, and communication with the relevant parties. The frequency and channel of updates depend on the program scope and individual case.', 'Yunda 可以协调约定的跟进、排期更新以及与相关方的沟通。更新频率和沟通渠道取决于项目范围与个案情况。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('You\'ll also join a network of strong women across California who share the same purpose: helping families grow. Many of them stay connected long after their surrogacy experience.', '你还将加入遍布加州的代孕妈妈支持网络，大家共同的目标是帮助家庭成长。许多人在旅程结束后仍保持联系。') }}
            </p>
          </div>
        </div>

        <!-- California program context -->
        <div class="mb-16 rounded-xl bg-white p-8 shadow-lg">
          <h3 class="mb-6 text-2xl text-[var(--yunda-bark)] font-bold" >
            {{ tt('California surrogacy program context', '加州代孕项目环境') }}
          </h3>
          <div class="grid gap-8 md:grid-cols-2">
            <div>
              <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
                {{ tt('California family law includes provisions relevant to gestational surrogacy. The applicable legal process and protections depend on the agreement, the parties, and current law, so independent counsel should review the case.', '加州家庭法包含与妊娠代孕相关的规定。适用的法律流程与保护取决于协议、相关方和现行法律，应由独立律师审核个案。') }}
              </p>
              <p class="text-[var(--primary-brown)] leading-relaxed">
                {{ tt('Parentage steps may include a pre-birth order or other documents, depending on the case. Your attorney should explain the required filings, timing, and limits before any commitment.', '亲权步骤可能包括产前裁定或其他文件，具体取决于个案。你的律师应在作出承诺前解释所需申请、时间和适用边界。') }}
              </p>
            </div>
            <div>
              <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
                {{ tt('Local support, clinic access, travel, communication, and community resources can differ by location. Discuss practical needs and available resources with the program and relevant professionals.', '当地支持、诊所可达性、出行、沟通和社区资源会因地区而不同。应与项目和相关专业人士讨论实际需求与可用资源。') }}
              </p>
              <p class="text-[var(--primary-brown)] leading-relaxed">
                {{ tt('Medical, mental-health, legal, and payment resources should be assessed for the individual case. The program can help coordinate questions and handoffs without predicting a medical, legal, pregnancy, or payment outcome.', '医疗、心理健康、法律和付款资源都应结合个案评估。项目可以协助整理问题和衔接专业方，但不能预判医疗、法律、妊娠或付款结果。') }}
              </p>
            </div>
          </div>
        </div>

        <!-- Compensation Image Placeholder -->
        <div class="rounded-2xl from-[var(--yunda-petal)] to-[var(--yunda-bark)] bg-gradient-to-r p-8 shadow-lg">
          <div class="aspect-video flex items-center justify-center border-2 border-[var(--yunda-bark)] rounded-xl border-dashed bg-white">
            <div class="text-center">
              <img src="/images/pages/become-surrogate-california/community-1.jpg" :alt="tt('Surrogacy community conference in California', '加州代孕社区会议现场')">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Requirements Section -->
    <section id="requirements" class="bg-white py-20">
      <div class="container mx-auto max-w-7xl px-4">
        <div class="mb-16 text-center">
          <h2 class="mb-6 text-4xl text-[var(--yunda-bark)] font-bold md:text-5xl" >
            {{ tt('Surrogate Requirements: Who Qualifies to Become a Surrogate in California', '代孕要求：谁符合在加州成为代孕妈妈的条件') }}
          </h2>
          <p class="mx-auto max-w-4xl text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('Becoming a surrogate in California is a special calling — one that takes love, strength, and a deep sense of purpose. California welcomes women who want to help others grow their families while building something meaningful for themselves.', '在加州成为代孕妈妈是一种特别的召唤，需要爱、力量与明确的目标感。加州欢迎那些希望帮助他人家庭成长、同时为自己创造意义的女性。') }}
          </p>
          <p class="mx-auto max-w-4xl text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('We welcome surrogates from across Southern California and Northern California, including Los Angeles, Orange County, and surrounding areas. If you are searching for a “surrogate mother near me in California” opportunity, share your location and current availability so the team can review whether the program currently serves your area. Location alone does not determine eligibility, intended-parent fit, or timing, and an inquiry does not guarantee a nearby candidate, a match, pregnancy, or a legal or medical outcome.', '我们欢迎来自南加州与北加州的代孕妈妈，包括洛杉矶、橙县及周边地区。如果你正在寻找“加州附近成为代孕妈妈”的机会，可以提供所在地区和当前时间安排，让团队了解项目目前是否覆盖你的地区。地区本身不能决定资格、意向父母匹配或时间安排，提交咨询也不代表一定有附近候选人、匹配、妊娠或法律、医疗结果。') }}
          </p>
        </div>

        <div class="grid mb-16 gap-8 lg:grid-cols-3">
          <!-- Basic Qualifications -->
          <div class="rounded-xl bg-[var(--yunda-petal)] p-8 shadow-lg">
            <h3 class="mb-6 text-xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('Basic Qualifications for Surrogates in California', '加州代孕妈妈基础条件') }}
            </h3>
            <ul class="text-[var(--primary-brown)] space-y-4">
              <li class="flex items-start">
                <span class="mr-3 mt-1 text-[var(--yunda-bark)]">✓</span>
                <span>{{ tt('Meets the program and clinic age criteria for the case', '符合项目与诊所针对个案设定的年龄条件') }}</span>
              </li>
              <li class="flex items-start">
                <span class="mr-3 mt-1 text-[var(--yunda-bark)]">✓</span>
                <span>{{ tt('U.S. citizens or permanent residents', '美国公民或永久居民') }}</span>
              </li>
              <li class="flex items-start">
                <span class="mr-3 mt-1 text-[var(--yunda-bark)]">✓</span>
                <span>{{ tt('Have given birth to at least one healthy, full-term baby', '至少有一次健康足月分娩经历') }}</span>
              </li>
              <li class="flex items-start">
                <span class="mr-3 mt-1 text-[var(--yunda-bark)]">✓</span>
                <span>{{ tt('Living a healthy lifestyle — no smoking, no drug use', '健康生活方式——不吸烟、不使用毒品') }}</span>
              </li>
              <li class="flex items-start">
                <span class="mr-3 mt-1 text-[var(--yunda-bark)]">✓</span>
                <span>{{ tt('Free from major medical or psychological conditions', '无重大身心健康问题') }}</span>
              </li>
              <li class="flex items-start">
                <span class="mr-3 mt-1 text-[var(--yunda-bark)]">✓</span>
                <span>{{ tt('Supported by family or a stable home environment', '家庭支持或稳定的居住环境') }}</span>
              </li>
            </ul>
          </div>

          <!-- Health and Emotional Screening -->
          <div class="rounded-xl bg-[var(--yunda-petal)] p-8 shadow-lg">
            <h3 class="mb-6 text-xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('Health and Emotional Screening', '健康与心理筛查') }}
            </h3>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('The clinic and other qualified professionals determine which health evaluations are required before a journey begins. These may include physical exams, OB/GYN records review, and additional tests based on the case.', '诊所和其他合格专业人士会确定旅程开始前需要哪些健康评估，可能包括体检、产科记录审核和根据个案安排的额外检查。') }}
            </p>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Emotional-readiness discussions may be part of the program or clinic review. Ask which qualified professional conducts the discussion, what it covers, and how related information is used.', '心理准备沟通可能属于项目或诊所审核的一部分。应询问由哪位合格专业人士进行、涵盖哪些内容，以及相关资料如何使用。') }}
            </p>
          </div>

          <!-- Legal and Financial Security -->
          <div class="rounded-xl bg-[var(--yunda-petal)] p-8 shadow-lg">
            <h3 class="mb-6 text-xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('Legal and Financial Security for California Surrogates', '加州代孕妈妈的法律与财务保障') }}
            </h3>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('A California surrogacy agreement should set out the parties’ responsibilities, payment terms, reimbursements, and other case-specific conditions. Independent legal counsel should review the agreement and explain the available protections and limits.', '加州代孕协议应载明相关方责任、付款条款、报销及其他个案条件。独立法律顾问应审核协议，并解释适用的保护与边界。') }}
            </p>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Before you start your journey, ask how independent legal representation is arranged, who pays the legal fee, and which agreement terms your attorney will review. Your attorney should explain your rights and obligations.', '开始旅程前，应确认独立法律代表如何安排、律师费用由谁承担，以及律师会审核哪些协议条款。律师应解释你的权利与义务。') }}
            </p>
          </div>
        </div>

        <!-- Program and professional review -->
        <div class="border-2 border-[var(--yunda-bark)] rounded-xl bg-white p-8 shadow-lg">
          <h3 class="mb-6 text-2xl text-[var(--yunda-bark)] font-bold" >
            {{ tt('Why California Surrogates Stand Out', '加州代孕妈妈为何与众不同') }}
          </h3>
          <div class="grid gap-8 md:grid-cols-2">
            <div>
              <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
                {{ tt('California surrogates are known for their compassion, strength, and professionalism. Many women here have been through the process more than once — not for money, but because they loved helping others so much the first time.', '加州代孕妈妈以善良、坚韧与专业著称。许多女性会多次参与，不是为了金钱，而是因为第一次帮助他人的体验太美好。') }}
              </p>
            </div>
            <div>
              <p class="text-[var(--primary-brown)] leading-relaxed">
                {{ tt('The state\'s surrogacy community is also incredibly connected. You\'ll find online and local support groups where women share experiences, celebrate milestones, and help new surrogates feel welcome.', '加州的代孕社区联系紧密。你会找到线上与线下的支持小组，大家分享经验、庆祝里程碑，并帮助新代孕妈妈融入。') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Support System Section -->
    <section class="bg-[var(--yunda-petal)] py-20">
      <div class="container mx-auto max-w-7xl px-4">
        <div class="mb-16 text-center">
          <h2 class="mb-6 text-4xl text-[var(--yunda-bark)] font-bold md:text-5xl" >
            {{ tt('Your Support System: Legal, Medical, and Emotional Care', '你的支持系统：法律、医疗与情感关怀') }}
          </h2>
          <p class="mx-auto max-w-4xl text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('When you become a surrogate in California, you deserve to feel safe, supported, and valued at every step. Yunda Surrogacy was built around one simple promise — to take care of our surrogates like family.', '在加州成为代孕妈妈，你理应在每一步都感到安全、被支持、被珍视。Yunda 的核心承诺很简单——像家人一样照顾每位代孕妈妈。') }}
          </p>
        </div>

        <div class="grid mb-16 gap-8 lg:grid-cols-3">
          <!-- Legal Protection -->
          <div class="rounded-xl bg-white p-8 shadow-lg transition-shadow hover:shadow-xl">
            <div class="mb-6 h-16 w-16 flex items-center justify-center rounded-full bg-[var(--yunda-bark)]">
              <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 class="mb-4 text-xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('Legal Protection You Can Count On in California', '加州可靠的法律保障') }}
            </h3>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('California law includes a framework for gestational surrogacy. Each surrogate should have independent legal counsel to review the agreement, explain rights and obligations, and clarify who pays legal fees under the case terms.', '加州法律包含妊娠代孕相关框架。每位代孕妈妈都应由独立法律顾问审核协议、解释权利义务，并根据个案条款确认法律费用由谁承担。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('California\'s surrogacy laws allow for pre-birth orders, meaning legal parentage is established before the baby is born. This gives both you and the intended parents full clarity and protection.', '加州允许产前亲权裁定，这意味着宝宝出生前法律亲权已确定，让你和意向父母都清晰安心。') }}
            </p>
          </div>

          <!-- Medical Care -->
          <div class="rounded-xl bg-white p-8 shadow-lg transition-shadow hover:shadow-xl">
            <div class="mb-6 h-16 w-16 flex items-center justify-center rounded-full bg-[var(--yunda-bark)]">
              <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="mb-4 text-xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('Medical care from the responsible clinic and providers', '由相应诊所与专业方提供医疗照护') }}
            </h3>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('California has some of the world\'s most advanced fertility and maternity care. As a gestational surrogate, you\'ll receive personalized medical attention from top fertility doctors and OB/GYNs.', '加州拥有全球领先的生殖与产科医疗资源。作为妊娠代孕妈妈，你将获得顶级生殖医生与产科医生的个性化照护。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Every medical appointment, procedure, and test is carefully coordinated by your case manager, so you never have to navigate it alone.', '每一次就诊、检查与流程都会由专属协调员精心安排，你无需独自应对。') }}
            </p>
          </div>

          <!-- Emotional Care -->
          <div class="rounded-xl bg-white p-8 shadow-lg transition-shadow hover:shadow-xl">
            <div class="mb-6 h-16 w-16 flex items-center justify-center rounded-full bg-[var(--yunda-bark)]">
              <svg class="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 class="mb-4 text-xl text-[var(--yunda-bark)] font-bold" >
              {{ tt('Emotional Care and Community Connection', '情感关怀与社群连接') }}
            </h3>
            <p class="mb-4 text-[var(--primary-brown)] leading-relaxed">
              {{ tt('The surrogacy journey is emotional — filled with joy, hope, and sometimes a few nerves. That\'s why emotional support is just as important as medical care.', '代孕旅程充满情感——有喜悦、有希望，也难免紧张。这就是为什么情感支持与医疗照护同样重要。') }}
            </p>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Emotional-support resources and peer programs depend on the program and individual case. Ask which providers are available, when support begins, and how to contact them.', '情感支持资源和同伴项目取决于项目与个案。应询问有哪些服务方、何时开始以及如何联系。') }}
            </p>
          </div>
        </div>

        <!-- The Yunda Difference -->
        <div class="mb-16 border-2 border-[var(--yunda-bark)] rounded-xl bg-white p-8 shadow-lg">
          <h3 class="mb-6 text-2xl text-[var(--yunda-bark)] font-bold" >
            {{ tt('The Yunda Difference', 'Yunda 的不同之处') }}
          </h3>
          <div class="grid gap-8 md:grid-cols-2">
            <div>
              <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
                {{ tt('At Yunda Surrogacy, we combine California\'s strong legal foundation with our own personal approach. We listen. We care. We stay by your side from the first call to the last hug. Our mission is to make sure every surrogate feels protected, appreciated, and proud of her journey.', '在 Yunda，我们将加州坚实的法律基础与贴心服务结合。我们倾听、关心，并从第一通电话到最后的拥抱全程陪伴。我们的使命是让每位代孕妈妈都感到被保护、被肯定并为旅程自豪。') }}
              </p>
              <p class="text-[var(--primary-brown)] leading-relaxed">
                {{ tt('Surrogacy in California works so well because it\'s built on trust — between the surrogate, the agency, the medical team, and the intended parents. Yunda Surrogacy keeps that trust strong by offering clear communication, transparent compensation, and heartfelt gratitude for everything you do.', '加州代孕之所以顺利，是因为建立在代孕妈妈、机构、医疗团队与意向父母之间的信任之上。Yunda 通过清晰沟通、透明补偿以及真诚感谢来维系这份信任。') }}
              </p>
            </div>
            <div>
              <p class="mb-6 text-[var(--primary-brown)] leading-relaxed">
                {{ tt('Becoming a surrogate in California isn\'t just about helping others — it\'s about being part of something bigger, something beautiful. With Yunda Surrogacy, you\'ll always have a strong support system, every step of the way.', '在加州成为代孕妈妈不仅是帮助他人，更是参与一件更伟大、更美好的事情。有 Yunda 陪伴，你在每一步都拥有强大的支持系统。') }}
              </p>
              <div class="rounded-lg bg-[var(--yunda-petal)] p-6">
                <h4 class="mb-3 text-lg text-[var(--yunda-bark)] font-semibold">
                  {{ tt('Our Promise to You:', '我们的承诺：') }}
                </h4>
                <ul class="text-[var(--primary-brown)] space-y-2">
                  <li class="flex items-center">
                    <span class="mr-2 text-[var(--yunda-bark)]">✓</span>
                    <span>{{ tt('Personalized care and attention', '个性化关怀与关注') }}</span>
                  </li>
                  <li class="flex items-center">
                    <span class="mr-2 text-[var(--yunda-bark)]">✓</span>
                    <span>{{ tt('Agreed communication channels and update schedule', '约定的沟通渠道与更新频率') }}</span>
                  </li>
                  <li class="flex items-center">
                    <span class="mr-2 text-[var(--yunda-bark)]">✓</span>
                    <span>{{ tt('Transparent and fair compensation', '透明且公平的补偿') }}</span>
                  </li>
                  <li class="flex items-center">
                    <span class="mr-2 text-[var(--yunda-bark)]">✓</span>
                    <span>{{ tt('Independent legal review and case-specific terms', '独立法律审阅与个案条款') }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Support System Image Placeholder -->
        <div class="rounded-2xl from-[var(--yunda-petal)] to-[var(--yunda-bark)] bg-gradient-to-r p-8 shadow-lg">
          <div class="aspect-video flex items-center justify-center border-2 border-[var(--yunda-bark)] rounded-xl border-dashed bg-white">
            <div class="text-center">
              <img src="/images/pages/become-surrogate-california/community-2.jpg" :alt="tt('Surrogacy organizations at a California community event', '加州代孕社区活动中的相关机构')" class="h-full w-full object-cover">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Coverage Section -->
    <section class="bg-white py-20">
      <div class="container mx-auto max-w-6xl px-4">
        <div class="mb-10 text-center">
          <p class="coverage-badge">
            {{ tt('California coverage', '加州覆盖范围') }}
          </p>
          <h2 class="text-4xl text-[var(--yunda-bark)] font-bold md:text-5xl" >
            {{ tt('Where in California You Can Be a Surrogate', '在加州哪些地区可以成为代孕妈妈') }}
          </h2>
        </div>
        <div class="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div class="rounded-3xl bg-[var(--yunda-petal)] p-10 shadow-lg">
            <p class="mb-6 text-lg text-[var(--primary-brown)] leading-relaxed">
              {{ tt('Yunda works with surrogates across Southern California and Northern California. Many of our surrogates live in Los Angeles, Orange County, Inland Empire, San Diego, Sacramento, San Jose and nearby cities.', 'Yunda 在南加州和北加州均招募代孕妈妈。我们的代孕妈妈分布在洛杉矶、橙县、内陆帝国、圣迭戈、萨克拉门托、圣何塞及周边城市。') }}
            </p>
            <p class="text-lg text-[var(--primary-brown)] leading-relaxed">
              {{ tt('You don’t need to live next to a fertility clinic. As long as you live in California and can travel for key appointments, our team will coordinate local monitoring, travel arrangements and reimbursements.', '你无需居住在生殖诊所附近。只要在加州并可配合关键就诊出行，我们会协调本地监测、出行安排与费用报销。') }}
            </p>
          </div>
          <div class="coverage-card">
            <div class="coverage-header">
              <span class="coverage-header__icon">
                CA
              </span>
              <span class="text-lg tracking-wide uppercase">{{ tt('Interactive coverage map', '互动覆盖地图') }}</span>
            </div>
            <div class="mb-6 flex flex-wrap gap-3">
              <button
                v-for="city in coverageCities"
                :key="city.id"
                type="button"
                class="coverage-chip"
                :class="{ 'coverage-chip--active': activeCity?.id === city.id }"
                @mouseenter="setActiveCity(city)"
                @focus="setActiveCity(city)"
              >
                {{ city.name }}
              </button>
            </div>
            <div class="relative overflow-hidden rounded-2xl bg-[var(--yunda-petal)] p-8">
              <svg
                class="h-56 w-full text-[var(--yunda-bark)] opacity-70"
                viewBox="0 0 200 220"
                fill="none"
                stroke="currentColor"
              >
                <path d="M50 25l90 20-10 35 20 80-40 30-30-10-25 15-30-40 10-60-20-40z" stroke-width="3" />
                <g v-for="city in coverageCities" :key="`dot-${city.id}`">
                  <circle
                    :cx="city.cx"
                    :cy="city.cy"
                    r="6"
                    class="map-dot"
                    :class="{ 'map-dot--active': activeCity?.id === city.id }"
                    tabindex="0"
                    @mouseenter="setActiveCity(city)"
                    @focus="setActiveCity(city)"
                  />
                </g>
              </svg>
              <div class="map-tooltip">
                <p class="map-tooltip__label">
                  {{ tt('Now highlighting', '当前显示') }}
                </p>
                <p class="text-2xl text-[var(--yunda-bark)] font-semibold" >
                  {{ activeCity?.name }}
                </p>
                <p class="text-sm text-[var(--primary-brown)]">
                  {{ activeCity?.area }}
                </p>
              </div>
            </div>
            <p class="coverage-note">
              {{ tt('Hover or tap on a city to see coverage details', '悬停或点击城市查看覆盖详情') }}
            </p>
          </div>
        </div>
      </div>
    </section>
    <!-- FAQ Section -->
    <section class="bg-white py-20">
      <div class="container mx-auto max-w-6xl px-4">
        <div class="mb-16 text-center">
          <h2 class="mb-6 text-4xl text-[var(--yunda-bark)] font-bold md:text-5xl" >
            {{ tt('Surrogacy FAQs (Frequently Asked Questions)', '代孕常见问题（FAQ）') }}
          </h2>
        </div>

        <div class="space-y-6">
          <div
            v-for="(faq, index) in faqs"
            :key="index"
            class="overflow-hidden rounded-xl bg-[var(--yunda-petal)] shadow-lg"
          >
            <button
              class="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-[var(--yunda-bark)] hover:bg-opacity-20"
              @click="toggleFaq(index)"
            >
              <h3 class="pr-4 text-xl text-[var(--yunda-bark)] font-semibold">
                {{ faq.question }}
              </h3>
              <div class="flex-shrink-0">
                <svg
                  class="h-6 w-6 text-[var(--yunda-bark)] transition-transform duration-300" :class="[
                    expandedFaqs.includes(index) ? 'rotate-180' : '',
                  ]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            <div
              class="overflow-hidden transition-all duration-300" :class="[
                expandedFaqs.includes(index) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
              ]"
            >
              <div class="px-6 pb-6">
                <p class="text-[var(--primary-brown)] leading-relaxed">
                  {{ faq.answer }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section class="bg-[var(--yunda-petal)] py-20">
      <div class="container mx-auto max-w-7xl px-4">
        <div class="mb-10 text-center">
          <h2 class="text-3xl text-[var(--yunda-bark)] font-bold md:text-4xl" >
            {{ tt('How to Apply to Become a Surrogate in California', '如何在加州申请成为代孕妈妈') }}
          </h2>
          <p class="mt-4 text-lg text-[var(--primary-brown)] leading-relaxed">
            {{ tt('These five steps outline a typical path from application to embryo transfer. Requirements, approvals, timing, and available coordination vary by case.', '以下五步概述从申请到胚胎移植的常见路径。要求、审核、时间和协调内容会因个案而不同。') }}
          </p>
        </div>

        <div class="grid mb-16 gap-8 md:grid-cols-2">
          <div
            v-for="(step, index) in applicationSteps"
            :key="`${index}-${step.title}`"
            class="steps-card"
          >
            <div class="steps-card__indicator" />
            <div class="steps-card__meta">
              <span class="steps-card__badge">
                {{ tt('Step', '步骤') }} {{ index + 1 }}
              </span>
            </div>
            <h3 class="mb-3 text-2xl text-[var(--yunda-bark)] font-semibold" >
              {{ step.title }}
            </h3>
            <p class="text-[var(--primary-brown)] leading-relaxed">
              {{ step.description }}
            </p>
          </div>
        </div>

        <!-- Final Message -->
        <div class="rounded-xl bg-[var(--yunda-bark)] p-12 text-center">
          <h3 class="mb-6 text-3xl text-white font-bold" >
            {{ tt('Review the California Surrogacy Program', '了解加州代孕项目') }}
          </h3>
          <p class="mb-8 text-lg text-white leading-relaxed">
            {{ tt('Every life-changing story begins with one decision — to act with courage and compassion. By choosing to become a surrogate in California, you open the door to hope for another family while creating a new chapter for yourself.', '每个改变人生的故事都源于一个决定——以勇气与善意行动。选择在加州成为代孕妈妈，你为另一个家庭打开希望之门，也为自己开启新的篇章。') }}
          </p>
          <p class="mb-8 text-lg text-white leading-relaxed">
            {{ tt('Yunda Surrogacy provides education, communication, coordination, and case-management support. Independent attorneys, clinics, mental-health professionals, insurance professionals, and escrow providers confirm decisions within their own fields.', 'Yunda Surrogacy 提供教育、沟通、协调与个案管理支持。独立律师、诊所、心理健康专业人士、保险专业人士和托管机构分别确认其专业领域内的决定。') }}
          </p>
          <p class="mb-8 text-lg text-white leading-relaxed">
            {{ tt('If your heart tells you this is your time, don\'t wait. 💬 Apply today, and let\'s start this journey together. Because every miracle starts with one brave woman — and that woman could be you.', '如果你的内心告诉你现在就是时候，就别再等待。💬 现在申请，让我们一起开始这段旅程。每一个奇迹都始于一位勇敢的女性——而那个人可能就是你。') }}
          </p>
          <NuxtLink
            to="/be-surrogate"
            class="rounded-lg bg-white px-12 py-4 text-xl text-[var(--yunda-bark)] font-semibold shadow-lg transition-opacity hover:opacity-90"
          >
            {{ tt('Apply Today', '立即申请') }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<style scoped>
/* 平滑滾動效果 */
html {
  scroll-behavior: smooth;
}

/* 自定義滾動條 */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--yunda-petal);
}

::-webkit-scrollbar-thumb {
  background: var(--yunda-bark);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--primary-brown);
}

/* 懸停效果 */
.hover\:shadow-xl:hover {
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

/* 過渡動畫 */
.transition-shadow {
  transition: box-shadow 0.3s ease;
}

.transition-transform {
  transition: transform 0.3s ease;
}

.transition-colors {
  transition:
    color 0.3s ease,
    background-color 0.3s ease;
}

/* FAQ 動畫 */
.transition-all {
  transition: all 0.3s ease;
}

.coverage-chip {
  border: 1px solid rgba(169, 166, 125, 0.4);
  color: var(--primary-brown);
  border-radius: 9999px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  background: rgba(255, 255, 255, 0.8);
  transition: all 0.2s ease;
}

.coverage-chip--active {
  background: var(--yunda-bark);
  color: #fff;
  border-color: transparent;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
}

.map-dot {
  fill: rgba(169, 166, 125, 0.4);
  transition:
    transform 0.2s ease,
    fill 0.2s ease;
}

.map-dot--active {
  fill: var(--yunda-bark);
  transform: scale(1.2);
}

.map-tooltip {
  position: absolute;
  left: 50%;
  bottom: 1.5rem;
  transform: translateX(-50%);
  background: white;
  border-radius: 1rem;
  padding: 0.75rem 1.5rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.coverage-badge {
  display: inline-flex;
  align-items: center;
  margin: 0 auto 0.75rem;
  padding: 0.25rem 1rem;
  border-radius: 9999px;
  background-color: var(--yunda-petal);
  color: var(--yunda-bark);
  font-size: 0.875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.coverage-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  color: var(--yunda-bark);
}

.coverage-header__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--yunda-bark);
  border-radius: 9999px;
  font-weight: 600;
}

.map-tooltip__label {
  color: var(--yunda-bark);
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.coverage-note {
  color: var(--primary-brown);
  text-align: center;
  font-size: 0.875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.coverage-card {
  border: 1px solid var(--yunda-petal);
  background: #fff;
  padding: 2.5rem;
  border-radius: 1.5rem;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -4px rgba(0, 0, 0, 0.1);
}

.steps-card {
  position: relative;
  overflow: hidden;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.9);
  padding: 2rem;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -4px rgba(0, 0, 0, 0.1);
}

.steps-card__indicator {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 0.375rem;
  background: var(--yunda-bark);
}

.steps-card__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  color: var(--yunda-bark);
  font-size: 0.875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.steps-card__badge {
  border: 1px solid var(--yunda-bark);
  border-radius: 9999px;
  padding: 0.25rem 0.75rem;
  font-weight: 600;
}

/* 背景圖案動畫 */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.absolute.top-20.left-10 {
  animation: float 6s ease-in-out infinite;
}

.absolute.top-40.right-20 {
  animation: float 8s ease-in-out infinite;
}

.absolute.bottom-20.left-1\/4 {
  animation: float 7s ease-in-out infinite;
}
</style>

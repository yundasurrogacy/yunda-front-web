<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import DisclosureGroup from '@/components/base/DisclosureGroup.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

/**
 * 改版说明与素材：`修改/2026-06-05-2/Screening页面改版/`
 * 细节调整：`修改/2026-06-11/Screening页面细节调整.docx`
 * 静态文件：`public/images/pages/screening/`
 */
/** 仅第一屏人物图为实拍素材；screen-05~07 为配色/排版稿，非页面插图 */
const PAGE_ASSETS = {
  hero: '/images/pages/screening/hero.jpg',
} as const

interface AfterApplyCard {
  num: string
  title: string
  paragraphs: string[]
  bulletsLabel?: string
  bullets?: string[]
}

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const translations = {
  en: {
    seoTitle: 'Surrogate Screening Process After You Apply | Yunda Surrogacy',
    seoDescription:
      'Learn what happens after you apply to become a surrogate: medical screening, psychological evaluation, background check, and clinic clearance.',
    heroTitle: 'Surrogate Screening Process: What Happens After You Apply',
    heroSubtitle:
      'Learn what to expect after your surrogate application, including medical screening, psychological evaluation, background check, and clinic clearance, with guidance designed to protect your health and confidence.',
    onPageTitle: 'On this page, you’ll learn:',
    onPageItems: [
      'what happens after you apply to become a surrogate',
      'what the surrogate screening process includes',
      'how medical screening and psychological evaluation work',
      'why background checks and clinic clearance matter',
    ],
    heroSteps: [
      { num: '01', label: 'Application Review' },
      { num: '02', label: 'Medical Screening' },
      { num: '03', label: 'Psychological Evaluation' },
    ],
    primaryCta: 'Surrogate Application',
    secondaryCta: 'View Process Steps',
    afterApplyTitle: 'What Happens After You Apply to Become a Surrogate?',
    afterApplySections: [
      {
        num: '01',
        title: 'We Review Your Application First',
        paragraphs: [
          'After you apply to become a surrogate, our team starts by reviewing the information you shared. We look at your pregnancy history, general health background, lifestyle, and basic surrogate criteria.',
          'This first step helps us understand whether you may be ready to continue into the surrogate screening process.',
        ],
        bulletsLabel: 'We may review:',
        bullets: [
          'Previous pregnancy and delivery history',
          'General health information',
          'Lifestyle and support system',
          'Any details that need clarification',
        ],
      },
      {
        num: '02',
        title: 'Screening Helps Protect Your Health and Readiness',
        paragraphs: [
          'Surrogate screening is not meant to feel intimidating. It is a careful review that helps make sure surrogacy is safe and appropriate for you before moving forward.',
          'After the first review, the next steps may include surrogate medical screening, psychological evaluation, and a background check.',
        ],
        bulletsLabel: 'These steps help confirm:',
        bullets: [
          'Your body may be ready for a surrogate pregnancy',
          'You understand the emotional side of the journey',
          'You have the support needed to move forward',
          'The process is safe and transparent for everyone',
        ],
      },
      {
        num: '03',
        title: 'We Help You Move Toward Clinic Clearance',
        paragraphs: [
          'Once the screening steps are completed, a fertility clinic reviews your medical information and decides.',
          'Sometimes, the clinic may ask for additional records or follow-up testing. Yunda Surrogacy helps you understand what is needed and how to prepare.',
        ],
      },
      {
        num: '04',
        title: 'Psychological Evaluation and Emotional Readiness',
        paragraphs: [
          'A licensed mental health professional may talk with you about your motivation, family support, boundaries, communication style, and comfort with the journey.',
        ],
      },
      {
        num: '05',
        title: 'Background Check and Clinic Clearance',
        paragraphs: [
          'A background check supports a safe and responsible journey, Clinic clearance comes from the fertility clinic after reviewing medical records, exams, lab results, and follow-up details.',
        ],
      },
    ] as AfterApplyCard[],
    protectEyebrow: 'Designed to Protect You',
    protectTitle: 'A Careful Screening Process',
    protectBody:
      'Screening is not about judging you or making the process feel stressful. It is a careful review designed to help protect your health, your time, and your emotional well-being.',
    protectListTitle: 'What we look at',
    protectList: [
      'Your health and pregnancy history',
      'Your emotional readiness',
      'Your support system',
      'Your comfort with the journey',
      'Any questions or concerns you may have',
    ],
    medicalEyebrow: 'Medical Screening',
    medicalTitle: 'We Review Your Health and Pregnancy History',
    medicalBody:
      'The fertility clinic may review your previous pregnancy records, delivery history, general health background, and any medical details before clinic clearance.',
    medicalList: [
      'OB/GYN records',
      'Uterus and reproductive health review',
      'Bloodwork and infectious disease testing',
      'Medication or hormone readiness review',
      'Additional records if something needs clarification',
    ],
    testingEyebrow: 'Request Testing',
    testingTitle: 'The Fertility Clinic May Request Exams or Lab Work',
    testingBody:
      'Surrogate medical screening usually includes a closer review by a fertility clinic. The clinic may ask for lab work, a physical exam, or other testing based on your medical history.',
    testingListTitle: 'Screening may include:',
    testingList: [
      'Bloodwork and infectious disease testing',
      'A physical exam',
      'A review of your uterus and reproductive health',
      'Medication or hormone readiness review',
      'Additional records if something needs clarification',
    ],
    helpEyebrow: 'Help Each Step',
    helpTitle: 'We Help You Understand Each Step',
    helpBody:
      'We know medical screening can feel unfamiliar. Our role is to help you understand what the clinic needs, why it matters, and how to prepare.',
    helpListTitle: 'We will help you:',
    helpList: [
      'Know what documents may be needed',
      'Prepare for clinic requests',
      'Understand follow-up steps',
      'Communicate clearly with the care team',
      'Feel supported before clinic clearance',
    ],
    faqTitle: 'Frequently Asked Questions',
    faqItems: [
      {
        q: 'What happens after I apply to become a surrogate?',
        a: 'After you apply, we review your basic information, pregnancy history, and health background. If you may be a good fit, we guide you into the next steps of the surrogate screening process.',
      },
      {
        q: 'What is included in the surrogate screening process?',
        a: 'The surrogate screening process may include application review, medical screening, psychological evaluation, background check, and clinic clearance before you move forward.',
      },
      {
        q: 'What does surrogate medical screening include?',
        a: 'Surrogate medical screening may include medical record review, lab work, physical exam, and reproductive health checks. The fertility clinic uses this information to decide whether moving forward is medically appropriate.',
      },
      {
        q: 'What medical tests does a surrogate need to pass?',
        a: 'The fertility clinic sets the exact list. ASRM’s 2022 recommendations for gestational carriers include a complete medical evaluation and physical exam; testing of the carrier and her partner for HIV, hepatitis B and C, syphilis, gonorrhea, and chlamydia before embryo transfer; blood type and Rh factor; varicella and rubella immunity; a urine drug screen; cervical cancer screening; and an evaluation of the uterine cavity, such as a saline-infusion sonogram. A psychological evaluation is recommended as well. Passing these tests means the clinic can proceed under its protocol; it does not guarantee a pregnancy.',
      },
      {
        q: 'Do surrogates need a psychological evaluation?',
        a: 'Yes. A psychological evaluation helps confirm that you understand the emotional side of surrogacy and feel prepared for the journey.',
      },
      {
        q: 'Why is a background check required for surrogacy?',
        a: 'A background check helps create a safe and transparent process for you, the intended parents, and the professional team. It is a normal part of responsible surrogacy screening.',
      },
      {
        q: 'What is clinic clearance for surrogacy?',
        a: 'Clinic clearance means the fertility clinic has reviewed your medical information and feels comfortable moving forward from a medical perspective.',
      },
      {
        q: 'What if the clinic asks for more records or follow-up testing?',
        a: 'Follow-up requests are common and do not always mean something is wrong. Yunda Surrogacy helps you understand what is needed and how to prepare.',
      },
      {
        q: 'How long does the surrogate screening process take?',
        a: 'The timeline can vary based on your medical records, clinic requirements, appointments, and follow-up needs. Our team helps keep the process clear and organized.',
      },
    ],
    faqSourceIntro: 'Medical testing source:',
    faqSourceLabel: 'ASRM, Recommendations for practices using gestational carriers (2022)',
  },
  zh: {
    seoTitle: '代孕筛查流程：申请之后会发生什么 | 孕达代孕',
    seoDescription:
      '了解申请成为代孕妈妈后的流程，包括医学筛查、心理评估、背景调查与诊所放行，全程以保护你的健康与信心为设计导向。',
    heroTitle: '代孕筛查流程：申请之后会发生什么',
    heroSubtitle:
      '了解申请成为代孕妈妈后的安排，包括医学筛查、心理评估、背景调查与诊所放行，全程以保护你的健康与信心为设计导向。',
    onPageTitle: '本页你将了解：',
    onPageItems: [
      '申请成为代孕妈妈之后会发生什么',
      '代孕筛查流程通常包含哪些内容',
      '医学筛查与心理评估如何推进',
      '背景调查与诊所放行为何重要',
    ],
    heroSteps: [
      { num: '01', label: '申请审核' },
      { num: '02', label: '医学筛查' },
      { num: '03', label: '心理评估' },
    ],
    primaryCta: '代孕申请',
    secondaryCta: '查看流程步骤',
    afterApplyTitle: '申请成为代孕妈妈之后会发生什么？',
    afterApplySections: [
      {
        num: '01',
        title: '我们先审核你的申请',
        paragraphs: [
          '在你提交代孕申请后，团队会先审阅你提供的信息，包括妊娠史、整体健康状况、生活方式以及基础代孕条件。',
          '这一步帮助我们判断你是否适合进入正式筛查流程。',
        ],
        bulletsLabel: '我们可能会审阅：',
        bullets: [
          '既往妊娠与分娩记录',
          '整体健康信息',
          '生活方式与支持系统',
          '需要进一步说明的细节',
        ],
      },
      {
        num: '02',
        title: '筛查旨在保护你的健康与准备度',
        paragraphs: [
          '代孕筛查并非为了让你感到压力，而是一次审慎评估，确保在继续推进前，代孕对你而言是安全且合适的。',
          '初审之后，可能包括医学筛查、心理评估与背景调查。',
        ],
        bulletsLabel: '这些步骤有助于确认：',
        bullets: [
          '身体可能适合承担代孕妊娠',
          '你理解旅程中的情感层面',
          '你具备继续推进所需的支持',
          '流程对你与相关各方都安全透明',
        ],
      },
      {
        num: '03',
        title: '我们协助你走向诊所放行',
        paragraphs: [
          '完成各项筛查后，生殖诊所会审阅你的医学资料并作出判断。',
          '有时诊所会要求补充病历或随访检查，Yunda Surrogacy 会说明所需内容并协助你做好准备。',
        ],
      },
      {
        num: '04',
        title: '心理评估与情感准备',
        paragraphs: [
          '持证心理健康专业人士可能会与你讨论动机、家庭支持、边界、沟通方式，以及对整个旅程的舒适度。',
        ],
      },
      {
        num: '05',
        title: '背景调查与诊所放行',
        paragraphs: [
          '背景调查有助于营造安全、负责任的旅程环境。诊所放行则来自生殖诊所在审阅病历、体检、化验与随访结果后的医学确认。',
        ],
      },
    ] as AfterApplyCard[],
    protectEyebrow: '为你而设',
    protectTitle: '审慎的筛查流程',
    protectBody:
      '筛查不是为了评判你，也不是为了让流程变得紧张。它是一次审慎评估，旨在保护你的健康、时间与情绪安定。',
    protectListTitle: '我们会关注',
    protectList: [
      '你的健康与妊娠史',
      '你的情感准备度',
      '你的支持系统',
      '你对旅程的舒适度',
      '你可能有的疑问或顾虑',
    ],
    medicalEyebrow: '医学筛查',
    medicalTitle: '我们审阅你的健康与妊娠史',
    medicalBody:
      '生殖诊所可能在放行前审阅你的既往妊娠记录、分娩史、整体健康背景及其他医学信息。',
    medicalList: [
      '妇产科病历',
      '子宫与生殖健康评估',
      '血液检查与传染病筛查',
      '用药或激素准备评估',
      '如需补充的其他记录',
    ],
    testingEyebrow: '检查安排',
    testingTitle: '生殖诊所可能要求体检或化验',
    testingBody:
      '代孕医学筛查通常由生殖诊所进行更深入评估，并可能根据你的病史要求化验、体格检查或其他项目。',
    testingListTitle: '筛查可能包括：',
    testingList: [
      '血液检查与传染病筛查',
      '体格检查',
      '子宫与生殖健康评估',
      '用药或激素准备评估',
      '如需补充的其他记录',
    ],
    helpEyebrow: '步步陪同',
    helpTitle: '我们帮你理解每一步',
    helpBody:
      '医学筛查可能让你感到陌生。我们的角色是帮你理解诊所需要什么、为何重要，以及如何做好准备。',
    helpListTitle: '我们会协助你：',
    helpList: [
      '了解可能需要哪些文件',
      '为诊所要求做好准备',
      '理解随访与补充检查',
      '与医疗团队清晰沟通',
      '在诊所放行前感到被支持',
    ],
    faqTitle: '常见问题',
    faqItems: [
      {
        q: '申请成为代孕妈妈之后会发生什么？',
        a: '提交申请后，我们会审阅你的基本信息、妊娠史与健康背景。若初步判断可能适合，我们会引导你进入代孕筛查的下一步。',
      },
      {
        q: '代孕筛查流程包含哪些内容？',
        a: '可能包括申请审核、医学筛查、心理评估、背景调查，以及在继续推进前的诊所医学放行。',
      },
      {
        q: '代孕医学筛查包括什么？',
        a: '可能包括病历审阅、化验、体格检查与生殖健康评估。生殖诊所据此判断从医学角度继续推进是否合适。',
      },
      {
        q: '代孕妈妈需要通过哪些医学检查？',
        a: '具体项目由生殖诊所决定。美国生殖医学会（ASRM）2022 年妊娠载体建议包括：完整医学评估与体格检查；胚胎移植前，代孕妈妈及其伴侣进行 HIV、乙肝、丙肝、梅毒、淋病和衣原体检测；血型与 Rh 因子；水痘和风疹抗体；尿液药物筛查；宫颈癌筛查；以及通过生理盐水灌注超声等方式评估子宫腔。ASRM 也建议进行心理评估。通过这些检查只表示诊所可以按其方案继续推进，并不保证怀孕。',
      },
      {
        q: '代孕妈妈需要做心理评估吗？',
        a: '需要。心理评估有助于确认你理解代孕的情感层面，并对旅程有充分准备。',
      },
      {
        q: '为什么代孕需要背景调查？',
        a: '背景调查有助于为你、意向父母与专业团队营造安全、透明的流程，是负责任的代孕筛查中的常规环节。',
      },
      {
        q: '什么是代孕中的诊所放行？',
        a: '诊所放行指生殖诊所在审阅你的医学资料后，从医学角度认为可以继续推进。',
      },
      {
        q: '如果诊所要求补充病历或随访检查怎么办？',
        a: '补充要求很常见，并不一定代表有问题。Yunda Surrogacy 会说明所需内容并协助你做好准备。',
      },
      {
        q: '代孕筛查流程一般需要多久？',
        a: '时间因病历完整性、诊所要求、预约与随访需求而异。我们的团队会帮助你保持流程清晰、有条理。',
      },
    ],
    faqSourceIntro: '医学检查来源：',
    faqSourceLabel: 'ASRM《妊娠载体实践建议》（2022）',
  },
}

const c = computed(() => translations[locale.value as 'en' | 'zh'] || translations.en)
const pagePath = '/screening'
const ASRM_GC_RECOMMENDATIONS_URL = 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/'

const schemaScreeningItems = computed(() =>
  c.value.heroSteps.map((step, index) => ({
    position: index + 1,
    name: step.label,
    description: c.value.heroSubtitle,
    url: pagePath,
  })),
)

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: pagePath,
  name: c.value.heroTitle,
  description: c.value.seoDescription,
  about: 'Gestational carrier screening after application',
  audience: 'Potential gestational carriers / surrogate applicants',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  service: {
    name: 'Gestational Carrier Screening Coordination',
    serviceType: 'Gestational carrier screening coordination',
    areaServed: ['California', 'United States'],
    audience: 'Potential gestational carriers / surrogate applicants',
    description:
      'Support for gestational carrier screening after application, including application review, medical screening, psychological evaluation, background check, and fertility clinic clearance.',
  },
  breadcrumbs: [
    { name: 'Home', url: '/' },
    { name: 'For Surrogates', url: '/surrogates' },
    { name: 'Our Screening Process', url: pagePath },
  ],
  faqs: c.value.faqItems.map(item => ({
    question: item.q,
    answer: item.a,
  })),
  itemList: {
    name: 'Surrogate Screening Process',
    description: c.value.heroSubtitle,
    items: schemaScreeningItems.value,
  },
}))

useHead(() => ({
  title: c.value.seoTitle,
  meta: [{ name: 'description', content: c.value.seoDescription }],
  link: [{ rel: 'preload', as: 'image', href: PAGE_ASSETS.hero, fetchpriority: 'high' }],
}))

useHead(() => ({
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-screening-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="ipg sc">
    <AppHeader />
    <!-- 面包屑（2026-12-12 新增）：ipg-crumbs 让面包屑条和版心对齐（样式在 ip-guide.css），组件本身不改 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/surrogates', label: locale === 'zh' ? '代孕妈妈' : 'For Surrogates' },
        { label: locale === 'zh' ? '筛查流程' : 'Our Screening Process' },
      ]"
    />

    <main>
      <!-- 首屏（2026-12-12 改版）：深色通栏。标题横贯整行；下面是三个阶段的编号条，再往下左边导语和按钮、中间“本页你将了解”、右边带描边框的照片 -->
      <!-- 照片仍是首屏优先加载的图（useHead 里有 preload），不要移出首屏，也不要改成懒加载 -->
      <section class="ipg-band ipg-band--ink sc-hero">
        <div class="ipg-wrap sc-hero__grid">
          <div class="sc-hero__head">
            <p class="ipg-eyebrow">
              {{ locale === 'zh' ? '代孕妈妈' : 'For Surrogates' }}
            </p>
            <h1 class="ipg-h1 sc-hero__title sc-phrase">
              {{ c.heroTitle }}
            </h1>
          </div>

          <!-- 三个阶段：原来照片下面的三张小卡，文字不变 -->
          <ol class="sc-rail">
            <li v-for="step in c.heroSteps" :key="step.num" class="sc-rail__item">
              <span class="ipg-num ipg-num--sm" aria-hidden="true">
                {{ step.num }}
              </span>
              <span class="sc-rail__label">
                {{ step.label }}
              </span>
            </li>
          </ol>

          <div class="sc-hero__copy">
            <p class="ipg-lead sc-hero__lead">
              {{ c.heroSubtitle }}
            </p>
            <div class="ipg-btn-row sc-hero__actions">
              <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                {{ c.primaryCta }}
              </NuxtLink>
              <a href="#after-apply" class="ipg-btn ipg-btn--ghost">
                {{ c.secondaryCta }}
              </a>
            </div>
          </div>

          <div class="sc-hero__learn">
            <p class="ipg-label">
              {{ c.onPageTitle }}
            </p>
            <ul class="ipg-checklist sc-hero__checks">
              <li v-for="(item, index) in c.onPageItems" :key="`onpage-${index}`">
                {{ item }}
              </li>
            </ul>
          </div>

          <div class="ipg-frame sc-hero__frame">
            <img
              :src="PAGE_ASSETS.hero"
              :alt="c.heroTitle"
              width="487"
              height="559"
              class="ipg-photo sc-hero__photo"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            >
          </div>
        </div>
      </section>

      <!-- 申请之后：左边标题和申请按钮（桌面端吸顶），右边 01–05 竖向时间线；01、02 的清单直接展开，不再折叠 -->
      <section id="after-apply" class="ipg-band ipg-band--paper">
        <div class="ipg-wrap sc-after">
          <div class="sc-after__aside">
            <h2 class="ipg-h2">
              {{ c.afterApplyTitle }}
            </h2>
            <!-- 页面中段再给一次主行动：沿用首屏主按钮的文字和去向 -->
            <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary sc-after__cta">
              {{ c.primaryCta }}
            </NuxtLink>
          </div>

          <ol class="sc-steps">
            <li v-for="card in c.afterApplySections" :key="`after-${card.num}`" class="sc-step sc-reveal">
              <span class="ipg-num sc-step__num" aria-hidden="true">
                {{ card.num }}
              </span>
              <div>
                <h3 class="ipg-h3 sc-step__title">
                  {{ card.title }}
                </h3>
                <p
                  v-for="(paragraph, pi) in card.paragraphs"
                  :key="`after-p-${card.num}-${pi}`"
                  class="ipg-body sc-step__p"
                >
                  {{ paragraph }}
                </p>
                <div v-if="card.bullets?.length" class="sc-step__list">
                  <p class="sc-step__label">
                    {{ card.bulletsLabel }}
                  </p>
                  <ul class="ipg-checklist sc-step__checks">
                    <li v-for="(bullet, bi) in card.bullets" :key="`after-bullet-${card.num}-${bi}`">
                      {{ bullet }}
                    </li>
                  </ul>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <!-- 审慎的筛查流程：灰绿色带。左边眉标、标题和放大的说明，右边白色面板里的清单（桌面端面板上沿压到上一个色带） -->
      <section class="ipg-band ipg-band--sage">
        <div class="ipg-wrap sc-protect">
          <div>
            <p class="ipg-eyebrow">
              {{ c.protectEyebrow }}
            </p>
            <h2 class="ipg-h2 sc-title">
              {{ c.protectTitle }}
            </h2>
            <p class="sc-protect__statement">
              {{ c.protectBody }}
            </p>
          </div>
          <div class="ipg-panel sc-protect__panel sc-reveal">
            <h3 class="ipg-h3">
              {{ c.protectListTitle }}
            </h3>
            <ul class="ipg-checklist sc-ruled">
              <li v-for="(item, index) in c.protectList" :key="`protect-${index}`">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 医学筛查 1：浅色带，左文右清单（粗顶线加细分隔线，不用卡片；清单用衬线大字，和上一节面板里的小字清单区分开） -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap sc-split">
          <div class="sc-split__copy">
            <p class="ipg-eyebrow">
              {{ c.medicalEyebrow }}
            </p>
            <h2 class="ipg-h2 sc-title">
              {{ c.medicalTitle }}
            </h2>
            <p class="ipg-lead sc-split__body">
              {{ c.medicalBody }}
            </p>
          </div>
          <div class="sc-ledger sc-reveal">
            <h3 class="ipg-h3 sc-ledger__label">
              {{ c.protectListTitle }}
            </h3>
            <ul class="ipg-checklist sc-ruled sc-ruled--display">
              <li v-for="(item, index) in c.medicalList" :key="`medical-${index}`">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 医学筛查 2：深色带，桌面端清单在左、文字在右（和上一段左右相反） -->
      <section class="ipg-band ipg-band--ink sc-testing">
        <div class="ipg-wrap sc-split sc-split--flip">
          <div class="sc-split__copy">
            <p class="ipg-eyebrow">
              {{ c.testingEyebrow }}
            </p>
            <h2 class="ipg-h2 sc-title">
              {{ c.testingTitle }}
            </h2>
            <p class="ipg-lead sc-split__body">
              {{ c.testingBody }}
            </p>
          </div>
          <div class="sc-ledger sc-reveal">
            <h3 class="ipg-h3">
              {{ c.testingListTitle }}
            </h3>
            <ul class="ipg-checklist sc-ruled">
              <li v-for="(item, index) in c.testingList" :key="`testing-${index}`">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 医学筛查 3：标题和说明在上，五条协助事项在下排成一行（平板三条加两条，手机单列） -->
      <section class="ipg-band ipg-band--cream">
        <div class="ipg-wrap">
          <div class="ipg-head sc-help__head">
            <div>
              <p class="ipg-eyebrow">
                {{ c.helpEyebrow }}
              </p>
              <h2 class="ipg-h2 sc-title">
                {{ c.helpTitle }}
              </h2>
            </div>
            <p class="ipg-lead">
              {{ c.helpBody }}
            </p>
          </div>
          <h3 class="ipg-h3">
            {{ c.helpListTitle }}
          </h3>
          <ul class="sc-help">
            <li v-for="(item, index) in c.helpList" :key="`help-${index}`" class="sc-help__item sc-reveal">
              {{ item }}
            </li>
          </ul>
        </div>
      </section>

      <!-- 常见问题：单列，原生 details，第一条默认展开，九条答案都在服务端 HTML 里；问题仍是 H3，放在 summary 里 -->
      <section id="faq" class="ipg-band ipg-band--paper">
        <div class="ipg-wrap sc-faq">
          <h2 class="ipg-h2 sc-faq__title">
            {{ c.faqTitle }}
          </h2>
          <div>
            <DisclosureGroup>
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
                <p class="ipg-faq__a ipg-body">
                  {{ item.a }}
                </p>
              </details>
            </DisclosureGroup>
            <p class="ipg-small sc-faq__source">
              {{ c.faqSourceIntro }}
              <a :href="ASRM_GC_RECOMMENDATIONS_URL" target="_blank" rel="noopener noreferrer" class="ipg-inline-link">{{ c.faqSourceLabel }}</a>
            </p>
          </div>
        </div>
      </section>

      <!-- 结尾行动条（2026-12-12 新增）：深色带加同心圆。没有新文案：眉标和句子是“审慎的筛查流程”一节的原句（放在按钮旁作安心说明），按钮沿用首屏主按钮 -->
      <div class="ipg-band ipg-band--ink sc-close">
        <span class="ipg-rings sc-close__rings" aria-hidden="true" />
        <div class="ipg-wrap sc-close__grid">
          <div>
            <p class="ipg-eyebrow">
              {{ c.protectEyebrow }}
            </p>
            <p class="sc-close__statement">
              {{ c.protectBody }}
            </p>
          </div>
          <div class="ipg-btn-row">
            <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
              {{ c.primaryCta }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<style src="@/assets/css/ip-guide.css"></style>

<style scoped>
/*
 * 筛查流程页专用样式（2026-12-12 改版）。共用版式来自 ip-guide.css（ipg-），这里只放本页的 sc- 类。
 * 对共用类的覆盖：
 * - .ipg-eyebrow / .ipg-label：12px → 13px（本轮要求小标签不小于 13px）；
 * - .ipg-h1 / .ipg-h2 / .ipg-h3 / .ipg-body / .ipg-lead：加 text-wrap；.ipg-num：中文页也用 Cormorant 数字；
 * - #after-apply、#faq 的锚点让位改为 104 / 124px（共用样式是 150 / 170px，为吸顶目录预留，本页没有）；
 * - .sc-hero__title：在 .ipg-h1 的基础上单独定字号；.sc-hero__photo：.ipg-photo 的裁切位置；
 * - .sc-hero__checks、.sc-step__checks、.sc-ruled：调整 .ipg-checklist 的分栏、行距和分隔线；
 * - .sc-ruled--display：医学筛查一节的清单改用衬线大字；.sc-ledger__label：这一节的清单标题（H3）改成小号粗体标签样式；
 * - 手机和平板上中文 .ipg-h2 随屏宽在 22–27px 之间取值（共用样式固定 27px），避免长标题在词中间断行；
 * - .sc-faq 里给问题行加悬停状态。
 * 动效都写在文件末尾的 prefers-reduced-motion: no-preference 里；滚动相关的动效再包一层 @supports (animation-timeline: view())。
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
:lang(zh) .sc-phrase {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* 手机上中文 H2 随屏宽略缩（390px 宽约 25.7px，最大仍是共用样式的 27px），
   让 13 个字的“生殖诊所可能要求体检或化验”排成一行，不在“要求”中间断开 */
@media (max-width: 1023px) {
  :lang(zh) .ipg-h2 {
    font-size: clamp(22px, 6.6vw, 27px);
  }
}

/* 本页没有吸顶目录：锚点跳转只让出固定页头（手机 80px、桌面 100px）再加一点间距 */
#after-apply,
#faq {
  scroll-margin-top: 104px;
}

@media (min-width: 768px) {
  #after-apply,
  #faq {
    scroll-margin-top: 124px;
  }
}

/* 眉标下面的 H2 */
.sc-title {
  margin-top: 16px;
}

/* ---------- 首屏 ---------- */
.sc-hero {
  padding-block: 40px 60px;
}

/* 深色带里的暖色光晕：首屏在照片一侧，检查安排一节在清单一侧，结尾在按钮一侧 */
.sc-hero::before,
.sc-testing::before,
.sc-close::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(56% 64% at 90% 86%, rgba(193, 124, 69, 0.2), transparent 72%);
  pointer-events: none;
}

.sc-testing::before {
  background: radial-gradient(48% 70% at 4% 100%, rgba(193, 124, 69, 0.16), transparent 72%);
}

.sc-close::before {
  background: radial-gradient(44% 90% at 92% 50%, rgba(193, 124, 69, 0.18), transparent 72%);
}

.sc-testing > .ipg-wrap {
  position: relative;
}

.sc-hero__grid {
  position: relative;
  display: grid;
  gap: 28px;
}

.sc-hero__title {
  margin-top: 16px;
  font-size: 37px;
  line-height: 1.05;
  letter-spacing: -0.015em;
}

:lang(zh) .sc-hero__title {
  font-size: 30px;
  line-height: 1.3;
  letter-spacing: 0;
}

/* 三个阶段的编号条：上下细线，三列之间竖线；第三个阶段名最长，多给一点宽度 */
.sc-rail {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.2fr);
  border-block: 1px solid var(--ipg-line-light);
}

/* 顶线上的一道强调色（页面载入时从左向右画出，见文件末尾） */
.sc-rail::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 0;
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, var(--ipg-accent-on-dark), rgba(227, 178, 135, 0) 85%);
  transform-origin: left center;
}

.sc-rail__item {
  display: grid;
  align-content: start;
  gap: 10px;
  padding: 18px 8px 18px 0;
}

.sc-rail__item + .sc-rail__item {
  padding-left: 12px;
  border-left: 1px solid var(--ipg-line-light);
}

.sc-rail__item:last-child {
  padding-right: 0;
}

.sc-rail__label {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--ipg-cream);
  overflow-wrap: break-word;
}

:lang(zh) .sc-rail__label {
  font-size: 15px;
}

.sc-hero__lead {
  color: rgba(250, 241, 224, 0.86);
}

.sc-hero__actions {
  margin-top: 26px;
}

.sc-hero__learn {
  padding-top: 24px;
  border-top: 1px solid var(--ipg-line-light);
}

.sc-hero__checks {
  margin-top: 14px;
  font-size: 16px;
  line-height: 1.55;
  color: rgba(250, 241, 224, 0.92);
}

.sc-hero__frame {
  margin: 4px 14px 14px 0;
  aspect-ratio: 5 / 6;
}

.sc-hero__frame::before {
  transform: translate(14px, 14px);
  border-color: rgba(227, 178, 135, 0.75);
}

.sc-hero__photo {
  object-position: center 32%;
}

@media (min-width: 640px) {
  .sc-hero__grid {
    grid-template-columns: minmax(0, 1fr) 280px;
    grid-template-areas:
      'head head'
      'rail rail'
      'copy copy'
      'learn photo';
    column-gap: 40px;
    row-gap: 32px;
    align-items: start;
  }

  .sc-hero__head {
    grid-area: head;
  }

  .sc-rail {
    grid-area: rail;
  }

  .sc-hero__copy {
    grid-area: copy;
  }

  .sc-hero__learn {
    grid-area: learn;
  }

  .sc-hero__frame {
    grid-area: photo;
    margin-top: 0;
  }

  .sc-hero__title {
    font-size: 48px;
  }

  :lang(zh) .sc-hero__title {
    font-size: 38px;
  }

  .sc-hero__lead {
    max-width: 38em;
  }

  .sc-rail__item {
    padding: 20px 16px 22px 0;
  }

  .sc-rail__item + .sc-rail__item {
    padding-left: 22px;
  }

  .sc-rail__label {
    font-family: var(--font-display);
    font-size: 21px;
    font-weight: 600;
    line-height: 1.2;
  }

  :lang(zh) .sc-rail__label {
    font-size: 18px;
    line-height: 1.4;
  }
}

/* 小桌面（1024–1279px）：标题横贯；左栏编号条、导语、按钮和四条要点，右栏照片 */
@media (min-width: 1024px) {
  .sc-hero {
    padding-block: 60px 88px;
  }

  .sc-hero__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    grid-template-rows: auto auto auto 1fr;
    grid-template-areas:
      'head head'
      'rail photo'
      'copy photo'
      'learn photo';
    column-gap: 56px;
    row-gap: 36px;
  }

  .sc-hero__title {
    margin-top: 22px;
    font-size: 60px;
    line-height: 1.03;
  }

  :lang(zh) .sc-hero__title {
    font-size: 48px;
    line-height: 1.25;
  }

  .sc-hero__checks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 28px;
  }

  .sc-hero__frame {
    margin: 0 16px 16px 0;
  }

  .sc-hero__frame::before {
    transform: translate(16px, 16px);
  }
}

/* 宽屏：编号条下面分三栏，导语和按钮、四条要点、照片（照片从编号条顶线开始） */
@media (min-width: 1280px) {
  .sc-hero__grid {
    grid-template-columns: minmax(0, 4.5fr) minmax(0, 3.5fr) minmax(0, 4fr);
    grid-template-rows: auto auto 1fr;
    grid-template-areas:
      'head head head'
      'rail rail photo'
      'copy learn photo';
    column-gap: 48px;
    row-gap: 40px;
  }

  .sc-hero__title {
    font-size: 70px;
  }

  :lang(zh) .sc-hero__title {
    font-size: 56px;
  }

  /* 三个阶段名都排在一行 */
  .sc-rail {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.25fr);
  }

  .sc-rail__label {
    font-size: 23px;
  }

  :lang(zh) .sc-rail__label {
    font-size: 20px;
  }

  .sc-hero__actions {
    margin-top: 30px;
  }

  /* 两个按钮在这一栏里并排放得下 */
  .sc-hero__actions .ipg-btn {
    padding-inline: 20px;
  }

  .sc-hero__learn {
    padding: 2px 0 2px 28px;
    border-top: 0;
    border-left: 1px solid var(--ipg-line-light);
  }

  .sc-hero__checks {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ---------- 申请之后：时间线 ---------- */
.sc-after {
  display: grid;
  gap: 36px;
}

/* 手机和平板：标题、时间线、按钮依次排；桌面端左栏整体吸顶 */
.sc-after__aside {
  display: contents;
}

.sc-after__cta {
  order: 3;
}

.sc-steps {
  order: 2;
  position: relative;
  display: grid;
  gap: 44px;
  padding-left: 30px;
}

/* 贯穿五步的竖线 */
.sc-steps::before {
  content: '';
  position: absolute;
  top: 6px;
  bottom: 0;
  left: 5px;
  width: 1px;
  background: linear-gradient(var(--ipg-line-strong) 92%, transparent);
}

.sc-step {
  position: relative;
}

/* 竖线上的圆点，与编号对齐 */
.sc-step::before {
  content: '';
  position: absolute;
  top: 13px;
  left: -30px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--ipg-maple);
  box-shadow: 0 0 0 6px var(--ipg-paper);
}

.sc-step__num {
  display: block;
}

.sc-step__title {
  margin-top: 14px;
}

.sc-step__p {
  margin-top: 12px;
}

/* 01、02 两步的清单：细线隔开，小标题加勾选清单 */
.sc-step__list {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--ipg-line-strong);
}

.sc-step__label {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
}

:lang(zh) .sc-step__label {
  font-size: 17px;
  line-height: 1.5;
}

.sc-step__checks {
  margin-top: 14px;
  font-size: 16px;
  line-height: 1.55;
}

@media (min-width: 640px) {
  .sc-after__cta {
    justify-self: start;
  }

  .sc-step__checks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 32px;
  }
}

/* 平板和桌面：编号在竖线左边，内容在右边 */
@media (min-width: 768px) {
  .sc-steps {
    gap: 56px;
    padding-left: 0;
  }

  .sc-steps::before {
    top: 10px;
    left: 100px;
  }

  .sc-step {
    display: grid;
    grid-template-columns: 76px minmax(0, 1fr);
    column-gap: 52px;
    align-items: start;
  }

  .sc-step::before {
    top: 12px;
    left: 95px;
    box-shadow: 0 0 0 7px var(--ipg-paper);
  }

  .sc-step__title {
    margin-top: 0;
  }
}

@media (min-width: 1024px) {
  .sc-after {
    grid-template-columns: minmax(0, 4.5fr) minmax(0, 7.5fr);
    column-gap: 64px;
    align-items: start;
  }

  .sc-after__aside {
    display: block;
    position: sticky;
    top: 132px;
  }

  .sc-after__cta {
    margin-top: 32px;
  }

  .sc-steps {
    gap: 64px;
  }

  .sc-steps::before {
    left: 112px;
  }

  .sc-step {
    grid-template-columns: 88px minmax(0, 1fr);
  }

  .sc-step::before {
    top: 14px;
    left: 107px;
  }

  .sc-step__title {
    font-size: 28px;
  }

  :lang(zh) .sc-step__title {
    font-size: 23px;
  }
}

/* ---------- 审慎的筛查流程 ---------- */
.sc-protect {
  display: grid;
  gap: 36px;
}

.sc-protect__statement {
  margin-top: 20px;
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 500;
  line-height: 1.4;
  text-wrap: pretty;
}

:lang(zh) .sc-protect__statement {
  font-size: 19px;
  line-height: 1.75;
}

.sc-protect__panel {
  padding: 28px 24px 12px;
}

/* 带分隔线的勾选清单（面板和右栏清单共用） */
.sc-ruled {
  gap: 0;
  margin-top: 12px;
  font-size: 16px;
  line-height: 1.55;
}

.sc-ruled > li {
  padding-block: 15px;
}

.sc-ruled > li + li {
  border-top: 1px solid var(--ipg-line);
}

.sc-ruled > li::before {
  top: calc(15px + 0.14em);
}

/* 医学筛查一节：清单是衬线大字，清单标题（H3，级别和文字不变）反过来用小号粗体标签样式 */
.sc-ledger__label {
  font-family: var(--font-text);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.04em;
  color: var(--ipg-accent);
}

/* 医学筛查一节的清单：衬线大字，行距放宽；勾选圆点对齐第一行的中线（行高 1.3，所以是 0.65em） */
.sc-ruled.sc-ruled--display {
  margin-top: 8px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.3;
}

.sc-ruled.sc-ruled--display > li {
  padding-block: 17px;
  padding-left: 38px;
}

.sc-ruled.sc-ruled--display > li::before {
  top: calc(17px + 0.65em - 10px);
}

:lang(zh) .sc-ruled.sc-ruled--display {
  font-size: 18px;
  line-height: 1.6;
}

:lang(zh) .sc-ruled.sc-ruled--display > li::before {
  top: calc(17px + 0.8em - 10px);
}

@media (min-width: 1024px) {
  .sc-ruled.sc-ruled--display {
    font-size: 24px;
  }

  .sc-ruled.sc-ruled--display > li {
    padding-block: 19px;
    padding-left: 44px;
  }

  .sc-ruled.sc-ruled--display > li::before {
    top: calc(19px + 0.65em - 10px);
  }

  :lang(zh) .sc-ruled.sc-ruled--display {
    font-size: 20px;
  }

  :lang(zh) .sc-ruled.sc-ruled--display > li::before {
    top: calc(19px + 0.8em - 10px);
  }
}

@media (min-width: 1024px) {
  .sc-protect {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 80px;
    align-items: start;
  }

  .sc-protect__statement {
    margin-top: 26px;
    font-size: 31px;
    line-height: 1.36;
  }

  :lang(zh) .sc-protect__statement {
    font-size: 23px;
    line-height: 1.8;
  }

  /* 面板上沿压进上一个色带 48px（色带上内边距 88px） */
  .sc-protect__panel {
    margin-top: -136px;
    padding: 40px 40px 22px;
  }

  .sc-ruled {
    font-size: 16.5px;
  }
}

/* ---------- 医学筛查：左右两栏 ---------- */
.sc-split {
  display: grid;
  gap: 32px;
}

.sc-split__body {
  margin-top: 18px;
}

.sc-ledger {
  padding-top: 22px;
  border-top: 2px solid var(--ipg-bark);
}

.sc-testing .sc-split__body {
  color: rgba(250, 241, 224, 0.86);
}

.sc-testing .sc-ledger {
  border-top-color: var(--ipg-accent-on-dark);
}

.sc-testing .sc-ruled {
  color: rgba(250, 241, 224, 0.92);
}

.sc-testing .sc-ruled > li + li {
  border-top-color: var(--ipg-line-light);
}

@media (min-width: 1024px) {
  .sc-split {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    column-gap: 96px;
    align-items: start;
  }

  .sc-split--flip .sc-split__copy {
    order: 2;
  }

  .sc-split__body {
    margin-top: 22px;
  }

  .sc-ledger {
    margin-top: 8px;
    padding-top: 28px;
  }
}

/* ---------- 我们帮你理解每一步：宽屏五条一行，平板和小桌面三加二，手机单列 ---------- */
.sc-help__head {
  margin-bottom: 36px;
}

.sc-help {
  display: grid;
  margin-top: 14px;
  border-top: 2px solid var(--ipg-bark);
}

.sc-help__item {
  position: relative;
  padding: 16px 0 16px 34px;
  font-size: 16px;
  line-height: 1.55;
}

.sc-help__item + .sc-help__item {
  border-top: 1px solid var(--ipg-line);
}

/* 勾选圆点（与 .ipg-checklist 相同的图形） */
.sc-help__item::before {
  content: '';
  position: absolute;
  top: calc(16px + 0.14em);
  left: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--ipg-maple-deep)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.6 6.3 5 8.6 9.5 3.7' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    center / 12px no-repeat;
}

/* 平板：六格网格，前三条各占两格、后两条各占三格，两行都排满，不留空格 */
@media (min-width: 640px) {
  .sc-help {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    column-gap: 28px;
    border-top: 0;
  }

  .sc-help__item,
  .sc-help__item + .sc-help__item {
    grid-column: span 2;
    padding: 58px 0 26px;
    border-top: 2px solid var(--ipg-bark);
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 600;
    line-height: 1.25;
    text-wrap: balance;
  }

  .sc-help__item:nth-child(n + 4) {
    grid-column: span 3;
  }

  :lang(zh) .sc-help__item {
    font-size: 18px;
    line-height: 1.5;
  }

  .sc-help__item::before {
    top: 22px;
  }
}

@media (min-width: 1024px) {
  .sc-help__head {
    margin-bottom: 48px;
  }

  .sc-help {
    column-gap: 32px;
    margin-top: 18px;
  }

  :lang(zh) .sc-help__item {
    font-size: 19px;
  }
}

/* 宽屏（1280px 起）五条排成一行；1024–1279px 每栏太窄，英文会折成三行，仍用上面的三加二 */
@media (min-width: 1280px) {
  .sc-help {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  .sc-help__item,
  .sc-help__item + .sc-help__item,
  .sc-help__item:nth-child(n + 4) {
    grid-column: auto;
    padding: 60px 0 0;
  }
}

/* ---------- 常见问题 ---------- */
.sc-faq {
  display: grid;
  gap: 28px;
}

.sc-faq .ipg-faq__q {
  flex: 1;
  min-width: 0;
}

.sc-faq .ipg-faq > summary:hover .ipg-faq__q {
  color: var(--ipg-accent);
}

.sc-faq .ipg-faq > summary:hover .ipg-faq__icon {
  border-color: var(--ipg-maple);
}

/* 最后一条下面紧接来源说明，不加底线 */
.sc-faq .ipg-faq:last-child {
  border-bottom: 0;
}

.sc-faq__source {
  margin-top: 22px;
}

@media (min-width: 1024px) {
  .sc-faq {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    column-gap: 72px;
    align-items: start;
  }

  .sc-faq__title {
    position: sticky;
    top: 132px;
  }
}

/* ---------- 结尾行动条 ---------- */
/* 同心圆只在 1280px 起显示，圆心在屏幕右缘外，只露出按钮周围的弧线；
   左缘离文字至少 20px（含缓慢漂移的 14px），不会在文字后面移动 */
.sc-close__rings {
  display: none;
  top: 50%;
  right: -320px;
  margin-top: -310px;
}

.sc-close__grid {
  position: relative;
  display: grid;
  gap: 28px;
}

.sc-close__statement {
  max-width: 24em;
  margin-top: 18px;
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 500;
  line-height: 1.32;
  text-wrap: pretty;
}

/* 中文句子较短，pretty 在中文里不处理末行孤字，改用 balance 让各行长度接近 */
:lang(zh) .sc-close__statement {
  font-size: 20px;
  line-height: 1.7;
  text-wrap: balance;
}

@media (min-width: 1280px) {
  .sc-close__rings {
    display: block;
  }
}

@media (min-width: 1024px) {
  .sc-close__grid {
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 72px;
    align-items: center;
  }

  .sc-close__statement {
    margin-top: 22px;
    font-size: 38px;
    line-height: 1.24;
  }

  /* 桌面端中文放宽到 26 个字，balance 后排成两行（每行约 24 字），不再缩成三行窄栏 */
  :lang(zh) .sc-close__statement {
    max-width: 26em;
    font-size: 27px;
    line-height: 1.65;
  }
}

/* ---------- 动效（渐进增强） ----------
 * 默认状态下所有内容都完整可见；下面的规则只在用户没有要求减少动效时生效。
 * 滚动相关的动效只用 animation-timeline: view()，不支持的浏览器直接显示静态页面。
 */
@media (prefers-reduced-motion: no-preference) {
  /* 首屏：编号条顶线从左向右画出；照片后面的描边框滑到错位位置 */
  .sc-rail::before {
    animation: sc-draw-x 1.1s cubic-bezier(0.2, 0.7, 0.2, 1) 0.15s both;
  }

  .sc-hero__frame::before {
    animation: sc-frame-in 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s both;
  }

  /* 结尾：同心圆缓慢起伏 */
  .sc-close__rings {
    animation: sc-drift 18s ease-in-out infinite alternate;
  }

  /* 常见问题：悬停时问题文字变色的过渡 */
  .sc-faq .ipg-faq__q {
    transition: color 0.2s ease;
  }

  @supports (animation-timeline: view()) {
    /* 时间线：强调色竖线随滚动向下画出（静态竖线仍在下面） */
    .sc-steps::after {
      content: '';
      position: absolute;
      top: 6px;
      bottom: 0;
      left: 4.5px;
      width: 2px;
      background: var(--ipg-maple);
      transform-origin: center top;
      animation: sc-draw-y linear both;
      animation-timeline: view(55% 35%);
    }

    /* 竖线画到某一步时，这一步的圆点放大到位 */
    .sc-step::before {
      animation: sc-dot linear both;
      animation-timeline: view(55% 35%);
      animation-range: cover 0% cover 110px;
    }

    /* 各块进入视口时上移并淡入（滚过 260px 完成） */
    .sc-reveal {
      animation: sc-rise linear both;
      animation-timeline: view();
      animation-range: cover 0% cover 260px;
    }

    /* 五条协助事项排成一行时（平板起）依次出现；手机上竖排，按各自位置自然先后出现 */
    @media (min-width: 640px) {
      .sc-help__item:nth-child(2) {
        animation-range: cover 30px cover 290px;
      }

      .sc-help__item:nth-child(3) {
        animation-range: cover 60px cover 320px;
      }

      .sc-help__item:nth-child(4) {
        animation-range: cover 90px cover 350px;
      }

      .sc-help__item:nth-child(5) {
        animation-range: cover 120px cover 380px;
      }
    }
  }

  @supports (animation-timeline: view()) {
    @media (min-width: 768px) {
      .sc-steps::after {
        top: 10px;
        left: 99.5px;
      }
    }

    @media (min-width: 1024px) {
      .sc-steps::after {
        left: 111.5px;
      }
    }
  }
}

@keyframes sc-draw-x {
  from {
    transform: scaleX(0);
  }
}

@keyframes sc-draw-y {
  from {
    transform: scaleY(0);
  }
}

@keyframes sc-frame-in {
  from {
    opacity: 0;
    transform: translate(0, 0);
  }
}

@keyframes sc-rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
}

@keyframes sc-dot {
  from {
    opacity: 0.35;
    transform: scale(0.4);
  }
}

@keyframes sc-drift {
  from {
    transform: translate(0, 0) scale(1);
  }

  to {
    transform: translate(-14px, 10px) scale(1.05);
  }
}
</style>

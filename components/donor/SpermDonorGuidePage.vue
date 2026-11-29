<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

type PageKey = 'overview' | 'requirements' | 'process' | 'compensation'

interface GuideItem {
  title: string
  body: string
}

interface GuideFaq {
  q: string
  a: string
}

interface GuideCopy {
  path: string
  seoTitle: string
  seoDescription: string
  breadcrumbCurrent: string
  eyebrow: string
  title: string
  lead: string
  answerTitle: string
  answerBody: string
  keyPointsTitle: string
  keyPoints: GuideItem[]
  detailTitle: string
  detailIntro: string
  detailItems: GuideItem[]
  faqTitle: string
  faqs: GuideFaq[]
  primaryCta: string
  secondaryCta: string
  secondaryHref: string
  relatedTitle: string
  related: Array<GuideItem & { href: string, label: string }>
  trustUpdated: string
  trustReviewed: string
  trustNote: string
  sourceFda: string
  sourceAsrm: string
}

const props = defineProps<{
  page: PageKey
}>()

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const copy: Record<'en' | 'zh', Record<PageKey, GuideCopy>> = {
  en: {
    overview: {
      path: '/sperm-donors',
      seoTitle: 'Sperm Donor Guide: How Sperm Donation Programs Work | Yunda Surrogacy',
      seoDescription: 'Learn how sperm donor programs may work, what screening can involve, and which questions to ask before sharing personal information.',
      breadcrumbCurrent: 'Sperm Donor Guide',
      eyebrow: 'Sperm donor program guidance',
      title: 'Sperm Donor Guide: Understand the Path Before You Apply',
      lead: 'If you are exploring sperm donation, start with a clear view of eligibility, screening, visits, privacy, and program terms.',
      answerTitle: 'How sperm donation programs may work',
      answerBody: 'A sperm donor program commonly begins with an inquiry and records review, followed by screening, collection visits, laboratory review, and ongoing program communication. The responsible sperm bank, clinic, or tissue establishment confirms which steps apply and whether a donor may continue.',
      keyPointsTitle: 'Questions to answer before applying',
      keyPoints: [
        { title: 'Who receives your information?', body: 'Confirm whether an agency, sperm bank, clinic, or tissue establishment collects the initial information and who makes the eligibility decision.' },
        { title: 'What screening is required?', body: 'Ask about medical history, physical examination, infectious-disease testing, genetic review, counseling, and any repeat testing.' },
        { title: 'Where do visits happen?', body: 'Confirm the collection location, appointment frequency, travel expectations, sample handling, and contact process for schedule changes.' },
        { title: 'Which terms are written?', body: 'Review privacy, consent, payment, expenses, future contact, record retention, and withdrawal terms before submitting sensitive information.' },
      ],
      detailTitle: 'A practical starting path',
      detailIntro: 'Use these stages to organize your first conversation. The program and qualified professionals determine the requirements for your situation.',
      detailItems: [
        { title: '1. Share basic questions', body: 'Ask about age or location requirements, privacy, time commitment, collection visits, and the information needed for an initial review.' },
        { title: '2. Complete an initial review', body: 'The program may request health, family, reproductive, medication, lifestyle, and contact information. Share only what you understand how the program will use.' },
        { title: '3. Take part in screening', body: 'The responsible program or clinic explains the required medical, infectious-disease, genetic, counseling, and consent steps.' },
        { title: '4. Review continuing terms', body: 'Before continuing, confirm sample collection instructions, payment or expense terms, privacy, future contact, record handling, and the person who answers questions.' },
      ],
      faqTitle: 'Sperm donor questions',
      faqs: [
        { q: 'How do I become a sperm donor?', a: 'Start by contacting a real sperm donor program or tissue establishment and asking about its current eligibility, screening, collection, privacy, and payment terms. The responsible program decides whether you may continue.' },
        { q: 'What does sperm donation involve?', a: 'It may involve an initial review, medical and infectious-disease screening, genetic or family-history review, counseling, consent, sample collection, laboratory handling, and follow-up. The exact steps vary by program.' },
        { q: 'Where can I donate sperm?', a: 'A program should identify the approved collection location and explain whether samples must be provided on site, how appointments are scheduled, and which travel or identification requirements apply.' },
        { q: 'How long does sperm donation take?', a: 'Timing depends on the initial review, screening, program schedule, collection frequency, laboratory requirements, and any repeat testing. Ask for a current estimate after the program reviews your information.' },
        { q: 'Do sperm donors get paid?', a: 'Compensation and expense terms vary by program, location, agreement, and completed requirements. Ask for the current written terms before relying on a headline amount.' },
        { q: 'Can I stop participating?', a: 'Ask the program when you can pause or withdraw, how consent and future contact are handled, and which terms may continue after a sample has been collected or released.' },
      ],
      primaryCta: 'Ask About the Donor Program',
      secondaryCta: 'Review Donor Requirements',
      secondaryHref: '/sperm-donor-requirements',
      relatedTitle: 'Continue with the sperm donor guides',
      related: [
        { title: 'Sperm donor requirements', body: 'Review common eligibility and screening questions.', href: '/sperm-donor-requirements', label: 'Review requirements' },
        { title: 'Sperm donation process', body: 'Understand visits, collection, laboratory review, and follow-up.', href: '/sperm-donor-process', label: 'Read the process guide' },
        { title: 'Sperm donor compensation', body: 'Separate compensation, expenses, and written payment terms.', href: '/sperm-donor-compensation', label: 'Review current terms' },
      ],
      trustUpdated: 'Last updated: November 27, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. Program availability, donor intake, medical eligibility, testing, sample handling, privacy, compensation, and payment terms must be confirmed with the responsible sperm bank, clinic, tissue establishment, and qualified professionals.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    requirements: {
      path: '/sperm-donor-requirements',
      seoTitle: 'Sperm Donor Requirements and Screening Questions | Yunda Surrogacy',
      seoDescription: 'Review common sperm donor eligibility and screening questions, including health history, testing, privacy, and appointment requirements.',
      breadcrumbCurrent: 'Sperm Donor Requirements',
      eyebrow: 'Sperm donor eligibility guidance',
      title: 'Sperm Donor Requirements: Questions to Check Before Screening',
      lead: 'Use this guide to organize questions about age, health history, testing, privacy, location, and time commitment before an intake conversation.',
      answerTitle: 'There is no single public eligibility rule',
      answerBody: 'Sperm banks and tissue establishments may set program requirements in addition to applicable screening and testing rules. A public guide can help you prepare questions, while the responsible program and qualified clinicians decide whether you meet the current requirements.',
      keyPointsTitle: 'Common areas a program may review',
      keyPoints: [
        { title: 'Age and location', body: 'Ask which age range, residence, travel radius, identification, and appointment requirements apply to the program you are considering.' },
        { title: 'Medical and family history', body: 'Be prepared to discuss health conditions, medications, reproductive history, family history, and information needed for professional review.' },
        { title: 'Testing and counseling', body: 'Ask whether the program requires physical examination, infectious-disease testing, genetic review, counseling, consent, or repeat testing.' },
        { title: 'Time and follow-up', body: 'Confirm collection frequency, follow-up visits, schedule flexibility, and how changes in health or contact information should be reported.' },
      ],
      detailTitle: 'Questions to ask before sharing records',
      detailIntro: 'A clear intake conversation helps you understand what information is collected, who sees it, and which decision comes next.',
      detailItems: [
        { title: 'Which documents are needed?', body: 'Ask for the current list of forms, health records, identification, family-history information, and consent documents.' },
        { title: 'Who reviews medical information?', body: 'Confirm which clinic, physician, genetic professional, or tissue establishment reviews the information and explains findings.' },
        { title: 'How is privacy handled?', body: 'Ask how personal, medical, genetic, and future-contact information is stored, shared, retained, and disclosed.' },
        { title: 'What can change eligibility?', body: 'Ask how new health information, medication, travel, testing results, missed visits, or program changes affect the next step.' },
      ],
      faqTitle: 'Sperm donor eligibility questions',
      faqs: [
        { q: 'What are the requirements to donate sperm?', a: 'Requirements vary by program and may include age, location, health and family history, infectious-disease testing, genetic review, counseling, identification, and the ability to attend collection visits.' },
        { q: 'Can anyone donate sperm?', a: 'A program must review each applicant under its current requirements. A keyword or public checklist cannot determine medical eligibility for an individual.' },
        { q: 'What health information should I prepare?', a: 'Ask which medical, medication, reproductive, family, lifestyle, and contact information the program needs for its initial review.' },
        { q: 'Does sperm donation require genetic testing?', a: 'Some programs may require genetic or family-history review. Ask which testing is required, who interprets the result, and how the information is used.' },
        { q: 'Do I need to live near a sperm bank?', a: 'Many programs require repeated collection visits or a defined collection location. Confirm the current location and travel expectations before applying.' },
        { q: 'What happens if screening finds a concern?', a: 'Ask who explains the result, whether additional review is available, how records are handled, and whether the concern affects eligibility under the program terms.' },
      ],
      primaryCta: 'Ask About Eligibility',
      secondaryCta: 'Read the Donation Process',
      secondaryHref: '/sperm-donor-process',
      relatedTitle: 'Continue with the sperm donor guides',
      related: [
        { title: 'Sperm donor program', body: 'Start with the broader questions before an intake conversation.', href: '/sperm-donors', label: 'Open the donor guide' },
        { title: 'Sperm donation process', body: 'Review screening, visits, collection, and follow-up.', href: '/sperm-donor-process', label: 'Read the process guide' },
        { title: 'Sperm donor compensation', body: 'Review payment, expenses, and written program terms.', href: '/sperm-donor-compensation', label: 'Review current terms' },
      ],
      trustUpdated: 'Last updated: November 27, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. The responsible program and qualified professionals decide medical eligibility, testing, counseling, consent, privacy, and participation terms.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    process: {
      path: '/sperm-donor-process',
      seoTitle: 'Sperm Donation Process: Screening, Visits, and Collection | Yunda Surrogacy',
      seoDescription: 'Understand the sperm donation process, from initial review and screening to collection visits, laboratory handling, and follow-up questions.',
      breadcrumbCurrent: 'Sperm Donation Process',
      eyebrow: 'Sperm donation process guide',
      title: 'Sperm Donation Process: What to Ask at Each Stage',
      lead: 'A clear process guide helps you understand screening, collection visits, sample handling, privacy, and the questions that should be answered before you continue.',
      answerTitle: 'The process depends on the responsible program',
      answerBody: 'Sperm donation may move from an initial inquiry to records review, medical and infectious-disease screening, counseling and consent, collection visits, laboratory review, and follow-up. The sperm bank, clinic, or tissue establishment explains the sequence and requirements for its program.',
      keyPointsTitle: 'What to confirm at each stage',
      keyPoints: [
        { title: 'Initial inquiry', body: 'Ask whether the program is currently accepting applicants, which locations it serves, and what information is needed for an initial review.' },
        { title: 'Screening', body: 'Confirm the medical, infectious-disease, genetic, counseling, consent, and identification steps that apply.' },
        { title: 'Collection', body: 'Ask where samples are collected, how appointments are scheduled, which preparation instructions apply, and how missed visits are handled.' },
        { title: 'Laboratory and follow-up', body: 'Ask who reviews samples, how records are stored, what repeat testing may be required, and who handles questions after collection.' },
      ],
      detailTitle: 'A step-by-step conversation guide',
      detailIntro: 'Use these stages as a checklist when comparing a donor program or preparing for an intake call.',
      detailItems: [
        { title: '1. Confirm program fit', body: 'Check current availability, location, age or residence requirements, time commitment, and the correct intake contact.' },
        { title: '2. Complete the records review', body: 'Provide the requested information through the program’s current process and ask how the records will be used and protected.' },
        { title: '3. Complete screening and consent', body: 'The responsible professionals explain testing, counseling, consent, results, privacy, and any decision points before collection begins.' },
        { title: '4. Attend collection visits', body: 'Follow the program’s collection, identification, scheduling, and sample-handling instructions. Ask what happens if a visit is delayed or missed.' },
        { title: '5. Review continuing obligations', body: 'Confirm follow-up testing, contact updates, privacy, record retention, payment or expense terms, and how to pause or withdraw.' },
      ],
      faqTitle: 'Sperm donation process questions',
      faqs: [
        { q: 'How does a sperm donor program work?', a: 'A program commonly coordinates an initial review, screening, consent, collection visits, laboratory handling, and follow-up. The exact sequence and responsible organizations vary.' },
        { q: 'What happens during sperm donor screening?', a: 'Screening may involve health and family history, physical examination, infectious-disease testing, genetic review, counseling, consent, and other program-specific steps.' },
        { q: 'How often do sperm donors need to visit?', a: 'Visit frequency depends on the program’s collection plan, location, laboratory requirements, and your schedule. Ask for the current expectation before committing.' },
        { q: 'Where is sperm collected?', a: 'The program should identify the approved collection location and explain appointment, identification, privacy, preparation, and sample-handling requirements.' },
        { q: 'What happens to a sperm sample after collection?', a: 'The responsible laboratory or tissue establishment explains testing, storage, record handling, release rules, and any follow-up requirements that apply.' },
        { q: 'Can I donate sperm at home?', a: 'Do not assume that home collection is accepted. Ask the responsible program or clinic which collection methods and locations meet its current requirements.' },
      ],
      primaryCta: 'Ask About the Process',
      secondaryCta: 'Review Donor Requirements',
      secondaryHref: '/sperm-donor-requirements',
      relatedTitle: 'Continue with the sperm donor guides',
      related: [
        { title: 'Sperm donor program', body: 'Review the full set of questions before you apply.', href: '/sperm-donors', label: 'Open the donor guide' },
        { title: 'Sperm donor requirements', body: 'Prepare for age, health, testing, and privacy questions.', href: '/sperm-donor-requirements', label: 'Review requirements' },
        { title: 'Sperm donor compensation', body: 'Separate compensation and expense terms from the process.', href: '/sperm-donor-compensation', label: 'Review current terms' },
      ],
      trustUpdated: 'Last updated: November 27, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. Medical screening, laboratory decisions, sample handling, privacy, consent, and program participation are handled and confirmed by the responsible professionals and tissue establishment.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    compensation: {
      path: '/sperm-donor-compensation',
      seoTitle: 'Sperm Donor Compensation and Payment Terms | Yunda Surrogacy',
      seoDescription: 'Learn which questions to ask about sperm donor compensation, payment timing, expenses, eligibility conditions, and written program terms.',
      breadcrumbCurrent: 'Sperm Donor Compensation',
      eyebrow: 'Sperm donor compensation guidance',
      title: 'Sperm Donor Compensation: Review the Terms Before You Continue',
      lead: 'If payment is part of your decision, separate compensation from expenses and ask the program to explain the current written terms.',
      answerTitle: 'A headline amount does not explain every term',
      answerBody: 'A sperm donor program may describe compensation for time, effort, participation, or completed collection requirements. Payment timing, eligibility conditions, expenses, taxes, cancellation, and follow-up terms vary by program and agreement.',
      keyPointsTitle: 'Questions to ask about payment',
      keyPoints: [
        { title: 'What does the amount represent?', body: 'Ask whether the figure describes compensation, reimbursement, an approved expense, or several separate arrangements.' },
        { title: 'When is payment issued?', body: 'Confirm payment timing, required steps, documentation, collection conditions, and what happens if a visit or cycle changes.' },
        { title: 'Which expenses are covered?', body: 'Ask about travel, transportation, testing, appointments, parking, missed work, and receipts or prior approval.' },
        { title: 'Which terms are written?', body: 'Review the current agreement, privacy, taxes, cancellation, withdrawal, record retention, and future-contact provisions before continuing.' },
      ],
      detailTitle: 'Compare the complete payment picture',
      detailIntro: 'Use these questions to compare program terms without relying on an isolated advertised amount.',
      detailItems: [
        { title: 'Before screening', body: 'Confirm whether screening is covered, whether any cost could become your responsibility, and who explains the written terms.' },
        { title: 'During participation', body: 'Ask how missed visits, schedule changes, repeat testing, health changes, or a pause affect compensation and approved expenses.' },
        { title: 'After collection', body: 'Confirm the payment date, reimbursement process, required documentation, tax forms, and the contact for payment questions.' },
        { title: 'If participation ends', body: 'Ask how cancellation, withdrawal, ineligibility, or a program decision affects payment, expenses, records, and future contact.' },
      ],
      faqTitle: 'Sperm donor compensation questions',
      faqs: [
        { q: 'Do sperm donors get paid?', a: 'Some programs may provide compensation or reimburse approved expenses. The amount, conditions, timing, and eligibility rules vary, so request the current written terms.' },
        { q: 'How much do sperm donors get paid?', a: 'There is no single amount that applies to every program. Compare the complete written arrangement, including required visits, payment timing, expenses, taxes, and cancellation terms.' },
        { q: 'Are sperm donor expenses covered?', a: 'Some programs may cover or reimburse approved expenses. Ask specifically about testing, travel, transportation, parking, missed work, receipts, and approval limits.' },
        { q: 'When do sperm donors receive payment?', a: 'Payment timing depends on the program and its written conditions. Ask whether payment follows screening, each accepted collection, a later review, or another milestone.' },
        { q: 'Is sperm donor compensation taxable?', a: 'Tax treatment depends on your circumstances and applicable rules. Ask a qualified tax professional about your situation and ask the program what documentation it provides.' },
        { q: 'Does Yunda Surrogacy guarantee a sperm donor payment amount?', a: 'No public guide can establish a payment amount. Current compensation and expense terms must be confirmed with the responsible donor program and written agreement.' },
      ],
      primaryCta: 'Ask About Current Terms',
      secondaryCta: 'Review Donor Requirements',
      secondaryHref: '/sperm-donor-requirements',
      relatedTitle: 'Continue with the sperm donor guides',
      related: [
        { title: 'Sperm donor program', body: 'Start with the broader donor path and intake questions.', href: '/sperm-donors', label: 'Open the donor guide' },
        { title: 'Sperm donor requirements', body: 'Review eligibility and screening before discussing terms.', href: '/sperm-donor-requirements', label: 'Review requirements' },
        { title: 'Sperm donation process', body: 'Understand visits, collection, and follow-up obligations.', href: '/sperm-donor-process', label: 'Read the process guide' },
      ],
      trustUpdated: 'Last updated: November 27, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. No compensation amount has been published because current program terms, partner scope, payment timing, expense rules, and tax documentation have not been confirmed for this project.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
  },
  zh: {
    overview: {
      path: '/sperm-donors',
      seoTitle: '捐精指南：了解捐精项目如何运作｜Yunda Surrogacy',
      seoDescription: '了解捐精项目可能包括哪些流程、筛查和就诊安排，以及提交个人信息前应该询问什么。',
      breadcrumbCurrent: '捐精指南',
      eyebrow: '捐精项目说明',
      title: '捐精指南：申请前先了解整体路径',
      lead: '如果你正在了解捐精，可以先弄清资格、筛查、就诊、隐私和项目条款。',
      answerTitle: '捐精项目通常如何运作',
      answerBody: '捐精项目通常会从初步咨询和资料审核开始，之后进入筛查、取样就诊、实验室审核和持续沟通。负责的精子库、诊所或组织会确认适用步骤，以及供体是否可以继续参与。',
      keyPointsTitle: '申请前需要确认的问题',
      keyPoints: [
        { title: '谁会接收你的信息？', body: '确认初步信息由机构、精子库、诊所还是组织收集，以及由谁作出资格判断。' },
        { title: '需要哪些筛查？', body: '询问病史、体检、传染病检测、遗传审核、咨询和可能的重复检测。' },
        { title: '需要在哪里就诊？', body: '确认取样地点、预约频率、旅行安排、样本处理方式和改期联系流程。' },
        { title: '哪些条款会写下来？', body: '在提交敏感信息前，了解隐私、同意、支付、费用、未来联系、记录保存和退出条款。' },
      ],
      detailTitle: '从第一次咨询开始整理路径',
      detailIntro: '可以用以下步骤准备第一次沟通。具体要求由项目方和合格专业人士根据你的情况确定。',
      detailItems: [
        { title: '1. 提出基础问题', body: '询问年龄或所在地要求、隐私、时间投入、取样就诊和初步审核所需的信息。' },
        { title: '2. 完成初步审核', body: '项目方可能会要求健康、生育、用药、生活方式、家族史和联系方式。提交前应了解这些资料如何使用。' },
        { title: '3. 参与筛查', body: '负责的项目或诊所会说明医疗、传染病、遗传、咨询、同意等筛查步骤。' },
        { title: '4. 了解持续参与条款', body: '继续之前，确认取样说明、支付或费用安排、隐私、未来联系、记录处理和问题咨询联系人。' },
      ],
      faqTitle: '捐精常见问题',
      faqs: [
        { q: '如何成为捐精者？', a: '可以先联系真实的捐精项目或生殖组织，询问当前资格、筛查、取样、隐私和支付条款。是否可以继续，由负责的项目方判断。' },
        { q: '捐精包括哪些内容？', a: '可能包括初步审核、医疗和传染病筛查、遗传或家族史审核、咨询、同意、取样、实验室处理和后续沟通。具体步骤因项目而异。' },
        { q: '在哪里可以捐精？', a: '项目方应说明获批的取样地点、是否必须现场提供样本、预约方式，以及旅行和身份要求。' },
        { q: '捐精需要多长时间？', a: '时间会受初步审核、筛查、项目排期、取样频率、实验室要求和重复检测影响。项目审核资料后，可以询问当前时间估计。' },
        { q: '捐精者有补偿吗？', a: '补偿和费用条款会因项目、地区、协议和完成条件而异。决定前应索取当前书面条款。' },
        { q: '可以停止参与吗？', a: '应向项目方确认什么时候可以暂停或退出，以及样本收集或释放后同意、未来联系和其他条款如何处理。' },
      ],
      primaryCta: '咨询捐精项目',
      secondaryCta: '查看捐精资格要求',
      secondaryHref: '/sperm-donor-requirements',
      relatedTitle: '继续查看捐精指南',
      related: [
        { title: '捐精资格要求', body: '了解资格和筛查沟通中常见的问题。', href: '/sperm-donor-requirements', label: '查看资格要求' },
        { title: '捐精流程', body: '了解就诊、取样、实验室审核和后续安排。', href: '/sperm-donor-process', label: '查看流程指南' },
        { title: '捐精补偿', body: '区分补偿、费用和书面支付条款。', href: '/sperm-donor-compensation', label: '查看当前条款' },
      ],
      trustUpdated: '最后更新：2026年11月27日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。项目可用性、供体招募、医疗资格、检测、样本处理、隐私、补偿和支付条款，需要由负责的精子库、诊所、生殖组织及合格专业人士确认。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
    requirements: {
      path: '/sperm-donor-requirements',
      seoTitle: '捐精资格要求与筛查问题｜Yunda Surrogacy',
      seoDescription: '了解捐精者常见资格和筛查问题，包括健康史、检测、隐私和就诊要求。',
      breadcrumbCurrent: '捐精资格要求',
      eyebrow: '捐精资格说明',
      title: '捐精资格要求：筛查前先确认这些问题',
      lead: '在初步沟通前，先整理年龄、健康史、检测、隐私、所在地和时间投入方面的问题。',
      answerTitle: '公开页面无法替代个案资格判断',
      answerBody: '精子库和生殖组织可能在适用筛查和检测规则之外设置项目要求。公开指南可以帮助你准备问题，是否符合当前要求由负责项目和合格临床专业人士判断。',
      keyPointsTitle: '项目可能审核的常见范围',
      keyPoints: [
        { title: '年龄与所在地', body: '询问项目适用的年龄、居住地、旅行范围、身份文件和就诊要求。' },
        { title: '医疗与家族史', body: '准备健康状况、用药、生育史、家族史，以及专业审核所需要的信息。' },
        { title: '检测与咨询', body: '询问项目是否需要体检、传染病检测、遗传审核、咨询、同意或重复检测。' },
        { title: '时间与后续安排', body: '确认取样频率、后续就诊、排期弹性，以及健康或联系方式变化的报告方式。' },
      ],
      detailTitle: '提交资料前应该问什么',
      detailIntro: '清楚的初步沟通有助于了解收集哪些信息、谁可以查看，以及下一步由谁决定。',
      detailItems: [
        { title: '需要哪些文件？', body: '询问当前表格、健康记录、身份证明、家族史资料和同意文件清单。' },
        { title: '谁会审核医疗资料？', body: '确认哪家诊所、哪位医生、遗传专业人士或生殖组织负责审核和解释结果。' },
        { title: '隐私如何处理？', body: '询问个人、医疗、遗传和未来联系信息如何保存、共享、保留和披露。' },
        { title: '哪些情况会影响资格？', body: '询问新的健康信息、用药、旅行、检测结果、缺席就诊或项目调整会如何影响下一步。' },
      ],
      faqTitle: '捐精资格常见问题',
      faqs: [
        { q: '捐精需要满足什么要求？', a: '要求因项目而异，可能包括年龄、所在地、健康和家族史、传染病检测、遗传审核、咨询、身份确认和按时参加取样就诊。' },
        { q: '任何人都可以捐精吗？', a: '项目方需要按照当前要求审核每位申请者。关键词或公开清单不能替代个人医疗资格判断。' },
        { q: '应该准备哪些健康信息？', a: '询问项目初步审核需要哪些医疗、生育、用药、家族、生活方式和联系方式。' },
        { q: '捐精需要遗传检测吗？', a: '部分项目可能要求遗传或家族史审核。应询问检测内容、结果由谁解释，以及资料如何使用。' },
        { q: '捐精者需要住在精子库附近吗？', a: '部分项目需要多次取样就诊或固定地点。申请前应确认当前地点和旅行安排。' },
        { q: '筛查发现问题后会怎样？', a: '询问由谁解释结果、是否可以获得进一步审核、记录如何处理，以及该问题如何影响项目资格。' },
      ],
      primaryCta: '咨询资格要求',
      secondaryCta: '查看捐精流程',
      secondaryHref: '/sperm-donor-process',
      relatedTitle: '继续查看捐精指南',
      related: [
        { title: '捐精项目指南', body: '从初步沟通开始了解整体路径。', href: '/sperm-donors', label: '打开捐精指南' },
        { title: '捐精流程', body: '查看筛查、就诊、取样和后续安排。', href: '/sperm-donor-process', label: '查看流程指南' },
        { title: '捐精补偿', body: '了解支付、费用和书面项目条款。', href: '/sperm-donor-compensation', label: '查看当前条款' },
      ],
      trustUpdated: '最后更新：2026年11月27日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。医疗资格、检测、咨询、同意、隐私和参与条款由负责的项目方及合格专业人士决定。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
    process: {
      path: '/sperm-donor-process',
      seoTitle: '捐精流程：筛查、就诊与取样说明｜Yunda Surrogacy',
      seoDescription: '了解捐精流程，从初步审核和筛查到取样就诊、实验室处理和后续沟通。',
      breadcrumbCurrent: '捐精流程',
      eyebrow: '捐精流程指南',
      title: '捐精流程：每个阶段都应该问清楚什么',
      lead: '清楚的流程指南可以帮助你了解筛查、取样就诊、样本处理、隐私和继续参与前需要回答的问题。',
      answerTitle: '具体流程由负责的项目方确定',
      answerBody: '捐精可能从初步咨询进入资料审核、医疗和传染病筛查、咨询与同意、取样就诊、实验室审核和后续沟通。精子库、诊所或生殖组织会说明项目的具体顺序与要求。',
      keyPointsTitle: '每个阶段都要确认什么',
      keyPoints: [
        { title: '初步咨询', body: '询问项目是否正在接收申请、服务哪些地区，以及初步审核需要哪些信息。' },
        { title: '筛查', body: '确认医疗、传染病、遗传、咨询、同意和身份确认步骤。' },
        { title: '取样', body: '询问取样地点、预约方式、准备要求，以及改期或缺席如何处理。' },
        { title: '实验室与后续', body: '询问由谁审核样本、记录如何保存、是否需要重复检测，以及取样后由谁回答问题。' },
      ],
      detailTitle: '按步骤准备沟通',
      detailIntro: '比较捐精项目或准备初次咨询时，可以使用以下清单。',
      detailItems: [
        { title: '1. 确认项目是否适合', body: '确认当前项目可用性、地点、年龄或居住地要求、时间投入和正确的联系渠道。' },
        { title: '2. 完成资料审核', body: '按照项目当前流程提交资料，并询问资料如何使用和保护。' },
        { title: '3. 完成筛查和同意', body: '负责专业人士会说明检测、咨询、同意、结果、隐私和取样前的决定节点。' },
        { title: '4. 参加取样就诊', body: '遵循取样、身份确认、预约和样本处理说明。改期或缺席时应询问处理方式。' },
        { title: '5. 确认持续义务', body: '了解后续检测、联系方式更新、隐私、记录保存、支付或费用安排，以及暂停或退出方式。' },
      ],
      faqTitle: '捐精流程常见问题',
      faqs: [
        { q: '捐精项目如何运作？', a: '项目通常会协调初步审核、筛查、同意、取样就诊、实验室处理和后续沟通。具体顺序及负责机构会有所不同。' },
        { q: '捐精筛查包括什么？', a: '筛查可能包括健康和家族史、体检、传染病检测、遗传审核、咨询、同意以及项目特定步骤。' },
        { q: '捐精者需要多久就诊一次？', a: '频率取决于项目取样计划、地点、实验室要求和你的时间安排。决定参与前应询问当前要求。' },
        { q: '精子在哪里取样？', a: '项目方应说明获批地点，以及预约、身份、隐私、准备和样本处理要求。' },
        { q: '取样后精子会怎样处理？', a: '负责的实验室或生殖组织会解释检测、保存、记录、释放规则和后续要求。' },
        { q: '可以在家取样吗？', a: '不要自行假设家庭取样会被接受。应向负责的项目或诊所确认当前认可的取样方式和地点。' },
      ],
      primaryCta: '咨询捐精流程',
      secondaryCta: '查看捐精资格要求',
      secondaryHref: '/sperm-donor-requirements',
      relatedTitle: '继续查看捐精指南',
      related: [
        { title: '捐精项目指南', body: '申请前先查看完整问题清单。', href: '/sperm-donors', label: '打开捐精指南' },
        { title: '捐精资格要求', body: '准备年龄、健康、检测和隐私问题。', href: '/sperm-donor-requirements', label: '查看资格要求' },
        { title: '捐精补偿', body: '区分补偿和流程中的费用安排。', href: '/sperm-donor-compensation', label: '查看当前条款' },
      ],
      trustUpdated: '最后更新：2026年11月27日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。医疗筛查、实验室决定、样本处理、隐私、同意和项目参与由负责的专业人士及生殖组织处理和确认。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
    compensation: {
      path: '/sperm-donor-compensation',
      seoTitle: '捐精补偿与支付条款｜Yunda Surrogacy',
      seoDescription: '了解捐精补偿、支付时间、费用、资格条件和书面项目条款应该如何确认。',
      breadcrumbCurrent: '捐精补偿',
      eyebrow: '捐精补偿说明',
      title: '捐精补偿：继续参与前先了解完整条款',
      lead: '如果支付安排会影响你的决定，应把补偿与费用分开，并要求项目方解释当前书面条款。',
      answerTitle: '宣传金额不能代表全部条款',
      answerBody: '捐精项目可能将支付描述为时间、精力、参与或完成取样要求的补偿。支付时间、资格条件、费用、税务、取消和后续条款会因项目和协议而异。',
      keyPointsTitle: '询问支付时需要确认什么',
      keyPoints: [
        { title: '金额代表什么？', body: '询问金额是补偿、报销、获批费用，还是几种安排的组合。' },
        { title: '什么时候支付？', body: '确认支付时间、完成步骤、文件、取样条件，以及就诊变化时如何处理。' },
        { title: '哪些费用会承担？', body: '询问交通、检测、就诊、停车、误工和凭证或预先审批要求。' },
        { title: '哪些条款会写进协议？', body: '在继续前查看当前协议、隐私、税务、取消、退出、记录保存和未来联系条款。' },
      ],
      detailTitle: '比较完整的支付安排',
      detailIntro: '可以使用以下问题比较项目条款，避免只依据单独的宣传金额作决定。',
      detailItems: [
        { title: '筛查前', body: '确认筛查是否承担、哪些费用可能由个人承担，以及由谁解释书面条款。' },
        { title: '参与期间', body: '询问缺席、改期、重复检测、健康变化或暂停会如何影响补偿和获批费用。' },
        { title: '取样之后', body: '确认支付日期、报销流程、所需凭证、税务文件和支付问题联系人。' },
        { title: '参与结束时', body: '询问取消、退出、资格变化或项目决定如何影响支付、费用、记录和未来联系。' },
      ],
      faqTitle: '捐精补偿常见问题',
      faqs: [
        { q: '捐精者有补偿吗？', a: '部分项目可能提供补偿或报销获批费用。金额、条件、时间和资格规则会有所不同，应索取当前书面条款。' },
        { q: '捐精者能获得多少补偿？', a: '不存在适用于所有项目的统一金额。比较时应查看就诊要求、支付时间、费用、税务和取消条款。' },
        { q: '捐精相关费用会承担吗？', a: '部分项目可能承担或报销获批费用。应分别询问检测、旅行、交通、停车、误工、凭证和审批额度。' },
        { q: '捐精补偿什么时候支付？', a: '支付时间取决于项目和书面条件。应询问支付是在筛查后、每次合格取样后、后续审核后，还是在其他节点进行。' },
        { q: '捐精补偿需要缴税吗？', a: '税务处理取决于个人情况和适用规则。应向合格税务专业人士咨询，并询问项目方提供哪些税务文件。' },
        { q: 'Yunda Surrogacy 会保证捐精补偿金额吗？', a: '公开指南不能确定支付金额。当前补偿和费用条款需要由负责的捐精项目和书面协议确认。' },
      ],
      primaryCta: '咨询当前项目条款',
      secondaryCta: '查看捐精资格要求',
      secondaryHref: '/sperm-donor-requirements',
      relatedTitle: '继续查看捐精指南',
      related: [
        { title: '捐精项目指南', body: '先了解整体路径和初步沟通问题。', href: '/sperm-donors', label: '打开捐精指南' },
        { title: '捐精资格要求', body: '在讨论支付前先了解资格和筛查。', href: '/sperm-donor-requirements', label: '查看资格要求' },
        { title: '捐精流程', body: '了解就诊、取样和后续参与安排。', href: '/sperm-donor-process', label: '查看流程指南' },
      ],
      trustUpdated: '最后更新：2026年11月27日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。本项目尚未确认当前补偿金额、合作方范围、支付时间、费用规则和税务文件，因此页面不发布具体金额。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
  },
}

const c = computed(() => (copy[locale.value as 'en' | 'zh'] || copy.en)[props.page])

const breadcrumbItems = computed(() => props.page === 'overview'
  ? [{ label: c.value.breadcrumbCurrent }]
  : [
      { label: locale.value === 'zh' ? '捐精指南' : 'Sperm Donor Guide', to: '/sperm-donors' },
      { label: c.value.breadcrumbCurrent },
    ])

const pageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: c.value.path,
  name: c.value.title,
  description: c.value.seoDescription,
  about: c.value.answerTitle,
  audience: 'Potential sperm donors',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  dateModified: '2026-11-27',
  breadcrumbs: [
    { name: locale.value === 'zh' ? '首页' : 'Home', url: '/' },
    { name: c.value.breadcrumbCurrent, url: c.value.path },
  ],
  service: {
    name: locale.value === 'zh' ? '捐精教育与协调支持' : 'Sperm donor education and coordination support',
    serviceType: locale.value === 'zh' ? '捐精项目说明' : 'Sperm donor program guidance',
    audience: 'Potential sperm donors',
    description: c.value.answerBody,
  },
  itemList: {
    name: c.value.detailTitle,
    description: c.value.detailIntro,
    items: c.value.detailItems.map((item, index) => ({
      position: index + 1,
      name: item.title,
      description: item.body,
      url: c.value.path,
    })),
  },
}))

useHead(() => ({
  title: c.value.seoTitle,
  meta: [
    { name: 'description', content: c.value.seoDescription },
    { property: 'og:title', content: c.value.seoTitle },
    { property: 'og:description', content: c.value.seoDescription },
    { name: 'twitter:title', content: c.value.seoTitle },
    { name: 'twitter:description', content: c.value.seoDescription },
  ],
  script: pageSchemas.value.map((schema, index) => ({
    key: `schema-sperm-donor-${props.page}-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="min-h-screen bg-[var(--yunda-petal)] text-[var(--yunda-bark)]">
    <AppHeader />
    <BreadcrumbNav :items="breadcrumbItems" />

    <main>
      <section class="relative overflow-hidden bg-[var(--yunda-bark)] text-white">
        <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(221,157,105,0.28),transparent_38%),radial-gradient(circle_at_10%_100%,rgba(150,192,205,0.2),transparent_40%)]" />
        <div class="relative grid mx-auto max-w-320 gap-10 px-6 py-18 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:px-10 lg:py-28">
          <div>
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.18em] uppercase">
              {{ c.eyebrow }}
            </p>
            <h1 class="mt-5 max-w-5xl text-10.5 font-semibold leading-[1.06] font-display lg:text-15">
              {{ c.title }}
            </h1>
            <p class="mt-7 max-w-3xl text-lg text-white/80 leading-[1.75] lg:text-xl">
              {{ c.lead }}
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a href="mailto:kaylal@yundasurrogacy.com" class="inline-flex items-center justify-center rounded-3 bg-[var(--yunda-maple)] px-6 py-3.5 text-sm text-white font-bold transition hover:bg-[#c67d48] hover:-translate-y-0.5">
                {{ c.primaryCta }}
              </a>
              <NuxtLink :to="localePath(c.secondaryHref)" class="inline-flex items-center justify-center border border-white/30 rounded-3 px-6 py-3.5 text-sm text-white font-bold transition hover:border-white hover:-translate-y-0.5">
                {{ c.secondaryCta }}
              </NuxtLink>
            </div>
          </div>
          <div class="border border-white/15 rounded-6 bg-white/8 p-7 backdrop-blur-sm lg:p-9">
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              {{ c.answerTitle }}
            </p>
            <p class="mt-5 text-lg text-white/80 leading-[1.8]">
              {{ c.answerBody }}
            </p>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-320 px-6 py-18 lg:px-10 lg:py-28">
        <div class="grid gap-8 lg:grid-cols-[0.35fr_0.65fr] lg:gap-16">
          <div>
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              01 / {{ c.keyPointsTitle }}
            </p>
            <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
              {{ c.keyPointsTitle }}
            </h2>
          </div>
          <div class="grid gap-4 md:grid-cols-2">
            <article v-for="item in c.keyPoints" :key="item.title" class="border border-[var(--yunda-bark)]/10 rounded-4 bg-white/70 p-6 shadow-[0_12px_32px_rgba(61,42,31,0.05)]">
              <h3 class="text-xl font-semibold font-display">
                {{ item.title }}
              </h3>
              <p class="mt-3 text-[var(--yunda-bark)]/72 leading-[1.75]">
                {{ item.body }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section class="bg-white px-6 py-18 lg:px-10 lg:py-28">
        <div class="mx-auto max-w-320">
          <div class="max-w-3xl">
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              02 / {{ c.detailTitle }}
            </p>
            <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
              {{ c.detailTitle }}
            </h2>
            <p class="mt-5 text-lg text-[var(--yunda-bark)]/72 leading-[1.8]">
              {{ c.detailIntro }}
            </p>
          </div>
          <div class="grid mt-12 gap-4 md:grid-cols-2">
            <article v-for="(item, index) in c.detailItems" :key="item.title" class="border-t border-[var(--yunda-bark)]/20 pt-5">
              <p class="text-xs text-[var(--yunda-maple)] font-bold tracking-[0.14em] uppercase">
                {{ String(index + 1).padStart(2, '0') }}
              </p>
              <h3 class="mt-3 text-2xl font-semibold font-display">
                {{ item.title }}
              </h3>
              <p class="mt-3 text-[var(--yunda-bark)]/72 leading-[1.8]">
                {{ item.body }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-320 px-6 py-18 lg:px-10 lg:py-28">
        <div class="grid gap-10 lg:grid-cols-[0.35fr_0.65fr] lg:gap-16">
          <div>
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              03 / {{ c.faqTitle }}
            </p>
            <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
              {{ c.faqTitle }}
            </h2>
          </div>
          <div class="border-y border-[var(--yunda-bark)]/10 divide-y divide-[var(--yunda-bark)]/10">
            <details v-for="faq in c.faqs" :key="faq.q" class="group py-5">
              <summary class="flex cursor-pointer list-none items-start justify-between gap-5 text-lg font-semibold">
                <span>{{ faq.q }}</span>
                <span class="text-[var(--yunda-maple)] transition group-open:rotate-45" aria-hidden="true">＋</span>
              </summary>
              <p class="mt-3 max-w-3xl text-[var(--yunda-bark)]/72 leading-[1.8]">
                {{ faq.a }}
              </p>
            </details>
          </div>
        </div>
      </section>

      <section class="bg-[var(--yunda-sky)]/20 px-6 py-18 lg:px-10 lg:py-24">
        <div class="mx-auto max-w-320">
          <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
            04 / {{ c.relatedTitle }}
          </p>
          <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
            {{ c.relatedTitle }}
          </h2>
          <div class="grid mt-10 gap-4 md:grid-cols-3">
            <NuxtLink v-for="item in c.related" :key="item.href" :to="localePath(item.href)" class="group border border-[var(--yunda-bark)]/10 rounded-4 bg-white/80 p-6 transition hover:border-[var(--yunda-maple)]/55 hover:-translate-y-1">
              <h3 class="text-xl font-semibold font-display">
                {{ item.title }}
              </h3>
              <p class="mt-3 text-sm text-[var(--yunda-bark)]/70 leading-[1.7]">
                {{ item.body }}
              </p>
              <span class="mt-5 inline-block text-sm text-[var(--yunda-maple)] font-bold group-hover:underline">
                {{ item.label }} →
              </span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <SeoTrustNote
        :updated="c.trustUpdated"
        :reviewed-by="c.trustReviewed"
        :note="c.trustNote"
        :sources="[
          { label: c.sourceFda, href: 'https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/what-you-should-know-reproductive-tissue-donation' },
          { label: c.sourceAsrm, href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/guidance-regarding-gamete-and-embryo-donation' },
        ]"
      />
    </main>

    <AppFooter />
  </div>
</template>

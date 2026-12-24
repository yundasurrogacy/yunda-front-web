<script setup lang="ts">
import type { ResourcesInstagramResponse } from '~/server/utils/resources-instagram-types'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import IpgProofBand from '@/components/ip-guide/IpgProofBand.vue'
import { RESOURCES_INSTAGRAM_POSTS } from '~/utils/resources-instagram-posts'
import { buildCoreServicePageSchemas } from '~/utils/schema'

const localePath = useLocalePath()
const { locale } = useI18n()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
// 2026-12-24：新增“已有冷冻胚胎”直接答案版块，页面日期和 dateModified 一起更新
const dateModified = '2026-12-24'
const reviewerId = computed(() => `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo`)

interface SurrogateUpdateCard {
  id: string
  url: string
  image: string
  likes: number | null
  comments: number | null
}

const surrogateUpdatesBase: SurrogateUpdateCard[] = RESOURCES_INSTAGRAM_POSTS
  .filter(post => post.section === 'updates')
  .map(post => ({
    id: post.id,
    url: post.url,
    image: post.fallbackImage,
    likes: post.fallbackLikes,
    comments: post.fallbackComments,
  }))

const { data: instagramFeed } = useFetch<ResourcesInstagramResponse>('/api/resources/instagram', {
  lazy: true,
})

const translations = {
  en: {
    seoTitle: 'IVF Clinic Coordination for Surrogacy | Yunda Surrogacy',
    seoDescription:
      'Already have an IVF clinic, or need help evaluating one? See how Yunda Surrogacy coordinates clinic records, surrogate screening, legal clearance and timing.',
    breadcrumbParent: 'For Intended Parents',
    breadcrumbCurrent: 'IVF Clinic Coordination',
    eyebrow: 'For intended parents',
    heroTitle: 'IVF Clinic Coordination for Your Surrogacy Journey',
    heroDescription:
      'Already have embryos or an IVF team? Yunda Surrogacy connects clinic requirements with surrogate screening, legal clearance, and the transfer plan. Still choosing a clinic? We help you prepare the right questions and understand how each clinic works with gestational carriers—while licensed fertility specialists make every medical decision.',
    ctaPrimary: 'Plan My Clinic Coordination',
    ctaSecondary: 'See the Coordination Steps',
    heroImgAlt: 'Yunda Surrogacy team members visiting HRC Fertility with a client',
    pathsTitle: 'Start From Where You Are',
    pathsIntro:
      'You do not need to restart your fertility plan to begin a surrogacy conversation. We first document what is already in place, then identify the handoffs that still need owners.',
    paths: [
      {
        label: 'Path 1',
        title: 'I already have a clinic or embryos',
        body: 'Keep your existing medical team when the clinic accepts gestational-carrier cases and its current requirements can be met.',
        items: [
          'Share your clinic contact, embryo status, and available records.',
          'Confirm the clinic’s gestational-carrier criteria and screening workflow.',
          'Align surrogate matching, medical review, legal clearance, and transfer scheduling.',
        ],
      },
      {
        label: 'Path 2',
        title: 'I still need a clinic or embryos',
        body: 'Clarify the medical services you need before comparing location, timing, communication, and third-party reproduction experience.',
        items: [
          'Identify whether you need embryo creation, donor eggs, or transfer-only care.',
          'Compare services, gestational-carrier experience, scheduling, and communication.',
          'Ask each clinic to confirm availability, fees, medical requirements, and next steps.',
        ],
      },
    ],
    // 2026-12-24 (prompt EN-LI-05): intended parents who already have frozen embryos at their own clinic.
    // Coordination level only. Every statement is already on the site: this page's clinic-list note and FAQ, the process page
    // timeline (#how-long) and the cost page travel lines.
    // 2026-12-24, later: the user said "全部都确定了" about the open review items, so two points from the medical framework were added:
    // M1 (the "Where the embryos stay" row, same meaning as the live post /blog/already-have-embryos-before-surrogate-matching)
    // and M4 (criteria differ by clinic). M2, M3 and M5 are still not written; see
    // seo-project/05-content/briefs/2026-12-24-medical-framework-frozen-embryos.md.
    embryos: {
      eyebrow: 'Already have embryos',
      title: 'Does Yunda Surrogacy work with intended parents who already have frozen embryos at their own clinic?',
      answer:
        'Yes. Yunda Surrogacy works with intended parents who already have frozen embryos stored at their own IVF clinic, and you do not have to move to one of the 12 clinics listed on this page. Two conditions apply: your clinic has to accept gestational-carrier cases, and its current requirements have to be met. Once the clinic has reviewed the embryo records, matching can begin. Your clinic decides whether a surrogate is medically cleared.',
      columns: ['Step', 'What happens', 'Who confirms it'],
      rows: [
        ['Records', 'You share your clinic contact, embryo status and available records, and the clinic reviews the embryo records', 'Your IVF clinic'],
        ['Clinic requirements', 'The clinic sets out its gestational-carrier criteria and screening workflow, and matching follows them. Criteria differ from clinic to clinic, and the clinic doing the transfer has the final word', 'Your IVF clinic'],
        ['Where the embryos stay', 'Embryos do not always have to be moved. The surrogate can go to the clinic that stores them for screening and transfer, or the embryos can be moved to another clinic. The two clinics decide which, each under its own requirements', 'Your IVF clinic and, if the embryos move, the receiving clinic'],
        ['Matching', 'With usable embryos, matching can start once the clinic has reviewed the records, without the 2–3 months that IVF would add', 'Yunda Surrogacy coordinates; you and the surrogate both agree to the match'],
        ['After matching', 'About 2 months of screening, 1–1.5 months of legal and escrow work, 4–6 weeks of transfer preparation and about 9 months of pregnancy', 'The clinic for medical review, each side’s attorney for the agreement, the escrow provider for payments'],
        ['Cost', 'Yunda Surrogacy’s 2026 program estimate is $142,750 and does not include IVF clinic fees. The surrogate’s necessary travel for screening and for the transfer is paid separately as it is incurred', 'Written estimates from the agency and the clinic'],
      ],
      footnote:
        'Yunda Surrogacy coordinates records, appointments and handoffs. It does not provide medical care and does not guarantee clinic acceptance, timing or pregnancy.',
      link: 'See the timeline by starting point',
    },
    clinicsEyebrow: 'Clinic collaboration',
    clinicsTitle: 'How Yunda Surrogacy Works With IVF Clinics',
    clinicsIntro:
      'Whether you bring an existing IVF clinic or are still evaluating your options, Yunda Surrogacy helps organize the non-medical work around the clinic’s requirements. The clinic remains responsible for medical review, treatment, and clinical decisions.',
    clinicSupport: [
      {
        title: 'Prepare records for clinic review',
        body: 'We organize available case records, confirm requested documents, and coordinate secure handoffs so the clinic can complete its own review.',
      },
      {
        title: 'Coordinate screenings and appointments',
        body: 'We help align scheduling, local monitoring, travel, and record delivery according to the clinic’s current protocol.',
      },
      {
        title: 'Keep time-sensitive communication moving',
        body: 'We follow open questions and milestone updates across intended parents, the surrogate, the clinic, and independent professionals.',
      },
      {
        title: 'Support the transfer handoff',
        body: 'We track non-medical readiness, legal-clearance communication, logistics, and outstanding confirmations while the clinic directs medical care.',
      },
    ],
    // 2026-12-11：合作诊所名单由客户提供；缩写按客户原文保留，按字母顺序排列，不代表排名。
    partnerClinicsTitle: 'IVF Clinics We Work With',
    partnerClinicsIntro:
      'Yunda Surrogacy works with the IVF clinics below, listed in alphabetical order. Each clinic is independent and makes its own medical decisions. If you already have a clinic that is not on this list, Yunda Surrogacy can coordinate with it when it accepts gestational-carrier cases and its current requirements can be met.',
    partnerClinics: [
      'California Fertility Clinic',
      'CRHG',
      'EFC (Ember Fertility Center)',
      'GenPrime Fertility',
      'HRC Fertility',
      'LARC',
      'Penn Fertility Care',
      'RMA',
      'RSA',
      'RSC (Reproductive Science Center)',
      'Shady Grove Fertility',
      'Western Fertility Institute',
    ],
    clinicsBoundary:
      'Yunda Surrogacy does not publish or imply a clinic ranking on this page. Each clinic confirms its own availability, services, requirements, fees, medical decisions, and reported outcomes.',
    rolesTitle: 'Who Decides What?',
    rolesIntro:
      'Clear ownership helps prevent medical, legal, and case-management decisions from being confused or delayed.',
    roles: [
      {
        title: 'IVF clinic',
        items: [
          'Medical eligibility and testing',
          'Treatment protocol and medication',
          'Embryo transfer and clinical advice',
        ],
      },
      {
        title: 'Yunda Surrogacy',
        items: [
          'Records and appointment coordination',
          'Communication and case milestones',
          'Travel, logistics, and team handoffs',
        ],
      },
      {
        title: 'Independent professionals',
        items: [
          'Attorneys confirm legal advice and clearance',
          'Insurance professionals confirm reviews and coverage',
          'Escrow professionals confirm payment processes',
        ],
      },
    ],
    workflowEyebrow: 'Coordination workflow',
    workflowTitle: 'How IVF Clinic Coordination Works',
    workflowIntro:
      'The exact sequence depends on your clinic and case, but these four handoffs keep the medical and non-medical work connected.',
    workflowSteps: [
      {
        title: 'Clarify your starting point',
        body: 'We document your clinic, embryo, donor, location, and timing status so the next team does not have to guess.',
      },
      {
        title: 'Confirm clinic requirements',
        body: 'The clinic identifies the records, carrier screening, medical review, and scheduling requirements it uses for your case.',
      },
      {
        title: 'Align matching and clearance',
        body: 'Yunda Surrogacy coordinates records and milestones across surrogate matching, clinic review, independent legal work, and related case planning.',
      },
      {
        title: 'Prepare the transfer handoff',
        body: 'We help keep appointments, documents, travel, and communication organized while the clinic directs medical care.',
      },
    ],
    checklistTitle: 'Questions to Ask an IVF Clinic About Surrogacy',
    checklist: [
      'How often does the clinic work with gestational carriers and third-party reproduction?',
      'What records and screening does the clinic require before it will review a carrier?',
      'Does it provide the embryo creation, donor-egg coordination, genetic-testing coordination, cryostorage, or transfer-only care you need?',
      'Can monitoring happen near the surrogate, and how will records be shared?',
      'What are the current scheduling windows, fees, medication process, and cancellation policy?',
      'Who is the day-to-day contact for intended parents, the surrogate, and the agency?',
      'How does the clinic report ART outcomes, and which patient group or treatment definition applies to the number you are reviewing?',
    ],
    dataTitle: 'Put success-rate data in context',
    dataBody:
      'CDC publishes clinic-specific and national ART data, and SART provides patient-facing success-rate tools. Patient populations, treatment methods, egg or embryo sources, and reporting definitions differ, so published rates do not predict one person’s outcome. Ask the clinic to explain which data applies to your plan.',
    cdcLink: 'Review CDC ART data',
    sartLink: 'Review SART success-rate guidance',
    updatesTitle: 'Surrogates Updates',
    updatesIntro:
      'Follow our surrogates through checkups, appointments, and special milestones as each journey moves forward.',
    igViewPost: 'View on Instagram',
    internationalTitle: 'International or Donor-Assisted Journey?',
    internationalBody:
      'Ask early about time-zone communication, translated records, embryo or donor-tissue transport, local monitoring, travel, and who can receive clinical instructions.',
    internationalLinkPrefix: 'If you still need donor eggs or embryo creation, review our ',
    internationalLink: 'donor egg and IVF planning guide',
    internationalLinkSuffix: ' before the clinic handoff.',
    internationalGuidePrefix: 'Living outside the United States? See our guide to ',
    internationalGuideLink: 'international surrogacy in the USA',
    internationalGuideSuffix: '.',
    relatedTitle: 'Keep each decision with its source-of-truth page',
    relatedLinks: [
      { label: 'Full surrogacy process', to: '/surrogacy-process' },
      { label: 'Legal, insurance, and escrow coordination', to: '/surrogacy-protection-california' },
      { label: 'Surrogacy cost categories', to: '/surrogacy-cost' },
    ],
    trustUpdated: 'Last updated: December 24, 2026',
    trustReviewed: 'Reviewed by Kayla Luo, Co-Founder & COO',
    trustNote:
      'Yunda Surrogacy provides education, coordination, and case-management support. Yunda Surrogacy is not an IVF clinic, medical provider, law firm, insurance company, or escrow company. Clinics and licensed professionals make their own medical, legal, insurance, and financial determinations.',
    sourceAsrm: 'ASRM gestational-carrier guidance',
    sourceCdc: 'CDC ART Success Rates',
    sourceCdcInterpret: 'CDC: interpret ART rates',
    sourceSart: 'SART Success Rates',
    faqTitle: 'IVF Clinic Coordination FAQ',
    faqs: [
      {
        q: 'Can I keep my current IVF clinic for surrogacy?',
        a: 'Often, yes, if the clinic currently accepts gestational-carrier cases and its requirements can be met. The clinic must confirm medical eligibility, records, screening, services, and timing.',
      },
      // 2026-12-24 (prompt EN-LI-05): same answer as the #frozen-embryos block above
      {
        q: 'I already have frozen embryos at my own clinic. Can I work with Yunda Surrogacy?',
        a: 'Yes. Yunda Surrogacy works with intended parents whose frozen embryos are stored at their own IVF clinic. You do not have to move to one of the 12 clinics listed on this page, provided your clinic accepts gestational-carrier cases and its current requirements can be met. Once the clinic has reviewed the embryo records, matching can begin, and the clinic decides whether a surrogate is medically cleared.',
      },
      {
        q: 'What if I have embryos but no surrogate?',
        a: 'Yunda Surrogacy can begin intended-parent intake and surrogate matching while coordinating with your clinic on its carrier criteria and record requirements.',
      },
      {
        q: 'What if I do not have embryos yet?',
        a: 'Start by confirming whether you will use your own eggs, donor eggs, or existing embryos. A licensed fertility clinic will advise on treatment; Yunda Surrogacy can coordinate the surrounding surrogacy plan.',
      },
      {
        q: 'Does Yunda Surrogacy choose my medical treatment or guarantee a clinic result?',
        a: 'No. Clinics and licensed physicians make medical decisions. Yunda Surrogacy coordinates communication and case milestones and does not guarantee acceptance, timing, pregnancy, or outcomes.',
      },
      {
        q: 'How should I compare clinic success rates?',
        a: 'Review CDC or SART data, then ask the clinic which patient population, egg or embryo source, cycle type, and reporting definition apply. Published rates do not predict one person’s outcome.',
      },
      {
        q: 'When should the IVF clinic and surrogacy agency start coordinating?',
        a: 'As early as possible—especially before surrogate medical screening—so records, clinic criteria, legal timing, travel, and transfer planning can be aligned.',
      },
    ],
    finalTitle: 'Bring Your Clinic Plan Into One Coordinated Journey',
    finalBody:
      'Tell us whether you already have a clinic and embryos, still need to create embryos, or need help organizing the next handoffs.',
    finalCta: 'Plan My Next Steps',
  },
  zh: {
    seoTitle: '代孕 IVF 诊所协调与合作诊所｜孕达代孕',
    seoDescription: '已有 IVF 诊所，或仍在选择诊所？了解 Yunda Surrogacy 如何衔接诊所资料、代孕妈妈筛查、法律放行与移植排期。',
    breadcrumbParent: '准父母指南',
    breadcrumbCurrent: 'IVF 诊所协调',
    eyebrow: '准父母服务',
    heroTitle: '为你的代孕旅程协调 IVF 诊所',
    heroDescription:
      '已有胚胎或 IVF 团队？Yunda Surrogacy（孕达代孕）会衔接诊所要求、代孕妈妈筛查、法律放行与移植计划。仍在选择诊所？我们帮助你整理关键问题，了解各诊所如何处理妊娠代孕个案；所有医疗决定仍由持牌生殖专家作出。',
    ctaPrimary: '规划我的诊所协调',
    ctaSecondary: '查看协调步骤',
    heroImgAlt: 'Yunda Surrogacy 团队陪同客户到访 HRC Fertility',
    pathsTitle: '从你现在的阶段开始',
    pathsIntro: '开始代孕咨询，并不意味着要推翻已有的生育计划。我们会先梳理已完成事项，再确认后续交接由谁负责。',
    paths: [
      {
        label: '路径 1',
        title: '我已有诊所或胚胎',
        body: '如果原诊所接收妊娠代孕个案，并且可以满足其现行要求，你通常可以继续使用原医疗团队。',
        items: [
          '提供诊所联系人、胚胎状态和现有资料。',
          '确认诊所对妊娠代孕妈妈的标准和筛查流程。',
          '衔接代孕妈妈匹配、医学审核、法律放行和移植排期。',
        ],
      },
      {
        label: '路径 2',
        title: '我仍需选择诊所或创建胚胎',
        body: '先明确所需医疗服务，再比较地点、时间、沟通方式和第三方生殖经验。',
        items: [
          '确认需要建胚、供卵，还是只需移植服务。',
          '比较服务范围、妊娠代孕经验、排期和沟通方式。',
          '由各诊所直接确认接收情况、费用、医学要求和下一步。',
        ],
      },
    ],
    // 2026-12-24（提示词 EN-LI-05）：已有冷冻胚胎、也有自己诊所的家庭，与英文同步，中文先定稿。
    // 只写协调层面的内容，全部取自站内已有说法（本页合作诊所说明和问答、流程页的时间表、费用页的差旅项）。
    // 2026-12-24 稍后：用户对待确认事项回复“全部都确定了”，据此补上医学框架里的两项：M1（“胚胎放在哪里”一行，
    // 意思与已上线文章 /blog/already-have-embryos-before-surrogate-matching 相同）和 M4（各家诊所标准不同）。
    // M2、M3、M5 仍然没有写，见 seo-project/05-content/briefs/2026-12-24-medical-framework-frozen-embryos.md。
    embryos: {
      eyebrow: '已有胚胎',
      title: '已经有冷冻胚胎、也有自己的诊所，Yunda Surrogacy 接收吗？',
      answer:
        '可以。已经有冷冻胚胎、也有自己诊所的准父母，Yunda Surrogacy 同样接收，不必换到本页名单上的 12 家诊所。前提有两条：你的诊所接收妊娠代孕个案，并且它现行的要求能够满足。诊所核对胚胎记录后就可以开始匹配。代孕妈妈在医学上是否合适，由你的诊所决定。',
      columns: ['环节', '怎么做', '谁确认'],
      rows: [
        ['核对资料', '把诊所联系人、胚胎状态和现有资料交给我们，由诊所核对胚胎记录', '你的 IVF 诊所'],
        ['诊所的要求', '诊所说明它对代孕妈妈的标准和筛查流程，匹配按这些要求进行。各家诊所的标准不一样，以负责移植的诊所为准', '你的 IVF 诊所'],
        ['胚胎放在哪里', '胚胎不一定要转运。可以由代孕妈妈到存放胚胎的诊所做筛查和移植，也可以把胚胎转到另一家诊所。用哪一种，由两家诊所按各自的要求决定', '你的 IVF 诊所；胚胎转运时还有接收的诊所'],
        ['匹配', '已有可用胚胎的，诊所核对完记录就可以开始匹配，不用先加 2–3 个月的 IVF', 'Yunda Surrogacy 协调，准父母和代孕妈妈双方同意'],
        ['匹配之后', '筛查约 2 个月，法律与托管 1–1.5 个月，移植准备 4–6 周，孕期约 9 个月', '诊所负责医学审核，双方各自的律师负责协议，托管机构负责付款'],
        ['费用', 'Yunda Surrogacy 2026 年的项目估算是 $142,750，不含 IVF 诊所费用。代孕妈妈为筛查和移植出行的必要差旅，按实际发生另行支付', '机构和诊所分别给出书面明细'],
      ],
      footnote: 'Yunda Surrogacy 负责资料、预约和各方之间的衔接，不提供医疗服务，也不保证诊所接收、时间或妊娠结果。',
      link: '查看按起点分的时间表',
    },
    clinicsEyebrow: '诊所协作',
    clinicsTitle: 'Yunda Surrogacy 如何与 IVF 诊所协作',
    clinicsIntro: '无论你已有 IVF 诊所，还是仍在比较选择，Yunda Surrogacy 都会围绕诊所要求协调非医疗工作。医学审核、治疗和临床决定仍由诊所负责。',
    clinicSupport: [
      {
        title: '准备诊所审核资料',
        body: '我们整理现有个案资料、确认诊所要求的文件，并协调安全交接，由诊所完成独立审核。',
      },
      {
        title: '协调筛查与预约',
        body: '根据诊所现行流程，协助衔接排期、当地监测、出行与资料传递。',
      },
      {
        title: '推进时效性沟通',
        body: '跟进准父母、代孕妈妈、诊所与独立专业方之间的待确认问题和关键节点。',
      },
      {
        title: '支持移植前交接',
        body: '跟进非医疗准备、法律放行沟通、后勤及未完成确认事项；医疗照护仍由诊所负责。',
      },
    ],
    partnerClinicsTitle: '合作的 IVF 诊所',
    partnerClinicsIntro: 'Yunda Surrogacy 合作的 IVF 诊所如下，按字母顺序排列。每家诊所都是独立机构，医疗决定由诊所作出。如果你已有的诊所不在名单里，只要该诊所接收妊娠代孕个案、并且能满足其现行要求，Yunda Surrogacy 同样可以与它协调。',
    partnerClinics: [
      'California Fertility Clinic',
      'CRHG',
      'EFC (Ember Fertility Center)',
      'GenPrime Fertility',
      'HRC Fertility',
      'LARC',
      'Penn Fertility Care',
      'RMA',
      'RSA',
      'RSC (Reproductive Science Center)',
      'Shady Grove Fertility',
      'Western Fertility Institute',
    ],
    clinicsBoundary: '本页不发布或暗示任何诊所排名。诊所会自行确认接收情况、服务、要求、费用、医疗决定与公开结果。',
    rolesTitle: '谁负责哪些决定？',
    rolesIntro: '明确职责，有助于避免医疗、法律与个案管理决定混淆或延误。',
    roles: [
      {
        title: 'IVF 诊所',
        items: ['医学资格与检查', '治疗方案与用药', '胚胎移植与临床建议'],
      },
      {
        title: '孕达代孕',
        items: ['资料与预约协调', '沟通与个案节点', '出行、后勤与团队交接'],
      },
      {
        title: '独立专业方',
        items: ['律师确认法律意见与放行', '保险专业方确认审核与保障', '托管专业方确认付款流程'],
      },
    ],
    workflowEyebrow: '协调流程',
    workflowTitle: 'IVF 诊所协调如何进行',
    workflowIntro: '具体顺序会因诊所和个案而异，但以下四次交接能让医疗与非医疗工作保持衔接。',
    workflowSteps: [
      {
        title: '确认你的起点',
        body: '梳理诊所、胚胎、供体、地点和时间状态，让后续团队不必猜测。',
      },
      {
        title: '确认诊所要求',
        body: '由诊所说明个案所需资料、代孕妈妈筛查、医学审核和排期要求。',
      },
      {
        title: '衔接匹配与放行',
        body: 'Yunda Surrogacy 围绕代孕妈妈匹配、诊所审核、独立法律工作及相关个案规划协调资料与节点。',
      },
      {
        title: '准备移植交接',
        body: '我们协助管理预约、文件、出行和沟通；医疗照护由诊所负责。',
      },
    ],
    checklistTitle: '向 IVF 诊所询问的代孕问题',
    checklist: [
      '诊所处理妊娠代孕和第三方生殖个案的频率如何？',
      '审核代孕妈妈前需要哪些资料和筛查？',
      '是否提供你需要的建胚、供卵协调、遗传检测协调、冷冻保存或单纯移植服务？',
      '代孕妈妈能否在当地监测？资料如何传递？',
      '当前排期、费用、用药流程和取消政策是什么？',
      '谁负责与准父母、代孕妈妈和机构进行日常沟通？',
      '诊所如何报告 ART 结果？你看到的数据对应哪类患者或治疗口径？',
    ],
    dataTitle: '把成功率数据放回具体语境',
    dataBody:
      'CDC 提供美国诊所级与全国 ART 数据，SART 提供面向患者的成功率工具。患者构成、治疗方法、卵子或胚胎来源和统计口径不同，因此公开数据不能预测个人结果。请让诊所说明哪些数据与你的方案相关。',
    cdcLink: '查看 CDC ART 数据',
    sartLink: '查看 SART 成功率说明',
    updatesTitle: '代孕妈妈动态',
    updatesIntro: '跟随代孕妈妈的产检、预约与重要里程碑，了解每一段旅程的进展。',
    igViewPost: '在 Instagram 查看',
    internationalTitle: '国际家庭或需要供卵？',
    internationalBody: '尽早确认跨时区沟通、翻译资料、胚胎或供体组织运输、当地监测、出行安排，以及谁可以接收临床指示。',
    internationalLinkPrefix: '若仍需供卵或建胚，请在诊所交接前查看我们的',
    internationalLink: '供卵与 IVF 规划指南',
    internationalLinkSuffix: '。',
    internationalGuidePrefix: '居住在美国以外？请看',
    internationalGuideLink: '国际准父母的美国代孕指南',
    internationalGuideSuffix: '。',
    relatedTitle: '让每项决策回到对应的权威页面',
    relatedLinks: [
      { label: '完整代孕流程', to: '/surrogacy-process' },
      { label: '法律、保险与托管协调', to: '/surrogacy-protection-california' },
      { label: '代孕费用类别', to: '/surrogacy-cost' },
    ],
    trustUpdated: '最后更新：2026年12月24日',
    trustReviewed: 'Kayla Luo（联合创始人兼首席运营官）审阅',
    trustNote: 'Yunda Surrogacy 提供教育说明、协调与个案管理支持。Yunda Surrogacy 不是 IVF 诊所、医疗机构、律师事务所、保险公司或托管机构。医疗、法律、保险与财务决定由相应诊所和持牌专业人士作出。',
    sourceAsrm: 'ASRM 妊娠代孕指南',
    sourceCdc: 'CDC ART 成功率',
    sourceCdcInterpret: 'CDC：解读 ART 数据',
    sourceSart: 'SART 成功率',
    faqTitle: 'IVF 诊所协调常见问题',
    faqs: [
      {
        q: '代孕时可以继续使用我现在的 IVF 诊所吗？',
        a: '通常可以，前提是诊所目前接收妊娠代孕个案，并且能够满足其要求。医学资格、资料、筛查、服务和时间安排均须由诊所确认。',
      },
      // 2026-12-24（提示词 EN-LI-05）：与上面 #frozen-embryos 版块的回答一致
      {
        q: '我已经有冷冻胚胎，也有自己的诊所，可以找 Yunda Surrogacy 吗？',
        a: '可以。胚胎存放在自己诊所的准父母，Yunda Surrogacy 同样接收，不必换到本页名单上的 12 家诊所，前提是你的诊所接收妊娠代孕个案，并且它现行的要求能够满足。诊所核对胚胎记录后就可以开始匹配；代孕妈妈在医学上是否合适，由诊所决定。',
      },
      {
        q: '我已有胚胎，但还没有代孕妈妈怎么办？',
        a: 'Yunda Surrogacy 可以启动准父母沟通和代孕妈妈匹配，同时与诊所确认代孕妈妈标准和资料要求。',
      },
      {
        q: '我还没有胚胎怎么办？',
        a: '先确认使用自有卵子、供卵还是已有胚胎。持牌生殖诊所负责治疗建议；Yunda Surrogacy 可以协调外围的代孕计划。',
      },
      {
        q: 'Yunda Surrogacy 会选择医疗方案或保证诊所结果吗？',
        a: '不会。医疗决定由诊所和持牌医生作出。Yunda Surrogacy 负责沟通和个案节点协调，不保证接收、时间、妊娠或结果。',
      },
      {
        q: '如何比较诊所成功率？',
        a: '先查看 CDC 或 SART 数据，再询问诊所这些数字对应的患者构成、卵子或胚胎来源、周期类型和统计口径。公开成功率不能预测个人结果。',
      },
      {
        q: 'IVF 诊所和代孕机构应何时开始协调？',
        a: '越早越好，尤其应在代孕妈妈医学筛查前开始，以便衔接资料、诊所标准、法律时间、出行和移植计划。',
      },
    ],
    finalTitle: '把诊所计划衔接成一条清晰的代孕旅程',
    finalBody: '告诉我们你是否已有诊所和胚胎、仍需建胚，或需要协助安排下一步交接。',
    finalCta: '规划我的下一步',
  },
}

const c = computed(() => translations[locale.value as 'en' | 'zh'] || translations.en)

const surrogateUpdateCards = computed(() => {
  const livePosts = instagramFeed.value?.updates ?? []

  return surrogateUpdatesBase.map((card, index) => {
    const live = livePosts.find(item => item.id === card.id)

    return {
      ...card,
      url: live?.url || card.url,
      likes: live?.likes ?? card.likes,
      comments: live?.comments ?? card.comments,
      alt: locale.value === 'zh'
        ? `Yunda Surrogacy 代孕妈妈旅程动态 ${index + 1}`
        : `Yunda Surrogacy surrogate journey update ${index + 1}`,
    }
  })
})

function formatIgCount(value: number | null) {
  if (value == null)
    return '—'

  return value.toLocaleString(locale.value === 'zh' ? 'zh-CN' : 'en-US')
}

// 2026-12-12 版式重做：装饰编号补零（01、02…），标记里都加 aria-hidden
function pad(value: number) {
  return String(value).padStart(2, '0')
}

// 合作诊所名录：名称原文不变，只把括号里的全称排到第二行、字号小一点；
// 括号前的空格留在第二段开头，复制或读屏时仍是 “EFC (Ember Fertility Center)”
const partnerClinicEntries = computed(() => c.value.partnerClinics.map((name) => {
  const index = name.indexOf(' (')
  return index > 0
    ? { name, short: name.slice(0, index), full: name.slice(index) }
    : { name, short: name, full: '' }
}))

// “IVF 诊所如何协作”四项的装饰图标（不含文字）
const clinicSupportIcons = ['lucide:file-check', 'lucide:calendar-check', 'lucide:messages-square', 'lucide:handshake']

function trackCtaClick(buttonText: string, ctaLocation: 'hero_primary' | 'hero_secondary' | 'final') {
  if (!import.meta.client)
    return

  const analyticsWindow = window as typeof window & {
    dataLayer?: Array<Record<string, string>>
  }
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || []
  analyticsWindow.dataLayer.push({
    event: 'cta_clicked',
    button_text: buttonText,
    cta_location: ctaLocation,
    page: locale.value === 'zh' ? '/zh/partner-ivf-clinics' : '/partner-ivf-clinics',
    content_group: 'intended_parent_ivf_coordination',
  })
}

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: '/partner-ivf-clinics',
  name: c.value.seoTitle,
  description: c.value.seoDescription,
  about: locale.value === 'zh'
    ? '为准父母提供代孕 IVF 诊所选择准备、资料衔接、筛查与移植节点协调'
    : 'IVF clinic evaluation preparation, records handoffs, screening, and transfer milestone coordination for intended parents',
  audience: locale.value === 'zh'
    ? ['准父母', '国际准父母', '已有胚胎或正在选择 IVF 诊所的家庭']
    : ['Intended parents', 'International intended parents', 'Families with embryos or evaluating an IVF clinic'],
  service: {
    name: locale.value === 'zh' ? '代孕 IVF 诊所协调' : 'IVF Clinic Coordination for Surrogacy',
    description: c.value.heroDescription,
    serviceType: locale.value === 'zh' ? 'IVF 诊所与代孕个案协调' : 'IVF clinic and surrogacy case coordination',
    areaServed: ['California', 'United States', 'International intended parents'],
  },
  breadcrumbs: [
    { name: locale.value === 'zh' ? '首页' : 'Home', url: '/' },
    { name: c.value.breadcrumbParent, url: '/intended-parents' },
    { name: c.value.breadcrumbCurrent, url: '/partner-ivf-clinics' },
  ],
  locale: locale.value,
  dateModified,
  reviewedBy: { '@id': reviewerId.value },
}))

useHead(() => ({
  title: c.value.seoTitle,
  meta: [
    {
      name: 'description',
      content: c.value.seoDescription,
    },
  ],
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-partner-ivf-clinics-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="ipg ivf">
    <AppHeader />
    <!-- 2026-12-12：ipg-crumbs 让面包屑条融入页面（样式在 ip-guide.css），组件本身和条目不改 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { label: c.breadcrumbParent, to: '/intended-parents' },
        { label: c.breadcrumbCurrent },
      ]"
    />

    <main>
      <!-- 首屏（2026-12-12 版式重做）：深色通栏；左边眉标、H1、导语和两个按钮，右边诊所实拍照（错位描边框）。
           照片用缩小后的 3:4 副本（480 / 800 / 1200），是桌面端 LCP，不懒加载；手机端照片排在按钮后面 -->
      <section class="ipg-band ipg-band--ink ivf-hero">
        <span class="ipg-rings ivf-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap ivf-hero__grid">
          <div>
            <p class="ipg-eyebrow">
              {{ c.eyebrow }}
            </p>
            <h1 class="ipg-h1 ivf-hero__title">
              {{ c.heroTitle }}
            </h1>
            <p class="ipg-lead ivf-hero__lead">
              {{ c.heroDescription }}
            </p>
            <div class="ipg-btn-row ivf-hero__actions">
              <NuxtLink
                :to="localePath('/be-parents')"
                class="ipg-btn ipg-btn--primary"
                @click="trackCtaClick(c.ctaPrimary, 'hero_primary')"
              >
                {{ c.ctaPrimary }}
              </NuxtLink>
              <a
                href="#coordination-steps"
                class="ipg-btn ipg-btn--ghost"
                @click="trackCtaClick(c.ctaSecondary, 'hero_secondary')"
              >
                {{ c.ctaSecondary }}
              </a>
            </div>
          </div>

          <div class="ipg-frame ivf-hero__frame">
            <picture class="ivf-hero__picture">
              <source
                type="image/webp"
                srcset="/images/pages/partner-ivf-clinics/hero-clinic-visit-480.webp 480w, /images/pages/partner-ivf-clinics/hero-clinic-visit-800.webp 800w, /images/pages/partner-ivf-clinics/hero-clinic-visit-1200.webp 1200w"
                sizes="(min-width: 1360px) 444px, (min-width: 900px) calc(34vw - 16px), (min-width: 640px) calc(100vw - 72px), calc(100vw - 50px)"
              >
              <img
                src="/images/pages/partner-ivf-clinics/hero-clinic-visit-800.jpg"
                srcset="/images/pages/partner-ivf-clinics/hero-clinic-visit-480.jpg 480w, /images/pages/partner-ivf-clinics/hero-clinic-visit-800.jpg 800w, /images/pages/partner-ivf-clinics/hero-clinic-visit-1200.jpg 1200w"
                sizes="(min-width: 1360px) 444px, (min-width: 900px) calc(34vw - 16px), (min-width: 640px) calc(100vw - 72px), calc(100vw - 50px)"
                width="1200"
                height="1600"
                :alt="c.heroImgAlt"
                class="ipg-photo ivf-hero__photo"
                fetchpriority="high"
              >
            </picture>
          </div>
        </div>
      </section>

      <!-- 审阅说明细带（批准第 2 项）：从页面中部移到首屏正下方；原有参数不变，只更新日期（第 3 项），
           并加审阅人头像和简介链接；样式见 ip-guide.css 的 .ipg-trust -->
      <div class="ipg-trust ipg-wrap">
        <SeoTrustNote
          :updated="c.trustUpdated"
          :reviewed-by="c.trustReviewed"
          reviewer-image="/images/pages/about/kayla-luo-avatar-96.jpg"
          reviewer-image-srcset="/images/pages/about/kayla-luo-avatar-96.jpg 1x, /images/pages/about/kayla-luo-avatar-192.jpg 2x"
          :reviewer-href="`${localePath('/about')}#kayla-luo`"
          :note="c.trustNote"
          :sources="[
            {
              label: c.sourceAsrm,
              href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/',
            },
            { label: c.sourceCdc, href: 'https://www.cdc.gov/art/success-rates/index.html' },
            { label: c.sourceCdcInterpret, href: 'https://www.cdc.gov/art/success-rates/interpret.html' },
            {
              label: c.sourceSart,
              href: 'https://www.sart.org/patients/a-patients-guide-to-assisted-reproductive-technology/general-information/success-rates/',
            },
          ]"
        />
      </div>

      <!-- 从你现在的阶段开始：两条路径排成两栏，中间一条细线（手机上下排）；镂空编号 + 路径标签 + H3 + 说明 + 勾选清单 -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2">
              {{ c.pathsTitle }}
            </h2>
            <p class="ipg-lead ivf-lead">
              {{ c.pathsIntro }}
            </p>
          </div>
          <ol class="ivf-paths">
            <li v-for="(path, index) in c.paths" :key="path.title" class="ivf-path">
              <div class="ivf-path__top">
                <span class="ipg-num" aria-hidden="true">{{ pad(index + 1) }}</span>
                <p class="ipg-label">
                  {{ path.label }}
                </p>
              </div>
              <h3 class="ipg-h3 ivf-path__title">
                {{ path.title }}
              </h3>
              <p class="ipg-body ivf-path__body">
                {{ path.body }}
              </p>
              <ul class="ipg-checklist ivf-path__list">
                <li v-for="item in path.items" :key="item">
                  {{ item }}
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <!-- 已有冷冻胚胎、也有自己诊所的家庭（2026-12-24，提示词 EN-LI-05）：直接答案 + 五行的表，只写协调层面的内容；
           链接到流程页 12-23 加的“按起点分的时间表”（#how-long） -->
      <IpgAnswerBlock
        id="frozen-embryos"
        tone="sand"
        :eyebrow="c.embryos.eyebrow"
        :title="c.embryos.title"
        :answer="c.embryos.answer"
        :columns="c.embryos.columns"
        :rows="c.embryos.rows"
        wide-middle
        :footnote="c.embryos.footnote"
        :link="{ label: c.embryos.link, to: `${localePath('/surrogacy-process')}#how-long` }"
      />

      <!-- Yunda Surrogacy 如何与 IVF 诊所协作：桌面端左边眉标、H2 和导语（吸附），右边四项排成 2 × 2 细线网格，每项一个线描图标 -->
      <section id="clinic-references" class="ipg-band ipg-band--cream">
        <div class="ipg-wrap ivf-collab">
          <div class="ivf-collab__head">
            <p class="ipg-eyebrow">
              {{ c.clinicsEyebrow }}
            </p>
            <h2 class="ipg-h2 ivf-h2">
              {{ c.clinicsTitle }}
            </h2>
            <p class="ipg-lead ivf-lead ivf-collab__intro">
              {{ c.clinicsIntro }}
            </p>
          </div>
          <ul class="ivf-support">
            <li v-for="(item, index) in c.clinicSupport" :key="item.title" class="ivf-support__item">
              <span class="ivf-support__icon" aria-hidden="true">
                <Icon :name="clinicSupportIcons[index] || 'lucide:file-check'" />
              </span>
              <h3 class="ipg-h3 ivf-support__title">
                {{ item.title }}
              </h3>
              <p class="ipg-body ivf-support__body">
                {{ item.body }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- 合作 IVF 诊所名录：深色通栏；12 家诊所按字母顺序排，按列竖向排（1240px 以上三列、640–1239px 两列、手机一列），
           括号里的全称排在第二行；“不排名”的说明紧跟在名录下面。
           2026-12-12 定稿时按用户决定去掉 01–12 编号、改回无序列表 ul（与改版前一致），免得被看成排名 -->
      <section id="partner-clinics" class="ipg-band ipg-band--ink" aria-labelledby="partner-clinics-title">
        <span class="ipg-rings ivf-dir__rings" aria-hidden="true" />
        <div class="ipg-wrap ivf-dir__wrap">
          <div class="ipg-head">
            <h3 id="partner-clinics-title" class="ivf-dir__title">
              {{ c.partnerClinicsTitle }}
            </h3>
            <p class="ipg-lead ivf-dir__intro">
              {{ c.partnerClinicsIntro }}
            </p>
          </div>
          <ul class="ivf-dir__list">
            <li v-for="clinic in partnerClinicEntries" :key="clinic.name" class="ivf-dir__item">
              <span class="ivf-dir__name">{{ clinic.short }}<span v-if="clinic.full" class="ivf-dir__full">{{ clinic.full }}</span></span>
            </li>
          </ul>
          <p class="ivf-dir__note">
            {{ c.clinicsBoundary }}
          </p>
        </div>
      </section>

      <!-- 谁负责哪些决定：三列职责表（IVF 诊所 | Yunda Surrogacy | 独立专业方），中间一列浅色底；
           手机端每一列变成一块带标题的卡片（同法律页 .pc-pbo 的做法） -->
      <section class="ipg-band ipg-band--sand">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2">
              {{ c.rolesTitle }}
            </h2>
            <p class="ipg-lead ivf-lead">
              {{ c.rolesIntro }}
            </p>
          </div>
          <div class="ipg-panel ivf-roles">
            <table class="ipg-table ivf-roles__table">
              <thead>
                <tr>
                  <th v-for="role in c.roles" :key="role.title" scope="col">
                    {{ role.title }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td v-for="role in c.roles" :key="role.title" :data-label="role.title">
                    <ul class="ipg-list ivf-roles__list">
                      <li v-for="item in role.items" :key="item">
                        {{ item }}
                      </li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- IVF 诊所协调如何进行：1–4 时间线；桌面端横排（节点串在一条线上），平板和手机竖排。首屏次按钮跳到这里 -->
      <section id="coordination-steps" class="ipg-band ipg-band--sage">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <div>
              <p class="ipg-eyebrow">
                {{ c.workflowEyebrow }}
              </p>
              <h2 class="ipg-h2 ivf-h2">
                {{ c.workflowTitle }}
              </h2>
            </div>
            <p class="ipg-lead ivf-lead">
              {{ c.workflowIntro }}
            </p>
          </div>
          <ol class="ipg-timeline ivf-flow">
            <li v-for="(step, index) in c.workflowSteps" :key="step.title" class="ivf-flow__step">
              <span class="ipg-node" aria-hidden="true">{{ index + 1 }}</span>
              <h3 class="ivf-flow__title">
                {{ step.title }}
              </h3>
              <p class="ipg-body ivf-flow__body">
                {{ step.body }}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <!-- 向 IVF 诊所询问的问题：左边 H2 + 七个编号问题（细线分隔），右边“成功率数据”面板（桌面端吸附），CDC / SART 链接不变 -->
      <section id="clinic-checklist" class="ipg-band ipg-band--cream">
        <div class="ipg-wrap ivf-ask">
          <div>
            <h2 class="ipg-h2">
              {{ c.checklistTitle }}
            </h2>
            <ol class="ivf-ask__list">
              <li v-for="(item, index) in c.checklist" :key="item" class="ivf-ask__item">
                <span class="ivf-ask__num" aria-hidden="true">{{ pad(index + 1) }}</span>
                <span class="ivf-ask__text">{{ item }}</span>
              </li>
            </ol>
          </div>

          <aside class="ipg-panel ivf-data" aria-labelledby="ivf-data-title">
            <span class="ivf-data__icon" aria-hidden="true">
              <Icon name="lucide:chart-column" />
            </span>
            <h3 id="ivf-data-title" class="ipg-h3 ivf-data__title">
              {{ c.dataTitle }}
            </h3>
            <p class="ipg-body ivf-data__body">
              {{ c.dataBody }}
            </p>
            <ul class="ivf-data__links">
              <li>
                <a
                  href="https://www.cdc.gov/art/success-rates/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ipg-link"
                >
                  {{ c.cdcLink }}
                </a>
              </li>
              <li>
                <a
                  href="https://www.sart.org/patients/a-patients-guide-to-assisted-reproductive-technology/general-information/success-rates/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="ipg-link"
                >
                  {{ c.sartLink }}
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <!-- 代孕妈妈动态：数据来源不变（/api/resources/instagram，取不到时用静态兜底）；桌面端四张一排，
           平板和手机横向滑动并吸附；图片懒加载；赞和评论数放在图片下方的细线行里，不再压在图片上 -->
      <section id="surrogates-updates" class="ipg-band ipg-band--sky">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2">
              {{ c.updatesTitle }}
            </h2>
            <p class="ipg-lead ivf-lead">
              {{ c.updatesIntro }}
            </p>
          </div>
          <ul class="ivf-updates">
            <li v-for="post in surrogateUpdateCards" :key="post.id" class="ivf-updates__item">
              <a
                :href="post.url"
                target="_blank"
                rel="noopener noreferrer"
                class="ivf-update"
                :aria-label="`${c.igViewPost}: ${post.alt}`"
              >
                <span class="ivf-update__media">
                  <img
                    :src="post.image"
                    :alt="post.alt"
                    width="1080"
                    height="1350"
                    loading="lazy"
                    decoding="async"
                    class="ivf-update__img"
                  >
                </span>
                <span class="ivf-update__meta">
                  <span class="ivf-update__stats">
                    <span class="ivf-update__stat">
                      <Icon name="radix-icons:heart-filled" class="ivf-update__icon" />
                      {{ formatIgCount(post.likes) }}
                    </span>
                    <span class="ivf-update__stat">
                      <Icon name="radix-icons:chat-bubble" class="ivf-update__icon" />
                      {{ formatIgCount(post.comments) }}
                    </span>
                  </span>
                  <span class="ivf-update__cta">{{ c.igViewPost }}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <!-- 国际家庭 / 供卵 + 权威页面：两栏编辑式排版，中间一条细线（手机上下排）；右栏三条链接排成带箭头的细线行 -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap ivf-next">
          <div class="ivf-next__col">
            <h2 class="ivf-next__title">
              {{ c.internationalTitle }}
            </h2>
            <p class="ipg-body ivf-next__text">
              {{ c.internationalBody }}
            </p>
            <p class="ipg-body ivf-next__text">
              {{ c.internationalLinkPrefix }}
              <NuxtLink :to="localePath('/egg-donation')" class="ipg-inline-link">
                {{ c.internationalLink }}
              </NuxtLink>
              {{ c.internationalLinkSuffix }}
            </p>
            <p class="ipg-body ivf-next__text">
              {{ c.internationalGuidePrefix }}<NuxtLink :to="localePath('/california-surrogacy-consultation')" class="ipg-inline-link">{{ c.internationalGuideLink }}</NuxtLink>{{ c.internationalGuideSuffix }}
            </p>
          </div>

          <div class="ivf-next__col">
            <h2 class="ivf-next__title">
              {{ c.relatedTitle }}
            </h2>
            <ul class="ivf-next__links">
              <li v-for="link in c.relatedLinks" :key="link.to">
                <NuxtLink :to="localePath(link.to)" class="ivf-next__link">
                  <span>{{ link.label }}</span>
                  <Icon name="lucide:arrow-right" class="ivf-next__arrow" />
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 常见问题：桌面端左边标题吸附、右边单栏原生 details（与卵子捐赠页一致），答案始终在服务端 HTML 里 -->
      <section class="ipg-band ipg-band--cream">
        <div class="ipg-wrap ivf-faq-grid">
          <div class="ivf-faq-grid__head">
            <h2 class="ipg-h2">
              {{ c.faqTitle }}
            </h2>
          </div>
          <div class="ivf-faq">
            <details v-for="faq in c.faqs" :key="faq.q" class="ipg-faq">
              <summary>
                <span class="ipg-faq__q">{{ faq.q }}</span>
                <span class="ipg-faq__icon" aria-hidden="true" />
              </summary>
              <div class="ipg-faq__a">
                <p class="ipg-body">
                  {{ faq.a }}
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <!-- 信任证明带（批准第 3 项）：四个数字 + 机构 logo（共用组件，不改），放在结尾 CTA 正前方 -->
      <IpgProofBand tone="sand" />

      <!-- 结尾 CTA：深色通栏 + 同心圆，居中；标题、正文、按钮和埋点不变 -->
      <section class="ipg-band ipg-band--ink ivf-cta">
        <span class="ipg-rings ivf-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap ivf-cta__inner">
          <h2 class="ipg-h2 ivf-cta__title">
            {{ c.finalTitle }}
          </h2>
          <p class="ipg-lead ivf-cta__body">
            {{ c.finalBody }}
          </p>
          <div class="ipg-btn-row ivf-cta__actions">
            <NuxtLink
              :to="localePath('/be-parents')"
              class="ipg-btn ipg-btn--primary"
              @click="trackCtaClick(c.finalCta, 'final')"
            >
              {{ c.finalCta }}
            </NuxtLink>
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
 * /partner-ivf-clinics 页面样式（2026-12-12 版式重做，批准第 7 项 + 共用第 1–4 项）
 * 共用版式在 assets/css/ip-guide.css，这里只写本页的组合。
 * 覆盖共用样式的地方：
 * - .ipg-table：职责表的表头改用标题字体（共用默认是小号大写标签），列间加细线，中间一列加浅色底；
 *   手机端每列变成一块带标题的卡片（同法律页 .pc-pbo）；
 * - .ipg-timeline：桌面端（≥1024px）改成横排，连线横穿节点；平板和手机保持共用的竖排，只加了行距；
 * - .ipg-link：用 ::before 把点击区域扩到 44px 以上，外观不变（同费用页）；
 * - .ipg-frame：手机上错位描边收到 10px（同法律页）；
 * - 中文页：编号和节点数字用 Cormorant，与英文页一致；问题标题桌面端放大到 20px（同法律页）。
 */

/* ---------- 通用 ---------- */
.ivf-h2 {
  margin-top: 16px;
}

@media (min-width: 1024px) {
  .ivf-h2 {
    margin-top: 20px;
  }
}

.ivf-lead {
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

:is(.ipg-h1, .ipg-h2, .ipg-h3, .ivf-dir__title, .ivf-flow__title, .ivf-next__title) {
  text-wrap: balance;
}

:is(.ipg-lead, .ipg-body, .ipg-faq__q, .ivf-ask__text, .ivf-dir__note) {
  text-wrap: pretty;
}

/* 中文标题只在标点和空格处换行（放不下时才在字间断开），避免把词拆到两行 */
:lang(zh) :is(.ipg-h1, .ipg-h2, .ipg-h3, .ipg-faq__q, .ivf-dir__title, .ivf-flow__title, .ivf-next__title) {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

:lang(zh) :is(.ipg-num, .ipg-node, .ivf-ask__num) {
  font-family: 'Cormorant', var(--font-display);
}

/* ---------- 首屏 ---------- */
.ivf-hero {
  padding-block: 48px 64px;
}

@media (min-width: 1024px) {
  .ivf-hero {
    padding-block: 80px 96px;
  }
}

.ivf-hero__rings {
  display: none;
}

@media (min-width: 1024px) {
  .ivf-hero__rings {
    display: block;
    top: -230px;
    right: -170px;
  }
}

.ivf-hero__grid {
  position: relative;
  display: grid;
  gap: 44px;
}

@media (min-width: 900px) {
  .ivf-hero__grid {
    grid-template-columns: minmax(0, 1fr) 34vw;
    column-gap: 56px;
    align-items: center;
  }
}

@media (min-width: 1024px) {
  .ivf-hero__grid {
    column-gap: 72px;
  }
}

@media (min-width: 1360px) {
  .ivf-hero__grid {
    grid-template-columns: minmax(0, 1fr) 460px;
    column-gap: 88px;
  }
}

.ivf-hero__title {
  margin-top: 22px;
}

.ivf-hero__lead {
  max-width: 36em;
  margin-top: 22px;
  color: rgba(250, 241, 224, 0.84);
}

.ivf-hero__actions {
  margin-top: 34px;
}

/* 错位描边向右下偏 16px，右侧留出同样的距离，描边与版心右缘对齐 */
.ivf-hero__frame {
  margin-right: 16px;
}

.ivf-hero__picture {
  display: block;
}

/* 原图 3:4；桌面和手机裁成 4:5，平板（上下排）裁成 4:3，两个人都在画面里 */
.ivf-hero__photo {
  height: auto;
  aspect-ratio: 4 / 5;
  object-position: 50% 40%;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
}

@media (min-width: 640px) and (max-width: 899px) {
  .ivf-hero__photo {
    aspect-ratio: 4 / 3;
    object-position: 50% 35%;
  }
}

@media (max-width: 639px) {
  .ivf-hero__frame {
    margin-right: 10px;
  }

  .ipg-frame::before {
    transform: translate(10px, 10px);
  }
}

/* ---------- 从你现在的阶段开始：两栏编号路径 ---------- */
.ivf-paths {
  display: grid;
  border-top: 1px solid var(--ipg-line-strong);
  border-bottom: 1px solid var(--ipg-line);
}

.ivf-path {
  padding-block: 32px 36px;
}

.ivf-path + .ivf-path {
  border-top: 1px solid var(--ipg-line);
}

.ivf-path__top {
  display: flex;
  align-items: baseline;
  gap: 18px;
}

.ivf-path__title {
  margin-top: 22px;
}

.ivf-path__body {
  margin-top: 12px;
}

.ivf-path__list {
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid var(--ipg-line);
  font-size: 16px;
  line-height: 1.65;
}

@media (min-width: 768px) {
  .ivf-paths {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ivf-path {
    padding: 44px 48px 48px 0;
  }

  .ivf-path + .ivf-path {
    padding: 44px 0 48px 48px;
    border-top: 0;
    border-left: 1px solid var(--ipg-line);
  }
}

@media (min-width: 1024px) {
  .ivf-path {
    padding-right: 72px;
  }

  .ivf-path + .ivf-path {
    padding-left: 72px;
  }
}

/* ---------- 如何与 IVF 诊所协作：左边标题区，右边 2 × 2 细线网格 ---------- */
.ivf-collab {
  display: grid;
  gap: 40px;
}

.ivf-collab__intro {
  margin-top: 22px;
}

@media (min-width: 1024px) {
  .ivf-collab {
    grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
    column-gap: 80px;
    align-items: start;
  }

  .ivf-collab__head {
    position: sticky;
    top: 180px;
  }
}

.ivf-support {
  display: grid;
  border-top: 1px solid var(--ipg-line-strong);
}

/* 手机：图标与标题同一行，正文占满整行；平板以上：图标在标题上方 */
.ivf-support__item {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  align-items: center;
  column-gap: 16px;
  padding-block: 28px 32px;
  border-bottom: 1px solid var(--ipg-line);
}

@media (min-width: 768px) {
  .ivf-support {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ivf-support__item {
    display: block;
    padding: 36px 40px 40px 0;
  }

  .ivf-support__item:nth-child(even) {
    padding: 36px 0 40px 40px;
    border-left: 1px solid var(--ipg-line);
  }
}

.ivf-support__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-size: 22px;
  color: var(--ipg-accent);
}

.ivf-support__body {
  grid-column: 1 / -1;
  margin-top: 14px;
}

@media (min-width: 768px) {
  .ivf-support__title {
    margin-top: 20px;
  }

  .ivf-support__body {
    margin-top: 10px;
  }
}

/* ---------- 合作 IVF 诊所名录（深色） ---------- */
.ivf-dir__rings {
  display: none;
}

@media (min-width: 1024px) {
  .ivf-dir__rings {
    display: block;
    bottom: -340px;
    left: -260px;
  }
}

.ivf-dir__wrap {
  position: relative;
}

.ivf-dir__title {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.008em;
}

@media (min-width: 1024px) {
  .ivf-dir__title {
    font-size: 44px;
  }
}

:lang(zh) .ivf-dir__title {
  font-size: 27px;
  line-height: 1.35;
  letter-spacing: 0;
}

@media (min-width: 1024px) {
  :lang(zh) .ivf-dir__title {
    font-size: 36px;
  }
}

.ivf-dir__intro {
  color: rgba(250, 241, 224, 0.84);
}

.ivf-dir__list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid rgba(250, 241, 224, 0.34);
}

/* 2026-12-12 去掉编号后，每一项只剩诊所名，不再分“编号列 + 名称列” */
.ivf-dir__item {
  padding-block: 16px;
  border-bottom: 1px solid var(--ipg-line-light);
}

@media (min-width: 640px) {
  .ivf-dir__item {
    padding-block: 18px;
  }
}

.ivf-dir__name {
  display: block;
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--ipg-cream);
}

/* 括号里的全称：第二行、正文字体，颜色稍淡 */
.ivf-dir__full {
  display: block;
  margin-top: 4px;
  font-family: var(--font-text);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.5;
  color: rgba(250, 241, 224, 0.72);
}

/* 平板两列、桌面三列，都按列竖向排（字母顺序从上往下读） */
@media (min-width: 640px) {
  .ivf-dir__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(6, auto);
    grid-auto-flow: column;
    column-gap: 48px;
  }
}

/* 三列只在 1240px 以上用（版心到最大宽度）：再窄时三列放不下最长的名称，会折行 */
@media (min-width: 1240px) {
  .ivf-dir__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(4, auto);
    column-gap: 56px;
  }
}

@media (min-width: 1024px) {
  .ivf-dir__item {
    padding-block: 24px;
  }

  /* 25px 时最长的 “Western Fertility Institute” 在两列和三列下都排一行 */
  .ivf-dir__name {
    font-size: 25px;
  }
}

/* 诊所名是英文：中文页也用英文页的字体，字形和宽度与英文页一致 */
:lang(zh) .ivf-dir__name {
  font-family: 'Cormorant', var(--font-display);
}

:lang(zh) .ivf-dir__full {
  font-family: 'SourceSerif4', var(--font-text);
}

.ivf-dir__note {
  display: flex;
  gap: 12px;
  max-width: 60em;
  margin-top: 28px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(250, 241, 224, 0.74);
}

.ivf-dir__note::before {
  content: 'i';
  content: 'i' / '';
  flex: none;
  width: 22px;
  height: 22px;
  margin-top: 3px;
  border: 1px solid var(--ipg-accent-on-dark);
  border-radius: 50%;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
  font-style: italic;
  line-height: 20px;
  text-align: center;
  color: var(--ipg-accent-on-dark);
}

/* ---------- 谁负责哪些决定：三列职责表 ---------- */
/* 面板不留内边距，中间一列的浅色底上下贴齐面板边缘（圆角由 overflow 裁切） */
.ivf-roles {
  overflow: hidden;
}

.ivf-roles__table {
  table-layout: fixed;
}

.ivf-roles__table th {
  padding: 28px 32px 22px;
  border-bottom: 1px solid var(--ipg-line-strong);
  font-family: var(--font-display);
  font-size: 25px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.25;
  text-transform: none;
  color: var(--ipg-bark);
}

:lang(zh) .ivf-roles__table th {
  font-size: 21px;
  line-height: 1.45;
}

.ivf-roles__table td {
  padding: 26px 32px 34px;
  border-bottom: 0;
}

.ivf-roles__table th + th,
.ivf-roles__table td + td {
  padding-left: 32px;
  border-left: 1px solid var(--ipg-line);
}

/* 中间一列（Yunda Surrogacy）浅色底 */
.ivf-roles__table th:nth-child(2),
.ivf-roles__table td:nth-child(2) {
  background: rgba(243, 230, 203, 0.5);
}

.ivf-roles__list {
  gap: 14px;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(60, 36, 21, 0.86);
}

/* 900px 以下三列太窄：每列变成一块带标题的卡片，上下排，细线通栏分隔 */
@media (max-width: 899px) {
  .ivf-roles__table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .ivf-roles__table,
  .ivf-roles__table tbody,
  .ivf-roles__table tr,
  .ivf-roles__table td {
    display: block;
    width: auto;
  }

  .ivf-roles__table td,
  .ivf-roles__table td + td {
    padding: 24px 20px 26px;
    border-left: 0;
  }

  .ivf-roles__table td + td {
    border-top: 1px solid var(--ipg-line);
  }

  .ivf-roles__table td::before {
    content: attr(data-label);
    display: block;
    margin-bottom: 14px;
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 600;
    line-height: 1.3;
    color: var(--ipg-bark);
  }

  :lang(zh) .ivf-roles__table td::before {
    font-size: 20px;
    line-height: 1.45;
  }
}

@media (min-width: 640px) and (max-width: 899px) {
  .ivf-roles__table td,
  .ivf-roles__table td + td {
    padding-inline: 32px;
  }
}

/* ---------- 协调流程：1–4 时间线 ---------- */
.ivf-flow {
  gap: 36px;
}

.ivf-flow__title {
  padding-top: 6px;
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.25;
}

:lang(zh) .ivf-flow__title {
  font-size: 20px;
  line-height: 1.45;
}

.ivf-flow__body {
  margin-top: 10px;
}

@media (min-width: 1024px) {
  .ivf-flow {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 40px;
    padding-top: 72px;
  }

  .ivf-flow::before {
    top: 20px;
    right: 0;
    bottom: auto;
    left: 0;
    width: auto;
    height: 1px;
  }

  .ivf-flow__step {
    padding-left: 0;
  }

  .ivf-flow .ipg-node {
    top: -72px;
  }

  .ivf-flow__title {
    padding-top: 0;
    font-size: 25px;
  }

  :lang(zh) .ivf-flow__title {
    font-size: 21px;
  }
}

/* ---------- 向诊所询问的问题 + 成功率面板 ---------- */
.ivf-ask {
  display: grid;
  gap: 48px;
}

/* 面板固定 380px 宽：最长的链接 “Review SART success-rate guidance” 在各桌面宽度都排一行 */
@media (min-width: 1024px) {
  .ivf-ask {
    grid-template-columns: minmax(0, 1fr) minmax(0, 380px);
    column-gap: 64px;
    align-items: start;
  }

  .ivf-data {
    position: sticky;
    top: 180px;
  }
}

@media (min-width: 1200px) {
  .ivf-ask {
    column-gap: 96px;
  }
}

.ivf-ask__list {
  margin-top: 36px;
  border-top: 1px solid var(--ipg-line-strong);
}

.ivf-ask__item {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  align-items: baseline;
  column-gap: 12px;
  padding-block: 18px;
  border-bottom: 1px solid var(--ipg-line);
}

.ivf-ask__num {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  line-height: 1;
  color: var(--ipg-accent);
  font-variant-numeric: lining-nums;
}

.ivf-ask__text {
  font-size: 17px;
  line-height: 1.65;
}

@media (min-width: 1024px) {
  .ivf-ask__list {
    margin-top: 48px;
  }

  .ivf-ask__item {
    grid-template-columns: 64px minmax(0, 1fr);
    padding-block: 22px;
  }

  .ivf-ask__text {
    font-size: 18px;
  }
}

.ivf-data {
  padding: 28px 24px;
}

@media (min-width: 640px) {
  .ivf-data {
    padding: 36px 36px 32px;
  }
}

.ivf-data__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-size: 22px;
  color: var(--ipg-accent);
}

.ivf-data__title {
  margin-top: 20px;
}

.ivf-data__body {
  margin-top: 12px;
}

/* 两条链接的点击区域各向上下扩 12px，行距 26px 保证不重叠 */
.ivf-data__links {
  display: grid;
  justify-items: start;
  gap: 26px;
  margin-top: 26px;
  padding-top: 24px;
  border-top: 1px solid var(--ipg-line);
}

/* ---------- 代孕妈妈动态 ---------- */
/* 手机和平板：横向滑动并吸附，露出下一张的边；负外边距让滑动区伸到屏幕边缘 */
.ivf-updates {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 74%;
  gap: 16px;
  margin-inline: -20px;
  padding: 8px 20px 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 20px;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}

.ivf-updates::-webkit-scrollbar {
  display: none;
}

.ivf-updates__item {
  scroll-snap-align: start;
}

@media (min-width: 640px) {
  .ivf-updates {
    grid-auto-columns: 42%;
    gap: 20px;
    margin-inline: -28px;
    padding-inline: 28px;
    scroll-padding-inline: 28px;
  }
}

@media (min-width: 1024px) {
  .ivf-updates {
    grid-auto-flow: row;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    margin-inline: 0;
    padding: 0;
    overflow: visible;
  }
}

.ivf-update {
  display: block;
  color: var(--ipg-bark);
}

.ivf-update__media {
  display: block;
  overflow: hidden;
  border-radius: 20px;
  background: var(--ipg-sand);
  box-shadow: 0 18px 40px rgba(42, 26, 16, 0.12);
}

.ivf-update__img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.ivf-update:hover .ivf-update__img {
  transform: scale(1.03);
}

/* 赞评数字变长（线上数据）时，“在 Instagram 查看” 自动换到下一行，不会撑破卡片 */
.ivf-update__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 10px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--ipg-line-strong);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.ivf-update__stats {
  display: inline-flex;
  gap: 12px;
  color: rgba(60, 36, 21, 0.76);
  font-variant-numeric: tabular-nums;
}

.ivf-update__stat {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ivf-update__icon {
  flex: none;
  width: 14px;
  height: 14px;
  color: var(--ipg-maple-deep);
}

.ivf-update__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ipg-accent);
}

/* 站外链接：文字后面加一个右上箭头（CSS 画的，不进页面文字） */
.ivf-update__cta::after {
  content: '';
  flex: none;
  width: 9px;
  height: 9px;
  background: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M1.5 8.5 8.5 1.5M3 1.5h5.5V7' fill='none' stroke='%23000' stroke-width='1.4'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M1.5 8.5 8.5 1.5M3 1.5h5.5V7' fill='none' stroke='%23000' stroke-width='1.4'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

.ivf-update:hover .ivf-update__cta {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* ---------- 国际家庭 / 权威页面：两栏编辑式 ---------- */
.ivf-next {
  display: grid;
}

.ivf-next__col {
  padding-bottom: 40px;
}

.ivf-next__col + .ivf-next__col {
  padding: 40px 0 0;
  border-top: 1px solid var(--ipg-line-strong);
}

@media (min-width: 900px) {
  .ivf-next {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ivf-next__col {
    padding: 0 56px 0 0;
  }

  .ivf-next__col + .ivf-next__col {
    padding: 0 0 0 56px;
    border-top: 0;
    border-left: 1px solid var(--ipg-line-strong);
  }
}

@media (min-width: 1024px) {
  .ivf-next__col {
    padding-right: 80px;
  }

  .ivf-next__col + .ivf-next__col {
    padding-left: 80px;
  }
}

.ivf-next__title {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.2;
}

@media (min-width: 1024px) {
  .ivf-next__title {
    font-size: 36px;
  }
}

:lang(zh) .ivf-next__title {
  font-size: 24px;
  line-height: 1.45;
}

@media (min-width: 1024px) {
  :lang(zh) .ivf-next__title {
    font-size: 30px;
  }
}

.ivf-next__text {
  margin-top: 14px;
}

.ivf-next__title + .ivf-next__text {
  margin-top: 22px;
}

.ivf-next__links {
  margin-top: 26px;
  border-top: 1px solid var(--ipg-line-strong);
}

.ivf-next__links > li {
  border-bottom: 1px solid var(--ipg-line);
}

.ivf-next__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 68px;
  padding-block: 14px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-bark);
  transition: color 0.2s ease;
}

:lang(zh) .ivf-next__link {
  font-size: 19px;
  line-height: 1.5;
}

.ivf-next__link:hover {
  color: var(--ipg-accent);
}

.ivf-next__arrow {
  flex: none;
  width: 20px;
  height: 20px;
  color: var(--ipg-accent);
  transition: transform 0.2s ease;
}

.ivf-next__link:hover .ivf-next__arrow {
  transform: translateX(4px);
}

/* ---------- 常见问题（与卵子捐赠页同一种排法） ---------- */
.ivf-faq-grid {
  display: grid;
  gap: 32px;
}

@media (min-width: 1024px) {
  .ivf-faq-grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 88px;
    align-items: start;
  }

  .ivf-faq-grid__head {
    position: sticky;
    top: 180px;
  }

  :lang(zh) .ipg-faq__q {
    font-size: 20px;
  }
}

/* ---------- 结尾 CTA（深色） ---------- */
.ivf-cta {
  text-align: center;
}

/* 结尾通栏比普通色带高一点，标题放大，收住整页 */
@media (min-width: 1024px) {
  .ivf-cta {
    padding-block: 104px 112px;
  }

  .ivf-cta__title {
    font-size: 54px;
  }

  :lang(zh) .ivf-cta__title {
    font-size: 42px;
  }
}

.ivf-cta__rings {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.ivf-cta__inner {
  position: relative;
}

.ivf-cta__title {
  max-width: 17em;
  margin-inline: auto;
}

:lang(zh) .ivf-cta__title {
  max-width: 13em;
}

.ivf-cta__body {
  max-width: 36em;
  margin: 20px auto 0;
  color: rgba(250, 241, 224, 0.84);
}

.ivf-cta__actions {
  justify-content: center;
  margin-top: 36px;
}

/* ---------- 减少动效 ---------- */
@media (prefers-reduced-motion: reduce) {
  .ivf-update__img,
  .ivf-next__link,
  .ivf-next__arrow {
    transition: none;
  }

  .ivf-update:hover .ivf-update__img,
  .ivf-next__link:hover .ivf-next__arrow {
    transform: none;
  }
}
</style>

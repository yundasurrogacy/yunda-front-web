<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import DisclosureGroup from '@/components/base/DisclosureGroup.vue'
import OptimizedPicture from '@/components/base/OptimizedPicture.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgProofBand from '@/components/ip-guide/IpgProofBand.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

/**
 * 2026-12-12（第二批版式重做，用户批准“开始优化1-10”）：改用 assets/css/ip-guide.css 的 ipg- 共用版式，
 * 与费用、流程、法律保险托管三页同一套视觉。文案不变；只改了更新日期和 WebPage 的 dateModified（第 3 项）。
 * 去掉滚动渐显（第 5 项）：内容不依赖 JS 就可见。首屏照片改用缩小后的副本（第 4 项）。
 */

const localePath = useLocalePath()
const { locale } = useI18n()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
const pagePath = '/egg-donation'

const translations = {
  en: {
    seoTitle: 'Egg Donor Surrogacy Costs in California | Yunda Surrogacy',
    seoDescription:
      'Understand California egg donor surrogacy costs, donor and IVF fees, screening, fresh vs. frozen eggs, timelines, and next steps for intended parents.',
    breadcrumbParent: 'For Intended Parents',
    breadcrumbCurrent: 'Egg Donor Surrogacy',
    heroEyebrow: 'Donor egg planning + gestational surrogacy',
    heroTitle: 'Egg Donor Surrogacy: A Guide for Intended Parents',
    heroLead:
      'Egg donor surrogacy combines two separate parts of family building: donor eggs are used to create embryos through IVF, and a gestational surrogate carries the pregnancy. The egg donor and surrogate are different people.',
    heroBody:
      'Yunda Surrogacy helps intended parents organize the handoffs between donor resources, IVF clinics, embryo planning, surrogate matching, legal coordination, insurance review, and cross-border logistics. Medical decisions and donor eligibility determinations stay with the responsible clinics and qualified professionals.',
    heroPrimary: 'Discuss Your Donor Egg Plan',
    heroSecondary: 'See IVF Clinic Coordination',
    heroAlt: 'Surrogate smiling while holding a positive pregnancy test',
    roleTitle: 'When Donor Eggs May Be Part of Your Surrogacy Plan',
    roleBody1:
      'An IVF physician may discuss donor eggs when using an intended parent’s eggs is not possible, is not preferred, or is unlikely to fit the medical plan. Donor eggs may also be part of the path for single fathers, two-dad families, and other intended parents who need an egg source to create embryos.',
    roleBody2:
      'The decision is personal and medical. Your physician evaluates the clinical factors. Yunda Surrogacy helps you prepare questions, understand which provider owns each decision, and coordinate the plan after your clinic gives guidance.',
    roleCardTitle: 'Who owns each decision?',
    roles: [
      {
        title: 'IVF clinic',
        body: 'Evaluates the medical plan, explains clinic acceptance requirements, creates embryos, and advises on embryo testing and transfer.',
      },
      {
        title: 'Donor program or egg bank',
        body: 'Provides donor information and manages its donor process, records, and availability.',
      },
      {
        title: 'Genetic counselor and attorney',
        body: 'Explain genetic findings, identity and contact expectations, consent, and legal implications when needed.',
      },
      {
        title: 'Yunda Surrogacy',
        body: 'Coordinates communication, timing, documents, surrogate matching, and the broader surrogacy journey.',
      },
    ],
    processTitle: 'How Donor Egg Surrogacy Moves From Planning to Transfer',
    processIntro:
      'The exact order depends on your clinic, embryo status, donor path, and legal plan. These four stages show the handoffs most intended parents need to coordinate.',
    processLink: 'See the full surrogacy process',
    processSteps: [
      {
        label: 'Step 1',
        title: 'Define the family-building plan',
        body: 'Start with your family goals, existing embryos or records, preferred clinic, donor needs, timeline, location, and questions about future family size. This gives the clinic and coordination team the same starting point.',
        img: '/images/pages/surrogacy-process/step-01.png',
        avif: '/images/pages/surrogacy-process/step-01.avif',
        alt: 'Intended parents discussing their family-building plan',
        width: 1536,
        height: 1024,
      },
      {
        label: 'Step 2',
        title: 'Choose a donor path and complete screening',
        body: 'Compare a known donor, fresh donor cycle, or frozen donor eggs with your clinic. The clinic and donor program confirm required medical records, infectious-disease testing, genetic review, counseling, and other case-specific steps.',
        img: '/images/pages/surrogacy-process/step-02.png',
        avif: '/images/pages/surrogacy-process/step-02.avif',
        alt: 'Fertility clinician explaining embryo and treatment planning',
        width: 1536,
        height: 1024,
      },
      {
        label: 'Step 3',
        title: 'Create and review embryos with your IVF clinic',
        body: 'The IVF clinic manages fertilization, embryo culture, freezing, and any discussion of PGT-A or other testing. Outcomes vary by donor, sperm source, laboratory, and treatment plan, so the clinic—not an agency—should explain expected ranges and next decisions.',
        img: '/images/pages/surrogacy-process/step-03.png',
        avif: '/images/pages/surrogacy-process/step-03.avif',
        alt: 'Intended parents meeting with a surrogacy coordinator',
        width: 1536,
        height: 1024,
      },
      {
        label: 'Step 4',
        title: 'Align embryos, surrogate matching, and transfer readiness',
        body: 'Once the clinic confirms the embryo plan, Yunda Surrogacy coordinates the handoff to gestational-carrier matching and the wider process. Medical clearance, legal agreements, insurance review, escrow planning, and transfer scheduling must be completed in the order required for your case.',
        img: '/images/pages/surrogacy-process/step-05.png',
        avif: '/images/pages/surrogacy-process/step-05.avif',
        alt: 'Intended parents reviewing legal and surrogacy documents',
        width: 1536,
        height: 1024,
      },
    ],
    selectionTitle: 'How Intended Parents Can Compare Egg Donor Options',
    selectionIntro:
      'A donor profile is only one part of the decision. Medical records, professional review, identity expectations, clinic fit, timing, and legal documents all matter.',
    selectionCards: [
      {
        title: 'Start with medical and genetic review',
        body: 'Look beyond a profile photo or a short biography. Ask the clinic and donor program which health records, family history, infectious-disease testing, and genetic screening are available and who will interpret them. If a finding needs explanation, request a qualified genetic counselor or physician.',
        bullets: [
          'Clinic eligibility and required records',
          'Personal and family medical history',
          'Infectious-disease screening and testing',
          'Genetic screening and counseling needs',
        ],
        img: '/images/pages/egg-donation/fertility-medication.jpg',
        avif: '/images/pages/egg-donation/fertility-medication.avif',
        alt: 'Surrogate holding fertility medication',
        width: 1080,
        height: 1920,
      },
      {
        title: 'Clarify identity, contact, and practical fit',
        body: 'Discuss whether the program describes the arrangement as known, identity-release, or another contact model. Policies and laws can change what information is available later, so review expectations with the donor program and attorney. Then compare availability, location, scheduling, travel, and whether the plan fits your clinic.',
        bullets: [
          'Future identity and contact expectations',
          'Donor location and clinic compatibility',
          'Fresh-cycle timing or frozen-egg availability',
          'Legal documents, consent, and record access',
        ],
        img: '/images/pages/egg-donation/embryo-monitor.jpg',
        avif: '/images/pages/egg-donation/embryo-monitor.avif',
        alt: 'Embryo image displayed on a fertility laboratory monitor',
        width: 1265,
        height: 905,
      },
    ],
    comparisonTitle: 'Fresh vs. Frozen Donor Eggs for Surrogacy',
    comparisonIntro:
      'Neither option is automatically right for every family. Your clinic’s experience, donor availability, desired family size, sperm plan, budget, and timing all matter. Use this table to prepare for a physician conversation—not to choose treatment on your own.',
    comparisonFactor: 'Factor',
    comparisonFresh: 'Fresh donor cycle',
    comparisonFrozen: 'Frozen donor eggs',
    comparisonRows: [
      {
        factor: 'Availability',
        fresh: 'Depends on matching, screening, and scheduling a donor.',
        frozen: 'A cohort may already be stored and available through an egg bank.',
      },
      {
        factor: 'Coordination',
        fresh: 'Requires stimulation, monitoring, retrieval, and clinic scheduling.',
        frozen: 'Avoids coordinating a new retrieval cycle, but shipping and thaw planning may apply.',
      },
      {
        factor: 'Number of eggs',
        fresh: 'Retrieval yield is not known in advance and varies by cycle.',
        frozen: 'The purchased or allocated cohort size is usually known before use.',
      },
      {
        factor: 'Family-building plan',
        fresh: 'May provide more eggs from one retrieval, but no embryo outcome is guaranteed.',
        frozen: 'Cohort size may be smaller; ask how this fits one-child or sibling goals.',
      },
      {
        factor: 'Cost variables',
        fresh: 'Donor compensation, travel, medication, monitoring, retrieval, program, lab, and legal costs may apply.',
        frozen: 'Cohort, egg-bank, shipping, storage, thaw, fertilization, lab, and legal costs may apply.',
      },
      {
        factor: 'Questions for the clinic',
        fresh: 'Ask about expected retrieval range, cancellation policy, coordination, and total cycle costs.',
        frozen: 'Ask about thaw experience, cohort terms, shipping, fertilization method, and clinic-specific outcomes.',
      },
    ],
    clinicLink: 'Review IVF clinic coordination',
    costLink: 'See the surrogacy cost guide',
    planningTitle: 'What Can Change the Timeline and Budget',
    planningBody:
      'California egg donor surrogacy costs are best planned by separating donor-program or egg-bank fees, IVF clinic and laboratory fees, legal work, insurance review, escrow, surrogate-related costs, and case-dependent travel or newborn expenses. The current 2026 Yunda Surrogacy figure of $142,750 is an intended-parent project-planning reference for the broader surrogacy program. It is not surrogate income, a final quote, or proof of insurance coverage. Donor and IVF clinic fees may be separate and should be itemized by the clinic or donor program. There is no single donor egg surrogacy timeline or fixed total price. The plan also changes with donor availability, screening, clinic schedules, embryo creation, legal work, insurance review, escrow funding, surrogate matching, transfer readiness, travel, and whether another cycle is needed.',
    planningCards: [
      {
        title: 'Embryo status',
        body: 'Existing embryos create a different starting point from a family that still needs a donor and IVF clinic.',
      },
      {
        title: 'Donor path',
        body: 'A known donor, fresh cycle, or frozen cohort has different screening, scheduling, document, and cost dependencies.',
      },
      {
        title: 'Clinic and surrogate timing',
        body: 'Embryo readiness and gestational-carrier matching can overlap in some cases, but the clinic, agency, and attorneys should approve the sequence.',
      },
      {
        title: 'International logistics',
        body: 'Travel, document review, embryo shipping, local law, and clinic requirements may add lead time. Use qualified shipping, clinic, and legal professionals.',
      },
    ],
    inclusiveLink: 'Explore LGBTQ+ and single-parent family-building paths',
    checklistTitle: 'What to Prepare Before Your First Conversation',
    checklistIntro:
      'You do not need a finished plan. Bring what you know so the next questions can be organized around your clinic, donor path, embryos, location, and budget.',
    checklistItems: [
      'Your current clinic, physician, and embryo status, if any',
      'Whether you are considering a known donor, fresh donor, or frozen eggs',
      'Relevant records your clinic has asked you to collect',
      'Your family-size goals and any sibling planning questions',
      'Preferred timing, donor location, and travel constraints',
      'Questions about identity release, future contact, and record access',
      'A working budget for donor, IVF, legal, insurance, escrow, travel, and surrogacy costs',
      'The countries or states involved in embryo creation, transfer, pregnancy, and birth',
    ],
    checklistCta:
      'We can help you organize the next questions and connect the donor-egg plan to the broader surrogacy journey.',
    trustUpdated: 'Last updated: December 12, 2026',
    trustReviewed: 'Reviewed by Kayla Luo, Vice President, North America',
    trustNote:
      'Reviewed for Yunda Surrogacy’s coordination scope. Yunda Surrogacy provides education and coordination; it does not provide IVF treatment, donor medical approval, genetic counseling, legal advice, insurance advice, or escrow services.',
    sourceFdaOverview: 'U.S. FDA: Reproductive tissue donation',
    sourceFdaTesting: 'U.S. FDA: Donor testing requirements',
    sourceSart: 'SART: Fresh or frozen donor eggs',
    sourceAsrmGc: 'ASRM: Gestational carrier policy in the U.S.',
    faqTitle: 'Egg Donor Surrogacy FAQ',
    faqs: [
      {
        q: 'What is egg donor surrogacy?',
        a: 'Egg donor surrogacy uses an egg donor’s eggs to create embryos through IVF. A separate gestational surrogate carries the pregnancy and does not provide the egg.',
      },
      {
        q: 'Whose eggs are used in gestational surrogacy?',
        a: 'The embryo is created through IVF with an intended parent’s eggs or with donor eggs. The gestational surrogate does not provide the egg; ASRM describes a gestational carrier as a person who carries an IVF embryo and is not the genetic parent of the child. Traditional surrogacy, which relies on the carrier’s own egg instead of IVF, is a separate arrangement that ASRM notes raises distinct legal and ethical questions. Whether your own eggs or donor eggs fit your plan is a decision for your IVF physician.',
      },
      {
        q: 'Who decides whether donor eggs are medically appropriate?',
        a: 'A reproductive endocrinologist or IVF physician should evaluate the medical plan. Yunda Surrogacy can help intended parents prepare questions and coordinate next steps after the clinic provides guidance.',
      },
      {
        q: 'Who screens an egg donor?',
        a: 'The responsible clinic, donor program, egg bank, laboratory, and other qualified professionals handle the screening and donor-eligibility steps required for the case. FDA rules cover communicable-disease screening and testing for donated reproductive tissue, while clinics may require additional medical, genetic, and psychosocial evaluation.',
      },
      {
        q: 'Is a fresh donor cycle better than frozen donor eggs?',
        a: 'Not for every family. Fresh and frozen paths differ in availability, coordination, cohort size, cost structure, and clinic procedures. Ask your clinic to compare the options using its laboratory experience and your family-building goals.',
      },
      {
        q: 'How many embryos will donor eggs create?',
        a: 'No agency can promise an embryo number. Results vary with the eggs, sperm source, laboratory, fertilization, embryo development, and any testing. Your IVF clinic should explain a case-specific expected range and the limits of that estimate.',
      },
      {
        q: 'How much does donor egg surrogacy cost?',
        a: 'California donor egg surrogacy costs may include donor-program or egg-bank fees, donor compensation where applicable, medication, monitoring, retrieval, laboratory work, shipping or storage, legal work, IVF treatment, surrogate-related costs, insurance review, escrow, travel, and agency coordination. The current 2026 Yunda Surrogacy figure of $142,750 is an intended-parent planning reference for the broader surrogacy program, not a donor-egg quote, surrogate income, final quote, or proof of insurance coverage. Request an itemized plan that separates donor and IVF costs from the broader surrogacy budget.',
      },
      {
        q: 'Can international intended parents complete parts of the process remotely?',
        a: 'Many planning and coordination steps may be handled remotely, but travel, clinic, shipping, legal, and document requirements depend on the countries, states, providers, and treatment plan involved. Confirm the route with the clinic, attorney, and qualified transport professionals before moving reproductive tissue.',
      },
      {
        q: 'Should we choose a donor before matching with a surrogate?',
        a: 'Many families create embryos before final surrogate matching, while some coordination steps can overlap. The right order depends on clinic requirements, embryo status, agency process, legal preparation, and timing. Yunda Surrogacy can help align those handoffs without replacing professional approval.',
      },
    ],
    finalTitle: 'Connect Your Donor Egg Plan to the Full Surrogacy Journey',
    finalBody:
      'Tell us where you are now—choosing a clinic, comparing donor paths, creating embryos, or preparing for surrogate matching. We will help you organize the right next questions.',
    finalCta: 'Discuss Your Donor Egg Plan',
  },
  zh: {
    seoTitle: '加州捐卵代孕费用与规划指南｜Yunda Surrogacy',
    seoDescription: '了解加州捐卵代孕费用、供卵与 IVF 费用边界、供体筛查、新鲜与冷冻卵子、时间线及准父母下一步规划。',
    breadcrumbParent: '准父母',
    breadcrumbCurrent: '捐卵代孕',
    heroEyebrow: '供卵规划 + 妊娠代孕',
    heroTitle: '捐卵代孕：准父母完整规划指南',
    heroLead:
      '捐卵代孕包含两个彼此独立的环节：通过 IVF 使用捐赠卵子建立胚胎，再由妊娠代孕妈妈怀孕。卵子捐赠者和代孕妈妈不是同一个人。',
    heroBody:
      'Yunda Surrogacy（孕达代孕）帮助准父母衔接供卵资源、IVF 诊所、胚胎规划、代孕妈妈匹配、法律协调、保险审查和跨境安排。医疗决策与供体资格认定由负责的诊所和合格专业人士完成。',
    heroPrimary: '沟通你的供卵计划',
    heroSecondary: '查看 IVF 诊所协调',
    heroAlt: '代孕妈妈手持阳性验孕棒微笑',
    roleTitle: '供卵何时可能成为代孕计划的一部分',
    roleBody1:
      '当使用准父母自身卵子不可行、不符合个人选择或可能不适合医疗方案时，IVF 医生可能会与家庭讨论供卵。单身父亲、男同性伴侣及其他需要卵子来源建立胚胎的准父母，也可能把供卵纳入路径。',
    roleBody2:
      '这是个人与医疗层面的决定。医生负责评估临床因素；Yunda Surrogacy 帮助你整理问题、明确各专业方的职责，并在诊所给出意见后协调后续计划。',
    roleCardTitle: '每项决定由谁负责？',
    roles: [
      { title: 'IVF 诊所', body: '评估医疗方案、说明诊所接收要求、建立胚胎，并就胚胎检测和移植提供医疗意见。' },
      { title: '供卵项目或卵子库', body: '提供供体信息，并管理自身的供体流程、记录和可用情况。' },
      { title: '遗传咨询师与律师', body: '在需要时解释遗传发现、身份与联系预期、知情同意及法律影响。' },
      { title: 'Yunda Surrogacy', body: '协调沟通、时间、文件、代孕妈妈匹配及更完整的代孕旅程。' },
    ],
    processTitle: '捐卵代孕如何从规划走到移植',
    processIntro: '具体顺序取决于诊所、胚胎状态、供卵路径与法律方案。以下四个阶段展示准父母通常需要协调的交接点。',
    processLink: '查看完整代孕流程',
    processSteps: [
      {
        label: '步骤 1',
        title: '明确家庭建立方案',
        body: '先梳理家庭目标、现有胚胎或记录、首选诊所、供卵需求、时间、所在地和未来子女数量规划，让诊所与协调团队从同一信息起点开始。',
        img: '/images/pages/surrogacy-process/step-01.png',
        avif: '/images/pages/surrogacy-process/step-01.avif',
        alt: '准父母讨论家庭建立方案',
        width: 1536,
        height: 1024,
      },
      {
        label: '步骤 2',
        title: '选择供卵路径并完成筛查',
        body: '与诊所比较已知供体、新鲜供卵周期或冷冻卵子。诊所与供卵项目确认所需病历、传染病检测、遗传审核、咨询及其他个案步骤。',
        img: '/images/pages/surrogacy-process/step-02.png',
        avif: '/images/pages/surrogacy-process/step-02.avif',
        alt: '生殖医生向准父母解释胚胎和治疗规划',
        width: 1536,
        height: 1024,
      },
      {
        label: '步骤 3',
        title: '由 IVF 诊所建立并评估胚胎',
        body: 'IVF 诊所负责受精、胚胎培养、冷冻，以及 PGT-A 或其他检测的讨论。结果会受到供体、精子来源、实验室和治疗方案影响，应由诊所而非机构说明预期范围和下一步。',
        img: '/images/pages/surrogacy-process/step-03.png',
        avif: '/images/pages/surrogacy-process/step-03.avif',
        alt: '准父母与代孕协调人员沟通',
        width: 1536,
        height: 1024,
      },
      {
        label: '步骤 4',
        title: '衔接胚胎、匹配与移植准备',
        body: '诊所确认胚胎方案后，Yunda Surrogacy 协调进入妊娠代孕妈妈匹配和后续流程。医疗清关、法律协议、保险审查、托管规划与移植排期须按个案要求完成。',
        img: '/images/pages/surrogacy-process/step-05.png',
        avif: '/images/pages/surrogacy-process/step-05.avif',
        alt: '准父母查看法律和代孕流程文件',
        width: 1536,
        height: 1024,
      },
    ],
    selectionTitle: '准父母如何比较卵子捐赠方案',
    selectionIntro: '供体资料只是决定的一部分。医疗记录、专业审核、身份预期、诊所适配、时间和法律文件都需要一起考虑。',
    selectionCards: [
      {
        title: '先看医疗与遗传审核',
        body: '不要只看照片或简短介绍。向诊所和供卵项目确认可获得哪些健康记录、家族史、传染病检测和遗传筛查，以及由谁解读。若发现需要说明，应请合格遗传咨询师或医生参与。',
        bullets: ['诊所接收要求与所需记录', '个人与家族病史', '传染病筛查和检测', '遗传筛查与咨询需求'],
        img: '/images/pages/egg-donation/fertility-medication.jpg',
        avif: '/images/pages/egg-donation/fertility-medication.avif',
        alt: '代孕妈妈手持生殖治疗药物',
        width: 1080,
        height: 1920,
      },
      {
        title: '明确身份、联系与实际适配',
        body: '确认项目如何描述已知、可披露身份或其他联系模式。政策和法律可能影响未来可获得的信息，因此应与供卵项目及律师确认预期，再比较可用情况、所在地、排期、旅行及诊所适配。',
        bullets: ['未来身份与联系预期', '供体所在地与诊所适配', '新鲜周期排期或冷冻卵子可用性', '法律文件、同意与记录获取'],
        img: '/images/pages/egg-donation/embryo-monitor.jpg',
        avif: '/images/pages/egg-donation/embryo-monitor.avif',
        alt: '生殖实验室显示器上的胚胎影像',
        width: 1265,
        height: 905,
      },
    ],
    comparisonTitle: '捐卵代孕中的新鲜卵子与冷冻卵子',
    comparisonIntro:
      '没有一种方案对所有家庭都更好。诊所经验、供体可用性、家庭规模目标、精子方案、预算与时间都会影响选择。请把本表用于准备医生沟通，而不是自行决定治疗。',
    comparisonFactor: '比较因素',
    comparisonFresh: '新鲜供卵周期',
    comparisonFrozen: '冷冻捐赠卵子',
    comparisonRows: [
      { factor: '可用性', fresh: '取决于供体匹配、筛查和排期。', frozen: '卵子库可能已有储存并可用的卵子批次。' },
      { factor: '协调', fresh: '需要促排、监测、取卵及诊所排期。', frozen: '无需安排新的取卵周期，但可能涉及运输与解冻计划。' },
      { factor: '卵子数量', fresh: '取卵数量无法提前确定，并会因周期而异。', frozen: '购买或分配的批次大小通常在使用前已知。' },
      { factor: '家庭规模规划', fresh: '一次取卵可能获得更多卵子，但不保证胚胎结果。', frozen: '批次数量可能较少，应询问是否符合单胎或同胞规划。' },
      { factor: '费用变量', fresh: '可能涉及供体补偿、旅行、药物、监测、取卵、项目、实验室和法律费用。', frozen: '可能涉及批次、卵子库、运输、储存、解冻、受精、实验室和法律费用。' },
      { factor: '向诊所提问', fresh: '询问预计取卵范围、取消政策、协调方式和周期总费用。', frozen: '询问解冻经验、批次条款、运输、受精方式和诊所个案结果。' },
    ],
    clinicLink: '查看 IVF 诊所协调',
    costLink: '查看代孕费用指南',
    planningTitle: '哪些因素会改变时间线与预算',
    planningBody:
      '加州捐卵代孕费用应分开规划供卵项目或卵子库费用、IVF 诊所与实验室费用、法律工作、保险审查、托管、代孕相关费用，以及个案所需的旅行或新生儿费用。当前 2026 年 Yunda Surrogacy 的 $142,750 是更完整代孕项目的准父母规划预估，不是代孕妈妈收入、供卵最终报价或保险承保依据。供卵与 IVF 费用可能另计，应由诊所或供卵项目提供明细。捐卵代孕没有统一时间线或固定总价，供体可用性、筛查、诊所排期、胚胎建立、法律工作、保险审查、托管入金、代孕妈妈匹配、移植准备、旅行以及是否需要额外周期都会影响计划。',
    planningCards: [
      { title: '胚胎状态', body: '已有胚胎的起点，与仍需寻找供体和 IVF 诊所的家庭不同。' },
      { title: '供卵路径', body: '已知供体、新鲜周期或冷冻批次各有不同的筛查、排期、文件和费用依赖。' },
      { title: '诊所与匹配时间', body: '胚胎准备与代孕妈妈匹配有时可以重叠，但顺序应由诊所、机构与律师共同确认。' },
      { title: '跨境安排', body: '旅行、文件审核、胚胎运输、当地法律与诊所要求可能增加时间，应使用合格运输、诊所与法律专业方。' },
    ],
    inclusiveLink: '查看 LGBTQ+ 与单身准父母路径',
    checklistTitle: '首次沟通前可以准备什么',
    checklistIntro: '你不需要先拥有完整方案。带上已知信息，我们可以围绕诊所、供卵路径、胚胎、地区和预算整理下一步问题。',
    checklistItems: [
      '现有诊所、医生与胚胎状态（如有）',
      '是否考虑已知供体、新鲜供卵或冷冻卵子',
      '诊所要求收集的相关记录',
      '家庭规模目标和同胞规划问题',
      '期望时间、供体地区和旅行限制',
      '关于身份披露、未来联系和记录获取的问题',
      '供卵、IVF、法律、保险、托管、旅行和代孕的初步预算',
      '胚胎建立、移植、孕期和出生涉及的国家或州',
    ],
    checklistCta: '我们可以帮你整理下一步问题，并把供卵计划接入更完整的代孕旅程。',
    trustUpdated: '最后更新：2026年12月12日',
    trustReviewed: 'Kayla Luo（北美区副总裁）审阅',
    trustNote:
      '本页按 Yunda Surrogacy 协调服务范围审阅。Yunda Surrogacy 提供教育与协调，不提供 IVF 治疗、供体医疗批准、遗传咨询、法律建议、保险建议或托管服务。',
    sourceFdaOverview: '美国 FDA：生殖组织捐赠',
    sourceFdaTesting: '美国 FDA：供体检测要求',
    sourceSart: 'SART：新鲜或冷冻捐赠卵子',
    sourceAsrmGc: 'ASRM：美国妊娠载体政策',
    faqTitle: '捐卵代孕常见问题',
    faqs: [
      { q: '什么是捐卵代孕？', a: '捐卵代孕使用卵子捐赠者的卵子，通过 IVF 建立胚胎，再由独立的妊娠代孕妈妈怀孕；代孕妈妈不提供卵子。' },
      { q: '妊娠代孕使用谁的卵子？', a: '胚胎通过 IVF 使用准父母本人的卵子或捐赠卵子建立。妊娠代孕妈妈不提供卵子；ASRM 将妊娠载体描述为孕育 IVF 胚胎、但不是孩子遗传学父母的人。传统代孕不经过 IVF，而是使用代孕者本人的卵子，属于另一种安排，ASRM 指出它会带来不同的法律和伦理问题。使用自己的卵子还是捐赠卵子，应由 IVF 医生评估。' },
      { q: '谁来判断供卵是否适合医疗方案？', a: '应由生殖内分泌医生或 IVF 医生评估医疗方案。诊所给出意见后，Yunda Surrogacy 可以帮助准父母整理问题并协调下一步。' },
      { q: '谁负责筛查卵子捐赠者？', a: '负责的诊所、供卵项目、卵子库、实验室及其他合格专业人士完成个案所需的筛查与供体资格步骤。FDA 规则涵盖捐赠生殖组织的传染病筛查与检测，诊所还可能要求额外医疗、遗传及心理社会评估。' },
      { q: '新鲜供卵一定比冷冻卵子好吗？', a: '并非对所有家庭如此。两种路径在可用性、协调、批次数量、费用结构和诊所流程上不同，应让诊所结合其实验室经验和你的家庭目标进行比较。' },
      { q: '捐赠卵子能建立多少胚胎？', a: '任何机构都不能保证胚胎数量。结果会受卵子、精子来源、实验室、受精、胚胎发育和检测影响。IVF 诊所应说明个案预期范围及其局限。' },
      { q: '捐卵代孕需要多少费用？', a: '加州捐卵代孕总费用可能包括供卵项目或卵子库、适用的供体补偿、药物、监测、取卵、实验室、运输或储存、法律、IVF、代孕相关费用、保险审查、托管、旅行和机构协调。当前 2026 年 Yunda Surrogacy 的 $142,750 是更完整代孕项目的准父母规划参考，不是供卵报价、代孕妈妈收入、最终报价或保险承保依据。建议把供卵/IVF 与更完整代孕预算分开列项。' },
      { q: '国际准父母可以远程完成部分流程吗？', a: '很多规划和协调可以远程进行，但旅行、诊所、运输、法律和文件要求取决于涉及的国家、州、专业方与治疗方案。移动生殖组织前应由诊所、律师和合格运输专业方确认路线。' },
      { q: '应该先选供体还是先匹配代孕妈妈？', a: '很多家庭会在最终匹配前建立胚胎，部分协调也可能重叠。正确顺序取决于诊所要求、胚胎状态、机构流程、法律准备和时间。Yunda Surrogacy 可帮助衔接，但不能替代专业批准。' },
    ],
    finalTitle: '把供卵计划接入完整代孕旅程',
    finalBody: '告诉我们你目前在哪一步——选择诊所、比较供卵路径、建立胚胎或准备匹配。我们会帮助你整理正确的下一步问题。',
    finalCta: '沟通你的供卵计划',
  },
}

const c = computed(() => translations[locale.value as 'en' | 'zh'] || translations.en)

const breadcrumbItems = computed(() => [
  { label: c.value.breadcrumbParent, to: '/intended-parents' },
  { label: c.value.breadcrumbCurrent },
])

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: pagePath,
  name: c.value.heroTitle,
  description: c.value.seoDescription,
  dateModified: '2026-12-12',
  about: 'Egg donor gestational surrogacy and donor egg planning for intended parents',
  audience: 'Intended parents',
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  service: {
    name: locale.value === 'zh' ? '供卵妊娠代孕协调' : 'Egg Donor Gestational Surrogacy Coordination',
    serviceType: locale.value === 'zh' ? '供卵代孕协调支持' : 'Egg donor gestational surrogacy coordination',
    audience: ['Intended parents', 'LGBTQ intended parents', 'single parents'],
    description: c.value.heroBody,
  },
  breadcrumbs: [
    { name: locale.value === 'zh' ? '首页' : 'Home', url: '/' },
    { name: c.value.breadcrumbParent, url: '/intended-parents' },
    { name: c.value.breadcrumbCurrent, url: pagePath },
  ],
  itemList: {
    name: c.value.processTitle,
    description: c.value.processIntro,
    items: c.value.processSteps.map((step, index) => ({
      position: index + 1,
      name: step.title,
      description: step.body,
      url: pagePath,
    })),
  },
}))

useHead(() => ({
  title: c.value.seoTitle,
  meta: [
    { name: 'description', content: c.value.seoDescription },
    { property: 'og:title', content: c.value.seoTitle },
    { property: 'og:description', content: c.value.seoDescription },
    { property: 'og:image', content: `${siteUrl.value}/images/pages/egg-donation/og.jpg` },
    { name: 'twitter:title', content: c.value.seoTitle },
    { name: 'twitter:description', content: c.value.seoDescription },
    { name: 'twitter:image', content: `${siteUrl.value}/images/pages/egg-donation/og.jpg` },
  ],
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-egg-donation-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="ipg egg-page">
    <AppHeader />
    <!-- 面包屑条：ipg-crumbs 让它融入页面（样式在 ip-guide.css），组件和条目不变 -->
    <BreadcrumbNav class="ipg-crumbs" :items="breadcrumbItems" />

    <main>
      <!-- 01 首屏：深色通栏；左边眉标、H1、两段导语和两个按钮，右边错位描边框里的实拍照（缩小后的副本，LCP 图片）；手机上照片排在按钮之后 -->
      <section class="ipg-band ipg-band--ink egg-hero">
        <span class="ipg-rings egg-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap egg-hero__grid">
          <div class="egg-hero__copy">
            <p class="ipg-eyebrow">
              {{ c.heroEyebrow }}
            </p>
            <h1 class="ipg-h1 egg-hero__title">
              {{ c.heroTitle }}
            </h1>
            <p class="ipg-lead egg-hero__lead">
              {{ c.heroLead }}
            </p>
            <p class="ipg-body egg-hero__body">
              {{ c.heroBody }}
            </p>
            <div class="ipg-btn-row egg-hero__actions">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ c.heroPrimary }}
              </NuxtLink>
              <NuxtLink :to="localePath('/partner-ivf-clinics')" class="ipg-btn ipg-btn--ghost">
                {{ c.heroSecondary }}
              </NuxtLink>
            </div>
          </div>

          <div class="ipg-frame egg-hero__frame">
            <picture class="egg-hero__picture">
              <source
                type="image/webp"
                srcset="/images/pages/egg-donation/hero-surrogate-clinic-480.webp 480w, /images/pages/egg-donation/hero-surrogate-clinic-800.webp 800w, /images/pages/egg-donation/hero-surrogate-clinic-1200.webp 1200w"
                sizes="(min-width: 1240px) 430px, (min-width: 1200px) 35vw, (min-width: 1024px) 324px, 92vw"
              >
              <img
                src="/images/pages/egg-donation/hero-surrogate-clinic-800.jpg"
                srcset="/images/pages/egg-donation/hero-surrogate-clinic-480.jpg 480w, /images/pages/egg-donation/hero-surrogate-clinic-800.jpg 800w, /images/pages/egg-donation/hero-surrogate-clinic-1200.jpg 1200w"
                sizes="(min-width: 1240px) 430px, (min-width: 1200px) 35vw, (min-width: 1024px) 324px, 92vw"
                width="1200"
                height="1600"
                :alt="c.heroAlt"
                fetchpriority="high"
                decoding="async"
                class="ipg-photo egg-hero__photo"
              >
            </picture>
            <!-- 照片上原有的小标签（原文保留），改成框上的浅色标签 -->
            <div class="egg-hero__caption" aria-hidden="true">
              <span>01</span>
              <span>Plan with clarity</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 审阅说明细带（第 2 项）：从页面下方移到首屏之后；参数不变，只改更新日期（第 3 项），加审阅人头像和简介链接 -->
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
              label: c.sourceFdaOverview,
              href: 'https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/what-you-should-know-reproductive-tissue-donation',
            },
            {
              label: c.sourceFdaTesting,
              href: 'https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/testing-donors-human-cells-tissues-and-cellular-and-tissue-based-products-hctp-specific-requirements',
            },
            {
              label: c.sourceSart,
              href: 'https://www.sart.org/patients/fyi-videos/donor-eggs-fresh-or-frozen/',
            },
            {
              label: c.sourceAsrmGc,
              href: 'https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/gestational-carrier-policy-in-the-united-states/',
            },
          ]"
        />
      </div>

      <!-- 02 供卵何时进入代孕计划：左边阅读栏，右边“每项决定由谁负责”细线表（角色 → 职责） -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap egg-role">
          <div class="egg-role__text">
            <p class="ipg-eyebrow egg-chapter" aria-hidden="true">
              02
            </p>
            <h2 class="ipg-h2 egg-h2">
              {{ c.roleTitle }}
            </h2>
            <p class="ipg-lead egg-role__lead">
              {{ c.roleBody1 }}
            </p>
            <p class="ipg-body egg-role__body">
              {{ c.roleBody2 }}
            </p>
          </div>
          <div class="egg-role__owners">
            <h3 class="ipg-h3 egg-role__title">
              {{ c.roleCardTitle }}
            </h3>
            <dl class="egg-owners">
              <div v-for="role in c.roles" :key="role.title" class="egg-owners__row">
                <dt class="egg-owners__role">
                  {{ role.title }}
                </dt>
                <dd class="egg-owners__duty">
                  {{ role.body }}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- 03 从规划到移植：深色通栏里的编号时间线；桌面四列横排，手机竖排；插图缩成带浅色衬边的小图 -->
      <section class="ipg-band ipg-band--ink egg-steps-band">
        <span class="ipg-rings egg-steps__rings" aria-hidden="true" />
        <div class="ipg-wrap egg-steps-wrap">
          <div class="ipg-head">
            <div>
              <p class="ipg-eyebrow egg-chapter" aria-hidden="true">
                03
              </p>
              <h2 class="ipg-h2 egg-h2">
                {{ c.processTitle }}
              </h2>
            </div>
            <p class="ipg-lead egg-steps__intro">
              {{ c.processIntro }}
            </p>
          </div>

          <ol class="ipg-timeline egg-steps">
            <li v-for="(step, index) in c.processSteps" :key="step.title" class="egg-step">
              <span class="ipg-node egg-step__node" aria-hidden="true">
                {{ index + 1 }}
              </span>
              <div class="egg-step__thumb">
                <OptimizedPicture
                  :src="step.img"
                  :avif-src="step.avif"
                  :alt="step.alt"
                  :width="step.width"
                  :height="step.height"
                  sizes="136px"
                  loading="lazy"
                  decoding="async"
                  picture-class="egg-step__picture"
                  img-class="egg-step__img"
                />
              </div>
              <p class="ipg-label egg-step__label">
                {{ step.label }}
              </p>
              <h3 class="ipg-h3 egg-step__title">
                {{ step.title }}
              </h3>
              <p class="ipg-body egg-step__body">
                {{ step.body }}
              </p>
            </li>
          </ol>

          <p class="egg-more egg-steps__more">
            <NuxtLink :to="localePath('/surrogacy-process')" class="ipg-link egg-arrow-link">
              {{ c.processLink }} <span class="egg-arrow" aria-hidden="true">→</span>
            </NuxtLink>
          </p>
        </div>
      </section>

      <!-- 04 比较供卵方案：两栏，每栏是小尺寸错位描边照片 + H3，下面是说明和勾选清单 -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <div>
              <p class="ipg-eyebrow egg-chapter" aria-hidden="true">
                04
              </p>
              <h2 class="ipg-h2 egg-h2">
                {{ c.selectionTitle }}
              </h2>
            </div>
            <p class="ipg-lead egg-intro">
              {{ c.selectionIntro }}
            </p>
          </div>

          <div class="egg-options">
            <article v-for="(card, index) in c.selectionCards" :key="card.title" class="egg-option">
              <div class="ipg-frame egg-option__frame">
                <OptimizedPicture
                  :src="card.img"
                  :avif-src="card.avif"
                  :alt="card.alt"
                  :width="card.width"
                  :height="card.height"
                  sizes="(min-width: 640px) 200px, 132px"
                  loading="lazy"
                  decoding="async"
                  picture-class="egg-option__picture"
                  :img-class="`ipg-photo egg-option__photo egg-option__photo--${index + 1}`"
                />
              </div>
              <h3 class="ipg-h3 egg-option__title">
                {{ card.title }}
              </h3>
              <p class="ipg-body egg-option__body">
                {{ card.body }}
              </p>
              <ul class="ipg-checklist egg-option__list">
                <li v-for="item in card.bullets" :key="item">
                  {{ item }}
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <!-- 05 新鲜与冷冻卵子：沙色底上的细线表格（不再是深色底里的白卡片）；手机上每行变成带列名的卡片 -->
      <section class="ipg-band ipg-band--sand">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <div>
              <p class="ipg-eyebrow egg-chapter" aria-hidden="true">
                05
              </p>
              <h2 id="egg-compare-title" class="ipg-h2 egg-h2">
                {{ c.comparisonTitle }}
              </h2>
            </div>
            <p class="ipg-lead egg-intro">
              {{ c.comparisonIntro }}
            </p>
          </div>

          <table class="ipg-table egg-compare" aria-labelledby="egg-compare-title">
            <thead>
              <tr>
                <th scope="col" class="egg-compare__factor-col">
                  {{ c.comparisonFactor }}
                </th>
                <th scope="col">
                  <span class="egg-compare__key egg-compare__key--fresh">{{ c.comparisonFresh }}</span>
                </th>
                <th scope="col">
                  <span class="egg-compare__key egg-compare__key--frozen">{{ c.comparisonFrozen }}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in c.comparisonRows" :key="row.factor">
                <th scope="row" class="egg-compare__factor">
                  {{ row.factor }}
                </th>
                <td class="egg-compare__cell">
                  <!-- 列名只在手机卡片里显示（复用表头的已有文字），桌面端由表头说明 -->
                  <span class="egg-compare__label egg-compare__key egg-compare__key--fresh">{{ c.comparisonFresh }}</span>
                  {{ row.fresh }}
                </td>
                <td class="egg-compare__cell">
                  <span class="egg-compare__label egg-compare__key egg-compare__key--frozen">{{ c.comparisonFrozen }}</span>
                  {{ row.frozen }}
                </td>
              </tr>
            </tbody>
          </table>

          <ul class="egg-links">
            <li>
              <NuxtLink :to="localePath('/partner-ivf-clinics')" class="ipg-link egg-arrow-link">
                {{ c.clinicLink }} <span class="egg-arrow" aria-hidden="true">→</span>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/surrogacy-cost')" class="ipg-link egg-arrow-link">
                {{ c.costLink }} <span class="egg-arrow" aria-hidden="true">→</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </section>

      <!-- 06 影响时间线与预算的因素：左边阅读栏放长段落，右边四个因素排成 2 × 2 细线网格 -->
      <section class="ipg-band ipg-band--cream">
        <div class="ipg-wrap egg-budget">
          <div class="egg-budget__text">
            <p class="ipg-eyebrow egg-chapter" aria-hidden="true">
              06
            </p>
            <h2 class="ipg-h2 egg-h2">
              {{ c.planningTitle }}
            </h2>
            <p class="ipg-body egg-budget__body">
              {{ c.planningBody }}
            </p>
            <p class="egg-more">
              <NuxtLink :to="localePath('/single-parents-lgbtq')" class="ipg-link egg-arrow-link">
                {{ c.inclusiveLink }} <span class="egg-arrow" aria-hidden="true">→</span>
              </NuxtLink>
            </p>
          </div>
          <ul class="egg-factors">
            <li v-for="card in c.planningCards" :key="card.title" class="egg-factor">
              <h3 class="ipg-h3 egg-factor__title">
                {{ card.title }}
              </h3>
              <p class="ipg-body egg-factor__text">
                {{ card.body }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- 07 首次沟通前的准备：左边两列勾选清单，右边原有的咨询面板 -->
      <section class="ipg-band ipg-band--sage">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <div>
              <p class="ipg-eyebrow egg-chapter" aria-hidden="true">
                07
              </p>
              <h2 class="ipg-h2 egg-h2">
                {{ c.checklistTitle }}
              </h2>
            </div>
            <p class="ipg-lead egg-intro">
              {{ c.checklistIntro }}
            </p>
          </div>

          <div class="egg-prepare">
            <ul class="ipg-checklist egg-prepare__list">
              <li v-for="item in c.checklistItems" :key="item">
                {{ item }}
              </li>
            </ul>
            <aside class="ipg-panel egg-prepare__panel">
              <p class="egg-prepare__cta">
                {{ c.checklistCta }}
              </p>
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary egg-prepare__btn">
                {{ c.heroPrimary }}
              </NuxtLink>
            </aside>
          </div>
        </div>
      </section>

      <!-- 08 常见问题：桌面端左边标题吸附，右边单列原生 details（答案始终在 HTML 里，第一条默认展开） -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap egg-faq">
          <div class="egg-faq__head">
            <p class="ipg-eyebrow egg-chapter" aria-hidden="true">
              08
            </p>
            <h2 class="ipg-h2 egg-h2">
              {{ c.faqTitle }}
            </h2>
          </div>
          <div class="egg-faq__list">
            <DisclosureGroup>
              <details
                v-for="(faq, index) in c.faqs"
                :key="faq.q"
                class="ipg-faq"
                :open="index === 0"
              >
                <summary>
                  <span class="ipg-faq__q">{{ faq.q }}</span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <div class="ipg-faq__a">
                  <p class="ipg-body ipg-reading">
                    {{ faq.a }}
                  </p>
                </div>
              </details>
            </DisclosureGroup>
          </div>
        </div>
      </section>

      <!-- 信任证明带（第 3 项）：共用组件，放在结尾 CTA 之前 -->
      <IpgProofBand tone="sand" />

      <!-- 结尾 CTA：深色通栏 + 同心圆，替换原来的粉彩渐变 -->
      <section class="ipg-band ipg-band--ink egg-cta">
        <span class="ipg-rings egg-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap egg-cta__inner">
          <h2 class="ipg-h2 egg-cta__title">
            {{ c.finalTitle }}
          </h2>
          <p class="ipg-lead egg-cta__lead">
            {{ c.finalBody }}
          </p>
          <div class="ipg-btn-row egg-cta__actions">
            <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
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
 * /egg-donation 页面样式（2026-12-12 第二批版式重做）
 * 共用版式在 assets/css/ip-guide.css（只读），这里只写本页的组合。覆盖共用样式的地方：
 * - .ipg-link：用 ::before 把点击区域扩到 44px 以上；本页链接文案里本来就有“→”，所以去掉共用的 CSS 箭头，避免出现两个箭头；
 * - .ipg-timeline：桌面端改成四列横排（节点在上），手机端保持竖排；
 * - .ipg-table：表头外的行标题改用展示字体；手机上每行变成一张带列名的卡片；
 * - .ipg-frame：手机上错位描边收到 10px，离屏幕边缘留出空隙；
 * - 中文页的编号优先用 Cormorant 数字，与英文页一致。
 */

/* ---------- 通用 ---------- */
.egg-h2 {
  margin-top: 16px;
}

@media (min-width: 1024px) {
  .egg-h2 {
    margin-top: 20px;
  }
}

/* 版块编号：只有数字的眉标（装饰，aria-hidden），用 Cormorant 数字放大到 18px，接在首屏照片标签的 01 之后 */
.egg-chapter {
  font-family: 'Cormorant', var(--font-display);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.06em;
  font-variant-numeric: lining-nums;
}

.egg-intro {
  color: rgba(60, 36, 21, 0.84);
}

.ipg-link {
  position: relative;
}

.ipg-link::before {
  content: '';
  position: absolute;
  inset: -12px -6px;
}

/* 文案自带“→”：去掉共用的 CSS 箭头；链接改成行内排版，换行时箭头紧跟最后一个词，每行都有下划线 */
.egg-arrow-link {
  display: inline;
  line-height: 1.9;
}

.egg-arrow-link::after {
  content: none;
}

.egg-arrow {
  display: inline-block;
  margin-left: 6px;
  font-weight: 400;
  transition: transform 0.2s ease;
}

.egg-arrow-link:hover .egg-arrow {
  transform: translateX(4px);
}

.egg-more {
  margin-top: 36px;
}

:is(.ipg-h1, .ipg-h2, .ipg-h3, .egg-owners__role, .egg-prepare__cta) {
  text-wrap: balance;
}

:is(.ipg-lead, .ipg-body, .ipg-faq__q, .egg-owners__duty, .egg-compare__cell) {
  text-wrap: pretty;
}

/* 中文换行：H1 和 H3 只在标点和空格处换行（“捐卵代孕：/ 准父母完整规划指南”“明确身份、/ 联系与实际适配”）；
 * H2 是 8–16 个字的无标点短句，用平衡换行分成两行（如“准父母如何比较 / 卵子捐赠方案”），
 * 不用 keep-all，否则只会在放不下的地方断开，末行剩一两个字 */
:lang(zh) :is(.ipg-h1, .ipg-h3) {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

:lang(zh) :is(.ipg-node, .egg-hero__caption > span:first-child) {
  font-family: 'Cormorant', var(--font-display);
}

/* 手机上错位描边收小，离屏幕边缘留出空隙 */
@media (max-width: 639px) {
  .ipg-frame::before {
    transform: translate(10px, 10px);
  }
}

/* ---------- 01 首屏 ---------- */
.egg-hero {
  padding-block: 48px 64px;
}

@media (min-width: 1024px) {
  .egg-hero {
    padding-block: 72px 96px;
  }
}

.egg-hero__rings {
  display: none;
}

@media (min-width: 1024px) {
  .egg-hero__rings {
    display: block;
    top: -240px;
    right: -210px;
  }
}

.egg-hero__grid {
  position: relative;
  display: grid;
  gap: 44px;
}

/* 1024–1199px 照片栏固定 340px，文字栏放得下“Egg Donor Surrogacy:”一行和两个并排按钮；1200px 起按比例分栏 */
@media (min-width: 1024px) {
  .egg-hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 340px);
    column-gap: 56px;
    align-items: center;
  }
}

@media (min-width: 1200px) {
  .egg-hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.7fr);
    column-gap: 80px;
  }
}

/* 英文 H1 不超过 9em：各宽度都在冒号后换行（“Egg Donor Surrogacy: / A Guide for / Intended Parents”），
 * 平板上不会排成“…Surrogacy: A / Guide…”；中文按标点换行，不设宽度 */
.egg-hero__title {
  max-width: 9em;
  margin-top: 22px;
}

:lang(zh) .egg-hero__title {
  max-width: none;
}

.egg-hero__lead {
  max-width: 36em;
  margin-top: 22px;
  color: rgba(250, 241, 224, 0.9);
}

.egg-hero__body {
  max-width: 40em;
  margin-top: 16px;
}

.egg-hero__actions {
  margin-top: 32px;
}

/* 错位描边向右下偏移，右侧留出同样的距离 */
.egg-hero__frame {
  width: calc(100% - 10px);
}

.egg-hero__picture {
  display: block;
}

.egg-hero__photo {
  height: auto;
  aspect-ratio: 1 / 1;
  object-position: 46% 38%;
}

@media (min-width: 640px) {
  .egg-hero__frame {
    width: calc(100% - 16px);
  }

  .egg-hero__photo {
    aspect-ratio: 16 / 10;
    object-position: 46% 40%;
  }
}

@media (min-width: 1024px) {
  .egg-hero__frame {
    justify-self: end;
    max-width: 440px;
    margin-right: 16px;
  }

  .egg-hero__photo {
    aspect-ratio: 3 / 4;
    object-position: 50% 50%;
  }
}

/* 照片上的小标签：浅色底、Cormorant 编号 + 小号大写字 */
.egg-hero__caption {
  position: absolute;
  bottom: 16px;
  left: 16px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px 8px 14px;
  border-radius: 999px;
  background: rgba(255, 250, 240, 0.94);
  box-shadow: 0 10px 24px rgba(42, 26, 16, 0.18);
  color: var(--ipg-bark);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.egg-hero__caption > span:first-child {
  padding-right: 12px;
  border-right: 1px solid var(--ipg-line-strong);
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  color: var(--ipg-accent);
  font-variant-numeric: lining-nums;
}

@media (min-width: 1024px) {
  .egg-hero__caption {
    bottom: 22px;
    left: 22px;
  }
}

/* ---------- 02 供卵何时进入计划 + 角色细线表 ---------- */
.egg-role {
  display: grid;
  gap: 48px;
}

@media (min-width: 1024px) {
  .egg-role {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    column-gap: 88px;
    align-items: start;
  }
}

.egg-role__lead {
  margin-top: 24px;
  color: rgba(60, 36, 21, 0.88);
}

.egg-role__body {
  margin-top: 18px;
}

@media (min-width: 1024px) {
  .egg-role__owners {
    padding-top: 36px;
  }
}

.egg-owners {
  margin-top: 22px;
  border-top: 2px solid var(--ipg-bark);
}

.egg-owners__row {
  display: grid;
  gap: 6px;
  padding-block: 20px;
  border-bottom: 1px solid var(--ipg-line);
}

@media (min-width: 640px) {
  .egg-owners__row {
    grid-template-columns: minmax(0, 0.42fr) minmax(0, 1fr);
    column-gap: 32px;
    padding-block: 24px;
  }
}

.egg-owners__role {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
}

:lang(zh) .egg-owners__role {
  font-size: 18px;
  line-height: 1.55;
}

/* 最后一行是 Yunda Surrogacy 自己的职责，用强调色区分 */
.egg-owners__row:last-child .egg-owners__role {
  color: var(--ipg-accent);
}

.egg-owners__duty {
  font-size: 16px;
  line-height: 1.75;
  color: rgba(60, 36, 21, 0.84);
}

/* ---------- 03 编号时间线（深色） ---------- */
.egg-steps__rings {
  display: none;
}

@media (min-width: 1024px) {
  .egg-steps__rings {
    display: block;
    right: -260px;
    bottom: -340px;
  }
}

.egg-steps-wrap {
  position: relative;
}

.egg-steps__intro {
  color: rgba(250, 241, 224, 0.84);
}

.egg-steps {
  gap: 48px;
}

.egg-steps::before {
  top: 20px;
}

.egg-step {
  display: grid;
  align-content: start;
  gap: 14px;
}

.egg-step__thumb {
  width: 120px;
  padding: 5px;
  border-radius: 16px;
  background: var(--ipg-paper);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.22);
}

.egg-step__thumb :deep(.egg-step__picture) {
  display: block;
}

.egg-step__thumb :deep(.egg-step__img) {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: 58% 50%;
  border-radius: 11px;
}

.egg-step__label {
  margin-top: 8px;
}

.egg-step__title {
  color: var(--ipg-cream);
}

@media (min-width: 1024px) {
  .egg-steps {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: repeat(4, auto);
    column-gap: 40px;
    row-gap: 0;
    padding-top: 76px;
  }

  .egg-steps::before {
    top: 20px;
    right: 0;
    bottom: auto;
    left: 0;
    width: auto;
    height: 1px;
  }

  .egg-step {
    grid-row: span 4;
    grid-template-rows: subgrid;
    row-gap: 16px;
    padding-left: 0;
  }

  .egg-step__node {
    top: -76px;
  }

  .egg-step__thumb {
    width: 136px;
  }

  .egg-step__label {
    margin-top: 10px;
  }

  /* 1440px 时中文第 3 步“由 IVF 诊所建立并评估胚胎”正好排在一行（栏宽 260px） */
  :lang(zh) .egg-step__title {
    font-size: 21px;
  }
}

.egg-steps__more {
  margin-top: 48px;
}

/* ---------- 04 比较供卵方案 ---------- */
.egg-options {
  display: grid;
  gap: 56px;
}

@media (min-width: 1024px) {
  .egg-options {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 88px;
  }
}

/* 照片在左、H3 在右并与照片底边对齐；说明和清单占满整栏 */
.egg-option {
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  align-items: end;
  column-gap: 26px;
  padding-top: 32px;
  border-top: 1px solid var(--ipg-line-strong);
}

@media (min-width: 640px) {
  .egg-option {
    grid-template-columns: 200px minmax(0, 1fr);
    column-gap: 40px;
    padding-top: 40px;
  }
}

.egg-option__frame {
  margin: 0 10px 10px 0;
}

@media (min-width: 640px) {
  .egg-option__frame {
    margin: 0 16px 16px 0;
  }
}

.egg-option__frame :deep(.egg-option__picture) {
  display: block;
}

.egg-option__frame :deep(.egg-option__photo) {
  height: auto;
  aspect-ratio: 4 / 5;
  border-radius: 18px;
}

.egg-option__frame :deep(.egg-option__photo--1) {
  object-position: 60% 32%;
}

.egg-option__frame :deep(.egg-option__photo--2) {
  object-position: 52% 50%;
}

.egg-option__title {
  padding-bottom: 14px;
}

.egg-option__body,
.egg-option__list {
  grid-column: 1 / -1;
}

.egg-option__body {
  margin-top: 22px;
}

.egg-option__list {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--ipg-line);
  font-size: 16px;
  line-height: 1.6;
}

/* 平板单栏时，说明放到照片右边，照片旁不再空一大块 */
@media (min-width: 640px) and (max-width: 1023px) {
  .egg-option {
    grid-template-rows: auto 1fr auto;
    align-items: start;
  }

  .egg-option__frame {
    grid-row: 1 / 3;
  }

  .egg-option__title {
    grid-column: 2;
    padding-bottom: 0;
  }

  .egg-option__body {
    grid-column: 2;
    margin-top: 14px;
  }

  .egg-option__list {
    grid-column: 1 / -1;
  }
}

/* ---------- 05 新鲜与冷冻卵子表格 ---------- */
.egg-compare {
  border-top: 2px solid var(--ipg-bark);
}

.egg-compare thead th {
  padding-block: 16px 14px;
  border-bottom-color: var(--ipg-line-strong);
}

:lang(zh) .egg-compare thead th {
  letter-spacing: 0.08em;
}

.egg-compare__factor-col {
  width: 22%;
}

.egg-compare :is(th, td) + :is(th, td) {
  padding-left: 32px;
}

.egg-compare__key {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.egg-compare__key::before {
  content: '';
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--ipg-maple-deep);
}

.egg-compare__key--frozen::before {
  background: #6f8d96;
}

.egg-compare tbody th {
  padding-block: 24px;
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0;
  text-transform: none;
  color: var(--ipg-bark);
}

:lang(zh) .egg-compare tbody th {
  font-size: 18px;
  line-height: 1.55;
}

.egg-compare__cell {
  padding-block: 24px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(60, 36, 21, 0.84);
}

/* 列名只在手机卡片里出现 */
.egg-compare__label {
  display: none;
}

@media (max-width: 767px) {
  .egg-compare {
    border-top: 0;
  }

  .egg-compare thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .egg-compare,
  .egg-compare tbody,
  .egg-compare tr,
  .egg-compare th,
  .egg-compare td {
    display: block;
    width: auto;
  }

  .egg-compare tbody {
    display: grid;
    gap: 14px;
  }

  .egg-compare tbody tr {
    padding: 22px 20px 6px;
    border: 1px solid var(--ipg-line);
    border-radius: 20px;
    background: var(--ipg-paper);
  }

  .egg-compare tbody th {
    padding: 0 0 16px;
    border-bottom: 1px solid var(--ipg-line-strong);
  }

  .egg-compare :is(th, td) + :is(th, td) {
    padding-left: 0;
  }

  .egg-compare__cell {
    padding-block: 16px;
  }

  .egg-compare tbody td:last-child {
    border-bottom: 0;
  }

  .egg-compare__label {
    display: flex;
    margin-bottom: 8px;
    font-size: 12px;
    font-weight: 700;
    line-height: 1.4;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ipg-accent);
  }

  :lang(zh) .egg-compare__label {
    letter-spacing: 0.08em;
  }
}

.egg-links {
  display: flex;
  flex-wrap: wrap;
  gap: 18px 40px;
  margin-top: 36px;
}

/* ---------- 06 时间线与预算 ---------- */
.egg-budget {
  display: grid;
  gap: 48px;
}

@media (min-width: 1024px) {
  .egg-budget {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 88px;
    align-items: start;
  }
}

.egg-budget__body {
  max-width: 62ch;
  margin-top: 24px;
}

.egg-factors {
  display: grid;
  border-bottom: 1px solid var(--ipg-line);
}

@media (min-width: 640px) {
  .egg-factors {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 40px;
  }
}

@media (min-width: 1024px) {
  .egg-factors {
    margin-top: 44px;
  }
}

.egg-factor {
  padding-block: 26px 30px;
  border-top: 1px solid var(--ipg-line-strong);
}

.egg-factor__text {
  margin-top: 10px;
}

/* ---------- 07 首次沟通前的准备 ---------- */
.egg-prepare {
  display: grid;
  gap: 40px;
}

@media (min-width: 1024px) {
  .egg-prepare {
    grid-template-columns: minmax(0, 1fr) 360px;
    column-gap: 72px;
    align-items: start;
  }
}

.egg-prepare__list {
  gap: 0;
  border-top: 1px solid var(--ipg-line-strong);
}

.egg-prepare__list > li {
  padding-block: 18px;
  border-bottom: 1px solid var(--ipg-line);
  font-size: 16px;
  line-height: 1.6;
}

.egg-prepare__list > li::before {
  top: calc(18px + 0.22em);
}

@media (min-width: 640px) {
  .egg-prepare__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 40px;
  }
}

.egg-prepare__panel {
  padding: 30px 26px 28px;
}

@media (min-width: 1024px) {
  .egg-prepare__panel {
    padding: 36px 34px 34px;
  }
}

.egg-prepare__cta {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.35;
}

:lang(zh) .egg-prepare__cta {
  font-size: 19px;
  line-height: 1.6;
  text-wrap: pretty;
}

.egg-prepare__btn {
  width: 100%;
  margin-top: 26px;
}

/* 平板：面板占满整行，文字在左、按钮在右 */
@media (min-width: 640px) and (max-width: 1023px) {
  .egg-prepare__panel {
    display: flex;
    align-items: center;
    gap: 36px;
  }

  .egg-prepare__btn {
    flex: none;
    width: auto;
    margin-top: 0;
  }
}

/* ---------- 08 常见问题 ---------- */
.egg-faq {
  display: grid;
  gap: 32px;
}

@media (min-width: 1024px) {
  .egg-faq {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 88px;
    align-items: start;
  }

  .egg-faq__head {
    position: sticky;
    top: calc(var(--site-header-height) + 80px);
  }

  :lang(zh) .ipg-faq__q {
    font-size: 20px;
  }
}

/* ---------- 结尾 CTA（深色） ---------- */
.egg-cta {
  text-align: center;
}

.egg-cta__rings {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.egg-cta__inner {
  position: relative;
}

.egg-cta__title {
  max-width: 18em;
  margin-inline: auto;
}

:lang(zh) .egg-cta__title {
  max-width: 14em;
}

.egg-cta__lead {
  max-width: 38em;
  margin: 20px auto 0;
  color: rgba(250, 241, 224, 0.86);
}

.egg-cta__actions {
  justify-content: center;
  margin-top: 36px;
}

@media (prefers-reduced-motion: reduce) {
  .egg-arrow {
    transition: none;
  }

  .egg-arrow-link:hover .egg-arrow {
    transform: none;
  }
}
</style>

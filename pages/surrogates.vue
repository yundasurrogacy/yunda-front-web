<script setup lang="ts">
import { computed } from 'vue'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import RelatedGuides from '@/components/base/RelatedGuides.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import { buildBreadcrumbListSchema, buildItemListSchema, buildWebPageSchema } from '~/utils/schema'

// 加州家庭法第 12 编第 7 部分（第 7960–7962 条）在立法机关官网的地址，和 /become-surrogate-california 用的是同一个
const CA_FAMILY_CODE_URL = 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=FAM&division=12.&title=&part=7.&chapter=&article='
const ASRM_URL = 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/'

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
const isZh = computed(() => (locale.value || '').startsWith('zh'))
const tt = (en: string, zh: string) => (isZh.value ? zh : en)

const pageTitle = computed(() => tt(
  'For Surrogates | Yunda Surrogacy Guide',
  '代孕妈妈指南 | Yunda Surrogacy',
))

const pageDescription = computed(() => tt(
  'Explore Yunda Surrogacy resources for surrogates, including requirements, compensation, screening, journey steps, protection, and application guidance.',
  '了解 Yunda Surrogacy 为代孕妈妈准备的资格、补偿、筛查、流程、保障与申请指南。',
))

const dateModified = '2026-12-24'
const reviewerId = computed(() => `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo`)

const directAnswer = computed(() => tt(
  'The Yunda Surrogacy surrogate hub helps women decide whether to explore gestational surrogacy by organizing the questions that matter most before applying: basic eligibility, pay and benefits, screening, legal protection, insurance review, escrow payment timing, matching, embryo transfer, pregnancy support, and referral options. The hub is educational and does not replace medical, legal, psychological, or insurance review. A candidate can use it to understand what Yunda Surrogacy reviews first, what licensed professionals confirm later, and which guide to read before submitting an application or referring someone they care about.',
  'Yunda Surrogacy（孕达代孕）代孕妈妈指南页帮助女性在申请前判断是否适合继续了解妊娠代孕，集中整理最重要的问题：基础资格、补偿与福利、筛查、法律保护、保险审核、托管付款时间、匹配、胚胎移植、孕期支持和推荐方式。本页属于教育内容，不替代医疗、法律、心理或保险审核。候选人可以用它了解 Yunda Surrogacy 先看哪些条件、后续由哪些持证专业人士确认，以及在提交申请或推荐朋友前应该先阅读哪篇指南。',
))

/**
 * 2026-12-12 版式改版：首屏导语和主按钮在首屏、决策路径和结尾行动条里复用，所以从模板挪到这里。
 * 文字和改版前一字不差（中文导语里“指南”后面的空格也保留）。
 */
const heroLead = computed(() => tt('Use this hub to understand eligibility, compensation, screening, the full journey, and the support system before you apply.', '通过这份指南 了解资格、补偿、筛查、完整流程与支持体系，再决定是否开始申请。'))
const primaryCta = computed(() => tt('Start Application', '开始申请'))

/** 编号补成两位（01–08），只用于装饰性数字 */
function pad(n: number) {
  return String(n).padStart(2, '0')
}

/**
 * 把一句标题在某个词前面切成两段，模板里每段是一个不拆行的 inline-block，换行只发生在两段之间
 * （中文标题不会把“如何”拆到两行）。只影响换行位置：两段拼起来就是原文；找不到这个词时整句原样返回。
 */
function splitBefore(text: string, word: string) {
  const at = text.indexOf(word)
  return at > 0 ? [text.slice(0, at), text.slice(at)] : [text]
}

/**
 * 2026-12-24：按 GEO 提示词结果新增的“法律和资金保护”一节（EN-SU-06）。
 * 表格六行按加州家庭法第 7961、7962 条原文概括，每行注明条款（2026-12-24 查阅）；这些法律段落另列给律师看，
 * 见 seo-project/05-content/briefs/2026-12-24-geo-prompts-surrogate-pages-brief.md 第 6 节。
 * 机构名字见品牌事实底稿 F28。
 * 2026-12-24 第二步：用户当晚说明医学框架已确认后，加了安全性三段（框架 D1、D3、D4），标题改成提示词的原问法。
 * 研究数字（框架 D2）没有写：三种写法没有人选定，论文原文也没有核对到。ASRM 的表述 2026-12-24 对照原文核对过；
 * 筛查项目照原文表 3 的列法写（病史、体格检查、化验、传染病筛查和检测、心理社会评估和咨询），没有写“移植前”。
 * 说明里“准父母分三笔存入信托账户”“律师审阅费列在准父母预算里”“人寿和健康保险保费”三处取自线上的费用页和比较文章，没有写金额。
 */
const protectionAnswer = computed(() => ({
  eyebrow: tt('Safety and protection', '安全与保护'),
  title: tt('Is it safe to be a surrogate, and how are surrogates protected legally and financially?', '做代孕妈妈安全吗？法律和资金怎么保护？'),
  answer: tt(
    'Being a surrogate means going through a pregnancy, so it carries the risks of pregnancy and birth, plus those of the hormone medication and embryo transfer used in IVF. The IVF clinic decides after screening whether it is appropriate for you.',
    '代孕就是一次怀孕，所以有怀孕和分娩本身的风险，另外还有试管周期里激素用药和胚胎移植带来的风险。是否适合，由 IVF 诊所在筛查之后判断。',
  ),
  details: [
    tt(
      'Screening exists to lower these risks. The American Society for Reproductive Medicine (ASRM) recommends that a gestational carrier ideally has had at least one term, uncomplicated pregnancy. The screening it recommends includes a medical history, a physical examination, laboratory testing, infectious disease screening and testing, and psychosocial evaluation and counseling. ASRM also strongly recommends single embryo transfer in all gestational carrier cycles, because a multiple pregnancy raises the health risks for the carrier.',
      '筛查就是为了降低这些风险。美国生殖医学学会（ASRM）建议，妊娠载体（即代孕妈妈）最好有过至少一次足月、无并发症的妊娠。它建议的筛查包括病史、体格检查、化验、传染病筛查和检测，以及心理社会评估和咨询。ASRM 还强烈建议所有妊娠载体周期都只移植一个胚胎，因为多胎妊娠会增加妊娠载体的健康风险。',
    ),
    tt(
      'Medical decisions are made by the IVF clinic and your OB. Yunda Surrogacy provides education, coordination and case-management support and is not a medical provider.',
      '医疗决定由 IVF 诊所和你的产科医生作出。Yunda Surrogacy（孕达代孕）提供教育、协调和个案管理，不是医疗机构。',
    ),
    tt(
      'On the legal and financial side in California, a gestational surrogate has her own independent attorney before signing, and state law requires the agreement to be fully signed before any embryo transfer or injectable medication for it. When a non-attorney agency arranges the journey, client funds must be held by an independent, bonded escrow company or in an attorney’s trust account. When the agreement meets the statute, a court judgment confirms that the intended parents, not the surrogate, are the child’s legal parents.',
      '法律和资金方面，在加州，妊娠代孕妈妈在签署协议之前就有自己的独立律师；州法律要求协议全部签好之后，才能进行胚胎移植或为移植开始注射用药。由非律师的代孕机构安排时，客户资金必须放在独立、有保证金的托管公司，或者律师的信托账户里。协议符合法条要求时，法院的判决会确认，孩子法律上的父母是准父母，不是代孕妈妈。',
    ),
  ],
  columns: [
    tt('Protection', '保护'),
    tt('What it means for you', '对你意味着什么'),
    tt('Where it comes from', '依据'),
  ],
  rows: [
    [
      tt('Your own attorney', '自己的律师'),
      tt('Before signing, you and the intended parents must each be represented by separate, independent licensed attorneys of your choosing.', '签署协议之前，你和准父母必须分别由各自选定的独立执业律师代理。'),
      tt('California Family Code §7962(b)', '加州家庭法第 7962 条 (b) 款'),
    ],
    [
      tt('Signing before treatment', '先签约，再治疗'),
      tt('Signatures are notarized or witnessed by an equivalent method. No embryo transfer, and no injectable medication to prepare for it, may begin until the agreement is fully signed.', '签名经过公证或以同等方式见证。协议全部签好之前，不能进行胚胎移植，也不能为移植开始注射用药。'),
      tt('§7962(c), (d)', '第 7962 条 (c)(d) 款'),
    ],
    [
      tt('Medical costs in writing', '医疗费用写进协议'),
      tt('The agreement must disclose how the intended parents will cover your medical expenses and the newborn’s. If health coverage is used, the disclosure must include a review of the policy’s provisions on surrogate pregnancy, including any possible liability for you.', '协议必须写明准父母怎样承担你和新生儿的医疗费用。如果使用医疗保险，还要附上对保单里代孕妊娠相关条款的审查，包括你可能承担的责任。'),
      tt('§7962(a)(4)', '第 7962 条 (a)(4) 款'),
    ],
    [
      tt('Not the legal parent', '不是法律上的父母'),
      tt('When the agreement meets the statute, the court’s judgment establishes the intended parents as the child’s parents and establishes that the surrogate, and her spouse or partner, is not a parent and has no parental rights or duties. It can be issued before or after the birth.', '协议符合法条要求时，法院的判决确认准父母是孩子的父母，并确认代孕妈妈及其配偶或伴侣不是孩子的父母，对孩子没有父母的权利和义务。判决可以在出生前或出生后作出。'),
      tt('§7962(f)(2)', '第 7962 条 (f)(2) 款'),
    ],
    [
      tt('Money held by a third party', '资金由第三方保管'),
      tt('A non-attorney surrogacy facilitator, such as an agency, must direct clients to deposit all client funds either in an independent, bonded escrow depository maintained by a licensed, independent, bonded escrow company or in a trust account maintained by an attorney. The facilitator may not have a financial interest in the escrow company, and only the attorney or the escrow agent may pay the funds out, as the agreements provide.', '不是律师的代孕中介（例如代孕机构）必须让客户把全部客户资金存入由持牌、独立、有保证金的托管公司开设的独立托管账户，或者存入律师管理的信托账户。中介不得在这家托管公司拥有经济利益；资金只能由律师或托管人按协议约定支付。'),
      tt('§7961(a)–(c)', '第 7961 条 (a)(b)(c) 款'),
    ],
    [
      tt('Private court records', '法院记录不公开'),
      tt('Court filings in the parentage case are not open to public inspection. Apart from the parties, their attorneys and the State Department of Social Services, access needs a judge’s written authority.', '亲权案件的法院文件不对外公开。除当事人、其律师和州社会服务部以外，查阅须经法官书面批准。'),
      tt('§7962(g)', '第 7962 条 (g) 款'),
    ],
  ],
  notes: [
    tt('Funds at Yunda Surrogacy: intended parents fund a trust account in three deposits, and independent escrow providers such as SeedTrust and Clarity Trust hold the funds and release payments under the agreement. Yunda Surrogacy is not an escrow company.', '孕达代孕的资金安排：准父母分三笔把资金存入信托账户，由 SeedTrust、Clarity Trust 这类独立托管机构保管，并依据协议发放。孕达代孕不是托管公司。'),
    tt('Your attorney’s fee: in Yunda Surrogacy’s 2026 intended-parent cost estimate, the surrogate’s attorney contract review is a legal line in the intended parents’ budget.', '你的律师费：在孕达代孕 2026 年的准父母费用估算里，代孕妈妈律师的合同审阅费列在准父母的法律费用里。'),
    tt('Insurance: independent insurance professionals such as ART Risk review coverage and exclusions. The same estimate lists a surrogate life insurance premium and a surrogate medical insurance premium allocation as pay-as-incurred items. Yunda Surrogacy is not an insurance company.', '保险：由 ART Risk 这类独立保险专业人士审查保障范围和除外责任。同一份估算把代孕妈妈的人寿保险保费和医疗保险保费列为按发生支付的项目。孕达代孕不是保险公司。'),
    tt('Compensation: Yunda Surrogacy’s 2026 estimate lists $50,000 in base compensation plus an estimated $11,000 in benefits and support. The written agreement sets the final terms.', '补偿：孕达代孕 2026 年列出的是 $50,000 基础补偿，另有预估 $11,000 的福利支持，最终条款以书面协议为准。'),
    tt('Other states: surrogacy rules differ by state, and your own attorney explains the law that applies to you.', '其他州：各州的代孕规定不同，适用于你的法律由你自己的律师解释。'),
  ],
  footnote: tt(
    'Sources: California Family Code §§7960–7962 and ASRM’s 2022 committee opinion on gestational carriers, both read December 24, 2026. This section is general information, not medical or legal advice. Yunda Surrogacy provides education, coordination and case-management support and is not a law firm, medical provider, IVF clinic, insurance company or escrow company.',
    '来源：加州家庭法第 7960 至 7962 条，以及 ASRM 2022 年关于妊娠载体的委员会意见，均为 2026 年 12 月 24 日查阅。本节是一般性说明，不构成医疗或法律意见。Yunda Surrogacy（孕达代孕）提供教育、协调和个案管理支持，不是律师事务所、医疗机构、IVF 诊所、保险公司或托管公司。',
  ),
  linkLabel: tt('See the legal, insurance and escrow guide', '查看法律、保险和托管说明'),
  sourcesLabel: tt('Sources:', '来源：'),
  sources: [
    { label: tt('California Family Code, Division 12, Part 7 (§§7960–7962)', '加州家庭法第 12 编第 7 部分（第 7960–7962 条）'), href: CA_FAMILY_CODE_URL },
    { label: tt('ASRM, Recommendations for practices using gestational carriers (2022)', 'ASRM 妊娠载体指南（2022 年委员会意见，英文）'), href: ASRM_URL },
  ],
}))

const decisionSteps = computed(() => [
  {
    title: tt('1. Check fit before forms', '1. 填表前先判断适配度'),
    body: tt('Start with age, pregnancy history, health background, lifestyle, appointment availability, transportation, and support at home.', '先看年龄、孕产史、健康背景、生活方式、就诊配合度、交通和家庭支持。'),
  },
  {
    title: tt('2. Review pay with protections', '2. 把补偿和保障一起看'),
    body: tt('Compensation matters, but candidates should also review escrow timing, insurance review, legal counsel, reimbursements, and what happens at each milestone.', '补偿很重要，但也要同时了解托管付款时间、保险审核、法律顾问、报销项目和每个节点会发生什么。'),
  },
  {
    title: tt('3. Understand who confirms what', '3. 分清谁来确认什么'),
    body: tt('Yunda Surrogacy can coordinate and explain the journey; clinics, psychologists, attorneys, and insurance professionals confirm approval, documents, and safeguards.', 'Yunda Surrogacy 负责协调和说明流程；诊所、心理专家、律师和保险专业人士负责确认批准、文件和保障。'),
  },
])

/**
 * 决策步骤的标题拆成编号（“1.”）和文字两段，模板里把编号单独放大。
 * 两段中间加一个空格拼起来，就是原来的标题；decisionSteps 本身不改。
 */
const decisionStepParts = computed(() => decisionSteps.value.map((step) => {
  const parts = step.title.match(/^(\d+\.)\s*(\S.*)$/)
  return {
    title: step.title,
    num: parts?.[1] ?? '',
    name: parts?.[2] ?? step.title,
    body: step.body,
  }
}))

const trustPoints = computed(() => [
  tt('Your application is private and not a commitment.', '申请是私密的，也不代表承诺。'),
  tt('Final eligibility depends on OB records, clinic medical clearance, psychological screening, legal review and insurance review.', '最终资格取决于产科病历、诊所医学许可、心理筛查、法律审核和保险审核。'),
  tt('Yunda Surrogacy explains and coordinates; clinics, mental-health professionals, attorneys and insurance professionals confirm decisions in their own fields.', 'Yunda Surrogacy 负责说明和协调；诊所、心理专业人士、律师和保险专业人士在各自领域作出确认。'),
])

const guideLinks = computed(() => [
  {
    title: tt('Apply to Be a Surrogate', '申请成为代孕妈妈'),
    description: tt('The application starts with a private eligibility review of your health history, pregnancy experience, timeline and preferences. There is no obligation to move forward, and your progress is saved automatically so you can return later. For qualified surrogates the page lists $50,000 in base compensation plus an estimated $11,000 in support benefits; amounts depend on eligibility and agreement terms.', '申请从私密的资格评估开始，了解你的健康情况、怀孕经历、时间安排和偏好。提交并不代表必须继续，进度会自动保存，可以稍后回来填写。页面为符合条件的代孕妈妈列出 $50,000 基础补偿和预估 $11,000 的福利支持；金额取决于资格和协议条款。'),
    to: '/be-surrogate',
    tag: tt('Apply', '申请'),
  },
  {
    title: tt('Surrogate Requirements and Qualifications', '代孕妈妈要求与资格'),
    description: tt('Yunda Surrogacy generally reviews candidates who are 21 to 38 years old, have a BMI under 32, have had at least one full-term pregnancy with no major complications, and are U.S. citizens or permanent residents. Age and BMI are subject to clinic review. Final eligibility depends on OB records, clinic medical clearance, psychological screening, and legal and insurance review.', 'Yunda Surrogacy 一般审核年龄 21–38 岁、BMI 低于 32、至少有一次足月妊娠且无重大并发症、为美国公民或永久居民的候选人。年龄和 BMI 以诊所审核为准。最终资格取决于产科病历、诊所医学许可、心理筛查，以及法律和保险审核。'),
    to: '/surrogate-requirements',
    tag: tt('Eligibility', '资格'),
  },
  {
    title: tt('Surrogate Compensation: Pay and Benefits', '代孕妈妈补偿：报酬与福利'),
    description: tt('A complete pay package can include base compensation, allowances, approved reimbursements, medical event payments and escrow-managed milestones. The 2026 customer estimate lists $50,000 in base compensation plus an estimated $11,000 in benefits and support. This is an estimate for review, not a universal rate or guaranteed offer; final amounts follow the written agreement.', '完整的补偿方案可以包括基础补偿、津贴、获批报销、医疗事件付款和通过托管按节点发放的款项。2026 年客户费用说明列出 $50,000 基础补偿，另有预估 $11,000 的福利支持。这是供参考的预估，不是统一标准，也不是保证的报价；最终金额以书面协议为准。'),
    to: '/surrogate-compensation',
    tag: tt('Compensation', '补偿'),
  },
  {
    title: tt('The Surrogate Process Step by Step', '代孕妈妈流程分步说明'),
    description: tt('The surrogate process usually includes consultation, medical and psychological screening, matching, independent legal review, insurance and escrow planning, embryo-transfer preparation, pregnancy coordination, delivery planning and postpartum follow-up. Most journeys run about 16–18 months from application to postpartum check-ins. Every journey is different, so your timing may not match exactly.', '代孕妈妈流程通常包括咨询、医学与心理筛查、匹配、独立法律审阅、保险与托管规划、胚胎移植准备、孕期协调、分娩规划和产后回访。从申请到产后回访通常约 16–18 个月。每位代孕妈妈的旅程都不同，具体时间可能因人而异。'),
    to: '/journey',
    tag: tt('Journey', '旅程'),
  },
  {
    title: tt('Surrogate Screening: What Happens After You Apply', '代孕妈妈筛查：申请之后的步骤'),
    description: tt('After you apply, the team first reviews your pregnancy history, general health background, lifestyle and basic surrogate criteria. Next steps may include medical screening, a psychological evaluation with a licensed mental health professional and a background check; a fertility clinic then reviews your medical information and decides. Screening is a careful review to make sure surrogacy is safe and appropriate for you.', '提交申请后，团队先查看你的孕产史、基本健康情况、生活方式和基础条件。接下来可能包括医学筛查、由持证心理健康专业人士进行的心理评估和背景调查，之后由生殖诊所审核你的医疗资料并作出决定。筛查是一次细致的审核，为的是确认代孕对你安全、合适。'),
    to: '/screening',
    tag: tt('Screening', '筛查'),
  },
  // 2026-12-24：新增一条，指向法律、保险和托管说明页（EN-SU-06）。摘要里的法条内容与该页线上的写法一致
  {
    title: tt('Legal, Insurance and Escrow Protection', '法律、保险与托管保障'),
    description: tt('California-focused guidance on the surrogacy agreement, insurance review and escrow. California Family Code §7962 requires separate independent attorneys for the surrogate and the intended parents, and a fully signed agreement before any embryo transfer. Insurance professionals review policy exclusions, and an escrow or trust account pays compensation and approved expenses under the written agreement. The page is educational and is not legal advice.', '面向加州的代孕协议、保险审查和托管说明。加州家庭法第 7962 条要求代孕妈妈和准父母各有独立律师，并且协议全部签好之后才能进行胚胎移植。保险专业人士审查保单的除外责任；托管或信托账户依据书面协议支付补偿和获批费用。该页属于教育内容，不构成法律意见。'),
    to: '/surrogacy-protection-california',
    tag: tt('Protection', '保障'),
  },
  {
    title: tt('Surrogate Referral Program', '代孕妈妈推荐计划'),
    description: tt('Refer an eligible gestational carrier to Yunda Surrogacy. Standard referrals receive $5,000 in California or $3,000 in other qualifying states after the referred carrier completes final legal clearance and the program requirements are met. The referrer must be named on her initial application. A referral alone does not guarantee qualification or payment.', '向 Yunda Surrogacy 推荐符合条件的妊娠代孕妈妈。被推荐人完成最终法律确认并符合推荐计划要求后，标准推荐奖励为加州 $5,000、其他符合条件的州 $3,000。推荐人姓名须出现在被推荐人的首次申请中。推荐本身不代表申请人一定获批，也不代表一定获得奖励。'),
    to: '/referral',
    tag: tt('Referral', '推荐'),
  },
  {
    title: tt('Southern California Surrogate Guide', '南加州代孕妈妈指南'),
    description: tt('For women in Southern California, including Los Angeles, Orange County, San Diego and the Inland Empire. The page walks through the surrogate process, basic requirements (age 21–38 and BMI under 32, both subject to clinic review) and pay: the 2026 customer estimate lists $50,000 in base compensation plus an estimated $11,000 benefits and support package. Most journeys run about 16–18 months.', '面向南加州的女性，包括洛杉矶、橙县、圣地亚哥和内陆帝国。页面介绍代孕妈妈流程、基本要求（年龄 21–38 岁、BMI 低于 32，均以诊所审核为准）和补偿：2026 年客户费用说明列出 $50,000 基础补偿与预估 $11,000 福利支持方案。多数旅程约 16–18 个月。'),
    to: '/become-a-surrogate',
    tag: tt('Southern California', '南加州'),
  },
  {
    title: tt('Become a Surrogate in California', '在加州成为代孕妈妈'),
    description: tt('The statewide guide for California. Programs commonly review prior pregnancy and delivery history, health information, lifestyle and support circumstances; the page lists age 21–38 and BMI under 32, subject to clinic review. The 2026 customer estimate lists $50,000 in base compensation plus an estimated $11,000 benefits and support package. Final amounts depend on eligibility, approved items, actual costs and the written agreement.', '加州全州指南。项目通常会审核既往妊娠与分娩经历、健康资料、生活方式和支持环境；页面列出年龄 21–38 岁、BMI 低于 32，均以诊所审核为准。2026 年客户费用说明列出 $50,000 基础补偿与预估 $11,000 福利支持方案。最终金额取决于资格、获批项目、实际费用和书面协议。'),
    to: '/become-surrogate-california',
    tag: tt('California', '加州'),
  },
])

const schemaItems = computed(() => guideLinks.value.map((item, index) => ({
  name: item.title,
  description: item.description,
  url: item.to,
  position: index + 1,
})))

const relatedPerformanceLinks = computed(() => [
  {
    to: '/surrogate-compensation',
    title: tt('Surrogate Pay & Benefits', '代孕补偿与福利'),
    description: tt('The primary compensation and benefits guide for women comparing whether surrogacy fits their family.', '适合正在判断代孕是否适合家庭安排的女性重点阅读。'),
    image: '/images/pages/benefit/hero.jpg',
  },
  {
    to: '/blog/First-Time-vs-Experienced-Surrogates-2025-Pay-Benefits-Compared',
    title: tt('First-Time vs. Experienced Surrogate Pay', '首次与有经验代孕妈妈的补偿比较'),
    description: tt('How experience, medical history and the written agreement shape a surrogate compensation package.', '经验、病史和书面协议如何影响代孕补偿方案。'),
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1761377387541-apezqc.jpg',
    date: tt('October 25, 2025', '2025年10月25日'),
  },
  {
    to: '/blog/How-to-Become-a-Surrogate-Step-by-Step-Guide',
    title: tt('How to Become a Surrogate Step by Step', '如何成为代孕妈妈'),
    description: tt('Helps candidates understand application, screening, matching, and journey stages before applying.', '帮助候选人了解申请、筛查、匹配和旅程阶段。'),
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1761892210348-xt9x4m.JPEG',
    date: tt('October 31, 2025', '2025年10月31日'),
  },
])

const pageSchema = computed(() => buildWebPageSchema({
  baseUrl: siteUrl.value || undefined,
  url: '/surrogates',
  name: pageTitle.value,
  description: pageDescription.value,
  about: directAnswer.value,
  audience: tt('Surrogates', '代孕妈妈'),
  dateModified,
  reviewedBy: { '@id': reviewerId.value },
  locale: locale.value,
}))

const breadcrumbSchema = computed(() => buildBreadcrumbListSchema({
  baseUrl: siteUrl.value || undefined,
  locale: locale.value,
  items: [
    { name: tt('Home', '首页'), url: '/' },
    { name: tt('For Surrogates', '代孕妈妈指南'), url: '/surrogates' },
  ],
}))

const itemListSchema = computed(() => buildItemListSchema({
  baseUrl: siteUrl.value || undefined,
  locale: locale.value,
  name: tt('For Surrogates guide links', '代孕妈妈指南链接'),
  description: pageDescription.value,
  items: schemaItems.value,
}))

useHead(() => ({
  title: pageTitle.value,
  meta: [
    { name: 'description', content: pageDescription.value },
  ],
  script: [
    { key: 'schema-surrogates-page', type: 'application/ld+json', children: JSON.stringify(pageSchema.value) },
    { key: 'schema-surrogates-breadcrumb', type: 'application/ld+json', children: JSON.stringify(breadcrumbSchema.value) },
    { key: 'schema-surrogates-item-list', type: 'application/ld+json', children: JSON.stringify(itemListSchema.value) },
  ],
}))
</script>

<template>
  <div class="min-h-screen bg-[var(--yunda-petal)] text-[var(--yunda-bark)]">
    <AppHeader />
    <!-- 面包屑改用共用组件（原来写在首屏里）：显示的文字和首页链接不变；ipg-crumbs 让它和版心对齐（样式在 ip-guide.css） -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[{ label: tt('For Surrogates', '代孕妈妈指南') }]"
    />
    <main class="ipg hb">
      <!-- 首屏（2026-12-12 改版）：深色整幅。左边眉标、特大号 H1、导语和两个按钮；右边是八篇指南的目录，点一下跳到下面对应的一行 -->
      <!-- 目录里的名称沿用每篇指南的标签（guideLinks 的 tag），不是新文字 -->
      <section class="ipg-band ipg-band--ink hb-hero">
        <div class="ipg-wrap hb-hero__grid">
          <div>
            <p class="ipg-eyebrow">
              {{ tt('Surrogate Hub', '代孕妈妈指南') }}
            </p>
            <h1 class="ipg-h1 hb-hero__title">
              {{ tt('For Surrogates', '代孕妈妈指南') }}
            </h1>
            <p class="ipg-lead hb-hero__lead hb-phrase">
              {{ heroLead }}
            </p>
            <div class="ipg-btn-row hb-hero__actions">
              <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
                {{ primaryCta }}
              </NuxtLink>
              <NuxtLink :to="localePath('/surrogate-compensation')" class="ipg-btn ipg-btn--ghost">
                {{ tt('View Pay & Benefits', '查看补偿与福利') }}
              </NuxtLink>
            </div>
            <!-- 按钮旁的安心说明：复用决策路径里已有的第一条说明（trustPoints[0]），不是新文字 -->
            <p class="hb-hero__note">
              {{ trustPoints[0] }}
            </p>
          </div>

          <nav class="hb-index" :aria-label="tt('Guides for surrogates', '代孕妈妈指南')">
            <ol class="hb-index__list">
              <li v-for="(item, index) in guideLinks" :key="`index-${item.to}`">
                <a :href="`#guide-${index + 1}`" class="hb-index__link">
                  <span class="hb-index__num" aria-hidden="true">{{ pad(index + 1) }}</span>
                  <span class="hb-index__name">{{ item.tag }}</span>
                </a>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <!-- 审阅说明细带：样式见 ip-guide.css 的 .ipg-trust，组件参数不变 -->
      <div class="ipg-trust ipg-wrap">
        <SeoTrustNote
          :updated="tt('Last updated: December 24, 2026', '最后更新：2026年12月24日')"
          :reviewed-by="tt('Reviewed by Kayla Luo, Co-Founder & COO', 'Kayla Luo（联合创始人兼首席运营官）审阅')"
          :note="tt('This hub explains surrogate eligibility, pay, screening, and support in plain language. Final approval depends on OB records, clinic medical clearance, psychological screening, legal review, insurance review, and program requirements.', '本页用清晰语言说明代孕妈妈资格、补偿、筛查和支持。最终批准取决于产科病历、诊所医学清关、心理筛查、法律审核、保险审核和项目要求。')"
          :sources="[
            { label: tt('Requirements', '资格要求'), href: localePath('/surrogate-requirements') },
            { label: tt('Pay and benefits', '补偿与福利'), href: localePath('/surrogate-compensation') },
            { label: tt('Screening guide', '筛查指南'), href: localePath('/screening') },
            { label: tt('ASRM carrier guidance', 'ASRM 妊娠载体指南'), href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/' },
          ]"
        />
      </div>

      <!-- 直接答案：左边眉标 + H2，右边一段大号导语（首字放大），不再包在卡片里 -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap hb-answer">
          <div>
            <p class="ipg-eyebrow">
              {{ tt('Direct answer', '直接答案') }}
            </p>
            <!-- 中文标题在“如何”前面分成两段，段内不拆行；英文是一整段，照常换行。标题文字不变 -->
            <h2 class="ipg-h2 hb-answer__title">
              <span
                v-for="part in splitBefore(tt('How should surrogate candidates use this hub?', '代孕候选人应该如何使用这份指南？'), '如何')"
                :key="part"
                class="hb-keep"
              >{{ part }}</span>
            </h2>
          </div>
          <p class="ipg-reading hb-answer__lead">
            {{ directAnswer }}
          </p>
        </div>
      </section>

      <!-- 安全与保护（2026-12-24，EN-SU-06）：先答安全性（三段，框架 D1、D3、D4），再是六行保护表（逐行注明法条）和孕达代孕的做法。锚点仍是 #protection -->
      <IpgAnswerBlock
        id="protection"
        tone="sand"
        :eyebrow="protectionAnswer.eyebrow"
        :title="protectionAnswer.title"
        :answer="protectionAnswer.answer"
        :details="protectionAnswer.details"
        :columns="protectionAnswer.columns"
        :rows="protectionAnswer.rows"
        :notes="protectionAnswer.notes"
        :footnote="protectionAnswer.footnote"
        :link="{ label: protectionAnswer.linkLabel, to: localePath('/surrogacy-protection-california') }"
        :sources-label="protectionAnswer.sourcesLabel"
        :sources="protectionAnswer.sources"
        wide-middle
      />

      <!-- 指南目录：一篇一行，编号 + 标签 + 标题 + 完整摘要 + 箭头；第一行（申请）做成白色面板，是主入口 -->
      <!-- 每行的链接去向和链接里的文字（标签、标题、摘要）都和改版前一样；编号和箭头是装饰，放在链接外面 -->
      <section class="ipg-band ipg-band--cream">
        <div class="ipg-wrap">
          <div class="hb-guides__head">
            <p class="ipg-eyebrow">
              {{ tt('Guides for surrogates', '代孕妈妈指南') }}
            </p>
            <h2 class="ipg-h2 hb-guides__title">
              {{ tt('Explore surrogate resources', '浏览代孕妈妈相关页面') }}
            </h2>
          </div>

          <ol class="hb-dir">
            <li
              v-for="(item, index) in guideLinks"
              :id="`guide-${index + 1}`"
              :key="item.to"
              class="hb-row"
              :class="{ 'hb-row--lead': index === 0 }"
            >
              <span class="ipg-num hb-row__num" aria-hidden="true">{{ pad(index + 1) }}</span>
              <NuxtLink :to="localePath(item.to)" class="hb-row__link">
                <span class="ipg-chip hb-row__tag">{{ item.tag }}</span>
                <h3 class="ipg-h3 hb-row__title">
                  <span class="hb-row__title-text">{{ item.title }}</span>
                </h3>
                <p class="ipg-body hb-row__text">
                  {{ item.description }}
                </p>
              </NuxtLink>
              <span class="hb-row__arrow" aria-hidden="true" />
            </li>
          </ol>
        </div>
      </section>

      <!-- 决策路径：深色通栏，三步横排，标题里的编号（1. 2. 3.）单独放大成镂空数字；三条说明放进压在色带下边缘的白色面板 -->
      <!-- 面板里第一条说明旁边再给一次主按钮（文字和去向同首屏） -->
      <section class="ipg-band ipg-band--ink hb-path">
        <div class="ipg-wrap">
          <div>
            <p class="ipg-eyebrow">
              {{ tt('Decision path', '决策路径') }}
            </p>
            <h2 class="ipg-h2 hb-path__title hb-phrase">
              {{ tt('Use the hub to lower uncertainty before applying', '申请前先用这份指南 降低不确定性') }}
            </h2>
          </div>

          <ol class="hb-steps">
            <li v-for="step in decisionStepParts" :key="step.title" class="hb-step">
              <!-- 两个 span 之间的空格要留着：拼起来就是原来的标题（“1. Check fit before forms”） -->
              <h3 class="hb-step__title">
                <span class="hb-step__num">{{ step.num }}</span> <span class="hb-step__name">{{ step.name }}</span>
              </h3>
              <p class="ipg-body hb-step__body">
                {{ step.body }}
              </p>
            </li>
          </ol>

          <div class="ipg-panel hb-notes">
            <div>
              <p class="hb-notes__statement hb-phrase">
                {{ trustPoints[0] }}
              </p>
              <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary hb-notes__btn">
                {{ primaryCta }}
              </NuxtLink>
            </div>
            <ul class="ipg-checklist hb-notes__list">
              <li v-for="point in trustPoints.slice(1)" :key="point">
                {{ point }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 延伸阅读：组件和参数不变，只把底色改成透明（露出页面的奶油色，和上面面板下方连成一片） -->
      <RelatedGuides
        class="hb-related"
        :title="tt('Next: Pay, Eligibility, and Application Prep', '下一步：补偿、资格与申请准备')"
        :intro="tt('If you are considering becoming a surrogate, start with pay and benefits, then review eligibility and the application path before submitting your information.', '如果你正在考虑成为代孕妈妈，建议先了解补偿与福利，再确认资格要求和申请流程。')"
        :links="relatedPerformanceLinks"
      />

      <!-- 结尾行动条（新增）：深色通栏，复用首屏的眉标、导语和主按钮，没有新文字和新标题 -->
      <section class="ipg-band ipg-band--ink hb-close">
        <span class="ipg-rings hb-close__rings" aria-hidden="true" />
        <div class="ipg-wrap hb-close__grid">
          <div>
            <p class="ipg-eyebrow">
              {{ tt('Surrogate Hub', '代孕妈妈指南') }}
            </p>
            <p class="hb-close__line hb-phrase">
              {{ heroLead }}
            </p>
          </div>
          <div class="ipg-btn-row">
            <NuxtLink :to="localePath('/be-surrogate')" class="ipg-btn ipg-btn--primary">
              {{ primaryCta }}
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
 * 代孕妈妈指南总览页专用样式（2026-12-12 改版：“是一份目录，不是一篇文章”）。
 * 共用版式来自 ip-guide.css（ipg-），这里只放本页的 hb- 类。
 * 对共用类的覆盖：
 * - .ipg-eyebrow：12px → 13px（本轮要求小标签不小于 13px）；
 * - .ipg-h1 / .ipg-h2 / .ipg-h3 / .ipg-body / .ipg-lead：加 text-wrap；
 * - .ipg-num：中文页也用 Cormorant 数字；
 * - .hb-hero__title：在 .ipg-h1 的基础上单独定特大字号；
 * - .hb-row__tag：.ipg-chip 改成大写、加字距的小标签；
 * - .hb-dir .hb-row：锚点让位改为 104 / 128px（共用样式的 150 / 170px 是给吸顶目录留的，本页没有）；
 * - .hb-path：深色色带的底色改成“上深下透明”，overflow 改回 visible，让白色面板压在色带下边缘上；
 * - .hb-notes__list：.ipg-checklist 的行距改成细线分隔；.hb-notes__btn 的焦点框改回深色（面板是浅色底）；
 * - .hb-related：RelatedGuides 的底色改成透明。
 * 动效都写在最下面的 @media (prefers-reduced-motion: no-preference) 里；不支持或关闭动效时，页面是完整的静态版。
 */
.ipg-eyebrow {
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

/* 中文的大字句子只在标点和空格处换行；放不下时仍允许任意处换行，不会溢出 */
:lang(zh) .hb-phrase {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* 标题里不拆行的一段（见 splitBefore） */
.hb-keep {
  display: inline-block;
}

/* ---------- 首屏 ---------- */
.hb-hero {
  padding-block: 44px 52px;
  isolation: isolate;
}

/* 右上角一团很淡的枫色光，首屏只有这一层装饰 */
.hb-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(70% 90% at 100% 0%, rgba(193, 124, 69, 0.3), transparent 72%);
  pointer-events: none;
}

.hb-hero__grid {
  display: grid;
  gap: 40px;
}

/* 特大号标题：桌面上英文排成 For / Surrogates 两行。英文字母左侧有字面留白，往左收一点，和眉标的细线对齐 */
.hb-hero__title {
  margin-top: 18px;
  margin-left: -0.04em;
  font-size: clamp(54px, 15.4vw, 92px);
  line-height: 0.94;
  letter-spacing: -0.022em;
}

:lang(zh) .hb-hero__title {
  margin-left: 0;
  font-size: clamp(44px, 13.6vw, 76px);
  line-height: 1.16;
  letter-spacing: 0.01em;
}

.hb-hero__lead {
  max-width: 34em;
  margin-top: 20px;
  color: rgba(250, 241, 224, 0.86);
}

.hb-hero__actions {
  margin-top: 28px;
}

/* 按钮下的安心说明：前面一个枫色小锁（CSS 画的，装饰） */
.hb-hero__note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 16px;
  font-size: 15px;
  line-height: 1.5;
  color: rgba(250, 241, 224, 0.8);
  text-wrap: balance;
}

/* 小锁对齐第一行文字（手机上这句可能折成两行） */
.hb-hero__note::before {
  content: '';
  flex: none;
  width: 13px;
  height: 15px;
  margin-top: 4px;
  background: var(--ipg-accent-on-dark);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 13 15'%3E%3Crect x='1' y='6.5' width='11' height='7.5' rx='1.6' fill='none' stroke='%23000' stroke-width='1.3'/%3E%3Cpath d='M3.6 6.5V4.4a2.9 2.9 0 0 1 5.8 0v2.1' fill='none' stroke='%23000' stroke-width='1.3'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 13 15'%3E%3Crect x='1' y='6.5' width='11' height='7.5' rx='1.6' fill='none' stroke='%23000' stroke-width='1.3'/%3E%3Cpath d='M3.6 6.5V4.4a2.9 2.9 0 0 1 5.8 0v2.1' fill='none' stroke='%23000' stroke-width='1.3'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

/* ---------- 首屏右侧：八篇指南的目录 ---------- */
.hb-index {
  border-top: 1px solid rgba(227, 178, 135, 0.55);
}

.hb-index__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 16px;
}

.hb-index__link {
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr);
  align-items: center;
  column-gap: 8px;
  min-height: 56px;
  padding-block: 10px;
  border-bottom: 1px solid var(--ipg-line-light);
  color: var(--ipg-cream);
}

.hb-index__num {
  font-family: 'Cormorant', var(--font-display);
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
  color: var(--ipg-accent-on-dark);
  font-variant-numeric: lining-nums;
}

.hb-index__name {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.15;
}

:lang(zh) .hb-index__name {
  font-size: 18px;
  line-height: 1.4;
}

/* 行尾向下的小箭头（CSS 画的，不进页面文字）；手机上两列太窄，不显示 */
.hb-index__link::after {
  content: '';
  display: none;
  width: 14px;
  height: 10px;
  background: var(--ipg-accent-on-dark);
  opacity: 0.6;
  transform: rotate(90deg);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

.hb-index__link:hover .hb-index__name,
.hb-index__link:focus-visible .hb-index__name {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
}

.hb-index__link:hover::after,
.hb-index__link:focus-visible::after {
  opacity: 1;
}

@media (min-width: 640px) {
  .hb-index__list {
    column-gap: 32px;
  }

  .hb-index__link {
    grid-template-columns: 34px minmax(0, 1fr) 14px;
    column-gap: 12px;
  }

  .hb-index__link::after {
    display: block;
  }

  .hb-index__name {
    font-size: 23px;
  }

  :lang(zh) .hb-index__name {
    font-size: 20px;
  }
}

@media (min-width: 1024px) {
  .hb-hero {
    padding-block: 72px 84px;
  }

  .hb-hero__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 72px;
    align-items: end;
  }

  .hb-hero__title {
    max-width: 5.6em;
    margin-top: 26px;
    font-size: clamp(100px, 9.4vw, 138px);
  }

  :lang(zh) .hb-hero__title {
    max-width: none;
    font-size: clamp(72px, 7vw, 102px);
  }

  .hb-hero__lead {
    margin-top: 26px;
  }

  .hb-hero__actions {
    margin-top: 34px;
  }

  .hb-index__list {
    grid-template-columns: minmax(0, 1fr);
  }

  .hb-index__link {
    grid-template-columns: 44px minmax(0, 1fr) 14px;
    min-height: 54px;
  }

  .hb-index__num {
    font-size: 19px;
  }

  .hb-index__name {
    font-size: 26px;
  }

  :lang(zh) .hb-index__name {
    font-size: 21px;
  }
}

/* ---------- 直接答案 ---------- */
.hb-answer {
  display: grid;
  gap: 26px;
}

.hb-answer__title {
  margin-top: 16px;
}

.hb-answer__lead {
  font-size: 18px;
  line-height: 1.75;
  color: rgba(60, 36, 21, 0.9);
  text-wrap: pretty;
}

/* 首字放大：只在英文页用（中文段落以 Yunda 开头，不做首字下沉）。手机占两行，桌面占三行 */
:lang(en) .hb-answer__lead::first-letter {
  float: left;
  margin: 0.07em 0.07em 0 0;
  font-family: 'Cormorant', var(--font-display);
  font-size: 3.9em;
  font-weight: 600;
  line-height: 0.78;
  color: var(--ipg-accent);
}

/* 支持 initial-letter 的浏览器由它来定大小和对齐，比浮动更准 */
@supports (initial-letter: 2) or (-webkit-initial-letter: 2) {
  :lang(en) .hb-answer__lead::first-letter {
    float: none;
    margin: 0 0.1em 0 0;
    font-size: inherit;
    line-height: inherit;
    -webkit-initial-letter: 2;
    initial-letter: 2;
  }
}

@media (min-width: 1024px) {
  .hb-answer {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 72px;
    align-items: start;
  }

  .hb-answer__lead {
    padding-top: 8px;
    font-size: 21px;
    line-height: 1.72;
  }

  :lang(en) .hb-answer__lead::first-letter {
    font-size: 5.9em;
  }

  @supports (initial-letter: 2) or (-webkit-initial-letter: 2) {
    :lang(en) .hb-answer__lead::first-letter {
      font-size: inherit;
      -webkit-initial-letter: 3;
      initial-letter: 3;
    }
  }
}

/* ---------- 指南目录 ---------- */
.hb-guides__head {
  margin-bottom: 30px;
}

.hb-guides__title {
  margin-top: 16px;
}

/* 每一行是一个三列网格：编号、链接（占满整行）、箭头。编号和箭头叠在链接上面，不拦点击，所以整行都能点 */
.hb-row {
  position: relative;
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) 44px;
  column-gap: 12px;
  border-top: 1px solid var(--ipg-line);
}

.hb-row:last-child {
  border-bottom: 1px solid var(--ipg-line);
}

/* 本页没有吸顶目录：跳到某一行时只让出固定页头（手机 80px、桌面 100px）再加一点间距 */
.hb-dir .hb-row {
  scroll-margin-top: 104px;
}

.hb-row__num,
.hb-row__arrow {
  position: relative;
  z-index: 1;
  grid-row: 1;
  align-self: start;
  pointer-events: none;
}

.hb-row__num {
  grid-column: 1;
  margin-top: 28px;
  font-size: 40px;
}

.hb-row__arrow {
  grid-column: 3;
  width: 44px;
  height: 44px;
  margin-top: 22px;
  border: 1px solid var(--ipg-line-strong);
  border-radius: 50%;
}

.hb-row__arrow::before,
.hb-row__arrow::after {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 50%;
}

/* 平时：描边圆里一个枫色箭头 */
.hb-row__arrow::after {
  background: var(--ipg-accent);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.4'/%3E%3C/svg%3E")
    center / 17px 12px no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.4'/%3E%3C/svg%3E")
    center / 17px 12px no-repeat;
}

/* 悬停或聚焦：实心圆 + 白色箭头盖在上面（这一层只是装饰，平时透明；缩放入场写在动效区） */
.hb-row__arrow::before {
  z-index: 1;
  background: var(--ipg-maple-deep)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23fff' stroke-width='1.4'/%3E%3C/svg%3E")
    center / 17px 12px no-repeat;
  opacity: 0;
}

.hb-row__link {
  position: relative;
  z-index: 0;
  grid-column: 1 / -1;
  grid-row: 1;
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) 44px;
  grid-template-rows: minmax(48px, auto);
  column-gap: 12px;
  padding-block: 20px 28px;
  color: inherit;
}

/* 悬停时整行泛起的一层白 */
.hb-row__link::before {
  content: '';
  position: absolute;
  inset: 0 -12px;
  z-index: -1;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.66);
  opacity: 0;
}

.hb-row__tag {
  grid-column: 2;
  align-self: center;
  justify-self: start;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

:lang(zh) .hb-row__tag {
  letter-spacing: 0.08em;
}

.hb-row__title {
  grid-column: 1 / -1;
  margin-top: 14px;
}

/* 标题下的细线：悬停时从左到右画出来 */
.hb-row__title-text {
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
}

/* 平板上整行很宽，摘要限制在阅读宽度内 */
.hb-row__text {
  grid-column: 1 / -1;
  max-width: 68ch;
  margin-top: 10px;
}

/* 悬停、聚焦，或从首屏目录跳到这一行（:target）时，整行泛白，箭头变实心；跳转后读者能看出自己落在哪一行 */
.hb-row:hover .hb-row__link::before,
.hb-row:focus-within .hb-row__link::before,
.hb-row:target .hb-row__link::before {
  opacity: 1;
}

/* 键盘聚焦：焦点框画在那层白底的边上（圆角、比文字宽一圈），不用链接自己的直角框 */
.hb-row:not(.hb-row--lead) .hb-row__link:focus-visible {
  outline: none;
}

.hb-row:not(.hb-row--lead) .hb-row__link:focus-visible::before {
  outline: 2px solid var(--ipg-maple-deep);
}

.hb-row:hover .hb-row__title-text,
.hb-row:focus-within .hb-row__title-text {
  background-size: 100% 1px;
}

.hb-row:hover .hb-row__arrow::before,
.hb-row:focus-within .hb-row__arrow::before,
.hb-row:target .hb-row__arrow::before {
  opacity: 1;
}

/* 第一行（申请）：白色面板，是整份目录的主入口 */
.hb-row--lead {
  margin-bottom: 14px;
  padding-inline: 20px;
  border-top: 0;
  border-radius: var(--ipg-radius);
  background: #fff;
  box-shadow: var(--ipg-shadow);
}

.hb-row--lead + .hb-row {
  border-top: 0;
}

/* 悬停时加深的一层阴影（平时透明） */
.hb-row--lead::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: 0 34px 70px rgba(42, 26, 16, 0.16);
  opacity: 0;
  pointer-events: none;
}

/* 链接盖住面板的左右内边距，面板边上也能点 */
.hb-row--lead .hb-row__link {
  margin-inline: -20px;
  padding-inline: 20px;
  padding-block: 24px 28px;
  border-radius: var(--ipg-radius);
}

.hb-row--lead .hb-row__link::before {
  display: none;
}

.hb-row--lead .hb-row__num {
  margin-top: 32px;
}

.hb-row--lead .hb-row__arrow {
  margin-top: 26px;
  border-color: transparent;
  box-shadow: 0 12px 26px rgba(168, 101, 47, 0.3);
}

.hb-row--lead .hb-row__arrow::before {
  opacity: 1;
}

.hb-row--lead .hb-row__title {
  font-size: 27px;
}

:lang(zh) .hb-row--lead .hb-row__title {
  font-size: 23px;
}

.hb-row--lead:hover::after,
.hb-row--lead:focus-within::after,
.hb-row--lead:target::after {
  opacity: 1;
}

/* 平板（640–1023px）：编号单独一栏，标签、标题和摘要排在编号右边的同一栏里，像一份目录；右边不再空出一大块 */
@media (min-width: 640px) {
  .hb-row,
  .hb-row__link {
    grid-template-columns: 72px minmax(0, 1fr) 44px;
    column-gap: 20px;
  }

  .hb-row__num {
    margin-top: 24px;
    font-size: 48px;
  }

  .hb-row__title,
  .hb-row__text {
    grid-column: 2;
  }

  .hb-row--lead {
    padding-inline: 28px;
  }

  .hb-row--lead .hb-row__link {
    margin-inline: -28px;
    padding-inline: 28px;
  }
}

/* 桌面：编号 | 标签 + 标题 | 摘要 | 箭头 */
@media (min-width: 1024px) {
  .hb-guides__head {
    margin-bottom: 44px;
  }

  .hb-row {
    grid-template-columns: 88px minmax(0, 1fr) 56px;
    column-gap: 36px;
  }

  .hb-dir .hb-row {
    scroll-margin-top: 128px;
  }

  .hb-row__num {
    margin-top: 30px;
    font-size: 56px;
  }

  .hb-row__arrow {
    width: 56px;
    height: 56px;
    margin-top: 32px;
  }

  .hb-row__link {
    grid-template-columns: 88px minmax(0, 5fr) minmax(0, 7fr) 56px;
    grid-template-rows: auto 1fr;
    column-gap: 36px;
    padding-block: 32px 36px;
  }

  .hb-row__link::before {
    inset: 0 -24px;
  }

  .hb-row__tag {
    grid-row: 1;
    align-self: start;
  }

  .hb-row__title {
    grid-column: 2;
    grid-row: 2;
    margin-top: 14px;
  }

  .hb-row__text {
    grid-column: 3;
    grid-row: 1 / 3;
    margin-top: 0;
  }

  .hb-row--lead {
    margin-bottom: 20px;
    padding-inline: 20px;
    margin-inline: -20px;
  }

  .hb-row--lead .hb-row__link {
    margin-inline: -20px;
    padding-inline: 20px;
    padding-block: 40px 44px;
  }

  .hb-row--lead .hb-row__num {
    margin-top: 36px;
    font-size: 72px;
  }

  .hb-row--lead .hb-row__arrow {
    margin-top: 40px;
  }

  .hb-row--lead .hb-row__title {
    font-size: 36px;
    line-height: 1.12;
  }

  :lang(zh) .hb-row--lead .hb-row__title {
    font-size: 28px;
    line-height: 1.4;
  }
}

/* 宽屏：面板向两侧各伸出 32px，面板里的编号、标题、摘要和下面各行对齐 */
@media (min-width: 1320px) {
  .hb-row--lead {
    margin-inline: -32px;
    padding-inline: 32px;
  }

  .hb-row--lead .hb-row__link {
    margin-inline: -32px;
    padding-inline: 32px;
  }
}

/* ---------- 决策路径 ---------- */
/* 色带下面 108px 是透明的（露出页面的奶油色），白色面板压在这条边上 */
.hb-path {
  padding-bottom: 28px;
  overflow: visible;
  background: linear-gradient(to bottom, var(--ipg-ink) calc(100% - 108px), transparent calc(100% - 108px));
}

.hb-path__title {
  max-width: 17em;
  margin-top: 16px;
}

.hb-steps {
  position: relative;
  display: grid;
  margin-top: 30px;
}

.hb-step {
  position: relative;
  padding-block: 26px 28px;
  border-top: 1px solid var(--ipg-line-light);
}

.hb-step__title {
  font-family: var(--font-display);
  font-weight: 600;
}

/* 标题里的编号（1. 2. 3.）：镂空大数字，是标题文字的一部分，不是装饰 */
.hb-step__num {
  display: block;
  font-family: 'Cormorant', var(--font-display);
  font-size: 76px;
  line-height: 0.9;
  color: transparent;
  -webkit-text-stroke: 1px var(--ipg-accent-on-dark);
  font-variant-numeric: lining-nums;
}

.hb-step__name {
  display: block;
  margin-top: 14px;
  font-size: 25px;
  line-height: 1.2;
  text-wrap: balance;
}

:lang(zh) .hb-step__name {
  font-size: 21px;
  line-height: 1.45;
}

.hb-step__body {
  max-width: 68ch;
  margin-top: 10px;
}

/* 三条说明：白色面板。左边第一条放大，下面是主按钮；右边另外两条 */
.hb-notes {
  display: grid;
  gap: 26px;
  margin-top: 14px;
  padding: 28px 22px 26px;
}

.hb-notes__statement {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.16;
  text-wrap: balance;
}

:lang(zh) .hb-notes__statement {
  font-size: 23px;
  line-height: 1.45;
}

.hb-notes__btn {
  width: 100%;
  margin-top: 22px;
}

/* 面板是浅色底：焦点框用深色，不沿用深色色带里的浅色焦点框 */
.hb-notes__btn:focus-visible {
  outline-color: var(--ipg-maple-deep);
}

.hb-notes__list {
  gap: 0;
  border-top: 2px solid var(--ipg-bark);
  font-size: 16px;
  line-height: 1.65;
  color: rgba(60, 36, 21, 0.88);
}

.hb-notes__list > li {
  padding-block: 16px;
}

.hb-notes__list > li + li {
  border-top: 1px solid var(--ipg-line);
}

.hb-notes__list > li::before {
  top: calc(16px + 0.2em);
}

@media (min-width: 640px) {
  .hb-notes {
    padding: 34px 32px 30px;
  }

  .hb-notes__btn {
    width: auto;
  }
}

/* 平板和桌面：三步横排，上面一条贯穿的细线，每步起点一个圆点 */
@media (min-width: 900px) {
  .hb-path {
    background: linear-gradient(to bottom, var(--ipg-ink) calc(100% - 124px), transparent calc(100% - 124px));
  }

  .hb-steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 48px;
    margin-top: 52px;
  }

  .hb-steps::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 1px;
    background: linear-gradient(90deg, var(--ipg-accent-on-dark), rgba(227, 178, 135, 0.22));
    transform-origin: left center;
  }

  .hb-step {
    padding-block: 40px 0;
    border-top: 0;
  }

  .hb-step::before {
    content: '';
    position: absolute;
    top: -5px;
    left: 0;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: var(--ipg-accent-on-dark);
    box-shadow: 0 0 0 7px var(--ipg-ink);
  }

  .hb-step__num {
    font-size: 112px;
  }

  .hb-step__name {
    margin-top: 20px;
  }

  .hb-notes {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: center;
    column-gap: 0;
    margin-top: 60px;
    padding: 40px 44px;
  }

  .hb-notes__statement {
    padding-right: 44px;
    font-size: 34px;
  }

  :lang(zh) .hb-notes__statement {
    font-size: 27px;
  }

  .hb-notes__btn {
    margin-top: 26px;
  }

  .hb-notes__list {
    padding-left: 44px;
    border-top: 0;
    border-left: 1px solid var(--ipg-line);
  }
}

@media (min-width: 1024px) {
  .hb-steps {
    column-gap: 64px;
  }

  .hb-step__num {
    font-size: 132px;
  }

  .hb-step__name {
    font-size: 30px;
  }

  :lang(zh) .hb-step__name {
    font-size: 24px;
  }

  .hb-notes {
    margin-top: 72px;
    padding: 48px 56px;
  }

  .hb-notes__statement {
    padding-right: 56px;
    font-size: 40px;
    line-height: 1.12;
  }

  :lang(zh) .hb-notes__statement {
    font-size: 30px;
    line-height: 1.4;
  }

  .hb-notes__list {
    padding-left: 56px;
    font-size: 16.5px;
  }
}

/* ---------- 延伸阅读：只改底色 ---------- */
.hb-related {
  background: transparent;
}

/* ---------- 结尾行动条 ---------- */
/* 同心圆只在桌面显示：手机和平板上文字占满整行，圆弧会压在字上 */
.hb-close__rings {
  display: none;
  top: 50%;
  right: -270px;
  transform: translateY(-50%);
}

.hb-close__grid {
  position: relative;
  display: grid;
  gap: 26px;
}

.hb-close__line {
  max-width: 24em;
  margin-top: 16px;
  font-family: var(--font-display);
  font-size: 27px;
  font-weight: 600;
  line-height: 1.2;
  text-wrap: balance;
}

:lang(zh) .hb-close__line {
  font-size: 22px;
  line-height: 1.5;
}

@media (min-width: 1024px) {
  .hb-close__rings {
    display: block;
  }

  .hb-close__grid {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    column-gap: 72px;
  }

  .hb-close__line {
    margin-top: 20px;
    font-size: 40px;
    line-height: 1.14;
  }

  :lang(zh) .hb-close__line {
    font-size: 30px;
    line-height: 1.45;
  }
}

/* ---------- 动效（渐进增强） ----------
 * 页面的基础状态是完整可见的；下面的规则只在系统没有要求“减少动态效果”时生效。
 * 只动 opacity、transform / translate 和 background-size（标题下划线），不改变布局。
 */
@media (prefers-reduced-motion: no-preference) {
  .hb-index__link::after {
    transition:
      transform 0.25s ease,
      opacity 0.25s ease;
  }

  .hb-row__link::before,
  .hb-row--lead::after {
    transition: opacity 0.3s ease;
  }

  .hb-row__title-text {
    transition: background-size 0.4s ease;
  }

  .hb-row__arrow {
    transition: transform 0.3s ease;
  }

  .hb-row__arrow::before {
    transition:
      opacity 0.25s ease,
      transform 0.3s ease;
  }

  .hb-row--lead {
    transition: translate 0.3s ease;
  }

  /* 位移类的悬停反馈只在这里出现；减少动态效果时只有颜色和底色变化，不会跳动 */
  .hb-index__link:hover::after,
  .hb-index__link:focus-visible::after {
    transform: rotate(90deg) translateX(3px);
  }

  .hb-row:hover .hb-row__arrow,
  .hb-row:focus-within .hb-row__arrow {
    transform: translateX(4px);
  }

  /* 实心圆从小放大到原尺寸（首行一直是实心，不缩放） */
  .hb-row:not(.hb-row--lead) .hb-row__arrow::before {
    transform: scale(0.72);
  }

  .hb-row:hover .hb-row__arrow::before,
  .hb-row:focus-within .hb-row__arrow::before,
  .hb-row:target .hb-row__arrow::before {
    transform: none;
  }

  .hb-row--lead:hover,
  .hb-row--lead:focus-within {
    translate: 0 -3px;
  }

  /* 结尾的同心圆缓慢起伏（14 秒一个来回，只在桌面显示，不在正文后面） */
  .hb-close__rings {
    animation: hb-breathe 14s ease-in-out infinite alternate;
  }

  /* 随滚动出现：只在支持 animation-timeline: view() 的浏览器里生效，其他浏览器直接显示内容 */
  @supports (animation-timeline: view()) {
    /* 每一行露出 170px 时就已完全显示，行再高也不会在屏幕下半截一直半透明 */
    .hb-row,
    .hb-step {
      animation: hb-rise linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 170px;
    }

    /* 三步依次出现 */
    .hb-step:nth-child(2) {
      animation-range: entry 40px entry 210px;
    }

    .hb-step:nth-child(3) {
      animation-range: entry 80px entry 250px;
    }

    /* 决策路径上方的细线从左到右画出来 */
    .hb-steps::before {
      animation: hb-draw linear both;
      animation-timeline: view();
      animation-range: cover 4% cover 38%;
    }
  }
}

@keyframes hb-rise {
  from {
    opacity: 0;
    transform: translateY(24px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes hb-draw {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}

@keyframes hb-breathe {
  from {
    transform: translateY(-50%) scale(1);
  }

  to {
    transform: translateY(-50%) scale(1.06);
  }
}
</style>

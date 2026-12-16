<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import DisclosureGroup from '@/components/base/DisclosureGroup.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgProofBand from '@/components/ip-guide/IpgProofBand.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

const { locale } = useI18n()
const isZh = computed(() => (locale.value || '').startsWith('zh'))
const tt = (en: string, zh: string) => (isZh.value ? zh : en)
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

const pageTitle = computed(() => tt(
  'International Surrogacy in the USA | Yunda Surrogacy',
  '加州代孕咨询｜Yunda Surrogacy 美国代孕机构｜费用明细透明',
))

const pageDescription = computed(() => tt(
  'International surrogacy in the USA with Yunda Surrogacy, a California agency: English and Mandarin coordination, a $142,750 planning estimate and timeline.',
  '面向中文与国际准父母的加州代孕咨询，说明机构范围、费用规划、匹配问题、专业方衔接与个案协调。',
))

useHead(() => ({
  title: pageTitle.value,
  meta: [
    {
      name: 'description',
      content: pageDescription.value,
    },
  ],
}))

const localePath = useLocalePath()
const qualificationUrl = computed(() => localePath('/be-parents'))

const heroPoints = computed(() => [
  tt('Cost planning: separate agency coordination, surrogate compensation, medical, legal, insurance, escrow, donor, and newborn cost categories.', '费用规划：区分机构协调、代孕补偿、医疗、法律、保险、托管、供卵和新生儿费用类别。'),
  tt('California handoffs coordinated: organize questions and communication with IVF clinics, counseling resources, insurance professionals, and other providers.', '加州专业方衔接：协助整理问题，并协调与生殖诊所、心理支持资源、保险专业人士及其他服务方的沟通。'),
  tt('English and Mandarin support: communication and translation support, including with the surrogate.', '中文沟通更省心：支持普通话沟通与翻译协助（含与代孕妈妈沟通）。'),
])

const _painPoints = computed(() => [
  tt('How much does surrogacy cost? What’s included and excluded?', '代孕多少钱？代孕费用包含哪些/不包含哪些？'),
  tt('Is surrogacy legal in the U.S.? Is California law stable? Which states are legal?', '美国代孕合法吗？加州代孕法律是否稳定？合法的州怎么选？'),
  tt('How are surrogates screened? What if matching fails?', '代母/代孕妈妈怎么筛选？匹配失败怎么办？'),
  tt('How long does the process take? What happens at each step and what documents are needed?', '代孕流程要多久？每个节点要做什么、需要准备什么材料？'),
])

const offering = computed(() => [
  tt('Surrogate screening & matching management: background, health screening, communication style, and match pace.', '代孕妈妈筛选与匹配管理：围绕背景、健康筛查、沟通风格与匹配节奏做项目管理。'),
  tt('Cost breakdown & budget control: split total cost into clear modules and manage by milestones.', '费用明细与预算控制：把总费用拆成可理解的模块，并用里程碑节点推进与提醒。'),
  tt('Process timeline planning: from evaluation to matching, medical milestones to post-birth documents.', '代孕流程时间线规划：从评估到匹配、医疗节点到分娩后文件处理，给到清晰路径。'),
  tt('Legal handoffs: organize questions and documents for independent counsel reviewing agreements and parentage steps.', '法律专业方衔接：协助整理问题和文件，由独立律师审核协议与亲权步骤。'),
  tt('Cross-language support: Chinese advisor/translation to reduce communication costs with surrogates and clinics.', '跨语言沟通支持：中文顾问/翻译协助，减少与代孕妈妈、诊所沟通成本。'),
  tt('Professional handoffs: clarify which clinic, counseling, insurance, legal, and escrow questions each provider should answer.', '专业方衔接：明确诊所、心理支持、保险、法律和托管问题分别由哪类专业人士回答。'),
])

const processSteps = computed(() => [
  tt('Submit a consultation form: embryos ready? timing? budget focus.', '提交咨询表单：说明是否已有胚胎/预计时间/预算关注点'),
  tt('Initial assessment & plan: confirm state choice, key steps, and cost structure.', '初步评估与方案建议：确认州选择、流程节点与大致费用结构'),
  tt('Surrogate screening & matching: align standards, timing, and risks.', '代孕妈妈筛选与匹配：沟通匹配标准、时间预期与风险点'),
  tt('Sign legal documents: complete agreement and parentage steps with counsel.', '签署法律文件：在各自律师代表下完成协议与亲权相关步骤'),
  tt('Medical stage: follow clinic schedule for transfer and pregnancy coordination.', '医疗阶段推进：按诊所安排进入移植与孕期管理协同'),
  tt('Birth & post-birth documents: prepare paperwork and discharge plan.', '分娩与后续文件：按流程准备相关文件与出院后安排'),
])

const installmentSteps = computed(() => [
  {
    title: tt('Installment 1: After medical records pre-review is approved → $42,400 into escrow', '第一期：医疗记录预审核通过后 → $42,400 存入 Escrow'),
    items: [
      tt('Project Management & Service Support (Part 1): $35,000', '项目管理与服务支持（第一部分）：$35,000'),
      tt('Surrogate recruitment, screening, matching, and early-stage project coordination', '代孕妈妈招募、筛选、匹配与前期项目协调'),
      tt('Psychological Evaluation: $2,500', '心理评估：$2,500'),
      tt('Surrogate Background Check: $900', '代孕妈妈背景调查：$900'),
      tt('Escrow (Trust Account) Management Service: $2,000', '信托账户管理服务：$2,000'),
      tt('Insurance Review & Administration (professional review/management): $2,000', '医疗保险专业审核与管理：$2,000'),
      tt('Required travel expenses during medical screening stage: actual cost (escrow deposit; over/under adjusted)', '医疗筛查阶段产生的必要差旅费用：实报实销（存入预存金，多退少补）'),
    ],
  },
  {
    title: tt('Installment 2: After legal documents take effect (surrogacy agreement notarized) → $66,850 into escrow', '第二期：法律文件正式生效（代孕协议公证完成）后 → $66,850 存入 Escrow'),
    items: [
      tt('Project Management & Service Support (Part 2): $15,000', '项目管理与服务支持（第二部分）：$15,000'),
      tt('Surrogacy Agreement Drafting & Review: $3,750', '代孕协议起草与审核：$3,750'),
      tt('Surrogate Attorney Contract Review: $1,500', '代孕妈妈律师合同审核：$1,500'),
      tt('Base Surrogate Compensation (Part 1): $30,000', '基础补偿金（第一部分）：$30,000'),
      tt('Surrogate Benefits Support Plan: $11,000', '代孕妈妈福利支持方案：$11,000'),
      tt('Surrogate Life Insurance: $600 (reimbursed / actual cost)', '代孕妈妈人寿保险：$600（实报实销）'),
      tt('Surrogate Medical Insurance Premium (Part 1): $5,000 (reimbursed / actual cost)', '代孕妈妈医疗保险保费（第一部分）：$5,000（实报实销）'),
      tt('Required travel expenses related to the embryo transfer cycle: actual cost (escrow deposit; over/under adjusted)', '胚胎移植周期相关的必要差旅费用：实报实销（存入预存金，多退少补）'),
    ],
  },
  {
    title: tt('Installment 3: After pregnancy confirmation (heartbeat confirmed) → $33,500 into escrow', '第三期：妊娠确认（心跳确认）后 → $33,500 存入 Escrow'),
    items: [
      tt('Pregnancy Cycle Management Fee: $5,000', '孕期内周期管理费：$5,000'),
      tt('Pre-birth Parentage Legal Service: $3,500', '出生前亲权法律服务：$3,500'),
      tt('Base Surrogate Compensation (remaining): $20,000', '基础补偿金（剩余部分）：$20,000'),
      tt('Surrogate Medical Insurance Premium (remaining): $5,000 (reimbursed / actual cost)', '代孕妈妈医疗保险保费（剩余部分）：$5,000（实报实销）'),
    ],
  },
])

const extraCosts = computed(() => [
  tt('Multiples compensation (paid only for multiples)', '多胎补偿（仅多胎时支付）'),
  tt('C-section compensation', '剖腹产补偿'),
  tt('Bed rest/childcare/home help (requires doctor note and receipts)', '卧床休息/托儿/家政补偿（需产科医生书面确认，且通常支付给第三方并提供单据）'),
  tt('Lost wages (based on pay stubs)', '工资损失（按代孕妈妈工资条核算）'),
  tt('Breast milk stipend', '母乳补费'),
  tt('Other special cases (case-dependent)', '以及其他特殊情况（以实际个案为准）'),
])

const insurancePoints = computed(() => [
  tt('Insurance is purchased based on the surrogate’s location; if the best window is missed, we coordinate cash-pay (e.g., OB ~$5,000, delivery stay ~$8,000).', '代孕妈妈保险会根据所在地情况购买；若错过合适购买时机，会协调自费方案（示例：产科医生约$5,000、分娩住院约$8,000的现金支付预估）'),
  tt('Even with primary/secondary insurance, out-of-pocket costs (deductibles, co-pays) may apply, so plan ahead.', '即使有主险/补充险，也可能存在自付部分（如免赔额、共付等），需提前预留预算'),
])

const whyYunda = computed(() => [
  {
    title: tt('Surrogate screening explained', '代孕妈妈筛查说明'),
    detail: tt('Screening includes background, health, and psychological assessments; final approval depends on program and clinic review.', '筛查包含背景、健康与心理评估，最终是否通过以项目与诊所审核为准'),
  },
  {
    title: tt('Dedicated project manager (ideal for cross-border families)', '全流程项目经理跟进（更适合跨境家庭）'),
    detail: tt('The agreed scope may include a project contact, milestone reminders, coordination updates, and bilingual communication.', '约定范围可能包括项目联系人、节点提醒、协调更新和双语沟通。'),
  },
  {
    title: tt('Transparent costs + escrow management (budget control)', '费用透明 + 信托账户管理（更符合“预算可控”诉求）'),
    detail: tt('Costs are clearly listed and managed with professional escrow partners.', '材料明确：费用清晰公示，并与专业信托账户协作管理资金'),
  },
  {
    title: tt('Coordinated network (smooth California / SoCal alignment)', '合作网络与资源协同（加州/南加州对接更顺）'),
    detail: tt('Team coordinates clinics, legal, insurance/escrow across key milestones.', '团队与诊所、法律、保险/信托等多方协作，覆盖周期关键节点'),
  },
])

const timelineSteps = computed(() => [
  tt('Initial consultation & needs assessment (align budget, state choice, timing)', '初步咨询 & 需求评估（留资后中文顾问对齐预算、州选择、时间预期）'),
  tt('Pre-checks & preparation (support screening in US/Asia)', '前期体检/材料准备（可协助你在美国/亚洲做前期筛查与调理衔接）'),
  tt('Cycle entry & clinic coordination (video consults, scheduling)', '进入周期 & 诊所协同（视频会诊、排期确认等）'),
  tt('Surrogate screening & matching (background, health, psych)', '代孕妈妈筛选与匹配（按标准筛查背景、健康与心理评估）'),
  tt('Legal & escrow start (contracts + escrow funding by milestones)', '法律与资金托管启动（合同与信托账户托管，按节点付款更可控）'),
  tt('Frozen transfer & pregnancy confirmation (per clinic schedule)', '冻胚移植/验孕确认（按诊所安排推进）'),
  tt('Pregnancy coordination and agreed updates (milestones, scheduling, and communication)', '孕期协调与约定更新（节点、排期和沟通）'),
  tt('Delivery & newborn handoff (incl. birth certificate support)', '分娩 & 新生儿交接（含出生证明协助等行政支持）'),
])

const faqItems = computed(() => [
  {
    q: tt('What is international surrogacy?', '什么是国际代孕？'),
    a: tt('On this page, international surrogacy means intended parents who live outside the United States working with a gestational surrogate in the U.S. Yunda Surrogacy coordinates the program in English and Mandarin, while clinics, attorneys, insurance professionals and escrow providers make the decisions in their own fields.', '在本页中，国际代孕指居住在美国以外的准父母与美国的代孕妈妈合作完成妊娠代孕。Yunda Surrogacy 以英文和中文协调项目，诊所、律师、保险专业人士和托管机构分别在各自领域作出决定。'),
  },
  {
    q: tt('How long does U.S. surrogacy take?', '美国代孕需要多久？'),
    a: tt('Most journeys take about 12–16 months overall, but pacing differs by family. Clinic requirements, embryo status, screening, legal documents, insurance, travel, transfer timing and pregnancy milestones can change the sequence and timing.', '多数家庭整体周期约 12–16 个月，但节奏因家庭而异。诊所要求、胚胎状态、筛查、法律文件、保险、旅行、移植时间和孕期节点都可能改变顺序和时间。'),
  },
  {
    q: tt('How do international parents choose a U.S. state for surrogacy?', '国际准父母如何选择在美国哪个州代孕？'),
    a: tt('U.S. rules vary by state. Surrogacy timelines and documents can be affected by state law, court practice, clinic workflow and case facts. Qualified counsel reviews the legal path and helps identify a fit for your case.', '美国各州规则不同。代孕的时间线和文件会受到州法律、法院实践、诊所安排和个案事实的影响。应由合格律师评估法律路径，并判断哪种安排适合你的情况。'),
  },
  {
    q: tt('How should international intended parents prepare?', '国际准父母应该如何准备？'),
    a: tt('Cross-border surrogacy brings extra questions: language, time zones, travel planning, U.S. clinic coordination, legal timing, insurance, escrow and newborn paperwork. Ask your IVF clinic early about time-zone communication, translated records, embryo or donor-tissue transport, local monitoring, travel, and who can receive clinical instructions. Many planning and coordination steps may be handled remotely, but travel, clinic, shipping, legal and document requirements depend on the countries, states, providers and treatment plan involved.', '跨境代孕会带来额外的问题：语言、时差、旅行规划、美国诊所协调、法律时间节点、保险、托管和新生儿文件。请尽早向 IVF 诊所确认跨时区沟通、翻译资料、胚胎或供体组织运输、当地监测、出行安排，以及谁可以接收临床指示。很多规划和协调可以远程进行，但旅行、诊所、运输、法律和文件要求取决于涉及的国家、州、专业方与治疗方案。'),
  },
  {
    q: tt('Is surrogacy legal in the U.S.? Why choose California?', '美国代孕合法吗？加州为什么被很多家庭选择？'),
    a: tt('U.S. rules vary by state. Qualified counsel reviews the legal path and helps identify a fit for your case.', '美国各州规则不同。我们会结合家庭情况协助整理信息，并由合格律师评估适合的法律路径。'),
  },
  {
    q: tt('What should I consider when choosing a surrogacy agency in California?', '选择加州代孕机构时应考虑什么？'),
    a: tt('Compare written scope, screening and matching processes, professional handoffs, communication, cost categories, escrow responsibilities, and what happens when case facts change. Yunda Surrogacy coordinates education and case management, while clinics, attorneys, insurance professionals, and escrow providers confirm their own decisions.', '应比较书面服务范围、筛查与匹配流程、专业方衔接、沟通方式、费用类别、托管职责，以及个案情况变化时如何处理。Yunda Surrogacy 负责教育与个案管理协调，诊所、律师、保险专业人士和托管机构分别确认自己的专业决定。'),
  },
  {
    q: tt('Where is your team based? Do you support Los Angeles locally?', '你们是哪里团队？是否有洛杉矶本地支持？'),
    a: tt('Our team is based in California; Yunda Surrogacy was founded in Los Angeles. We coordinate surrogacy programs for U.S. and international families with bilingual project support.', '我们的团队在加州，Yunda Surrogacy 创立于洛杉矶。我们为美国本土和国际家庭提供代孕项目协调与双语项目支持。'),
  },
  {
    q: tt('How do you screen surrogates? How reliable is the process?', '代母/代孕妈妈怎么筛选？靠谱不靠谱怎么判断？'),
    a: tt('Screening includes background, health, and psychological assessments; final approval depends on program and clinic review.', '筛查包含背景、健康与心理评估，最终是否通过以项目与诊所审核为准。'),
  },
  {
    q: tt('How much does California surrogacy cost? What’s included?', '加州代孕多少钱？费用一般怎么构成？'),
    a: tt('The current 2026 Yunda Surrogacy cost page lists a $142,750 intended-parent project-planning estimate. It is a budgeting reference for the intended-parent program and is not surrogate income, a final quote, or evidence that insurance will cover a cost. IVF clinic fees and newborn medical care may be separate, and case details can change the estimate.', '当前 2026 年 Yunda Surrogacy 费用页面列出 $142,750 的准父母项目规划预估。这是准父母项目的预算参考，不是代孕妈妈收入、最终报价，也不代表保险会承保某项费用。IVF 诊所费用和新生儿医疗费用可能另计，个案情况也可能改变预估。'),
  },
  {
    q: tt('How do payments work? Why use escrow?', '费用怎么支付？为什么要用信托账户（Escrow）？'),
    a: tt('The 2026 customer estimate lists three funding stages: $42,400 after medical-record pre-review approval, $66,850 after the legal documents become effective and are notarized, and $33,500 after pregnancy or heartbeat confirmation. The source separately describes a $20,000 reserve in two $10,000 deposits; use and reconciliation follow the estimate and written agreement.', '2026 年客户费用说明列出三笔项目款：医疗记录预审通过后 $42,400，法律文件生效并完成公证后 $66,850，妊娠或心跳确认后 $33,500。来源文件另行说明总计 $20,000、分两期各 $10,000 的预存金；具体使用与结算以费用说明和书面协议为准。'),
  },
  {
    q: tt('What’s not included? (Avoid misunderstanding)', '哪些费用不包含？（避免后期误解）'),
    a: tt('Not included: IVF clinic fees and newborn hospital medical charges.', '费用表里明确提示：不包括试管婴儿诊所费用，也不包括宝宝出生后在医院产生的医疗费用。'),
  },
  {
    q: tt('Why can total cost vary? Common extra expenses?', '为什么总费用会浮动？常见“潜在额外费用”有哪些？'),
    a: tt('Quoted costs are estimates; unused amounts are reconciled and returned. Extra costs include multiples, C-section, bed rest/childcare/home help, lost wages, breast milk, etc.', '费用表说明这是预估报价，未发生费用会在周期结束核对后退还；同时列出多胎、剖腹产、卧床/托儿/家政、工资损失、母乳等“特殊情况费用”。'),
  },
  {
    q: tt('How is surrogate insurance planned? What if you miss enrollment?', '代孕妈妈保险怎么规划？如果错过购买窗口怎么办？'),
    a: tt('If a suitable plan can be purchased during the applicable enrollment window, we coordinate review; if insurance is unavailable, cash-pay arrangements with the local OB or hospital may be needed. Actual medical costs and any deductibles or co-pays depend on the case and are handled according to the estimate and agreement.', '资料说明：如在适用的投保窗口内可以购买符合要求的保险，我们会协助审核；如无法投保，可能需要与本地产科医生或医院协调自费方案。实际医疗费用以及免赔额、共付额等，以个案、第三方账单和书面协议为准。'),
  },
  {
    q: tt('How do you keep us updated if we’re abroad?', '你们怎么跟进？我人在国内也能随时掌握进度吗？'),
    a: tt('The program can coordinate scheduling, milestones, surrogate communication, and agreed update channels. The frequency, response time, and language support should be confirmed for the individual scope.', '项目可以协调排期、关键节点、代孕妈妈沟通和约定的更新渠道。沟通频率、响应时间和语言支持应结合个案范围确认。'),
  },
  {
    q: tt('If the surrogate fails medical screening, do we rematch?', '如果代孕妈妈医学筛查不合格，是否需要重新匹配？'),
    a: tt('Current program materials describe rematch support when a medical screening issue prevents a match. Confirm the applicable scope, eligibility, costs, and timing in the written terms.', '当前项目材料说明，因医学筛查问题无法匹配时可能提供重配支持。具体范围、资格、费用和时间以书面条款为准。'),
  },
  {
    q: tt('How do parentage/legal steps work? Any fees?', '亲权/法律部分怎么做？是否有对应费用？'),
    a: tt('The 2026 customer estimate lists $3,500 for prenatal parentage legal service/PBO, in addition to agreement drafting, surrogate attorney review, and other counsel fees. The legal path depends on the state and independent counsel.', '2026 年客户费用说明列出出生前亲权法律服务/PBO $3,500，此外还有协议起草、代孕妈妈律师审核及其他律师费用。具体法律路径以州规则和独立律师意见为准。'),
  },
  {
    q: tt('What support is provided after birth?', '宝宝出生后有哪些支持？（证件/行政协助）'),
    a: tt('Program materials may include administrative help with birth-certificate documents, translation, and post-birth file organization. Confirm the scope and any third-party fees for the individual case.', '项目材料可能包含出生证明文件、翻译和产后文件整理方面的行政协助。具体范围和第三方费用应结合个案确认。'),
  },
])

/*
 * 2026-12-13 版式重做（第三批）：下面几个函数只把原有文案切成几段分别排版，
 * 拼回去与原句逐字相同（冒号、空格、括号、箭头都留在原位），不改任何文字。
 */
interface LeadParts {
  lead: string
  rest: string
}

/** 第一个英文或中文冒号的位置，没有时返回 -1 */
function firstColon(text: string) {
  const positions = [text.indexOf(':'), text.indexOf('：')].filter(index => index >= 0)
  return positions.length ? Math.min(...positions) : -1
}

/** 去掉开头空白后的文字，以及被去掉的空白本身（拼回去与原文相同） */
function splitLeadingSpace(text: string) {
  const trimmed = text.trimStart()
  return { space: text.slice(0, text.length - trimmed.length), trimmed }
}

/** “标题：说明” → 标题与说明分开排版；没有冒号时整句作为说明 */
function splitAtColon(text: string): LeadParts {
  const index = firstColon(text)
  return index >= 0 ? { lead: text.slice(0, index + 1), rest: text.slice(index + 1) } : { lead: '', rest: text }
}

/** “节点（说明）” → 节点名称 + 括号说明（括号前的空格留在说明里） */
function splitAtParen(text: string): LeadParts {
  const index = text.search(/\s*[(（]/)
  return index > 0 ? { lead: text.slice(0, index), rest: text.slice(index) } : { lead: text, rest: '' }
}

interface InstallmentHead {
  label: string
  gap: string
  when: string
  arrow: string
  amount: string
  suffix: string
}

/** “第一期：条件 → $金额 存入 Escrow” → 期数 / 条件 / 箭头 / 金额 / 后缀；格式不符时返回 null（整句原样显示） */
function splitInstallment(title: string): InstallmentHead | null {
  const colon = firstColon(title)
  const arrowIndex = title.indexOf('→')
  if (colon < 0 || arrowIndex <= colon)
    return null
  const { space: gap, trimmed: condition } = splitLeadingSpace(title.slice(colon + 1, arrowIndex))
  const when = condition.trimEnd()
  const { space: afterArrow, trimmed: payment } = splitLeadingSpace(title.slice(arrowIndex + 1))
  const amount = payment.match(/^\$[\d,]+/)?.[0] ?? ''
  if (!when || !amount)
    return null
  return {
    label: title.slice(0, colon + 1),
    gap,
    when,
    arrow: `${condition.slice(when.length)}→${afterArrow}`,
    amount,
    suffix: payment.slice(amount.length),
  }
}

interface LedgerRow {
  name: string
  gap: string
  amount: string
  note: string
  sub: boolean
}

/** 账单行：“项目：$金额（说明）” → 项目 / 金额 / 说明；没有冒号的一句是上一行的补充说明 */
function splitLedgerRow(text: string): LedgerRow {
  const colon = firstColon(text)
  if (colon < 0)
    return { name: text, gap: '', amount: '', note: '', sub: true }
  const { space: gap, trimmed: value } = splitLeadingSpace(text.slice(colon + 1))
  const amount = value.match(/^\$[\d,]+/)?.[0] ?? ''
  return { name: text.slice(0, colon + 1), gap, amount, note: value.slice(amount.length), sub: false }
}

const pad = (n: number) => String(n).padStart(2, '0')

const heroPointParts = computed(() => heroPoints.value.map(splitAtColon))
const offeringParts = computed(() => offering.value.map(splitAtColon))
const processStepParts = computed(() => processSteps.value.map(splitAtColon))
const timelineStepParts = computed(() => timelineSteps.value.map(splitAtParen))
const installmentLedger = computed(() => installmentSteps.value.map(section => ({
  title: section.title,
  head: splitInstallment(section.title),
  rows: section.items.map(splitLedgerRow),
})))

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: '/california-surrogacy-consultation',
  name: pageTitle.value,
  description: pageDescription.value,
  about: tt(
    'International surrogacy in the USA for intended parents who live abroad',
    '面向中文与国际准父母的加州代孕咨询',
  ),
  audience: [
    tt('International intended parents', '国际准父母'),
    tt('Chinese-speaking intended parents', '中文准父母'),
  ],
  service: {
    name: tt('International Surrogacy Coordination in the USA', '加州代孕咨询'),
    description: tt(
      'Yunda Surrogacy provides education, coordination, bilingual communication, and case-management support for surrogate screening and matching, cost planning, professional handoffs, and process timelines. Clinics, attorneys, insurance professionals, and escrow providers make or confirm decisions within their own fields.',
      'Yunda Surrogacy围绕代孕妈妈筛查与匹配、费用规划、专业方衔接和流程时间线提供教育、协调、双语沟通与个案管理支持。诊所、律师、保险专业人士和托管机构分别在各自领域作出或确认专业决定。',
    ),
    serviceType: tt('Surrogacy agency services for international intended parents', '加州代孕咨询服务'),
    areaServed: ['California', 'United States', 'International intended parents'],
  },
  breadcrumbs: [
    { name: tt('Home', '首页'), url: '/' },
    { name: tt('For Intended Parents', '准父母'), url: '/intended-parents' },
    { name: tt('Detailed Intended Parent Guides', '准父母补充指南'), url: '/intended-parents' },
    { name: tt('International Surrogacy in the USA', '加州咨询指导'), url: '/california-surrogacy-consultation' },
  ],
  faqs: faqItems.value.map(item => ({
    question: item.q,
    answer: item.a,
  })),
  itemList: {
    name: tt('U.S. surrogacy process for international intended parents', '加州代孕咨询流程'),
    items: processSteps.value.map((step, index) => ({
      position: index + 1,
      name: step,
      url: '/california-surrogacy-consultation',
    })),
  },
  locale: locale.value,
  dateModified: '2026-12-13',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
}))

useHead(() => ({
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-california-surrogacy-consultation-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="ipg csc">
    <AppHeader />
    <!-- 面包屑条：ipg-crumbs 让它融入页面（样式在 ip-guide.css），组件和条目不变 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/intended-parents', label: locale === 'zh' ? '准父母' : 'For Intended Parents' },
        { label: locale === 'zh' ? '加州咨询指导' : 'International Surrogacy in the USA' },
      ]"
    />

    <main>
      <!-- 首屏（第 10 项）：深色通栏，1024px 起两栏；左边眉标、H1、一段导语、按钮和说明，右边错位描边框里的诊所实拍照；
           手机和平板上照片排在文字之后。2026-12-13 按用户反馈收短：第二段导语（英文版）和三条要点移到首屏下面的导读块 -->
      <section class="ipg-band ipg-band--ink csc-hero">
        <span class="ipg-rings csc-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap csc-hero__grid">
          <div class="csc-hero__copy">
            <p class="ipg-eyebrow csc-hero__eyebrow">
              {{ tt('For International Intended Parents', '加州代孕咨询｜美国代孕机构（中文顾问）') }}
            </p>
            <h1 class="ipg-h1 csc-hero__title">
              {{ tt('International Surrogacy in the USA: A Guide for Intended Parents Abroad', '加州代孕咨询｜美国代孕机构（中文顾问）') }}
            </h1>
            <p v-if="!isZh" class="ipg-lead csc-hero__lead">
              Yunda Surrogacy is a California surrogacy agency that works with intended parents who live outside the United States as well as U.S. families. Our bilingual team supports English and Mandarin communication and helps international intended parents understand the U.S. surrogacy process.
            </p>
            <!-- 2026-12-13 用户反馈“首屏太长”：中文版没有上面那段英文导语，所以这段“选择加州代孕机构时……”留在首屏当导语；
                 英文版这段和三条要点移到审阅细带下面的导读块（.csc-intro），文字和链接都没改 -->
            <p v-if="isZh" class="ipg-lead csc-hero__lead">
              {{ tt('Choosing a ', '选择') }}<NuxtLink :to="localePath('/')" class="ipg-inline-link">
                {{ tt('California surrogacy agency', '加州代孕机构') }}
              </NuxtLink>{{ tt(' starts with written scope, screening standards, professional handoffs, communication, cost categories, and a plan for changes. Yunda Surrogacy provides education, bilingual communication, case management, and coordination across surrogate screening, IVF-clinic handoffs, independent legal review, insurance questions, escrow planning, and parentage timelines. Clinics, attorneys, insurance professionals, and escrow providers make their own professional decisions.', '时，应先确认书面服务范围、筛查标准、专业方衔接、沟通方式、费用类别和个案变化时的处理方式。Yunda Surrogacy 提供教育、双语沟通、个案管理，并协调代孕妈妈筛查、IVF 诊所衔接、独立法律审阅、保险问题、托管规划和亲权时间线。诊所、律师、保险专业人士和托管机构分别作出各自的专业决定。') }}
            </p>
            <div class="ipg-btn-row csc-hero__actions">
              <NuxtLink :to="qualificationUrl" class="ipg-btn ipg-btn--primary">
                {{ tt('Share your needs to receive the process & document checklist', '留下需求，发送流程节点与材料清单') }}
              </NuxtLink>
            </div>
            <p class="csc-hero__note">
              {{ tt('After you submit, we send: process milestone checklist + document list (ideal for first-time U.S. surrogacy families).', '留下信息后，我们会发送： 流程节点清单 + 需要准备的材料清单（适合首次了解美国代孕的家庭）。') }}
            </p>
          </div>

          <div class="ipg-frame csc-hero__frame">
            <img
              src="/images/pages/california-surrogacy-consultation/hero.jpg"
              width="1600"
              height="828"
              :alt="tt('Yunda Surrogacy supporting a client at a California fertility clinic', 'Yunda Surrogacy 在加州生殖诊所陪伴客户')"
              fetchpriority="high"
              decoding="async"
              class="ipg-photo csc-hero__photo"
            >
          </div>
        </div>
      </section>

      <!-- 审阅说明细带（第 2 项）：参数不变，只改更新日期（第 3 项），加审阅人头像和简介链接；样式见 ip-guide.css 的 .ipg-trust -->
      <div class="ipg-trust ipg-wrap">
        <SeoTrustNote
          :updated="tt('Last updated: December 13, 2026', '最后更新：2026年12月13日')"
          :reviewed-by="tt('Reviewed by Kayla Luo, Vice President, North America', 'Kayla Luo（北美区副总裁）审阅')"
          reviewer-image="/images/pages/about/kayla-luo-avatar-96.jpg"
          reviewer-image-srcset="/images/pages/about/kayla-luo-avatar-96.jpg 1x, /images/pages/about/kayla-luo-avatar-192.jpg 2x"
          :reviewer-href="`${localePath('/about')}#kayla-luo`"
          :note="tt('This page is for international intended parents, including Chinese-speaking families. Yunda Surrogacy provides education, coordination, bilingual communication, and case-management support; legal, medical, insurance, escrow, and IVF decisions should be confirmed with the relevant professionals.', '本页面向中文与国际准父母。Yunda Surrogacy（孕达代孕）提供教育、协调、双语沟通和个案管理支持；法律、医疗、保险、托管和 IVF 决定应由相应专业人士确认。')"
          :sources="[
            { label: tt('Intended parent process', '准父母代孕流程'), href: localePath('/surrogacy-process') },
            { label: tt('Surrogacy cost guide', '代孕费用指南'), href: localePath('/surrogacy-cost') },
            { label: tt('California protection guide', '加州保障指南'), href: localePath('/surrogacy-protection-california') },
            { label: tt('California Family Code', '加州家庭法'), href: 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=FAM&division=12.&title=&part=7.&chapter=&article=' },
          ]"
        />
      </div>

      <!-- 导读块（2026-12-13 用户反馈“首屏太长”后从首屏移出）：英文版左边“Choosing a California surrogacy agency …”一段、右边三条要点；
           中文版只有三条要点（那段在首屏当导语），排成三栏。文字、链接和勾号都与原来相同 -->
      <section class="ipg-band ipg-band--cream csc-intro" :class="{ 'csc-intro--points-only': isZh }">
        <div class="ipg-wrap csc-intro__grid">
          <p v-if="!isZh" class="ipg-lead csc-intro__body">
            {{ tt('Choosing a ', '选择') }}<NuxtLink :to="localePath('/')" class="ipg-inline-link">
              {{ tt('California surrogacy agency', '加州代孕机构') }}
            </NuxtLink>{{ tt(' starts with written scope, screening standards, professional handoffs, communication, cost categories, and a plan for changes. Yunda Surrogacy provides education, bilingual communication, case management, and coordination across surrogate screening, IVF-clinic handoffs, independent legal review, insurance questions, escrow planning, and parentage timelines. Clinics, attorneys, insurance professionals, and escrow providers make their own professional decisions.', '时，应先确认书面服务范围、筛查标准、专业方衔接、沟通方式、费用类别和个案变化时的处理方式。Yunda Surrogacy 提供教育、双语沟通、个案管理，并协调代孕妈妈筛查、IVF 诊所衔接、独立法律审阅、保险问题、托管规划和亲权时间线。诊所、律师、保险专业人士和托管机构分别作出各自的专业决定。') }}
          </p>
          <ul class="csc-intro__points">
            <li v-for="point in heroPointParts" :key="point.lead + point.rest" class="csc-intro__point">
              <span class="csc-tick" aria-hidden="true">✓</span>
              <strong class="csc-intro__point-lead">{{ point.lead }}</strong>{{ point.rest }}
            </li>
          </ul>
        </div>
      </section>

      <!-- 01 我们能提供什么：六项排成带镂空编号的细线网格（桌面 3 × 2，平板 2 × 3，手机单列） -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap">
          <div class="csc-head">
            <span class="ipg-eyebrow csc-chapter" data-n="01" aria-hidden="true" />
            <h2 class="ipg-h2 csc-h2">
              {{ tt('How Yunda Surrogacy Supports International Intended Parents in California', 'Yunda Surrogacy 在加州代孕咨询中，重点帮你把“复杂”变成“可控”') }}
            </h2>
          </div>
          <ul class="csc-offers">
            <li v-for="(item, idx) in offeringParts" :key="item.lead + item.rest" class="csc-offer">
              <span class="ipg-num ipg-num--sm csc-offer__num" :data-n="pad(idx + 1)" aria-hidden="true" />
              <p class="csc-offer__text">
                <strong class="csc-offer__lead">{{ item.lead }}</strong>{{ item.rest }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- 02 国际家庭需要尽早规划的事项（2026-12-11 文案）：左边阅读栏，右边白色面板里四条带箭头的延伸阅读链接 -->
      <section class="ipg-band ipg-band--sage">
        <div class="ipg-wrap csc-plan">
          <div class="csc-plan__text">
            <span class="ipg-eyebrow csc-chapter" data-n="02" aria-hidden="true" />
            <h2 class="ipg-h2 csc-h2 csc-h2--loose">
              {{ tt('What International Families Should Plan Early', '国际家庭需要尽早规划的事项') }}
            </h2>
            <p class="ipg-body csc-plan__body">
              {{ tt('Cross-border surrogacy brings extra questions: language, time zones, travel planning, U.S. clinic coordination, legal timing, insurance, escrow and newborn paperwork. Ask your IVF clinic early about time-zone communication, translated records, embryo or donor-tissue transport, local monitoring, travel, and who can receive clinical instructions. Many planning and coordination steps may be handled remotely, but travel, clinic, shipping, legal and document requirements depend on the countries, states, providers and treatment plan involved. An international insurance policy does not automatically replace the gestational carrier’s U.S. health plan. Surrogacy laws, citizenship rules and immigration requirements vary by country and must be confirmed by licensed legal professionals.', '跨境代孕会带来额外的问题：语言、时差、旅行规划、美国诊所协调、法律时间节点、保险、托管和新生儿文件。请尽早向 IVF 诊所确认跨时区沟通、翻译资料、胚胎或供体组织运输、当地监测、出行安排，以及谁可以接收临床指示。很多规划和协调可以远程进行，但旅行、诊所、运输、法律和文件要求取决于涉及的国家、州、专业方与治疗方案。国际保单不会自动替代代孕妈妈在美国的医疗保险。各国的代孕法律、国籍规定和移民要求不同，必须由持证法律专业人士确认。') }}
            </p>
          </div>
          <ul class="ipg-panel csc-plan__links">
            <li>
              <NuxtLink :to="localePath('/partner-ivf-clinics')" class="csc-plan__link">
                {{ tt('IVF clinic coordination', 'IVF 诊所协调') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/egg-donation')" class="csc-plan__link">
                {{ tt('Egg donor surrogacy', '供卵代孕指南') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/surrogacy-protection-california')" class="csc-plan__link">
                {{ tt('California surrogacy laws, escrow and insurance', '加州代孕法律、托管与保险') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/single-parents-lgbtq')" class="csc-plan__link">
                {{ tt('LGBTQ+ and single parent surrogacy', 'LGBTQ+ 与单身父母代孕') }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </section>

      <!-- 03 流程概览：深色通栏里的 1–6 时间线；1200px 起六步一排、768–1199px 三步一排（节点之间短线相连），手机竖排 -->
      <section class="ipg-band ipg-band--ink csc-process">
        <span class="ipg-rings csc-process__rings" aria-hidden="true" />
        <div class="ipg-wrap csc-process__wrap">
          <div class="csc-head">
            <span class="ipg-eyebrow csc-chapter" data-n="03" aria-hidden="true" />
            <h2 class="ipg-h2 csc-h2">
              {{ tt('Surrogacy Process in the USA for International Parents', '美国代孕流程') }}
            </h2>
          </div>
          <ol class="ipg-timeline csc-steps">
            <li v-for="(step, idx) in processStepParts" :key="step.lead + step.rest" class="csc-step">
              <span class="ipg-node csc-node" :data-n="idx + 1" aria-hidden="true" />
              <p class="csc-step__text">
                <strong class="csc-step__title">{{ step.lead }}</strong>{{ step.rest }}
              </p>
            </li>
          </ol>
          <p class="csc-process__more">
            {{ tt('For every step in detail, see the ', '每一步的详细说明，请看') }}<NuxtLink :to="localePath('/surrogacy-process')" class="ipg-inline-link">
              {{ tt('surrogacy process for intended parents', '准父母代孕流程') }}
            </NuxtLink>{{ tt('.', '。') }}
          </p>
        </div>
      </section>

      <!-- 04 费用与付款节点（第 12 项）：沙色通栏；说明文字之后是三期付款账单（桌面三栏、手机上下排），
           每期的条目排成细线行（项目在左、金额在右），最后是“不包含哪些费用” -->
      <section class="ipg-band ipg-band--sand csc-cost">
        <div class="ipg-wrap">
          <div class="csc-head csc-cost__head">
            <span class="ipg-eyebrow csc-chapter" data-n="04" aria-hidden="true" />
            <h2 class="ipg-h2 csc-h2">
              {{ tt('Program Cost and Payment Stages for International Intended Parents', '加州代孕多少钱？费用怎么拆、怎么付更安心') }}
            </h2>
          </div>
          <div class="csc-cost__intro">
            <p class="ipg-lead csc-cost__lead">
              {{ tt('We break U.S. surrogacy costs into a clear, controllable structure and manage funds in stages via escrow to avoid information gaps and budget surprises.', '我们把美国代孕费用拆成“可读、可控”的结构，并通过信托账户（Escrow）分阶段管理资金，避免信息差与预算失控。') }}
            </p>
            <div class="csc-cost__notes">
              <p class="csc-cost__disclaimer">
                {{ tt('The current 2026 estimate is intended-parent project-planning background. It is not surrogate income, a final quote, or proof of insurance coverage. IVF clinic fees and newborn medical care may be separate.', '当前 2026 年预估仅用于准父母项目规划背景，不是代孕妈妈收入、最终报价或保险承保依据。IVF 诊所费用和新生儿医疗费用可能另计。') }}
              </p>
              <p class="csc-cost__more">
                {{ tt('Looking for surrogacy cost in California? See the ', '想看加州代孕费用的完整拆分？请查看') }}<NuxtLink :to="localePath('/surrogacy-cost')" class="ipg-inline-link">
                  {{ tt('full surrogacy cost breakdown', '代孕费用指南') }}
                </NuxtLink>{{ tt('.', '。') }}
              </p>
            </div>
          </div>

          <div class="csc-ledger-head">
            <h3 class="ipg-h3 csc-ledger-head__title">
              {{ tt('Three installment rhythm (budget by milestones)', '三笔打款节奏（让预算“按节点走”）') }}
            </h3>
            <p class="csc-ledger-head__note">
              {{ tt('Costs may vary by surrogate match and case specifics; final billing applies.', '不同代孕妈妈匹配与个案情况会导致费用浮动，具体以实际账单为准。') }}
            </p>
          </div>
          <ol class="csc-ledger">
            <li v-for="(section, idx) in installmentLedger" :key="section.title" class="csc-inst" :class="`csc-inst--${idx + 1}`">
              <p v-if="section.head" class="csc-inst__head">
                <span class="ipg-label csc-inst__label">{{ section.head.label }}</span>{{ section.head.gap }}<span class="csc-inst__when">{{ section.head.when }}</span><span class="csc-inst__pay"><span class="csc-inst__arrow">{{ section.head.arrow }}</span><span class="csc-inst__amount">{{ section.head.amount }}</span><span class="csc-inst__suffix">{{ section.head.suffix }}</span></span>
              </p>
              <p v-else class="csc-inst__head csc-inst__when">
                {{ section.title }}
              </p>
              <ul class="csc-inst__rows">
                <li
                  v-for="row in section.rows"
                  :key="row.name + row.note"
                  class="csc-row"
                  :class="{ 'csc-row--sub': row.sub }"
                >
                  <span class="csc-row__name">{{ row.name }}</span>{{ row.gap }}<span v-if="row.amount" class="csc-row__amount">{{ row.amount }}</span><span v-if="row.note" class="csc-row__note">{{ row.note }}</span>
                </li>
              </ul>
            </li>
          </ol>
          <div class="csc-excl">
            <p class="csc-excl__title">
              {{ tt('What’s not included?', '哪些费用不包含？') }}
            </p>
            <p class="csc-excl__text">
              {{ tt('IVF clinic fees and newborn hospital charges are not included.', '不包含试管婴儿诊所费用；不包含宝宝出生后在医院产生的医疗费用。') }}
            </p>
          </div>
        </div>
      </section>

      <!-- 05 额外费用与保险：两个 H2 左右并排（中间一条细线，手机上下排），两份清单直接展开（去掉原来的展开 / 收起按钮） -->
      <section class="ipg-band ipg-band--paper csc-extra">
        <div class="ipg-wrap">
          <span class="ipg-eyebrow csc-chapter csc-extra__chapter" data-n="05" aria-hidden="true" />
          <div class="csc-pair">
            <div class="csc-pair__col">
              <h2 class="csc-pair__title">
                {{ tt('What situations increase costs?', '哪些情况会增加费用？') }}
              </h2>
              <p class="ipg-body csc-pair__intro">
                {{ tt('Different surrogates and cases may trigger extra costs. Common examples:', '不同代孕妈妈与个案会触发额外费用，常见包括（示例清单）：') }}
              </p>
              <ul class="csc-plus">
                <li v-for="item in extraCosts" :key="item" class="csc-plus__item">
                  {{ item }}
                </li>
              </ul>
            </div>
            <div class="csc-pair__col">
              <h2 class="csc-pair__title">
                {{ tt('How is surrogate insurance handled?', '代孕妈妈保险怎么处理？') }}
              </h2>
              <ul class="csc-ins">
                <li v-for="item in insurancePoints" :key="item" class="csc-ins__item">
                  {{ item }}
                </li>
              </ul>
              <p class="csc-pair__callout">
                {{ tt('Leave your budget, state and embryo status in the form to get a cost range and a risk checklist for your case.', '在表单里留言“预算/州/是否已有胚胎”，获取你的专属费用区间与风险点清单') }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 06 为什么选择 Yunda Surrogacy：深色通栏；左边 H2，右边导语做成引语；四项排成带镂空编号的四栏（H3 不变），下面是原有按钮 -->
      <section class="ipg-band ipg-band--ink csc-why">
        <span class="ipg-rings csc-why__rings" aria-hidden="true" />
        <div class="ipg-wrap csc-why__wrap">
          <div class="ipg-head csc-why__head">
            <div>
              <span class="ipg-eyebrow csc-chapter" data-n="06" aria-hidden="true" />
              <h2 class="ipg-h2 csc-h2 csc-h2--loose">
                {{ tt('Founded in Los Angeles, we manage every step like a deliverable project', '作为洛杉矶起家的美国代孕机构，我们把每一步做成可交付的“项目管理”') }}
              </h2>
            </div>
            <p class="csc-why__quote">
              {{ tt('You’re not buying a “promise”—you’re buying process management, compliant coordination, and transparent delivery.', '你不是在买一个“承诺”，而是在买一套流程管理 + 合规协同 + 透明交付的能力。') }}
            </p>
          </div>
          <ul class="csc-why__list">
            <li v-for="(item, idx) in whyYunda" :key="item.title" class="csc-why__item">
              <span class="ipg-num ipg-num--sm csc-why__num" :data-n="pad(idx + 1)" aria-hidden="true" />
              <h3 class="ipg-h3 csc-why__title">
                {{ item.title }}
              </h3>
              <p class="ipg-body csc-why__text">
                {{ item.detail }}
              </p>
            </li>
          </ul>
          <div class="ipg-btn-row csc-why__actions">
            <NuxtLink :to="qualificationUrl" class="ipg-btn ipg-btn--primary">
              {{ tt('Free Consultation (English/Chinese)', '免费中文咨询') }}
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- 07 关键节点一览：浅蓝通栏；八个节点在 1024px 起沿中轴左右交错排列，平板和手机用共用的竖排时间线 -->
      <section class="ipg-band ipg-band--sky csc-miles-band">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <div>
              <span class="ipg-eyebrow csc-chapter" data-n="07" aria-hidden="true" />
              <h2 class="ipg-h2 csc-h2">
                {{ tt('California surrogacy timeline: key milestones at a glance', '加州代孕流程怎么走？关键节点一览') }}
              </h2>
            </div>
            <p class="ipg-lead csc-miles__intro">
              {{ tt('International families often want to know that the process is clear and that someone is responsible for each step. We break the journey into milestones and agree the update channel and frequency for your case, which keeps cross-border communication simple. Most journeys take about 12–16 months overall, but pacing differs by family.', '很多华人家庭咨询加州代孕时，最想确认两件事：代孕流程是否清晰、每一步是否有人负责推进。我们把旅程拆成可执行的节点，并由项目经理按周/月更新进度，减少跨境沟通成本。') }}
            </p>
          </div>
          <ol class="ipg-timeline csc-miles">
            <li
              v-for="(item, idx) in timelineStepParts"
              :key="item.lead + item.rest"
              class="csc-mile"
              :style="{ '--row': idx + 1 }"
            >
              <span class="ipg-node csc-node" :data-n="idx + 1" aria-hidden="true" />
              <p class="csc-mile__text">
                <strong class="csc-mile__title">{{ item.lead }}</strong>{{ item.rest }}
              </p>
            </li>
          </ol>
          <p class="csc-miles__note">
            {{ tt('Actual timing depends on matching speed, clinic scheduling, and transfer attempts. After consultation, we provide a realistic milestone plan.', '实际时间线会受代孕妈妈匹配速度、诊所排期、移植次数等影响。我们会在咨询后给你“可落地的节点计划”。') }}
          </p>
        </div>
      </section>

      <!-- 08 常见问题：桌面端左边标题和原有按钮吸附，右边单列原生 details（答案始终在服务端 HTML 里，第一条默认展开） -->
      <section class="ipg-band ipg-band--paper">
        <div class="ipg-wrap csc-faq">
          <div class="csc-faq__head">
            <span class="ipg-eyebrow csc-chapter" data-n="08" aria-hidden="true" />
            <h2 class="ipg-h2 csc-h2">
              {{ tt('U.S. Surrogacy FAQs for International Intended Parents', '美国代孕（加州）常见问题') }}
            </h2>
            <div class="ipg-btn-row csc-faq__actions">
              <NuxtLink :to="qualificationUrl" class="ipg-btn ipg-btn--ghost">
                {{ tt('Submit the form to receive details (advisor contact)', '提交表单领取（中文顾问对接）') }}
              </NuxtLink>
            </div>
          </div>
          <div class="csc-faq__list">
            <DisclosureGroup>
              <details
                v-for="(item, idx) in faqItems"
                :key="item.q"
                class="ipg-faq"
                :open="idx === 0"
              >
                <summary>
                  <span class="ipg-faq__q">{{ item.q }}</span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <div class="ipg-faq__a">
                  <p class="ipg-body ipg-reading">
                    {{ item.a }}
                  </p>
                </div>
              </details>
            </DisclosureGroup>
          </div>
        </div>
      </section>

      <!-- 信任证明带（第 3 项）：共用组件，放在结尾 CTA 正前方 -->
      <IpgProofBand tone="sand" />

      <!-- 结尾 CTA：深色通栏 + 同心圆；按钮是原来最后一个按钮。上面一句复用首屏按钮下的原有说明（站内已有文案，不是新文字） -->
      <section class="ipg-band ipg-band--ink csc-cta">
        <span class="ipg-rings csc-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap csc-cta__inner">
          <p class="csc-cta__statement">
            {{ tt('After you submit, we send: process milestone checklist + document list (ideal for first-time U.S. surrogacy families).', '留下信息后，我们会发送： 流程节点清单 + 需要准备的材料清单（适合首次了解美国代孕的家庭）。') }}
          </p>
          <div class="ipg-btn-row csc-cta__actions">
            <NuxtLink :to="qualificationUrl" class="ipg-btn ipg-btn--primary">
              {{ tt('Submit the form to receive details (advisor contact)', '提交表单领取（中文顾问对接）') }}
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
 * /california-surrogacy-consultation 页面样式（2026-12-13 第三批版式重做，批准第 1–3、10–12 项）
 * 共用版式在 assets/css/ip-guide.css（只读），这里只写本页的组合。覆盖共用样式的地方：
 * - 编号（版块眉标、镂空编号、时间线节点）用 data-n + CSS 输出，属装饰（aria-hidden），不进页面文字；
 * - .ipg-timeline：流程 6 步在 768px 起改成横排（节点之间短线相连），关键节点 8 步在 1024px 起沿中轴左右交错；手机保持共用竖排；
 * - .ipg-band--ink：首屏改成 overflow: clip（仍裁掉同心圆），右栏照片才能吸附；
 * - .ipg-frame：手机上错位描边收到 10px，离屏幕边缘留出空隙；
 * - 中文页的编号和金额用 Cormorant 数字，与英文页一致。
 */

/* ---------- 通用 ---------- */
.csc-h2 {
  margin-top: 16px;
}

@media (min-width: 1024px) {
  .csc-h2 {
    margin-top: 20px;
  }
}

.csc-head {
  max-width: 880px;
  margin-bottom: 40px;
}

@media (min-width: 1024px) {
  .csc-head {
    margin-bottom: 56px;
  }
}

/* 版块编号：只有数字的眉标（细线 + Cormorant 数字），数字写在 data-n 里 */
.csc-chapter::after {
  content: attr(data-n);
  font-family: 'Cormorant', var(--font-display);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.06em;
  font-variant-numeric: lining-nums;
}

.csc-node::before,
.csc-offer__num::before,
.csc-why__num::before {
  content: attr(data-n);
}

:is(.ipg-h1, .ipg-h2, .ipg-h3, .csc-pair__title, .csc-cta__statement, .csc-inst__when) {
  text-wrap: balance;
}

:is(.ipg-lead, .ipg-body, .ipg-faq__q, .csc-offer__text, .csc-step__text, .csc-mile__text) {
  text-wrap: pretty;
}

/* 中文换行：标题只在标点和空格处换行（“加州代孕流程怎么走？/ 关键节点一览”），放不下时才在字间断开。
 * 两个 H2 的第一个分句比手机一行长（“国际家庭需要尽早规划的事项”“……美国代孕机构，”），keep-all 会在放不下处硬断、末行只剩一两个字，
 * 所以它们（.csc-h2--loose）在手机上改用普通换行 + 平衡换行；常见问题和结尾那句话同理，不用 keep-all */
:lang(zh) :is(.ipg-h1, .ipg-h2, .ipg-h3, .csc-pair__title) {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

@media (max-width: 639px) {
  :lang(zh) .csc-h2--loose {
    word-break: normal;
  }
}

:lang(zh) :is(.ipg-num, .ipg-node, .csc-inst__amount, .csc-row__amount) {
  font-family: 'Cormorant', var(--font-display);
}

/* 手机上错位描边收小，离屏幕边缘留出空隙 */
@media (max-width: 639px) {
  .ipg-frame::before {
    transform: translate(10px, 10px);
  }
}

/* ---------- 首屏 ---------- */
.csc-hero {
  padding-block: 48px 64px;
  overflow: hidden;
  overflow: clip;
}

@media (min-width: 1024px) {
  .csc-hero {
    padding-block: 64px 80px;
  }
}

.csc-hero__rings {
  display: none;
}

/* 同心圆放在右下角，压在照片后面做点缀 */
@media (min-width: 1024px) {
  .csc-hero__rings {
    display: block;
    right: -190px;
    bottom: -300px;
  }
}

.csc-hero__grid {
  position: relative;
  display: grid;
  gap: 44px;
}

/* 1024–1199px 照片栏 320px（另留 16px 给错位描边）；1200px 起 440px */
@media (min-width: 1024px) {
  .csc-hero__grid {
    grid-template-columns: minmax(0, 1fr) 336px;
    column-gap: 56px;
    align-items: center;
  }
}

@media (min-width: 1200px) {
  .csc-hero__grid {
    grid-template-columns: minmax(0, 1fr) 456px;
    column-gap: 80px;
  }
}

.csc-hero__title {
  max-width: 13em;
  margin-top: 22px;
}

:lang(zh) .csc-hero__title {
  max-width: none;
}

.csc-hero__lead {
  max-width: 36em;
  margin-top: 24px;
  color: rgba(250, 241, 224, 0.9);
}

/* 原有的“✓”字符：深橙实心圆 + 白色勾（白字对 #a8652f 约 4.6:1） */
.csc-tick {
  position: absolute;
  top: 0.18em;
  left: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--ipg-maple-deep);
  font-family: system-ui, sans-serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  color: #fff;
}

.csc-hero__actions {
  margin-top: 32px;
}

.csc-hero__note {
  max-width: 36em;
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(250, 241, 224, 0.74);
}

@media (min-width: 1024px) {
  .csc-hero__note {
    font-size: 15px;
  }
}

/* 原图 1600 × 828；手机 4:3、平板 16:10、桌面 4:3（2026-12-13 由 4:5 改为横幅，首屏不再被照片撑高），裁切中心对准两位人物和诊所标识 */
.csc-hero__frame {
  width: calc(100% - 10px);
}

.csc-hero__photo {
  height: auto;
  aspect-ratio: 4 / 3;
  object-position: 38% 50%;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
}

@media (min-width: 640px) {
  .csc-hero__frame {
    width: calc(100% - 16px);
  }

  .csc-hero__photo {
    aspect-ratio: 16 / 10;
  }
}

@media (min-width: 1024px) {
  .csc-hero__frame {
    width: auto;
    margin-right: 16px;
  }

  .csc-hero__photo {
    aspect-ratio: 4 / 3;
    object-position: 41% 50%;
  }
}

/* ---------- 首屏下面的导读块（2026-12-13 从首屏移出的第二段导语和三条要点） ---------- */
/* 和上面的审阅细带同在奶油色底上，用一条细线分开；下一个纸白色带前由 ip-guide.css 自动加细线 */
.csc-intro {
  padding-block: 4px 56px;
}

.csc-intro__grid {
  display: grid;
  gap: 28px;
  padding-top: 32px;
  border-top: 1px solid var(--ipg-line);
}

.csc-intro__body {
  max-width: 40em;
}

.csc-intro__points {
  display: grid;
  gap: 16px;
  font-size: 16px;
  line-height: 1.65;
  color: rgba(60, 36, 21, 0.82);
}

.csc-intro__point {
  position: relative;
  padding-left: 36px;
}

.csc-intro__point-lead {
  font-weight: 700;
  color: var(--ipg-bark);
}

@media (min-width: 1024px) {
  .csc-intro {
    padding-block: 4px 72px;
  }

  .csc-intro__grid {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    column-gap: 72px;
    align-items: start;
    padding-top: 44px;
  }

  /* 中文版只有三条要点：排成三栏 */
  .csc-intro--points-only .csc-intro__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .csc-intro--points-only .csc-intro__points {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 40px;
  }
}

/* ---------- 01 我们能提供什么：细线网格 ---------- */
.csc-offers {
  display: grid;
  border-top: 1px solid var(--ipg-line-strong);
}

/* 手机：编号与标题同一行，说明占满整行 */
.csc-offer {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  align-items: start;
  padding-block: 28px 32px;
  border-bottom: 1px solid var(--ipg-line);
}

.csc-offer__text {
  font-size: 16px;
  line-height: 1.75;
  color: rgba(60, 36, 21, 0.84);
}

.csc-offer__lead {
  display: block;
  margin-bottom: 8px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-bark);
}

:lang(zh) .csc-offer__lead {
  font-size: 19px;
  line-height: 1.5;
}

@media (min-width: 640px) {
  .csc-offers {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .csc-offer {
    display: block;
    padding: 32px 32px 36px;
    border-left: 1px solid var(--ipg-line);
  }

  .csc-offer__text {
    margin-top: 22px;
  }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .csc-offer:nth-child(2n + 1) {
    padding-left: 0;
    border-left: 0;
  }

  .csc-offer:nth-child(2n) {
    padding-right: 0;
  }
}

@media (min-width: 1024px) {
  .csc-offers {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .csc-offer {
    padding: 36px 40px 40px;
  }

  .csc-offer:nth-child(3n + 1) {
    padding-left: 0;
    border-left: 0;
  }

  .csc-offer:nth-child(3n) {
    padding-right: 0;
  }

  .csc-offer__lead {
    font-size: 24px;
  }

  :lang(zh) .csc-offer__lead {
    font-size: 20px;
  }
}

/* ---------- 02 尽早规划：阅读栏 + 链接面板 ---------- */
.csc-plan {
  display: grid;
  gap: 40px;
}

@media (min-width: 1024px) {
  .csc-plan {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 88px;
    align-items: center;
  }
}

.csc-plan__body {
  max-width: 62ch;
  margin-top: 24px;
}

:lang(zh) .csc-plan__body {
  max-width: 38em;
}

.csc-plan__links {
  padding: 6px 24px;
}

@media (min-width: 640px) {
  .csc-plan__links {
    padding: 10px 36px;
  }
}

.csc-plan__links > li + li {
  border-top: 1px solid var(--ipg-line);
}

.csc-plan__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 72px;
  padding-block: 18px;
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-bark);
  transition: color 0.2s ease;
}

:lang(zh) .csc-plan__link {
  font-size: 18px;
  line-height: 1.5;
}

.csc-plan__link::after {
  content: '';
  flex: none;
  width: 16px;
  height: 12px;
  background: var(--ipg-accent);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
  transition: transform 0.2s ease;
}

.csc-plan__link:hover {
  color: var(--ipg-accent);
}

.csc-plan__link:hover::after {
  transform: translateX(4px);
}

/* ---------- 03 流程（深色）：时间线 ---------- */
.csc-process__rings {
  display: none;
}

@media (min-width: 1024px) {
  .csc-process__rings {
    display: block;
    right: -260px;
    bottom: -340px;
  }
}

.csc-process__wrap {
  position: relative;
}

.csc-steps {
  gap: 32px;
}

.csc-step__text {
  padding-top: 6px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(250, 241, 224, 0.8);
}

.csc-step__title {
  display: block;
  margin-bottom: 6px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-cream);
}

:lang(zh) .csc-step__title {
  font-size: 19px;
  line-height: 1.5;
}

@media (min-width: 1024px) {
  .csc-step__title {
    margin-bottom: 8px;
    font-size: 24px;
    line-height: 1.25;
  }

  :lang(zh) .csc-step__title {
    font-size: 20px;
    line-height: 1.5;
  }
}

/* 横排：节点在上，节点之间画一段短线；每行最后一步不画 */
@media (min-width: 768px) {
  .csc-steps {
    --csc-step-gap: 32px;

    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: var(--csc-step-gap);
    row-gap: 48px;
  }

  .csc-steps::before {
    display: none;
  }

  .csc-step {
    padding: 64px 0 0;
  }

  .csc-step__text {
    padding-top: 0;
  }

  .csc-step::after {
    content: '';
    position: absolute;
    top: 20px;
    left: 52px;
    right: calc(12px - var(--csc-step-gap));
    height: 1px;
    background: rgba(250, 241, 224, 0.3);
  }

  .csc-step:nth-child(3n)::after,
  .csc-step:last-child::after {
    display: none;
  }
}

@media (min-width: 1200px) {
  .csc-steps {
    --csc-step-gap: 28px;

    grid-template-columns: repeat(6, minmax(0, 1fr));
  }

  .csc-step:nth-child(3n)::after {
    display: block;
  }

  .csc-step:last-child::after {
    display: none;
  }
}

.csc-process__more {
  max-width: 48em;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--ipg-line-light);
  font-size: 17px;
  line-height: 1.7;
  color: rgba(250, 241, 224, 0.84);
}

@media (min-width: 1024px) {
  .csc-process__more {
    margin-top: 56px;
  }
}

/* ---------- 04 费用（沙色）：账单 ---------- */
.csc-cost__head {
  margin-bottom: 28px;
}

.csc-cost__intro {
  display: grid;
  gap: 24px;
}

@media (min-width: 1024px) {
  .csc-cost__intro {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    column-gap: 72px;
    align-items: start;
  }
}

.csc-cost__lead {
  color: rgba(60, 36, 21, 0.88);
}

.csc-cost__notes {
  display: grid;
  gap: 16px;
}

/* 预估说明：叹号圆圈 + 强调色小字（原来就是强调色） */
.csc-cost__disclaimer {
  display: flex;
  gap: 12px;
  font-size: 16px;
  line-height: 1.65;
  color: var(--ipg-accent);
}

.csc-cost__disclaimer::before,
.csc-excl::before {
  content: '!';
  content: '!' / '';
  flex: none;
  width: 22px;
  height: 22px;
  margin-top: 2px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-size: 12px;
  font-weight: 700;
  line-height: 20px;
  text-align: center;
  color: var(--ipg-accent);
}

.csc-cost__more {
  padding-left: 34px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(60, 36, 21, 0.84);
}

.csc-ledger-head {
  display: grid;
  gap: 8px;
  margin-top: 48px;
  padding-bottom: 20px;
}

@media (min-width: 1024px) {
  .csc-ledger-head {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: baseline;
    column-gap: 40px;
    margin-top: 64px;
  }

  .csc-ledger-head__note {
    justify-self: end;
    text-align: right;
  }
}

.csc-ledger-head__note {
  font-size: 16px;
  line-height: 1.6;
  color: rgba(60, 36, 21, 0.76);
}

@media (min-width: 1024px) {
  .csc-ledger-head__note {
    font-size: 15px;
  }
}

.csc-ledger {
  display: grid;
  border-top: 2px solid var(--ipg-bark);
}

.csc-inst {
  --csc-inst-color: var(--ipg-maple-deep);

  padding-block: 28px 8px;
}

.csc-inst--2 {
  --csc-inst-color: var(--ipg-maple);
}

.csc-inst--3 {
  --csc-inst-color: var(--ipg-harvest);
}

.csc-inst + .csc-inst {
  border-top: 1px solid var(--ipg-line-strong);
}

@media (min-width: 1024px) {
  .csc-ledger {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .csc-inst {
    padding: 34px 32px 8px;
  }

  .csc-inst:first-child {
    padding-left: 0;
  }

  .csc-inst:last-child {
    padding-right: 0;
  }

  .csc-inst + .csc-inst {
    border-top: 0;
    border-left: 1px solid var(--ipg-line-strong);
  }
}

/* 每期表头：期数（小号大写 + 色点）/ 付款条件 / 箭头 + 大号金额 + 后缀；顺序与原句一致 */
.csc-inst__head {
  display: grid;
  gap: 10px;
}

.csc-inst__label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.csc-inst__label::before {
  content: '';
  flex: none;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--csc-inst-color);
}

.csc-inst__when {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-bark);
}

:lang(zh) .csc-inst__when {
  font-size: 18px;
  line-height: 1.55;
}

.csc-inst__pay {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
  margin-top: 4px;
}

.csc-inst__arrow {
  font-size: 22px;
  line-height: 1;
  color: var(--ipg-maple-deep);
}

.csc-inst__amount {
  font-family: var(--font-display);
  font-size: 46px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.01em;
  font-variant-numeric: lining-nums tabular-nums;
  color: var(--ipg-bark);
}

@media (min-width: 1024px) {
  .csc-inst__amount {
    font-size: 56px;
  }
}

.csc-inst__suffix {
  font-size: 15px;
  font-weight: 600;
  color: rgba(60, 36, 21, 0.74);
}

.csc-inst__rows {
  margin-top: 26px;
  border-top: 1px solid var(--ipg-line-strong);
}

/* 账单行：项目在左、金额在右；金额后的括号说明和没有金额的说明另起一行 */
.csc-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: 16px;
  padding-block: 14px;
  border-bottom: 1px solid var(--ipg-line);
  font-size: 16px;
  line-height: 1.5;
  color: var(--ipg-bark);
}

.csc-row:last-child {
  border-bottom: 0;
}

.csc-row__amount {
  grid-column: 2;
  grid-row: 1;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  text-align: right;
  font-variant-numeric: lining-nums tabular-nums;
}

.csc-row__note {
  grid-column: 1 / -1;
  margin-top: 4px;
  font-size: 15px;
  line-height: 1.55;
  color: rgba(60, 36, 21, 0.72);
}

/* 没有金额的一句是上一行的补充说明：紧贴上一行，前面一条短横线 */
.csc-row:has(+ .csc-row--sub) {
  border-bottom: 0;
}

.csc-row--sub {
  display: block;
  position: relative;
  padding: 0 0 14px 20px;
  font-size: 15px;
  color: rgba(60, 36, 21, 0.72);
}

.csc-row--sub::before {
  content: '';
  position: absolute;
  top: 0.75em;
  left: 0;
  width: 10px;
  height: 1px;
  background: currentColor;
}

@media (max-width: 1023px) {
  .csc-row__note,
  .csc-row--sub {
    font-size: 16px;
  }
}

.csc-excl {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  column-gap: 14px;
  row-gap: 4px;
  margin-top: 32px;
  padding: 22px 24px;
  border: 1px solid var(--ipg-line-strong);
  border-radius: 20px;
  background: rgba(255, 250, 240, 0.72);
}

.csc-excl::before {
  grid-row: span 2;
}

.csc-excl__title {
  font-weight: 700;
  line-height: 1.5;
  color: var(--ipg-bark);
}

.csc-excl__text {
  grid-column: 2;
  font-size: 16px;
  line-height: 1.65;
  color: rgba(60, 36, 21, 0.84);
}

@media (min-width: 768px) {
  .csc-excl {
    grid-template-columns: 22px auto minmax(0, 1fr);
    align-items: baseline;
  }

  .csc-excl::before {
    grid-row: auto;
    align-self: start;
  }

  .csc-excl__text {
    grid-column: 3;
  }
}

/* ---------- 05 额外费用与保险：两栏 ---------- */
.csc-extra__chapter {
  margin-bottom: 28px;
}

.csc-pair {
  display: grid;
}

.csc-pair__col {
  padding-bottom: 40px;
}

.csc-pair__col + .csc-pair__col {
  padding: 40px 0 0;
  border-top: 1px solid var(--ipg-line-strong);
}

@media (min-width: 900px) {
  .csc-pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .csc-pair__col {
    padding: 0 56px 0 0;
  }

  .csc-pair__col + .csc-pair__col {
    padding: 0 0 0 56px;
    border-top: 0;
    border-left: 1px solid var(--ipg-line-strong);
  }
}

@media (min-width: 1024px) {
  .csc-pair__col {
    padding-right: 80px;
  }

  .csc-pair__col + .csc-pair__col {
    padding-left: 80px;
  }
}

.csc-pair__title {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 600;
  line-height: 1.15;
}

@media (min-width: 1024px) {
  .csc-pair__title {
    font-size: 38px;
  }
}

:lang(zh) .csc-pair__title {
  font-size: 25px;
  line-height: 1.4;
}

@media (min-width: 1024px) {
  :lang(zh) .csc-pair__title {
    font-size: 30px;
  }
}

.csc-pair__intro {
  margin-top: 14px;
}

.csc-plus,
.csc-ins {
  margin-top: 26px;
  border-top: 1px solid var(--ipg-line-strong);
}

/* 会增加费用的情况：每行前面一个“+”圆圈（装饰） */
.csc-plus__item,
.csc-ins__item {
  position: relative;
  padding: 16px 0 16px 38px;
  border-bottom: 1px solid var(--ipg-line);
  font-size: 17px;
  line-height: 1.55;
  color: var(--ipg-bark);
}

.csc-plus__item::before {
  content: '';
  position: absolute;
  top: calc(16px + 0.12em);
  left: 0;
  width: 22px;
  height: 22px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  background:
    linear-gradient(var(--ipg-accent), var(--ipg-accent)) center / 10px 1.5px no-repeat,
    linear-gradient(var(--ipg-accent), var(--ipg-accent)) center / 1.5px 10px no-repeat;
}

/* 保险两条：前面一个实心色点 */
.csc-ins__item {
  font-size: 16.5px;
  line-height: 1.7;
  color: rgba(60, 36, 21, 0.86);
}

.csc-ins__item::before {
  content: '';
  position: absolute;
  top: calc(16px + 0.62em);
  left: 7px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ipg-maple-deep);
}

.csc-pair__callout {
  margin-top: 28px;
  padding: 20px 22px;
  border-left: 3px solid var(--ipg-maple);
  border-radius: 0 16px 16px 0;
  background: var(--ipg-sand);
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ipg-bark);
}

:lang(zh) .csc-pair__callout {
  font-size: 18px;
  line-height: 1.65;
}

/* ---------- 06 为什么选择我们（深色）：四栏 ---------- */
.csc-why__rings {
  display: none;
}

@media (min-width: 1024px) {
  .csc-why__rings {
    display: block;
    top: -320px;
    left: -280px;
  }
}

.csc-why__wrap {
  position: relative;
}

@media (min-width: 1024px) {
  .csc-why__head {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  }
}

/* 导语做成引语：Cormorant 斜体 + 左侧强调色细线 */
.csc-why__quote {
  padding-left: 22px;
  border-left: 2px solid var(--ipg-maple);
  font-family: var(--font-display);
  font-size: 23px;
  font-style: italic;
  font-weight: 500;
  line-height: 1.4;
  color: var(--ipg-cream);
}

@media (min-width: 1024px) {
  .csc-why__quote {
    font-size: 27px;
  }
}

:lang(zh) .csc-why__quote {
  font-size: 19px;
  font-style: normal;
  line-height: 1.7;
}

@media (min-width: 1024px) {
  :lang(zh) .csc-why__quote {
    font-size: 21px;
  }
}

.csc-why__list {
  display: grid;
  border-top: 1px solid rgba(250, 241, 224, 0.34);
}

.csc-why__item {
  padding-block: 30px 34px;
  border-bottom: 1px solid var(--ipg-line-light);
}

.csc-why__title {
  margin-top: 18px;
  color: var(--ipg-cream);
}

.csc-why__text {
  margin-top: 10px;
}

@media (min-width: 640px) {
  .csc-why__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .csc-why__item {
    padding: 34px 36px 38px 0;
  }

  .csc-why__item:nth-child(2n) {
    padding: 34px 0 38px 36px;
    border-left: 1px solid var(--ipg-line-light);
  }
}

@media (min-width: 1024px) {
  .csc-why__list {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .csc-why__item,
  .csc-why__item:nth-child(2n) {
    padding: 40px 28px 8px;
    border-bottom: 0;
    border-left: 1px solid var(--ipg-line-light);
  }

  .csc-why__item:first-child {
    padding-left: 0;
    border-left: 0;
  }

  .csc-why__item:last-child {
    padding-right: 0;
  }
}

.csc-why__actions {
  margin-top: 44px;
}

@media (min-width: 1024px) {
  .csc-why__actions {
    margin-top: 56px;
  }
}

/* ---------- 07 关键节点（浅蓝）：中轴交错时间线 ---------- */
.csc-miles__intro {
  color: rgba(60, 36, 21, 0.84);
}

.csc-miles {
  gap: 28px;
}

.csc-mile__text {
  padding-top: 6px;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(60, 36, 21, 0.78);
}

.csc-mile__title {
  display: block;
  margin-bottom: 4px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-bark);
}

:lang(zh) .csc-mile__title {
  font-size: 18px;
  line-height: 1.55;
}

/* 桌面：中轴一条竖线，单数节点在左（文字右对齐），双数在右；每个节点比上一个低半格 */
@media (min-width: 1024px) {
  .csc-miles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 128px;
    row-gap: 0;
    max-width: 1040px;
    margin-inline: auto;
  }

  .csc-miles::before {
    left: calc(50% - 0.5px);
    top: 0;
    bottom: 0;
  }

  /* 每项下方留白决定相邻节点的间距（约为一项高度的一半）；最后一项不留，竖线停在它的文字末尾 */
  .csc-mile {
    grid-row: var(--row) / span 2;
    padding: 0 0 72px;
  }

  .csc-mile:last-child {
    padding-bottom: 0;
  }

  .csc-mile:nth-child(odd) {
    grid-column: 1;
    text-align: right;
  }

  .csc-mile:nth-child(even) {
    grid-column: 2;
  }

  .csc-mile:nth-child(odd) .csc-node {
    right: -84px;
    left: auto;
  }

  .csc-mile:nth-child(even) .csc-node {
    left: -84px;
  }

  .csc-mile__text {
    padding-top: 2px;
    font-size: 16.5px;
  }

  .csc-mile__title {
    font-size: 25px;
    line-height: 1.25;
  }

  :lang(zh) .csc-mile__title {
    font-size: 20px;
    line-height: 1.5;
  }
}

/* 说明：“i” 圆圈 + 细线 */
.csc-miles__note {
  display: flex;
  gap: 12px;
  max-width: 60em;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--ipg-line-strong);
  font-size: 16px;
  line-height: 1.7;
  color: rgba(60, 36, 21, 0.8);
}

.csc-miles__note::before {
  content: 'i';
  content: 'i' / '';
  flex: none;
  width: 22px;
  height: 22px;
  margin-top: 3px;
  border: 1px solid var(--ipg-maple);
  border-radius: 50%;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
  font-style: italic;
  line-height: 20px;
  text-align: center;
  color: var(--ipg-accent);
}

@media (min-width: 1024px) {
  .csc-miles__note {
    max-width: 1040px;
    margin: 24px auto 0;
  }
}

/* ---------- 08 常见问题 ---------- */
.csc-faq {
  display: grid;
  gap: 32px;
}

.csc-faq__actions {
  margin-top: 28px;
}

@media (min-width: 1024px) {
  .csc-faq {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 88px;
    align-items: start;
  }

  .csc-faq__head {
    position: sticky;
    top: calc(var(--site-header-height) + 40px);
  }

  :lang(zh) .ipg-faq__q {
    font-size: 20px;
  }
}

/* ---------- 结尾 CTA（深色） ---------- */
.csc-cta {
  text-align: center;
}

@media (min-width: 1024px) {
  .csc-cta {
    padding-block: 104px 112px;
  }
}

.csc-cta__rings {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.csc-cta__inner {
  position: relative;
}

.csc-cta__statement {
  max-width: 19em;
  margin-inline: auto;
  font-family: var(--font-display);
  font-size: 27px;
  font-weight: 600;
  line-height: 1.22;
  color: var(--ipg-cream);
}

@media (min-width: 640px) {
  .csc-cta__statement {
    font-size: 34px;
  }
}

@media (min-width: 1024px) {
  .csc-cta__statement {
    font-size: 44px;
  }
}

:lang(zh) .csc-cta__statement {
  max-width: 17em;
  font-size: 22px;
  line-height: 1.55;
}

/* 平板以上每个分句放得下一行，按标点和空格换行（“留下信息后，我们会发送：/ 流程节点清单 + 需要准备的材料清单 / ……”） */
@media (min-width: 640px) {
  :lang(zh) .csc-cta__statement {
    font-size: 26px;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }
}

@media (min-width: 1024px) {
  :lang(zh) .csc-cta__statement {
    font-size: 32px;
  }
}

.csc-cta__actions {
  justify-content: center;
  margin-top: 36px;
}

/* ---------- 减少动效 ---------- */
@media (prefers-reduced-motion: reduce) {
  .csc-plan__link,
  .csc-plan__link::after {
    transition: none;
  }

  .csc-plan__link:hover::after {
    transform: none;
  }
}
</style>

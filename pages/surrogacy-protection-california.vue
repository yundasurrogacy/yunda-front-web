<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import RelatedGuides from '@/components/base/RelatedGuides.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import VideoPlayer from '@/components/base/VideoPlayer.vue'
import VideoPlayerWithCover from '@/components/base/VideoPlayerWithCover.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import IpgProofBand from '@/components/ip-guide/IpgProofBand.vue'
import { buildCoreServicePageSchemas, buildVideoObjectSchema } from '~/utils/schema'

const { locale } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))

// 视频和封面图资源
const videoResources = {
  video1: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/1.mp4',
  video2: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/2.mp4',
  video3: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/3.mp4',
  video4: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/4.mp4',
  cover1: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/cover-1.png',
  cover2: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/cover-2.png',
  cover3: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/cover-3.png',
  cover4: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/surrogacy-protection-california/cover-4.png',
}

// 本地翻译内容
const translations = {
  zh: {
    meta: {
      title: '加州代孕法律、托管与保险指南 | Yunda Surrogacy',
      description: '了解加州代孕中的法律协调、ART/IVF、代孕妈妈保险、保险审查与托管付款。内容基于 2026 费用规划口径，实际承保和费用以保单、协议、账单及专业审核为准。',
    },
    hero: {
      title: '加州代孕法律、托管与保险详解',
      subtitle: '法律、托管和保险 — 聚焦加州',
      description: '面向准父母和代孕者的加州代孕法律、ART、保险与托管协调教育说明。',
      cta: '预约免费咨询',
      downloadChecklist: '下载清单',
    },
    reviewGuide: {
      title: '四项核对清单：范围、确认对象、文件与时间',
      intro: '以下内容用于准备与律师、保险专业人士、诊所和托管服务方的沟通，不代表任何承保、赔付、亲权或付款结果。最终安排以具体保单、书面协议、诊所文件、账单和专业审核为准。',
      items: [
        {
          title: '保障范围',
          body: '区分代孕妈妈的孕产医疗、ART/IVF 相关服务、住院、产后与新生儿保障、国内或国际保单、寿险和补充保险，并核对预授权、免赔额、共同保险、自付上限和除外责任。仅凭计划名称不能判断代孕或 ART 是否承保。',
        },
        {
          title: '向谁确认',
          body: '保险范围和保单解释向保险专业人士或承保方确认，医疗与 ART 项目向 IVF 诊所和医疗团队确认，合同、亲权和 PBO 向各方独立律师确认，付款和释放规则向托管服务方及书面协议确认。Yunda Surrogacy负责协调和资料整理。',
        },
        {
          title: '查看什么',
          body: '查看 Summary of Benefits and Coverage、完整保单或 Evidence of Coverage、代孕和 ART 除外条款、网络、理赔流程、免赔额、等待期、新生儿投保条件、寿险文件、托管说明、释放条件、收据要求、协议中的报销范围，以及费用页列出的 2026 规划项目。',
        },
        {
          title: '何时确认',
          body: '在匹配、签约、胚胎移植、重要医疗步骤、住院、分娩和新生儿投保前分别确认。保险计划、诊所、州、工作或居住状态、账单或个案事实发生变化时，应重新核对并保存书面回复。',
        },
      ],
    },
    module1: {
      title: '法律协调 — 不同州的流程如何变化？',
      content: '代孕流程会受到州法律、法院实践、诊所安排和个案事实影响。加州旅程通常需要独立法律顾问协助合同、亲子关系和产前命令（PBO）等步骤。Yunda Surrogacy负责信息整理与多方协调，具体法律结论、文件和时间由相应律师确认。本视频帮助准父母和代孕者确定应在开始前向谁确认，以及哪些节点需要重新核对。',
    },
    module2: {
      title: '法律协调 — 代孕协议应查看什么？',
      content: '书面代孕协议通常需要明确医疗决策、补偿和报销、保险费用、保密、风险处理、托管付款和亲子关系安排。签署前，应让各方分别咨询独立律师，并把协议、诊所流程、保险文件和托管说明放在同一时间线中核对。Yunda Surrogacy可以协助沟通与资料整理，但不替代法律意见。',
    },
    module3: {
      title: '托管协调 — 付款和费用如何核对？',
      content: '托管或信托账户通常按照书面协议和获批里程碑记录、管理并支付代孕补偿、报销、保险保费及其他获批支出。2026 年费用页列出 $142,750 的规划估算，三期付款为 $42,400（医疗记录预审通过后）、$66,850（适用法律文件里程碑后）和 $33,500（确认胎心后）。其中包含 $12,600 的保险审核与保费规划预算，分为健康保险专业审核与管理 $2,000、代孕医疗保险估算保费 $10,000 和代孕人寿保险估算保费 $600。以上是规划估算，不是保单、实际保费、固定账单或承保承诺。IVF 诊所费用和新生儿医疗通常单独计算，最终金额以协议、账单、收据和实际结算为准。',
    },
    module4: {
      title: '保险问题 — 代孕、ART 风险和新生儿保障如何审查？',
      content: '代孕是否由保险覆盖没有统一答案。保险审查要分别核对 IVF/辅助生殖服务、代孕妈妈的孕产医疗、住院与产后护理、新生儿投保、国内或国际生育保险、寿险和补充保单。ART 风险和并发症可包括药物反应、卵巢过度刺激、取卵并发症、移植周期取消、流产、异位妊娠、住院、剖宫产、早产、NICU 和产后治疗，列入风险清单不等于获得承保。DMHC 2026 年修订的 APL 25-021 对符合条件的全服务商业计划涉及代孕者医学筛查和部分生育服务；胚胎移植后的代孕者孕产医疗仍需根据代孕妈妈自己的健康计划条款确认。HealthCare.gov 的保障摘要可用于比较免赔额、共同保险和保障示例，但不能替代完整保单或个案书面确认。2026 费用页列出 $142,750 的规划估算和 $12,600 的保险审核与保费规划预算，其中包括健康保险专业审核与管理 $2,000、代孕医疗保险估算保费 $10,000 和代孕人寿保险估算保费 $600。这些是规划估算，不是保单、实际保费、固定账单或承保承诺。实际保障范围取决于具体保单、适用计划、除外条款、免赔额、自付上限、网络、等待期、预授权、理赔规则和专业保险审核。',
    },
    cities: {
      losAngeles: '洛杉矶',
      orangeCounty: '橙县',
      sanDiego: '圣地亚哥',
      bayArea: '湾区',
    },
    // 2026-12-12（第三轮第 9 项，用户批准）：总览视频色带的短标签
    overviewLabel: '完整介绍视频（37 分钟）',
    cta: {
      title: '获取加州法律路线图',
      subtitle: '更愿意电话沟通？致电我们：+1 (626) 563-8656',
      button: '预约免费咨询',
    },
    // 2026-12-23：哪些州允许代孕（提示词 ZH-IP-08、EN-LI-02）。分类沿用州法地图 2026-12-09 逐条核对的结果，
    // 佛罗里达一条另按 ASRM 的说明核对。州法会变，改动前先更新州法地图。
    states: {
      eyebrow: '各州规定',
      title: '美国哪些州代孕合法？为什么很多人选加州？',
      answer: '美国没有联邦代孕法，合不合法由各州决定。我们在 2026 年 12 月 9 日核对了 23 个辖区：16 个（15 个州加华盛顿特区）明确允许并规范妊娠代孕，4 个只对部分家庭或不带补偿的情况开放，3 个的代孕合同无效或被禁止。其余的州没有逐一核对。',
      details: ['很多准父母选加州，是因为家庭法第 7960 条和第 7962 条写得比较完整：准父母可以已婚或未婚，法条不区分性别，不要求基因关系，也没有居住地要求；协议符合条件时，法院可以在孩子出生前确认亲权。'],
      columns: ['法律状态', '辖区', '准父母要注意什么'],
      rows: [
        ['法律明确允许', '加利福尼亚、科罗拉多、康涅狄格、特拉华、华盛顿特区、伊利诺伊、缅因、马萨诸塞、密歇根、内华达、新罕布什尔、新泽西、纽约、罗得岛、佛蒙特、华盛顿州', '协议要符合该州的条件。缅因、密歇根和华盛顿州要求与本州有联系；纽约对准父母的公民或永久居民身份和居住地有要求'],
        ['有条件允许', '佛罗里达、路易斯安那、得克萨斯、弗吉尼亚', '前三个州都要求准父母已婚，路易斯安那不允许补偿。佛罗里达从 2026 年 7 月 1 日起规定：合同任何一方是中国等“受关注外国”的公民或居民，代孕合同无效'],
        ['合同无效或禁止', '亚利桑那、印第安纳、内布拉斯加', '内布拉斯加针对的是带补偿的合同。考虑这些州之前，先问当地律师'],
      ],
      footnote: '核对日期：2026 年 12 月 9 日，佛罗里达新规为 12 月 23 日。马萨诸塞和印第安纳依据 ASRM 与 2024 年的同行评审文献，其余依据法条。代孕妈妈居住地、治疗地和分娩地都可能影响适用哪个州的法律，签约前由相关州的律师确认。本表不是法律意见。',
      link: '查看各州法条说明',
      sourcesLabel: '来源：',
      sources: [
        { label: 'ASRM：限制外国准父母的州法', href: 'https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/the-current-landscape-of-internationalforeign-intended-parentage-ip-exclusion-laws/' },
        { label: 'ASRM：美国妊娠载体政策', href: 'https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/gestational-carrier-policy-in-the-united-states/' },
      ],
    },
    // 2026-12-24：托管怎么运作、怎么选托管机构（提示词 EN-LI-03）。法条按加州家庭法第 7961 条原文写
    // （2026-12-24 读 california.public.law 的转载，州议会官网当天打不开），已列入律师清单。
    // 两家托管机构的收费取自各自官网，2026-12-24 核对；合作关系见事实底稿 F28。
    escrow: {
      eyebrow: '资金托管',
      title: '代孕托管怎么运作？怎么选托管机构？',
      answer: '代孕托管是把准父母的钱放在一个单独的账户里，由托管机构只按代孕协议的约定付款。在加州，家庭法第 7961 条要求不是律师的代孕中介让客户把全部客户资金存入持牌、独立并有保证金的托管公司，或者律师的信托账户。',
      details: [
        '按第 7961 条第 (b) 款，中介不得在持有客户资金的托管公司里有经济利益，中介及其董事、员工也不得担任该公司的代理人。按第 (c) 款，客户资金只能由律师或托管人按辅助生殖协议和资金管理协议的约定支付。按第 (d) 款，本条不适用于同时符合两个条件的款项：资金管理协议里没有约定，并且直接付给医生或心理医生作为其服务费。',
        'Yunda Surrogacy 不是托管公司。合作的独立托管机构包括 SeedTrust 和 Clarity Trust，具体个案用哪一家，以书面协议写明的为准。',
      ],
      columns: ['阶段', '怎么运作', '向托管机构问清什么'],
      rows: [
        ['开户', '第一笔款存入之前，托管机构为这一个案开立账户', '是否独立于代孕机构；持有什么执照、保证金和保险，能否出具书面证明；资金存在哪里，是否与公司自有资金分开'],
        ['存入资金', '准父母按约定的节点把钱存入账户。Yunda Surrogacy 2026 年的估算分三笔：医疗记录预审通过后 $42,400，法律文件生效后 $66,850，确认胎心后 $33,500', '账户要保持多少最低余额，什么情况下需要补款，接受哪些付款方式'],
        ['孕期付款', '托管机构按协议支付代孕妈妈的补偿、津贴和获批的报销', '每笔付款由谁对照合同审核，收到申请后多久付出'],
        ['对账', '托管机构记录每一笔存入和支出', '准父母和代孕妈妈能不能随时在线查看余额和明细'],
        ['结算退款', '所有款项付清后做最终结算，没有用完的资金退回准父母', '孩子出生后账户保留多久，旅程提前结束时怎么处理，有没有结清费用'],
      ],
      notes: [
        '两家机构官网公布的收费（2026 年 12 月 24 日查看）：SeedTrust 每段代孕旅程 $2,000，独立个案 $2,250；Clarity Trust 机构个案 $1,750，独立个案 $2,000。',
        'Yunda Surrogacy 2026 年的费用估算里，信托账户管理一项是 $2,000。',
      ],
      footnote: '依据加州家庭法第 7961 条，条文查看于 2026 年 12 月 24 日。本节供规划参考，不构成法律意见。托管协议和代孕协议请由你的律师一并审阅。',
      sourcesLabel: '来源：',
      sources: [
        { label: '加州家庭法第 7961 条', href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7961.' },
        { label: 'SeedTrust：准父母须知与收费', href: 'https://seedtrustescrow.com/intended-parents/' },
        { label: 'Clarity Trust：收费', href: 'https://www.claritytrustservices.com/our-fees' },
      ],
    },
    // 2026-12-12：产前命令是/否矩阵（竞品对标第 6 项，用户批准，律师已确认法律要点）。
    // 内容按加州家庭法第 7960、7962 条条文写（FindLaw 版本，截至 2026-01-01），每条标出款项。
    pbo: {
      eyebrow: '加州家庭法第 7962 条',
      title: '哪些家庭可以在加州申请产前命令（PBO）？',
      intro: '加州家庭法第 7962 条允许在孩子出生前提起亲子关系诉讼。妊娠代孕协议符合该条要求时，第 7962 条第 (f) 款规定法院应作出判决或命令，确认准父母的亲权，可在出生前或出生后作出。依照第 7960 条第 (c) 款，准父母可以是已婚或未婚人士。',
      columns: ['家庭情况', '能否申请产前命令', '法条依据'],
      yes: '可以',
      rows: [
        { family: '已婚异性伴侣', note: '第 7960 条第 (c) 款：准父母指已婚或未婚的个人。' },
        { family: '未婚异性伴侣', note: '同一定义：婚姻状况不影响适用。' },
        { family: '同性伴侣（已婚或未婚）', note: '第 7962 条使用“准父母”（一位或多位）的表述，不区分性别。' },
        { family: '单身准父母', note: '第 7962 条适用于“一位或多位准父母”，一位准父母也可以申请。' },
        { family: '与孩子没有基因关系（使用捐赠的卵子、精子或胚胎）', note: '第 7962 条不要求基因关系；第 (a)(2) 项要求协议写明是否使用捐赠的卵子、精子或胚胎。' },
        { family: '住在加州以外或美国以外的准父母', note: '法条没有居住地要求。第 7962 条第 (e) 款允许在预计分娩地、准父母或代孕妈妈住所地、协议签署地或医疗程序所在地的县提起诉讼。' },
      ],
      requirementsTitle: '每个家庭的协议都要满足的条件',
      requirements: [
        '书面协议，写明签署日期、卵子/精子/胚胎的来源、准父母身份，以及代孕妈妈和新生儿医疗费用的支付方式（第 7962 条第 (a) 款）。',
        '签署前，代孕妈妈和准父母各自由独立执业律师代理（第 7962 条第 (b) 款）。',
        '签名经过公证，或以签署地认可的同等方式见证（第 7962 条第 (c) 款）。',
        '协议全部签署完成之前，不进行胚胎移植，也不开始为移植使用注射药物（第 7962 条第 (d) 款）。',
        '协议副本提交到亲子关系诉讼中，各方在伪证罪处罚下声明已遵守该条规定（第 7962 条第 (e) 款）。',
        '能证明合规时，法院直接作出判决，无需再开庭；除非法院或一方有善意、合理的理由认为协议或律师声明未依法签署（第 7962 条第 (f) 款）。',
      ],
      note: '来源：加州家庭法第 7960 条和第 7962 条（条文截至 2026 年 1 月 1 日）。本表概括法条内容，供规划参考，不构成法律意见。申请地点、时间和文件由各家庭的律师确认。',
    },
    faq: {
      title: '常见问题',
      items: [
        {
          question: '美国代孕合法吗？',
          answer: '由各州决定，没有联邦代孕法。在我们 2026 年 12 月 9 日核对的 23 个辖区里，16 个明确允许并规范妊娠代孕，包括加州；4 个有条件允许；3 个的合同无效或被禁止。加州的依据是家庭法第 7960 条和第 7962 条。',
        },
        {
          question: '加州代孕需要确认哪些法律事项？',
          answer: '加州妊娠代孕的法律路径和文件要求应结合个案确认。准父母和代孕者通常需要独立律师审阅协议、亲权安排及 PBO 时间线。Yunda Surrogacy提供协调和教育信息，不替代律师的法律意见。',
        },
        {
          question: '什么是产前命令（PBO）？',
          answer: '产前命令（PBO）是亲权规划中的法院步骤，用于处理准父母法律父母身份的确认。是否需要、何时提交以及文件要求，会因法院、个案和律师安排而变化，应由相应律师确认。',
        },
        // 2026-12-24（提示词 EN-LI-03）：这一问改成直接回答，并新增“怎么选托管机构”。法条表述与上面的 escrow 版块一致。
        {
          question: '托管如何管理代孕付款？',
          answer: '准父母把钱存入单独的托管或信托账户，托管机构按书面协议支付代孕妈妈的补偿、报销、保险保费和其他获批支出。Yunda Surrogacy 2026 年的估算分三笔存入：$42,400、$66,850 和 $33,500，各对应一个里程碑。加州家庭法第 7961 条要求不是律师的代孕中介让客户把全部客户资金存入持牌、独立并有保证金的托管公司，或者律师的信托账户。最终结算后，没有用完的资金退回准父母。',
        },
        {
          question: '怎么选代孕托管机构？',
          answer: '请每一家书面回答同样几件事：是否独立于代孕机构；持有什么执照、保证金和保险；客户资金存在哪里，是否与公司自有资金分开；每笔付款由谁对照合同审核，多久付出；能不能在线查看余额；收多少费用。Yunda Surrogacy 不是托管公司，合作的独立托管机构包括 SeedTrust 和 Clarity Trust。存入资金之前，请你的律师审阅托管协议。',
        },
        {
          question: '代孕费用是否由保险覆盖？',
          answer: '部分 IVF、ART、孕产、住院、产后、新生儿或寿险相关费用可能涉及保险，但完整代孕项目费用不会因为存在保险就自动获得覆盖。应把 IVF/ART、代孕妈妈孕产医疗、产后与新生儿保障、寿险和补充保单分开审查。实际结果取决于具体保单、除外责任、免赔额、自付上限、网络、等待期、理赔规则和保险专业人士的书面确认。',
        },
        {
          question: '代孕妈妈需要确认哪些保险？',
          answer: '应审查代孕妈妈现有健康计划对产前检查、分娩、住院、急诊、高风险妊娠、剖宫产、产后护理和胚胎移植后的并发症如何处理，并核对代孕或辅助生殖除外责任、网络、免赔额、共同保险和自付上限。个案还可能需要补充保险、ART 保障或寿险规划，具体责任由保单、协议和相关专业人士确认。',
        },
        {
          question: '国内与国际生育保险有什么区别？',
          answer: '美国国内计划通常按美国的资格、网络、理赔和监管框架运行。国际或跨境生育保险还要核对居住地、国籍、承保地区、货币、翻译材料、跨境报销、美国医疗是否在网络内，以及新生儿文件和投保时限。国际保单不当然替代代孕妈妈的美国健康计划，应针对实际被保险人和就医地点取得完整保单及书面回复。',
        },
        {
          question: '什么是 ART 保险，如何确认承保？',
          answer: 'ART 保险规划会审查 IVF 服务、药物、胚胎移植、取卵及其并发症、代孕妈妈孕产医疗、医院账单、新生儿投保时间和补充保单需求。可以要求保险专业人士以书面形式说明每项风险由哪一项保障处理、适用的免赔额和除外责任、预授权与理赔流程。实际承保取决于具体保单和承保方解释，不能仅凭计划名称判断。',
        },
      ],
    },
  },
  en: {
    meta: {
      title: 'California Surrogacy Laws, Escrow & Insurance | Yunda Surrogacy',
      description: 'California surrogacy laws, escrow and insurance explained for intended parents: legal steps, agreement review, escrow payments and insurance checks.',
    },
    hero: {
      title: 'California Surrogacy Laws, Escrow and Insurance Explained',
      subtitle: 'Legal, Escrow & Insurance — California Focus',
      description: 'California-focused educational guidance for intended parents and gestational carriers on legal, ART, insurance, and escrow coordination.',
      cta: 'Book a Free Consultation',
      downloadChecklist: 'Download Checklist',
    },
    reviewGuide: {
      title: 'Four Checks to Make: Coverage, Confirm With, Review, and Timing',
      intro: 'Use this guide to prepare questions for attorneys, insurance professionals, clinics, and escrow providers. It does not establish coverage, reimbursement, parentage, or payment outcomes. Final arrangements depend on the specific policy, written agreement, clinic documents, bills, and professional review.',
      items: [
        {
          title: 'Coverage',
          body: 'Separate gestational-carrier maternity care, ART/IVF-related services, hospital, postpartum and newborn care, domestic or international plans, life insurance, and supplemental coverage. Check preauthorization, deductibles, coinsurance, out-of-pocket maximums, and exclusions. A plan name alone does not establish coverage for surrogacy or ART.',
        },
        {
          title: 'Confirm With',
          body: 'Confirm policy terms with an insurance professional or carrier, medical and ART services with the IVF clinic and medical team, contracts and parentage or PBO steps with each party’s independent attorney, and payment or release rules with the escrow provider and written agreement. Yunda Surrogacy coordinates communication and information.',
        },
        {
          title: 'Review',
          body: 'Review the Summary of Benefits and Coverage, full policy or Evidence of Coverage, surrogacy and ART exclusions, network rules, claims process, deductibles, waiting periods, newborn enrollment terms, life-insurance documents, escrow instructions, release conditions, receipt requirements, agreement reimbursements, and the 2026 planning items shown on the cost page.',
        },
        {
          title: 'Timing',
          body: 'Confirm before matching, signing, embryo transfer, major medical steps, hospital admission, delivery, and newborn enrollment. Recheck when the plan, clinic, state, employment or residence, billing details, or case facts change, and save the written response.',
        },
      ],
    },
    module1: {
      title: 'Legal Coordination — How Do Requirements Change by State?',
      content: 'Surrogacy timelines and documents can be affected by state law, court practice, clinic workflow, and case facts. A California journey commonly involves independent legal counsel for the agreement, parentage planning, and pre-birth order (PBO) steps. Yunda Surrogacy helps organize information and communication, while the relevant attorneys confirm legal conclusions, documents, and timing. This video highlights what to confirm before the process starts and when facts change.',
    },
    module2: {
      title: 'Legal Coordination — What Should a Surrogacy Agreement Cover?',
      content: 'A written surrogacy agreement commonly addresses medical decision-making, compensation and reimbursements, insurance costs, confidentiality, unexpected events, escrow payments, and parentage arrangements. Before signing, each party should use independent counsel and compare the agreement with clinic steps, insurance documents, and escrow instructions on one timeline. Yunda Surrogacy can coordinate communication and document collection, but does not replace legal advice.',
    },
    module3: {
      title: 'Escrow Coordination — How Should Payments and Costs Be Reviewed?',
      content: 'An escrow or trust account generally records, administers, and pays surrogate compensation, reimbursements, insurance premiums, and other approved expenses according to the written agreement and approved milestones. The 2026 cost page lists a $142,750 planning estimate with three scheduled payments of $42,400 after medical-record pre-review approval, $66,850 after the applicable legal-document milestone, and $33,500 after heartbeat confirmation. It includes a $12,600 insurance review and premium planning budget, described as $2,000 for professional health-insurance review and management, $10,000 for estimated surrogate medical-insurance premiums, and $600 for estimated surrogate life-insurance premiums. These are planning estimates, not a policy, actual premium, fixed bill, or underwriting commitment. IVF clinic fees and newborn medical care are typically separate, and final amounts depend on the agreement, bills, receipts, and final accounting.',
    },
    module4: {
      title: 'Insurance Review — How Should Surrogacy, ART Risks, and Newborn Coverage Be Checked?',
      content: 'There is no universal answer to whether insurance covers surrogacy. Review IVF and assisted reproduction services, gestational-carrier maternity care, hospital and postpartum care, newborn enrollment, domestic or international fertility insurance, life insurance, supplemental policies, and exclusions as separate questions. ART risks and complications may include medication reactions, ovarian hyperstimulation, retrieval complications, canceled transfer cycles, miscarriage, ectopic pregnancy, hospitalization, cesarean delivery, premature delivery, NICU care, and postpartum treatment. Listing an event for review does not mean it is covered. DMHC’s revised 2026 APL 25-021 addresses surrogate medical screening and certain fertility services for eligible full-service commercial plans. After embryo transfer, surrogate maternity care still depends on the surrogate’s own health plan contract. HealthCare.gov’s Summary of Benefits and Coverage can help compare deductibles, coinsurance, and coverage examples, but it does not replace the full policy or case-specific written confirmation. The 2026 cost page lists a $142,750 planning estimate and a $12,600 insurance review and premium planning budget, described as $2,000 for professional health-insurance review and management, $10,000 for estimated surrogate medical-insurance premiums, and $600 for estimated surrogate life-insurance premiums. These are planning estimates, not a policy, actual premium, fixed bill, or underwriting commitment. Actual coverage depends on the policy, applicable plan, exclusions, deductibles, out-of-pocket maximums, network rules, waiting periods, prior authorization, claims rules, timing, and professional insurance review.',
    },
    cities: {
      losAngeles: 'Los Angeles',
      orangeCounty: 'Orange County',
      sanDiego: 'San Diego',
      bayArea: 'Bay Area',
    },
    // 2026-12-12 (round 3 item 9, approved): short label for the overview video band
    overviewLabel: 'Full overview video (37 min)',
    cta: {
      title: 'Get a California Legal Roadmap',
      subtitle: 'Prefer to talk? Call us: +1 (626) 563-8656',
      button: 'Book a Free Consultation',
    },
    // 2026-12-12: pre-birth order yes/no matrix (benchmark item 6, approved; attorneys confirmed the legal points).
    // Written from California Family Code §7960 and §7962 (FindLaw copy, current as of 2026-01-01), with subdivisions cited.
    states: {
      eyebrow: 'State by state',
      title: 'Which U.S. states allow surrogacy, and why do many families choose California?',
      answer: 'There is no federal surrogacy law, so each state decides. We checked 23 jurisdictions on December 9, 2026: 16 (15 states and Washington, D.C.) expressly allow and regulate gestational surrogacy, 4 allow it only for some families or without compensation, and 3 make surrogacy contracts void or prohibited. We did not check every other state.',
      details: ['Many families choose California because Family Code §§7960 and 7962 set the rules out in full. Intended parents may be married or unmarried, and the statute does not distinguish by sex, require a genetic link or set a residency requirement. When the agreement complies, a court can confirm parentage before the birth.'],
      columns: ['Legal position', 'Jurisdictions', 'What intended parents should know'],
      rows: [
        ['Allowed by statute', 'California, Colorado, Connecticut, Delaware, District of Columbia, Illinois, Maine, Massachusetts, Michigan, Nevada, New Hampshire, New Jersey, New York, Rhode Island, Vermont, Washington', 'The agreement has to meet that state’s conditions. Maine, Michigan and Washington require a connection to the state. New York sets citizenship or permanent-residence and residency conditions for intended parents'],
        ['Allowed with limits', 'Florida, Louisiana, Texas, Virginia', 'Florida, Louisiana and Texas require married intended parents, and Louisiana bars compensation. Since July 1, 2026, a Florida contract is void if any party is a citizen or resident of a “foreign country of concern,” a list that includes China'],
        ['Void or prohibited', 'Arizona, Indiana, Nebraska', 'Nebraska’s rule covers contracts that pay compensation. Ask an attorney in the state before you consider any of these'],
      ],
      footnote: 'Checked December 9, 2026, and December 23 for the Florida change. Massachusetts and Indiana are reported from ASRM and a 2024 peer-reviewed review; the rest from the statutes. The surrogate’s home state, the treatment state and the birth state can all matter, so have an attorney in each one confirm before you sign. This is not legal advice.',
      link: 'Read the state-by-state law map',
      sourcesLabel: 'Sources:',
      sources: [
        { label: 'ASRM: laws that exclude foreign intended parents', href: 'https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/the-current-landscape-of-internationalforeign-intended-parentage-ip-exclusion-laws/' },
        { label: 'ASRM: gestational carrier policy in the United States', href: 'https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/gestational-carrier-policy-in-the-united-states/' },
      ],
    },
    // 2026-12-24: how escrow works and how to choose a provider (prompt EN-LI-03). The legal sentences follow the text of
    // California Family Code §7961 (read 2026-12-24 on california.public.law; the legislature's site did not load) and are on the attorney list.
    // Provider fees are from each provider's own site, checked 2026-12-24. The relationship is fact F28 in the brand fact sheet.
    escrow: {
      eyebrow: 'Escrow',
      title: 'How does surrogacy escrow work, and how do you choose an escrow provider?',
      answer: 'Surrogacy escrow means the intended parents’ money is held in a separate account, and the escrow provider pays it out only as the surrogacy agreement directs. In California, Family Code §7961 requires a surrogacy facilitator that is not an attorney to direct clients to deposit all client funds with a licensed, independent, bonded escrow company or in an attorney’s trust account.',
      details: [
        'Under §7961(b), the facilitator may not have a financial interest in an escrow company that holds client funds, and neither the facilitator nor its directors or employees may act as that company’s agent. Under §7961(c), client funds may be disbursed only by the attorney or escrow agent, as the assisted reproduction agreement and the fund management agreement set out. Under §7961(d), the section does not apply to funds that are not provided for in the fund management agreement and are paid directly to a medical doctor or psychologist for their services.',
        'Yunda Surrogacy is not an escrow company. The independent escrow providers it works with include SeedTrust and Clarity Trust, and the written agreement names the one used in each case.',
      ],
      columns: ['Stage', 'How it works', 'What to ask the escrow provider'],
      rows: [
        ['Opening the account', 'Before the first deposit, the escrow provider sets up an account for this one case', 'Is it independent of the agency? What license, bond and insurance does it hold, and will it show them in writing? Where are client funds held, and are they kept apart from the company’s own money?'],
        ['Funding', 'Intended parents deposit funds at the agreed milestones. Yunda Surrogacy’s 2026 estimate uses three: $42,400 after medical-record pre-review approval, $66,850 once the legal documents are effective, and $33,500 after heartbeat confirmation', 'What minimum balance must the account keep, when is a top-up needed, and which payment methods are accepted?'],
        ['Payments during pregnancy', 'The provider pays the surrogate’s compensation, allowances and approved reimbursements as the agreement directs', 'Who checks each payment against the contract, and how soon after a request is it paid?'],
        ['Statements', 'The provider records every deposit and payment', 'Can the intended parents and the surrogate see the balance and transactions online at any time?'],
        ['Closing and refund', 'After the last payments, the provider does a final accounting and returns unused funds to the intended parents', 'How long does the account stay open after the birth, what happens if the journey ends early, and is there a closing fee?'],
      ],
      notes: [
        'Fees published on each provider’s website, checked December 24, 2026: SeedTrust lists $2,000 for a surrogacy journey and $2,250 for an independent journey; Clarity Trust lists $1,750 for an agency-managed journey and $2,000 for an independent journey.',
        'Yunda Surrogacy’s 2026 estimate budgets $2,000 for trust account management.',
      ],
      footnote: 'Based on California Family Code §7961, read on December 24, 2026. This section is for planning and is not legal advice. Have your attorney review the escrow agreement together with the surrogacy agreement.',
      sourcesLabel: 'Sources:',
      sources: [
        { label: 'California Family Code §7961', href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7961.' },
        { label: 'SeedTrust: intended parents and fees', href: 'https://seedtrustescrow.com/intended-parents/' },
        { label: 'Clarity Trust: fees', href: 'https://www.claritytrustservices.com/our-fees' },
      ],
    },
    pbo: {
      eyebrow: 'California Family Code §7962',
      title: 'Who Can Get a Pre-Birth Order in California?',
      intro: 'California Family Code §7962 lets a parentage action be filed before the baby is born. When the gestational carrier agreement meets the statute’s requirements, §7962(f) directs the court to issue a judgment or order establishing the intended parents’ parentage, before or after birth. Under §7960(c), an intended parent may be married or unmarried.',
      columns: ['Family situation', 'Pre-birth order available?', 'What the statute says'],
      yes: 'Yes',
      rows: [
        { family: 'Married opposite-sex couple', note: '§7960(c) defines an intended parent as an individual, married or unmarried.' },
        { family: 'Unmarried opposite-sex couple', note: 'Same definition: marital status does not change eligibility.' },
        { family: 'Same-sex couple, married or unmarried', note: '§7962 refers to “the intended parent or parents” and does not distinguish by sex.' },
        { family: 'Single intended parent', note: '§7962 applies to “the intended parent or parents,” so one intended parent can file.' },
        { family: 'No genetic link to the baby (donor eggs, sperm or embryos)', note: '§7962 does not require a genetic link. §7962(a)(2) has the agreement state whether donated eggs, sperm or embryos are used.' },
        { family: 'Intended parents who live outside California or the U.S.', note: 'The statute sets no residency requirement. §7962(e) allows filing in the county where the baby is expected to be born, where the intended parents or the surrogate live, where the agreement is signed, or where the medical procedures take place.' },
      ],
      requirementsTitle: 'What Every Family’s Agreement Needs',
      requirements: [
        'A written agreement that states the date it was signed, where the eggs, sperm or embryos come from, who the intended parents are, and how the surrogate’s and newborn’s medical costs will be paid (§7962(a)).',
        'Separate, independent licensed attorneys for the surrogate and for the intended parents before signing (§7962(b)).',
        'Signatures notarized or witnessed by an equivalent method (§7962(c)).',
        'No embryo transfer, and no injectable medication for it, until the agreement is fully signed (§7962(d)).',
        'A copy of the agreement lodged in the parentage action, with declarations under penalty of perjury that the parties complied with the statute (§7962(e)).',
        'With proof of compliance, the court issues the judgment without a further hearing, unless there is a good-faith, reasonable belief that the agreement or attorney declarations were not properly executed (§7962(f)).',
      ],
      note: 'Source: California Family Code §7960 and §7962 (text current as of January 1, 2026). This table summarizes the statute for planning and is not legal advice. Each family’s attorney confirms where to file, timing and documents.',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'Is surrogacy legal in the United States?',
          answer: 'It depends on the state, because there is no federal surrogacy law. Of the 23 jurisdictions we checked on December 9, 2026, 16 expressly allow and regulate gestational surrogacy, including California, 4 allow it with limits, and 3 make surrogacy contracts void or prohibited. California’s rules are in Family Code §§7960 and 7962.',
        },
        {
          question: 'What legal points should be confirmed for California surrogacy?',
          answer: 'The legal path and document requirements for gestational surrogacy in California should be confirmed for each case. Intended parents and gestational carriers commonly use independent attorneys to review the agreement, parentage plan, and PBO timeline. Yunda Surrogacy provides coordination and educational information, not legal advice.',
        },
        {
          question: 'What is a pre-birth order (PBO)?',
          answer: 'A pre-birth order, or PBO, is a court-related parentage step concerning the intended parents’ legal parent status before or around birth. Whether it applies, when it is filed, and which documents are required can vary by case, court, and attorney instructions.',
        },
        // 2026-12-24 (prompt EN-LI-03): this answer now states the mechanism directly, and "how to choose a provider" is a new question.
        {
          question: 'How are surrogacy payments managed through escrow?',
          answer: 'Intended parents deposit funds into a separate escrow or trust account, and the escrow provider pays the surrogate’s compensation, reimbursements, insurance premiums and other approved expenses as the written agreement directs. Yunda Surrogacy’s 2026 estimate uses three deposits of $42,400, $66,850 and $33,500, each tied to a milestone. California Family Code §7961 requires a surrogacy facilitator that is not an attorney to direct clients to deposit all client funds with a licensed, independent, bonded escrow company or in an attorney’s trust account. Unused funds go back to the intended parents after the final accounting.',
        },
        {
          question: 'How do I choose a surrogacy escrow provider?',
          answer: 'Ask each provider for the same things in writing: whether it is independent of the agency; what license, bond and insurance it holds; where client funds are kept and whether they are separate from the company’s own money; who checks each payment against the contract and how quickly it is paid; whether you can see the balance online; and what it charges. Yunda Surrogacy is not an escrow company, and the independent providers it works with include SeedTrust and Clarity Trust. Have your attorney review the escrow agreement before you fund the account.',
        },
        {
          question: 'Are surrogacy costs covered by insurance?',
          answer: 'Some IVF, ART, maternity, hospital, postpartum, newborn, or life-insurance costs may involve coverage, but the full surrogacy program cost is not automatically covered. Review IVF and ART, gestational-carrier maternity care, postpartum and newborn care, life insurance, and supplemental policies separately. The result depends on the policy, exclusions, deductibles, out-of-pocket maximums, network rules, waiting periods, claims process, and written professional confirmation.',
        },
        {
          question: 'What insurance does a gestational carrier need to review?',
          answer: 'Review the carrier’s health plan for prenatal care, delivery, hospital and emergency care, high-risk pregnancy, cesarean delivery, postpartum care, and complications after embryo transfer. Check surrogacy or assisted-reproduction exclusions, network access, deductibles, coinsurance, and out-of-pocket maximums. The case may also need supplemental ART coverage or life-insurance planning, depending on the policy, agreement, and professional review.',
        },
        {
          question: 'How do domestic and international fertility insurance plans differ?',
          answer: 'U.S. domestic plans generally use U.S. eligibility, network, claims, and regulatory rules. International or cross-border plans require review of residence, citizenship, territory, currency, translated records, reimbursement, U.S. provider status, and newborn enrollment documents and deadlines. An international policy does not automatically replace the gestational carrier’s domestic health plan. Obtain the full policy and written response for the actual insured person and care location.',
        },
        {
          question: 'What is ART insurance, and how is coverage confirmed?',
          answer: 'ART insurance planning reviews IVF, medications, embryo transfer, retrieval and related complications, gestational-carrier maternity care, hospital billing, newborn enrollment timing, and supplemental policy needs. Ask the insurance professional to identify in writing which benefit applies to each risk, the deductible and exclusions, and the prior-authorization and claims process. Actual coverage depends on the specific policy and carrier interpretation, so the plan name alone is not enough.',
        },
      ],
    },
  },
}

// 根据当前语言获取翻译
const t = computed(() => {
  const lang = locale.value === 'zh' ? 'zh' : 'en'
  return translations[lang]
})

// 2026-12-12（第三轮第 1 项，用户批准）：视频、封面与主题重新配对。原来按编号 1–4 直接对应，
// 但视频文件和封面图的内容并不按这个编号排列。2026-12-12 从每个视频截帧核对字幕：
//   1.mp4 = 保险（39 秒），2.mp4 = 托管付款流程（37 秒），3.mp4 = 标准代孕协议要点（2 分 13 秒），4.mp4 = 各州流程差异（3 分 24 秒）；
//   cover-1 = 各州差异，cover-2 = 托管，cover-3 = 保险，cover-4 = 协议。
// 证据：seo-project/06-technical/release-checks/2026-12-11-layout-redesign-3-pages/round3-review/legal-video-evidence/
// 模板（topicSections）和 VideoObject（protectionVideos）都从这里取，保证两处一致。
const topicMedia = [
  { video: videoResources.video4, cover: videoResources.cover1, duration: 'PT3M24S' }, // 主题 1：各州要求
  { video: videoResources.video3, cover: videoResources.cover4, duration: 'PT2M13S' }, // 主题 2：代孕协议
  { video: videoResources.video2, cover: videoResources.cover2, duration: 'PT37S' }, // 主题 3：托管
  { video: videoResources.video1, cover: videoResources.cover3, duration: 'PT39S' }, // 主题 4：保险
] as const

// 2026-12-11 版式重做：四个主题版块的模板数据。文字取自 module1–4，视频和封面取自上面的 topicMedia。
const topicSections = computed(() => [
  {
    id: 'legal-by-state',
    title: t.value.module1.title,
    content: t.value.module1.content,
    video: topicMedia[0].video,
    cover: topicMedia[0].cover,
  },
  {
    id: 'surrogacy-agreement',
    title: t.value.module2.title,
    content: t.value.module2.content,
    video: topicMedia[1].video,
    cover: topicMedia[1].cover,
  },
  {
    id: 'escrow-payments',
    title: t.value.module3.title,
    content: t.value.module3.content,
    video: topicMedia[2].video,
    cover: topicMedia[2].cover,
  },
  {
    id: 'insurance-review',
    title: t.value.module4.title,
    content: t.value.module4.content,
    video: topicMedia[3].video,
    cover: topicMedia[3].cover,
  },
])

// 城市行：首屏和结尾咨询各出现一次（原来出现五次）。模板里先写 California，再接这四个城市，文字与原来相同
const cityNames = computed(() => [
  t.value.cities.losAngeles,
  t.value.cities.orangeCounty,
  t.value.cities.sanDiego,
  t.value.cities.bayArea,
])

// 两位数编号 01–04，只作装饰，模板里标 aria-hidden
function pad(value: number) {
  return String(value).padStart(2, '0')
}

const protectionTopics = computed(() => [
  {
    name: t.value.module1.title,
    description: t.value.module1.content,
  },
  {
    name: t.value.module2.title,
    description: t.value.module2.content,
  },
  {
    name: t.value.module3.title,
    description: t.value.module3.content,
  },
  {
    name: t.value.module4.title,
    description: t.value.module4.content,
  },
])

const protectionVideos = computed(() => [
  {
    name: t.value.module1.title,
    description: t.value.module1.content,
    contentUrl: topicMedia[0].video,
    thumbnailUrl: topicMedia[0].cover,
    duration: topicMedia[0].duration,
  },
  {
    name: t.value.module2.title,
    description: t.value.module2.content,
    contentUrl: topicMedia[1].video,
    thumbnailUrl: topicMedia[1].cover,
    duration: topicMedia[1].duration,
  },
  {
    name: t.value.module3.title,
    description: t.value.module3.content,
    contentUrl: topicMedia[2].video,
    thumbnailUrl: topicMedia[2].cover,
    duration: topicMedia[2].duration,
  },
  {
    name: t.value.module4.title,
    description: t.value.module4.content,
    contentUrl: topicMedia[3].video,
    thumbnailUrl: topicMedia[3].cover,
    duration: topicMedia[3].duration,
  },
])
const relatedPerformanceLinks = computed(() => [
  {
    to: '/blog/Is-Surrogacy-Legal-in-California-What-Surrogates-Should-Know-Before-Signing-a-Contract',
    title: locale.value === 'zh' ? '加州代孕合法吗？' : 'Is Surrogacy Legal in California?',
    description: locale.value === 'zh'
      ? '签署代孕合同前，加州法律是怎么规定的。'
      : 'What California law says before you sign a surrogacy contract.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1781519722067-x9rey3.png',
    date: locale.value === 'zh' ? '2026年6月15日' : 'June 15, 2026',
  },
  {
    to: '/blog/2026-Surrogacy-Law-Map-States-That-Protect-Intended-Parents',
    title: locale.value === 'zh' ? '保护准父母的美国代孕法律地图' : '2026 Surrogacy Law Map',
    description: locale.value === 'zh'
      ? '补充了解不同州亲权、法律保护和流程差异。'
      : 'A supporting guide to state-by-state parentage, legal protection, and process differences.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1779093074410-vy6xe3.jpeg',
    date: locale.value === 'zh' ? '2026年5月18日' : 'May 18, 2026',
  },
  {
    to: '/blog/California-IVF-Coverage-2026-SB-729-and-Surrogacy-Explained',
    title: locale.value === 'zh' ? '加州 IVF 覆盖与代孕说明' : 'California IVF Coverage and Surrogacy',
    description: locale.value === 'zh'
      ? '补充理解加州 IVF、保险覆盖和代孕预算之间的关系。'
      : 'A related read on California IVF coverage, insurance, and surrogacy budget planning.',
    image: 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/1776044455487-9nsaw5.jpeg',
    date: locale.value === 'zh' ? '2026年4月13日' : 'April 13, 2026',
  },
])

const coreServicePageSchemas = computed(() => {
  const isZh = locale.value === 'zh'
  return buildCoreServicePageSchemas({
    baseUrl: siteUrl.value || undefined,
    path: '/surrogacy-protection-california',
    name: isZh ? '加州代孕法律、保险与托管保护指南' : 'California Surrogacy Laws, Escrow and Insurance Explained',
    description: t.value.meta.description,
    about: isZh ? '加州妊娠代孕法律、托管、流程与保险说明' : 'California gestational surrogacy protection, escrow, legal process, and insurance guidance',
    audience: isZh ? '准父母和代孕妈妈' : 'Intended parents and gestational carriers',
    inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
    dateModified: '2026-12-24',
    reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
    service: {
      name: isZh ? '加州妊娠代孕保护说明' : 'California Gestational Surrogacy Protection Guidance',
      serviceType: isZh ? '妊娠代孕法律、托管和保险协调教育' : 'Gestational surrogacy legal, escrow, and insurance coordination education',
      areaServed: ['California', 'United States'],
      audience: isZh ? '准父母和代孕妈妈' : 'Intended parents and gestational carriers',
      description: isZh ? '面向加州的妊娠代孕法律协调、协议审核、托管付款管理、ART 保险规划、产前命令问题和付款文件教育说明。具体法律、医疗、保险和付款安排取决于相应专业人士、保单、协议和个案事实。' : 'California-focused educational guidance for gestational surrogacy legal coordination, standard agreement review, escrow payment administration, ART insurance planning, pre-birth order questions, and payment documentation. Actual legal, medical, insurance, and payment arrangements depend on the relevant professionals, policies, agreements, and case facts.',
    },
    breadcrumbs: [
      { name: isZh ? '首页' : 'Home', url: '/' },
      { name: isZh ? '准父母' : 'For Intended Parents', url: '/intended-parents' },
      { name: isZh ? '加州代孕法律、保险与托管保护' : 'Surrogacy Protection California', url: '/surrogacy-protection-california' },
    ],
    faqs: t.value.faq.items,
    itemList: {
      name: isZh ? '加州代孕保护指南主题' : 'California Surrogacy Protection Guide Topics',
      items: protectionTopics.value.map((topic, index) => ({
        position: index + 1,
        name: topic.name,
        description: topic.description,
        url: '/surrogacy-protection-california',
      })),
    },
  })
})

const videoObjectSchemas = computed(() => protectionVideos.value.map(video => buildVideoObjectSchema({
  ...video,
  uploadDate: '2026-06-29',
  url: '/surrogacy-protection-california',
  baseUrl: siteUrl.value || undefined,
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
})))

useHead({
  title: t.value.meta.title,
  meta: [
    {
      name: 'description',
      content: t.value.meta.description,
    },
  ],
})

useHead(() => ({
  script: [
    ...coreServicePageSchemas.value.map((schema, index) => ({
      key: `schema-surrogacy-protection-california-${index}`,
      type: 'application/ld+json',
      children: JSON.stringify(schema),
    })),
    ...videoObjectSchemas.value.map((schema, index) => ({
      key: `schema-surrogacy-protection-video-${index}`,
      type: 'application/ld+json',
      children: JSON.stringify(schema),
    })),
  ],
}))
</script>

<template>
  <div class="ipg pc">
    <AppHeader />
    <!-- 2026-12-12：ipg-crumbs 让面包屑条融入页面（样式在 ip-guide.css），组件本身不改 -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/intended-parents', label: locale === 'zh' ? '准父母' : 'For Intended Parents' },
        { label: locale === 'zh' ? '法律、保险与托管' : 'Legal, Insurance & Escrow' },
      ]"
    />

    <main>
      <!-- 首屏：深色通栏；左边眉标、H1、导语、咨询按钮和城市行，右边是四项核对的目录（2026-12-11 版式重做） -->
      <section class="ipg-band ipg-band--ink pc-hero">
        <span class="ipg-rings pc-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap pc-hero__grid">
          <div>
            <p class="ipg-eyebrow">
              {{ t.hero.subtitle }}
            </p>
            <h1 class="ipg-h1 pc-hero__title">
              {{ t.hero.title }}
            </h1>
            <p class="ipg-lead pc-hero__lead">
              {{ t.hero.description }}
            </p>
            <div class="ipg-btn-row pc-hero__actions">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ t.hero.cta }}
                <Icon name="radix-icons:arrow-right" class="pc-icon" />
              </NuxtLink>
            </div>
            <ul class="pc-cities pc-hero__cities">
              <li class="pc-cities__state">
                <Icon name="lucide:map-pin" class="pc-cities__pin" />
                California
              </li>
              <li v-for="city in cityNames" :key="city" class="ipg-chip">
                {{ city }}
              </li>
            </ul>
          </div>

          <div class="ipg-frame">
            <nav class="ipg-panel pc-index" :aria-label="t.reviewGuide.title">
              <p class="ipg-label">
                {{ t.reviewGuide.title }}
              </p>
              <ol class="pc-index__list">
                <li v-for="(item, index) in t.reviewGuide.items" :key="item.title">
                  <a :href="`#check-${index + 1}`" class="pc-index__link">
                    <span class="pc-index__num" aria-hidden="true">{{ pad(index + 1) }}</span>
                    <span class="pc-index__title">{{ item.title }}</span>
                    <Icon name="radix-icons:arrow-down" class="pc-index__arrow" />
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <!-- 审阅说明细带：样式见 ip-guide.css 的 .ipg-trust；2026-12-12 加审阅人头像和简介链接 -->
      <div class="ipg-trust">
        <div class="ipg-wrap">
          <SeoTrustNote
            :updated="locale === 'zh' ? '最后更新：2026年12月24日' : 'Last updated: December 24, 2026'"
            :reviewed-by="locale === 'zh' ? 'Kayla Luo（联合创始人兼首席运营官）审阅' : 'Reviewed by Kayla Luo, Co-Founder & COO'"
            reviewer-image="/images/pages/about/kayla-luo-avatar-96.jpg"
            reviewer-image-srcset="/images/pages/about/kayla-luo-avatar-96.jpg 1x, /images/pages/about/kayla-luo-avatar-192.jpg 2x"
            :reviewer-href="`${localePath('/about')}#kayla-luo`"
            :note="locale === 'zh' ? '本页由 Yunda Surrogacy（孕达代孕）提供加州代孕法律、ART、托管和保险协调的教育说明。Yunda Surrogacy 不是律师事务所、保险公司、医疗机构、IVF 诊所或托管公司，具体法律、医疗、保险和付款安排应由相应专业人士依据个案确认。' : 'This page provides Yunda Surrogacy educational guidance on California surrogacy legal, ART, escrow, and insurance coordination. Yunda Surrogacy is not a law firm, insurance company, medical provider, IVF clinic, or escrow company. Specific legal, medical, insurance, and payment arrangements should be confirmed by the relevant professionals for each case.'"
            :sources="[
              { label: locale === 'zh' ? '代孕流程' : 'Surrogacy process', href: localePath('/surrogacy-process') },
              { label: locale === 'zh' ? '代孕费用' : 'Surrogacy cost', href: localePath('/surrogacy-cost') },
              { label: locale === 'zh' ? '加州家庭法' : 'California Family Code', href: 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=FAM&division=12.&title=&part=7.&chapter=&article=' },
              { label: locale === 'zh' ? '加州 DMHC APL 25-021' : 'California DMHC APL 25-021', href: 'https://www.dmhc.ca.gov/Portals/0/Docs/OPL/APL25-021ImplementationofSenateBill729%282024%29-REVISED%2810_5_2026%29.pdf' },
              { label: 'HealthCare.gov', href: 'https://www.healthcare.gov/health-care-law-protections/summary-of-benefits-and-coverage/' },
              { label: 'ASRM', href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/' },
              { label: locale === 'zh' ? '免责声明' : 'Disclaimer', href: localePath('/disclaimer') },
            ]"
          />
        </div>
      </div>

      <!-- 四项核对：标题区 + 一张白色面板，细线分成四格；每格带锚点，供首屏目录跳转 -->
      <section id="checks" class="ipg-band ipg-band--cream">
        <div class="ipg-wrap">
          <div class="ipg-head">
            <h2 class="ipg-h2 pc-balance">
              {{ t.reviewGuide.title }}
            </h2>
            <p class="ipg-lead pc-intro">
              {{ t.reviewGuide.intro }}
            </p>
          </div>
          <ol class="ipg-panel pc-checks__grid">
            <li
              v-for="(item, index) in t.reviewGuide.items"
              :id="`check-${index + 1}`"
              :key="item.title"
              class="pc-check"
            >
              <span class="ipg-num ipg-num--sm" aria-hidden="true">{{ pad(index + 1) }}</span>
              <h3 class="ipg-h3 pc-check__title">
                {{ item.title }}
              </h3>
              <p class="ipg-body pc-check__body">
                {{ item.body }}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <!-- 四个主题：编号 + H2 + 正文放在阅读栏；视频加错位描边框、左右交替；桌面端视频吸附，手机端视频在正文之前 -->
      <template v-for="(topic, index) in topicSections" :key="topic.id">
        <section
          :id="topic.id"
          class="ipg-band"
          :class="index % 2 === 0 ? 'ipg-band--paper' : 'ipg-band--cream'"
        >
          <div class="ipg-wrap pc-topic" :class="{ 'pc-topic--flip': index % 2 === 1 }">
            <div class="pc-topic__head">
              <span class="ipg-num" aria-hidden="true">{{ pad(index + 1) }}</span>
              <h2 class="ipg-h2 pc-topic__title">
                {{ topic.title }}
              </h2>
            </div>
            <div class="pc-topic__media">
              <div class="ipg-frame" :class="{ 'ipg-frame--left': index % 2 === 1 }">
                <div class="pc-video">
                  <VideoPlayerWithCover :video-src="topic.video" :cover-src="topic.cover" />
                </div>
              </div>
            </div>
            <div class="pc-topic__body ipg-reading">
              <p class="ipg-body">
                {{ topic.content }}
              </p>
              <!-- 2026-12-10：托管一节第一次提到代孕妈妈补偿，给代孕妈妈读者一条去补偿页的入口（清单 B2） -->
              <p v-if="index === 2" class="ipg-body pc-topic__more">
                <template v-if="locale === 'zh'">
                  想了解代孕妈妈补偿，请看<NuxtLink :to="localePath('/surrogate-compensation')" class="ipg-inline-link">代孕妈妈补偿指南</NuxtLink>。
                </template>
                <template v-else>
                  For how surrogate pay is structured, see the <NuxtLink :to="localePath('/surrogate-compensation')" class="ipg-inline-link">surrogate compensation guide</NuxtLink>.
                </template>
              </p>
              <p v-if="index === 3" class="ipg-body pc-topic__more">
                <template v-if="locale === 'zh'">
                  更多保险问题，请看 <NuxtLink :to="localePath('/blog/Does-Insurance-Cover-IVF-or-Surrogacy-in-2026-Full-Guide')" class="ipg-inline-link">IVF 与代孕保险指南</NuxtLink>。
                </template>
                <template v-else>
                  For more on coverage questions, see the <NuxtLink :to="localePath('/blog/insurance-and-art-risk-guide-2026')" class="ipg-inline-link">surrogacy insurance and ART risk guide</NuxtLink>.
                </template>
              </p>
            </div>
          </div>
        </section>

        <!-- 哪些州允许代孕（2026-12-23）：放在第 1 个主题“不同州的流程如何变化”之后 -->
        <IpgAnswerBlock
          v-if="index === 0"
          id="states"
          tone="sage"
          :eyebrow="t.states.eyebrow"
          :title="t.states.title"
          :answer="t.states.answer"
          :details="t.states.details"
          :columns="t.states.columns"
          :rows="t.states.rows"
          :footnote="t.states.footnote"
          :link="{ label: t.states.link, to: localePath('/blog/2026-Surrogacy-Law-Map-States-That-Protect-Intended-Parents') }"
          :sources-label="t.states.sourcesLabel"
          :sources="t.states.sources"
        />

        <!-- 产前命令是/否矩阵（2026-12-12）：放在第 2 个主题（协议内容）之后；文字见 translations 的 pbo，按家庭法第 7960、7962 条写 -->
        <section v-if="index === 1" id="pre-birth-order" class="ipg-band ipg-band--sand pc-pbo">
          <div class="ipg-wrap">
            <div class="ipg-head pc-pbo__head">
              <div>
                <p class="ipg-eyebrow">
                  {{ t.pbo.eyebrow }}
                </p>
                <h2 class="ipg-h2 pc-balance pc-pbo__title">
                  {{ t.pbo.title }}
                </h2>
              </div>
              <p class="ipg-lead pc-intro">
                {{ t.pbo.intro }}
              </p>
            </div>
            <div class="ipg-panel pc-pbo__panel">
              <table class="pc-pbo__table">
                <thead>
                  <tr>
                    <th v-for="column in t.pbo.columns" :key="column" scope="col">
                      {{ column }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in t.pbo.rows" :key="row.family">
                    <th scope="row" class="pc-pbo__family">
                      {{ row.family }}
                    </th>
                    <td class="pc-pbo__answer">
                      <span class="pc-pbo__yes"><span class="pc-pbo__tick" aria-hidden="true" />{{ t.pbo.yes }}</span>
                    </td>
                    <td class="pc-pbo__note">
                      {{ row.note }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="pc-pbo__reqs">
              <h3 class="ipg-h3">
                {{ t.pbo.requirementsTitle }}
              </h3>
              <ol class="pc-pbo__list">
                <li v-for="(item, itemIndex) in t.pbo.requirements" :key="itemIndex">
                  <span class="pc-pbo__num" aria-hidden="true">{{ pad(itemIndex + 1) }}</span>
                  <span>{{ item }}</span>
                </li>
              </ol>
            </div>
            <p class="ipg-small pc-pbo__source">
              {{ t.pbo.note }}
            </p>
          </div>
        </section>

        <!-- 托管怎么运作、怎么选托管机构（2026-12-24，提示词 EN-LI-03）：放在第 3 个主题“托管协调”之后；
             文字见 translations 的 escrow，法条按家庭法第 7961 条写 -->
        <IpgAnswerBlock
          v-if="index === 2"
          id="escrow-how-it-works"
          tone="sky"
          :eyebrow="t.escrow.eyebrow"
          :title="t.escrow.title"
          :answer="t.escrow.answer"
          :details="t.escrow.details"
          :columns="t.escrow.columns"
          :rows="t.escrow.rows"
          :notes="t.escrow.notes"
          :footnote="t.escrow.footnote"
          :sources-label="t.escrow.sourcesLabel"
          :sources="t.escrow.sources"
        />
      </template>

      <!-- 总览视频：放在四个主题之后。2026-12-12 加短标签；封面换成视频第 625 秒的一帧（原来是橙粉色占位图） -->
      <section class="ipg-band ipg-band--ink pc-overview">
        <div class="ipg-wrap">
          <p class="ipg-eyebrow pc-overview__label">
            {{ t.overviewLabel }}
          </p>
          <div class="ipg-frame pc-overview__frame">
            <div class="pc-video">
              <VideoPlayer
                video-src="https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/Yunda-Feature12_8adjustments.mp4"
                :autoplay="false"
                :loop="false"
                :muted="false"
                :controls="true"
                poster="/images/pages/surrogacy-protection-california/overview-poster.webp"
                video-type="video/mp4"
                background-color="transparent"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- 常见问题：桌面端左边标题和导语吸附，右边是原生 details（答案始终在 HTML 里，第一条默认展开） -->
      <section id="faq" class="ipg-band ipg-band--paper">
        <div class="ipg-wrap pc-faq">
          <div class="pc-faq__head">
            <h2 class="ipg-h2 pc-balance">
              {{ t.faq.title }}
            </h2>
            <p class="ipg-lead pc-intro pc-faq__intro">
              {{ locale === 'zh' ? '以下回答概括加州代孕中常见的法律、亲权、托管和 ART 保险问题。具体法律、保险和医疗决定应由相应专业人士确认。' : 'These answers summarize common legal, parentage, escrow, and ART insurance questions in California surrogacy. Specific legal, insurance, and medical decisions should be confirmed by the relevant professionals.' }}
            </p>
          </div>
          <div>
            <details
              v-for="(item, index) in t.faq.items"
              :key="index"
              class="ipg-faq"
              :open="index === 0"
            >
              <summary>
                <h3 class="ipg-faq__q">
                  {{ item.question }}
                </h3>
                <span class="ipg-faq__icon" aria-hidden="true" />
              </summary>
              <div class="ipg-faq__a">
                <p class="ipg-body ipg-reading">
                  {{ item.answer }}
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <!-- 信任证明带：四个数字 + 机构 logo（共用组件，2026-12-12）；SeedTrust、Clarity Trust 是托管公司，ART Risk 是保险 -->
      <IpgProofBand tone="sand" />

      <!-- 结尾咨询：深色通栏 + 同心圆；城市行第二次出现 -->
      <section class="ipg-band ipg-band--ink pc-cta">
        <span class="ipg-rings pc-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap pc-cta__inner">
          <h2 class="ipg-h2 pc-balance">
            {{ t.cta.title }}
          </h2>
          <p class="ipg-lead pc-cta__lead pc-balance">
            {{ t.cta.subtitle }}
          </p>
          <div class="ipg-btn-row pc-cta__actions">
            <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
              {{ t.cta.button }}
              <Icon name="radix-icons:arrow-right" class="pc-icon" />
            </NuxtLink>
          </div>
          <ul class="pc-cities pc-cta__cities">
            <li class="pc-cities__state">
              <Icon name="lucide:map-pin" class="pc-cities__pin" />
              California
            </li>
            <li v-for="city in cityNames" :key="city" class="ipg-chip">
              {{ city }}
            </li>
          </ul>
        </div>
      </section>

      <!-- 延伸阅读：组件和参数不变，只调底色 -->
      <div class="pc-related">
        <!-- 2026-12-12：related-guides--editorial 换成新版卡片样式（样式在 ip-guide.css），组件本身不改 -->
        <RelatedGuides
          class="related-guides--editorial"
          :title="locale === 'zh' ? '继续了解加州法律、保险与诊所安排' : 'Continue With California Legal, Insurance, and Clinic Planning'"
          :intro="locale === 'zh' ? '加州代孕保障通常会同时涉及法律文件、亲权安排、保险审查、托管账户和 IVF 诊所协调。以下内容适合继续深入。' : 'California surrogacy protection often involves contracts, parentage, insurance review, escrow, and IVF clinic coordination. These reads continue that planning path.'"
          :links="relatedPerformanceLinks"
        />
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<style src="@/assets/css/ip-guide.css"></style>

<style scoped>
/*
 * /surrogacy-protection-california 页面专用版式（2026-12-11 重做）
 * 共用的 ipg- 类在 assets/css/ip-guide.css；这里只放本页布局和少量覆盖。
 * 对共用组件（SeoTrustNote、VideoPlayer、VideoPlayerWithCover、RelatedGuides）只改外边距和底色，或在外面包一层。
 */

/* ---------- 通用 ---------- */
.pc-balance {
  text-wrap: balance;
}

.pc-intro {
  color: rgba(60, 36, 21, 0.82);
}

.pc-icon {
  flex: none;
  width: 16px;
  height: 16px;
}

/* ---------- 首屏 ---------- */
.pc-hero {
  padding-block: 56px 72px;
}

.pc-hero__rings {
  display: none;
}

.pc-hero__grid {
  position: relative;
  display: grid;
  gap: 48px;
}

.pc-hero__title {
  margin-top: 22px;
  text-wrap: balance;
}

.pc-hero__lead {
  max-width: 34em;
  margin-top: 24px;
  color: rgba(250, 241, 224, 0.86);
}

.pc-hero__actions {
  margin-top: 34px;
}

.pc-hero__cities {
  margin-top: 36px;
  padding-top: 22px;
  border-top: 1px solid var(--ipg-line-light);
}

@media (min-width: 1024px) {
  .pc-hero {
    padding-block: 96px 112px;
  }

  .pc-hero__rings {
    display: block;
    top: -250px;
    right: -170px;
  }

  .pc-hero__grid {
    grid-template-columns: minmax(0, 1.22fr) minmax(0, 0.78fr);
    column-gap: 80px;
    align-items: center;
  }
}

/* 城市行：首屏和结尾咨询各出现一次。州名带定位图标，城市用标签；换行时不会出现行首的分隔点 */
.pc-cities {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.pc-cities__state {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-right: 6px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--ipg-accent-on-dark);
}

.pc-cities__pin {
  flex: none;
  width: 17px;
  height: 17px;
}

/* 共用 ipg-chip 是 13px，这里放大到 14px，城市名更易读 */
.pc-cities .ipg-chip {
  padding: 6px 14px;
  font-size: 14px;
  white-space: nowrap;
}

/* 手机：州名单独一行，四个城市排成两列，不会剩一个标签孤零零地换到下一行 */
@media (max-width: 639px) {
  .pc-cities {
    display: grid;
    grid-template-columns: repeat(2, max-content);
  }

  .pc-cities__state {
    grid-column: 1 / -1;
    margin: 0 0 4px;
  }

  .pc-cities .ipg-chip {
    justify-content: center;
  }

  .pc-cta__cities .pc-cities__state {
    justify-self: center;
  }
}

/* 首屏右侧：四项核对的目录，链接到下面四格 */
.pc-index {
  padding: 28px 24px 10px;
}

.pc-index__list {
  margin-top: 18px;
  border-top: 1px solid var(--ipg-line);
}

.pc-index__list > li + li {
  border-top: 1px solid var(--ipg-line);
}

.pc-index__link {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 64px;
  padding-block: 12px;
  color: var(--ipg-bark);
  transition: color 0.2s ease;
}

.pc-index__link:hover {
  color: var(--ipg-accent);
}

.pc-index__link:focus-visible {
  outline-color: var(--ipg-maple-deep);
}

.pc-index__num {
  flex: none;
  min-width: 30px;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  color: var(--ipg-accent);
  font-variant-numeric: lining-nums;
}

.pc-index__title {
  flex: 1;
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.2;
}

:lang(zh) .pc-index__title {
  font-size: 20px;
}

.pc-index__arrow {
  flex: none;
  width: 18px;
  height: 18px;
  color: var(--ipg-accent);
  transition: transform 0.2s ease;
}

.pc-index__link:hover .pc-index__arrow {
  transform: translateY(3px);
}

/* 平板宽度：目录排成两列，面板不会又宽又空 */
@media (min-width: 640px) and (max-width: 1023px) {
  .pc-index__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 40px;
  }

  .pc-index__list > li:nth-child(2) {
    border-top: 0;
  }
}

@media (min-width: 1024px) {
  .pc-index {
    padding: 36px 36px 14px;
  }

  .pc-index__title {
    font-size: 26px;
  }

  :lang(zh) .pc-index__title {
    font-size: 22px;
  }
}

/* ---------- 四项核对：一张面板，细线分四格 ---------- */
.pc-check .ipg-num,
.pc-topic__head .ipg-num {
  display: block;
}

.pc-checks__grid {
  display: grid;
}

.pc-check {
  padding: 30px 24px 34px;
}

.pc-check + .pc-check {
  border-top: 1px solid var(--ipg-line);
}

.pc-check__title {
  margin-top: 16px;
}

.pc-check__body {
  margin-top: 12px;
}

@media (min-width: 900px) {
  .pc-checks__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pc-check {
    padding: 44px 48px 48px;
  }

  .pc-check:nth-child(2) {
    border-top: 0;
  }

  .pc-check:nth-child(even) {
    border-left: 1px solid var(--ipg-line);
  }
}

/* ---------- 四个主题 ---------- */
.pc-topic {
  display: grid;
  row-gap: 32px;
}

.pc-topic__title {
  margin-top: 18px;
  text-wrap: balance;
}

.pc-topic__more {
  margin-top: 18px;
}

/* 视频外层：圆角裁切 + 阴影（组件本身不改） */
.pc-video {
  overflow: hidden;
  isolation: isolate;
  border-radius: var(--ipg-radius);
  background: var(--ipg-ink);
  box-shadow: var(--ipg-shadow);
}

@media (min-width: 1024px) {
  .pc-topic {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    grid-template-rows: auto 1fr;
    column-gap: 88px;
    row-gap: 28px;
  }

  .pc-topic__head {
    grid-column: 1;
    grid-row: 1;
  }

  .pc-topic__body {
    grid-column: 1;
    grid-row: 2;
  }

  /* 视频跨两行并吸附，长正文旁边不留空洞 */
  .pc-topic__media {
    position: sticky;
    top: 180px;
    grid-column: 2;
    grid-row: 1 / span 2;
    align-self: start;
    margin-top: 83px;
  }

  .pc-topic--flip {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  }

  .pc-topic--flip .pc-topic__head,
  .pc-topic--flip .pc-topic__body {
    grid-column: 2;
  }

  .pc-topic--flip .pc-topic__media {
    grid-column: 1;
  }
}

/* ---------- 总览视频：去掉 VideoPlayer 自带的内边距；标签与视频左缘对齐 ---------- */
.pc-overview__label {
  display: flex;
  max-width: 960px;
  margin: 0 auto 22px;
}

.pc-overview__frame {
  max-width: 960px;
  margin-inline: auto;
}

.pc-overview :deep(section) {
  padding: 0 !important;
}

.pc-overview :deep(section > div) {
  padding-inline: 0;
}

/* ---------- 常见问题：桌面端两栏，左边标题吸附 ---------- */
.pc-faq {
  display: grid;
  gap: 36px;
}

.pc-faq__intro {
  margin-top: 20px;
}

@media (min-width: 1024px) {
  .pc-faq {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 88px;
    align-items: start;
  }

  .pc-faq__head {
    position: sticky;
    top: 180px;
  }
}

/* ---------- 结尾咨询 ---------- */
.pc-cta {
  text-align: center;
}

.pc-cta__rings {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.pc-cta__inner {
  position: relative;
}

.pc-cta__lead {
  margin-top: 20px;
  color: rgba(250, 241, 224, 0.86);
}

.pc-cta__actions {
  justify-content: center;
  margin-top: 36px;
}

.pc-cta__cities {
  justify-content: center;
  margin-top: 44px;
}

/* ---------- 延伸阅读（RelatedGuides）：只改底色 ---------- */
/* ---------- 中文排版 ---------- */
/* 标题只在空格和标点处换行，避免把“风险”这类词拆到两行；过长时仍可断开，不会溢出 */
:lang(zh) .pc-hero__title,
:lang(zh) .pc-balance,
:lang(zh) .pc-topic__title {
  word-break: keep-all;
  overflow-wrap: anywhere;
}

/* 手机上 27px 时最长的一段（13 个字）比 350px 宽 1px，主题标题收到 26px */
:lang(zh) .pc-topic__title {
  font-size: 26px;
}

@media (min-width: 1024px) {
  :lang(zh) .pc-topic__title {
    font-size: 38px;
  }

  /* 共用样式里中文问题一律 18px，桌面端放大到 20px */
  :lang(zh) .ipg-faq__q {
    font-size: 20px;
  }
}

/* ---------- 窄屏：错位描边框收小，离屏幕边缘留出空隙 ---------- */
@media (max-width: 639px) {
  .ipg-frame::before {
    transform: translate(10px, 10px);
  }

  .ipg-frame--left::before {
    transform: translate(-10px, 10px);
  }
}

/* ---------- 产前命令是/否矩阵（2026-12-12）：桌面端三列表格，手机端每行一张卡片 ---------- */
.pc-pbo__head {
  align-items: start;
}

.pc-pbo__panel {
  padding: 6px 28px 10px;
}

.pc-pbo__table {
  width: 100%;
  border-collapse: collapse;
}

.pc-pbo__table thead th {
  padding: 18px 20px 14px 0;
  border-bottom: 1px solid var(--ipg-line-strong);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  line-height: 1.4;
  text-align: left;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

:lang(zh) .pc-pbo__table thead th {
  letter-spacing: 0.08em;
}

.pc-pbo__table tbody th,
.pc-pbo__table tbody td {
  padding: 22px 20px 22px 0;
  text-align: left;
  vertical-align: top;
}

.pc-pbo__table tbody tr + tr > * {
  border-top: 1px solid var(--ipg-line);
}

.pc-pbo__family {
  width: 30%;
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-bark);
}

:lang(zh) .pc-pbo__family {
  font-size: 18px;
  line-height: 1.55;
}

.pc-pbo__answer {
  width: 18%;
  white-space: nowrap;
}

.pc-pbo__yes {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 13px 5px 6px;
  border-radius: 999px;
  background: rgba(193, 124, 69, 0.12);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--ipg-accent);
}

.pc-pbo__tick {
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--ipg-maple-deep)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.6 6.3 5 8.6 9.5 3.7' fill='none' stroke='%23fff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    center / 12px no-repeat;
}

.pc-pbo__note {
  padding-right: 0 !important;
  font-size: 15px;
  line-height: 1.7;
  color: rgba(60, 36, 21, 0.82);
}

.pc-pbo__reqs {
  margin-top: 56px;
}

.pc-pbo__list {
  display: grid;
  margin-top: 20px;
  border-top: 1px solid var(--ipg-line-strong);
}

.pc-pbo__list > li {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 12px;
  padding: 18px 0;
  border-bottom: 1px solid var(--ipg-line);
  font-size: 16px;
  line-height: 1.7;
}

.pc-pbo__num {
  font-family: 'Cormorant', var(--font-display);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: lining-nums;
  color: var(--ipg-maple-deep);
}

.pc-pbo__source {
  max-width: 82ch;
  margin-top: 28px;
}

@media (min-width: 900px) {
  .pc-pbo__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 48px;
  }
}

@media (max-width: 767px) {
  .pc-pbo__panel {
    padding: 4px 20px;
  }

  .pc-pbo__table thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .pc-pbo__table,
  .pc-pbo__table tbody,
  .pc-pbo__table tr,
  .pc-pbo__table th,
  .pc-pbo__table td {
    display: block;
    width: auto;
  }

  .pc-pbo__table tbody tr {
    padding: 18px 0;
  }

  .pc-pbo__table tbody tr + tr {
    border-top: 1px solid var(--ipg-line);
  }

  .pc-pbo__table tbody tr + tr > * {
    border-top: 0;
  }

  .pc-pbo__table tbody th,
  .pc-pbo__table tbody td {
    padding: 0;
  }

  .pc-pbo__answer,
  .pc-pbo__note {
    margin-top: 10px;
  }
}

/* ---------- 减少动效 ---------- */
@media (prefers-reduced-motion: reduce) {
  .pc-index__link,
  .pc-index__arrow {
    transition: none;
  }

  .pc-index__link:hover .pc-index__arrow {
    transform: none;
  }
}
</style>

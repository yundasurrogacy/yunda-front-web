<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import BreadcrumbNav from '@/components/base/BreadcrumbNav.vue'
import SeoTrustNote from '@/components/base/SeoTrustNote.vue'
import IpgAnswerBlock from '@/components/ip-guide/IpgAnswerBlock.vue'
import IpgProofBand from '@/components/ip-guide/IpgProofBand.vue'
import { buildCoreServicePageSchemas } from '~/utils/schema'

/**
 * 改版说明与素材：`修改/2026-07-27/:single-parents-lgbtq 页面修改/`
 * 静态文件统一放在 `public/images/ip/redesign/`。
 * 2026-12-12（第二批版式重做）：首屏照片和 MHB 展位照片改用同目录下缩小后的 480/800/1200 副本；
 * hero.png 原图只留给 og:image / twitter:image。
 */
const PAGE_ASSETS = {
  hero: '/images/ip/redesign/hero.png',
  heroSrc: '/images/ip/redesign/hero-800.jpg',
  heroSrcset: '/images/ip/redesign/hero-480.jpg 480w, /images/ip/redesign/hero-800.jpg 800w, /images/ip/redesign/hero-1200.jpg 1200w',
  heroWebpSrcset: '/images/ip/redesign/hero-480.webp 480w, /images/ip/redesign/hero-800.webp 800w, /images/ip/redesign/hero-1200.webp 1200w',
  boothSrc: '/images/events/mhb-new-york-2026/yunda-booth-800.jpg',
  boothSrcset: '/images/events/mhb-new-york-2026/yunda-booth-480.jpg 480w, /images/events/mhb-new-york-2026/yunda-booth-800.jpg 800w, /images/events/mhb-new-york-2026/yunda-booth-1200.jpg 1200w',
  boothWebpSrcset: '/images/events/mhb-new-york-2026/yunda-booth-480.webp 480w, /images/events/mhb-new-york-2026/yunda-booth-800.webp 800w, /images/events/mhb-new-york-2026/yunda-booth-1200.webp 1200w',
  heroBullets: [
    '/images/ip/redesign/s1-1.png',
    '/images/ip/redesign/s1-2.png',
    '/images/ip/redesign/s1-3.png',
    '/images/ip/redesign/s1-4.png',
  ],
  // 第二批第 9 项：删掉重复的“审核人”卡片后，s2-1（审核人图标）不再使用；顺序与 trustCards 一一对应
  trust: [
    '/images/ip/redesign/s2-2.png',
    '/images/ip/redesign/s2-3.png',
  ],
  audience: [
    '/images/ip/redesign/s3-1.png',
    '/images/ip/redesign/s3-2.png',
    '/images/ip/redesign/s3-3.png',
    '/images/ip/redesign/s3-4.png',
  ],
  serviceArea: '/images/ip/redesign/s5-1.png',
  serviceMap: '/images/ip/redesign/s5-map.png',
  matching: [
    '/images/ip/redesign/s7-1.png',
    '/images/ip/redesign/s7-2.png',
    '/images/ip/redesign/s7-3.png',
  ],
}

const localePath = useLocalePath()
const { locale } = useI18n()
const runtimeConfig = useRuntimeConfig()
const siteUrl = computed(() => (runtimeConfig.public.siteUrl || '').replace(/\/$/, ''))
const pagePath = '/single-parents-lgbtq'

const translations = {
  en: {
    seoTitle: 'California LGBTQ+ & Gay Surrogacy Agency | Yunda Surrogacy',
    seoDescription:
      'LGBTQ-friendly California surrogacy agency for gay couples, same-sex parents and single intended parents: donor planning, matching and parentage steps.',
    heroEyebrow: 'California LGBTQ+ surrogacy agency · Gay, same-sex and single parent support',
    heroTitle: 'California LGBTQ+, Gay & Same-Sex Surrogacy Support',
    heroBody:
      'Yunda Surrogacy supports gay couples, lesbian couples, same-sex parents, LGBTQ+ intended parents, and single intended parents with inclusive surrogate matching, donor egg or donor sperm planning, IVF clinic coordination, parentage planning, insurance review, escrow planning, and bilingual case management. If you are comparing California gay surrogacy, an LGBTQ+ surrogacy agency in Los Angeles, or single parent surrogacy in the U.S., this page explains what changes for your path and what to plan before matching begins.',
    heroBullets: [
      'LGBTQ-friendly surrogate matching for gay, lesbian, same-sex and single intended parents',
      'Donor egg, donor sperm, embryo and IVF clinic coordination',
      'California parentage planning coordinated with qualified legal professionals',
      'Insurance review, escrow planning and bilingual case management',
    ],
    heroPrimary: 'Plan My Private Consultation',
    heroSecondary: 'Review Parentage Planning',
    heroAlt: 'Pride flag with wooden parent figures and a model of pregnancy, representing LGBTQ+ family building through surrogacy',
    navAria: 'On-page sections',
    navItems: [
      { id: 'overview', label: 'Overview' },
      { id: 'who-this-is-for', label: 'Who This Is For' },
      { id: 'two-dads-flow', label: 'Two Dads Flow' },
      { id: 'single-parents', label: 'Single Parents' },
      { id: 'what-changes', label: 'What Changes' },
      { id: 'service-area', label: 'Service Area' },
      { id: 'planning-path', label: 'Planning Path' },
      { id: 'matching', label: 'Matching' },
      { id: 'cost-insurance', label: 'Cost & Insurance' },
      { id: 'guides', label: 'Guides' },
      { id: 'faq', label: 'FAQ' },
    ],
    trustCards: [
      {
        title: 'Yunda Surrogacy\'s role',
        body: 'Yunda Surrogacy provides education, coordination, bilingual communication and case-management support for intended parents. Legal, medical, insurance, escrow and IVF treatment decisions should be confirmed with the relevant qualified professionals.',
      },
      {
        title: 'Best for',
        body: 'Gay couples, lesbian couples, same-sex parents, LGBTQ+ intended parents, single fathers, single mothers and international intended parents comparing U.S. surrogacy options.',
      },
    ],
    audienceTitle: 'Who This LGBTQ+ and Single Parent Surrogacy Page Is For',
    audienceIntro:
      'This page is a family-structure guide, not a duplicate of the full surrogacy process. Use it to understand the planning decisions that are more common for gay surrogacy, same-sex surrogacy, lesbian surrogacy and single parent surrogacy in California.',
    audienceCards: [
      {
        title: 'Gay Dads and Male Couples',
        body: 'For gay surrogacy in California, many families need donor egg planning, embryo creation, surrogate matching, legal parentage coordination, insurance review and a birth plan that supports both dads from the start. Yunda Surrogacy helps organize these moving parts so your first steps feel clear rather than scattered.',
      },
      {
        title: 'Lesbian Couples and Two-Mom Families',
        body: 'Lesbian surrogacy can involve reciprocal IVF, one partner\'s eggs, donor sperm, donor eggs, existing embryos or a gestational surrogate. We help you compare what belongs with the IVF clinic, what belongs with donor planning, and what should be clarified before matching.',
      },
      {
        title: 'Single Fathers',
        body: 'Single father surrogacy often includes donor egg selection, IVF clinic planning, parentage coordination, insurance review and travel or document planning if you live outside the United States. The goal is to understand the path before you commit to a clinic, donor or surrogate match.',
      },
      {
        title: 'Single Mothers and Solo Intended Parents',
        body: 'Single parent surrogacy may include embryo review, donor sperm planning, medical coordination, insurance review and a clear support plan for pregnancy updates and birth. Yunda Surrogacy helps single intended parents understand what to prepare and which professionals should be involved.',
      },
    ],
    changesTitle: 'What Changes When Your Path Is LGBTQ+ or Single Parent Surrogacy?',
    changesIntro:
      'The medical, legal and emotional questions are often more specific: donor genetics, who is listed as a parent, how matching conversations should happen, what insurance review is needed, and what documents must be ready before birth. Yunda Surrogacy keeps these decisions organized while your legal, medical, insurance and escrow professionals handle the decisions within their fields.',
    changesSections: [
      {
        title: 'Donor and Embryo Planning Comes Earlier',
        body: 'Gay couples, single fathers and some same-sex parents often need donor egg planning before matching can move forward. Lesbian couples may compare reciprocal IVF, donor sperm, one partner\'s eggs, donor eggs or existing embryos. Yunda Surrogacy helps coordinate the conversation between intended parents, donor resources and IVF clinics so the medical plan and matching plan stay aligned.',
        links: [
          { label: 'donor egg planning', to: '/egg-donation' },
          { label: 'IVF clinic coordination', to: '/partner-ivf-clinics' },
        ],
      },
      {
        title: 'Parentage Planning Is Not an Afterthought',
        body: 'Questions like "Can both dads be on the birth certificate in California?", "Can both moms be recognized?", or "Can a single intended parent establish parentage?" should be discussed early with qualified legal professionals. Yunda Surrogacy coordinates timing, documents, insurance review and escrow planning around that legal work so parentage planning is not left until the end.',
        links: [
          { label: 'parentage and protection planning', to: '/surrogacy-protection-california' },
        ],
      },
      {
        title: 'Matching Needs Shared Values and Clear Boundaries',
        body: 'Same-sex surrogacy and single parent surrogacy require matching conversations that feel respectful from the beginning. Before a match moves forward, it helps to discuss communication style, privacy, milestone updates, hospital expectations, relationship boundaries and the kind of support the surrogate will receive during pregnancy.',
        links: [
          { label: 'surrogate matching process', to: '/surrogacy-process' },
        ],
      },
      {
        title: 'California Legal Points for LGBTQ+ Intended Parents',
        body: 'California Family Code §7962 sets out the rules for gestational surrogacy agreements. Before the agreement is signed, the surrogate and the intended parent or parents must each be represented by separate, independent licensed attorneys of their choosing. The signatures must be notarized, or witnessed by an equivalent method where the agreement is signed, and no embryo transfer or injectable medication for a transfer may begin until the agreement is fully executed. An action to establish parentage may be filed before the child’s birth; the court’s judgment establishes the intended parent or intended parents named in the agreement as the legal parents and confirms that the surrogate is not a parent. A judgment issued before the birth is commonly called a pre-birth order. The section refers to “the intended parent or intended parents” and does not mention marital status, sex or sexual orientation. How it applies to your case is for your attorney to confirm. Yunda Surrogacy provides coordination and educational information, not legal advice.',
        links: [
          { label: 'California Family Code §7962', href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7962.' },
        ],
      },
    ],
    serviceTitle: 'California LGBTQ+ Surrogacy Support Across Los Angeles, the Bay Area and Beyond',
    serviceBody:
      'Yunda Surrogacy works with intended parents comparing LGBTQ+ surrogacy agency options in California, including families searching for gay surrogacy in Los Angeles, same-sex surrogacy agency support in Los Angeles, Bay Area gay surrogacy, San Francisco gay surrogacy, San Jose gay surrogacy and Southern California surrogacy for gay parents. The specific clinic, legal and insurance pathway depends on your embryos, donor needs, surrogate match, residence, and where the professional teams are located.',
    serviceNote:
      'This page is not a separate city page for Los Angeles, San Francisco or San Jose. It is a California-focused LGBTQ+ and single parent surrogacy guide.',
    serviceMapAlt: 'California map highlighting San Francisco, San Jose, Los Angeles and San Diego',
    pathTitle: 'A Practical Planning Path Before Matching Begins',
    pathIntroBefore: 'For the full step-by-step surrogacy process, use Yunda Surrogacy\'s ',
    pathIntroLink: 'process guide',
    pathIntroAfter:
      '. Here, the focus is the LGBTQ+ and single parent planning path that helps your team prepare before contracts, embryo transfer and birth.',
    pathSteps: [
      {
        label: 'Step 1',
        title: 'Private Consultation',
        body: 'We start by understanding your family structure, where you live, whether you already have embryos, whether donor eggs or donor sperm may be needed, and what questions feel most urgent.',
      },
      {
        label: 'Step 2',
        title: 'Donor, IVF and Embryo Review',
        body: 'If your plan includes donor eggs, donor sperm, reciprocal IVF or existing embryos, we help coordinate next questions with donor resources and IVF clinics before matching begins.',
      },
      {
        label: 'Step 3',
        title: 'Inclusive Surrogate Matching',
        body: 'We discuss values, communication preferences, privacy, medical screening, psychological screening and the relationship you hope to have with your surrogate.',
      },
      {
        label: 'Step 4',
        title: 'Legal, Insurance and Escrow Coordination',
        body: 'Before transfer, your team should understand contracts, parentage planning, insurance review, escrow timing and the professional steps that reduce avoidable risk.',
      },
      {
        label: 'Step 5',
        title: 'Pregnancy, Birth and Travel Planning',
        body: 'As the journey moves forward, we help organize pregnancy communication, hospital preferences, birth paperwork and travel or cross-border documents when needed.',
      },
    ],
    matchingTitle: 'LGBTQ-Friendly Matching Should Feel Respectful From Day One',
    matchingBody:
      'A strong match is not only about availability. It is about medical qualification, emotional readiness, shared expectations and a surrogate who understands and welcomes your family structure. For gay couples, same-sex parents and single intended parents, matching should create confidence rather than pressure.',
    matchingPoints: [
      {
        title: 'Communication and Privacy Are Planned Early',
        body: 'We discuss update frequency, decision-making moments, privacy preferences, relationship boundaries and what kind of birth experience would feel calm for everyone involved.',
      },
      {
        title: 'Screening Protects Both Intended Parents and Surrogate',
        body: 'Medical review, clinic clearance, psychological screening, insurance review and legal coordination reduce surprises before transfer and help the relationship stay clear.',
      },
      {
        title: 'Support Continues After the Match',
        body: 'A match is not the end of coordination. Yunda Surrogacy helps organize pregnancy updates, milestone communication, birth planning and respectful support for both intended parents and the surrogate.',
      },
    ],
    costTitle: 'Cost and Insurance Variables for LGBTQ+ and Gay Surrogacy',
    costBody:
      'This section does not replace the full cost guide. It explains why the budget for gay surrogacy, lesbian surrogacy, same-sex surrogacy or single parent surrogacy may shift based on donor, IVF, legal, insurance, escrow and travel needs. For searches like affordable gay surrogacy or low cost gay surrogacy, the safer question is not "What is the lowest price?" but "Which costs are predictable, which are variable, and which professional reviews are needed before money is committed?"',
    costNotes:
      'Yunda Surrogacy\'s 2026 program planning estimate is $142,750, paid in three stages of $42,400, $66,850 and $33,500. It includes a $50,000 agency service fee and $50,000 in base surrogate compensation plus an estimated $11,000 support package. IVF clinic fees and newborn medical care are not included. Donor and IVF clinic fees may be separate and should be itemized by the clinic or donor program. The estimate is for planning and is not a fixed quote. Yunda Surrogacy provides education and coordination; qualified professionals confirm legal, medical and insurance decisions.',
    costVariablesTitle: 'Cost Variables',
    costVariables: [
      'Whether you already have embryos or need IVF first',
      'Whether donor eggs, donor sperm or reciprocal IVF are part of the plan',
      'Surrogate compensation, reimbursements, insurance review and maternity support',
      'Legal parentage work, contracts, escrow setup and birth documentation',
      'International travel, translation and document timing when applicable',
    ],
    costNoteTitle: 'Insurance Note',
    costInsuranceNote:
      'Gay surrogate insurance questions should be reviewed early. Insurance review may affect budget planning, surrogate match readiness and pre-transfer timing. Yunda Surrogacy coordinates insurance review context, while coverage decisions should be confirmed with qualified insurance professionals.',
    costCta: 'See Full Cost Breakdown',
    guidesTitle: 'Use the Right Yunda Surrogacy Guide for the Next Question',
    guidesIntro:
      'To keep this page focused, detailed process, cost, legal, IVF and donor questions live on their own source-of-truth pages.',
    eventTitle: 'Yunda Surrogacy at MHB New York 2026',
    eventDate: 'September 25–27, 2026 | New York',
    eventBody: 'Read the event recap, then explore LGBTQ+ family building, the surrogacy process, costs, and questions to ask providers.',
    eventCta: 'Read the event recap',
    twoDadsTitle: 'How Does Surrogacy Work for Two Dads?',
    twoDadsAnswer:
      'Surrogacy for two dads usually uses a donor egg, IVF and a gestational carrier. After the fathers discuss genetic options with an IVF clinic, eggs are retrieved from a screened donor and fertilized with sperm from one father or, in separate embryos, potentially each father. The clinic creates and evaluates the embryos. A gestational carrier is then screened and matched; she does not provide the egg. Before medication or embryo transfer, the parties complete the independent legal review, insurance analysis and financial or escrow planning required for their arrangement. After transfer, the carrier directs her own medical care while the clinic and obstetric team manage treatment and pregnancy. Legal counsel plans parentage and birth documents for the relevant jurisdictions. The exact order varies by embryo status, donor arrangements, clinic readiness, match, state law and insurance. Yunda Surrogacy coordinates information and handoffs; qualified professionals make medical, legal, insurance and escrow decisions.',
    twoDadsBranchTitle: 'The five planning branches to resolve before transfer',
    twoDadsBranches: [
      {
        label: 'Donor egg and IVF',
        body: 'If you do not already have embryos, confirm donor preferences, screening, clinic requirements, embryo-creation timing and who owns each handoff.',
        to: '/egg-donation',
        linkLabel: 'Review donor-egg planning',
      },
      {
        label: 'Genetic plan',
        body: 'Ask the IVF clinic how sperm from one or both fathers may be used in separate embryos, how records are kept and which decisions require medical counseling.',
        to: '/partner-ivf-clinics',
        linkLabel: 'Prepare clinic questions',
      },
      {
        label: 'Carrier screening and match',
        body: 'Confirm medical and psychological screening, communication expectations, independent support and the carrier\'s authority over her own medical care.',
        to: '/surrogacy-process',
        linkLabel: 'See the full process',
      },
      {
        label: 'Legal and parentage path',
        body: 'Use independent reproductive-law counsel to review the contract, parentage process and birth documents for the carrier\'s state, the birth state and your residence.',
        to: '/surrogacy-protection-california',
        linkLabel: 'Review protection topics',
      },
      {
        label: 'Insurance and financial plan',
        body: 'Review IVF or fertility benefits separately from the carrier\'s maternity coverage, exclusions, notice requirements, escrow timing and contingency reserves.',
        to: '/surrogacy-cost',
        linkLabel: 'Map cost categories',
      },
    ],
    twoDadsSourceLabel: 'Medical and legal review basis',
    twoDadsSources: [
      {
        label: 'ASRM: Consideration of the Gestational Carrier (2023)',
        href: 'https://www.asrm.org/practice-guidance/ethics-opinions/consideration-of-the-gestational-carrier-an-ethics-committee-opinion-2023/',
      },
      {
        label: 'ASRM: Recommendations for Practices Using Gestational Carriers (2022)',
        href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/',
      },
      {
        label: 'California Family Code §7962',
        href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7962.',
      },
    ],
    // 2026-12-24 (prompt EN-LG-03): what two dads should do first. Timing and cost come from the brand fact sheet (F25, F16–F19)
    // and the process page. The attorney row reuses this page's §7962 wording and is on the attorney list; the clinic row reuses
    // the wording of twoDadsAnswer above and adds no new medical content.
    firstStepsEyebrow: 'First steps',
    firstStepsTitle: 'What should two dads do first?',
    firstStepsAnswer:
      'Settle three things before you choose an agency: whose sperm will be used (one of you or both), which state the baby is likely to be born in, and your total budget. Two dads need donor eggs, IVF and a gestational carrier.',
    firstStepsDetails: [
      'Most intended-parent journeys take about 12–16 months; if you still need embryos, add about 2–3 months of IVF, plus the time it takes to choose an egg donor. Yunda Surrogacy’s 2026 program estimate is $142,750, and donor eggs and IVF clinic fees are separate.',
    ],
    firstStepsColumns: ['Order', 'What to do', 'Who to ask'],
    firstStepsRows: [
      ['1. Talk it through together', 'Whether one or both of you want a genetic link, how many children you hope for, and the budget you can carry if plans change', 'The two of you'],
      ['2. See a reproductive attorney', 'Ask how both fathers are recognized as parents in the birth state and where you live. California Family Code §7962 refers to “the intended parent or intended parents” and does not mention sex or sexual orientation, and a parentage action may be filed before the birth', 'Your own reproductive attorney'],
      ['3. Choose an IVF clinic and a donor-egg route', 'Ask the clinic how sperm from one or both fathers can be used in separate embryos, and how long screening and embryo creation take', 'Your IVF clinic'],
      ['4. Ask agencies for it in writing', 'The matching process, surrogate screening, an itemized estimate and the payment milestones. Yunda Surrogacy’s three payments are $42,400, $66,850 and $33,500', 'The surrogacy agency'],
      ['5. Check benefits and assistance', 'Your employers’ family-building benefits, and the Men Having Babies assistance program for gay prospective parents. Yunda Surrogacy’s profile in the Men Having Babies directory lists a discount', 'HR and Men Having Babies'],
    ],
    firstStepsFootnote:
      'The order differs from family to family. Attorneys confirm legal questions and clinics confirm medical ones; this page is not legal or medical advice.',
    firstStepsLink: 'See the full surrogacy process',
    // 2026-12-24 (prompts EN-LG-01, EN-LG-02): comparable facts in one table. Every row maps to the brand fact sheet
    // (F03–F06, F13–F19, F28). No "best" claims; nothing on how many LGBTQ+ families were served (no figure), the office address,
    // the founding year, SEEDS or an egg donor program (see section 3.5 of the brief).
    compareEyebrow: 'Facts to compare',
    compareTitle: 'Comparing LGBTQ+ surrogacy agencies in Los Angeles: the facts about Yunda Surrogacy',
    compareAnswer:
      'Yunda Surrogacy is a surrogacy agency headquartered in Los Angeles, California. It works with gay couples, lesbian couples and single intended parents, in English and Mandarin. Which agency fits best depends on your budget, your state and the support you need, so ask every agency for the items below in writing.',
    compareColumns: ['What to compare', 'Yunda Surrogacy'],
    compareRows: [
      ['Location', 'Headquartered in Los Angeles, California, with a California-based team'],
      ['Families we work with', 'Gay couples, lesbian couples, single intended parents, and intended parents who live outside the United States'],
      ['Languages', 'English and Mandarin Chinese'],
      ['Parentage for two dads or two moms', 'California Family Code §7962 refers to “the intended parent or intended parents” and does not mention marital status, sex or sexual orientation. Your attorney confirms how it applies to your case'],
      ['Cost', 'A 2026 program estimate of $142,750, paid in three stages. Donor eggs and IVF clinic fees are separate. The estimate is for planning and is not a fixed quote'],
      ['Client funds', 'Held by independent escrow providers such as SeedTrust and Clarity Trust'],
      ['Men Having Babies', 'Listed in the Surrogacy Advisor directory, where the profile shows an assistance-program discount. Silver Sponsor and exhibitor at MHB New York 2026'],
      ['Professional organizations', 'Member of the American Society for Reproductive Medicine (ASRM). Listed by RESOLVE: The National Infertility Association'],
      ['What we do not provide', 'Legal, medical, IVF, insurance or escrow services. Independent licensed professionals are responsible for those'],
    ],
    compareFootnote:
      'Checked on December 24, 2026. Memberships and directory listings are not certifications, ratings or endorsements.',
    compareLink: 'See the agency fact sheet on the About page',
    compareSourcesLabel: 'Sources:',
    compareSources: [
      { label: 'Men Having Babies: Surrogacy Advisor profile', href: 'https://surrogacyadvisor.menhavingbabies.org/providers/yunda-surrogacy' },
      { label: 'California Family Code §7962', href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7962.' },
    ],
    guides: [
      {
        to: '/surrogacy-cost',
        title: 'Surrogacy Cost Guide',
        description:
          'Use this for full cost ranges, agency coordination fees, surrogate-related costs, legal fees, insurance, escrow and third-party expenses.',
      },
      {
        to: '/surrogacy-protection-california',
        title: 'California Protection Guide',
        description:
          'Use this for legal coordination, insurance review, escrow planning, contracts, parentage concepts and risk-reduction context.',
      },
      {
        to: '/surrogacy-process',
        title: 'Full Surrogacy Process',
        description:
          'Use this for the complete intended parent journey from consultation through birth planning.',
      },
      {
        to: '/blog/5-Best-Gay-Surrogacy-Agencies-in-2026-A-Shortlist-for-Two-Dads',
        title: 'Comparing Gay Surrogacy Agencies: A Guide for Two Dads',
        description:
          'Use this to see what two-dad families compare when choosing an agency.',
      },
      {
        to: '/blog/The-Gay-Surrogacy-Journey-Plan-Match-Welcome-Baby',
        title: 'The Gay Surrogacy Journey: Plan, Match, Welcome Baby',
        description:
          'Use this for the stages from planning and matching to birth.',
      },
      {
        to: '/blog/Best-States-for-LGBTQ-Surrogacy-in-2026-Why-California-Leads',
        title: 'LGBTQ+ Surrogacy by State: Why California Leads',
        description:
          'Use this to compare states for LGBTQ+ surrogacy.',
      },
    ],
    // 单身准父母（2026-12-23，对应提示词 EN-LG-05、ZH-IP-10）。条文依据加州家庭法第 7960、7962 条；
    // 其他州依据州法地图 2026-12-09 核对的法条。
    singleTitle: 'Can a single person have a baby through surrogacy in the U.S.?',
    singleAnswer: 'Yes. California law allows it. Family Code §7960 defines an intended parent as an individual, married or unmarried, and §7962 applies to “the intended parent or parents.” A single man or woman can sign the agreement as the only intended parent and have a court confirm parentage.',
    singleDetails: ['Not every state works this way. The gestational surrogacy statutes in Texas, Louisiana and Florida require married intended parents, so ask an attorney in that state before you choose where to match.'],
    singleColumns: ['What you need', 'What it involves', 'Who confirms it'],
    singleRows: [
      ['Embryos', 'A single man needs donor eggs. A single woman can use her own eggs or donor eggs, with donor sperm. If you already have embryos, start with the clinic records', 'Your IVF clinic'],
      ['Separate attorneys', 'You and the surrogate each have an independent attorney before signing, and signatures are notarized', 'Both attorneys (§7962)'],
      ['Signing before treatment', 'No embryo transfer, and no injectable medication for it, until the agreement is fully signed', 'Attorneys and clinic (§7962)'],
      ['Parentage', 'The case can be filed before the birth, and the judgment names you as the legal parent', 'Your attorney and the court'],
      ['Budget', 'Yunda Surrogacy’s 2026 program estimate is $142,750. IVF, donor eggs or sperm and newborn medical care are separate', 'Written estimates from the agency and the clinic'],
      ['If you live abroad', 'Ask early about the child’s citizenship, passport and entry papers for your country', 'An immigration attorney and your consulate'],
    ],
    singleFootnote: 'Based on California Family Code §§7960 and 7962, and on other states’ statutes checked December 9, 2026. This is not legal advice.',
    singleLink: 'See the birth certificate and passport steps',
    faqTitle: 'LGBTQ+ and Single Parent Surrogacy FAQ',
    faqIntro:
      'Short answers for intended parents comparing California gay surrogacy, LGBTQ+ surrogacy agencies, same-sex surrogacy in Los Angeles, parentage planning, insurance review, cost and international next steps.',
    faqs: [
      {
        q: 'Can LGBTQ+ couples pursue surrogacy in California?',
        a: 'California has a legal framework for gestational surrogacy that many LGBTQ+ intended parents explore. The exact parentage steps depend on your family structure, embryos, residence, birth location, and timing. Yunda Surrogacy coordinates information with qualified legal professionals, and this page is educational rather than legal advice.',
      },
      {
        q: 'Can a single parent pursue surrogacy?',
        a: 'Yes. California Family Code §7960 defines an intended parent as an individual, married or unmarried, so a single man or woman can sign as the only intended parent and have a court confirm parentage. The plan usually also covers donor eggs or donor sperm, IVF clinic coordination, insurance review and support during pregnancy and birth. Texas, Louisiana and Florida require married intended parents.',
      },
      {
        q: 'How does gay surrogacy work for two dads?',
        a: 'Surrogacy for two dads usually includes donor-egg planning, IVF and embryo creation, gestational-carrier screening and matching, independent legal representation, insurance and escrow review, embryo transfer, pregnancy support and a jurisdiction-specific parentage process. The exact order depends on embryo status, clinic readiness, the match and applicable law.',
      },
      // 2026-12-24 (prompt EN-LG-03): same answer as the #two-dads-first-steps block
      {
        q: 'What should two dads do first when starting surrogacy?',
        a: 'Before choosing an agency, settle whose sperm will be used (one of you or both), which state the baby is likely to be born in, and your total budget. Then see a reproductive attorney about parentage, choose an IVF clinic and a donor-egg route, and ask agencies for an itemized estimate in writing. Most intended-parent journeys take about 12–16 months; if you still need embryos, add about 2–3 months of IVF, plus the time it takes to choose an egg donor.',
      },
      {
        q: 'Do lesbian couples need a surrogate or reciprocal IVF?',
        a: 'It depends on medical goals, embryo plans, who will provide eggs, who can or wants to carry, and clinic guidance. Some couples use reciprocal IVF; others use a gestational surrogate with one partner\'s eggs, donor eggs or existing embryos.',
      },
      {
        q: 'Can both dads or both moms be on the birth certificate in California?',
        a: 'In many California surrogacy arrangements, parentage planning can support both intended parents being recognized. The exact path depends on documents, timing and legal review, so this should be planned early with counsel.',
      },
      {
        q: 'What is a pre-birth order for LGBTQ+ or single intended parents?',
        a: 'A pre-birth order is a legal process used in some surrogacy cases to help confirm intended parentage before delivery. It can make hospital paperwork and birth documentation smoother when handled by qualified legal professionals.',
      },
      {
        q: 'How much does LGBTQ+ or gay surrogacy cost in California?',
        a: 'Yunda Surrogacy’s 2026 program estimate is $142,750, paid in three stages. Two dads and single dads usually add donor eggs and IVF clinic fees, and newborn medical care is separate; the clinic, donor program and hospital quote those. The figure is for planning and is not a fixed quote. The cost guide has the full breakdown.',
      },
      {
        q: 'What should I know about gay surrogate insurance?',
        a: 'Insurance review should happen before transfer planning is finalized. Coverage questions may affect the budget, surrogate match readiness and timing. Yunda Surrogacy can coordinate insurance review context, while coverage decisions should be confirmed with qualified insurance professionals.',
      },
      {
        q: 'Do international LGBTQ+ or single intended parents need extra planning?',
        a: 'Often yes. International families should plan early for travel timing, translation, birth documents, passport or citizenship questions and communication across time zones. Requirements vary by country.',
      },
      // 2026-12-24 (prompt EN-LG-02): leads with the Los Angeles headquarters (fact F06) and the languages (F05)
      {
        q: 'Does Yunda Surrogacy support same-sex surrogacy in Los Angeles, the Bay Area and San Francisco?',
        a: 'Yes. Yunda Surrogacy is headquartered in Los Angeles, California, and works with gay couples, lesbian couples and single intended parents, including families in the Bay Area, San Francisco, San Jose and Southern California. Coordination is in English or Mandarin. Your exact path depends on your clinic, legal team, insurance review, surrogate match and personal timeline.',
      },
    ],
    finalTitle: 'Ready to Understand Your Family-Building Path?',
    finalBody:
      'Tell us whether you are a gay couple, lesbian couple, same-sex parent, single intended parent or international family. Yunda Surrogacy will help you map the right next questions before you commit to a clinic, donor, surrogate match or legal timeline.',
    finalCta: 'Schedule a Private Consultation',
  },
  zh: {
    seoTitle: '加州 LGBTQ+ 与同性伴侣代孕机构｜Yunda Surrogacy',
    seoDescription:
      '面向男同志、女同志、同性伴侣、LGBTQ+ 与单身准父母的加州代孕机构支持，涵盖供卵/供精规划、代孕妈妈匹配、保险审核、亲权协调和私密咨询。',
    heroEyebrow: '加州 LGBTQ+ 代孕机构 · 男同志、同性伴侣与单身父母支持',
    heroTitle: '加州 LGBTQ+、男同志与同性伴侣代孕支持',
    heroBody:
      'Yunda Surrogacy（孕达代孕）为男同志伴侣、女同志伴侣、同性伴侣、LGBTQ+ 准父母和单身准父母提供包容的代孕妈妈匹配、供卵或供精规划、IVF 诊所协调、亲权规划、保险审核、资金托管规划和双语个案管理。如果你正在比较加州男同志代孕、洛杉矶 LGBTQ+ 代孕机构，或美国单身父母代孕路径，本页会说明你的成家路径有哪些不同，以及匹配开始前需要提前准备什么。',
    heroBullets: [
      '面向男同志、女同志、同性伴侣、LGBTQ+ 与单身准父母的包容性代孕妈妈匹配',
      '供卵、供精、胚胎与 IVF 诊所协调',
      '与合格法律专业人士协作的加州亲权规划',
      '保险审核、资金托管规划与双语个案管理',
    ],
    heroPrimary: '预约私密路径咨询',
    heroSecondary: '查看亲权规划',
    heroAlt: '彩虹旗上的准父母木制人偶与妊娠模型，象征 LGBTQ+ 家庭通过代孕成家',
    navAria: '本页章节导航',
    navItems: [
      { id: 'overview', label: '概览' },
      { id: 'who-this-is-for', label: '适合谁' },
      { id: 'two-dads-flow', label: '两位爸爸流程' },
      { id: 'single-parents', label: '单身准父母' },
      { id: 'what-changes', label: '路径差异' },
      { id: 'service-area', label: '服务地区' },
      { id: 'planning-path', label: '规划路径' },
      { id: 'matching', label: '匹配' },
      { id: 'cost-insurance', label: '费用与保险' },
      { id: 'guides', label: '指南' },
      { id: 'faq', label: '常见问题' },
    ],
    trustCards: [
      {
        title: 'Yunda Surrogacy 的角色',
        body: 'Yunda Surrogacy 为准父母提供教育、协调、双语沟通与个案管理支持。法律、医疗、保险、托管和 IVF 治疗相关决定，应由对应合格专业人士确认。',
      },
      {
        title: '适合人群',
        body: '正在比较美国代孕方案的男同志伴侣、女同志伴侣、同性伴侣、LGBTQ+ 准父母、单身爸爸、单身妈妈和国际准父母。',
      },
    ],
    audienceTitle: '这个 LGBTQ+ 与单身父母代孕页面适合谁',
    audienceIntro:
      '本页是按家庭结构整理的路径指南，不重复完整代孕流程。你可以用它了解加州男同志代孕、同性伴侣代孕、女同志代孕和单身父母代孕中更常见的规划决策。',
    audienceCards: [
      {
        title: '男同志伴侣与两位爸爸',
        body: '加州男同志代孕通常涉及供卵规划、胚胎创建、代孕妈妈匹配、亲权协调、保险审核，以及从一开始就支持两位爸爸的分娩计划。Yunda Surrogacy 帮助你梳理这些环节，让第一步更清楚，而不是被零散信息淹没。',
      },
      {
        title: '女同志伴侣与两位妈妈',
        body: '女同志代孕可能涉及互惠 IVF、一方卵子、供精、供卵、已有胚胎或妊娠代孕妈妈。我们会帮助你们比较哪些问题应由 IVF 诊所处理，哪些属于捐赠者规划，以及匹配开始前应先确认什么。',
      },
      {
        title: '单身爸爸',
        body: '单身爸爸代孕通常包括供卵选择、IVF 诊所规划、亲权协调、保险审核；若居住在美国以外，还可能涉及旅行和文件规划。重点是在正式确定诊所、捐赠者或代孕妈妈匹配前，先理解整体路径。',
      },
      {
        title: '单身妈妈与单身准父母',
        body: '单身父母代孕可能包括胚胎审核、供精规划、医疗协调、保险审核，以及孕期沟通和分娩阶段的支持计划。Yunda Surrogacy 帮助单身准父母理解需要准备什么，以及哪些专业人士应参与其中。',
      },
    ],
    changesTitle: 'LGBTQ+ 或单身父母代孕路径有什么不同？',
    changesIntro:
      '这类路径中的医疗、法律和情绪问题往往更具体：捐赠者遗传关系、谁被确认为父母、匹配沟通如何进行、需要怎样的保险审核，以及分娩前哪些文件必须准备好。Yunda Surrogacy 帮助你把这些决策有序推进，同时由法律、医疗、保险和托管专业人士处理各自领域内的决定。',
    changesSections: [
      {
        title: '供卵、供精与胚胎规划更早介入',
        body: '男同志伴侣、单身爸爸和部分同性伴侣通常需要在匹配前先处理供卵规划。女同志伴侣可能需要比较互惠 IVF、供精、一方卵子、供卵或已有胚胎。Yunda Surrogacy 帮助准父母、捐赠者资源和 IVF 诊所之间保持沟通，让医疗方案和匹配方案保持一致。',
        links: [
          { label: '供卵规划', to: '/egg-donation' },
          { label: 'IVF 诊所协调', to: '/partner-ivf-clinics' },
        ],
      },
      {
        title: '亲权规划不能等到最后',
        body: '“在加州，两位爸爸能否都写入出生证？”“两位妈妈能否同时获得确认？”“单身准父母能否确立亲权？”这类问题应尽早与合格法律专业人士讨论。Yunda Surrogacy 围绕法律工作协调时间、文件、保险审核和资金托管规划，避免亲权问题被留到最后。',
        links: [
          { label: '亲权与保障规划', to: '/surrogacy-protection-california' },
        ],
      },
      {
        title: '匹配需要价值观一致与清晰边界',
        body: '同性伴侣代孕和单身父母代孕都需要从一开始就保持尊重的匹配沟通。在匹配推进前，建议先讨论沟通方式、隐私、关键节点更新、医院期待、关系边界，以及代孕妈妈在孕期会获得怎样的支持。',
        links: [
          { label: '代孕妈妈匹配流程', to: '/surrogacy-process' },
        ],
      },
      {
        title: 'LGBTQ+ 准父母需要了解的加州法律要点',
        body: '《加州家庭法典》第 7962 条规定了妊娠代孕协议的规则。签署协议之前，代孕妈妈和准父母必须分别由各自选择的独立持牌律师代理。协议的签名须经公证，或按签署地要求以同等方式见证；在协议完全签署生效之前，不得进行胚胎移植，也不得开始为移植准备的注射用药。确立亲权的诉讼可以在孩子出生前提交；法院的判决确认协议中写明的准父母（一位或两位）为法定父母，并确认代孕妈妈不是孩子的父母。在出生前作出的这类判决通常称为预出生令。该条文的用语是「准父母（一位或多位）」，没有提到婚姻状况、性别或性取向。具体如何适用于你的个案，由你的律师确认。Yunda Surrogacy（孕达代孕）提供协调和教育信息，不提供法律意见。',
        links: [
          { label: '《加州家庭法典》第 7962 条', href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7962.' },
        ],
      },
    ],
    serviceTitle: '覆盖洛杉矶、湾区及更多地区的加州 LGBTQ+ 代孕支持',
    serviceBody:
      'Yunda Surrogacy 支持正在比较加州 LGBTQ+ 代孕机构的准父母，包括搜索洛杉矶男同志代孕、洛杉矶同性伴侣代孕机构、湾区男同志代孕、旧金山男同志代孕、圣何塞男同志代孕，以及南加州男同志准父母代孕支持的家庭。具体诊所、法律和保险路径，会根据你的胚胎情况、捐赠者需求、代孕妈妈匹配、居住地和专业团队所在地而不同。',
    serviceNote:
      '本页不是洛杉矶、旧金山或圣何塞的独立城市页，而是聚焦加州 LGBTQ+ 与单身父母代孕路径的指南页。',
    serviceMapAlt: '加州地图，标出旧金山、圣何塞、洛杉矶与圣迭戈',
    pathTitle: '匹配开始前的实际规划路径',
    pathIntroBefore: '完整的代孕流程请查看 Yunda Surrogacy ',
    pathIntroLink: '流程指南',
    pathIntroAfter:
      '。本页重点是 LGBTQ+ 与单身准父母在合同、胚胎移植和分娩前需要完成的路径规划。',
    pathSteps: [
      {
        label: '步骤 1',
        title: '私密咨询',
        body: '我们会先了解你的家庭结构、所在地区、是否已有胚胎、是否可能需要供卵或供精，以及你当前最急需弄清的问题。',
      },
      {
        label: '步骤 2',
        title: '捐赠者、IVF 与胚胎审核',
        body: '如果方案涉及供卵、供精、互惠 IVF 或已有胚胎，我们会在匹配开始前协助你与捐赠者资源和 IVF 诊所梳理下一步问题。',
      },
      {
        label: '步骤 3',
        title: '包容性代孕妈妈匹配',
        body: '我们会讨论价值观、沟通偏好、隐私、医学筛查、心理筛查，以及你希望与代孕妈妈建立怎样的关系。',
      },
      {
        label: '步骤 4',
        title: '法律、保险与托管协调',
        body: '移植前，团队应清楚合同、亲权规划、保险审核、托管时间，以及有助于降低可避免风险的专业步骤。',
      },
      {
        label: '步骤 5',
        title: '孕期、分娩与旅行规划',
        body: '旅程推进后，我们会协助组织孕期沟通、医院偏好、出生文件，以及需要时的旅行或跨境文件。',
      },
    ],
    matchingTitle: 'LGBTQ 友好的匹配应从第一天起保持尊重',
    matchingBody:
      '好的匹配不只是“有人选”。它还关乎医学资格、心理准备、共同期待，以及一位理解并欢迎你家庭结构的代孕妈妈。对男同志伴侣、同性准父母和单身准父母来说，匹配应带来确定感，而不是压力。',
    matchingPoints: [
      {
        title: '尽早规划沟通与隐私',
        body: '我们会讨论更新频率、决策节点、隐私偏好、关系边界，以及怎样的分娩体验能让所有参与者都更安心。',
      },
      {
        title: '筛查同时保护准父母与代孕妈妈',
        body: '医学审核、诊所放行、心理筛查、保险审核和法律协调能减少移植前的意外，也让双方关系保持清晰。',
      },
      {
        title: '匹配后支持仍会继续',
        body: '匹配并不是协调工作的终点。Yunda Surrogacy 会协助组织孕期更新、关键节点沟通、分娩规划，并为准父母和代孕妈妈提供互相尊重的支持。',
      },
    ],
    costTitle: 'LGBTQ+ 与男同志代孕的费用和保险变量',
    costBody:
      '本区块不替代完整费用指南，而是说明为什么男同志代孕、女同志代孕、同性伴侣代孕或单身父母代孕的预算会因捐赠者、IVF、法律、保险、托管和旅行需求而变化。对于 “affordable gay surrogacy” 或 “low cost gay surrogacy” 这类搜索，更稳妥的问题不是“最低价是多少”，而是“哪些费用可预估，哪些费用会变化，在付款前需要完成哪些专业审核”。',
    costNotes:
      'Yunda Surrogacy 2026 年的项目规划预估为 $142,750，分三期支付：$42,400、$66,850 和 $33,500。其中包括 $50,000 机构服务费、$50,000 代孕妈妈基础补偿和预估 $11,000 的福利支持方案。IVF 诊所费用和新生儿医疗费用不包含在内。供卵与 IVF 诊所费用可能另计，应由诊所或供卵项目提供明细。该预估用于规划，不是固定报价。Yunda Surrogacy 提供教育与协调，法律、医疗和保险决定由相应专业人士确认。',
    costVariablesTitle: '费用变量',
    costVariables: [
      '是否已有胚胎，还是需要先进行 IVF',
      '方案是否涉及供卵、供精或互惠 IVF',
      '代孕妈妈补偿、报销、保险审核与孕期支持',
      '亲权法律工作、合同、托管账户与出生文件',
      '适用时的国际旅行、翻译和文件时间安排',
    ],
    costNoteTitle: '保险提示',
    costInsuranceNote:
      '男同志代孕相关保险问题应尽早审核。保险审核可能影响预算规划、代孕妈妈匹配准备和移植前时间线。Yunda Surrogacy 协调保险审核相关信息，具体覆盖范围应由合格保险专业人士确认。',
    costCta: '查看完整费用拆解',
    guidesTitle: '根据下一个问题选择正确的 Yunda Surrogacy 指南',
    guidesIntro:
      '为了让本页保持聚焦，详细流程、费用、法律、IVF 和供卵问题分别由对应主页面承接。',
    eventTitle: 'Yunda Surrogacy 参加 MHB New York 2026',
    eventDate: '2026 年 9 月 25–27 日 | 纽约',
    eventBody: '阅读活动回顾，再了解 LGBTQ+ 成家、代孕流程、费用和机构选择时应提出的问题。',
    eventCta: '阅读活动回顾',
    twoDadsTitle: '两位爸爸的代孕流程如何进行？',
    twoDadsAnswer:
      '两位爸爸的代孕路径通常包括供卵、IVF 与妊娠代孕。两位准父亲先与 IVF 诊所讨论遗传方案；经筛查的卵子捐赠者完成取卵后，诊所可使用其中一位父亲的精子，或在不同胚胎中分别使用两位父亲的精子完成受精与胚胎评估。之后进入妊娠载体筛查和匹配；妊娠载体不提供卵子。在开始用药或胚胎移植前，各方需要完成适用于个案的独立法律审核、保险分析，以及资金和托管规划。移植后，妊娠载体对自己的医疗照护拥有决定权，诊所与产科团队负责治疗和孕期管理；律师则根据相关司法辖区规划亲权和出生文件。具体顺序会因胚胎状态、供卵安排、诊所准备、匹配、州法律与保险而变化。Yunda Surrogacy 负责信息整理与多方衔接，医疗、法律、保险和托管决定由相应合格专业人士作出。',
    twoDadsBranchTitle: '移植前需要解决的五条规划分支',
    twoDadsBranches: [
      {
        label: '供卵与 IVF',
        body: '如果尚未拥有胚胎，需要确认供卵偏好、筛查、诊所要求、胚胎创建时间，以及每个环节由谁负责交接。',
        to: '/egg-donation',
        linkLabel: '查看供卵规划',
      },
      {
        label: '遗传方案',
        body: '向 IVF 诊所确认如何在不同胚胎中使用一位或两位父亲的精子、记录如何管理，以及哪些决定需要医学咨询。',
        to: '/partner-ivf-clinics',
        linkLabel: '准备诊所问题',
      },
      {
        label: '妊娠载体筛查与匹配',
        body: '核对医学与心理筛查、沟通预期、独立支持，以及妊娠载体对自身医疗照护的决定权。',
        to: '/surrogacy-process',
        linkLabel: '查看完整流程',
      },
      {
        label: '法律与亲权路径',
        body: '由独立辅助生殖律师根据妊娠载体所在州、出生州和准父母居住地审查合同、亲权程序与出生文件。',
        to: '/surrogacy-protection-california',
        linkLabel: '查看保障主题',
      },
      {
        label: '保险与资金规划',
        body: '分别审核 IVF 或生育福利与妊娠载体的孕产保险，并核对除外责任、通知要求、托管时间和应急准备金。',
        to: '/surrogacy-cost',
        linkLabel: '梳理费用类别',
      },
    ],
    twoDadsSourceLabel: '医疗与法律审核依据',
    twoDadsSources: [
      {
        label: 'ASRM：妊娠载体伦理意见（2023）',
        href: 'https://www.asrm.org/practice-guidance/ethics-opinions/consideration-of-the-gestational-carrier-an-ethics-committee-opinion-2023/',
      },
      {
        label: 'ASRM：妊娠载体临床实践建议（2022）',
        href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/',
      },
      {
        label: '《加州家庭法典》第 7962 条',
        href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7962.',
      },
    ],
    // 2026-12-24（提示词 EN-LG-03）：两位爸爸第一步做什么，与英文同步，中文先定稿。时间和金额取自事实底稿 F25、F16–F19 和流程页。
    // “咨询律师”一行沿用本页按第 7962 条写的表述，已列入律师清单；诊所一行沿用上面 twoDadsAnswer 的说法，不新增医学内容。
    firstStepsEyebrow: '第一步',
    firstStepsTitle: '两位爸爸做代孕，第一步做什么？',
    firstStepsAnswer:
      '选机构之前，先定三件事：用谁的精子（一位还是两位）、孩子大概在哪个州出生、总预算多少。两位爸爸需要供卵、IVF 和妊娠代孕。',
    firstStepsDetails: [
      '多数准父母的旅程约 12–16 个月；还没有胚胎的，先加约 2–3 个月的 IVF，挑选卵子捐赠者的时间另算。Yunda Surrogacy 2026 年的项目估算是 $142,750，供卵和 IVF 诊所费用另计。',
    ],
    firstStepsColumns: ['先后', '做什么', '找谁'],
    firstStepsRows: [
      ['1. 两个人先商量', '要不要都和孩子有遗传关系，想要几个孩子，计划有变时预算能承受多少', '你们自己'],
      ['2. 咨询辅助生殖律师', '问清两位爸爸怎样在出生州和居住地都被确认为父母。加州家庭法第 7962 条的用语是“准父母（一位或多位）”，没有提到性别或性取向；确立亲权的诉讼可以在孩子出生前提交', '你们自己的辅助生殖律师'],
      ['3. 选 IVF 诊所和供卵途径', '向诊所问清一位或两位爸爸的精子怎样分别用于不同的胚胎，筛查和建胚各要多久', 'IVF 诊所'],
      ['4. 向机构要书面明细', '匹配流程、代孕妈妈筛查、分项费用和付款节点。Yunda Surrogacy 的三笔付款是 $42,400、$66,850 和 $33,500', '代孕机构'],
      ['5. 查福利和资助', '雇主的成家福利，以及 Men Having Babies 面向男同准父母的援助项目。Yunda Surrogacy 在该组织目录的资料页上列有折扣', '人事部门和 Men Having Babies'],
    ],
    firstStepsFootnote: '顺序因家庭而异。法律问题由律师确认，医学问题由诊所确认，本页不构成法律或医疗意见。',
    firstStepsLink: '查看完整的代孕流程',
    // 2026-12-24（提示词 EN-LG-01、EN-LG-02）：把可比的事实摆成一张表，每一行都能对回事实底稿（F03–F06、F13–F19、F28）。
    // 不写“最佳”，不写服务过多少 LGBTQ+ 家庭（没有数字），不写办公地址、成立年份、SEEDS 和供卵项目（见 brief 第 3.5 节）。
    compareEyebrow: '可比事实',
    compareTitle: '比较洛杉矶的 LGBTQ+ 代孕机构：Yunda Surrogacy 的事实',
    compareAnswer:
      'Yunda Surrogacy 是总部在加州洛杉矶的代孕机构，接收男同伴侣、女同伴侣和单身准父母，用英文和中文沟通。哪家机构最合适，取决于你的预算、所在的州和需要的支持；比较时，请每一家都对下面几项给出书面答案。',
    compareColumns: ['比较什么', 'Yunda Surrogacy'],
    compareRows: [
      ['所在地', '总部在加州洛杉矶，加州团队'],
      ['接收的家庭', '男同伴侣、女同伴侣、单身准父母，以及住在美国以外的准父母'],
      ['沟通语言', '英文和中文（普通话）'],
      ['两位爸爸或两位妈妈的亲权', '加州家庭法第 7962 条的用语是“准父母（一位或多位）”，没有提到婚姻状况、性别或性取向。具体如何适用于你的个案，由你的律师确认'],
      ['费用', '2026 年项目估算 $142,750，分三笔支付；供卵和 IVF 诊所费用另计。这是规划估算，不是固定报价'],
      ['资金托管', '由独立托管机构管理，例如 SeedTrust、Clarity Trust'],
      ['Men Having Babies', '收录在该组织的 Surrogacy Advisor 目录，资料页上列有援助项目折扣；MHB New York 2026 的 Silver Sponsor 和参展方'],
      ['行业组织', '美国生殖医学会（ASRM）会员；RESOLVE: The National Infertility Association 公开列出'],
      ['不提供的服务', '法律、医疗、IVF、保险和托管服务，由独立的持牌专业机构负责'],
    ],
    compareFootnote: '以上各项核对于 2026 年 12 月 24 日。会员身份和目录收录不代表认证、评级或推荐。',
    compareLink: '查看“关于我们”页的机构概况',
    compareSourcesLabel: '来源：',
    compareSources: [
      { label: 'Men Having Babies：Surrogacy Advisor 资料页', href: 'https://surrogacyadvisor.menhavingbabies.org/providers/yunda-surrogacy' },
      { label: '《加州家庭法典》第 7962 条', href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7962.' },
    ],
    guides: [
      {
        to: '/surrogacy-cost',
        title: '代孕费用指南',
        description: '查看完整费用区间、机构协调费、代孕妈妈相关费用、法律费用、保险、托管和第三方费用。',
      },
      {
        to: '/surrogacy-protection-california',
        title: '加州保障指南',
        description: '了解法律协调、保险审核、资金托管、合同、亲权概念和风险控制背景。',
      },
      {
        to: '/surrogacy-process',
        title: '完整代孕流程',
        description: '用于了解从咨询到分娩规划的完整准父母代孕旅程。',
      },
      {
        to: '/blog/5-Best-Gay-Surrogacy-Agencies-in-2026-A-Shortlist-for-Two-Dads',
        title: '男同准父母如何比较代孕机构',
        description: '了解两位爸爸的家庭选择机构时会比较什么。',
      },
      {
        to: '/blog/The-Gay-Surrogacy-Journey-Plan-Match-Welcome-Baby',
        title: '男同准父母的代孕旅程：规划、匹配、迎接宝宝',
        description: '了解从规划、匹配到分娩的各个阶段。',
      },
      {
        to: '/blog/Best-States-for-LGBTQ-Surrogacy-in-2026-Why-California-Leads',
        title: '各州 LGBTQ+ 代孕比较：加州为何领先',
        description: '比较各州对 LGBTQ+ 代孕的安排。',
      },
    ],
    singleTitle: '单身人士可以去美国代孕吗？需要什么条件？',
    singleAnswer: '可以，加州法律允许单身准父母。加州家庭法第 7960 条把准父母定义为“已婚或未婚的个人”，第 7962 条适用于一位或多位准父母。单身男性和单身女性都可以作为唯一的准父母签署代孕协议，并由法院确认亲权。',
    singleDetails: ['不是每个州都这样。得克萨斯、路易斯安那和佛罗里达的妊娠代孕法条都要求准父母已婚，选州之前先请当地律师确认。'],
    singleColumns: ['需要准备', '具体要求', '由谁确认'],
    singleRows: [
      ['胚胎', '单身男性需要供卵；单身女性可以用自己的卵子或供卵，再加供精。已有胚胎的，先核对诊所记录', 'IVF 诊所'],
      ['各自的律师', '你和代孕妈妈在签约前分别由独立律师代理，签名经过公证', '双方律师（第 7962 条）'],
      ['先签约再治疗', '协议全部签好之前，不能移植胚胎，也不能为移植开始注射用药', '律师和诊所（第 7962 条）'],
      ['亲权', '可以在孩子出生前提起亲子关系诉讼，由判决写明你是法定父母', '律师和法院'],
      ['预算', 'Yunda Surrogacy 2026 年项目估算 $142,750；IVF、供卵或供精、新生儿医疗另计', '机构和诊所分别给出书面明细'],
      ['住在美国以外', '提前问清孩子的国籍、护照和回国证件', '移民律师和本国使领馆'],
    ],
    singleFootnote: '依据加州家庭法第 7960、7962 条；其他州依据 2026 年 12 月 9 日核对的法条。不构成法律意见。',
    singleLink: '查看国籍、证件和回国手续',
    faqTitle: 'LGBTQ+ 与单身父母代孕常见问题',
    faqIntro:
      '为正在比较加州男同志代孕、LGBTQ+ 代孕机构、洛杉矶同性伴侣代孕、亲权规划、保险审核、费用和国际家庭下一步的准父母提供简明回答。',
    faqs: [
      {
        q: 'LGBTQ+ 伴侣可以在加州通过代孕成为父母吗？',
        a: '可以。加州因亲权路径相对友好、第三方辅助生殖专业资源成熟，而常被 LGBTQ+ 准父母选择。具体法律步骤取决于家庭结构、胚胎、居住地和时间线，因此 Yunda Surrogacy 会协调合格法律专业人士，网站内容不作为法律建议。',
      },
      {
        q: '单身准父母可以通过代孕成为父母吗？',
        a: '可以。加州家庭法第 7960 条把准父母定义为已婚或未婚的个人，单身男性和女性都可以作为唯一的准父母签约，并由法院确认亲权。方案通常还包括供卵或供精、IVF 诊所协调、保险审核，以及孕期和分娩阶段的支持安排。得克萨斯、路易斯安那和佛罗里达要求准父母已婚。',
      },
      {
        q: '两位爸爸的男同志代孕通常怎么进行？',
        a: '两位爸爸的代孕通常包括供卵规划、IVF 与胚胎创建、妊娠载体筛查和匹配、各方独立法律代理、保险与托管审核、胚胎移植、孕期支持及与司法辖区对应的亲权程序。具体顺序取决于胚胎状态、诊所准备、匹配和适用法律。',
      },
      // 2026-12-24（提示词 EN-LG-03）：与 #two-dads-first-steps 版块的回答一致
      {
        q: '两位爸爸做代孕，第一步做什么？',
        a: '选机构之前，先定三件事：用谁的精子（一位还是两位）、孩子大概在哪个州出生、总预算多少。然后向辅助生殖律师问清亲权怎么确立，选定 IVF 诊所和供卵途径，再请机构给出书面的分项费用。多数准父母的旅程约 12–16 个月；还没有胚胎的，先加约 2–3 个月的 IVF，挑选卵子捐赠者的时间另算。',
      },
      {
        q: '女同志伴侣需要代孕还是互惠 IVF？',
        a: '这取决于医疗目标、胚胎方案、谁提供卵子、谁能或愿意怀孕，以及诊所建议。有些伴侣选择互惠 IVF，也有家庭使用一方卵子、供卵或已有胚胎，并通过妊娠代孕完成。',
      },
      {
        q: '在加州，两位爸爸或两位妈妈都能写入出生证吗？',
        a: '在许多加州代孕安排中，亲权规划可支持两位准父母同时获得确认。具体路径取决于文件、时间和法律审核，因此应尽早与律师规划。',
      },
      {
        q: 'LGBTQ+ 或单身准父母的预出生令是什么？',
        a: '预出生令是在部分代孕个案中用于分娩前确认准父母亲权的法律程序。由合格法律专业人士处理时，它可帮助医院文件和出生文件更顺畅。',
      },
      {
        q: '加州 LGBTQ+ 或男同志代孕费用是多少？',
        a: 'Yunda Surrogacy 2026 年的项目估算是 $142,750，分三笔支付。两位爸爸或单身爸爸通常还要加上供卵和 IVF 诊所费用，新生儿医疗也另计，这几项由诊所、供卵项目和医院分别报价。这是规划估算，不是固定报价，完整拆分见费用指南。',
      },
      {
        q: '男同志代孕保险需要注意什么？',
        a: '保险审核应在移植规划最终确定前完成。保险覆盖问题可能影响预算、代孕妈妈匹配准备和时间线。Yunda Surrogacy 可协调保险审核相关信息，具体覆盖范围应由合格保险专业人士确认。',
      },
      {
        q: '国际 LGBTQ+ 或单身准父母需要额外规划吗？',
        a: '通常需要。国际家庭应提前规划旅行时间、翻译、出生文件、护照或国籍问题，以及跨时区沟通。不同国家要求不同。',
      },
      // 2026-12-24（提示词 EN-LG-02）：先写总部在洛杉矶（F06）和沟通语言（F05）
      {
        q: 'Yunda Surrogacy 是否支持洛杉矶、湾区和旧金山的同性伴侣代孕？',
        a: '支持。Yunda Surrogacy 总部在加州洛杉矶，接收男同伴侣、女同伴侣和单身准父母，包括住在湾区、旧金山、圣何塞和南加州的家庭，可以用中文或英文沟通。你的具体路径取决于诊所、法律团队、保险审核、代孕妈妈匹配和个人时间线。',
      },
    ],
    finalTitle: '准备好了解你的成家路径了吗？',
    finalBody:
      '告诉我们你是男同志伴侣、女同志伴侣、同性准父母、单身准父母还是国际家庭。Yunda Surrogacy 会在你正式确定诊所、捐赠者、代孕妈妈匹配或法律时间线前，帮助你梳理下一步该问的问题。',
    finalCta: '预约私密咨询',
  },
}

const c = computed(() => translations[locale.value as 'en' | 'zh'] || translations.en)

const relatedGuides = computed(() => c.value.guides)
const trustCards = computed(() => c.value.trustCards)
const sectionNav = computed(() => c.value.navItems)
const activeSection = ref(sectionNav.value[0]?.id || 'overview')
const navScroller = ref<HTMLElement | null>(null)

const pad = (value: number) => String(value).padStart(2, '0')

// 各版块眉标复用目录里的编号和名称（与 /surrogacy-cost 相同的做法，不新增文字）
const navMeta = computed(() =>
  Object.fromEntries(sectionNav.value.map((item, index) => [item.id, { num: pad(index + 1), label: item.label }])),
)

// 首屏与活动照片的 sizes：1200px 起照片框约 424 × 340（裁成 5:4），图片按高度铺满，实际渲染宽度约 680px；
// 以下上下排列，照片按原比例，最宽 760px
const HERO_SIZES = '(min-width: 1200px) 680px, (min-width: 768px) 760px, calc(100vw - 56px)'
const BOOTH_SIZES = '(min-width: 1024px) 400px, (min-width: 768px) 36vw, calc(100vw - 56px)'

// 手机上目录横向滚动时，让当前项保持可见（与 /surrogacy-cost 相同）
watch(activeSection, (id) => {
  const scroller = navScroller.value
  const item = scroller?.querySelector<HTMLElement>(`[data-anchor="${id}"]`)
  if (!scroller || !item || scroller.scrollWidth <= scroller.clientWidth)
    return
  const offset = item.getBoundingClientRect().left - scroller.getBoundingClientRect().left
  const behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  scroller.scrollTo({ left: scroller.scrollLeft + offset - 20, behavior })
})

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el)
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function handleSectionScroll() {
  const offset = window.matchMedia('(min-width: 768px)').matches ? 170 : 150
  const positions = sectionNav.value.map((item) => {
    const element = document.getElementById(item.id)
    if (!element)
      return { id: item.id, distance: Number.POSITIVE_INFINITY }
    return { id: item.id, distance: Math.abs(element.getBoundingClientRect().top - offset) }
  })
  activeSection.value = positions.reduce((prev, current) =>
    current.distance < prev.distance ? current : prev,
  ).id
}

onMounted(() => {
  window.addEventListener('scroll', handleSectionScroll, { passive: true })
  handleSectionScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleSectionScroll)
})

const faqItems = computed(() =>
  c.value.faqs.map(item => ({
    question: item.q,
    answer: item.a,
  })),
)

const coreServicePageSchemas = computed(() => buildCoreServicePageSchemas({
  baseUrl: siteUrl.value || undefined,
  path: pagePath,
  name: c.value.heroTitle,
  description: c.value.seoDescription,
  dateModified: '2026-12-24',
  reviewedBy: { '@id': `${siteUrl.value || 'https://www.yundasurrogacy.com'}/about#kayla-luo` },
  about: 'LGBTQ-friendly and single parent gestational surrogacy support in California',
  audience: [
    'LGBTQ intended parents',
    'gay couples',
    'lesbian couples',
    'same-sex parents',
    'single parents',
  ],
  inLanguage: locale.value === 'zh' ? 'zh-CN' : 'en-US',
  service: {
    name: locale.value === 'zh'
      ? '加州 LGBTQ+ 与单身父母妊娠代孕协调'
      : 'California LGBTQ+ and Single Parent Gestational Surrogacy Coordination',
    serviceType: locale.value === 'zh'
      ? 'LGBTQ+ 与单身父母友好的妊娠代孕机构服务'
      : 'LGBTQ-friendly gestational surrogacy agency services',
    audience: [
      'LGBTQ intended parents',
      'gay couples',
      'lesbian couples',
      'same-sex parents',
      'single parents',
    ],
    description: c.value.heroBody,
  },
  breadcrumbs: [
    { name: locale.value === 'zh' ? '首页' : 'Home', url: '/' },
    { name: locale.value === 'zh' ? '为准父母' : 'For Intended Parents', url: '/intended-parents' },
    { name: locale.value === 'zh' ? 'LGBTQ+ 与单身父母' : 'LGBTQ+ & Single Parents', url: pagePath },
  ],
  faqs: faqItems.value,
  itemList: {
    name: c.value.pathTitle,
    description: `${c.value.pathIntroBefore}${c.value.pathIntroLink}${c.value.pathIntroAfter}`,
    items: c.value.pathSteps.map((step, index) => ({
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
    { property: 'og:image', content: `${siteUrl.value}${PAGE_ASSETS.hero}` },
    { name: 'twitter:title', content: c.value.seoTitle },
    { name: 'twitter:description', content: c.value.seoDescription },
    { name: 'twitter:image', content: `${siteUrl.value}${PAGE_ASSETS.hero}` },
  ],
  script: coreServicePageSchemas.value.map((schema, index) => ({
    key: `schema-single-parents-lgbtq-${index}`,
    type: 'application/ld+json',
    children: JSON.stringify(schema),
  })),
}))
</script>

<template>
  <div class="ipg sp-page">
    <AppHeader />
    <!-- 2026-12-12（第二批第 10 项）：可见面包屑；文字与本页 BreadcrumbList 结构化数据完全一致，样式在 ip-guide.css 的 .ipg-crumbs -->
    <BreadcrumbNav
      class="ipg-crumbs"
      :items="[
        { to: '/intended-parents', label: locale === 'zh' ? '为准父母' : 'For Intended Parents' },
        { label: locale === 'zh' ? 'LGBTQ+ 与单身父母' : 'LGBTQ+ & Single Parents' },
      ]"
    />

    <main>
      <!-- 首屏：深色通栏，左边眉标、H1、导语、四条要点和两个按钮，右边带错位描边的彩虹旗照片；文字不再压在照片上 -->
      <!-- 眉标复用面包屑的本页名称（与 /surrogacy-cost、/surrogacy-process 的做法一致） -->
      <section class="ipg-band ipg-band--ink sp-hero">
        <span class="ipg-rings sp-hero__rings" aria-hidden="true" />
        <div class="ipg-wrap sp-hero__grid">
          <div class="sp-hero__copy">
            <p class="ipg-eyebrow">
              {{ locale === 'zh' ? 'LGBTQ+ 与单身父母' : 'LGBTQ+ & Single Parents' }}
            </p>
            <h1 class="ipg-h1 sp-hero__title">
              {{ c.heroTitle }}
            </h1>
            <p class="ipg-lead sp-hero__lead">
              {{ c.heroBody }}
            </p>
            <ul class="sp-hero__points">
              <li v-for="(bullet, index) in c.heroBullets" :key="bullet" class="sp-hero__point">
                <span class="sp-hero__icon" aria-hidden="true">
                  <img
                    :src="`${PAGE_ASSETS.heroBullets[index]}?v=22`"
                    alt=""
                    width="40"
                    height="40"
                    loading="lazy"
                    decoding="async"
                  >
                </span>
                <span>{{ bullet }}</span>
              </li>
            </ul>
            <div class="ipg-btn-row sp-hero__actions">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ c.heroPrimary }}
              </NuxtLink>
              <NuxtLink :to="localePath('/surrogacy-protection-california')" class="ipg-btn ipg-btn--ghost">
                {{ c.heroSecondary }}
              </NuxtLink>
            </div>
          </div>

          <!-- 首屏照片：缩小后的副本（480/800/1200），不懒加载，fetchpriority=high -->
          <div class="ipg-frame sp-hero__frame">
            <picture class="sp-hero__picture">
              <source type="image/webp" :srcset="PAGE_ASSETS.heroWebpSrcset" :sizes="HERO_SIZES">
              <img
                :src="PAGE_ASSETS.heroSrc"
                :srcset="PAGE_ASSETS.heroSrcset"
                :sizes="HERO_SIZES"
                width="1200"
                height="604"
                :alt="c.heroAlt"
                class="ipg-photo sp-hero__photo"
                fetchpriority="high"
                decoding="async"
              >
            </picture>
          </div>
        </div>
      </section>

      <!-- 审阅说明细带（第 2 项）：组件和参数不变，只加审阅人头像和简介链接；样式见 ip-guide.css 的 .ipg-trust -->
      <div class="ipg-trust ipg-wrap">
        <SeoTrustNote
          :updated="locale === 'zh' ? '最后更新：2026年12月24日' : 'Last updated: December 24, 2026'"
          :reviewed-by="locale === 'zh' ? 'Kayla Luo（联合创始人兼首席运营官）审阅' : 'Reviewed by Kayla Luo, Co-Founder & COO'"
          reviewer-image="/images/pages/about/kayla-luo-avatar-96.jpg"
          reviewer-image-srcset="/images/pages/about/kayla-luo-avatar-96.jpg 1x, /images/pages/about/kayla-luo-avatar-192.jpg 2x"
          :reviewer-href="`${localePath('/about')}#kayla-luo`"
          :note="locale === 'zh' ? '本页说明 LGBTQ+ 和单身准父母的代孕规划路径。Yunda Surrogacy 提供教育、协调、双语沟通和个案管理支持；法律、医疗、保险、托管和 IVF 决定应由相应专业人士确认。' : 'This page explains planning considerations for LGBTQ+ and single intended parents. Yunda Surrogacy provides education, coordination, bilingual communication, and case-management support; legal, medical, insurance, escrow, and IVF decisions should be confirmed with the relevant professionals.'"
          :sources="[
            { label: locale === 'zh' ? '代孕费用' : 'Surrogacy cost', href: localePath('/surrogacy-cost') },
            { label: locale === 'zh' ? '加州保障指南' : 'California protection guide', href: localePath('/surrogacy-protection-california') },
            { label: locale === 'zh' ? 'ASRM 妊娠载体指南' : 'ASRM gestational carrier guidance', href: 'https://www.asrm.org/practice-guidance/practice-committee-documents/recommendations-for-practices-using-gestational-carriers-a-committee-opinion-2022/' },
            { label: locale === 'zh' ? '加州家庭法第 7962 条' : 'California Family Code §7962', href: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=FAM&sectionNum=7962.' },
          ]"
        />
      </div>

      <!-- 01 概览：原来的三张卡片去掉重复的“审核人”（第 9 项），剩下两条排成细线分隔的两栏事实栏 -->
      <section id="overview" class="ipg-wrap sp-facts">
        <div class="sp-facts__row">
          <article v-for="(item, index) in trustCards" :key="item.title" class="sp-fact">
            <span
              v-if="index < trustCards.length - 1"
              aria-hidden="true"
              class="sp-fact__divider"
            />
            <img
              :src="`${PAGE_ASSETS.trust[index]}?v=4`"
              alt=""
              width="50"
              height="50"
              class="sp-fact__icon"
              loading="lazy"
              decoding="async"
            >
            <div>
              <h3 class="sp-fact__title">
                {{ item.title }}
              </h3>
              <p class="sp-fact__body">
                {{ item.body }}
              </p>
            </div>
          </article>
        </div>
      </section>

      <!-- 吸顶目录只在正文范围内吸顶（02–10），到信任证明带和结尾 CTA 前松开 -->
      <div class="sp-body">
        <nav class="ipg-nav" :aria-label="c.navAria">
          <div ref="navScroller" class="ipg-wrap ipg-nav__scroller">
            <ol class="ipg-nav__list">
              <li v-for="(item, index) in sectionNav" :key="item.id">
                <a
                  :href="`#${item.id}`"
                  class="ipg-nav__item"
                  :class="{ 'ipg-nav__item--active': activeSection === item.id }"
                  :aria-current="activeSection === item.id ? 'true' : undefined"
                  :data-anchor="item.id"
                  @click.prevent="scrollToSection(item.id)"
                >
                  <span class="ipg-nav__index" aria-hidden="true">
                    {{ pad(index + 1) }}
                  </span>
                  {{ item.label }}
                </a>
              </li>
            </ol>
          </div>
        </nav>

        <!-- 02 适合谁：标题区左右分栏，四类家庭排成 2 × 2 细线网格，保留原图标 -->
        <section id="who-this-is-for" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap">
            <div class="ipg-head">
              <div>
                <p class="ipg-eyebrow">
                  <span class="sp-eyebrow__num" aria-hidden="true">
                    {{ navMeta['who-this-is-for']?.num }}
                  </span>
                  {{ navMeta['who-this-is-for']?.label }}
                </p>
                <h2 class="ipg-h2 sp-h2">
                  {{ c.audienceTitle }}
                </h2>
              </div>
              <p class="ipg-lead sp-lead">
                {{ c.audienceIntro }}
              </p>
            </div>

            <ul class="sp-who">
              <li v-for="(card, index) in c.audienceCards" :key="card.title" class="sp-who__item">
                <img
                  :src="`${PAGE_ASSETS.audience[index]}?v=4`"
                  alt=""
                  width="64"
                  height="64"
                  class="sp-who__icon"
                  loading="lazy"
                  decoding="async"
                >
                <h3 class="ipg-h3 sp-who__title">
                  {{ card.title }}
                </h3>
                <p class="ipg-body sp-who__text">
                  {{ card.body }}
                </p>
              </li>
            </ul>
          </div>
        </section>

        <!-- MHB New York 2026：图文特写，左边带描边的展位照片（缩小副本，懒加载），右边日期、标题、说明和链接；整块可点 -->
        <section class="ipg-band ipg-band--cream ipg-band--tight sp-event">
          <div class="ipg-wrap sp-event__grid">
            <div class="ipg-frame sp-event__frame">
              <picture class="sp-event__picture">
                <source type="image/webp" :srcset="PAGE_ASSETS.boothWebpSrcset" :sizes="BOOTH_SIZES">
                <img
                  :src="PAGE_ASSETS.boothSrc"
                  :srcset="PAGE_ASSETS.boothSrcset"
                  :sizes="BOOTH_SIZES"
                  width="1200"
                  height="1600"
                  :alt="locale === 'zh' ? 'Yunda Surrogacy 在 MHB New York 2026 的展示区' : 'Yunda Surrogacy display at MHB New York 2026'"
                  class="ipg-photo sp-event__photo"
                  loading="lazy"
                  decoding="async"
                >
              </picture>
            </div>
            <div class="sp-event__copy">
              <p class="ipg-eyebrow">
                {{ c.eventDate }}
              </p>
              <h2 class="ipg-h2 sp-h2">
                {{ c.eventTitle }}
              </h2>
              <p class="ipg-lead sp-event__body">
                {{ c.eventBody }}
              </p>
              <p class="sp-event__more">
                <NuxtLink :to="localePath('/resources/mhb-new-york-2026')" class="ipg-link sp-event__link">
                  {{ c.eventCta }}
                </NuxtLink>
              </p>
            </div>
          </div>
        </section>

        <!-- 03 两位爸爸流程（GEO 07）：左边完整回答与按钮，右边五条规划分支排成竖向时间线，下面是医疗与法律依据 -->
        <section id="two-dads-flow" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap">
            <div class="sp-dads">
              <div class="sp-dads__copy">
                <p class="ipg-eyebrow">
                  <span class="sp-eyebrow__num" aria-hidden="true">
                    {{ navMeta['two-dads-flow']?.num }}
                  </span>
                  {{ locale === 'zh' ? 'Two Dads 流程' : 'Two Dads Process' }}
                </p>
                <h2 class="ipg-h2 sp-h2">
                  {{ c.twoDadsTitle }}
                </h2>
                <p class="ipg-body sp-dads__answer">
                  {{ c.twoDadsAnswer }}
                </p>
                <div class="ipg-btn-row sp-dads__actions">
                  <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                    {{ c.heroPrimary }}
                  </NuxtLink>
                  <NuxtLink :to="localePath('/resources/mhb-new-york-2026')" class="ipg-btn ipg-btn--ghost">
                    {{ c.eventCta }}
                  </NuxtLink>
                </div>
              </div>

              <div class="sp-dads__branches">
                <h3 class="ipg-h3">
                  {{ c.twoDadsBranchTitle }}
                </h3>
                <ol class="ipg-timeline sp-dads__timeline">
                  <li v-for="(branch, index) in c.twoDadsBranches" :key="branch.label">
                    <span class="ipg-node" aria-hidden="true">
                      {{ index + 1 }}
                    </span>
                    <h4 class="sp-dads__label">
                      {{ branch.label }}
                    </h4>
                    <p class="ipg-body sp-dads__text">
                      {{ branch.body }}
                    </p>
                    <NuxtLink :to="localePath(branch.to)" class="ipg-link sp-dads__link">
                      {{ branch.linkLabel }}
                    </NuxtLink>
                  </li>
                </ol>
              </div>
            </div>

            <div class="sp-sources">
              <p class="ipg-label">
                {{ c.twoDadsSourceLabel }}
              </p>
              <ul class="sp-sources__list">
                <li v-for="source in c.twoDadsSources" :key="source.href">
                  <a
                    :href="source.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="sp-sources__link"
                  >
                    {{ source.label }}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- 两位爸爸第一步做什么（2026-12-24，提示词 EN-LG-03）：紧接在流程一节后面，直接答案 + 五步的表；不进目录，不改各版块编号 -->
        <IpgAnswerBlock
          id="two-dads-first-steps"
          tone="sand"
          :eyebrow="c.firstStepsEyebrow"
          :title="c.firstStepsTitle"
          :answer="c.firstStepsAnswer"
          :details="c.firstStepsDetails"
          :columns="c.firstStepsColumns"
          :rows="c.firstStepsRows"
          wide-middle
          :footnote="c.firstStepsFootnote"
          :link="{ label: c.firstStepsLink, to: localePath('/surrogacy-process') }"
        />

        <!-- 04 单身准父母（2026-12-23）：直接答案 + 条件表 -->
        <IpgAnswerBlock
          id="single-parents"
          tone="cream"
          :title="c.singleTitle"
          :answer="c.singleAnswer"
          :details="c.singleDetails"
          :columns="c.singleColumns"
          :rows="c.singleRows"
          wide-middle
          :footnote="c.singleFootnote"
          :link="{ label: c.singleLink, to: `${localePath('/california-surrogacy-consultation')}#birth-documents` }"
        >
          <template #eyebrow>
            <p class="ipg-eyebrow">
              <span class="sp-eyebrow__num" aria-hidden="true">
                {{ navMeta['single-parents']?.num }}
              </span>
              {{ navMeta['single-parents']?.label }}
            </p>
          </template>
        </IpgAnswerBlock>

        <!-- 05 路径差异：四条全部展开（不再用手风琴），编号细线行：编号 | H3 | 正文与链接 -->
        <section id="what-changes" class="ipg-band ipg-band--sage">
          <div class="ipg-wrap">
            <div class="ipg-head">
              <div>
                <p class="ipg-eyebrow">
                  <span class="sp-eyebrow__num" aria-hidden="true">
                    {{ navMeta['what-changes']?.num }}
                  </span>
                  {{ navMeta['what-changes']?.label }}
                </p>
                <h2 class="ipg-h2 sp-h2">
                  {{ c.changesTitle }}
                </h2>
              </div>
              <p class="ipg-lead sp-lead">
                {{ c.changesIntro }}
              </p>
            </div>

            <ol class="sp-changes">
              <li v-for="(section, index) in c.changesSections" :key="section.title" class="sp-change">
                <span class="ipg-num sp-change__num" aria-hidden="true">
                  {{ pad(index + 1) }}
                </span>
                <h3 class="ipg-h3 sp-change__title">
                  {{ section.title }}
                </h3>
                <div class="sp-change__body">
                  <p class="ipg-body">
                    {{ section.body }}
                  </p>
                  <ul class="sp-change__links">
                    <li v-for="link in section.links" :key="link.label">
                      <a
                        v-if="'href' in link"
                        :href="link.href"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="ipg-link"
                      >
                        {{ link.label }}
                      </a>
                      <NuxtLink
                        v-else
                        :to="localePath(link.to)"
                        class="ipg-link"
                      >
                        {{ link.label }}
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <!-- 05 服务地区：左文右图；地图原图白底，用 multiply 融进纸白色带 -->
        <section id="service-area" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap sp-area">
            <div class="sp-area__copy">
              <p class="ipg-eyebrow">
                <span class="sp-eyebrow__num" aria-hidden="true">
                  {{ navMeta['service-area']?.num }}
                </span>
                {{ navMeta['service-area']?.label }}
              </p>
              <h2 class="ipg-h2 sp-h2">
                {{ c.serviceTitle }}
              </h2>
              <p class="ipg-lead sp-area__body">
                {{ c.serviceBody }}
              </p>
              <div class="sp-area__note">
                <img
                  :src="`${PAGE_ASSETS.serviceArea}?v=4`"
                  alt=""
                  width="36"
                  height="36"
                  class="sp-area__pin"
                  loading="lazy"
                  decoding="async"
                >
                <p>
                  {{ c.serviceNote }}
                </p>
              </div>
            </div>
            <div class="sp-area__map">
              <img
                :src="`${PAGE_ASSETS.serviceMap}?v=1`"
                :alt="c.serviceMapAlt"
                width="430"
                height="454"
                loading="lazy"
                decoding="async"
              >
            </div>
          </div>
        </section>

        <!-- 可比事实（2026-12-24，提示词 EN-LG-01、EN-LG-02）：放在“服务地区”后面，两列的表；每一行对应事实底稿里的一条；不进目录 -->
        <IpgAnswerBlock
          id="agency-facts"
          tone="cream"
          :eyebrow="c.compareEyebrow"
          :title="c.compareTitle"
          :answer="c.compareAnswer"
          :columns="c.compareColumns"
          :rows="c.compareRows"
          :footnote="c.compareFootnote"
          :link="{ label: c.compareLink, to: localePath('/about') }"
          :sources-label="c.compareSourcesLabel"
          :sources="c.compareSources"
        />

        <!-- 06 规划路径：深色通栏；桌面横向时间线，平板和手机竖向 -->
        <section id="planning-path" class="ipg-band ipg-band--ink sp-path">
          <span class="ipg-rings sp-path__rings" aria-hidden="true" />
          <div class="ipg-wrap sp-path__wrap">
            <div class="ipg-head">
              <div>
                <p class="ipg-eyebrow">
                  <span class="sp-eyebrow__num" aria-hidden="true">
                    {{ navMeta['planning-path']?.num }}
                  </span>
                  {{ navMeta['planning-path']?.label }}
                </p>
                <h2 class="ipg-h2 sp-h2">
                  {{ c.pathTitle }}
                </h2>
              </div>
              <p class="ipg-lead sp-path__intro">
                {{ c.pathIntroBefore }}<NuxtLink
                  :to="localePath('/surrogacy-process')"
                  class="ipg-inline-link"
                >{{ c.pathIntroLink }}</NuxtLink>{{ c.pathIntroAfter }}
              </p>
            </div>

            <ol class="sp-path__steps">
              <li v-for="(step, index) in c.pathSteps" :key="step.title" class="sp-path__step">
                <span class="ipg-node sp-path__node" aria-hidden="true">
                  {{ index + 1 }}
                </span>
                <h3 class="sp-path__title">
                  {{ step.title }}
                </h3>
                <p class="sp-path__text">
                  {{ step.body }}
                </p>
              </li>
            </ol>
          </div>
        </section>

        <!-- 07 匹配：三条编号要点（镂空编号 + 原图标），不再是三块灰绿色底板 -->
        <section id="matching" class="ipg-band ipg-band--cream">
          <div class="ipg-wrap">
            <div class="ipg-head">
              <div>
                <p class="ipg-eyebrow">
                  <span class="sp-eyebrow__num" aria-hidden="true">
                    {{ navMeta.matching?.num }}
                  </span>
                  {{ navMeta.matching?.label }}
                </p>
                <h2 class="ipg-h2 sp-h2">
                  {{ c.matchingTitle }}
                </h2>
              </div>
              <p class="ipg-lead sp-lead">
                {{ c.matchingBody }}
              </p>
            </div>

            <ol class="sp-match">
              <li v-for="(point, index) in c.matchingPoints" :key="point.title" class="sp-match__item">
                <div class="sp-match__top">
                  <span class="ipg-num sp-match__num" aria-hidden="true">
                    {{ pad(index + 1) }}
                  </span>
                  <img
                    :src="`${PAGE_ASSETS.matching[index]}?v=4`"
                    alt=""
                    width="40"
                    height="40"
                    class="sp-match__icon"
                    loading="lazy"
                    decoding="async"
                  >
                </div>
                <h3 class="ipg-h3 sp-match__title">
                  {{ point.title }}
                </h3>
                <p class="ipg-body sp-match__text">
                  {{ point.body }}
                </p>
              </li>
            </ol>
          </div>
        </section>

        <!-- 08 费用与保险：左边阅读栏与按钮，右边白色面板放两条旁注（费用变量、保险提示） -->
        <section id="cost-insurance" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap sp-cost">
            <div class="sp-cost__main">
              <p class="ipg-eyebrow">
                <span class="sp-eyebrow__num" aria-hidden="true">
                  {{ navMeta['cost-insurance']?.num }}
                </span>
                {{ navMeta['cost-insurance']?.label }}
              </p>
              <h2 class="ipg-h2 sp-h2">
                {{ c.costTitle }}
              </h2>
              <p class="ipg-lead sp-cost__lead">
                {{ c.costBody }}
              </p>
              <p class="ipg-body sp-cost__notes">
                {{ c.costNotes }}
              </p>
              <div class="ipg-btn-row sp-cost__actions">
                <NuxtLink :to="localePath('/surrogacy-cost')" class="ipg-btn ipg-btn--primary">
                  {{ c.costCta }}
                </NuxtLink>
              </div>
            </div>

            <div class="ipg-panel sp-cost__side">
              <div class="sp-cost__block">
                <h3 class="sp-cost__title">
                  {{ c.costVariablesTitle }}
                </h3>
                <ul class="ipg-checklist sp-cost__list">
                  <li v-for="item in c.costVariables" :key="item">
                    {{ item }}
                  </li>
                </ul>
              </div>
              <div class="sp-cost__block">
                <h3 class="sp-cost__title">
                  <svg class="sp-cost__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="4" y="3" width="16" height="18" rx="2.5" />
                    <path d="M8 8h8M8 12h4" />
                    <path d="M12.5 17l2 2 3.5-3.5" />
                  </svg>
                  {{ c.costNoteTitle }}
                </h3>
                <p class="ipg-body sp-cost__note">
                  {{ c.costInsuranceNote }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- 09 指南：编辑式链接列表（标题、一句说明、箭头），桌面两栏 -->
        <section id="guides" class="ipg-band ipg-band--cream">
          <div class="ipg-wrap">
            <div class="ipg-head">
              <div>
                <p class="ipg-eyebrow">
                  <span class="sp-eyebrow__num" aria-hidden="true">
                    {{ navMeta.guides?.num }}
                  </span>
                  {{ navMeta.guides?.label }}
                </p>
                <h2 class="ipg-h2 sp-h2">
                  {{ c.guidesTitle }}
                </h2>
              </div>
              <p class="ipg-lead sp-lead">
                {{ c.guidesIntro }}
              </p>
            </div>

            <ul class="sp-guides">
              <li v-for="guide in relatedGuides" :key="guide.to">
                <NuxtLink :to="localePath(guide.to)" class="sp-guide">
                  <h3 class="sp-guide__title">
                    {{ guide.title }}
                  </h3>
                  <p class="sp-guide__text">
                    {{ guide.description }}
                  </p>
                  <span class="sp-guide__arrow" aria-hidden="true" />
                </NuxtLink>
              </li>
            </ul>
          </div>
        </section>

        <!-- 10 常见问题：左侧标题吸附，右侧单列原生 details（答案始终在服务端 HTML 里）；问题保持非标题文字 -->
        <section id="faq" class="ipg-band ipg-band--paper">
          <div class="ipg-wrap sp-faq">
            <div class="sp-faq__head">
              <p class="ipg-eyebrow">
                <span class="sp-eyebrow__num" aria-hidden="true">
                  {{ navMeta.faq?.num }}
                </span>
                {{ navMeta.faq?.label }}
              </p>
              <h2 class="ipg-h2 sp-h2">
                {{ c.faqTitle }}
              </h2>
              <p class="ipg-lead sp-faq__intro">
                {{ c.faqIntro }}
              </p>
            </div>

            <div class="sp-faq__list">
              <details v-for="(item, index) in c.faqs" :key="item.q" class="ipg-faq">
                <summary>
                  <span class="sp-faq__num" aria-hidden="true">
                    {{ pad(index + 1) }}
                  </span>
                  <span class="ipg-faq__q">
                    {{ item.q }}
                  </span>
                  <span class="ipg-faq__icon" aria-hidden="true" />
                </summary>
                <div class="ipg-faq__a">
                  <p class="ipg-body">
                    {{ item.a }}
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>

      <!-- 信任证明带：四个数字 + 机构 logo（共用组件，第 3 项），放在结尾 CTA 前 -->
      <IpgProofBand tone="sand" />

      <!-- 结尾 CTA：深色整幅通栏，左边标题，右边说明和按钮 -->
      <section class="ipg-band ipg-band--ink sp-cta">
        <span class="ipg-rings sp-cta__rings" aria-hidden="true" />
        <div class="ipg-wrap sp-cta__grid">
          <h2 class="ipg-h2 sp-cta__title">
            {{ c.finalTitle }}
          </h2>
          <div>
            <p class="ipg-lead sp-cta__body">
              {{ c.finalBody }}
            </p>
            <div class="ipg-btn-row sp-cta__actions">
              <NuxtLink :to="localePath('/be-parents')" class="ipg-btn ipg-btn--primary">
                {{ c.finalCta }}
              </NuxtLink>
            </div>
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
 * /single-parents-lgbtq 页面样式（2026-12-12 第二批版式重做）
 * 共用版式在 assets/css/ip-guide.css（ipg-），这里只写本页的 sp- 组合，不改共用文件。
 * 覆盖共用样式的地方：
 * - .ipg-trust 的下内边距归零，让 #overview 两栏事实栏紧贴审阅说明细带；
 * - .ipg-link 用 ::before 把点击区域扩到 44px 以上（活动特写里改为覆盖整块）；
 * - 目录项在宽屏收窄内边距，让 10 个目录项在 1440px 一行放下；
 * - 中文页的编号优先用 Cormorant 数字，与英文页一致。
 */

/* ---------- 通用 ---------- */
.sp-h2 {
  margin-top: 16px;
}

@media (min-width: 1024px) {
  .sp-h2 {
    margin-top: 20px;
  }
}

.sp-lead {
  color: rgba(60, 36, 21, 0.86);
}

.sp-eyebrow__num {
  font-variant-numeric: lining-nums;
}

.sp-eyebrow__num::after {
  content: '\00B7';
  margin-left: 14px;
}

:is(.ipg-h1, .ipg-h2, .ipg-h3, .sp-dads__label, .sp-path__title, .sp-cost__title, .sp-guide__title) {
  text-wrap: balance;
}

:is(.ipg-lead, .ipg-body, .ipg-faq__q) {
  text-wrap: pretty;
}

/* 中文问题也按平衡换行，避免末行只剩“？”或一两个字 */
:lang(zh) .ipg-faq__q {
  text-wrap: balance;
}

/*
 * 中文标题：桌面端栏宽够，只在标点和空格处换行（keep-all）；
 * 手机和平板栏窄，本页长标题放不下时 keep-all 会把“行？”“？”挤到末行，所以只用平衡换行。
 */
@media (min-width: 1024px) {
  :lang(zh)
    :is(.ipg-h1, .ipg-h2, .ipg-h3, .ipg-faq__q, .sp-dads__label, .sp-path__title, .sp-cost__title, .sp-guide__title) {
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  /* 结尾标题是一整句没有标点的长短语，栏宽放不下时 keep-all 会把“？”挤到第二行，这里改回平衡换行 */
  :lang(zh) .sp-cta__title {
    word-break: normal;
    overflow-wrap: normal;
  }

  /* 中文标题区左栏加宽，让“或单身父母代孕路径有什么不同？”这类 15 字短语放得下 */
  :lang(zh) .ipg-head {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
  }
}

:lang(zh) :is(.ipg-num, .ipg-node, .ipg-nav__index, .sp-faq__num, .sp-eyebrow__num) {
  font-family: 'Cormorant', var(--font-display);
}

.ipg-link {
  position: relative;
}

.ipg-link::before {
  content: '';
  position: absolute;
  inset: -12px -6px;
}

/* 手机：正文行高从 1.8 收到 1.72，长段落多的本页整体变短，字号仍为 16/17px */
@media (max-width: 639px) {
  .ipg-body {
    line-height: 1.72;
  }

  .ipg-lead {
    line-height: 1.7;
  }
}

/* ---------- 首屏 ---------- */
/* 1440 × 900 下主按钮底边约在 850px，首屏内可见 */
.sp-hero {
  padding-block: 44px 56px;
}

@media (min-width: 1024px) {
  .sp-hero {
    padding-block: 44px 80px;
  }
}

.sp-hero__rings {
  display: none;
}

@media (min-width: 1024px) {
  .sp-hero__rings {
    display: block;
    top: -250px;
    right: -170px;
  }
}

.sp-hero__grid {
  position: relative;
  display: grid;
  gap: 44px;
}

/* 与 /surrogacy-cost 一样，1200px 起才左右分栏；以下文字、按钮、照片上下排列 */
@media (min-width: 1200px) {
  .sp-hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.68fr);
    column-gap: 72px;
    align-items: center;
  }
}

.sp-hero__title {
  margin-top: 16px;
}

@media (min-width: 1024px) {
  .sp-hero__title {
    font-size: 54px;
  }

  :lang(zh) .sp-hero__title {
    font-size: 46px;
  }
}

/* 中文 H1 在手机上用 pretty：375–430px 断在“男同志 | 与同性伴侣代孕支持”，balance 会拆开“男同 | 志” */
@media (max-width: 1023px) {
  :lang(zh) .sp-hero__title {
    text-wrap: pretty;
  }
}

.sp-hero__lead {
  max-width: 40em;
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(250, 241, 224, 0.84);
}

@media (min-width: 1024px) {
  .sp-hero__lead {
    font-size: 17px;
    line-height: 1.65;
  }
}

.sp-hero__points {
  display: grid;
  gap: 10px;
  margin-top: 22px;
}

.sp-hero__point {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  column-gap: 14px;
  align-items: center;
  font-size: 16px;
  line-height: 1.5;
  color: rgba(250, 241, 224, 0.92);
}

/* 要点图标原图是透明底深灰线稿，深色底上看不见：用滤镜染成 #e3b287，放进细线圆框 */
.sp-hero__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  overflow: hidden;
  border: 1px solid rgba(227, 178, 135, 0.45);
  border-radius: 50%;
}

.sp-hero__icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transform: scale(1.45);
  filter: brightness(0) saturate(100%) invert(74%) sepia(58%) saturate(302%) hue-rotate(337deg) brightness(94%)
    contrast(89%);
}

.sp-hero__actions {
  margin-top: 28px;
}

/* 错位描边向右下偏 16px，右侧和下方留出同样的距离；上下排列时照片最宽 760px */
.sp-hero__frame {
  max-width: 760px;
  margin: 0 16px 16px 0;
}

.sp-hero__picture {
  display: block;
}

.sp-hero__photo {
  height: auto;
  aspect-ratio: 1200 / 604;
}

/* 桌面分栏：裁成 5:4，人偶和妊娠模型居中，仍能看到四条彩虹色 */
@media (min-width: 1200px) {
  .sp-hero__frame {
    max-width: none;
  }

  .sp-hero__photo {
    aspect-ratio: 5 / 4;
    object-position: 50% 50%;
  }
}

/* ---------- 01 概览：两栏事实栏 ---------- */
.ipg-trust {
  padding-bottom: 0;
}

.sp-facts {
  padding-bottom: 44px;
}

@media (min-width: 1024px) {
  .sp-facts {
    padding-bottom: 64px;
  }
}

.sp-facts__row {
  display: grid;
  border-bottom: 1px solid var(--ipg-line);
}

@media (min-width: 768px) {
  .sp-facts__row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* 手机：图标与标签同一行，正文占满整行；平板起：图标一列，标签和正文一列 */
.sp-fact {
  position: relative;
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  column-gap: 12px;
  row-gap: 10px;
  align-items: center;
  padding-block: 20px 22px;
}

.sp-fact > div {
  display: contents;
}

.sp-fact + .sp-fact {
  border-top: 1px solid var(--ipg-line);
}

.sp-fact__divider {
  display: none;
}

@media (min-width: 768px) {
  .sp-fact {
    grid-template-columns: 40px minmax(0, 1fr);
    column-gap: 16px;
    align-items: start;
    padding-block: 24px;
  }

  .sp-fact > div {
    display: block;
  }

  .sp-fact:first-child {
    padding-right: 40px;
  }

  .sp-fact + .sp-fact {
    padding-left: 40px;
    border-top: 0;
  }

  .sp-fact__divider {
    position: absolute;
    top: 24px;
    right: 0;
    bottom: 24px;
    display: block;
    width: 1px;
    background: var(--ipg-line);
  }
}

.sp-fact__icon {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.sp-fact__title {
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ipg-accent);
}

:lang(zh) .sp-fact__title {
  letter-spacing: 0.08em;
  text-transform: none;
}

.sp-fact__body {
  grid-column: 1 / -1;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(60, 36, 21, 0.84);
}

@media (min-width: 768px) {
  .sp-fact__icon {
    width: 40px;
    height: 40px;
  }

  .sp-fact__title {
    padding-top: 2px;
  }

  .sp-fact__body {
    margin-top: 8px;
  }
}

/* ---------- 吸顶目录：10 项；宽屏收窄内边距和字号，1440px 一行放下 ---------- */
@media (min-width: 1024px) {
  .ipg-nav__list {
    gap: 0;
  }

  .ipg-nav__item {
    gap: 6px;
    padding-inline: 9px;
    font-size: 13.5px;
  }
}

/* ---------- 02 适合谁：2 × 2 细线网格 ---------- */
.sp-who {
  display: grid;
  border-bottom: 1px solid var(--ipg-line-strong);
}

@media (min-width: 768px) {
  .sp-who {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 56px;
  }
}

@media (min-width: 1024px) {
  .sp-who {
    column-gap: 88px;
  }
}

.sp-who__item {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  column-gap: 16px;
  align-items: center;
  padding-block: 24px 28px;
  border-top: 1px solid var(--ipg-line-strong);
}

.sp-who__icon {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.sp-who__text {
  grid-column: 1 / -1;
  margin-top: 12px;
}

@media (min-width: 1024px) {
  .sp-who__item {
    grid-template-columns: 64px minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    column-gap: 24px;
    align-items: start;
    padding-block: 40px 44px;
  }

  .sp-who__icon {
    grid-row: 1 / -1;
    width: 64px;
    height: 64px;
  }

  .sp-who__title {
    padding-top: 4px;
  }

  .sp-who__text {
    grid-column: 2;
    margin-top: 12px;
  }
}

/* ---------- MHB New York 2026：图文特写 ---------- */
.sp-event__grid {
  position: relative;
  display: grid;
  gap: 36px;
  align-items: center;
}

@media (min-width: 768px) {
  .sp-event__grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 48px;
  }
}

@media (min-width: 1024px) {
  .sp-event__grid {
    column-gap: 88px;
  }
}

.sp-event__frame {
  width: calc(100% - 16px);
  max-width: 400px;
  margin-bottom: 16px;
}

.sp-event__picture {
  display: block;
}

/* 手机 3:2（露出展位桌布上的标志和 MHB 展架），平板和桌面 4:5 */
.sp-event__photo {
  height: auto;
  aspect-ratio: 3 / 2;
  object-position: 50% 84%;
}

@media (min-width: 768px) {
  .sp-event__photo {
    aspect-ratio: 4 / 5;
    object-position: 50% 70%;
  }
}

.sp-event__body {
  max-width: 32em;
  margin-top: 20px;
}

.sp-event__more {
  margin-top: 28px;
}

/* 整块可点：链接的 ::before 铺满整个特写（不改链接文字） */
.sp-event__link {
  position: static;
}

.sp-event__link::before {
  inset: 0;
  z-index: 1;
}

/* ---------- 03 两位爸爸流程 ---------- */
.sp-dads {
  display: grid;
  gap: 48px;
}

@media (min-width: 1024px) {
  .sp-dads {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 88px;
    align-items: start;
  }
}

.sp-dads__answer {
  margin-top: 24px;
}

.sp-dads__actions {
  margin-top: 32px;
}

.sp-dads__timeline {
  gap: 24px;
  margin-top: 24px;
}

@media (min-width: 1024px) {
  .sp-dads__timeline {
    gap: 30px;
    margin-top: 28px;
  }
}

.sp-dads__label {
  padding-top: 7px;
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
  line-height: 1.3;
}

:lang(zh) .sp-dads__label {
  font-size: 18px;
  line-height: 1.5;
}

.sp-dads__text {
  margin-top: 8px;
}

.sp-dads__link {
  margin-top: 12px;
}

.sp-sources {
  margin-top: 44px;
  padding-top: 20px;
  border-top: 1px solid var(--ipg-line-strong);
}

@media (min-width: 1024px) {
  .sp-sources {
    display: flex;
    align-items: center;
    gap: 32px;
    margin-top: 72px;
  }

  .sp-sources > .ipg-label {
    flex: none;
    white-space: nowrap;
  }
}

.sp-sources__list {
  display: flex;
  flex-wrap: wrap;
  column-gap: 28px;
  margin-top: 6px;
}

@media (min-width: 1024px) {
  .sp-sources__list {
    margin-top: 0;
  }
}

.sp-sources__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 16px;
  font-weight: 600;
  color: var(--ipg-accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

.sp-sources__link:hover {
  color: var(--ipg-bark);
}

/* ---------- 04 路径差异：编号细线行 ---------- */
.sp-changes {
  border-bottom: 1px solid var(--ipg-line-strong);
}

.sp-change {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: 16px;
  padding-block: 26px 30px;
  border-top: 1px solid var(--ipg-line-strong);
}

.sp-change__body {
  grid-column: 1 / -1;
  margin-top: 12px;
}

@media (min-width: 1024px) {
  .sp-change {
    grid-template-columns: 112px minmax(0, 4fr) minmax(0, 7fr);
    align-items: start;
    column-gap: 40px;
    padding-block: 44px 48px;
  }

  .sp-change__body {
    grid-column: 3;
    margin-top: 0;
  }
}

/* 每个链接占 44px 高的一行（点击区域由 .ipg-link::before 补足），换行时上下两条链接的点击区域不重叠 */
.sp-change__links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 28px;
  margin-top: 10px;
}

.sp-change__links > li {
  display: flex;
  align-items: center;
  min-height: 44px;
}

/* ---------- 05 服务地区 ---------- */
.sp-area {
  display: grid;
  gap: 44px;
  align-items: center;
}

@media (min-width: 900px) {
  .sp-area {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 64px;
  }
}

@media (min-width: 1024px) {
  .sp-area {
    column-gap: 96px;
  }
}

.sp-area__body {
  margin-top: 24px;
  color: rgba(60, 36, 21, 0.86);
}

.sp-area__note {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  column-gap: 16px;
  align-items: start;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--ipg-line);
}

.sp-area__pin {
  width: 36px;
  height: 36px;
  object-fit: contain;
}

.sp-area__note > p {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.7;
  color: rgba(60, 36, 21, 0.84);
}

.sp-area__map {
  width: 100%;
  max-width: 300px;
  margin-inline: auto;
}

@media (min-width: 900px) {
  .sp-area__map {
    max-width: 440px;
  }
}

.sp-area__map > img {
  display: block;
  width: 100%;
  height: auto;
  mix-blend-mode: multiply;
}

/* ---------- 06 规划路径（深色）：手机竖向，桌面横向 ---------- */
.sp-path__rings {
  display: none;
}

@media (min-width: 1024px) {
  .sp-path__rings {
    display: block;
    bottom: -330px;
    left: -260px;
  }
}

.sp-path__wrap {
  position: relative;
}

.sp-path__intro {
  color: rgba(250, 241, 224, 0.84);
}

.sp-path__steps {
  position: relative;
  display: grid;
  gap: 28px;
}

.sp-path__steps::before {
  content: '';
  position: absolute;
  top: 20px;
  bottom: 20px;
  left: 19px;
  width: 1px;
  background: var(--ipg-line-light);
}

.sp-path__step {
  position: relative;
  padding-left: 62px;
}

.sp-path__title {
  padding-top: 7px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-cream);
}

:lang(zh) .sp-path__title {
  font-size: 19px;
  line-height: 1.5;
}

.sp-path__text {
  margin-top: 8px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(250, 241, 224, 0.8);
}

/* 1200px 起横向（五栏每栏约 200px）；以下竖向 */
@media (min-width: 1200px) {
  .sp-path__steps {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    column-gap: 32px;
    padding-top: 76px;
  }

  .sp-path__steps::before {
    top: 20px;
    right: 0;
    bottom: auto;
    left: 0;
    width: auto;
    height: 1px;
  }

  .sp-path__step {
    padding-left: 0;
  }

  .sp-path__node {
    top: -76px;
  }

  .sp-path__title {
    padding-top: 0;
  }
}

/* ---------- 07 匹配：三条编号要点 ---------- */
/* 手机和平板：编号 | 标题 | 图标同一行，正文占满整行；桌面：三栏，编号和图标在上，标题和正文在下 */
.sp-match {
  display: grid;
}

.sp-match__item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 40px;
  column-gap: 16px;
  align-items: center;
  padding: 24px 0 28px;
  border-top: 1px solid var(--ipg-line-strong);
}

.sp-match__item:last-child {
  border-bottom: 1px solid var(--ipg-line-strong);
}

.sp-match__top {
  display: contents;
}

.sp-match__num {
  grid-column: 1;
  grid-row: 1;
}

.sp-match__icon {
  grid-column: 3;
  grid-row: 1;
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.sp-match__title {
  grid-column: 2;
  grid-row: 1;
}

.sp-match__text {
  grid-column: 1 / -1;
  margin-top: 12px;
}

@media (min-width: 1024px) {
  .sp-match {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 56px;
  }

  .sp-match__item {
    display: block;
    padding: 34px 0 8px;
  }

  .sp-match__item:last-child {
    border-bottom: 0;
  }

  .sp-match__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .sp-match__icon {
    width: 44px;
    height: 44px;
  }

  .sp-match__title {
    margin-top: 20px;
  }
}

/* ---------- 08 费用与保险 ---------- */
.sp-cost {
  display: grid;
  gap: 44px;
}

@media (min-width: 1024px) {
  .sp-cost {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    column-gap: 80px;
    align-items: start;
  }
}

.sp-cost__main {
  max-width: 44em;
}

.sp-cost__lead {
  margin-top: 24px;
  color: rgba(60, 36, 21, 0.86);
}

.sp-cost__notes {
  margin-top: 18px;
}

.sp-cost__actions {
  margin-top: 32px;
}

.sp-cost__side {
  padding: 26px 22px;
}

@media (min-width: 640px) {
  .sp-cost__side {
    padding: 40px;
  }
}

.sp-cost__block + .sp-cost__block {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--ipg-line);
}

@media (min-width: 640px) {
  .sp-cost__block + .sp-cost__block {
    margin-top: 28px;
    padding-top: 28px;
  }
}

.sp-cost__title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
}

:lang(zh) .sp-cost__title {
  font-size: 19px;
}

.sp-cost__icon {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--ipg-maple-deep);
}

.sp-cost__list {
  gap: 10px;
  margin-top: 16px;
  font-size: 16px;
  line-height: 1.6;
}

.sp-cost__note {
  margin-top: 12px;
}

/* ---------- 09 指南：编辑式链接列表 ---------- */
.sp-guides {
  display: grid;
  border-bottom: 1px solid var(--ipg-line-strong);
}

@media (min-width: 900px) {
  .sp-guides {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 64px;
  }
}

.sp-guides > li {
  border-top: 1px solid var(--ipg-line-strong);
}

/* 手机：箭头与标题同一行，说明占满整行；平板起：箭头在右侧垂直居中 */
.sp-guide {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 44px;
  column-gap: 16px;
  align-items: center;
  height: 100%;
  padding-block: 20px 22px;
}

.sp-guide__title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  transition: color 0.2s ease;
}

:lang(zh) .sp-guide__title {
  font-size: 19px;
  line-height: 1.5;
}

.sp-guide__text {
  grid-column: 1 / -1;
  margin-top: 6px;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(60, 36, 21, 0.78);
}

.sp-guide__arrow {
  grid-column: 2;
  grid-row: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--ipg-line-strong);
  border-radius: 50%;
  color: var(--ipg-accent);
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.sp-guide__arrow::before {
  content: '';
  width: 14px;
  height: 10px;
  background: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 10'%3E%3Cpath d='M0 5h12M8.5 1 12.5 5 8.5 9' fill='none' stroke='%23000' stroke-width='1.6'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

@media (min-width: 640px) {
  .sp-guide {
    column-gap: 20px;
    padding-block: 24px 26px;
  }

  .sp-guide__text {
    grid-column: 1;
  }

  .sp-guide__arrow {
    grid-row: 1 / span 2;
  }
}

.sp-guide:hover .sp-guide__title {
  color: var(--ipg-accent);
}

.sp-guide:hover .sp-guide__arrow {
  border-color: var(--ipg-bark);
  background: var(--ipg-bark);
  color: var(--ipg-cream);
  transform: translateX(4px);
}

/* ---------- 10 常见问题 ---------- */
.sp-faq {
  display: grid;
  gap: 32px;
}

@media (min-width: 1024px) {
  .sp-faq {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    column-gap: 80px;
    align-items: start;
  }

  .sp-faq__head {
    position: sticky;
    top: 190px;
  }
}

.sp-faq__intro {
  margin-top: 20px;
  color: rgba(60, 36, 21, 0.86);
}

.sp-faq__list summary {
  gap: 16px;
}

.sp-faq__num {
  flex: none;
  width: 34px;
  padding-top: 3px;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--ipg-accent);
  font-variant-numeric: lining-nums tabular-nums;
}

.sp-faq__list .ipg-faq__q {
  flex: 1;
  min-width: 0;
}

/* 手机：问题字号 21→19px、上下留白 22→18px，十个问题整体更紧凑 */
@media (max-width: 639px) {
  .sp-faq__list summary {
    padding-block: 18px;
  }

  .sp-faq__list .ipg-faq__q {
    font-size: 19px;
  }

  :lang(zh) .sp-faq__list .ipg-faq__q {
    font-size: 17px;
  }
}

@media (min-width: 640px) {
  .sp-faq__list .ipg-faq__a {
    padding-left: 50px;
  }
}

@media (min-width: 1024px) {
  .sp-faq__num {
    padding-top: 4px;
    font-size: 20px;
  }
}

/* ---------- 结尾 CTA（深色） ---------- */
.sp-cta__rings {
  display: none;
}

@media (min-width: 1024px) {
  .sp-cta__rings {
    display: block;
    top: -300px;
    right: -220px;
  }
}

.sp-cta__grid {
  position: relative;
  display: grid;
  gap: 24px;
}

@media (min-width: 1024px) {
  .sp-cta__grid {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    column-gap: 96px;
    align-items: end;
  }
}

.sp-cta__title {
  max-width: 14em;
}

@media (min-width: 1024px) {
  .sp-cta__title {
    font-size: 56px;
    line-height: 1.08;
  }

  :lang(zh) .sp-cta__title {
    font-size: 42px;
    line-height: 1.35;
  }
}

.sp-cta__body {
  max-width: 34em;
  color: rgba(250, 241, 224, 0.84);
}

.sp-cta__actions {
  margin-top: 30px;
}

@media (prefers-reduced-motion: reduce) {
  .sp-guide__title,
  .sp-guide__arrow {
    transition: none;
  }

  .sp-guide:hover .sp-guide__arrow {
    transform: none;
  }
}
</style>

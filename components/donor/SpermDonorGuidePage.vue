<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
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

interface GuidePathItem {
  key: PageKey
  title: string
  body: string
  href: string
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
      seoTitle: 'How to Donate Sperm: A Sperm Donor Guide | Yunda Surrogacy',
      seoDescription: 'Learn how to donate sperm, how donor programs may work, and what to ask about requirements, screening, collection visits, privacy, and written terms.',
      breadcrumbCurrent: 'Sperm Donor Guide',
      eyebrow: 'Sperm donor education and program guidance',
      title: 'How to Donate Sperm: Requirements, Screening, and the Donor Process',
      lead: 'If you are considering donating sperm, use this guide to understand requirements, screening, collection visits, locations, privacy, and program terms before contacting a donor program.',
      answerTitle: 'How to donate sperm through a donor program',
      answerBody: 'Sperm donation commonly starts with an inquiry to a donor program, sperm bank, or tissue establishment, followed by records review, screening, collection visits, laboratory review, and follow-up. Requirements, locations, and current donor intake vary by program, so confirm the details with the responsible program and qualified professionals.',
      keyPointsTitle: 'What to check before you donate sperm',
      keyPoints: [
        { title: 'Where can I donate sperm?', body: 'Ask whether the program is currently accepting donors, where collection visits happen, which service area applies, and who handles the initial intake. Confirm whether the first conversation, medical review, and approved collection visit take place at the same location or through different organizations.' },
        { title: 'What are the requirements to donate sperm?', body: 'Confirm the current age, location, identification, health history, testing, counseling, and appointment requirements with the responsible program. Ask which requirements apply before an initial sample and which are checked only after a program invites you to continue.' },
        { title: 'What does sperm donation involve?', body: 'Ask about the records review, medical and infectious-disease screening, genetic or family-history review, consent, collection, laboratory handling, and follow-up. A clear answer should explain what you do, what the program does, and which qualified professional answers medical questions.' },
        { title: 'Which terms are written?', body: 'Review privacy, payment or expense terms, future contact, record retention, withdrawal, and any conditions that affect continued participation. Keep the current agreement and ask how the program communicates changes to requirements or scheduling.' },
      ],
      detailTitle: 'How to donate sperm step by step',
      detailIntro: 'Use these stages to organize your first conversation. The program and qualified professionals determine the requirements for your situation.',
      detailItems: [
        { title: '1. Find a current donor program', body: 'Ask whether the program is accepting donors, which locations it serves, how collection visits work, and which contact handles the initial review. Confirm whether the program has a current intake window and whether location or travel limits affect eligibility.' },
        { title: '2. Share information through the intake process', body: 'The program may request health, family, reproductive, medication, lifestyle, identification, and contact information. Ask how the records will be used and protected, which details are required to start, and how to update an answer if your circumstances change.' },
        { title: '3. Complete an initial sample review', body: 'The program may request a first semen sample and analysis before full qualification. Ask how sample quality, freeze-thaw results, repeat testing, and acceptance affect the next step, whether the first sample is handled under the same rules as later samples, and who explains the result.' },
        { title: '4. Complete requirements and screening', body: 'The responsible program or clinic explains the medical, infectious-disease, genetic, counseling, consent, and repeat-testing steps that apply. Ask which records come from the program, which come from a clinic or laboratory, and when you receive a decision about continuing.' },
        { title: '5. Attend collection visits and review terms', body: 'Before continuing, confirm collection instructions, appointment frequency, sample handling, accepted-sample rules, payment or expense terms, privacy, future contact, and withdrawal options. Ask how missed visits, delayed samples, illness, or a change in contact information are recorded.' },
      ],
      faqTitle: 'Sperm donor questions',
      faqs: [
        { q: 'How do I donate sperm?', a: 'Start by contacting a current sperm donor program or tissue establishment and asking about its eligibility, screening, collection, privacy, and payment terms. The responsible program decides whether you may continue.' },
        { q: 'What does sperm donation involve?', a: 'It may involve an initial review, medical and infectious-disease screening, genetic or family-history review, counseling, consent, sample collection, laboratory handling, and follow-up. The exact steps vary by program.' },
        { q: 'Where can I donate sperm?', a: 'A program should identify the approved collection location and explain whether samples must be provided on site, how appointments are scheduled, and which travel or identification requirements apply.' },
        { q: 'What are the requirements to donate sperm?', a: 'Requirements vary by program and may include age, location, health and family history, infectious-disease testing, genetic review, counseling, identification, and the ability to attend collection visits.' },
        { q: 'What happens to the first sperm sample?', a: 'A program may analyze an initial sample and evaluate whether it meets the laboratory requirements for the next stage. Ask whether the sample is paid, whether freeze-thaw testing is used, and what happens if repeat testing is needed.' },
        { q: 'How long does sperm donation take?', a: 'Timing depends on the initial review, screening, program schedule, collection frequency, laboratory requirements, and any repeat testing. Ask for a current estimate after the program reviews your information.' },
        { q: 'Do sperm donors get paid?', a: 'Compensation and expense terms vary by program, location, agreement, and completed requirements. Ask for the current written terms before relying on a headline amount.' },
      ],
      primaryCta: 'Ask About Sperm Donation',
      secondaryCta: 'Review Donor Requirements',
      secondaryHref: '/sperm-donor-requirements',
      relatedTitle: 'Continue with the sperm donor guides',
      related: [
        { title: 'Sperm donor requirements', body: 'Review common eligibility and screening questions.', href: '/sperm-donor-requirements', label: 'Review requirements' },
        { title: 'Sperm donation process', body: 'Understand visits, collection, laboratory review, and follow-up.', href: '/sperm-donor-process', label: 'Read the process guide' },
        { title: 'Sperm donor compensation', body: 'Separate compensation, expenses, and written payment terms.', href: '/sperm-donor-compensation', label: 'Review current terms' },
      ],
      trustUpdated: 'Last updated: November 28, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. Confirm program availability, donor intake, medical eligibility, testing, sample handling, privacy, compensation, and payment terms with the responsible sperm bank, clinic, tissue establishment, and qualified professionals.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    requirements: {
      path: '/sperm-donor-requirements',
      seoTitle: 'Can You Donate Sperm? Requirements | Yunda Surrogacy',
      seoDescription: 'Learn whether you may qualify to donate sperm and what to ask about age, health history, testing, screening, privacy, and program requirements before you apply.',
      breadcrumbCurrent: 'Sperm Donor Requirements',
      eyebrow: 'Sperm donor eligibility and screening guidance',
      title: 'Can You Donate Sperm? Requirements and Screening Questions',
      lead: 'If you are asking whether you can donate sperm, use this guide to organize questions about age, location, health history, testing, privacy, and time commitment before contacting a program.',
      answerTitle: 'Can anyone donate sperm?',
      answerBody: 'You can ask to apply, but a sperm bank or tissue establishment must review each person under its current requirements. Eligibility may involve legal adult status, location, health and family history, medical history, physical examination, infectious-disease testing, genetic review, counseling, consent, and the ability to attend collection visits. Program and state requirements vary, so qualified professionals make the current eligibility decision.',
      keyPointsTitle: 'What sperm donor programs may review',
      keyPoints: [
        { title: 'Sperm bank age requirements', body: 'Ask which age, legal adult status, identification, residence, travel radius, and appointment requirements apply to the program you are considering. A program may use an initial screening range and then apply additional requirements during medical or laboratory review, so ask which decision each requirement supports.' },
        { title: 'Health and family history', body: 'Prepare to discuss health conditions, medications, reproductive history, family history, and the information needed for professional review. Ask how far back the program asks you to report, whether updates are required during participation, and who can explain a question you do not understand.' },
        { title: 'FDA requirements for sperm donation', body: 'Ask how the responsible establishment handles donor screening, physical examination, infectious-disease testing, records, and any applicable quarantine or repeat testing. FDA requirements and ASRM recommendations may differ from a program’s intake checklist. Ask the establishment to identify the current rule or professional guidance behind each major step.' },
        { title: 'Sample analysis and quality', body: 'Ask whether the program requires semen analysis, a first sample, freeze-thaw review, or repeat testing, and who explains how those results affect qualification. Also ask whether collection instructions, abstinence timing, transport, or storage conditions can affect the laboratory review.' },
        { title: 'Location and time commitment', body: 'Confirm collection frequency, approved locations, follow-up visits, schedule flexibility, and how changes in health or contact information should be reported. A clear schedule should also explain who handles cancellations, missed visits, and questions between appointments.' },
      ],
      detailTitle: 'How to check sperm donor eligibility',
      detailIntro: 'A clear intake conversation helps you understand what information is collected, who reviews it, and which decision comes next.',
      detailItems: [
        { title: '1. Start with the current program requirements', body: 'Ask what the program means by eligible, which documents are needed, and how initial review differs from becoming an active donor. Request the current intake instructions and note which items are preliminary questions versus requirements that need a professional or laboratory decision.' },
        { title: '2. Prepare health and family information', body: 'Gather the requested medical, medication, reproductive, family-history, identification, and contact information through the program’s current intake process. Review your answers for accuracy and ask how to correct or update a record before a decision is made.' },
        { title: '3. Confirm sample analysis and screening', body: 'Ask whether semen analysis, freeze-thaw review, physical examination, infectious-disease testing, genetic review, counseling, consent, and repeat testing apply. Confirm the order of these steps, the organization responsible for each one, and how the program communicates results or requests additional information.' },
        { title: '4. Review privacy, consent, and next steps', body: 'Confirm who reviews the records, how information is stored and shared, what can change eligibility, and who explains the next decision. Ask what happens if you pause, withdraw, or become unavailable, and which privacy or record-retention terms continue afterward.' },
      ],
      faqTitle: 'Sperm donor eligibility questions',
      faqs: [
        { q: 'Can you donate sperm?', a: 'You may contact a program to ask about applying, but the responsible sperm bank or tissue establishment decides eligibility under its current requirements.' },
        { q: 'Can anyone donate sperm?', a: 'A program must review each applicant under its current requirements. A public checklist cannot determine medical eligibility for an individual.' },
        { q: 'What are the requirements to donate sperm?', a: 'Requirements may include legal adult status, location, health and family history, infectious-disease testing, genetic review, counseling, identification, and the ability to attend collection visits.' },
        { q: 'What are sperm bank age requirements?', a: 'There is no single age rule that applies to every program. Ask the responsible program for its current age, identification, residence, and appointment requirements.' },
        { q: 'What are the FDA requirements for sperm donation?', a: 'FDA donor eligibility rules cover screening and testing for reproductive tissue. ASRM also publishes recommendations for donor evaluation. Ask the responsible establishment which current requirements and professional reviews apply to your situation.' },
        { q: 'Does sperm donor screening include semen analysis?', a: 'Many programs review an initial semen sample and may assess quality before active participation. Ask the responsible program whether it uses semen analysis, freeze-thaw testing, repeat samples, or other laboratory criteria.' },
        { q: 'Can you use a sperm donor at home?', a: 'Do not assume that home collection or home insemination meets a program or clinic’s current requirements. Ask the responsible program or clinic which collection location, identity checks, sample handling, and medical steps apply.' },
        { q: 'What health information should I prepare?', a: 'Ask which medical, medication, reproductive, family, lifestyle, and contact information the program needs for its initial review.' },
        { q: 'What happens if screening finds a concern?', a: 'Ask who explains the result, whether additional review is available, how records are handled, and whether the concern affects eligibility under the program terms.' },
      ],
      primaryCta: 'Ask About Sperm Donor Eligibility',
      secondaryCta: 'Read the Donation Process',
      secondaryHref: '/sperm-donor-process',
      relatedTitle: 'Continue with the sperm donor guides',
      related: [
        { title: 'Sperm donor program', body: 'Start with the broader questions before an intake conversation.', href: '/sperm-donors', label: 'Open the donor guide' },
        { title: 'Sperm donation process', body: 'Review screening, visits, collection, and follow-up.', href: '/sperm-donor-process', label: 'Read the process guide' },
        { title: 'Sperm donor compensation', body: 'Review payment, expenses, and written program terms.', href: '/sperm-donor-compensation', label: 'Review current terms' },
      ],
      trustUpdated: 'Last updated: November 28, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. The responsible program and qualified professionals decide medical eligibility, testing, counseling, consent, privacy, and participation terms.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    process: {
      path: '/sperm-donor-process',
      seoTitle: 'Sperm Donation Process & Collection | Yunda Surrogacy',
      seoDescription: 'Learn how the donor sperm process may work, including intake, screening, collection at an approved location, laboratory handling, and follow-up questions.',
      breadcrumbCurrent: 'Sperm Donation Process',
      eyebrow: 'Sperm donation process guide',
      title: 'Sperm Donation Process: Screening, Collection, and Follow-Up',
      lead: 'If you are asking how a sperm donor works or what a sperm donation procedure involves, this guide maps the stages to discuss with the responsible program before you continue.',
      answerTitle: 'How the donor sperm process usually works',
      answerBody: 'The donor sperm process often moves from initial inquiry and records review to medical, infectious-disease, genetic or family-history review, counseling and consent, collection at an approved location, laboratory handling, and follow-up. The responsible sperm bank, clinic, or tissue establishment confirms the sequence, current requirements, and program-specific duties.',
      keyPointsTitle: 'The stages to confirm before you continue',
      keyPoints: [
        { title: 'Program intake', body: 'Ask whether the program is currently accepting applicants, which locations it serves, and what information starts the sperm bank donation process.' },
        { title: 'Initial sample and analysis', body: 'Ask whether the first visit includes a semen sample, laboratory analysis, freeze-thaw review, identification checks, and instructions for preparing the sample.' },
        { title: 'Screening and consent', body: 'Confirm the medical, infectious-disease, genetic or family-history, counseling, consent, and identification steps that apply.' },
        { title: 'Collection visits', body: 'Ask where samples are collected, how appointments are scheduled, which preparation instructions apply, and how a missed visit is handled.' },
        { title: 'Laboratory and follow-up', body: 'Ask who reviews samples, how records are stored, what repeat testing may be required, and who handles questions after collection.' },
      ],
      detailTitle: 'Sperm donation procedure, step by step',
      detailIntro: 'Use this checklist when comparing a donor program or preparing for an intake call. A program confirms the requirements for your situation. This page focuses on donor participation, while the broader sperm donor guide covers recipient-facing questions about finding donor sperm.',
      detailItems: [
        { title: '1. Confirm program fit and current intake', body: 'Check current availability, location, age or residence requirements, time commitment, and the correct contact for the initial review.' },
        { title: '2. Share records and consent to review', body: 'Provide the requested health, family, reproductive, medication, identification, and contact information. Ask how these records will be used, stored, and protected.' },
        { title: '3. Provide an initial sample and review quality', body: 'Ask how the first semen sample is collected and analyzed, whether freeze-thaw quality is reviewed, and whether a repeat sample is required before qualification.' },
        { title: '4. Complete medical and infectious-disease screening', body: 'The responsible program or clinic explains the physical examination, testing, results review, and any repeat-testing steps that apply before collection.' },
        { title: '5. Complete genetic, family-history, and counseling review', body: 'Ask who explains family-history or genetic findings, what counseling and consent involve, and which decisions must be made before participation continues.' },
        { title: '6. Attend approved collection visits', body: 'Follow the program’s collection, identification, scheduling, preparation, and sample-handling instructions. Ask what happens if a visit is delayed or missed.' },
        { title: '7. Confirm laboratory handling and continuing duties', body: 'Ask how samples are reviewed and stored, whether follow-up testing is required, how contact updates are reported, and how to pause or withdraw.' },
      ],
      faqTitle: 'Sperm donation process questions',
      faqs: [
        { q: 'How does a sperm donor work?', a: 'A sperm donor participates through a structured program that coordinates intake, screening, consent, collection, laboratory review, and follow-up. The responsible program confirms the current requirements and whether an applicant may continue.' },
        { q: 'What is the donor sperm process?', a: 'The donor sperm process may include records review, medical and infectious-disease screening, genetic or family-history review, counseling, consent, approved collection visits, laboratory handling, and continuing contact or testing.' },
        { q: 'What is a sperm donation procedure?', a: 'A sperm donation procedure usually includes preparation for an approved collection visit, identity checks, sample collection, and instructions for laboratory handling. The responsible program explains the exact procedure and preparation requirements.' },
        { q: 'What is the sperm bank donation process?', a: 'The sperm bank donation process commonly begins with an application or inquiry, followed by records review and screening before scheduled collection visits. The sperm bank or tissue establishment confirms its own sequence, location, and continuing obligations.' },
        { q: 'What happens at the first sperm donor screening appointment?', a: 'The first appointment may include identity checks, a questionnaire, an initial semen sample, records review, or instructions for later medical testing. Ask the responsible program which steps happen at the first visit.' },
        { q: 'Does sample quality affect sperm donor qualification?', a: 'It may. Programs can review semen analysis, storage or freeze-thaw results, and repeat samples before deciding whether an applicant can continue. The responsible laboratory explains the criteria it uses.' },
        { q: 'Sperm bank: how does it work?', a: 'A sperm bank typically reviews applicants, coordinates screening and approved collection visits, and handles samples under its current laboratory and record requirements. Ask the responsible establishment which steps apply to your situation.' },
        { q: 'How do you give sperm at a sperm bank?', a: 'The responsible sperm bank explains where and how an approved sample is collected, which identity and preparation steps apply, and how the sample is transferred for laboratory review. Do not assume that an at-home method meets the program’s requirements.' },
        { q: 'How often do sperm donors need to visit?', a: 'Visit frequency depends on the program’s collection plan, location, laboratory requirements, and your schedule. Ask for the current expectation before committing.' },
        { q: 'What happens to a sperm sample after collection?', a: 'The responsible laboratory or tissue establishment explains testing, storage, record handling, release rules, and any follow-up requirements that apply.' },
        { q: 'What is the process of getting a sperm donor?', a: 'That question usually concerns the recipient or intended parent path. Start with the broader sperm donor guide to review donor-program coordination and the questions to take to the relevant clinic, sperm bank, and qualified professionals.' },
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
      trustUpdated: 'Last updated: November 28, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. Medical screening, laboratory decisions, sample handling, privacy, consent, and program participation are handled and confirmed by the responsible professionals and tissue establishment.',
      sourceFda: 'FDA: Reproductive tissue donation',
      sourceAsrm: 'ASRM: Gamete and embryo donation guidance',
    },
    compensation: {
      path: '/sperm-donor-compensation',
      seoTitle: 'Sperm Donor Pay and Compensation | Yunda Surrogacy',
      seoDescription: 'Learn how sperm donor pay may work, including compensation, expenses, payment timing, taxes, eligibility conditions, and written program terms before you apply.',
      breadcrumbCurrent: 'Sperm Donor Compensation',
      eyebrow: 'Sperm donor pay and compensation guide',
      title: 'How Much Do Sperm Donors Get Paid? Read the Full Terms',
      lead: 'If you are searching for sperm banks for money or a sperm bank near you that pays, start by checking recruitment, collection requirements, and the current written payment terms.',
      answerTitle: 'Do sperm donors get paid?',
      answerBody: 'Some sperm donor programs may offer compensation or reimburse approved expenses. The amount, payment timing, screening milestones, visit requirements, tax documents, and any withheld or deferred payment depend on the program’s current written terms. A local search result does not confirm that a program is accepting donors, has a donor collection site, or offers a particular amount.',
      keyPointsTitle: 'What to verify before relying on donor pay',
      keyPoints: [
        { title: 'Is the program recruiting?', body: 'Ask whether the program is currently accepting donor applicants, where approved collection visits happen, and whether the location serves donors or only recipients.' },
        { title: 'What does the payment cover?', body: 'Separate compensation for time or participation from reimbursement for approved travel, testing, appointments, parking, or other expenses.' },
        { title: 'How is it calculated?', body: 'Ask whether the arrangement is based on each accepted donation, a monthly ceiling, a program milestone, bonuses, or a combination of terms.' },
        { title: 'When is it paid?', body: 'Confirm the payment trigger, screening milestones, accepted-sample conditions, payment frequency, holdbacks, deferred amounts, and tax documents.' },
        { title: 'Which conditions apply?', body: 'Review eligibility, visit frequency, repeat testing, missed appointments, privacy, future contact, withdrawal, cancellation, and record-retention terms.' },
      ],
      detailTitle: 'How to compare sperm donor compensation',
      detailIntro: 'Use this checklist when comparing sperm bank donation for money or preparing to ask about paid sperm donation near you. A program must confirm the terms for your situation.',
      detailItems: [
        { title: '1. Before you apply', body: 'Confirm that the program is recruiting, identify the approved donor collection location, and ask which application, initial sample, or intake steps are unpaid, reimbursed, or eligible for compensation.' },
        { title: '2. During screening', body: 'Ask which medical, infectious-disease, genetic, counseling, and semen-analysis steps apply, who pays for them, and whether repeat testing changes the payment terms.' },
        { title: '3. Before active donations', body: 'Review the written agreement, qualification milestone, required visit frequency, accepted-sample rules, per-donation rate or monthly ceiling, payment trigger, and any amount held until a later review.' },
        { title: '4. For each collection visit', body: 'Confirm whether payment depends on attendance, an accepted sample, laboratory review, or another condition. Ask how a missed or delayed visit is handled.' },
        { title: '5. For expenses and taxes', body: 'Ask about travel, transportation, parking, accommodation, childcare, receipts, prior approval, tax forms, and whether payments are reported.' },
        { title: '6. If participation ends', body: 'Ask how withdrawal, cancellation, ineligibility, health changes, records, future contact, deferred amounts, and approved expenses are handled.' },
      ],
      faqTitle: 'Sperm donor compensation questions',
      faqs: [
        { q: 'Do sperm donors get paid?', a: 'Some programs may provide compensation or reimburse approved expenses. The amount, conditions, timing, and eligibility rules vary, so request the current written terms.' },
        { q: 'How much do sperm donors get paid?', a: 'There is no single amount that applies to every program. Compare the complete written arrangement, including screening, required visits, payment timing, expenses, taxes, deferred amounts, and cancellation terms.' },
        { q: 'Is every sperm donation paid?', a: 'Payment may depend on screening status, sample acceptance, laboratory review, or another written condition. Ask whether the initial sample and any repeat samples are compensated, whether an appointment alone triggers payment, and what happens when a sample is collected but later classified under a different program condition.' },
        { q: 'What is the difference between per-donation pay and a monthly maximum?', a: 'A per-donation amount applies to an eligible visit or accepted sample, while a monthly maximum usually assumes a particular donation frequency and completion of program conditions. Compare the assumptions and written terms.' },
        { q: 'What are sperm banks for money?', a: 'This phrase usually refers to donor programs that may offer compensation or reimburse approved expenses. Ask whether the program is accepting donors and review its eligibility, screening, collection, and payment terms before applying.' },
        { q: 'Where can I find a sperm bank near me that pays?', a: 'Search results may show a recipient-facing sperm bank, storage service, or clinic. Ask whether that location is currently recruiting donors, accepts collection visits, and provides written payment and expense terms.' },
        { q: 'Can I get paid for sperm donation near me?', a: 'A nearby program may or may not accept donors or offer the same terms as another location. Confirm current recruitment, eligibility, collection frequency, payment conditions, and travel or expense rules with the responsible program.' },
        { q: 'Are sperm donor expenses covered?', a: 'Some programs may cover or reimburse approved expenses. Ask specifically about testing, travel, transportation, parking, accommodation, childcare, receipts, and approval limits.' },
        { q: 'When do sperm donors receive payment?', a: 'Payment timing depends on the program and its written conditions. Ask whether payment follows screening, each accepted collection, a later review, or another milestone.' },
        { q: 'Is sperm donor compensation taxable?', a: 'Tax treatment depends on your circumstances and applicable rules. Ask a qualified tax professional about your situation and ask the program what documentation it provides.' },
        { q: 'Does Yunda Surrogacy guarantee a sperm donor payment amount?', a: 'Yunda Surrogacy has not published a donor payment amount. Current compensation, expense, location, partner, payment timing, and qualification terms must be confirmed with the responsible donor program and written agreement.' },
      ],
      primaryCta: 'Ask About Current Donor Pay Terms',
      secondaryCta: 'Review Donor Requirements',
      secondaryHref: '/sperm-donor-requirements',
      relatedTitle: 'Continue with the sperm donor guides',
      related: [
        { title: 'Sperm donor program', body: 'Start with the broader donor path and intake questions.', href: '/sperm-donors', label: 'Open the donor guide' },
        { title: 'Sperm donor requirements', body: 'Review eligibility and screening before discussing terms.', href: '/sperm-donor-requirements', label: 'Review requirements' },
        { title: 'Sperm donation process', body: 'Understand visits, collection, and follow-up obligations.', href: '/sperm-donor-process', label: 'Read the process guide' },
      ],
      trustUpdated: 'Last updated: November 28, 2026',
      trustReviewed: 'Prepared for Yunda Surrogacy coordination scope',
      trustNote: 'Yunda Surrogacy provides education and coordination. It has not published a donor pay amount because current program terms, partner scope, locations, payment timing, expense rules, tax documentation, and qualification conditions have not been confirmed for this project.',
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
        { title: '3. 了解初始样本审核', body: '项目可能先要求提供精液样本并进行分析，再决定是否进入后续资格审核。应询问样本质量、冻融结果、重复检测和合格条件如何影响下一步。' },
        { title: '4. 参与筛查', body: '负责的项目或诊所会说明医疗、传染病、遗传、咨询、同意等筛查步骤。' },
        { title: '5. 了解持续参与条款', body: '继续之前，确认取样说明、合格样本条件、支付或费用安排、隐私、未来联系、记录处理和退出方式。' },
      ],
      faqTitle: '捐精常见问题',
      faqs: [
        { q: '如何成为捐精者？', a: '可以先联系真实的捐精项目或生殖组织，询问当前资格、筛查、取样、隐私和支付条款。是否可以继续，由负责的项目方判断。' },
        { q: '捐精包括哪些内容？', a: '可能包括初步审核、医疗和传染病筛查、遗传或家族史审核、咨询、同意、取样、实验室处理和后续沟通。具体步骤因项目而异。' },
        { q: '在哪里可以捐精？', a: '项目方应说明获批的取样地点、是否必须现场提供样本、预约方式，以及旅行和身份要求。' },
        { q: '第一次精液样本会怎样处理？', a: '项目可能会先分析初始样本，并判断是否符合进入下一阶段的实验室要求。应询问样本是否有补偿、是否需要冻融检测，以及需要重复检测时如何处理。' },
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
      trustUpdated: '最后更新：2026年11月28日',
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
        { title: '样本分析与质量', body: '询问是否需要精液分析、初始样本、冻融审核或重复检测，以及由谁解释这些结果如何影响资格。' },
        { title: '时间与后续安排', body: '确认取样频率、后续就诊、排期弹性，以及健康或联系方式变化的报告方式。' },
      ],
      detailTitle: '提交资料前应该问什么',
      detailIntro: '清楚的初步沟通有助于了解收集哪些信息、谁可以查看，以及下一步由谁决定。',
      detailItems: [
        { title: '需要哪些文件？', body: '询问当前表格、健康记录、身份证明、家族史资料和同意文件清单，并确认初步审核和成为正式供体的要求是否不同。' },
        { title: '谁会审核医疗资料？', body: '确认哪家诊所、哪位医生、遗传专业人士或生殖组织负责审核和解释结果。' },
        { title: '检测和筛查包括什么？', body: '询问是否需要精液分析、冻融审核、体检、传染病检测、遗传审核、咨询、同意和重复检测。' },
        { title: '隐私如何处理？', body: '询问个人、医疗、遗传和未来联系信息如何保存、共享、保留和披露，以及谁会解释下一步决定。' },
        { title: '哪些情况会影响资格？', body: '询问新的健康信息、用药、旅行、检测结果、缺席就诊或项目调整会如何影响下一步。' },
      ],
      faqTitle: '捐精资格常见问题',
      faqs: [
        { q: '捐精需要满足什么要求？', a: '要求因项目而异，可能包括年龄、所在地、健康和家族史、传染病检测、遗传审核、咨询、身份确认和按时参加取样就诊。' },
        { q: '任何人都可以捐精吗？', a: '项目方需要按照当前要求审核每位申请者。关键词或公开清单不能替代个人医疗资格判断。' },
        { q: '应该准备哪些健康信息？', a: '询问项目初步审核需要哪些医疗、生育、用药、家族、生活方式和联系方式。' },
        { q: '捐精需要遗传检测吗？', a: '部分项目可能要求遗传或家族史审核。应询问检测内容、结果由谁解释，以及资料如何使用。' },
        { q: '捐精筛查包括精液分析吗？', a: '许多项目会审核初始精液样本，并可能在正式参与前评估样本质量。应向负责项目确认是否包括精液分析、冻融检测、重复样本或其他实验室标准。' },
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
      trustUpdated: '最后更新：2026年11月28日',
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
        { title: '初始样本和分析', body: '询问第一次就诊是否包括精液样本、实验室分析、冻融审核、身份确认和取样前准备说明。' },
        { title: '筛查', body: '确认医疗、传染病、遗传、咨询、同意和身份确认步骤。' },
        { title: '取样', body: '询问取样地点、预约方式、准备要求，以及改期或缺席如何处理。' },
        { title: '实验室与后续', body: '询问由谁审核样本、记录如何保存、是否需要重复检测，以及取样后由谁回答问题。' },
      ],
      detailTitle: '按步骤准备沟通',
      detailIntro: '比较捐精项目或准备初次咨询时，可以使用以下清单。',
      detailItems: [
        { title: '1. 确认项目是否适合', body: '确认当前项目可用性、地点、年龄或居住地要求、时间投入和正确的联系渠道。' },
        { title: '2. 完成资料审核', body: '按照项目当前流程提交资料，并询问资料如何使用和保护。' },
        { title: '3. 提供初始样本并了解质量审核', body: '询问第一次精液样本如何收集和分析，是否进行冻融质量审核，以及正式进入项目之前是否需要重复样本。' },
        { title: '4. 完成医疗和传染病筛查', body: '负责项目或诊所会说明体检、检测、结果审核以及取样前可能需要的重复检测。' },
        { title: '5. 完成遗传、家族史和咨询审核', body: '询问由谁解释家族史或遗传结果，咨询和同意包括什么，以及继续参与前需要作出哪些决定。' },
        { title: '6. 参加获批地点的取样就诊', body: '遵循取样、身份确认、预约、准备和样本处理说明。改期或缺席时应询问处理方式。' },
        { title: '7. 确认实验室处理和后续义务', body: '了解样本如何审核和保存、是否需要后续检测、如何更新联系方式，以及暂停或退出方式。' },
      ],
      faqTitle: '捐精流程常见问题',
      faqs: [
        { q: '捐精项目如何运作？', a: '项目通常会协调初步审核、筛查、同意、取样就诊、实验室处理和后续沟通。具体顺序及负责机构会有所不同。' },
        { q: '捐精筛查包括什么？', a: '筛查可能包括健康和家族史、体检、传染病检测、遗传审核、咨询、同意以及项目特定步骤。' },
        { q: '第一次捐精筛查就诊可能包括什么？', a: '第一次就诊可能包括身份确认、问卷、初始精液样本、资料审核，或说明后续医疗检测。应向负责项目确认第一次就诊的具体内容。' },
        { q: '样本质量会影响捐精资格吗？', a: '可能会。项目可能在决定是否继续前审核精液分析、保存或冻融结果以及重复样本。具体标准由负责的实验室说明。' },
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
      trustUpdated: '最后更新：2026年11月28日',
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
        { title: '如何计算？', body: '询问安排是按每次合格取样、月度上限、项目节点、奖金，还是几种条件组合计算。' },
        { title: '什么时候支付？', body: '确认支付时间、完成步骤、文件、取样条件，以及就诊变化时如何处理。' },
        { title: '哪些费用会承担？', body: '询问交通、检测、就诊、停车、误工和凭证或预先审批要求。' },
        { title: '哪些条款会写进协议？', body: '在继续前查看当前协议、隐私、税务、取消、退出、记录保存和未来联系条款。' },
      ],
      detailTitle: '比较完整的支付安排',
      detailIntro: '可以使用以下问题比较项目条款，避免只依据单独的宣传金额作决定。',
      detailItems: [
        { title: '筛查前', body: '确认筛查、初始样本和资料审核是否承担，哪些费用可能由个人承担，以及由谁解释书面条款。' },
        { title: '参与期间', body: '询问缺席、改期、重复检测、健康变化或暂停会如何影响补偿和获批费用。' },
        { title: '取样之后', body: '确认每次合格取样的支付条件、月度上限或奖金、支付日期、报销流程、凭证和税务文件。' },
        { title: '参与结束时', body: '询问取消、退出、资格变化或项目决定如何影响支付、费用、记录和未来联系。' },
      ],
      faqTitle: '捐精补偿常见问题',
      faqs: [
        { q: '捐精者有补偿吗？', a: '部分项目可能提供补偿或报销获批费用。金额、条件、时间和资格规则会有所不同，应索取当前书面条款。' },
        { q: '捐精者能获得多少补偿？', a: '不存在适用于所有项目的统一金额。比较时应查看就诊要求、支付时间、费用、税务和取消条款。' },
        { q: '每次捐精都会支付吗？', a: '支付可能取决于筛查状态、样本是否合格、实验室审核或其他书面条件。应询问初始样本和重复样本是否有补偿。' },
        { q: '按次支付和月度上限有什么区别？', a: '按次支付对应符合条件的就诊或合格样本，月度上限通常建立在特定取样频率和完成项目条件的假设上。比较时要查看这些假设和书面条款。' },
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
      trustUpdated: '最后更新：2026年11月28日',
      trustReviewed: '按 Yunda Surrogacy 协调服务范围准备',
      trustNote: '孕达提供教育与协调。本项目尚未确认当前补偿金额、合作方范围、支付时间、费用规则和税务文件，因此页面不发布具体金额。',
      sourceFda: 'FDA：生殖组织捐赠',
      sourceAsrm: 'ASRM：配子与胚胎捐赠指南',
    },
  },
}

interface ExplainerCopy {
  title: string
  intro: string
  items: GuideItem[]
}

const explainerCopy: Record<'en' | 'zh', Record<PageKey, ExplainerCopy>> = {
  en: {
    overview: {
      title: 'The questions behind the donor journey',
      intro: 'A useful first conversation separates the organizations involved, the decisions made at each stage, and the terms that can affect continued participation.',
      items: [
        { title: 'What a donor program coordinates', body: 'A donor program may coordinate intake, records review, appointments, screening, collection visits, laboratory handling, and follow-up communication. The organization that answers an inquiry may not be the same organization that performs a medical review or stores a sample. Ask who owns each decision before sharing sensitive information. This distinction also helps you know where to direct questions about results, scheduling, records, or payment.' },
        { title: 'Sperm bank, clinic, and collection site', body: 'A sperm bank or tissue establishment may recruit donors and handle samples, while a fertility clinic may provide treatment or use donor sperm for an intended parent. A donor collection site is the place approved for a donor visit. A recipient-facing clinic may not accept donor collections, so confirm the purpose of each location. Ask which location verifies identity, which one receives the sample, and which one can explain the next step.' },
        { title: 'Why the first sample matters', body: 'Some programs review an initial semen sample before inviting an applicant into active participation. Semen analysis, storage, freeze-thaw results, and repeat samples may affect whether the next step is available. The responsible laboratory explains its criteria, and a public guide cannot predict an individual result. Ask whether the sample is used only for evaluation, how the result is recorded, and what happens if the program requests another sample.' },
        { title: 'Privacy, consent, and future contact', body: 'Before continuing, ask how identity, health history, family history, genetic information, and contact details are stored and shared. Ask what consent covers, whether information may need updating, how future medical information is communicated, and which terms continue if participation pauses or ends. It is reasonable to ask who can answer privacy questions and how you can request a copy of the current written terms.' },
        { title: 'Use the four guides in order', body: 'Start here for the overall path. Move to requirements when you are preparing health and screening questions, then read the process page before an appointment or collection visit. Use the compensation page to compare payment triggers, expenses, taxes, and written terms after you understand the participation requirements. Taking notes across all four pages can make it easier to spot unanswered questions before you share additional information.' },
        { title: 'Before you share personal information', body: 'Use the first conversation to establish who is contacting you, which organization receives your information, and what happens next. Ask for a current website, contact name, privacy notice, and written explanation of the initial review. You can also ask whether the program is recruiting now, how it verifies applicants, and when a qualified professional becomes involved. These questions help you compare programs using process clarity instead of a headline promise. If the answer is unclear, ask which question should be sent to the sperm bank, clinic, laboratory, or other responsible establishment before you submit more records. A clear intake contact should be able to tell you how to pause the conversation while you review the terms.' },
      ],
    },
    requirements: {
      title: 'How programs evaluate donor eligibility',
      intro: 'Eligibility is usually a sequence of reviews rather than one public checklist. The current program and qualified professionals decide which requirements apply.',
      items: [
        { title: 'Initial interest is not final qualification', body: 'Submitting an inquiry or application usually starts a review. It does not establish that a person can become an active donor. A program may review location, identity, health history, family history, initial samples, testing, and the ability to attend required visits before making its next decision. Ask what the first decision means and whether additional review remains before active participation.' },
        { title: 'Medical and family history are separate questions', body: 'A program may ask about current conditions, medications, reproductive history, family conditions, and changes that arise during participation. Family-history information can be reviewed separately from a physical examination or laboratory test. Ask who interprets the information, how updates should be reported, and whether a professional will explain questions that require context.' },
        { title: 'Semen analysis and freeze-thaw quality', body: 'A first sample can be evaluated for laboratory suitability, and some programs review whether sperm remains usable after freezing and thawing. These checks are program-specific and may involve repeat samples. Ask what happens to a sample during review, which result allows the next stage, and whether a result can change the expected schedule or written terms.' },
        { title: 'FDA, ASRM, and state requirements', body: 'FDA requirements, ASRM recommendations, and state rules do not always serve the same purpose. ASRM notes that professional recommendations can be more stringent than federal minimum requirements, while state requirements may add restrictions. Ask the responsible establishment which current rules and recommendations it applies, and which professional is responsible for interpreting them for the program.' },
        { title: 'Privacy, counseling, and ongoing reporting', body: 'Eligibility conversations can involve personal, medical, genetic, and future-contact information. Ask whether counseling or education is part of the process, how consent is recorded, who can access records, and when a donor must report a health or contact change after joining. Understanding the reporting process early can prevent confusion if your circumstances change later.' },
        { title: 'When a program asks for more information', body: 'A request for additional records does not answer the eligibility question by itself. Ask which requirement the information addresses, whether it is reviewed by the program or a qualified professional, how the result is recorded, and when you can expect the next decision. If you are asked to repeat a history or sample, confirm which version is current and whether the written terms or schedule have changed. Keep a dated record of what you submitted and the person who confirmed the next step, especially when more than one organization is involved in the review. This makes it easier to identify a missing document without assuming that a pending request means you have been accepted.' },
      ],
    },
    process: {
      title: 'What happens between inquiry and collection',
      intro: 'The order varies by program, but a clear process map helps you prepare for the first appointment, sample review, approved collection visits, and follow-up.',
      items: [
        { title: 'Before the first appointment', body: 'Confirm that the program is currently accepting applicants, which location handles donor intake, and what identification or health information to bring. Ask whether the first visit is an information appointment, a sample appointment, or both, and whether the visit has a payment condition. Confirm preparation instructions in writing so you know what to expect before arriving.' },
        { title: 'The first sample and laboratory review', body: 'The initial sample may be analyzed for semen quality and may be reviewed after freezing and thawing. A program can use the results to decide whether further screening or active participation is appropriate. Ask who explains the result, whether another sample is needed, and how the sample is handled. Also ask how this review affects the expected timing of the next appointment.' },
        { title: 'Screening, counseling, and consent', body: 'The process may include physical examination, infectious-disease testing, medical and family-history review, genetic screening, counseling, and consent. Ask which steps are required, who performs them, when results are available, and which decisions must be completed before collection begins. Keep a list of questions for the professional responsible for each type of review.' },
        { title: 'Approved collection visits', body: 'Active donors follow the program’s instructions for location, identity checks, appointment timing, preparation, abstinence, collection, and sample transfer. Visit frequency and scheduling vary. Ask how a missed appointment, delayed sample, or health change affects the schedule and written terms, and who should be contacted before making a change to an appointment.' },
        { title: 'After collection and during follow-up', body: 'Samples may be tested, processed, stored, quarantined, or reviewed under the establishment’s procedures. Follow-up can include repeat testing, contact updates, medical-history updates, payment questions, and instructions for pausing or ending participation. Ask who remains your contact after a visit and how the program communicates a change that may affect an already collected sample.' },
        { title: 'How to prepare for a collection visit', body: 'Before a scheduled visit, confirm the address, arrival time, identification, preparation instructions, privacy arrangements, and sample handoff. Ask what to do if you are ill, delayed, or unable to attend, and whether you should contact the program before changing preparation or abstinence timing. A short written checklist can help separate instructions from assumptions and reduce avoidable scheduling questions.' },
      ],
    },
    compensation: {
      title: 'How to read sperm donor payment terms',
      intro: 'Payment comparisons are meaningful only when they use the same trigger, frequency, sample standard, waiting period, and expense assumptions.',
      items: [
        { title: 'Read the number by its trigger', body: 'A published figure may describe compensation per accepted donation, a maximum over a month, a bonus, or reimbursement for an approved expense. Ask what event starts payment and whether the amount assumes a particular donation frequency or qualification status. Compare the trigger with the actual appointment, sample, and review requirements before using the figure to estimate total compensation.' },
        { title: 'Screening and first samples', body: 'Initial applications, screening visits, semen analysis, and repeat samples may have different payment rules. Some programs may pay only after qualification or after a sample meets laboratory conditions. Ask which steps are unpaid, reimbursed, partially paid, or held for later review. Ask whether a later eligibility decision changes payment for work already completed.' },
        { title: 'Accepted sample and laboratory review', body: 'The term accepted sample can refer to a laboratory decision rather than attendance alone. Ask whether payment depends on sample quality, vial yield, freeze-thaw performance, physician review, or another written condition. Ask how a sample that does not qualify is handled and whether the program provides a written explanation of the relevant condition.' },
        { title: 'Per donation, ceiling, bonus, and deferred amounts', body: 'Per-donation pay and a monthly maximum describe different calculations. A ceiling may assume regular visits and qualifying samples. Bonuses can have separate milestones, and some amounts may be deferred until later testing or program completion. Compare the full schedule instead of one headline figure, including the conditions that can reduce, delay, or end a payment.' },
        { title: 'Expenses, taxes, and the agreement', body: 'Ask about travel, transportation, parking, accommodation, childcare, receipts, prior approval, and missed work. Confirm what tax documents the program provides and ask a qualified tax professional about your circumstances. Keep the current agreement and a contact for payment questions. Record the date of the version you reviewed if the program later supplies updated terms.' },
        { title: 'How to compare two payment offers', body: 'Put each offer into the same checklist. Record the amount, payment trigger, accepted-sample definition, visit frequency, qualification conditions, expense policy, timing, tax documents, deferred amounts, and rules for missed visits or withdrawal. Then compare the expected time and obligations rather than the largest advertised figure. Ask the program to identify any term that is still preliminary or subject to later review. A useful comparison also records who can approve an expense, how a payment question is escalated, and when the written terms were last updated. If the offers use different definitions of a completed donation, ask each program to explain the definition before comparing totals. Also record whether the offer applies to a new applicant, an approved donor, or a donor who has completed a later milestone.' },
      ],
    },
  },
  zh: {
    overview: {
      title: '捐精路径背后需要问清楚什么',
      intro: '第一次沟通时，应把参与机构、每个阶段的决定，以及会影响持续参与的条款分别问清楚。',
      items: [
        { title: '捐精项目负责协调什么', body: '捐精项目可能协调初步资料、预约、筛查、取样就诊、实验室处理和后续沟通。回复咨询的机构不一定就是负责医疗审核或样本保存的机构。提交敏感资料前，应确认每个决定由谁作出。' },
        { title: '精子库、诊所和取样地点', body: '精子库或生殖组织可能负责招募和样本处理，生殖诊所可能负责治疗或为准父母使用供精。供体取样地点是获批的供体就诊地点，面向准父母的诊所不一定接收供体取样，应分别确认每个地点的用途。' },
        { title: '为什么要关注初始样本', body: '部分项目会先审核初始精液样本，再决定是否进入正式参与。精液分析、保存、冻融结果和重复样本都可能影响下一步。具体标准由负责实验室说明，公开指南不能预测个人结果。' },
        { title: '隐私、同意和未来联系', body: '继续前应询问身份、健康史、家族史、遗传资料和联系方式如何保存与共享。还要确认同意范围、资料更新方式、未来医疗信息如何沟通，以及暂停或结束参与后哪些条款仍然有效。' },
        { title: '按顺序使用四个页面', body: '先在本页了解整体路径，再到资格页准备健康和筛查问题。预约或取样前阅读流程页，了解各个决定节点。最后使用补偿页比较支付触发条件、费用、税务和书面条款。' },
      ],
    },
    requirements: {
      title: '项目如何判断供体资格',
      intro: '资格通常是连续的审核过程，而不是一张适用于所有人的公开清单。具体要求由当前项目和合格专业人士确认。',
      items: [
        { title: '有意申请不等于最终合格', body: '提交咨询或申请通常只是开始审核，并不代表可以成为正式供体。项目可能审核所在地、身份、健康史、家族史、初始样本、检测结果和参加就诊的能力，再作出下一步决定。' },
        { title: '医疗史和家族史是不同问题', body: '项目可能询问当前健康状况、用药、生育史、家族疾病和参与期间出现的新变化。家族史可以与体检和实验室检测分开审核。应询问由谁解释这些资料，以及发生变化时如何报告。' },
        { title: '精液分析和冻融质量', body: '初始样本可能会接受实验室适用性分析，部分项目还会审核精子经过冷冻和解冻后是否仍符合要求。这些步骤因项目而异，也可能需要重复样本。应询问样本如何处理，以及什么结果可以进入下一阶段。' },
        { title: 'FDA、ASRM 和州级要求', body: 'FDA 要求、ASRM 建议和州级规定承担的作用不同。ASRM 说明专业建议可能比联邦最低要求更严格，州级规定也可能增加限制。应向负责机构确认当前适用的规则和专业审核标准。' },
        { title: '隐私、咨询和持续报告', body: '资格沟通可能涉及个人、医疗、遗传和未来联系资料。应询问是否包含咨询或教育环节、同意如何记录、谁可以查看资料，以及正式加入后什么时候需要报告健康或联系方式变化。' },
      ],
    },
    process: {
      title: '从咨询到取样之间会发生什么',
      intro: '不同项目的顺序可能不同，但清晰的流程图可以帮助你准备第一次就诊、样本审核、获批取样和后续沟通。',
      items: [
        { title: '第一次就诊前', body: '确认项目是否正在接收申请、哪个地点负责供体初步沟通，以及需要携带哪些身份证明或健康资料。还要询问第一次就诊是咨询、取样，还是两者都有，以及该就诊是否有支付条件。' },
        { title: '第一次样本和实验室审核', body: '初始样本可能接受精液质量分析，也可能进行冻融后的审核。项目会根据结果决定是否继续筛查或进入正式参与。应询问由谁解释结果、是否需要再次取样，以及样本如何处理。' },
        { title: '筛查、咨询和同意', body: '流程可能包括体检、传染病检测、医疗和家族史审核、遗传筛查、咨询和同意。应确认哪些步骤是必需的、由谁完成、何时获得结果，以及取样前必须完成哪些决定。' },
        { title: '获批的取样就诊', body: '正式供体需要按照项目要求完成地点、身份确认、预约、准备、禁欲、取样和样本交接。频率和排期会因项目而异。应询问缺席、样本延迟或健康变化会如何影响排期和书面条款。' },
        { title: '取样后和持续沟通', body: '样本可能按照机构流程接受检测、处理、保存、隔离或审核。后续可能涉及重复检测、联系方式更新、健康史更新、支付问题，以及暂停或结束参与的说明。应确认取样后由谁继续负责沟通。' },
      ],
    },
    compensation: {
      title: '如何阅读捐精支付条款',
      intro: '只有在支付触发条件、频率、样本标准、等待时间和费用假设一致时，补偿比较才有意义。',
      items: [
        { title: '先看金额对应的触发条件', body: '公开金额可能指每次合格取样、月度最高值、奖金或获批费用报销。应询问什么事件会触发支付，以及金额是否建立在固定取样频率或正式供体身份上。' },
        { title: '筛查和初始样本', body: '初步申请、筛查就诊、精液分析和重复样本可能适用不同规则。部分项目可能在资格确认后，或样本符合实验室条件后才支付。应询问哪些步骤不支付、报销、部分支付或延后支付。' },
        { title: '合格样本和实验室审核', body: '合格样本可能是实验室审核结果，而不只是到场取样。应询问支付是否取决于样本质量、冻融表现、医生审核或其他书面条件，以及不合格样本如何处理。' },
        { title: '按次、上限、奖金和延迟支付', body: '按次支付和月度上限是两种不同计算方式。月度上限可能建立在固定频率和样本合格的假设上。奖金可能有独立节点，部分金额也可能等到后续检测或项目结束后支付，应比较完整时间表。' },
        { title: '费用、税务和协议', body: '应询问旅行、交通、停车、住宿、托育、凭证、预先审批和误工安排。确认项目方提供哪些税务文件，并向合格税务专业人士咨询个人情况。继续参与前应保留当前协议和支付问题联系人。' },
      ],
    },
  },
}

const c = computed(() => (copy[locale.value as 'en' | 'zh'] || copy.en)[props.page])
const explainer = computed(() => (explainerCopy[locale.value as 'en' | 'zh'] || explainerCopy.en)[props.page])
const pageRoot = ref<HTMLElement | null>(null)
let revealObserver: IntersectionObserver | null = null

const journeyTitle = computed(() => locale.value === 'zh' ? '按你的捐精问题继续' : 'Choose the next sperm donor guide')
const journeyIntro = computed(() => locale.value === 'zh'
  ? '四个页面按“了解项目—确认资格—理解流程—核对支付条款”串联，选择与你当前问题最接近的入口。'
  : 'These four guides follow the donor journey from program questions to eligibility, process, and payment terms. Choose the page that matches your next question.')
const journeyItems = computed<GuidePathItem[]>(() => locale.value === 'zh'
  ? [
      { key: 'overview', title: '捐精项目指南', body: '先了解整体路径、地点和首次沟通问题。', href: '/sperm-donors' },
      { key: 'requirements', title: '捐精资格要求', body: '核对年龄、健康史、检测和隐私问题。', href: '/sperm-donor-requirements' },
      { key: 'process', title: '捐精流程', body: '了解初始样本、筛查、取样和后续安排。', href: '/sperm-donor-process' },
      { key: 'compensation', title: '捐精补偿', body: '比较支付节点、合格样本和费用条款。', href: '/sperm-donor-compensation' },
    ]
  : [
      { key: 'overview', title: 'Sperm donor program', body: 'Start with the overall path, locations, and first-call questions.', href: '/sperm-donors' },
      { key: 'requirements', title: 'Sperm donor requirements', body: 'Review age, health history, testing, and privacy questions.', href: '/sperm-donor-requirements' },
      { key: 'process', title: 'Sperm donation process', body: 'Understand initial samples, screening, collection, and follow-up.', href: '/sperm-donor-process' },
      { key: 'compensation', title: 'Sperm donor compensation', body: 'Compare payment triggers, accepted samples, and expense terms.', href: '/sperm-donor-compensation' },
    ])

onMounted(() => {
  const root = pageRoot.value
  if (!root)
    return

  const revealItems = root.querySelectorAll<HTMLElement>('[data-reveal]')
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealItems.forEach(item => item.classList.add('is-visible'))
    return
  }

  root.classList.add('motion-ready')
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting)
        return
      entry.target.classList.add('is-visible')
      revealObserver?.unobserve(entry.target)
    })
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 })

  revealItems.forEach(item => revealObserver?.observe(item))
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  revealObserver = null
})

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
  dateModified: '2026-11-28',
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
  <div ref="pageRoot" class="sperm-guide-page min-h-screen bg-[var(--yunda-petal)] text-[var(--yunda-bark)]" :class="`sperm-guide-page--${props.page}`">
    <AppHeader />
    <BreadcrumbNav :items="breadcrumbItems" />

    <main>
      <section class="sperm-hero relative overflow-hidden bg-[var(--yunda-bark)] text-white">
        <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(221,157,105,0.28),transparent_38%),radial-gradient(circle_at_10%_100%,rgba(150,192,205,0.2),transparent_40%)]" />
        <div class="relative grid mx-auto max-w-320 gap-10 px-6 py-18 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:px-10 lg:py-28">
          <div data-reveal>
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
              <a v-if="props.page === 'overview'" href="#process" class="basis-full text-sm text-white/70 underline underline-offset-4 transition hover:text-white">
                {{ locale === 'zh' ? '查看捐精步骤' : 'Jump to the step-by-step process' }} ↓
              </a>
            </div>
          </div>
          <div data-reveal class="border border-white/15 rounded-6 bg-white/8 p-7 backdrop-blur-sm lg:p-9">
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              {{ c.answerTitle }}
            </p>
            <p class="mt-5 text-lg text-white/80 leading-[1.8]">
              {{ c.answerBody }}
            </p>
          </div>
        </div>
      </section>

      <section data-reveal class="border-b border-[var(--yunda-bark)]/10 bg-white px-6 py-12 lg:px-10 lg:py-16">
        <div class="mx-auto max-w-320">
          <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
            01 / {{ journeyTitle }}
          </p>
          <h2 class="mt-4 max-w-3xl text-7 font-semibold leading-tight font-display lg:text-10">
            {{ journeyTitle }}
          </h2>
          <p class="mt-4 max-w-3xl text-[var(--yunda-bark)]/72 leading-[1.8]">
            {{ journeyIntro }}
          </p>
          <nav class="grid mt-8 gap-3 lg:grid-cols-4 md:grid-cols-2" :aria-label="journeyTitle">
            <NuxtLink
              v-for="item in journeyItems"
              :key="item.key"
              :to="localePath(item.href)"
              :aria-current="item.key === props.page ? 'page' : undefined"
              data-reveal
              class="sperm-card group border rounded-4 p-5 transition hover:-translate-y-0.5"
              :class="item.key === props.page
                ? 'border-[var(--yunda-maple)]/70 bg-[var(--yunda-petal)]'
                : 'border-[var(--yunda-bark)]/10 bg-[var(--yunda-petal)]/45 hover:border-[var(--yunda-maple)]/55'"
            >
              <span class="text-base font-semibold font-display">
                {{ item.title }}
              </span>
              <span class="mt-2 block text-sm text-[var(--yunda-bark)]/70 leading-[1.7]">
                {{ item.body }}
              </span>
              <span class="mt-4 block text-sm text-[var(--yunda-maple)] font-bold group-hover:underline">
                {{ item.key === props.page ? (locale === 'zh' ? '当前页面' : 'Current guide') : (locale === 'zh' ? '查看页面' : 'Open guide') }} →
              </span>
            </NuxtLink>
          </nav>
        </div>
      </section>

      <section class="sperm-key-section mx-auto max-w-320 px-6 py-18 lg:px-10 lg:py-28">
        <div class="grid gap-8 lg:grid-cols-[0.35fr_0.65fr] lg:gap-16">
          <div class="sperm-section-label">
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              02 / {{ c.keyPointsTitle }}
            </p>
            <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
              {{ c.keyPointsTitle }}
            </h2>
          </div>
          <div v-if="props.page === 'requirements'" class="sperm-requirements-list">
            <article v-for="(item, index) in c.keyPoints" :key="item.title" data-reveal class="sperm-requirement-row">
              <span class="sperm-requirement-mark" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <h3 class="text-xl font-semibold font-display">
                  {{ item.title }}
                </h3>
                <p class="mt-2 text-[var(--yunda-bark)]/72 leading-[1.75]">
                  {{ item.body }}
                </p>
              </div>
            </article>
          </div>
          <ol v-else-if="props.page === 'process'" class="sperm-process-steps">
            <li v-for="(item, index) in c.keyPoints" :key="item.title" data-reveal class="sperm-process-step">
              <span class="sperm-process-step__index">{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <h3 class="text-xl font-semibold font-display">
                  {{ item.title }}
                </h3>
                <p class="mt-2 text-[var(--yunda-bark)]/72 leading-[1.75]">
                  {{ item.body }}
                </p>
              </div>
            </li>
          </ol>
          <div v-else-if="props.page === 'compensation'" class="sperm-compensation-cards">
            <article v-for="(item, index) in c.keyPoints" :key="item.title" data-reveal class="sperm-compensation-card">
              <p class="sperm-card-index">
                {{ String(index + 1).padStart(2, '0') }}
              </p>
              <h3 class="mt-4 text-xl font-semibold font-display">
                {{ item.title }}
              </h3>
              <p class="mt-3 text-[var(--yunda-bark)]/72 leading-[1.75]">
                {{ item.body }}
              </p>
            </article>
          </div>
          <div v-else class="grid gap-4 md:grid-cols-2">
            <article v-for="item in c.keyPoints" :key="item.title" data-reveal class="sperm-card border border-[var(--yunda-bark)]/10 rounded-4 bg-white/70 p-6 shadow-[0_12px_32px_rgba(61,42,31,0.05)]">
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

      <section :id="props.page === 'overview' ? 'process' : undefined" data-reveal class="sperm-detail-section bg-white px-6 py-18 lg:px-10 lg:py-28">
        <div class="mx-auto max-w-320">
          <div class="max-w-3xl">
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              03 / {{ c.detailTitle }}
            </p>
            <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
              {{ c.detailTitle }}
            </h2>
            <p class="mt-5 text-lg text-[var(--yunda-bark)]/72 leading-[1.8]">
              {{ c.detailIntro }}
            </p>
          </div>
          <div v-if="props.page === 'process'" class="sperm-process-timeline mt-12">
            <article v-for="(item, index) in c.detailItems" :key="item.title" data-reveal class="sperm-timeline-item">
              <span class="sperm-timeline-item__index">{{ String(index + 1).padStart(2, '0') }}</span>
              <div class="sperm-timeline-item__content">
                <h3 class="text-2xl font-semibold font-display">
                  {{ item.title }}
                </h3>
                <p class="mt-3 text-[var(--yunda-bark)]/72 leading-[1.8]">
                  {{ item.body }}
                </p>
              </div>
            </article>
          </div>
          <div v-else-if="props.page === 'compensation'" class="sperm-compensation-terms mt-12">
            <article v-for="(item, index) in c.detailItems" :key="item.title" data-reveal class="sperm-term-row">
              <span class="sperm-term-row__index">{{ String(index + 1).padStart(2, '0') }}</span>
              <h3 class="text-2xl font-semibold font-display">
                {{ item.title }}
              </h3>
              <p class="text-[var(--yunda-bark)]/72 leading-[1.8]">
                {{ item.body }}
              </p>
            </article>
          </div>
          <div v-else class="grid mt-12 gap-4 md:grid-cols-2">
            <article v-for="(item, index) in c.detailItems" :key="item.title" data-reveal class="border-t border-[var(--yunda-bark)]/20 pt-5">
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

      <section data-reveal class="mx-auto max-w-320 px-6 py-18 lg:px-10 lg:py-28">
        <div class="grid gap-10 lg:grid-cols-[0.34fr_0.66fr] lg:gap-16">
          <div class="lg:sticky lg:top-32 lg:self-start">
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              04 / {{ explainer.title }}
            </p>
            <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
              {{ explainer.title }}
            </h2>
            <p class="mt-5 text-[var(--yunda-bark)]/72 leading-[1.8]">
              {{ explainer.intro }}
            </p>
          </div>
          <div class="border-y border-[var(--yunda-bark)]/12 divide-y divide-[var(--yunda-bark)]/12">
            <article v-for="(item, index) in explainer.items" :key="item.title" data-reveal class="py-7 lg:py-8 first:pt-6 last:pb-6">
              <div class="flex gap-5">
                <span class="pt-1 text-xs text-[var(--yunda-maple)] font-bold tracking-[0.14em]" aria-hidden="true">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <div>
                  <h3 class="text-2xl font-semibold leading-tight font-display">
                    {{ item.title }}
                  </h3>
                  <p class="mt-3 max-w-3xl text-[var(--yunda-bark)]/72 leading-[1.85]">
                    {{ item.body }}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-320 px-6 py-18 lg:px-10 lg:py-28">
        <div class="grid gap-10 lg:grid-cols-[0.35fr_0.65fr] lg:gap-16">
          <div>
            <p class="text-xs text-[var(--yunda-maple)] font-extrabold tracking-[0.16em] uppercase">
              05 / {{ c.faqTitle }}
            </p>
            <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
              {{ c.faqTitle }}
            </h2>
          </div>
          <div class="border-y border-[var(--yunda-bark)]/10 divide-y divide-[var(--yunda-bark)]/10">
            <details v-for="faq in c.faqs" :key="faq.q" data-reveal class="group py-5">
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
            06 / {{ c.relatedTitle }}
          </p>
          <h2 class="mt-4 text-8 font-semibold leading-tight font-display lg:text-12">
            {{ c.relatedTitle }}
          </h2>
          <div class="grid mt-10 gap-4 md:grid-cols-3">
            <NuxtLink v-for="item in c.related" :key="item.href" :to="localePath(item.href)" data-reveal class="sperm-card group border border-[var(--yunda-bark)]/10 rounded-4 bg-white/80 p-6 transition hover:border-[var(--yunda-maple)]/55 hover:-translate-y-1">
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

<style scoped>
.sperm-hero {
  isolation: isolate;
}

.sperm-guide-page--overview .sperm-hero::after,
.sperm-guide-page--compensation .sperm-hero::after {
  position: absolute;
  right: 8%;
  bottom: -9rem;
  width: 20rem;
  height: 20rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 50%;
  content: '';
  animation: sperm-orbit 16s ease-in-out infinite alternate;
}

.sperm-guide-page--requirements .sperm-hero {
  background: linear-gradient(135deg, #dce9ef 0%, #f6f0e8 58%, #f0c9aa 100%);
  color: var(--yunda-bark);
}

.sperm-guide-page--requirements .sperm-hero [class*='text-white'] {
  color: rgba(61, 42, 31, 0.72);
}

.sperm-guide-page--requirements .sperm-hero [class*='border-white'] {
  border-color: rgba(61, 42, 31, 0.16);
  background: rgba(255, 255, 255, 0.38);
}

.sperm-guide-page--requirements .sperm-key-section {
  max-width: 100%;
  background: linear-gradient(90deg, rgba(220, 233, 239, 0.45), transparent 62%);
}

.sperm-guide-page--process .sperm-key-section {
  max-width: 100%;
  background: var(--yunda-bark);
  color: white;
}

.sperm-guide-page--process .sperm-key-section [class*='text-[var(--yunda-bark)]'] {
  color: rgba(255, 255, 255, 0.72);
}

.sperm-guide-page--process .sperm-detail-section {
  background: linear-gradient(180deg, white 0%, rgba(220, 233, 239, 0.38) 100%);
}

.sperm-guide-page--compensation .sperm-key-section {
  max-width: 100%;
  background: #f0c9aa;
}

.sperm-guide-page--compensation .sperm-detail-section {
  background: #fffaf5;
}

.sperm-section-label {
  align-self: start;
}

.sperm-requirements-list {
  border-top: 1px solid rgba(61, 42, 31, 0.18);
}

.sperm-requirement-row {
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  gap: 1.25rem;
  padding: 1.4rem 0;
  border-bottom: 1px solid rgba(61, 42, 31, 0.18);
}

.sperm-requirement-mark,
.sperm-card-index,
.sperm-process-step__index,
.sperm-timeline-item__index,
.sperm-term-row__index {
  color: var(--yunda-maple);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.sperm-requirement-mark {
  display: grid;
  width: 2.1rem;
  height: 2.1rem;
  place-items: center;
  border: 1px solid var(--yunda-maple);
  border-radius: 999px;
}

.sperm-process-steps {
  display: grid;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.sperm-process-step {
  position: relative;
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr);
  gap: 1.25rem;
  padding: 0 0 2rem;
}

.sperm-process-step:not(:last-child)::before {
  position: absolute;
  top: 2.8rem;
  bottom: 0;
  left: 1.25rem;
  width: 1px;
  background: rgba(255, 255, 255, 0.3);
  content: '';
}

.sperm-process-step__index {
  position: relative;
  z-index: 1;
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border: 1px solid var(--yunda-maple);
  border-radius: 50%;
  background: var(--yunda-bark);
}

.sperm-compensation-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.sperm-compensation-card {
  min-height: 13rem;
  padding: 1.5rem;
  border: 1px solid rgba(61, 42, 31, 0.16);
  background: rgba(255, 255, 255, 0.5);
}

.sperm-compensation-card:first-child {
  grid-column: span 2;
  background: var(--yunda-bark);
  color: white;
}

.sperm-compensation-card:first-child .sperm-card-index,
.sperm-compensation-card:first-child p {
  color: rgba(255, 255, 255, 0.72);
}

.sperm-process-timeline {
  margin-left: 1rem;
  border-left: 1px solid rgba(61, 42, 31, 0.22);
}

.sperm-timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  gap: 1.5rem;
  padding: 0 0 2.5rem 2rem;
}

.sperm-timeline-item__index {
  position: absolute;
  top: 0;
  left: -1.05rem;
  display: grid;
  width: 2rem;
  height: 2rem;
  place-items: center;
  border: 1px solid var(--yunda-maple);
  border-radius: 50%;
  background: white;
}

.sperm-compensation-terms {
  border-top: 1px solid rgba(61, 42, 31, 0.2);
}

.sperm-term-row {
  display: grid;
  grid-template-columns: 3rem minmax(12rem, 0.7fr) minmax(0, 1.3fr);
  gap: 1.5rem;
  align-items: start;
  padding: 1.6rem 0;
  border-bottom: 1px solid rgba(61, 42, 31, 0.2);
}

@keyframes sperm-orbit {
  from {
    transform: translate3d(0, 0, 0) rotate(-3deg);
  }
  to {
    transform: translate3d(-1rem, 0.75rem, 0) rotate(7deg);
  }
}

.sperm-guide-page.motion-ready [data-reveal] {
  opacity: 0;
  transform: translateY(1.5rem);
  transition:
    opacity 0.7s ease,
    transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.sperm-guide-page.motion-ready [data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}

.sperm-guide-page summary::-webkit-details-marker {
  display: none;
}

.sperm-guide-page summary:focus-visible,
.sperm-guide-page .sperm-card:focus-visible {
  outline: 2px solid var(--yunda-maple);
  outline-offset: 4px;
}

@media (hover: hover) and (pointer: fine) {
  .sperm-guide-page .sperm-card {
    transition:
      border-color 0.3s ease,
      box-shadow 0.3s ease,
      transform 0.3s ease;
  }

  .sperm-guide-page .sperm-card:hover {
    box-shadow: 0 16px 34px rgba(61, 42, 31, 0.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sperm-guide-page--overview .sperm-hero::after,
  .sperm-guide-page--compensation .sperm-hero::after {
    animation: none;
  }

  .sperm-guide-page.motion-ready [data-reveal] {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .sperm-guide-page .sperm-card,
  .sperm-guide-page summary,
  .sperm-guide-page a {
    transition: none;
  }
}

@media (max-width: 767px) {
  .sperm-compensation-cards {
    grid-template-columns: 1fr;
  }

  .sperm-compensation-card:first-child {
    grid-column: auto;
  }

  .sperm-term-row {
    grid-template-columns: 2.5rem minmax(0, 1fr);
  }

  .sperm-term-row h3,
  .sperm-term-row p {
    grid-column: 2;
  }

  .sperm-term-row__index {
    grid-row: span 2;
  }

  .sperm-guide-page .sperm-card:hover {
    transform: none;
  }
}
</style>

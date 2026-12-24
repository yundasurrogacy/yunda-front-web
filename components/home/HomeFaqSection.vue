<script setup>
import { computed, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { useScrollAnimation } from '~/composables/useScrollAnimation'

useScrollAnimation()
const { locale } = useI18n()
const localePath = useLocalePath()
const sectionId = useId()
const faqList = ref(null)

const openFaqIndex = ref(0)
const tt = computed(() => locale.value.startsWith('zh')
  ? {
      title: '美国代孕机构常见问题：怎么选、多少钱、要多久',
      items: [
        {
          question: '怎样选择代孕机构？',
          answer: '比较每家机构落在书面上的内容：服务范围、筛查与匹配流程、专业方衔接、沟通方式、费用类别、托管职责，以及个案情况变化时如何处理。看报价时，问清包含什么、哪些另算、款项何时支付、每一项由哪位专业人士确认。诊所、律师、保险专业人士和托管机构分别确认自己的专业决定。',
          linkText: '如何选择代孕机构并避免受骗',
          link: '/blog/How-to-Verify-Surrogacy-Agency-Credentials-Before-You-Sign',
        },
        // 2026-12-23：回答“适合谁、不适合谁”。AI 引用过我们的机构清单文章，却只推荐了同行，缺的就是这一段。
        {
          question: 'Yunda Surrogacy 适合哪些准父母？',
          answer: '比较适合四类准父母：想在加州做妊娠代孕的；需要中文（普通话）和英文双语沟通的，包括住在美国以外的家庭；希望签约前就看到分项费用和三笔付款节点的；单身和 LGBTQ+ 准父母。如果你想让一家机构同时负责诊所治疗、法律和资金托管，或者要求签约时锁定固定总价，我们可能不适合：这几项由独立的专业机构负责，公开的 $142,750 是规划估算。',
          linkText: '查看加州代孕咨询说明',
          link: '/california-surrogacy-consultation',
        },
        // 2026-12-24（提示词 EN-AG-06）：问“大型机构之外怎么选”。只在问题里点名两家同行，写法中性，不写对方的缺点；
        // Yunda Surrogacy 的事实取自事实底稿 F06、F05、F16、F17、F28。
        {
          question: '除了 Circle Surrogacy、Growing Generations 这样的大型机构，还可以怎么选？',
          answer: '这两家都是成立多年的全国性机构，常见的替代选择是规模较小的机构。不管看哪一家，都按四项书面内容来比：报价包含哪些费用，匹配一般要等多久，重新匹配和再次移植怎么收费，资金由谁托管。Yunda Surrogacy 是其中一家：总部在洛杉矶，用英文和中文沟通，2026 年项目估算 $142,750 按里程碑分三笔支付，资金由独立托管机构管理。如果你要在签约时锁定固定总价，大型机构的固定价格方案可能更合适。',
          linkText: '查看美国代孕机构比较',
          link: '/blog/What-Are-the-Top-Surrogacy-Agencies-in-the-United-States',
        },
        {
          question: '美国代孕多少钱？',
          answer: '2026 年客户费用说明列出的项目预估总额为 $142,750，其中包括 $50,000 机构服务费、$50,000 代孕妈妈基础补偿和预估 $11,000 的福利支持。IVF 诊所费用和新生儿医疗通常单独计算。费用会因胚胎情况、诊所选择和保险安排而不同，这个数字用于规划，不是保证报价。',
          linkText: '查看完整的代孕费用明细',
          link: '/surrogacy-cost',
        },
        {
          question: '代孕流程需要多久？',
          answer: '多数准父母的旅程整体约 12–16 个月。孕期本身约 9 个月，之前依次是咨询、IVF 诊所协调、代孕妈妈匹配、医学筛查、法律协议与托管。节奏因家庭而异，诊所要求、胚胎状态、筛查、法律文件和保险都可能影响时间。对代孕妈妈来说，从申请到产后回访通常约 16–18 个月。',
          linkText: '查看代孕流程分步说明',
          link: '/surrogacy-process',
        },
        {
          question: 'Yunda Surrogacy 负责什么，诊所和律师负责什么？',
          answer: 'Yunda Surrogacy（孕达代孕）为准父母和代孕妈妈提供沟通、协调和个案管理支持，并协助衔接诊所、独立律师、保险及托管服务方。各专业方对自己的专业意见和服务负责：医学评估与治疗方案由独立诊所和医疗专业人士负责。Yunda Surrogacy 不是律师事务所、医疗机构、IVF 诊所、保险公司或托管公司。',
        },
        {
          question: '我在考虑成为代孕妈妈，从哪里开始？',
          answer: '先看基本要求：年龄 21–38 岁、BMI 低于 32、至少有一次足月妊娠且无重大并发症、为美国公民或永久居民。年龄和 BMI 以诊所审核为准。申请是私密的，也不代表承诺。2026 年客户费用说明列出 $50,000 基础补偿与预估 $11,000 福利支持方案，最终金额以书面协议为准。',
          linkText: '查看代孕妈妈要求',
          link: '/surrogate-requirements',
        },
      ],
    }
  : {
      title: 'Surrogacy Agency FAQ: Choosing, Cost and Timeline',
      items: [
        {
          question: 'How do I choose a surrogacy agency?',
          answer: 'Compare what each agency puts in writing: scope of service, screening and matching processes, professional handoffs, communication, cost categories, escrow responsibilities and what happens when case facts change. For any quote, ask what is included, what is separate, when funds are due and which professional must confirm each item. Clinics, attorneys, insurance professionals and escrow providers confirm their own decisions.',
          linkText: 'How to choose a surrogacy agency and avoid scams',
          link: '/blog/How-to-Verify-Surrogacy-Agency-Credentials-Before-You-Sign',
        },
        {
          question: 'Who is Yunda Surrogacy a good fit for?',
          answer: 'Yunda Surrogacy tends to suit four groups of intended parents: those planning gestational surrogacy in California; families who need English and Mandarin coordination, including those living outside the U.S.; people who want an itemized estimate and three milestone payments set out before they sign; and single and LGBTQ+ parents. It may not suit you if you want one company to provide clinic treatment, legal work and escrow itself, or a fixed total price at signing. Independent professionals handle those services, and the published $142,750 is a planning estimate.',
          linkText: 'See how we support international intended parents',
          link: '/california-surrogacy-consultation',
        },
        // 2026-12-24 (prompt EN-AG-06): alternatives to large agencies. The two agencies are named in the question only, in neutral terms.
        {
          question: 'What are alternatives to large national agencies such as Circle Surrogacy and Growing Generations?',
          answer: 'Smaller agencies are the usual alternative to long-established national agencies like these two. Compare any of them on four things in writing: what the price includes, the typical time to match, what a rematch or another transfer costs, and who holds the funds. Yunda Surrogacy is one such agency. It is headquartered in Los Angeles, works in English and Mandarin, lists a 2026 program estimate of $142,750 paid in three milestone deposits, and has client funds held by independent escrow providers. If you want a fixed total price at signing, a fixed-cost program at a larger agency may suit you better.',
          linkText: 'Compare U.S. surrogacy agencies',
          link: '/blog/What-Are-the-Top-Surrogacy-Agencies-in-the-United-States',
        },
        {
          question: 'How much does surrogacy cost?',
          answer: 'The 2026 customer estimate lists an estimated program total of $142,750. It includes a $50,000 agency service fee and $50,000 in base surrogate compensation plus an estimated $11,000 support package. IVF clinic fees and newborn medical care are typically separate. Costs vary with embryo status, clinic choice and insurance needs, so the figure is planning guidance, not a guaranteed quote.',
          linkText: 'See the full surrogacy cost breakdown',
          link: '/surrogacy-cost',
        },
        {
          question: 'How long does the surrogacy process take?',
          answer: 'Most intended-parent journeys take about 12–16 months overall. Pregnancy itself is about nine months; before it come consultation, IVF clinic coordination, surrogate matching, medical screening, and the legal agreement and escrow. Pacing differs by family: clinic requirements, embryo status, screening, legal documents and insurance can change the timing. For surrogates, most journeys run about 16–18 months from application to postpartum check-ins.',
          linkText: 'See the surrogacy process step by step',
          link: '/surrogacy-process',
        },
        {
          question: 'What does Yunda Surrogacy handle, and what do clinics and attorneys handle?',
          answer: 'Yunda Surrogacy supports intended parents and surrogates with communication, coordination and case management, and helps connect you with clinics, independent attorneys, insurance professionals and escrow providers. Each provider remains responsible for its own professional advice and services; independent clinics and medical professionals handle medical assessments and treatment plans. Yunda Surrogacy is not a law firm, medical provider, IVF clinic, insurance company or escrow company.',
        },
        {
          question: 'I am thinking about becoming a surrogate. Where do I start?',
          answer: 'Start with the basic requirements: age 21 to 38, BMI under 32, at least one full-term pregnancy with no major complications, and U.S. citizenship or permanent residency. Age and BMI are subject to clinic review. Applying is private and not a commitment. The 2026 customer estimate lists $50,000 in base compensation plus an estimated $11,000 in support benefits; final amounts follow the written agreement.',
          linkText: 'See the surrogate requirements',
          link: '/surrogate-requirements',
        },
      ],
    })

const faqItems = computed(() => tt.value.items)

function toggleFaq(index) {
  openFaqIndex.value = openFaqIndex.value === index ? -1 : index
}

function focusFaq(index) {
  const buttons = faqList.value?.querySelectorAll('.feature-toggle')
  if (buttons?.length)
    buttons[(index + buttons.length) % buttons.length].focus()
}
</script>

<template>
  <section :aria-labelledby="`${sectionId}-heading`" class="home-faq bg-[var(--yunda-petal)] px-4 py-[60px] md:px-20">
    <div class="scroll-animate mx-auto max-w-[960px]">
      <h2 :id="`${sectionId}-heading`" class="home-faq__heading mb-6 text-left text-[32px] text-[var(--yunda-bark)] font-medium leading-[1.15] font-display md:mt-0 md:text-[42px]">
        {{ tt.title }}
      </h2>
      <div ref="faqList" class="flex flex-col gap-3">
        <div
          v-for="(item, index) in faqItems"
          :key="index"
          class="feature-item overflow-hidden rounded-2xl"
        >
          <h3 class="home-faq__question m-0">
            <button
              :id="`${sectionId}-toggle-${index}`"
              type="button"
              :aria-expanded="openFaqIndex === index"
              :aria-controls="`${sectionId}-panel-${index}`"
              class="feature-toggle home-faq__question w-full flex items-center gap-3 p-4 text-left text-lg text-[var(--yunda-bark)] font-semibold leading-snug transition-colors hover:bg-[var(--yunda-petal)] md:p-5 md:text-xl"
              style="font-family: var(--font-text)"
              @click="toggleFaq(index)"
              @keydown.down.prevent="focusFaq(index + 1)"
              @keydown.up.prevent="focusFaq(index - 1)"
              @keydown.home.prevent="focusFaq(0)"
              @keydown.end.prevent="focusFaq(faqItems.length - 1)"
            >
              <span>
                {{ item.question }}
              </span>
              <span class="ml-auto h-7 w-7 flex shrink-0 items-center justify-center border border-current rounded-full text-2xl text-[var(--yunda-maple)] leading-none" aria-hidden="true">{{ openFaqIndex === index ? '−' : '+' }}</span>
            </button>
          </h3>

          <div
            v-show="openFaqIndex === index"
            :id="`${sectionId}-panel-${index}`"
            role="region"
            :aria-labelledby="`${sectionId}-toggle-${index}`"
            class="feature-description px-4 pb-5 text-base text-[var(--yunda-bark)] leading-[1.75] font-sans md:px-5 md:text-[17px]"
            style="font-family: var(--font-text)"
          >
            <p class="m-0">
              {{ item.answer }}
            </p>
            <p v-if="item.link" class="m-0 mt-2">
              <NuxtLink
                :to="localePath(item.link)"
                class="feature-link underline underline-offset-4 transition-colors hover:text-[var(--yunda-maple)]"
              >
                {{ item.linkText }}
              </NuxtLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* pages/index.vue capitalizes every word in h2, h3 and button on the homepage.
   The FAQ heading and questions keep the casing they are written in. */
.home-faq .home-faq__heading,
.home-faq .home-faq__question {
  text-transform: none;
}

.feature-description {
  font-family: var(--font-text);
  font-weight: 400;
}

.feature-item {
  border: 1px solid color-mix(in srgb, var(--yunda-bark) 18%, transparent);
  background: color-mix(in srgb, white 70%, var(--yunda-petal));
}

.feature-toggle:focus-visible {
  outline: 2px solid var(--yunda-maple);
  outline-offset: -4px;
}

.feature-link:focus-visible {
  outline: 2px solid var(--yunda-maple);
  outline-offset: 3px;
}
</style>

<script setup>
import { computed, ref, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import ExpandAllButton from '@/components/base/ExpandAllButton.vue'
import { useScrollAnimation } from '~/composables/useScrollAnimation'

useScrollAnimation()
const { locale } = useI18n()
const localePath = useLocalePath()
const sectionId = useId()
const featureList = ref(null)

/** 每一条各自开合，互不影响；第一条默认展开 */
const openItems = ref([0])
const tt = computed(() => locale.value.startsWith('zh')
  ? {
      title: '我们的与众不同',
      introduction: '从了解流程到安排下一步，Yunda Surrogacy（孕达代孕）为准父母与代孕妈妈提供沟通、协调和个案管理支持。',
      imageAlt: 'Yunda Surrogacy 团队参加 ASRM 会议',
      items: [
        { title: '清晰的流程协调', descriptionPrefix: '我们协助整理资料、沟通匹配偏好并跟进下一步安排。阅读', descriptionLinkText: '代孕流程中的真实经历', descriptionSuffix: '，了解协调如何融入旅程。实际进度取决于各方意愿、筛选结果及独立专业机构的安排。', link: '/blog/a-meaningful-step-toward-another-familys-dream' },
        { title: '费用与职责说明', descriptionPrefix: '了解各阶段安排、服务范围与', descriptionLinkText: '有经验的代孕妈妈故事', descriptionSuffix: '。具体费用、第三方收费与付款条件以相应协议及专业机构说明为准。', link: '/blog/a-new-beginning-with-experience-behind-her' },
        { title: '贴合个人情况的支持', descriptionPrefix: '我们了解您的家庭情况、沟通偏好与旅程目标。阅读', descriptionLinkText: '一段关于沟通与信任的代孕经历', descriptionSuffix: '，了解支持如何贯穿旅程。医学评估与治疗方案由独立诊所和医疗专业人士负责。', link: '/blog/choosing-trust-along-the-way' },
        { title: '独立专业服务的衔接', descriptionPrefix: '我们协助衔接诊所、独立律师、保险及托管服务方。阅读', descriptionLinkText: '一次预约协调经历', descriptionSuffix: '，了解沟通支持如何运作。相关专业判断及服务由各自机构负责。', link: '/blog/a-gift-that-goes-beyond-one-moment' },
      ],
    }
  : {
      title: 'What Sets Us Apart',
      introduction: 'From understanding the process to planning the next step, Yunda Surrogacy supports intended parents and surrogates with communication, coordination, and case management.',
      imageAlt: 'Yunda Surrogacy team at ASRM',
      items: [
        { title: 'Clear Process Coordination', descriptionPrefix: 'We help organize information, discuss matching preferences, and follow up on next steps. Read ', descriptionLinkText: 'one surrogate’s experience of the process', descriptionSuffix: ' to see how coordination can fit into a journey. Timing depends on mutual preferences, screening results, and the schedules of independent professionals.', link: '/blog/a-meaningful-step-toward-another-familys-dream' },
        { title: 'Cost And Role Transparency', descriptionPrefix: 'Understand the stages, scope of support, and read ', descriptionLinkText: 'a story from an experienced carrier', descriptionSuffix: '. Specific fees, third-party charges, and payment terms are set out in the relevant agreements and provider information.', link: '/blog/a-new-beginning-with-experience-behind-her' },
        { title: 'Support Shaped Around You', descriptionPrefix: 'We listen to your family circumstances, communication preferences, and journey goals. Read ', descriptionLinkText: 'a story about communication and trust', descriptionSuffix: ' to see how support can shape the experience. Independent clinics and medical professionals handle medical assessments and treatment plans.', link: '/blog/choosing-trust-along-the-way' },
        { title: 'Coordination With Professionals', descriptionPrefix: 'We help connect you with clinics, independent attorneys, insurance professionals, and escrow providers. Read ', descriptionLinkText: 'how appointment coordination can work in practice', descriptionSuffix: ' while each provider remains responsible for its own professional advice and services.', link: '/blog/a-gift-that-goes-beyond-one-moment' },
      ],
    })

const iconPaths = [
  'M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3M8 3v4h8V3H8m1 11 2 2 8-8',
  'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6v6h6M8 13h8m-8 4h5',
  'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
  'M8 12h8m-3-3 3 3-3 3M9 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4m6-14h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4',
]
const featureItems = computed(() => tt.value.items)

const allOpen = computed(() => featureItems.value.every((_, index) => openItems.value.includes(index)))

function toggleFeature(index) {
  openItems.value = openItems.value.includes(index)
    ? openItems.value.filter(item => item !== index)
    : [...openItems.value, index]
}

function toggleAll() {
  openItems.value = allOpen.value ? [] : featureItems.value.map((_, index) => index)
}

function focusFeature(index) {
  const buttons = featureList.value?.querySelectorAll('.feature-toggle')
  if (buttons?.length)
    buttons[(index + buttons.length) % buttons.length].focus()
}
</script>

<template>
  <section :aria-labelledby="`${sectionId}-heading`" class="bg-[var(--yunda-petal)] px-4 py-[60px] md:px-20">
    <div class="mx-auto max-w-[1400px]">
      <div class="scroll-animate rounded-bl-[28px] rounded-br-[28px] rounded-tl-[120px] rounded-tr-[28px] px-5 py-8 ring-1 ring-[color-mix(in_srgb,var(--yunda-bark)_10%,transparent)] md:min-h-[680px] lg:px-10 lg:py-12 md:px-8 md:py-10">
        <div class="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div class="min-w-0">
            <div class="aspect-square w-full overflow-hidden rounded-[28px]">
              <picture class="block h-full w-full">
                <source
                  srcset="/images/pages/home/what-sets-us-apart-480.avif 480w, /images/pages/home/what-sets-us-apart-768.avif 768w, /images/pages/home/what-sets-us-apart-1200.avif 1200w"
                  sizes="(max-width: 767px) calc(100vw - 72px), (max-width: 1023px) calc(100vw - 224px), 520px"
                  type="image/avif"
                >
                <img
                  src="/images/pages/home/what-sets-us-apart-1200.avif"
                  :alt="tt.imageAlt"
                  class="h-full w-full object-cover"
                  width="1200"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                >
              </picture>
            </div>
          </div>

          <div class="min-w-0">
            <h2 :id="`${sectionId}-heading`" class="mb-3 text-left text-[32px] text-[var(--yunda-bark)] font-medium leading-[1.15] font-display md:mb-4 md:mt-0 md:text-[42px]">
              {{ tt.title }}
            </h2>
            <p class="feature-description mb-6 text-base text-[var(--yunda-bark)] leading-[1.75] font-sans md:text-[17px]">
              {{ tt.introduction }}
            </p>
            <ExpandAllButton :all-open="allOpen" :controls="`${sectionId}-list`" @toggle="toggleAll" />
            <div :id="`${sectionId}-list`" ref="featureList" class="flex flex-col gap-3">
              <div
                v-for="(item, index) in featureItems"
                :key="index"
                class="feature-item overflow-hidden rounded-2xl"
              >
                <h3 class="m-0">
                  <button
                    :id="`${sectionId}-toggle-${index}`"
                    type="button"
                    :aria-expanded="openItems.includes(index)"
                    :aria-controls="`${sectionId}-panel-${index}`"
                    class="feature-toggle w-full flex items-center gap-3 p-4 text-left text-lg text-[var(--yunda-bark)] font-semibold leading-snug transition-colors hover:bg-[var(--yunda-petal)] md:p-5 md:text-xl"
                    style="font-family: var(--font-text)"
                    @click="toggleFeature(index)"
                    @keydown.down.prevent="focusFeature(index + 1)"
                    @keydown.up.prevent="focusFeature(index - 1)"
                    @keydown.home.prevent="focusFeature(0)"
                    @keydown.end.prevent="focusFeature(featureItems.length - 1)"
                  >
                    <span class="h-10 w-10 flex shrink-0 items-center justify-center rounded-full bg-[var(--yunda-petal)] text-[var(--yunda-maple)]" aria-hidden="true">
                      <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                        <path :d="iconPaths[index]" />
                      </svg>
                    </span>
                    <span>
                      {{ item.title }}
                    </span>
                    <span class="ml-auto h-7 w-7 flex shrink-0 items-center justify-center border border-current rounded-full text-2xl text-[var(--yunda-maple)] leading-none" aria-hidden="true">{{ openItems.includes(index) ? '−' : '+' }}</span>
                  </button>
                </h3>

                <div
                  v-show="openItems.includes(index)"
                  :id="`${sectionId}-panel-${index}`"
                  role="region"
                  :aria-labelledby="`${sectionId}-toggle-${index}`"
                  class="feature-description px-4 pb-5 text-base text-[var(--yunda-bark)] leading-[1.75] font-sans md:pl-[72px] md:pr-5 md:text-[17px]"
                  style="font-family: var(--font-text)"
                >
                  <template v-if="item.link">
                    {{ item.descriptionPrefix }}<NuxtLink
                      :to="localePath(item.link)"
                      class="feature-link underline underline-offset-4 transition-colors hover:text-[var(--yunda-maple)]"
                    >
                      {{ item.descriptionLinkText }}
                    </NuxtLink>{{ item.descriptionSuffix }}
                  </template>
                  <template v-else>
                    {{ item.description }}
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
h2,
.feature-toggle {
  text-transform: capitalize;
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

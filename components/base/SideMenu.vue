<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['update:isOpen'])

const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const internalIsOpen = computed({
  get: () => props.isOpen,
  set: value => emit('update:isOpen', value),
})

const intendedParentLinks = [
  { to: '/be-parents', label: 'menu.startConsultation', emphasized: true },
  { to: '/surrogacy-cost', label: 'menu.costGuide' },
  { to: '/surrogacy-process', label: 'menu.processGuide' },
  { to: '/surrogacy-protection-california', label: 'menu.legalInsuranceEscrow' },
  { to: '/egg-donation', label: 'menu.eggDonationGuide' },
  { to: '/partner-ivf-clinics', label: 'menu.ivfClinicPartners' },
  { to: '/single-parents-lgbtq', label: 'menu.lgbtqSingleParents' },
  { to: '/california-surrogacy-consultation', label: 'menu.californiaConsultation' },
]

const surrogateLinks = [
  { to: '/be-surrogate', label: 'menu.applyAsSurrogate', emphasized: true },
  { to: '/surrogate-requirements', label: 'menu.requirementsGuide' },
  { to: '/journey', label: 'menu.surrogateProcessGuide' },
  { to: '/surrogate-compensation', label: 'menu.compensationGuide' },
  { to: '/screening', label: 'menu.screeningGuide' },
  { to: '/become-surrogate-california', label: 'menu.surrogateCalifornia' },
  { to: '/become-a-surrogate', label: 'menu.surrogateSouthernCalifornia' },
  { to: '/referral', label: 'menu.referralProgram' },
]

const eggDonorLinks = [
  { to: '/egg-donors', label: 'menu.eggDonorProgram', emphasized: true },
  { to: '/egg-donor-requirements', label: 'menu.eggDonorRequirements' },
  { to: '/egg-donor-process', label: 'menu.eggDonorProcess' },
  { to: '/egg-donor-compensation', label: 'menu.eggDonorCompensation' },
]

const spermDonorLinks = [
  { to: '/sperm-donors', label: 'menu.spermDonorGuide', emphasized: true },
  { to: '/sperm-donor-requirements', label: 'menu.spermDonorRequirements' },
  { to: '/sperm-donor-process', label: 'menu.spermDonorProcess' },
  { to: '/sperm-donor-compensation', label: 'menu.spermDonorCompensation' },
]

const audienceGroups = [
  { to: '/intended-parents', label: 'menu.forIntendedParents', links: intendedParentLinks },
  { to: '/surrogates', label: 'menu.forSurrogates', links: surrogateLinks },
]

function closeMenu() {
  internalIsOpen.value = false
}

// The panel now stays in the DOM while closed (v-show), so some browsers keep
// its scroll offset. Reset it on open, as a freshly created panel did before.
const menuPanel = ref<HTMLElement | null>(null)

watch(
  () => props.isOpen,
  (open) => {
    if (open && menuPanel.value)
      menuPanel.value.scrollTop = 0
  },
  { flush: 'post' },
)

watch(
  () => route.path,
  () => {
    closeMenu()
  },
)

function isCurrentRoute(path: string) {
  return route.path.replace(/\/$/, '') === localePath(path).replace(/\/$/, '')
}
</script>

<template>
  <div class="relative">
    <!-- 遮罩层和菜单内容 -->
    <Transition name="menu-overlay">
      <div v-show="internalIsOpen" class="fixed inset-0 z-50">
        <!-- 背景遮罩 -->
        <div
          class="absolute inset-0 bg-black/10 transition-opacity duration-300"
          @click="closeMenu"
        />

        <!-- 菜单内容 -->
        <!-- The panel is always rendered so its links are in the server HTML; only the overlay fade plays, as before. -->
        <!-- eslint-disable vue/require-toggle-inside-transition -->
        <Transition name="menu-slide">
          <div
            ref="menuPanel"
            class="site-chrome-theme side-menu-panel fixed inset-y-0 left-0 w-full overflow-y-auto bg-[color-mix(in_srgb,var(--yunda-petal)_92%,var(--yunda-sky)_8%)] pb-[calc(8rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:max-w-4xl md:max-w-2xl sm:max-w-2xl"
          >
            <!-- 关闭按钮 -->
            <button class="absolute left-6 top-6 z-10 p-0" @click="closeMenu">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-9 w-9 text-[var(--yunda-bark)]"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6L18 18" />
              </svg>
            </button>

            <div class="audience-menu px-7 pt-16 md:px-8">
              <section v-for="group in audienceGroups" :key="group.to" class="audience-group">
                <h2 class="audience-group__heading">
                  <NuxtLink
                    :to="localePath(group.to)"
                    :aria-current="isCurrentRoute(group.to) ? 'page' : undefined"
                    @click="closeMenu"
                  >
                    {{ $t(group.label) }} <span aria-hidden="true">↗</span>
                  </NuxtLink>
                </h2>
                <ul class="audience-group__links">
                  <li v-for="link in group.links" :key="link.to">
                    <NuxtLink
                      :to="localePath(link.to)"
                      :class="{ 'audience-group__link--featured': link.emphasized }"
                      :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
                      @click="closeMenu"
                    >
                      {{ $t(link.label) }}
                    </NuxtLink>
                  </li>
                </ul>
              </section>
            </div>

            <!-- 小屏幕单列布局 -->
            <div class="px-7 py-6 md:hidden">
              <!-- DONOR PROGRAMS 分组 -->
              <section class="donor-menu-section donor-menu-section--mobile mb-10" aria-labelledby="mobile-donor-menu-title">
                <div class="mb-5 border-t border-[var(--yunda-bark)]/25 pt-4">
                  <p id="mobile-donor-menu-title" class="donor-menu-kicker">
                    {{ $t("menu.donorPrograms") }}
                  </p>
                  <p class="mt-2 max-w-[34rem] text-sm text-[var(--yunda-bark)]/62 leading-6">
                    {{ $t("menu.donorProgramsIntro") }}
                  </p>
                </div>
                <div class="space-y-4">
                  <article class="donor-topic">
                    <div class="donor-topic-heading">
                      <div>
                        <p class="donor-topic-title">
                          {{ $t("menu.eggDonationGroup") }}
                        </p>
                        <p class="donor-topic-description">
                          {{ $t("menu.eggDonationIntro") }}
                        </p>
                      </div>
                    </div>
                    <div class="donor-topic-links">
                      <NuxtLink
                        v-for="link in eggDonorLinks"
                        :key="link.to"
                        :to="localePath(link.to)"
                        class="donor-topic-link"
                        :class="{ 'donor-topic-link--featured': link.emphasized, 'donor-topic-link--current': isCurrentRoute(link.to) }"
                        :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
                        @click="closeMenu"
                      >
                        <span>{{ $t(link.label) }}</span>
                        <span class="donor-topic-arrow" aria-hidden="true">↗</span>
                      </NuxtLink>
                    </div>
                  </article>
                  <article class="donor-topic">
                    <div class="donor-topic-heading">
                      <div>
                        <p class="donor-topic-title">
                          {{ $t("menu.spermDonationGroup") }}
                        </p>
                        <p class="donor-topic-description">
                          {{ $t("menu.spermDonationIntro") }}
                        </p>
                      </div>
                    </div>
                    <div class="donor-topic-links">
                      <NuxtLink
                        v-for="link in spermDonorLinks"
                        :key="link.to"
                        :to="localePath(link.to)"
                        class="donor-topic-link"
                        :class="{ 'donor-topic-link--featured': link.emphasized, 'donor-topic-link--current': isCurrentRoute(link.to) }"
                        :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
                        @click="closeMenu"
                      >
                        <span>{{ $t(link.label) }}</span>
                        <span class="donor-topic-arrow" aria-hidden="true">↗</span>
                      </NuxtLink>
                    </div>
                  </article>
                </div>
              </section>

              <!-- 其他菜单项 -->
              <div
                class="mb-8 border-b border-t border-[var(--yunda-bark)] pb-2 pt-2 space-y-3"
              >
                <!-- <a href="#" class="block text-[var(--yunda-bark)] text-sm font-normal hover:opacity-75 transition-opacity">
                {{ $t('menu.logIn') }}
              </a> -->
                <NuxtLink
                  :to="localePath('/resources')"
                  prefetch
                  class="mb-3 block border-b border-[var(--yunda-bark)] pb-2 text-base text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                  @click="closeMenu"
                >
                  {{ $t("menu.resources") }}
                </NuxtLink>
                <NuxtLink
                  :to="localePath('/about')"
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                  @click="closeMenu"
                >
                  {{ $t("menu.aboutUs") }}
                </NuxtLink>
                <a
                  href="mailto:kaylal@yundasurrogacy.com"
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                >
                  {{ $t("menu.contactUs") }}
                </a>
                <a
                  href="https://www.indeed.com/cmp/Yunda-Surrogacy"
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                >
                  {{ $t("menu.careers") }}
                </a>
                <NuxtLink
                  :to="localePath('/blog')"
                  prefetch
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                  @click="closeMenu"
                >
                  {{ $t("menu.blog") }}
                </NuxtLink>
              </div>

              <!-- 联系信息 -->
              <div class="text-sm text-[var(--yunda-bark)] font-normal space-y-2">
                <div>
                  <span class="font-semibold">{{ $t("menu.phone") }}</span>
                  <a :href="`tel:${$t('footer.phoneNumber').replace(/[^0-9+]/g, '')}`" class="text-[var(--yunda-bark)] underline hover:text-[var(--yunda-maple)]">{{ $t('footer.phoneNumber') }}</a>
                </div>
                <div>
                  <span class="font-semibold">{{ $t("menu.email") }}</span>
                  <a href="mailto:kaylal@yundasurrogacy.com" class="text-[var(--yunda-bark)] underline hover:text-[var(--yunda-maple)]">kaylal@yundasurrogacy.com</a>
                </div>
                <!-- 英文显示 WhatsApp，中文显示微信 -->
                <div v-if="locale === 'en'">
                  <span class="font-semibold">{{ $t("menu.whatsapp") }}</span>
                  <a :href="`https://wa.me/${$t('footer.whatsappNumber').replace(/[^0-9+]/g, '')}`" target="_blank" rel="noopener noreferrer" class="text-[var(--yunda-bark)] underline hover:text-[var(--yunda-maple)]">{{ $t('footer.whatsappNumber') }}</a>
                </div>
                <div v-else>
                  <span class="font-semibold">{{ $t("menu.wechat") }}</span>
                  {{ $t('footer.wechatId') }}
                </div>
                <div class="mt-2 flex items-center">
                  <picture v-if="locale === 'en'" class="h-28 w-28 overflow-hidden border border-[var(--yunda-bark)]/15 rounded shadow">
                    <source srcset="/images/shared/contact/whatsapp.webp" type="image/webp">
                    <img src="/images/shared/contact/whatsapp.png" :alt="$t('menu.whatsapp')" class="h-full w-full object-cover" loading="lazy" decoding="async">
                  </picture>
                  <picture v-else class="h-28 w-28 overflow-hidden border border-[var(--yunda-bark)]/15 rounded shadow">
                    <source srcset="/images/shared/contact/wechat.webp" type="image/webp">
                    <img src="/images/shared/contact/wechat.png" alt="微信二维码" class="h-full w-full object-cover" loading="lazy" decoding="async">
                  </picture>
                </div>
              </div>
            </div>

            <!-- 中屏幕和大屏幕双列布局 -->
            <div class="hidden px-8 py-6 md:block">
              <!-- DONOR PROGRAMS 分组 - 两个主题面板 -->
              <section class="donor-menu-section donor-menu-section--desktop mb-12" aria-labelledby="desktop-donor-menu-title">
                <div class="mb-5 flex items-end justify-between gap-8 border-t border-[var(--yunda-bark)]/25 pt-4">
                  <div>
                    <p id="desktop-donor-menu-title" class="donor-menu-kicker">
                      {{ $t("menu.donorPrograms") }}
                    </p>
                    <p class="mt-2 max-w-[34rem] text-sm text-[var(--yunda-bark)]/62 leading-6">
                      {{ $t("menu.donorProgramsIntro") }}
                    </p>
                  </div>
                </div>
                <div class="donor-topic-grid">
                  <article class="donor-topic">
                    <div class="donor-topic-heading">
                      <div>
                        <p class="donor-topic-title">
                          {{ $t("menu.eggDonationGroup") }}
                        </p>
                        <p class="donor-topic-description">
                          {{ $t("menu.eggDonationIntro") }}
                        </p>
                      </div>
                    </div>
                    <div class="donor-topic-links">
                      <NuxtLink
                        v-for="link in eggDonorLinks"
                        :key="link.to"
                        :to="localePath(link.to)"
                        class="donor-topic-link"
                        :class="{ 'donor-topic-link--featured': link.emphasized, 'donor-topic-link--current': isCurrentRoute(link.to) }"
                        :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
                        @click="closeMenu"
                      >
                        <span>{{ $t(link.label) }}</span>
                        <span class="donor-topic-arrow" aria-hidden="true">↗</span>
                      </NuxtLink>
                    </div>
                  </article>
                  <article class="donor-topic">
                    <div class="donor-topic-heading">
                      <div>
                        <p class="donor-topic-title">
                          {{ $t("menu.spermDonationGroup") }}
                        </p>
                        <p class="donor-topic-description">
                          {{ $t("menu.spermDonationIntro") }}
                        </p>
                      </div>
                    </div>
                    <div class="donor-topic-links">
                      <NuxtLink
                        v-for="link in spermDonorLinks"
                        :key="link.to"
                        :to="localePath(link.to)"
                        class="donor-topic-link"
                        :class="{ 'donor-topic-link--featured': link.emphasized, 'donor-topic-link--current': isCurrentRoute(link.to) }"
                        :aria-current="isCurrentRoute(link.to) ? 'page' : undefined"
                        @click="closeMenu"
                      >
                        <span>{{ $t(link.label) }}</span>
                        <span class="donor-topic-arrow" aria-hidden="true">↗</span>
                      </NuxtLink>
                    </div>
                  </article>
                </div>
              </section>

              <!-- 其他菜单项 - 单列布局 -->
              <div
                class="mb-8 border-b border-t border-[var(--yunda-bark)] pb-4 pt-4 space-y-3"
              >
                <!-- <a href="#" class="block text-[var(--yunda-bark)] text-sm font-normal hover:opacity-75 transition-opacity">
                  {{ $t('menu.logIn') }}
                </a> -->
                <NuxtLink
                  :to="localePath('/resources')"
                  prefetch
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                  @click="closeMenu"
                >
                  {{ $t("menu.resources") }}
                </NuxtLink>
                <NuxtLink
                  :to="localePath('/about')"
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                  @click="closeMenu"
                >
                  {{ $t("menu.aboutUs") }}
                </NuxtLink>
                <a
                  href="mailto:kaylal@yundasurrogacy.com"
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                >
                  {{ $t("menu.contactUs") }}
                </a>
                <a
                  href="https://www.indeed.com/cmp/Yunda-Surrogacy"
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                >
                  {{ $t("menu.careers") }}
                </a>
                <NuxtLink
                  :to="localePath('/blog')"
                  prefetch
                  class="block text-sm text-[var(--yunda-bark)] font-normal transition-colors hover:text-[var(--yunda-maple)]"
                  @click="closeMenu"
                >
                  {{ $t("menu.blog") }}
                </NuxtLink>
              </div>

              <!-- 联系信息 -->
              <div class="text-sm text-[var(--yunda-bark)] font-normal space-y-1">
                <div>
                  <span class="font-semibold">{{ $t("menu.phone") }}</span>
                  <a :href="`tel:${$t('footer.phoneNumber').replace(/[^0-9+]/g, '')}`" class="text-[var(--yunda-bark)] underline hover:text-[var(--yunda-maple)]">{{ $t('footer.phoneNumber') }}</a>
                </div>
                <div>
                  <span class="font-semibold">{{ $t("menu.email") }}</span> kaylal@yundasurrogacy.com
                </div>
                <!-- 英文显示 WhatsApp，中文显示微信 -->
                <div v-if="locale === 'en'">
                  <span class="font-semibold">{{ $t("menu.whatsapp") }}</span>
                  <a :href="`https://wa.me/${$t('footer.whatsappNumber').replace(/[^0-9+]/g, '')}`" target="_blank" rel="noopener noreferrer" class="text-[var(--yunda-bark)] underline hover:text-[var(--yunda-maple)]">{{ $t('footer.whatsappNumber') }}</a>
                  <div class="mt-2 flex items-center">
                    <picture class="h-28 w-28 overflow-hidden border border-[var(--yunda-bark)]/15 rounded shadow">
                      <source srcset="/images/shared/contact/whatsapp.webp" type="image/webp">
                      <img src="/images/shared/contact/whatsapp.png" :alt="$t('menu.whatsapp')" class="h-full w-full object-cover" loading="lazy" decoding="async">
                    </picture>
                  </div>
                </div>
                <div v-else>
                  <span class="font-semibold">{{ $t("menu.wechat") }}</span> {{ $t('footer.wechatId') }}
                  <div class="mt-2 flex items-center">
                    <picture class="h-28 w-28 overflow-hidden border border-[var(--yunda-bark)]/15 rounded shadow">
                      <source srcset="/images/shared/contact/wechat.webp" type="image/webp">
                      <img src="/images/shared/contact/wechat.png" alt="微信二维码" class="h-full w-full object-cover" loading="lazy" decoding="async">
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.side-menu-panel {
  --menu-column-gap: 1rem;
  --menu-group-inset: 1rem;
  --menu-title-size: 1.25rem;
  --menu-link-size: 0.875rem;
  --menu-link-height: 2.75rem;
  --menu-rule: color-mix(in srgb, var(--yunda-bark) 15%, transparent);
  font-family: var(--font-text);
  color: var(--yunda-bark);
}

.side-menu-panel h3 {
  font-weight: 600;
}

.audience-menu {
  display: grid;
  gap: 1.25rem var(--menu-column-gap);
}

.audience-group {
  min-width: 0;
  padding: 0 var(--menu-group-inset) 0.65rem;
  border: 1px solid var(--menu-rule);
  border-top: 2px solid var(--yunda-maple);
  background: color-mix(in srgb, var(--yunda-petal) 75%, white);
}

.side-menu-panel .audience-group__heading {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--menu-title-size);
  font-weight: 700;
  line-height: 1.35;
}

.audience-group__heading a,
.audience-group__links a {
  display: flex;
  align-items: center;
  min-height: var(--menu-link-height);
  padding: 0.38rem 0;
  transition: background-color 180ms ease;
}

.audience-group__heading a {
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 3.1rem;
}

.audience-group__heading a span {
  flex: none;
  font-family: var(--font-text);
  font-size: 0.85rem;
}

.audience-group__links {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--menu-rule);
  font-size: var(--menu-link-size);
  line-height: 1.35;
}

.audience-group__links a {
  border-bottom: 1px solid var(--menu-rule);
}

.audience-group__links li:last-child a {
  border-bottom: 0;
}

.audience-group__links .audience-group__link--featured {
  font-weight: 700;
}

.audience-group a:hover,
.audience-group a[aria-current='page'] {
  background: color-mix(in srgb, var(--yunda-maple) 12%, transparent);
}

.audience-group a[aria-current='page'] {
  box-shadow: inset 2px 0 var(--yunda-maple);
  font-weight: 700;
}

.audience-group a:focus-visible {
  outline: 2px solid var(--yunda-bark);
  outline-offset: -2px;
}

@media (min-width: 768px) {
  .audience-menu,
  .donor-topic-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .audience-group__heading a,
  .audience-group__links a {
    transition: none;
  }
}

.donor-menu-kicker {
  color: var(--yunda-bark);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  line-height: 1.2;
  text-transform: uppercase;
}

.donor-topic-grid {
  display: grid;
  gap: var(--menu-column-gap);
}

.donor-topic {
  display: grid;
  grid-template-rows: 1fr auto;
  min-width: 0;
  border: 1px solid color-mix(in srgb, var(--yunda-bark) 15%, transparent);
  border-top: 2px solid var(--yunda-maple);
  background: color-mix(in srgb, var(--yunda-petal) 75%, white);
  padding: 1rem var(--menu-group-inset) 0.65rem;
}

.donor-topic-title {
  color: var(--yunda-bark);
  font-family: var(--font-display);
  font-size: var(--menu-title-size);
  font-weight: 700;
  line-height: 1.35;
  text-transform: uppercase;
}

.donor-topic-description {
  max-width: 28rem;
  margin-top: 0.35rem;
  color: color-mix(in srgb, var(--yunda-bark) 64%, transparent);
  font-size: 0.78rem;
  line-height: 1.55;
}

.donor-topic-links {
  margin-top: 1rem;
  border-top: 1px solid var(--menu-rule);
}

.donor-topic-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: var(--menu-link-height);
  padding-block: 0.38rem;
  border-bottom: 1px solid var(--menu-rule);
  color: var(--yunda-bark);
  font-size: var(--menu-link-size);
  line-height: 1.35;
  transition:
    color 180ms ease,
    background-color 180ms ease,
    padding 180ms ease;
}

.donor-topic-link:last-child {
  border-bottom: 0;
}

.donor-topic-link:hover,
.donor-topic-link:focus-visible,
.donor-topic-link--current {
  color: var(--yunda-maple);
}

.donor-topic-link:hover,
.donor-topic-link:focus-visible {
  padding-inline: 0.45rem;
  background: color-mix(in srgb, var(--yunda-maple) 7%, transparent);
}

.donor-topic-link--featured {
  font-weight: 700;
}

.donor-topic-link--current {
  padding-inline: 0.45rem;
  background: color-mix(in srgb, var(--yunda-maple) 9%, transparent);
  box-shadow: inset 2px 0 var(--yunda-maple);
}

.donor-topic-arrow {
  flex: 0 0 auto;
  color: color-mix(in srgb, var(--yunda-bark) 38%, transparent);
  font-size: 1rem;
  transition:
    color 180ms ease,
    transform 180ms ease;
}

.donor-topic-link:hover .donor-topic-arrow,
.donor-topic-link:focus-visible .donor-topic-arrow,
.donor-topic-link--current .donor-topic-arrow {
  color: var(--yunda-maple);
  transform: translate(2px, -2px);
}

.donor-topic-link:focus-visible,
.side-menu-panel button:focus-visible {
  outline: 2px solid var(--yunda-maple);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .donor-topic-link,
  .donor-topic-arrow {
    transition: none;
  }
}

/* 遮罩层淡入淡出动画 */
.menu-overlay-enter-active,
.menu-overlay-leave-active {
  transition: opacity 0.3s ease;
}

.menu-overlay-enter-from,
.menu-overlay-leave-to {
  opacity: 0;
}

/* 菜单滑动动画 */
.menu-slide-enter-active,
.menu-slide-leave-active {
  transition: transform 0.3s ease-in-out;
}

.menu-slide-enter-from {
  transform: translateX(-100%);
}

.menu-slide-leave-to {
  transform: translateX(-100%);
}

.menu-slide-enter-to,
.menu-slide-leave-from {
  transform: translateX(0);
}
</style>

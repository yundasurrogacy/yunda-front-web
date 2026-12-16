<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

interface NavLink {
  to: string
  label: string
}

interface NavGroup {
  key: string
  label: string
  columns: Array<{ title?: string, links: NavLink[] }>
}

const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const groups: NavGroup[] = [
  {
    key: 'parents',
    label: 'menu.navIntendedParents',
    columns: [{
      links: [
        { to: '/intended-parents', label: 'menu.overview' },
        { to: '/be-parents', label: 'menu.startConsultation' },
        { to: '/surrogacy-cost', label: 'menu.costGuide' },
        { to: '/surrogacy-process', label: 'menu.processGuide' },
        { to: '/surrogacy-protection-california', label: 'menu.legalInsuranceEscrow' },
        { to: '/egg-donation', label: 'menu.eggDonationGuide' },
        { to: '/partner-ivf-clinics', label: 'menu.ivfClinicPartners' },
        { to: '/single-parents-lgbtq', label: 'menu.lgbtqSingleParents' },
        { to: '/california-surrogacy-consultation', label: 'menu.californiaConsultation' },
      ],
    }],
  },
  {
    key: 'surrogates',
    label: 'menu.navSurrogates',
    columns: [{
      links: [
        { to: '/surrogates', label: 'menu.overview' },
        { to: '/be-surrogate', label: 'menu.applyAsSurrogate' },
        { to: '/surrogate-requirements', label: 'menu.requirementsGuide' },
        { to: '/journey', label: 'menu.surrogateProcessGuide' },
        { to: '/surrogate-compensation', label: 'menu.compensationGuide' },
        { to: '/screening', label: 'menu.screeningGuide' },
        { to: '/become-surrogate-california', label: 'menu.surrogateCalifornia' },
        { to: '/become-a-surrogate', label: 'menu.surrogateSouthernCalifornia' },
        { to: '/referral', label: 'menu.referralProgram' },
      ],
    }],
  },
  {
    key: 'donors',
    label: 'menu.navDonors',
    columns: [
      {
        title: 'menu.eggDonors',
        links: [
          { to: '/egg-donors', label: 'menu.eggDonorProgram' },
          { to: '/egg-donor-requirements', label: 'menu.eggDonorRequirements' },
          { to: '/egg-donor-process', label: 'menu.eggDonorProcess' },
          { to: '/egg-donor-compensation', label: 'menu.eggDonorCompensation' },
        ],
      },
      {
        title: 'menu.spermDonors',
        links: [
          { to: '/sperm-donors', label: 'menu.spermDonorGuide' },
          { to: '/sperm-donor-requirements', label: 'menu.spermDonorRequirements' },
          { to: '/sperm-donor-process', label: 'menu.spermDonorProcess' },
          { to: '/sperm-donor-compensation', label: 'menu.spermDonorCompensation' },
        ],
      },
    ],
  },
  {
    key: 'about',
    label: 'menu.navAbout',
    columns: [{
      links: [
        { to: '/about', label: 'menu.aboutUs' },
        { to: 'mailto:kaylal@yundasurrogacy.com', label: 'menu.contactUs' },
        { to: 'https://www.indeed.com/cmp/Yunda-Surrogacy', label: 'menu.careers' },
        { to: '/blog', label: 'menu.blog' },
        { to: '/resources', label: 'menu.resources' },
      ],
    }],
  },
]

const isEnglish = computed(() => locale.value === 'en')
const currentPath = computed(() => route.path.replace(/\/$/, ''))

function isInternal(to: string) {
  return to.startsWith('/')
}

function isCurrentPage(to: string) {
  return isInternal(to) && currentPath.value === localePath(to).replace(/\/$/, '')
}

/** 博客文章、活动页这类下级页面，也算在所属栏目里 */
function isInGroup(group: NavGroup) {
  return group.columns.some(column => column.links.some(link =>
    isInternal(link.to)
    && (isCurrentPage(link.to) || currentPath.value.startsWith(`${localePath(link.to)}/`)),
  ))
}

/*
 * 768px 起是横向导航栏：鼠标悬停展开，移开收起；点击（触摸、键盘同样）固定展开，再点一次收起。
 * 手机上收进右侧的三横线按钮，点开后四个栏目竖排，逐个展开。
 * 链接始终在服务端 HTML 里，收起时只是不显示。
 */
const navRoot = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const isMenuOpen = ref(false)
const openKey = ref<string | null>(null)
const isPinned = ref(false)
let hoverTimer: ReturnType<typeof setTimeout> | undefined
let barQuery: MediaQueryList | undefined

function closeGroup() {
  clearTimeout(hoverTimer)
  openKey.value = null
  isPinned.value = false
}

function close() {
  closeGroup()
  isMenuOpen.value = false
}

function toggleMenu() {
  if (isMenuOpen.value)
    close()
  else
    isMenuOpen.value = true
}

function handleTriggerClick(key: string) {
  clearTimeout(hoverTimer)
  if (openKey.value === key && isPinned.value) {
    closeGroup()
    return
  }
  openKey.value = key
  isPinned.value = true
}

function handlePointerEnter(event: PointerEvent, key: string) {
  if (event.pointerType !== 'mouse' || !barQuery?.matches)
    return
  clearTimeout(hoverTimer)
  if (openKey.value === key)
    return
  openKey.value = key
  isPinned.value = false
}

function handlePointerLeave(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || isPinned.value)
    return
  // 留一点时间，鼠标斜着移向下拉框时不会中途收起
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(closeGroup, 140)
}

function handleFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (barQuery?.matches && next && !(event.currentTarget as HTMLElement).contains(next))
    closeGroup()
}

function handleEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape' || (!openKey.value && !isMenuOpen.value))
    return
  const trigger = isMenuOpen.value
    ? menuButton.value
    : navRoot.value?.querySelector<HTMLElement>(`[aria-controls="site-nav-${openKey.value}"]`)
  const hadFocus = navRoot.value?.contains(document.activeElement)
  close()
  if (hadFocus)
    trigger?.focus()
}

function handleOutsidePointer(event: PointerEvent) {
  if ((openKey.value || isMenuOpen.value) && !navRoot.value?.contains(event.target as Node))
    close()
}

// 手机菜单打开时，底下的页面不跟着滚动
watch(isMenuOpen, (open) => {
  document.documentElement.classList.toggle('site-menu-open', open)
})

watch(() => route.fullPath, close)

onMounted(() => {
  barQuery = window.matchMedia('(min-width: 768px)')
  barQuery.addEventListener('change', close)
  document.addEventListener('keydown', handleEscape)
  document.addEventListener('pointerdown', handleOutsidePointer)
})

onBeforeUnmount(() => {
  clearTimeout(hoverTimer)
  barQuery?.removeEventListener('change', close)
  document.removeEventListener('keydown', handleEscape)
  document.removeEventListener('pointerdown', handleOutsidePointer)
  document.documentElement.classList.remove('site-menu-open')
})
</script>

<template>
  <nav ref="navRoot" class="site-nav" :aria-label="$t('menu.mainNavigation')">
    <button
      ref="menuButton"
      type="button"
      class="site-nav__menu-button"
      :class="{ 'site-nav__menu-button--open': isMenuOpen }"
      :aria-label="isMenuOpen ? $t('menu.closeMenu') : $t('menu.openMenu')"
      :aria-expanded="isMenuOpen"
      aria-controls="site-nav-bar"
      @click="toggleMenu"
    >
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </button>

    <ul id="site-nav-bar" class="site-nav__bar" :class="{ 'site-nav__bar--open': isMenuOpen }">
      <li
        v-for="group in groups"
        :key="group.key"
        class="site-nav__item"
        :class="`site-nav__item--${group.key}`"
        @pointerenter="handlePointerEnter($event, group.key)"
        @pointerleave="handlePointerLeave"
        @focusout="handleFocusOut"
      >
        <button
          type="button"
          class="site-nav__trigger"
          :class="{ 'site-nav__trigger--open': openKey === group.key, 'site-nav__trigger--current': isInGroup(group) }"
          :aria-expanded="openKey === group.key"
          :aria-controls="`site-nav-${group.key}`"
          @click="handleTriggerClick(group.key)"
        >
          <span class="site-nav__label">{{ $t(group.label) }}</span>
          <svg class="site-nav__chevron" viewBox="0 0 12 8" width="10" height="7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M1.5 1.75 6 6.25l4.5-4.5" />
          </svg>
        </button>

        <Transition name="site-nav-drop">
          <div v-show="openKey === group.key" :id="`site-nav-${group.key}`" class="site-nav__dropdown">
            <div class="site-nav__columns">
              <div v-for="(column, columnIndex) in group.columns" :key="columnIndex" class="site-nav__column">
                <p v-if="column.title" :id="`site-nav-${group.key}-${columnIndex}`" class="site-nav__column-title">
                  {{ $t(column.title) }}
                </p>
                <ul :aria-labelledby="column.title ? `site-nav-${group.key}-${columnIndex}` : undefined">
                  <li v-for="link in column.links" :key="link.to">
                    <NuxtLink
                      v-if="isInternal(link.to)"
                      :to="localePath(link.to)"
                      class="site-nav__link"
                      :aria-current="isCurrentPage(link.to) ? 'page' : undefined"
                      @click="close"
                    >
                      {{ $t(link.label) }}
                    </NuxtLink>
                    <a v-else-if="link.to.startsWith('mailto:')" :href="link.to" class="site-nav__link">{{ $t(link.label) }}</a>
                    <a v-else :href="link.to" target="_blank" rel="noopener noreferrer" class="site-nav__link">
                      {{ $t(link.label) }}
                      <svg class="site-nav__external" viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div v-if="group.key === 'about'" class="site-nav__contact">
              <div>
                <p class="site-nav__contact-title">
                  {{ $t('menu.getInTouch') }}
                </p>
                <p>
                  {{ $t('menu.phone') }}
                  <a class="site-nav__number" :href="`tel:${$t('footer.phoneNumber').replace(/[^0-9+]/g, '')}`">{{ $t('footer.phoneNumber') }}</a>
                </p>
                <p>
                  {{ $t('menu.email') }}
                  <a href="mailto:kaylal@yundasurrogacy.com">kaylal@yundasurrogacy.com</a>
                </p>
                <!-- 英文显示 WhatsApp，中文显示微信 -->
                <p v-if="isEnglish">
                  {{ $t('menu.whatsapp') }}
                  <a class="site-nav__number" :href="`https://wa.me/${$t('footer.whatsappNumber').replace(/[^0-9+]/g, '')}`" target="_blank" rel="noopener noreferrer">{{ $t('footer.whatsappNumber') }}</a>
                </p>
                <p v-else>
                  {{ $t('menu.wechat') }}
                  <span class="site-nav__number">{{ $t('footer.wechatId') }}</span>
                </p>
              </div>
              <picture v-if="isEnglish">
                <source srcset="/images/shared/contact/whatsapp.webp" type="image/webp">
                <img src="/images/shared/contact/whatsapp.png" alt="WhatsApp QR code" class="site-nav__qr" width="96" height="96" loading="lazy" decoding="async">
              </picture>
              <picture v-else>
                <source srcset="/images/shared/contact/wechat.webp" type="image/webp">
                <img src="/images/shared/contact/wechat.png" alt="微信二维码" class="site-nav__qr" width="96" height="96" loading="lazy" decoding="async">
              </picture>
            </div>
          </div>
        </Transition>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.site-nav {
  --nav-rule: color-mix(in srgb, var(--yunda-bark) 14%, transparent);
  --nav-panel: color-mix(in srgb, var(--yunda-petal) 30%, white);
  color: var(--yunda-bark);
  font-family: var(--site-nav-font);
}

.site-nav ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-nav p {
  margin: 0;
}

/* ---------- 手机：三横线按钮 ---------- */
.site-nav__menu-button {
  display: flex;
  width: 48px;
  height: 48px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-right: -8px;
}

.site-nav__menu-button span {
  width: 32px;
  height: 3px;
  background: currentcolor;
  transition:
    opacity 160ms ease,
    transform 200ms ease;
}

.site-nav__menu-button--open span:nth-child(1) {
  transform: translateY(10px) rotate(45deg);
}

.site-nav__menu-button--open span:nth-child(2) {
  opacity: 0;
}

.site-nav__menu-button--open span:nth-child(3) {
  transform: translateY(-10px) rotate(-45deg);
}

/* ---------- 手机：展开后的菜单 ---------- */
/* 底部多留的空间给手机上固定在屏幕底部的两个申请按钮 */
.site-nav .site-nav__bar {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  display: none;
  height: calc(100dvh - var(--site-header-height));
  padding: 0.5rem 1.25rem calc(6rem + env(safe-area-inset-bottom));
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--nav-panel);
  border-top: 1px solid var(--nav-rule);
}

.site-nav .site-nav__bar--open {
  display: block;
}

.site-nav__item {
  border-bottom: 1px solid var(--nav-rule);
}

.site-nav__trigger {
  position: relative;
  display: flex;
  width: 100%;
  min-height: 3.75rem;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  padding: 0;
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.2;
  text-align: left;
  transition: color 180ms ease;
}

/* 小字号的 Maple 在浅底上对比度不够，文字用加深的 Maple */
.site-nav__trigger--open,
.site-nav__trigger--current {
  color: var(--nav-accent);
}

.site-nav__chevron {
  flex: none;
  width: 14px;
  height: auto;
  transition: transform 200ms ease;
}

.site-nav__trigger--open .site-nav__chevron {
  transform: rotate(180deg);
}

.site-nav__dropdown {
  padding-bottom: 0.9rem;
}

.site-nav__item--donors .site-nav__columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 1.25rem;
}

.site-nav__column-title {
  padding: 0.6rem 0 0.5rem;
  border-bottom: 1px solid var(--nav-rule);
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.3;
}

.site-nav__link {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.75rem;
  padding-block: 0.4rem;
  border-bottom: 1px solid var(--nav-rule);
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.3;
  transition: color 180ms ease;
}

.site-nav__column li:last-child .site-nav__link {
  border-bottom: 0;
}

.site-nav__link:hover,
.site-nav__link[aria-current='page'] {
  color: var(--nav-accent);
}

.site-nav__link[aria-current='page'] {
  font-weight: 700;
}

.site-nav__external {
  flex: none;
  opacity: 0.6;
}

/* ---------- 联系方式 ---------- */
.site-nav__contact {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--nav-rule);
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.7;
}

.site-nav .site-nav__contact-title {
  margin-bottom: 0.2rem;
  font-size: 1.1875rem;
  font-weight: 700;
  line-height: 1.3;
}

.site-nav__contact a {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

.site-nav__contact a:hover {
  color: var(--nav-accent);
}

/* Cormorant 的数字高低不齐，号码改用正文的 Source Serif */
.site-nav__number {
  font-family: 'SourceSerif4', serif;
  font-size: 0.9em;
  font-weight: 400;
  font-variant-numeric: lining-nums;
  white-space: nowrap;
}

.site-nav__qr {
  display: block;
  width: 84px;
  height: 84px;
  border: 1px solid var(--nav-rule);
  border-radius: 4px;
  object-fit: cover;
}

.site-nav__menu-button:focus-visible,
.site-nav__trigger:focus-visible,
.site-nav__link:focus-visible,
.site-nav__contact a:focus-visible {
  outline: 2px solid var(--yunda-bark);
  outline-offset: 2px;
}

/* ---------- 平板与桌面：横向导航栏 ---------- */
@media (min-width: 768px) {
  .site-nav__menu-button {
    display: none;
  }

  .site-nav .site-nav__bar {
    position: static;
    display: flex;
    max-width: 64rem;
    height: 100%;
    justify-content: space-evenly;
    margin-inline: auto;
    padding: 0;
    overflow: visible;
    background: none;
    border: 0;
  }

  .site-nav__item {
    position: relative;
    display: flex;
    border: 0;
  }

  .site-nav__trigger {
    width: auto;
    min-height: 0;
    font-size: 1.125rem;
    white-space: nowrap;
  }

  .site-nav__trigger--current:not(.site-nav__trigger--open, :hover) {
    color: inherit;
  }

  .site-nav__trigger:hover {
    color: var(--nav-accent);
  }

  .site-nav__trigger::after {
    position: absolute;
    right: 0;
    bottom: 0.9rem;
    left: 0;
    height: 2px;
    background: var(--yunda-maple);
    content: '';
    transform: scaleX(0);
    transition: transform 200ms ease;
  }

  .site-nav__trigger--open::after,
  .site-nav__trigger--current::after {
    transform: scaleX(1);
  }

  .site-nav__chevron {
    width: 10px;
  }

  /* 左移一个内边距，框里的文字就和上面的栏目名左边对齐 */
  .site-nav__dropdown {
    position: absolute;
    top: 100%;
    left: -1.5rem;
    width: 19.5rem;
    max-height: calc(100dvh - var(--site-header-height) - 1rem);
    padding: 0.6rem 1.5rem 0.9rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--nav-panel);
    border-top: 2px solid var(--yunda-maple);
    box-shadow: 0 14px 30px rgba(60, 36, 21, 0.16);
  }

  .site-nav-drop-enter-active,
  .site-nav-drop-leave-active {
    transition: opacity 160ms ease;
  }

  .site-nav-drop-enter-from,
  .site-nav-drop-leave-to {
    opacity: 0;
  }

  /* 右边的位置放不下两列时，捐卵和捐精上下排 */
  .site-nav__item--donors .site-nav__columns {
    grid-template-columns: minmax(0, 1fr);
  }

  /* 最靠右的一栏，窄屏上收窄才不会超出屏幕 */
  .site-nav__item--about .site-nav__dropdown {
    width: 15.5rem;
    padding-right: 0.75rem;
  }

  .site-nav__contact {
    flex-direction: column;
    align-items: flex-start;
    font-size: 0.9375rem;
  }

  .site-nav__qr {
    width: 96px;
    height: 96px;
  }
}

@media (min-width: 1024px) {
  .site-nav__trigger {
    font-size: 1.3125rem;
  }

  .site-nav__item--about .site-nav__dropdown {
    width: 18rem;
    padding-right: 1.5rem;
  }

  .site-nav__contact {
    font-size: 1rem;
  }
}

@media (min-width: 1280px) {
  .site-nav__item--donors .site-nav__dropdown {
    width: 32rem;
  }

  .site-nav__item--donors .site-nav__columns {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 2rem;
  }

  .site-nav__item--about .site-nav__dropdown {
    width: 19.5rem;
  }

  .site-nav__contact {
    font-size: 1.0625rem;
  }
}

/* ---------- 中文 ---------- */
/* 思源宋体只有 400 和 700 两档，用常规体，避免为导航多下载一份粗体 */
:lang(zh) .site-nav__trigger,
:lang(zh) .site-nav__link,
:lang(zh) .site-nav__contact {
  font-weight: 400;
}

/* 汉字比同字号的 Cormorant 显大，字号相应收小 */
:lang(zh) .site-nav__trigger {
  font-size: 1.25rem;
}

@media (min-width: 768px) {
  :lang(zh) .site-nav__trigger {
    font-size: 1rem;
  }
}

@media (min-width: 1024px) {
  :lang(zh) .site-nav__trigger {
    font-size: 1.125rem;
  }
}

:lang(zh) .site-nav__link {
  font-size: 1rem;
}

:lang(zh) .site-nav__contact {
  font-size: 0.9375rem;
}

/* ---------- 动效 ---------- */
@media (prefers-reduced-motion: reduce) {
  .site-nav *,
  .site-nav *::after {
    transition: none !important;
  }
}
</style>

<style>
/* 手机菜单打开时锁住页面滚动 */
@media (max-width: 767px) {
  html.site-menu-open {
    overflow: hidden;
  }
}
</style>

<script setup>
import { computed } from 'vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import SiteNav from './SiteNav.vue'

const localePath = useLocalePath()
const homePath = computed(() => localePath('/'))
</script>

<template>
  <!-- 占位元素，防止内容被固定的 header 遮挡 -->
  <div class="site-header-space" />

  <header class="site-header site-chrome-theme">
    <NuxtLink :to="homePath" class="site-header__logo" aria-label="Yunda Surrogacy">
      <picture>
        <source srcset="/images/shared/brand/logo-horizontal.webp" type="image/webp">
        <img
          src="/images/shared/brand/logo-horizontal.png"
          alt="Yunda Surrogacy logo"
          width="132"
          height="44"
          decoding="async"
        >
      </picture>
    </NuxtLink>

    <SiteNav class="site-header__nav" />

    <div class="site-header__tools">
      <a
        href="mailto:kaylal@yundasurrogacy.com"
        class="site-header__email"
        :aria-label="$t('menu.emailYunda')"
        :title="$t('menu.emailYunda')"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      </a>
      <LanguageSwitcher />
    </div>
  </header>
</template>

<style scoped>
.site-header-space {
  width: 100%;
  height: var(--site-header-height);
}

/* 手机：左边 Logo，右边语言和三横线按钮；768px 起中间是横向导航栏。高度在 layout.css 里定 */
.site-header {
  /* 展开和悬停时的文字色：加深的 Maple，浅底上对比度够 4.5:1 */
  --nav-accent: color-mix(in srgb, var(--yunda-maple) 66%, var(--yunda-bark));
  --site-nav-font: 'Cormorant', 'SourceHanSerifCN', serif;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  display: grid;
  width: 100%;
  height: var(--site-header-height);
  grid-template-areas: 'logo tools nav';
  grid-template-columns: auto 1fr auto;
  grid-template-rows: 100%;
  align-items: center;
  padding-inline: 1.125rem;
  background: var(--yunda-petal);
  box-shadow: 0 2px 10px rgba(60, 36, 21, 0.08);
  color: var(--yunda-bark);
}

.site-header__logo {
  display: inline-flex;
  align-items: center;
  grid-area: logo;
}

.site-header__logo img {
  display: block;
  width: auto;
  height: 40px;
  object-fit: contain;
}

.site-header__nav {
  grid-area: nav;
}

.site-header__tools {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.25rem;
  grid-area: tools;
  margin-right: 0.5rem;
}

/* 手机上邮箱在菜单的 About 里 */
.site-header__email {
  display: none;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  transition: color 180ms ease;
}

.site-header__email:hover {
  color: var(--nav-accent);
}

.site-header__email:focus-visible,
.site-header__logo:focus-visible {
  outline: 2px solid var(--yunda-bark);
  outline-offset: 2px;
}

@media (min-width: 768px) {
  .site-header {
    grid-template-areas: 'logo nav tools';
    grid-template-columns: auto minmax(0, 1fr) auto;
    padding-inline: 1.5rem;
  }

  .site-header__nav {
    height: 100%;
  }

  .site-header__tools {
    margin-right: -0.375rem;
  }

  .site-header__email {
    display: inline-flex;
  }

  .site-header__logo img {
    height: 36px;
  }
}

@media (min-width: 1024px) {
  .site-header__logo img {
    height: 44px;
  }
}

@media (min-width: 1280px) {
  .site-header {
    padding-inline: 5rem;
  }
}
</style>

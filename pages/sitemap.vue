<script setup lang="ts">
import AppFooter from '@/components/base/AppFooter.vue'
import AppHeader from '@/components/base/AppHeader.vue'
import sitemapData from '@/data/sitemap-data.json'

const { locale } = useI18n()
const sections = computed(() => {
  const data = sitemapData?.sections || { en: [], zh: [] }
  return locale.value === 'zh' ? data.zh : data.en
})
const topSections = computed(() => sections.value.filter((section: any) => section.className !== 'section-blog'))
const blogSections = computed(() => sections.value.filter((section: any) => section.className === 'section-blog'))

const pageTitle = computed(() => (locale.value === 'zh' ? '网站地图' : 'Sitemap'))
const pageSubtitle = computed(() =>
  locale.value === 'zh'
    ? '按类别浏览准父母指南、代孕妈妈指南、资源与博客文章。'
    : 'Browse intended parent guides, surrogate guides, resources, and blog articles by category.',
)

useHead(() => ({
  title: `${pageTitle.value} | Yunda Surrogacy`,
}))
</script>

<template>
  <div class="sitemap-page">
    <AppHeader />
    <main class="sitemap-main">
      <div class="sitemap-container">
        <header class="sitemap-header">
          <h1>{{ pageTitle }}</h1>
          <p>{{ pageSubtitle }}</p>
        </header>

        <div class="sitemap-sections">
          <section
            v-for="section in topSections"
            :key="section.title"
            class="sitemap-section"
          >
            <h2>{{ section.title }}</h2>
            <ul>
              <li v-for="link in section.links" :key="link.href">
                <NuxtLink :to="link.href">
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </section>
        </div>

        <section
          v-for="section in blogSections"
          :key="section.title"
          class="sitemap-section sitemap-blog"
        >
          <h2>{{ section.title }}</h2>
          <ul>
            <li v-for="link in section.links" :key="link.href">
              <NuxtLink :to="link.href">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </section>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.sitemap-page {
  background: var(--yunda-petal);
  color: var(--yunda-bark);
}

.sitemap-main {
  padding: 48px 0 72px;
}

.sitemap-container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
  font-family: var(--font-text);
}

.sitemap-header {
  margin-bottom: 48px;
  text-align: center;
}

.sitemap-header h1 {
  margin: 0 0 12px;
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 500;
  line-height: 1.15;
}

.sitemap-header p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: rgba(60, 36, 21, 0.7);
}

/* Masonry-style columns: each section keeps its natural height, so short
   sections no longer leave blank rows next to long ones. */
.sitemap-sections {
  columns: 3;
  column-gap: 56px;
}

.sitemap-section {
  margin: 0 0 40px;
  break-inside: avoid;
}

.sitemap-section h2 {
  margin: 0 0 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(60, 36, 21, 0.15);
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
}

.sitemap-section ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.sitemap-section li {
  font-size: 16px;
  line-height: 1.5;
  break-inside: avoid;
}

.sitemap-section li + li {
  margin-top: 8px;
}

.sitemap-section a {
  color: var(--yunda-bark);
  text-decoration: none;
  transition: color 0.15s ease;
}

.sitemap-section a:hover,
.sitemap-section a:focus-visible {
  color: var(--yunda-maple);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.sitemap-section a:focus-visible {
  outline: 2px solid var(--yunda-maple);
  outline-offset: 2px;
  border-radius: 2px;
}

.sitemap-blog {
  margin-top: 8px;
  margin-bottom: 0;
}

.sitemap-blog ul {
  columns: 3;
  column-gap: 56px;
}

@media (max-width: 900px) {
  .sitemap-sections,
  .sitemap-blog ul {
    columns: 2;
    column-gap: 40px;
  }
}

@media (max-width: 600px) {
  .sitemap-main {
    padding: 32px 0 56px;
  }

  .sitemap-container {
    padding: 0 20px;
  }

  .sitemap-header {
    margin-bottom: 32px;
  }

  .sitemap-header h1 {
    font-size: 34px;
  }

  .sitemap-sections,
  .sitemap-blog ul {
    columns: 1;
  }

  .sitemap-section {
    margin-bottom: 32px;
  }

  .sitemap-section h2 {
    font-size: 22px;
  }

  .sitemap-section li + li {
    margin-top: 10px;
  }
}
</style>

<script setup>
const { locale, setLocale } = useI18n()

// 确保响应式更新
const currentLocale = computed(() => locale.value)
</script>

<template>
  <div
    class="language-switcher flex items-center text-lg text-[#271F18]"
  >
    <button
      type="button"
      class="min-h-11 px-1.5 transition-opacity hover:opacity-80"
      :class="{ 'font-bold': currentLocale === 'en' }"
      aria-label="English"
      :aria-pressed="currentLocale === 'en'"
      @click="setLocale('en')"
    >
      EN
    </button>
    <span class="text-black/35" aria-hidden="true">/</span>
    <button
      type="button"
      class="min-h-11 px-1.5 transition-opacity hover:opacity-80"
      :class="{ 'font-bold': currentLocale === 'zh' }"
      aria-label="简体中文"
      :aria-pressed="currentLocale === 'zh'"
      @click="setLocale('zh')"
    >
      CN
    </button>
  </div>
</template>

<style scoped>
.language-switcher {
  font-family: var(--site-nav-font, 'Cormorant', serif);
}
</style>

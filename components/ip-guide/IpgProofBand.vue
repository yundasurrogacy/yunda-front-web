<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

/**
 * 准父母指南三页（费用 / 流程 / 法律保险托管）共用的信任证明带（2026-12-12，竞品对标第 1、4 项，用户已批准）。
 * - 数字：用户 2026-12-11 确认，服务 300+ 家庭、完成 150+ 段代孕旅程；2026-12-23 确认公司自 2020 年开始，
 *   所以“5 年”改写成起始年份，不用每年改。
 *   “满意度 9.5/10”在能说明统计方式之前不展示。
 * - ASRM：用户 2026-12-10 批准的说法是 “Yunda Surrogacy is an ASRM member”，只写 member，不写 certified。
 * - 机构 logo、链接和尺寸与首页 components/home/StatsSection.vue 相同（用户 2026-12-10 确认可署名，ASRM logo 有书面授权）；
 *   标题沿用首页的 home.associationSection.title。机构有变动时两处一起改。
 * 样式在 assets/css/ip-guide.css 的 .ipg-proof*。
 * 默认插槽（可选，2026-12-13 第三批第 3 项）：放页面自己原有的一句说明，显示在标题下方；
 * /be-parents 用它保留原合作机构栏那句话。不传插槽时输出与之前完全相同。
 */
withDefaults(defineProps<{ tone?: 'paper' | 'cream' | 'sand' }>(), { tone: 'sand' })

const { locale, t } = useI18n()

const stats = computed(() => locale.value === 'zh'
  ? [
      { value: '300+', label: '服务家庭' },
      { value: '150+', label: '完成的代孕旅程' },
      { value: '2020', label: '年开始协调代孕旅程' },
      { value: 'ASRM', label: '美国生殖医学会（ASRM）会员' },
    ]
  : [
      { value: '300+', label: 'families served' },
      { value: '150+', label: 'surrogacy journeys completed' },
      { value: '2020', label: 'the year we started coordinating journeys' },
      { value: 'ASRM', label: 'Member of the American Society for Reproductive Medicine' },
    ])

const partners = [
  { name: 'ASRM', logo: '/images/shared/associations/asrm.svg', url: 'https://www.asrm.org/', width: 300, height: 120 },
  { name: 'MHB', logo: '/images/shared/associations/men-having-babies.webp', url: 'https://surrogacyadvisor.menhavingbabies.org/providers/583?back=public.directory_agency', width: 230, height: 113 },
  { name: 'RESOLVE', logo: '/images/shared/associations/resolve.webp', url: 'https://resolve.org/about-us/team/corporate-council/', width: 600, height: 600, logoClass: 'scale-110' },
  { name: 'ART', logo: '/images/shared/associations/art-risk.webp', url: 'https://artrisksolutions.com/', width: 694, height: 206 },
  { name: 'SeedTrust', logo: '/images/shared/associations/seedtrust.webp', url: 'https://seedtrustescrow.com/', width: 2000, height: 1139, logoClass: 'scale-120' },
  { name: 'ClarityTrust', logo: '/images/shared/associations/claritytrust.svg', url: 'https://www.claritytrustservices.com/', width: 142, height: 48 },
]
</script>

<template>
  <section class="ipg-band ipg-proof" :class="`ipg-band--${tone}`" aria-labelledby="ipg-proof-title">
    <div class="ipg-wrap">
      <h2 id="ipg-proof-title" class="ipg-h2 ipg-proof__title">
        {{ t('home.associationSection.title') }}
      </h2>
      <p v-if="$slots.default" class="ipg-small ipg-proof__note">
        <slot />
      </p>
      <ul class="ipg-proof__stats">
        <li v-for="stat in stats" :key="stat.label" class="ipg-proof__stat">
          <span class="ipg-proof__value">{{ stat.value }}</span>
          <span class="ipg-proof__label">{{ stat.label }}</span>
        </li>
      </ul>
      <ul class="ipg-proof__logos">
        <li v-for="partner in partners" :key="partner.name">
          <a
            :href="partner.url"
            target="_blank"
            rel="noopener noreferrer"
            class="ipg-proof__logo"
          >
            <img
              :src="partner.logo"
              :alt="partner.name"
              :class="partner.logoClass"
              :width="partner.width"
              :height="partner.height"
              loading="lazy"
              decoding="async"
            >
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
interface SourceLink {
  label: string
  href?: string
}

// 2026-12-12：新增两个可选参数 reviewerImage / reviewerHref（审阅人头像和简介链接）。
// 不传时输出和原来完全一样，所以其他页面不受影响；目前只有准父母指南三页传入。
defineProps<{
  updated: string
  reviewedBy: string
  note: string
  sources?: SourceLink[]
  reviewerImage?: string
  reviewerImageSrcset?: string
  reviewerHref?: string
}>()
</script>

<template>
  <section class="bg-[color-mix(in_srgb,var(--yunda-sky)_18%,var(--yunda-petal)_82%)] px-5 py-6">
    <div class="mx-auto max-w-320 border border-[var(--yunda-bark)]/10 rounded-2 bg-white/70 px-5 py-4 text-[var(--yunda-bark)] shadow-[0_10px_28px_rgba(61,42,31,0.06)] lg:px-7">
      <div class="grid gap-3 text-sm leading-relaxed md:grid-cols-[0.9fr_1.4fr] md:items-start">
        <div class="font-semibold space-y-1">
          <p>{{ updated }}</p>
          <p v-if="!reviewerImage && !reviewerHref">
            {{ reviewedBy }}
          </p>
          <p v-else class="seo-trust-reviewer flex items-center gap-2.5">
            <img
              v-if="reviewerImage"
              :src="reviewerImage"
              :srcset="reviewerImageSrcset"
              alt=""
              width="40"
              height="40"
              class="h-10 w-10 shrink-0 rounded-full object-cover"
              loading="lazy"
              decoding="async"
            >
            <NuxtLink
              v-if="reviewerHref"
              :to="reviewerHref"
              class="underline decoration-[var(--yunda-bark)]/25 underline-offset-3 transition hover:decoration-[var(--yunda-maple)]"
            >
              {{ reviewedBy }}
            </NuxtLink>
            <span v-else>{{ reviewedBy }}</span>
          </p>
        </div>
        <div class="space-y-3">
          <p class="text-[var(--yunda-bark)]/78">
            {{ note }}
          </p>
          <div v-if="sources?.length" class="flex flex-wrap gap-2">
            <template v-for="source in sources" :key="source.label">
              <NuxtLink
                v-if="source.href?.startsWith('/')"
                :to="source.href"
                class="border border-[var(--yunda-bark)]/15 rounded-full px-3 py-1 text-xs text-[var(--yunda-bark)]/80 font-semibold transition hover:border-[var(--yunda-maple)]/50 hover:text-[var(--yunda-maple)]"
              >
                {{ source.label }}
              </NuxtLink>
              <a
                v-else-if="source.href"
                :href="source.href"
                target="_blank"
                rel="noopener noreferrer"
                class="border border-[var(--yunda-bark)]/15 rounded-full px-3 py-1 text-xs text-[var(--yunda-bark)]/80 font-semibold transition hover:border-[var(--yunda-maple)]/50 hover:text-[var(--yunda-maple)]"
              >
                {{ source.label }}
              </a>
              <span
                v-else
                class="border border-[var(--yunda-bark)]/10 rounded-full px-3 py-1 text-xs text-[var(--yunda-bark)]/65 font-semibold"
              >
                {{ source.label }}
              </span>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

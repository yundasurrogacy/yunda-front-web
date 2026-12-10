<script setup lang="ts">
/**
 * Trust block under a blog article body (ticket TM-3, TM-4, TM-5).
 * The page passes only real data from data/blog-trust.json; each part renders
 * only when its data exists. The data-blog-trust markers are read by
 * scripts/verify-blog-trust.cjs after the build.
 */
interface BlogTrustSourceItem {
  label: string
  url: string
  checked: string
  checkedText: string
}

interface BlogTrustReviewItem {
  name: string
  role: string
  credential: string
  scope: string
  date: string
  dateText: string
}

interface BlogTrustLabels {
  sourcesTitle: string
  sourceChecked: string
  reviewerTitle: string
  reviewScope: string
  reviewDate: string
}

defineProps<{
  sources: BlogTrustSourceItem[]
  review: BlogTrustReviewItem | null
  disclaimer: string
  labels: BlogTrustLabels
}>()
</script>

<template>
  <div class="mt-8 border-t border-[var(--yunda-bark)]/12 pt-6 text-[var(--yunda-bark)] space-y-5">
    <section
      v-if="review"
      class="rounded-[8px] bg-[var(--yunda-petal)]/45 p-4 md:p-5"
      data-blog-trust="reviewer"
      aria-labelledby="blog-trust-reviewer"
    >
      <h2 id="blog-trust-reviewer" class="text-xs text-[var(--yunda-maple)] font-bold tracking-[0.14em] uppercase">
        {{ labels.reviewerTitle }}
      </h2>
      <p class="mt-2 text-base font-semibold leading-7">
        {{ review.role ? `${review.name}, ${review.role}` : review.name }}
      </p>
      <p v-if="review.credential" class="mt-1 text-sm text-[var(--yunda-bark)]/78 leading-6">
        {{ review.credential }}
      </p>
      <p v-if="review.scope" class="mt-1 text-sm text-[var(--yunda-bark)]/78 leading-6">
        {{ labels.reviewScope }}: {{ review.scope }}
      </p>
      <p v-if="review.date" class="mt-1 text-sm text-[var(--yunda-bark)]/78 leading-6">
        {{ labels.reviewDate }} <time :datetime="review.date">{{ review.dateText }}</time>
      </p>
    </section>

    <section v-if="sources.length" data-blog-trust="sources" aria-labelledby="blog-trust-sources">
      <h2 id="blog-trust-sources" class="text-xs text-[var(--yunda-maple)] font-bold tracking-[0.14em] uppercase">
        {{ labels.sourcesTitle }}
      </h2>
      <ol class="mt-3 list-decimal pl-5 text-sm text-[var(--yunda-bark)]/80 leading-6 space-y-2">
        <li v-for="source in sources" :key="source.url">
          <a
            :href="source.url"
            target="_blank"
            rel="noopener noreferrer"
            data-blog-trust-source
            class="text-[var(--yunda-bark)] font-semibold underline underline-offset-3 transition hover:text-[var(--yunda-maple)]"
          >{{ source.label }}</a>
          <span v-if="source.checked" class="text-[var(--yunda-bark)]/60">
            · {{ labels.sourceChecked }} <time :datetime="source.checked">{{ source.checkedText }}</time>
          </span>
        </li>
      </ol>
    </section>

    <p
      v-if="disclaimer"
      class="border border-[var(--yunda-maple)]/20 rounded-[8px] bg-[var(--yunda-petal)]/35 px-4 py-3 text-sm text-[var(--yunda-bark)]/78 leading-6"
      data-blog-trust="ymyl-disclaimer"
    >
      {{ disclaimer }}
    </p>
  </div>
</template>

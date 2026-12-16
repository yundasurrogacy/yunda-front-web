<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const introVideo = ref<HTMLVideoElement | null>(null)
const heroSection = ref<HTMLElement | ComponentPublicInstance | null>(null)
const isMuted = ref(true)
const isMobile = ref(false)
const isPlaying = ref(false)
const videoReady = ref(false)
let visibilityObserver: IntersectionObserver | null = null

useHead({
  link: [{
    rel: 'preload',
    as: 'image',
    href: '/videos/hero-poster.webp',
    fetchpriority: 'high',
  }],
})

const DESKTOP_VIDEO_SRC = 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/yunda_opening_pc.mp4'
const MOBILE_VIDEO_SRC = 'https://qiniu-resources.weweknow.com/yundasurrogacy-1/static/yunda_opening_mobile.mp4'

const videoSource = computed(() => {
  return isMobile.value ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC
})

function updateDeviceState() {
  if (typeof window === 'undefined') {
    return
  }
  isMobile.value = window.innerWidth < 768
}

function handlePlay() {
  isPlaying.value = true
}

function handlePause() {
  isPlaying.value = false
}

function resumeVideo() {
  if (!introVideo.value)
    return
  introVideo.value.muted = isMuted.value
  introVideo.value.play().catch(() => {
    isPlaying.value = false
  })
}

function pauseVideo() {
  if (!introVideo.value)
    return
  introVideo.value.pause()
  isPlaying.value = false
}

function resolveHeroElement(): HTMLElement | null {
  const target = heroSection.value
  if (!target)
    return null
  if (target instanceof HTMLElement)
    return target
  return (target as ComponentPublicInstance<{ $el?: HTMLElement }>).$el ?? null
}

function setupVisibilityObserver() {
  const element = resolveHeroElement()
  if (typeof window === 'undefined' || !element)
    return

  visibilityObserver?.disconnect()
  visibilityObserver = new IntersectionObserver((entries) => {
    const entry = entries[0]
    if (!entry)
      return
    if (entry.isIntersecting)
      resumeVideo()
    else
      pauseVideo()
  }, {
    threshold: 0.5,
  })
  visibilityObserver.observe(element)
}

function startVideo() {
  videoReady.value = true
  nextTick(() => {
    if (!introVideo.value)
      return
    introVideo.value.muted = isMuted.value
    introVideo.value.load()
    resumeVideo()
  })
}

function scheduleVideo() {
  const afterLoad = () => {
    if ('requestIdleCallback' in window)
      requestIdleCallback(() => startVideo(), { timeout: 1200 })
    else
      setTimeout(startVideo, 400)
  }
  if (document.readyState === 'complete')
    afterLoad()
  else
    window.addEventListener('load', afterLoad, { once: true })
}

onMounted(() => {
  updateDeviceState()
  window.addEventListener('resize', updateDeviceState)
  nextTick(() => setupVisibilityObserver())
  scheduleVideo()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateDeviceState)
  visibilityObserver?.disconnect()
})

watch(isMuted, (value) => {
  if (!introVideo.value) {
    return
  }
  introVideo.value.muted = value
  if (!value) {
    introVideo.value.play().catch(() => {
      isMuted.value = true
    })
  }
})

watch(videoSource, () => {
  if (!videoReady.value)
    return
  nextTick(() => {
    if (!introVideo.value)
      return
    introVideo.value.muted = isMuted.value
    introVideo.value.load()
    resumeVideo()
  })
})

function toggleMute() {
  isMuted.value = !isMuted.value
}
</script>

<template>
  <section ref="heroSection" class="hero-section">
    <div class="video-wrapper">
      <video
        v-if="videoReady"
        :key="videoSource"
        ref="introVideo"
        class="video-element"
        :src="videoSource"
        aria-label="Yunda Surrogacy homepage introduction video"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        poster="/videos/hero-poster.webp"
        @loadedmetadata="resumeVideo"
        @canplay="resumeVideo"
        @play="handlePlay"
        @pause="handlePause"
      />
      <img
        v-show="!isPlaying"
        src="/videos/hero-poster.webp"
        alt=""
        aria-hidden="true"
        class="video-element"
        width="1280"
        height="720"
        fetchpriority="high"
        decoding="async"
      >
      <button
        v-if="!isPlaying"
        type="button"
        class="play-toggle"
        aria-label="播放视频"
        @click="resumeVideo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      </button>
      <button
        type="button"
        class="mute-toggle"
        :aria-label="isMuted ? '开启声音' : '关闭声音'"
        @click="toggleMute"
      >
        <svg
          v-if="isMuted"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="mute-icon"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="mute-icon"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
        </svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  width: 100%;
  overflow: hidden;
  background-color: #000;
}

.video-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
}

@media (max-width: 767px) {
  .video-wrapper {
    aspect-ratio: 9 / 15.2;
    max-height: calc(100svh - var(--site-header-height));
  }
}

.video-element {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.play-toggle {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 4rem;
  height: 4rem;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.5);
  background-color: rgba(0, 0, 0, 0.45);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
  cursor: pointer;
  transition: all 0.25s ease;
}

.play-toggle:hover {
  background-color: rgba(0, 0, 0, 0.65);
  transform: translate(-50%, -50%) scale(1.05);
}

.mute-toggle {
  position: absolute;
  right: 1.5rem;
  bottom: 1.5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, var(--yunda-petal) 45%, transparent);
  background-color: color-mix(in srgb, var(--yunda-bark) 72%, transparent);
  backdrop-filter: blur(8px);
  color: var(--yunda-petal);
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    transform 0.3s ease;
  box-shadow: 0 2px 8px rgba(60, 36, 21, 0.2);
}

.mute-toggle:hover {
  background-color: color-mix(in srgb, var(--yunda-maple) 88%, var(--yunda-bark) 12%);
  border-color: color-mix(in srgb, var(--yunda-petal) 55%, transparent);
  box-shadow: 0 4px 12px rgba(60, 36, 21, 0.28);
  transform: scale(1.05);
}

.mute-toggle:active {
  transform: scale(0.95);
}

.mute-icon {
  width: 20px;
  height: 20px;
  stroke: var(--yunda-petal);
}
</style>

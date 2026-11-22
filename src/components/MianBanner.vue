<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

import { useBannerStore } from '@/stores/banner'

const bannerStore = useBannerStore()
const intervalId = ref(null)

function startRotation() {
  stopRotation()
  intervalId.value = window.setInterval(bannerStore.next, 5000)
}

function stopRotation() {
  if (intervalId.value !== null) {
    window.clearInterval(intervalId.value)
    intervalId.value = null
  }
}

function selectBanner(index) {
  bannerStore.setIndex(index)
  startRotation()
}

onMounted(startRotation)
onBeforeUnmount(stopRotation)
</script>

<template>
  <section
    class="relative h-115 overflow-hidden bg-slate-950 sm:h-140 lg:h-162.5"
    aria-label="Featured podcast episodes"
    @mouseenter="stopRotation"
    @mouseleave="startRotation"
    @focusin="stopRotation"
    @focusout="startRotation"
  >
    <Transition name="banner-fade" mode="out-in">
      <img
        :key="bannerStore.currentIndex"
        :src="bannerStore.banners[bannerStore.currentIndex].image"
        :alt="bannerStore.banners[bannerStore.currentIndex].title"
        class="absolute inset-0 h-full w-full object-cover"
      />
    </Transition>

    <div class="absolute inset-0 bg-linear-to-r from-black/75 via-black/30 to-transparent"></div>

    <div class="relative mx-auto flex h-full max-w-7xl items-center px-5 sm:px-10 md:px-14">
      <Transition name="copy-fade" mode="out-in">
        <div
          :key="bannerStore.currentIndex"
          class="max-w-xl text-white"
        >
          <p class="mb-4 text-xs font-bold tracking-[0.24em] text-[#AAB91E] sm:text-sm">
            {{ bannerStore.banners[bannerStore.currentIndex].eyebrow }}
          </p>
          <h1 class="text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            {{ bannerStore.banners[bannerStore.currentIndex].title }}
          </h1>
          <button
            type="button"
            class="mt-8 h-12 rounded bg-[#AAB91E] px-6 text-sm font-bold text-black transition hover:bg-[#bdcb32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Start listening
          </button>
        </div>
      </Transition>
    </div>

    <button
      type="button"
      class="absolute top-1/2 left-4 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
      aria-label="Previous banner"
      @click="bannerStore.previous"
    >
      <span aria-hidden="true">&#8249;</span>
    </button>
    <button
      type="button"
      class="absolute top-1/2 right-4 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
      aria-label="Next banner"
      @click="bannerStore.next"
    >
      <span aria-hidden="true">&#8250;</span>
    </button>

    <div class="absolute right-0 bottom-6 left-0 flex justify-center gap-2">
      <button
        v-for="(banner, index) in bannerStore.banners"
        :key="banner.title"
        type="button"
        class="h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        :class="bannerStore.currentIndex === index ? 'w-8 bg-[#AAB91E]' : 'w-2 bg-white/70'"
        :aria-label="`Show banner ${index + 1}`"
        :aria-current="bannerStore.currentIndex === index ? 'true' : undefined"
        @click="selectBanner(index)"
      ></button>
    </div>
  </section>
</template>

<style scoped>
.banner-fade-enter-active,
.banner-fade-leave-active,
.copy-fade-enter-active,
.copy-fade-leave-active {
  transition:
    opacity 500ms ease,
    transform 500ms ease;
}

.banner-fade-enter-from,
.banner-fade-leave-to,
.copy-fade-enter-from,
.copy-fade-leave-to {
  opacity: 0;
}

.copy-fade-enter-from {
  transform: translateY(12px);
}

.copy-fade-leave-to {
  transform: translateY(-12px);
}
</style>
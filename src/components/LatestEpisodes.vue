<script setup>
import icons from '@/assets/icons/iocns'
import image from '@/assets/images/image'
import string from '@/assets/strings/string'
import Container from '@/layouts/Container.vue'
import { useLatestEpisodeStore } from '@/stores/latestEpisode'
import AppButton from './app-components/AppButton.vue'
import { ref } from 'vue'

const bannerIcons = [icons.youtube, icons.i, icons.spotify]
const latestEpisodeStore = useLatestEpisodeStore()
const visibleEpisodeCount = ref(3)

function loadMoreEpisodes() {
  visibleEpisodeCount.value = Math.min(
    visibleEpisodeCount.value + 3,
    latestEpisodeStore.episodes.length,
  )
}
</script>

<template>
  <Container>
    <div class="flex items-center flex-col gap-14 mt-14">
      <div class="flex w-40 h-0.5 self-start bg-[#9C9797]">
        <!--divider-->
      </div>
      <h2 class="self-start text-[38px] sm:text-[60px] text-[#333333]">
        {{ string.latestPodcast }}
      </h2>
      <div
        class="relative flex flex-col gap-4 overflow-hidden rounded-lg bg-[#AAB91E] p-[40px_8px_40px_8px] sm:flex-row sm:rounded-3xl sm:p-[88px_40px_88px] w-full h-157 sm:h-104"
      >
        <!--show new podcast banner-->
        <div class="flex items-center">
          <img
            class="w-full h-60 sm:w-[359.18px] sm:h-60"
            :src="image.podcastBanner"
            alt="Podcast banner"
          />
        </div>
        <div class="flex flex-col items-start gap-4 sm:w-3xl sm:h-38.75">
          <h2 class="text-[32px] font-normal text-[#000000] text-wrap">
            {{ string.latestBaneerTitle }}
          </h2>
          <p class="text-[14px] font-normal text-[#000000] sm:text-[18px] sm:text-[#4F4F4F]">
            {{ string.latestBaneerDesc }}
          </p>
          <div class="flex w-41.5 h-8 gap-8 items-center">
            <!--logo sections-->
            <img
              class="w-9 h-6.5"
              v-for="(icon, index) in bannerIcons"
              :key="index"
              :src="icon"
              alt="Podcast platform icon"
            />
          </div>
        </div>
        <div class="pointer-events-none absolute top-0 right-0 h-50 w-65.75">
          <!--box roban-->
          <div class="absolute left-14.25 top-12 h-10 w-60 rotate-38 bg-black"></div>
          <img class="relative z-10 h-50 w-65.75 max-w-none" :src="image.frame707" alt="" />
        </div>
      </div>
      <div id="latest-episodes-list" class="flex w-full flex-col gap-14">
        <!--show new podcasts-->
        <div
          v-for="podcast in latestEpisodeStore.episodes.slice(0, visibleEpisodeCount)"
          :key="podcast.id"
          class="flex w-full flex-col gap-6 sm:flex-row"
        >
          <div class="flex w-full shrink-0 items-center sm:w-80">
            <!--podcast banner-->
            <img
              class="h-60 w-full rounded-lg object-cover"
              :src="podcast.image"
              :alt="podcast.title"
            />
          </div>
          <div class="flex min-w-0 flex-col gap-4">
            <!--podcast informations-->
            <h3 class="text-xl font-semibold text-[#333333]">{{ podcast.title }}</h3>
            <p v-if="podcast.description" class="text-sm text-[#4F4F4F] sm:text-base">
              {{ podcast.description }}
            </p>
            <div class="flex w-41.5 h-8 gap-8 items-center">
              <!--logo sections-->
              <img
                class="w-9 h-6.5"
                v-for="(icon, index) in bannerIcons"
                :key="index"
                :src="icon"
                alt="Podcast platform icon"
              />
            </div>
          </div>
        </div>
      </div>
      <AppButton
        v-if="visibleEpisodeCount < latestEpisodeStore.episodes.length"
        aria-controls="latest-episodes-list"
        button-class="inline-flex items-center justify-center rounded-lg bg-[#AAB91E] px-5 py-2.5 font-medium text-black transition-colors hover:bg-[#bdcb32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB91E] disabled:cursor-not-allowed disabled:opacity-50"
        @click="loadMoreEpisodes"
      >
        Load more episodes
      </AppButton>
    </div>
  </Container>
</template>

<script setup>
import Container from '@/layouts/Container.vue'
import Divider from './app-components/Divider.vue'
import string from '@/assets/strings/string.js'
import image from '@/assets/images/image.js'
import { useRenownedGuestsStore } from '@/stores/renownedGuests'

const guardians = [
  { id: '1', name: 'Joshua Turbo', image: image.gurdian1 },
  { id: '2', name: 'Jenna Walsh', image: image.gurdian2 },
  { id: '3', name: 'Tony Montana', image: image.gurdian3 },
]
const renownedGuestsStore = useRenownedGuestsStore()
</script>

<template>
  <section class="w-full bg-[#111111] py-12 sm:py-16 lg:py-20" aria-labelledby="guardians-heading">
    <Container>
      <div class="flex flex-col gap-5">
        <Divider class="bg-[#9C9797]" />
        <h2
          id="guardians-heading"
          class="text-3xl leading-tight font-normal text-white sm:text-4xl lg:text-6xl"
        >
          {{ string.guardians }}
        </h2>
        <ul
          class="mt-5 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          <li v-for="guardian in guardians" :key="guardian.id">
            <img
              class="block h-auto w-full rounded-xl"
              :src="guardian.image"
              :alt="`${guardian.name}, podcast host`"
              loading="lazy"
            />
          </li>
        </ul>
      </div>
    </Container>
  </section>
  <section
    class="relative w-full bg-cover bg-center bg-no-repeat"
    :style="{ backgroundImage: `url(${image.studio})` }"
    aria-labelledby="studio-title"
  >
    <div
      class="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent"
      aria-hidden="true"
    ></div>
    <Container
      class="relative flex min-h-100 items-end pb-8 sm:min-h-130 sm:pb-12 lg:min-h-160 lg:pb-16"
    >
      <div class="w-full max-w-2xl">
        <blockquote class="text-base leading-relaxed text-white sm:text-xl lg:text-2xl">
          {{ string.studioText }}
        </blockquote>
        <h2 id="studio-title" class="mt-4 text-base font-semibold text-[#AAB91E] sm:text-lg">
          {{ string.studioTitle }}
        </h2>
      </div>
    </Container>
  </section>
  <section
    class="w-full bg-[#111111] py-12 sm:py-16 lg:py-20"
    aria-labelledby="renowned-guests-heading"
  >
    <Container>
      <div class="flex flex-col gap-5">
        <Divider class="bg-[#9C9797]" />
        <h2
          id="renowned-guests-heading"
          class="text-3xl leading-tight font-normal text-white sm:text-4xl lg:text-6xl"
        >
          {{ string.renownedGuests }}
        </h2>
        <ul
          class="mt-5 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          <li v-for="guest in renownedGuestsStore.guests" :key="guest.id">
            <img
              class="block h-auto w-full rounded-xl"
              :src="guest.image"
              :alt="`Renowned podcast guest ${guest.id}`"
              loading="lazy"
            />
          </li>
        </ul>
      </div>
    </Container>
  </section>
</template>

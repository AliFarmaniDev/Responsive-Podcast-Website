<script setup>
import iocns from '@/assets/icons/iocns'
import string from '@/assets/strings/string'
import Container from '@/layouts/Container.vue'

const platforms = [
    {
        id: '1',
        icons: iocns.spotify,
        title: string.spotify,
    },
    {
        id: "2",
        icons: iocns.youtube,
        title: string.youtube
    },
    {
        id: "3",
        icons: iocns.googleProduct,
        title: string.googleProducts
    },
    {
        id: "4",
        icons: iocns.i,
        title: string.applePodcast
    },
    {
        id: "5",
        icons: iocns.deezer,
        title: string.deezer
    },
    {
        id: "6",
        icons: iocns.i,
        title: string.audioMack
    }
]
</script>

<template>
    <section class="mt-14 w-full bg-[#AAB91E] py-12 sm:py-16 lg:py-20" aria-labelledby="platforms-heading">
        <Container>
            <div class="flex flex-col">
                <div class="flex flex-col gap-5 sm:gap-6">
                    <div class="h-0.5 w-24 bg-[#333333] sm:w-40"></div>
                    <h2 id="platforms-heading" class="max-w-3xl text-4xl leading-tight font-normal text-[#212121] sm:text-5xl lg:text-6xl">
                        {{ string.AvailableonthesePlatforms }}
                    </h2>
                </div>
                <ul class="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
                    <li
                        v-for="platform in platforms"
                        :key="platform.id"
                        class="flex min-h-20 items-center gap-4 rounded-xl border border-black/5 bg-white/35 px-5 py-4 text-[#212121] transition duration-200 hover:-translate-y-0.5 hover:bg-white/55 hover:shadow-sm"
                    >
                        <img class="h-12 w-12 shrink-0 object-contain" :src="platform.icons" :alt="`${platform.title} logo`">
                        <span class="text-base font-medium sm:text-lg">{{ platform.title }}</span>
                    </li>
                </ul>
            </div>
        </Container>
    </section>
</template>

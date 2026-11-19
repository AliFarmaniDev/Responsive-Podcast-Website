<script setup>
import Container from '@/layouts/Container.vue'
import MainMenu from './MainMenu.vue'
import AppButton from './app-components/AppButton.vue'
</script>

<template>
  <header class="bg-black">
    <Container>
      <div class="flex h-16 w-full items-center justify-between md:h-20">
        <div class="flex shrink-0 items-center whitespace-nowrap">
          <span class="text-base text-white sm:text-2xl">ADULTING</span>
          <span class="text-base font-bold text-white sm:text-2xl">AVENUE</span>
        </div>

        <MainMenu />

        <div class="hidden items-center justify-center sm:flex">
          <AppButton
            button-class="h-12 w-[168px] rounded bg-[#AAB91E] px-4 text-xs font-normal text-black"
          >
            Listen Now
          </AppButton>
        </div>
      </div>
    </Container>
  </header>
</template>

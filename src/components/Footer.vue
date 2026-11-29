<script setup>
import Container from '@/layouts/Container.vue'
import string from '@/assets/strings/string.js'
</script>

<template>
  <footer class="w-full bg-[#111111] text-white">
    <Container>
      <div class="py-14 sm:py-16 lg:min-h-[420px] lg:py-24">
        <div class="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3">
          <div>
            <p class="text-base text-[#F4F4F4] sm:text-lg">{{ string.partnerWithUs }}</p>
            <a
              class="mt-4 block text-xl font-bold text-[#AAB91E] transition hover:text-[#C8DB26] sm:text-2xl"
              :href="`mailto:${string.partnerEmail}`"
            >
              {{ string.partnerEmail }}
            </a>
          </div>

          <div>
            <p class="text-base text-[#F4F4F4] sm:text-lg">{{ string.joinUs }}</p>
            <a
              class="mt-4 block text-xl font-bold text-[#AAB91E] transition hover:text-[#C8DB26] sm:text-2xl"
              :href="`mailto:${string.careersEmail}`"
            >
              {{ string.careersEmail }}
            </a>
          </div>

          <div>
            <p class="text-base text-[#F4F4F4] sm:text-lg">{{ string.visitUs }}</p>
            <address class="mt-4 text-xl leading-tight font-bold not-italic text-[#AAB91E] sm:text-2xl lg:text-3xl">
              {{ string.addressLine1 }}
              <br />
              {{ string.addressLine2 }}
              <br />
              {{ string.addressLine3 }}
            </address>
          </div>
        </div>

        <div
          class="mt-16 flex flex-col gap-8 border-t border-white/5 pt-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between lg:mt-24"
        >
          <p class="whitespace-nowrap text-lg sm:text-xl">
            {{ string.brandName }} <span class="font-bold">{{ string.brandHighlight }}</span>
          </p>
          <a
            class="text-sm text-white transition hover:text-[#AAB91E] sm:text-base"
            href="#"
          >
            {{ string.privacyPolicy }}
          </a>
        </div>
      </div>
    </Container>
  </footer>
</template>
<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const menus = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/guest' },
]

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <div>
    <nav class="hidden items-center gap-8 md:flex lg:gap-16" aria-label="Main navigation">
      <RouterLink
        v-for="menu in menus"
        :key="menu.path"
        class="text-base text-white transition-colors hover:text-[#AAB91E]"
        :to="menu.path"
      >
        {{ menu.name }}
      </RouterLink>
    </nav>

    <button
      class="inline-flex h-11 w-11 items-center justify-center rounded text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
      type="button"
      :aria-expanded="isMenuOpen"
      aria-controls="mobile-navigation"
      :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
      @click="isMenuOpen = !isMenuOpen"
    >
      <svg
        class="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path v-if="isMenuOpen" d="M6 6l12 12M18 6L6 18" />
        <path v-else d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>

    <nav
      v-if="isMenuOpen"
      id="mobile-navigation"
      class="fixed inset-x-0 top-16 z-50 border-t border-white/10 bg-black px-5 py-5 md:hidden"
      aria-label="Mobile navigation"
    >
      <div class="flex flex-col gap-5">
        <RouterLink
          v-for="menu in menus"
          :key="menu.path"
          class="text-base text-white transition-colors hover:text-[#AAB91E]"
          :to="menu.path"
          @click="closeMenu"
        >
          {{ menu.name }}
        </RouterLink>
      </div>
    </nav>
  </div>
</template>

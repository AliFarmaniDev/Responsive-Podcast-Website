<script setup>
import Container from '@/layouts/Container.vue'
import image from '@/assets/images/image.js'
</script>

<template>
  <section
    class="relative flex w-full items-center justify-center bg-cover bg-center bg-no-repeat px-4 py-12 sm:px-8 sm:py-16 lg:min-h-150 lg:px-10 lg:py-20"
    :style="{ backgroundImage: `url(${image.contactUs})` }"
    aria-labelledby="newsletter-heading"
  >
    <Container>
      <div
        class="mx-auto flex w-full max-w-270 flex-col items-center rounded-[10px] bg-[#AAB91E] px-5 py-10 text-center text-[#252525] sm:px-10 sm:py-14 lg:px-16 lg:py-16"
      >
        <span
          class="mb-6 block h-px w-28 bg-[#252525] sm:w-32"
          aria-hidden="true"
        ></span>

        <h2
          id="newsletter-heading"
          class="text-3xl leading-tight font-black sm:text-4xl lg:text-5xl"
        >
          Stay Ahead, Stay Informed!
        </h2>

        <p class="mt-6 max-w-2xl text-sm leading-6 sm:text-base sm:leading-7 lg:text-lg">
          Our newsletter is packed with insights, inspiration, and expert advice; it's the ultimate
          <br class="hidden sm:block" />
          tool for leveling up your life.
          <br />
          Don't miss out - sign up today!
        </p>

        <form
          class="mt-8 flex w-full max-w-205 flex-col gap-3 sm:flex-row sm:gap-4"
          @submit.prevent
        >
          <label class="sr-only" for="newsletter-email">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            placeholder="Enter your email"
            class="h-14 min-w-0 flex-1 rounded-[3px] border border-black/5 bg-white px-5 text-sm text-[#252525] outline-none placeholder:text-[#777777] focus:ring-2 focus:ring-[#252525]/50 sm:h-16 sm:text-base"
          />
          <button
            type="submit"
            class="h-14 shrink-0 rounded-[3px] bg-[#252525] px-7 text-sm font-medium text-white transition hover:bg-black focus:outline-none focus:ring-2 focus:ring-black/50 sm:h-16 sm:min-w-36"
          >
            Sign Up
          </button>
        </form>

        <p class="mt-3 text-[11px] leading-5 text-[#303300] sm:text-xs">
          By clicking Sign Up you're confirming that you agree with our Terms and Conditions.
        </p>
      </div>
    </Container>
  </section>
</template>

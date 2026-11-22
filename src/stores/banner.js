import { defineStore } from 'pinia'
import { ref } from 'vue'

import banner1 from '@/assets/images/banner1.png'
import banner2 from '@/assets/images/banner2.png'
import banner3 from '@/assets/images/banner3.png'

export const useBannerStore = defineStore('banner', () => {
  const banners = [
    {
      image: banner1,
      eyebrow: 'THE PODCAST FOR REAL LIFE',
      title: 'Honest conversations. Fresh perspectives.',
    },
    {
      image: banner2,
      eyebrow: 'NEW EPISODES EVERY WEEK',
      title: 'Make room for stories that matter.',
    },
    {
      image: banner3,
      eyebrow: 'MEET THE VOICES',
      title: 'Listen, learn, and grow with us.',
    },
  ]
  const currentIndex = ref(0)

  function next() {
    currentIndex.value = (currentIndex.value + 1) % banners.length
  }

  function previous() {
    currentIndex.value = (currentIndex.value - 1 + banners.length) % banners.length
  }

  function setIndex(index) {
    if (index >= 0 && index < banners.length) {
      currentIndex.value = index
    }
  }

  return { banners, currentIndex, next, previous, setIndex }
})

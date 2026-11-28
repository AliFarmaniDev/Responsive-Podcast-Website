import { defineStore } from 'pinia'
import image from '@/assets/images/image.js'

export const useRenownedGuestsStore = defineStore('renownedGuests', () => {
  const guests = [
    { id: '1', image: image.guests1 },
    { id: '2', image: image.guests2 },
    { id: '3', image: image.guests3 },
  ]

  return { guests }
})

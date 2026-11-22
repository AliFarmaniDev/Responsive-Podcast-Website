import { defineStore } from 'pinia'

import image from '@/assets/images/image'

export const useLatestEpisodeStore = defineStore('latestEpisode', () => {
  const episodes = [
    {
      id: '1',
      image: image.podcast1,
      title: 'Overcoming self-doubt and imposter syndrome',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, miquis viverra ornare, eros dolor interdum nulla, ut commodo diamlibero vitae erat.',
    },
    {
      id: '2',
      image: image.podcast2,
      title: 'Dating and navigating the modern dating scene',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, miquis viverra ornare, eros dolor interdum nulla, ut commodo diamlibero vitae erat.',
    },
    {
      id: '3',
      image: image.podcast3,
      title: 'Managing stress and burnout',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, miquis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.',
    },
    {
      id: '4',
      image: image.podcast4,
      title: 'Managing stress and burnout',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, miquis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.',
    },
    {
      id: '5',
      image: image.podcast5,
      title: 'Building and maintaining healthy relationships',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, miquis viverra ornare, eros dolor interdum nulla, ut commodo diam at.',
    },
  ]

  return { episodes }
})

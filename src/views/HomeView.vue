<script setup>
import AvailablePlatforms from '@/components/AvailablePlatforms.vue'
import ConnectUs from '@/components/ConnectUs.vue';
import Gurdians from '@/components/Gurdians.vue'
import LatestEpisodes from '@/components/LatestEpisodes.vue'
import MianBanner from '@/components/MianBanner.vue'
</script>

<template>
  <div>
    <section>
      <MianBanner />
    </section>
    <section>
      <LatestEpisodes />
    </section>
    <section>
      <AvailablePlatforms />
    </section>
    <section>
      <Gurdians />
    </section>
    <section>
      <ConnectUs />
    </section>
  </div>
</template>

<script setup lang="ts">
import Footer from './components/Footer.vue';
import Header from './components/Header.vue'
</script>

<template>
  <!--adding header-->
  <Header />
  <RouterView />
  <!--footer section-->
  <Footer />
</template>

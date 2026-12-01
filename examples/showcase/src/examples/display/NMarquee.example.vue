<script setup lang="ts">
import { NMarquee } from '@teal-ink/vue'

const quotes = ['daiLin', 'hanBo', 'shenHe']
</script>

<template>
  <NMarquee :speed="32" style="max-width: 640px">
    <span v-for="quote in quotes" :key="quote" class="quote">{{ $t(`examples.NMarquee.quotes.${quote}`) }}</span>
  </NMarquee>
</template>

<style scoped>
.quote {
  padding-inline-end: var(--ti-space-12);
  font-family: var(--ti-font-serif);
  white-space: nowrap;
}
</style>

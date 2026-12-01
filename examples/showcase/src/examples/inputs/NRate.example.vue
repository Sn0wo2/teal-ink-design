<script setup lang="ts">
import { NFlex, NRate, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const rating = ref(4)
</script>

<template>
  <NFlex vertical :size="16">
    <NFlex vertical :size="6">
      <NText depth="3">{{ $t('examples.NRate.yourRating') }}</NText>
      <NRate v-model:value="rating" clearable />
    </NFlex>
    <NFlex align="center" :size="12">
      <NRate :value="4.5" allow-half readonly size="small" />
      <NText depth="3">{{ $t('examples.NRate.average', { score: '4.6', count: 128 }) }}</NText>
    </NFlex>
  </NFlex>
</template>

<script setup lang="ts">
import { NFlex, NHeatmap, NText } from '@teal-ink/vue'

const activity = Array.from({ length: 84 }, (_, day) => {
  return {
    timestamp: new Date(2026, 8, 7 + day).getTime(),
    value: day % 7 === 6 ? 0 : (day * 7 + Math.floor(day / 7) * 3) % 5,
  }
})
</script>

<template>
  <NFlex vertical :size="12">
    <NText depth="3">{{ $t('examples.NHeatmap.label') }}</NText>
    <NHeatmap :data="activity" tooltip />
  </NFlex>
</template>

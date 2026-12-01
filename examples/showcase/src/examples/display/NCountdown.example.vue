<script setup lang="ts">
import { NButton, NCountdown, NFlex, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const active = ref(true)
</script>

<template>
  <NFlex vertical align="start" :size="8">
    <NText depth="3">{{ $t('examples.NCountdown.label') }}</NText>
    <NText class="clock">
      <NCountdown :duration="(5 * 3600 + 42 * 60 + 10) * 1000" :active="active" />
    </NText>
    <NButton size="small" @click="active = !active">
      {{ active ? $t('examples.NCountdown.pause') : $t('examples.NCountdown.resume') }}
    </NButton>
  </NFlex>
</template>

<style scoped>
.clock {
  font-family: var(--ti-font-mono);
  font-size: var(--ti-font-size-heading);
  font-variant-numeric: tabular-nums;
}
</style>

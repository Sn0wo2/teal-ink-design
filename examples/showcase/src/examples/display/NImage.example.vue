<script setup lang="ts">
import { NFlex, NImage, NImageGroup, NText } from '@teal-ink/vue'

const sketches = [
  { key: 'river', src: './images/landscape.svg' },
  { key: 'ferryman', src: './images/portrait.svg' },
  { key: 'dusk', src: './images/landscape.svg' },
]
</script>

<template>
  <NFlex vertical :size="12">
    <NText depth="3">{{ $t('examples.NImage.caption') }}</NText>
    <NImageGroup>
      <NFlex :size="12">
        <NImage
          v-for="sketch in sketches"
          :key="sketch.key"
          :src="sketch.src"
          :alt="$t(`examples.NImage.alt.${sketch.key}`)"
          width="144"
          height="96"
          object-fit="cover"
          class="sketch"
        />
      </NFlex>
    </NImageGroup>
  </NFlex>
</template>

<style scoped>
.sketch {
  overflow: hidden;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  background: var(--ti-color-surface);
}
</style>

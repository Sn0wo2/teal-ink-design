<script setup lang="ts">
import { NButton, NFlex, NImage, NImagePreview, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const show = ref(false)
</script>

<template>
  <NFlex align="center" :size="16">
    <NImage
      src="./images/landscape.svg"
      :alt="$t('examples.NImagePreview.alt')"
      width="160"
      height="100"
      object-fit="cover"
      preview-disabled
      style="border-radius: var(--ti-radius-control); overflow: hidden"
    />
    <NFlex vertical align="start" :size="8">
      <NText>{{ $t('examples.NImagePreview.title') }}</NText>
      <NText depth="3">{{ $t('examples.NImagePreview.detail') }}</NText>
      <NButton size="small" @click="show = true">{{ $t('examples.NImagePreview.open') }}</NButton>
    </NFlex>
    <NImagePreview v-model:show="show" src="./images/landscape.svg" />
  </NFlex>
</template>

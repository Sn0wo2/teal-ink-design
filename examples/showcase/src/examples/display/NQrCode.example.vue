<script setup lang="ts">
import { NFlex, NQrCode, NText, palette } from '@teal-ink/vue'

const { ink, paper } = palette
</script>

<template>
  <NFlex align="center" :size="20">
    <NQrCode
      value="https://northbank.example/subscribe"
      :size="120"
      :padding="12"
      :color="ink"
      :background-color="paper"
      style="border-radius: var(--ti-radius-control)"
    />
    <NFlex vertical :size="4" style="max-width: 240px">
      <NText>{{ $t('examples.NQrCode.title') }}</NText>
      <NText depth="3">{{ $t('examples.NQrCode.detail') }}</NText>
    </NFlex>
  </NFlex>
</template>

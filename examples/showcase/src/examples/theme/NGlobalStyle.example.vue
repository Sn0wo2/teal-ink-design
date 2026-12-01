<script setup lang="ts">
import { NButton, NFlex, NGlobalStyle, NH3, NP } from '@teal-ink/vue'
</script>

<template>
  <NFlex vertical align="start" :size="12" style="max-width: 560px">
    <NGlobalStyle />
    <NH3>{{ $t('examples.NGlobalStyle.title') }}</NH3>
    <NP>{{ $t('examples.NGlobalStyle.description') }}</NP>
    <NButton type="primary">{{ $t('examples.NGlobalStyle.publish') }}</NButton>
  </NFlex>
</template>

<script setup lang="ts">
import { NFlex, TiLogo } from '@teal-ink/vue'
</script>

<template>
  <NFlex align="center" :size="32">
    <TiLogo :size="56" :label="$t('examples.TiLogo.label')" class="accent" />
    <TiLogo :size="40" />
    <TiLogo :size="24" class="sage" />
  </NFlex>
</template>

<style scoped>
.accent {
  --ti-logo-accent: var(--ti-palette-teal);
}

.sage {
  color: var(--ti-palette-sage);
}
</style>

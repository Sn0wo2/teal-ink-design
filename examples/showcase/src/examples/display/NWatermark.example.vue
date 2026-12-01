<script setup lang="ts">
import { NP, NWatermark, TiCard, themes, useTiTheme } from '@teal-ink/vue'

const { theme } = useTiTheme()
</script>

<template>
  <NWatermark
    :content="$t('examples.NWatermark.mark')"
    :font-color="`${themes[theme].textSecondary}40`"
    :font-size="14"
    :width="200"
    :height="120"
    :rotate="-18"
    cross
    style="max-width: 560px"
  >
    <TiCard :title="$t('examples.NWatermark.title')">
      <NP class="proof">{{ $t('examples.NWatermark.body') }}</NP>
    </TiCard>
  </NWatermark>
</template>

<style scoped>
.proof {
  margin: 0;
}
</style>

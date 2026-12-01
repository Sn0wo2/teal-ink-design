<script setup lang="ts">
import { NButton, NFlex, NSpin, NText, TiCard } from '@teal-ink/vue'
import { ref } from 'vue'

const rendering = ref(true)
</script>

<template>
  <NFlex vertical align="start" :size="16" style="max-width: 420px">
    <NSpin :show="rendering" :description="$t('examples.NSpin.rendering')" style="width: 100%">
      <TiCard :title="$t('examples.NSpin.title')">
        <NText depth="3">{{ $t('examples.NSpin.details') }}</NText>
      </TiCard>
    </NSpin>
    <NButton size="small" @click="rendering = !rendering">
      {{ rendering ? $t('examples.NSpin.show') : $t('examples.NSpin.render') }}
    </NButton>
  </NFlex>
</template>

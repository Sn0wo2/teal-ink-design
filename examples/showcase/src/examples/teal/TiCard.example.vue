<script setup lang="ts">
import { NFlex, TiButton, TiCard, TiTag } from '@teal-ink/vue'
</script>

<template>
  <NFlex :size="16" style="max-width: 720px">
    <TiCard :title="$t('examples.TiCard.title')" style="flex: 1 1 260px">
      <template #header-extra>
        <TiTag tone="accent" size="small">{{ $t('examples.TiCard.status') }}</TiTag>
      </template>
      {{ $t('examples.TiCard.summary') }}
      <template #footer>
        <NFlex>
          <TiButton variant="primary" size="small">{{ $t('examples.TiCard.continue') }}</TiButton>
          <TiButton size="small">{{ $t('examples.TiCard.outline') }}</TiButton>
        </NFlex>
      </template>
    </TiCard>
    <TiCard :title="$t('examples.TiCard.letter')" raised style="flex: 1 1 260px">
      {{ $t('examples.TiCard.letterBody') }}
    </TiCard>
  </NFlex>
</template>

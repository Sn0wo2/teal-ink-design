<script setup lang="ts">
import { NButton, NCard, NFlex, NTag, NText } from '@teal-ink/vue'
</script>

<template>
  <NCard :title="$t('examples.NCard.title')" :segmented="{ content: true }" style="max-width: 480px">
    <template #header-extra>
      <NTag size="small" :bordered="false">{{ $t('examples.NCard.status') }}</NTag>
    </template>
    <NFlex vertical :size="8">
      <NText>{{ $t('examples.NCard.description') }}</NText>
      <NText depth="3">{{ $t('examples.NCard.specs') }}</NText>
    </NFlex>
    <template #action>
      <NFlex justify="end">
        <NButton>{{ $t('examples.NCard.sample') }}</NButton>
        <NButton type="primary">{{ $t('examples.NCard.reserve') }}</NButton>
      </NFlex>
    </template>
  </NCard>
</template>

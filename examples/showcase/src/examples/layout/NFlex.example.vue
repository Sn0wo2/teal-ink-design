<script setup lang="ts">
import { NButton, NFlex, NTag, NText } from '@teal-ink/vue'

const motifs = ['fog', 'river', 'winter', 'bell', 'letters']
</script>

<template>
  <NFlex vertical :size="16" style="max-width: 640px">
    <NFlex justify="space-between" align="center" :size="[16, 12]">
      <NFlex vertical :size="2">
        <NText strong>{{ $t('examples.NFlex.title') }}</NText>
        <NText depth="3">{{ $t('examples.NFlex.status') }}</NText>
      </NFlex>
      <NFlex :size="8">
        <NButton>{{ $t('examples.NFlex.preview') }}</NButton>
        <NButton type="primary">{{ $t('examples.NFlex.edit') }}</NButton>
      </NFlex>
    </NFlex>
    <NFlex :size="8">
      <NTag v-for="motif in motifs" :key="motif" size="small" :bordered="false">
        {{ $t(`examples.NFlex.motifs.${motif}`) }}
      </NTag>
    </NFlex>
  </NFlex>
</template>

<script setup lang="ts">
import { NFlex, TiTag } from '@teal-ink/vue'
import { ref } from 'vue'

const showTopic = ref(true)
</script>

<template>
  <NFlex align="center">
    <TiTag>{{ $t('examples.TiTag.draft') }}</TiTag>
    <TiTag tone="accent">{{ $t('examples.TiTag.featured') }}</TiTag>
    <TiTag tone="success">{{ $t('examples.TiTag.published') }}</TiTag>
    <TiTag tone="info">{{ $t('examples.TiTag.inReview') }}</TiTag>
    <TiTag tone="warning">{{ $t('examples.TiTag.needsSources') }}</TiTag>
    <TiTag tone="error">{{ $t('examples.TiTag.returned') }}</TiTag>
    <TiTag v-if="showTopic" closable @close="showTopic = false">{{ $t('examples.TiTag.topic') }}</TiTag>
  </NFlex>
</template>

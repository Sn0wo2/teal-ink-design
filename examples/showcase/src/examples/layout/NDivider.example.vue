<script setup lang="ts">
import { NDivider, NFlex, NP, NText } from '@teal-ink/vue'

const details = ['author', 'words', 'time']
</script>

<template>
  <div style="max-width: 560px">
    <NFlex align="center" :size="0">
      <template v-for="(detail, index) in details" :key="detail">
        <NDivider v-if="index" vertical />
        <NText depth="3">{{ $t(`examples.NDivider.details.${detail}`) }}</NText>
      </template>
    </NFlex>
    <NDivider title-placement="left">{{ $t('examples.NDivider.part') }}</NDivider>
    <NP>{{ $t('examples.NDivider.opening') }}</NP>
    <NDivider dashed />
    <NText depth="3">{{ $t('examples.NDivider.next') }}</NText>
  </div>
</template>

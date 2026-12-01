<script setup lang="ts">
import { NEllipsis, NFlex, NPerformantEllipsis, NText } from '@teal-ink/vue'

const letters = ['ferry', 'ending', 'map']
</script>

<template>
  <NFlex vertical :size="20" style="max-width: 420px">
    <NFlex vertical :size="6">
      <NText depth="3">{{ $t('examples.NEllipsis.synopsis') }}</NText>
      <NEllipsis :line-clamp="2" expand-trigger="click" :tooltip="false">
        {{ $t('examples.NEllipsis.synopsisText') }}
      </NEllipsis>
    </NFlex>
    <NFlex vertical :size="6">
      <NText depth="3">{{ $t('examples.NEllipsis.letters') }}</NText>
      <NPerformantEllipsis v-for="letter in letters" :key="letter">
        {{ $t(`examples.NEllipsis.subjects.${letter}`) }}
      </NPerformantEllipsis>
    </NFlex>
  </NFlex>
</template>

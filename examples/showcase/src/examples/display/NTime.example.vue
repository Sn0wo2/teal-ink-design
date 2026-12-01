<script setup lang="ts">
import { NFlex, NText, NTime } from '@teal-ink/vue'

const now = new Date(2026, 11, 1, 10, 0).getTime()
</script>

<template>
  <NFlex vertical :size="10" style="max-width: 420px">
    <NFlex justify="space-between">
      <NText depth="3">{{ $t('examples.NTime.edited') }}</NText>
      <NTime :time="now - 8 * 60 * 1000" :to="now" type="relative" />
    </NFlex>
    <NFlex justify="space-between">
      <NText depth="3">{{ $t('examples.NTime.published') }}</NText>
      <NTime :time="new Date(2026, 10, 20, 8, 30)" type="date" />
    </NFlex>
    <NFlex justify="space-between">
      <NText depth="3">{{ $t('examples.NTime.next') }}</NText>
      <NTime :time="new Date(2026, 11, 4, 8, 30)" format="yyyy-MM-dd HH:mm" />
    </NFlex>
  </NFlex>
</template>

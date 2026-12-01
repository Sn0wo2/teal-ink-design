<script setup lang="ts">
import { NFlex, NNumberAnimation, NStatistic } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'

const { t, n } = useI18n({ useScope: 'global' })
const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1200
</script>

<template>
  <NFlex :size="[48, 20]">
    <NStatistic :label="t('examples.NStatistic.subscribers')" tabular-nums>
      <NNumberAnimation :from="1240" :to="1286" :duration="duration" show-separator />
    </NStatistic>
    <NStatistic :label="t('examples.NStatistic.openRate')" tabular-nums>
      <NNumberAnimation :from="58" :to="62" :duration="duration" />
      <template #suffix>%</template>
    </NStatistic>
    <NStatistic :label="t('examples.NStatistic.words')" :value="n(18_420)" tabular-nums />
  </NFlex>
</template>

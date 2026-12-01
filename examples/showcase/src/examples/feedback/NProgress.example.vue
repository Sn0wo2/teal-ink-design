<script setup lang="ts">
import { NFlex, NProgress, NText } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'

const { t, n } = useI18n({ useScope: 'global' })
const draft = { words: 1960, goal: 4800 }
const presale = { sold: 320, total: 500 }
const mailing = { used: 1286, limit: 1500 }
</script>

<template>
  <NFlex align="center" :size="[40, 24]">
    <NFlex vertical align="center" :size="8">
      <NProgress type="circle" :percentage="Math.round((draft.words / draft.goal) * 100)" :stroke-width="8" />
      <NText depth="3">{{ t('examples.NProgress.draft') }}</NText>
    </NFlex>
    <NFlex vertical :size="16" style="flex: 1 1 240px; max-width: 420px">
      <NFlex vertical :size="4">
        <NText>{{ t('examples.NProgress.presale', presale) }}</NText>
        <NProgress :percentage="(presale.sold / presale.total) * 100" />
      </NFlex>
      <NFlex vertical :size="4">
        <NText>{{ t('examples.NProgress.mailing', { used: n(mailing.used), limit: n(mailing.limit) }) }}</NText>
        <NProgress status="warning" :percentage="Math.round((mailing.used / mailing.limit) * 100)" />
      </NFlex>
    </NFlex>
  </NFlex>
</template>

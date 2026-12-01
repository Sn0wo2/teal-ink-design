<script setup lang="ts">
import { NButton, NFlex, NRadioButton, NRadioGroup, NResult } from '@teal-ink/vue'
import { ref } from 'vue'

const outcomes = ['success', 'warning', 'error'] as const
const outcome = ref<(typeof outcomes)[number]>('success')
</script>

<template>
  <NFlex vertical align="center" :size="8">
    <NRadioGroup v-model:value="outcome" size="small" :aria-label="$t('examples.NResult.label')">
      <NRadioButton v-for="item in outcomes" :key="item" :value="item">
        {{ $t(`examples.NResult.${item}.tab`) }}
      </NRadioButton>
    </NRadioGroup>
    <NResult
      :status="outcome"
      :title="$t(`examples.NResult.${outcome}.title`)"
      :description="$t(`examples.NResult.${outcome}.description`)"
      style="max-width: 420px"
    >
      <template #footer>
        <NButton>{{ $t(`examples.NResult.${outcome}.action`) }}</NButton>
      </template>
    </NResult>
  </NFlex>
</template>

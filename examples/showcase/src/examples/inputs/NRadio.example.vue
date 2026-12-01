<script setup lang="ts">
import { NFlex, NRadio, NRadioButton, NRadioGroup, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const cadence = ref('weekly')
const format = ref('web')
</script>

<template>
  <NFlex vertical :size="20">
    <NFlex vertical :size="8">
      <NText depth="3">{{ $t('examples.NRadio.cadence') }}</NText>
      <NRadioGroup v-model:value="cadence" :name="$t('examples.NRadio.cadence')">
        <NFlex :size="[20, 8]">
          <NRadio v-for="option in ['weekly', 'biweekly', 'monthly']" :key="option" :value="option">
            {{ $t(`examples.NRadio.cadences.${option}`) }}
          </NRadio>
        </NFlex>
      </NRadioGroup>
    </NFlex>
    <NFlex vertical :size="8">
      <NText depth="3">{{ $t('examples.NRadio.format') }}</NText>
      <NRadioGroup v-model:value="format" :name="$t('examples.NRadio.format')">
        <NRadioButton v-for="option in ['web', 'epub', 'print']" :key="option" :value="option">
          {{ $t(`examples.NRadio.formats.${option}`) }}
        </NRadioButton>
      </NRadioGroup>
    </NFlex>
  </NFlex>
</template>

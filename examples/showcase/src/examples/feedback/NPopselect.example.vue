<script setup lang="ts">
import { NButton, NFlex, NPopselect, NText } from '@teal-ink/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const audience = ref('subscribers')
const options = computed(() =>
  ['everyone', 'subscribers', 'earlyReaders'].map((value) => {
    return { value, label: t(`examples.NPopselect.audiences.${value}`) }
  }),
)
</script>

<template>
  <NFlex align="center" :size="12">
    <NText depth="3">{{ t('examples.NPopselect.label') }}</NText>
    <NPopselect v-model:value="audience" :options="options" trigger="click">
      <NButton>{{ t(`examples.NPopselect.audiences.${audience}`) }}</NButton>
    </NPopselect>
  </NFlex>
</template>

<script setup lang="ts">
import { NButton, NFlex, NInput, NInputGroup, NInputGroupLabel, NInputNumber, useMessage } from '@teal-ink/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const message = useMessage()
const address = ref('northbank.example/read/ferry-in-fog-12')
const copies = ref<number | null>(500)

async function copyLink() {
  try {
    await navigator.clipboard.writeText(`https://${address.value}`)
    message.success(t('examples.NInputGroup.copied'))
  } catch {
    message.error(t('examples.NInputGroup.copyFailed'))
  }
}
</script>

<template>
  <NFlex vertical :size="12" style="max-width: 480px">
    <NInputGroup>
      <NInputGroupLabel>https://</NInputGroupLabel>
      <NInput v-model:value="address" :input-props="{ 'aria-label': t('examples.NInputGroup.address') }" />
      <NButton @click="copyLink">{{ t('examples.NInputGroup.copy') }}</NButton>
    </NInputGroup>
    <NInputGroup>
      <NInputGroupLabel>{{ t('examples.NInputGroup.printRun') }}</NInputGroupLabel>
      <NInputNumber v-model:value="copies" :min="100" :step="100" :show-button="false" />
      <NInputGroupLabel>{{ t('examples.NInputGroup.copies') }}</NInputGroupLabel>
    </NInputGroup>
  </NFlex>
</template>

<script setup lang="ts">
import { NButton, NFlex, useMessage } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const message = useMessage()

function exportBook() {
  message.loading(t('examples.NMessageProvider.exporting'), {
    duration: 1600,
    onLeave: () => message.success(t('examples.NMessageProvider.exported')),
  })
}
</script>

<template>
  <NFlex>
    <NButton @click="message.success(t('examples.NMessageProvider.saved'))">
      {{ t('examples.NMessageProvider.save') }}
    </NButton>
    <NButton @click="message.info(t('examples.NMessageProvider.editing'))">
      {{ t('examples.NMessageProvider.who') }}
    </NButton>
    <NButton @click="message.warning(t('examples.NMessageProvider.typos'))">
      {{ t('examples.NMessageProvider.spellcheck') }}
    </NButton>
    <NButton @click="exportBook">{{ t('examples.NMessageProvider.export') }}</NButton>
  </NFlex>
</template>

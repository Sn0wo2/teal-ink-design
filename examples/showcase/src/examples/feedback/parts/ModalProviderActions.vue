<script setup lang="ts">
import { NButton, NFlex, useModal } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const modal = useModal()

function showGuidelines() {
  modal.create({
    preset: 'card',
    title: t('examples.NModalProvider.guidelinesTitle'),
    content: t('examples.NModalProvider.guidelinesContent'),
    bordered: false,
    style: { width: 'min(480px, calc(100vw - 32px))' },
  })
}

function discard() {
  modal.create({
    preset: 'dialog',
    type: 'warning',
    title: t('examples.NModalProvider.discardTitle'),
    content: t('examples.NModalProvider.discardContent'),
    positiveText: t('examples.NModalProvider.discard'),
    negativeText: t('examples.NModalProvider.keep'),
  })
}
</script>

<template>
  <NFlex>
    <NButton @click="showGuidelines">{{ t('examples.NModalProvider.guidelines') }}</NButton>
    <NButton @click="discard">{{ t('examples.NModalProvider.discardButton') }}</NButton>
  </NFlex>
</template>

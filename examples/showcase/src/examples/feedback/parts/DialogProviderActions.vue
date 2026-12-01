<script setup lang="ts">
import { NButton, NFlex, useDialog, useMessage } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const dialog = useDialog()
const message = useMessage()

function archive() {
  dialog.warning({
    title: t('examples.NDialogProvider.archiveTitle'),
    content: t('examples.NDialogProvider.archiveContent'),
    positiveText: t('examples.NDialogProvider.archive'),
    negativeText: t('examples.NDialogProvider.cancel'),
    onPositiveClick: () => {
      message.success(t('examples.NDialogProvider.archived'))
    },
  })
}

function explain() {
  dialog.info({
    title: t('examples.NDialogProvider.aboutTitle'),
    content: t('examples.NDialogProvider.aboutContent'),
    positiveText: t('examples.NDialogProvider.gotIt'),
  })
}
</script>

<template>
  <NFlex>
    <NButton @click="archive">{{ t('examples.NDialogProvider.archiveButton') }}</NButton>
    <NButton secondary @click="explain">{{ t('examples.NDialogProvider.aboutButton') }}</NButton>
  </NFlex>
</template>

<script setup lang="ts">
import { NButton, NFlex, useNotification } from '@teal-ink/vue'
import { h } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const notification = useNotification()

function replyArrived() {
  const reply = notification.info({
    title: t('examples.NNotificationProvider.replyTitle'),
    content: t('examples.NNotificationProvider.replyContent'),
    meta: t('examples.NNotificationProvider.replyMeta'),
    action: () =>
      h(NButton, { text: true, type: 'primary', onClick: () => reply.destroy() }, () =>
        t('examples.NNotificationProvider.markRead'),
      ),
  })
}

function backupDone() {
  notification.success({
    title: t('examples.NNotificationProvider.backupTitle'),
    content: t('examples.NNotificationProvider.backupContent'),
    duration: 4000,
    keepAliveOnHover: true,
  })
}
</script>

<template>
  <NFlex>
    <NButton @click="replyArrived">{{ t('examples.NNotificationProvider.reply') }}</NButton>
    <NButton @click="backupDone">{{ t('examples.NNotificationProvider.backup') }}</NButton>
  </NFlex>
</template>

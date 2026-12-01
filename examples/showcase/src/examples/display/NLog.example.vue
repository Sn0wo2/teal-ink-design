<script setup lang="ts">
import { NLog } from '@teal-ink/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const entries = [
  ['08:30:00', 'prepare'],
  ['08:30:02', 'render'],
  ['08:30:09', 'send'],
  ['08:30:11', 'bounce'],
  ['08:42:30', 'opened'],
  ['09:15:04', 'replies'],
]
const lines = computed(() => entries.map(([time, key]) => `[${time}] ${t(`examples.NLog.${key}`)}`))
</script>

<template>
  <NLog :lines="lines" :rows="6" :font-size="13" style="max-width: 640px" />
</template>

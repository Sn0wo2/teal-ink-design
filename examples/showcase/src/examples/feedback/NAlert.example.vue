<script setup lang="ts">
import { NAlert, NFlex } from '@teal-ink/vue'

const alerts = [
  { key: 'review', type: 'info' },
  { key: 'scheduled', type: 'success' },
  { key: 'queries', type: 'warning' },
  { key: 'bounced', type: 'error' },
] as const
</script>

<template>
  <NFlex vertical :size="12" style="max-width: 560px">
    <NAlert
      v-for="alert in alerts"
      :key="alert.key"
      :type="alert.type"
      :title="$t(`examples.NAlert.${alert.key}.title`)"
      :closable="alert.type === 'success'"
    >
      {{ $t(`examples.NAlert.${alert.key}.content`) }}
    </NAlert>
  </NFlex>
</template>

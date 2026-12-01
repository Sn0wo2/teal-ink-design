<script setup lang="ts">
import { NDescriptions, NDescriptionsItem } from '@teal-ink/vue'

const details = ['author', 'editor', 'format', 'pages', 'printRun', 'release']
</script>

<template>
  <NDescriptions :title="$t('examples.NDescriptions.title')" label-placement="top" :column="3" style="max-width: 640px">
    <NDescriptionsItem v-for="detail in details" :key="detail" :label="$t(`examples.NDescriptions.${detail}.label`)">
      {{ $t(`examples.NDescriptions.${detail}.value`) }}
    </NDescriptionsItem>
  </NDescriptions>
</template>

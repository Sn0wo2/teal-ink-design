<script setup lang="ts">
import { NButton, NSpace, NText } from '@teal-ink/vue'
</script>

<template>
  <NSpace justify="space-between" align="center" :size="[16, 12]" style="max-width: 640px">
    <NText depth="3">{{ $t('examples.NSpace.saved') }}</NText>
    <NSpace :size="8">
      <NButton quaternary>{{ $t('examples.NSpace.discard') }}</NButton>
      <NButton>{{ $t('examples.NSpace.save') }}</NButton>
      <NButton type="primary">{{ $t('examples.NSpace.schedule') }}</NButton>
    </NSpace>
  </NSpace>
</template>

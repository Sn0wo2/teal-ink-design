<script setup lang="ts">
import { NButton, NEmpty } from '@teal-ink/vue'
</script>

<template>
  <NEmpty :description="$t('examples.NEmpty.description')" style="max-width: 420px">
    <template #extra>
      <NButton size="small">{{ $t('examples.NEmpty.invite') }}</NButton>
    </template>
  </NEmpty>
</template>

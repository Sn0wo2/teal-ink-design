<script setup lang="ts">
import { NButton, NButtonGroup, NFlex, NxButton } from '@teal-ink/vue'
</script>

<template>
  <NFlex vertical :size="16">
    <NFlex align="center">
      <NButton type="primary">{{ $t('examples.NButton.publish') }}</NButton>
      <NButton>{{ $t('examples.NButton.saveDraft') }}</NButton>
      <NButton secondary>{{ $t('examples.NButton.preview') }}</NButton>
      <NButton dashed>{{ $t('examples.NButton.addChapter') }}</NButton>
      <NxButton text type="primary">{{ $t('examples.NButton.history') }}</NxButton>
    </NFlex>
    <NFlex align="center">
      <NButtonGroup>
        <NButton>{{ $t('examples.NButton.previous') }}</NButton>
        <NButton>{{ $t('examples.NButton.next') }}</NButton>
      </NButtonGroup>
      <NButton type="error" ghost>{{ $t('examples.NButton.delete') }}</NButton>
      <NButton loading>{{ $t('examples.NButton.syncing') }}</NButton>
      <NButton disabled>{{ $t('examples.NButton.locked') }}</NButton>
    </NFlex>
  </NFlex>
</template>

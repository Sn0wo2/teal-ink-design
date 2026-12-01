<script setup lang="ts">
import { NFlex, NText } from '@teal-ink/vue'
</script>

<template>
  <NFlex vertical :size="12" style="max-width: 640px">
    <NFlex :size="[20, 8]">
      <NText strong>{{ $t('examples.NText.strong') }}</NText>
      <NText italic>{{ $t('examples.NText.italic') }}</NText>
      <NText underline>{{ $t('examples.NText.underline') }}</NText>
      <NText delete>{{ $t('examples.NText.delete') }}</NText>
      <NText code>chapter-12.md</NText>
    </NFlex>
    <NFlex :size="[20, 8]">
      <NText type="success">{{ $t('examples.NText.success') }}</NText>
      <NText type="warning">{{ $t('examples.NText.warning') }}</NText>
      <NText type="error">{{ $t('examples.NText.error') }}</NText>
      <NText depth="3">{{ $t('examples.NText.secondary') }}</NText>
    </NFlex>
  </NFlex>
</template>

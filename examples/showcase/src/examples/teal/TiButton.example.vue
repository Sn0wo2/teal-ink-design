<script setup lang="ts">
import { NFlex, TiButton, useMessage } from '@teal-ink/vue'

const message = useMessage()
</script>

<template>
  <NFlex vertical :size="16">
    <NFlex align="center">
      <TiButton variant="primary" @click="message.success($t('examples.TiButton.published'))">
        {{ $t('examples.TiButton.publish') }}
      </TiButton>
      <TiButton>{{ $t('examples.TiButton.saveDraft') }}</TiButton>
      <TiButton variant="ghost">{{ $t('examples.TiButton.preview') }}</TiButton>
      <TiButton variant="text">{{ $t('examples.TiButton.discard') }}</TiButton>
    </NFlex>
    <NFlex align="center">
      <TiButton size="small" round>{{ $t('examples.TiButton.follow') }}</TiButton>
      <TiButton disabled>{{ $t('examples.TiButton.archived') }}</TiButton>
      <TiButton loading>{{ $t('examples.TiButton.exporting') }}</TiButton>
    </NFlex>
  </NFlex>
</template>

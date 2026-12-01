<script setup lang="ts">
import { NButton, NFlex, NText, NTooltip } from '@teal-ink/vue'
</script>

<template>
  <NFlex align="center" :size="16">
    <NTooltip>
      <template #trigger>
        <NText class="hint">{{ $t('examples.NTooltip.readingTime') }}</NText>
      </template>
      {{ $t('examples.NTooltip.readingTimeTip') }}
    </NTooltip>
    <NTooltip placement="bottom">
      <template #trigger>
        <span>
          <NButton type="primary" disabled>{{ $t('examples.NTooltip.publish') }}</NButton>
        </span>
      </template>
      {{ $t('examples.NTooltip.publishTip') }}
    </NTooltip>
  </NFlex>
</template>

<style scoped>
.hint {
  text-decoration: underline dotted;
  text-underline-offset: 0.25em;
  cursor: help;
}
</style>

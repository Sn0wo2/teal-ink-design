<script setup lang="ts">
import { NButton, NFlex, NPopover, NText } from '@teal-ink/vue'
</script>

<template>
  <i18n-t keypath="examples.NPopover.passage" tag="p" class="passage">
    <template #name>
      <NPopover trigger="click" placement="bottom" style="max-width: 280px">
        <template #trigger>
          <NButton text type="primary" class="name">{{ $t('examples.NPopover.name') }}</NButton>
        </template>
        <NFlex vertical :size="4">
          <NText strong>{{ $t('examples.NPopover.name') }}</NText>
          <NText depth="3">{{ $t('examples.NPopover.role') }}</NText>
          <NText>{{ $t('examples.NPopover.note') }}</NText>
        </NFlex>
      </NPopover>
    </template>
  </i18n-t>
</template>

<style scoped>
.passage {
  max-width: 520px;
  margin: 0;
}

.name {
  text-decoration: underline dotted;
  text-underline-offset: 0.25em;
}
</style>

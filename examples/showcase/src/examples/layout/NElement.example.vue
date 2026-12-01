<script setup lang="ts">
import { NElement } from '@teal-ink/vue'
</script>

<template>
  <NElement class="note">
    <span class="label">{{ $t('examples.NElement.label') }}</span>
    <p class="body">{{ $t('examples.NElement.body') }}</p>
    <span class="meta">{{ $t('examples.NElement.meta') }}</span>
  </NElement>
</template>

<style scoped>
.note {
  display: flex;
  flex-direction: column;
  gap: var(--ti-space-1);
  max-width: 480px;
  padding: var(--ti-space-4) var(--ti-space-5);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  background: var(--action-color);
}

.label {
  color: var(--primary-color);
  font-weight: var(--font-weight-strong);
}

.body {
  margin: 0;
  color: var(--text-color-2);
}

.meta {
  color: var(--text-color-3);
}
</style>

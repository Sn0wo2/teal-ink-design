<script setup lang="ts">
import { NFloatButton, NFloatButtonGroup, NIcon, NP } from '@teal-ink/vue'

const actions = [
  { key: 'note', path: 'M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4' },
  { key: 'bookmark', path: 'M7 4h10v16l-5-4-5 4V4Z' },
]
</script>

<template>
  <div class="reading-page">
    <NP>{{ $t('examples.NFloatButton.excerpt') }}</NP>
    <NFloatButtonGroup position="absolute" :right="16" :bottom="16" shape="square">
      <NFloatButton v-for="action in actions" :key="action.key">
        <NIcon>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
            <path :d="action.path" />
          </svg>
        </NIcon>
        <template #description>{{ $t(`examples.NFloatButton.${action.key}`) }}</template>
      </NFloatButton>
    </NFloatButtonGroup>
  </div>
</template>

<style scoped>
.reading-page {
  position: relative;
  max-width: 560px;
  height: 200px;
  padding: var(--ti-space-5) var(--ti-space-20) var(--ti-space-5) var(--ti-space-5);
  overflow: hidden;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
  background: var(--ti-color-surface);
}
</style>

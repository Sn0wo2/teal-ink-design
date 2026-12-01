<script setup lang="ts">
import { NSplit, NText } from '@teal-ink/vue'

const notes = ['suWan', 'luChuan']
</script>

<template>
  <NSplit :default-size="0.6" :min="0.35" :max="0.75" class="split">
    <template #1>
      <div class="pane">
        <NText depth="3">{{ $t('examples.NSplit.manuscript') }}</NText>
        <NText>{{ $t('examples.NSplit.text') }}</NText>
      </div>
    </template>
    <template #2>
      <div class="pane notes">
        <NText depth="3">{{ $t('examples.NSplit.notes') }}</NText>
        <NText v-for="note in notes" :key="note">{{ $t(`examples.NSplit.list.${note}`) }}</NText>
      </div>
    </template>
  </NSplit>
</template>

<style scoped>
.split {
  max-width: 720px;
  height: 220px;
  overflow: hidden;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
}

.pane {
  display: flex;
  flex-direction: column;
  gap: var(--ti-space-2);
  height: 100%;
  padding: var(--ti-space-4);
  overflow: auto;
}

.notes {
  background: var(--ti-color-surface);
}
</style>

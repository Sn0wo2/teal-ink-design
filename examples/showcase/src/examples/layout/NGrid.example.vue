<script setup lang="ts">
import { NGi, NGrid, NText } from '@teal-ink/vue'

const works = ['ferry', 'hills', 'zine']
</script>

<template>
  <NGrid cols="1 520:3" :x-gap="12" :y-gap="12" style="max-width: 900px">
    <NGi v-for="work in works" :key="work" class="work">
      <NText depth="3" class="kind">{{ $t(`examples.NGrid.${work}.kind`) }}</NText>
      <span class="title">{{ $t(`examples.NGrid.${work}.title`) }}</span>
      <NText depth="3">{{ $t(`examples.NGrid.${work}.status`) }}</NText>
    </NGi>
  </NGrid>
</template>

<style scoped>
.work {
  display: flex;
  flex-direction: column;
  gap: var(--ti-space-1);
  padding: var(--ti-space-4) var(--ti-space-5);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
}

.kind {
  font-family: var(--ti-font-mono);
  font-size: var(--ti-font-size-caption);
}

.title {
  font-family: var(--ti-font-serif);
  font-size: 1.125rem;
  line-height: var(--ti-line-height-heading);
}
</style>

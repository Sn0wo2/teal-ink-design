<script setup lang="ts">
import { NFlex, NTab, NTabs, NText } from '@teal-ink/vue'
import { computed, ref } from 'vue'

const filters = ['all', 'draft', 'scheduled', 'published']
const pieces = [
  { key: 'ferry13', status: 'draft' },
  { key: 'tea', status: 'draft' },
  { key: 'ferry12', status: 'scheduled' },
  { key: 'pines', status: 'published' },
  { key: 'foreword', status: 'published' },
]
const filter = ref('all')
const visible = computed(() =>
  filter.value === 'all' ? pieces : pieces.filter((piece) => piece.status === filter.value),
)
</script>

<template>
  <NFlex vertical :size="12" style="max-width: 420px">
    <NTabs v-model:value="filter" type="segment">
      <NTab v-for="name in filters" :key="name" :name="name">{{ $t(`examples.NTab.filters.${name}`) }}</NTab>
    </NTabs>
    <div v-for="piece in visible" :key="piece.key" class="piece">
      <NText>{{ $t(`examples.NTab.pieces.${piece.key}`) }}</NText>
      <NText depth="3">{{ $t(`examples.NTab.statuses.${piece.status}`) }}</NText>
    </div>
  </NFlex>
</template>

<style scoped>
.piece {
  display: flex;
  justify-content: space-between;
  gap: var(--ti-space-4);
  padding: var(--ti-space-2) var(--ti-space-1);
  border-bottom: 1px solid var(--ti-color-border-subtle);
}
</style>

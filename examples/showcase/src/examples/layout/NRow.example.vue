<script setup lang="ts">
import { NCol, NRow, NText } from '@teal-ink/vue'

const specs = [
  { key: 'pages', value: '248' },
  { key: 'trim', value: '130 × 184' },
  { key: 'copies', value: '500' },
]
</script>

<template>
  <NRow :gutter="[12, 12]" style="max-width: 640px">
    <NCol v-for="spec in specs" :key="spec.key" :span="8">
      <div class="spec">
        <span class="value">{{ spec.value }}</span>
        <NText depth="3">{{ $t(`examples.NRow.${spec.key}`) }}</NText>
      </div>
    </NCol>
    <NCol :span="24">
      <NText depth="3">{{ $t('examples.NRow.binding') }}</NText>
    </NCol>
  </NRow>
</template>

<style scoped>
.spec {
  display: flex;
  flex-direction: column;
  padding-top: var(--ti-space-2);
  border-top: 1px solid var(--ti-color-border-strong);
}

.value {
  font-family: var(--ti-font-serif);
  font-size: 1.25rem;
  font-variant-numeric: tabular-nums;
}
</style>

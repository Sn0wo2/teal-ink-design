<script setup lang="ts">
import { NText, NVirtualList } from '@teal-ink/vue'

const cities = ['dali', 'hangzhou', 'chengdu', 'xiamen', 'harbin']
const subscribers = Array.from({ length: 1286 }, (_, index) => {
  return { key: index + 1, city: cities[(index * 7) % cities.length] ?? 'dali' }
})
</script>

<template>
  <NVirtualList :items="subscribers" :item-size="40" style="max-width: 420px; height: 240px">
    <template #default="{ item }">
      <div class="subscriber">
        <NText>{{ $t('examples.NVirtualList.reader', { number: String(item.key).padStart(4, '0') }) }}</NText>
        <NText depth="3">{{ $t(`examples.NVirtualList.cities.${item.city}`) }}</NText>
      </div>
    </template>
  </NVirtualList>
</template>

<style scoped>
.subscriber {
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  height: 40px;
  padding: 0 var(--ti-space-1);
  border-bottom: 1px solid var(--ti-color-border-subtle);
  font-variant-numeric: tabular-nums;
}
</style>

<script setup lang="ts">
import { NInfiniteScroll, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const cities = ['dali', 'hangzhou', 'chengdu', 'xiamen', 'harbin']
const total = 30
const count = ref(8)

function loadMore() {
  count.value = Math.min(count.value + 6, total)
}
</script>

<template>
  <NInfiniteScroll
    :distance="24"
    style="max-width: 420px; height: 240px"
    @load="loadMore"
  >
    <div v-for="index in count" :key="index" class="letter">
      <NText>{{ $t('examples.NInfiniteScroll.letter', { number: index }) }}</NText>
      <NText depth="3">{{ $t(`examples.NInfiniteScroll.cities.${cities[index % cities.length]}`) }}</NText>
    </div>
    <NText v-if="count === total" depth="3" class="end">{{ $t('examples.NInfiniteScroll.end') }}</NText>
  </NInfiniteScroll>
</template>

<style scoped>
.letter {
  display: flex;
  justify-content: space-between;
  gap: var(--ti-space-4);
  padding: var(--ti-space-3) var(--ti-space-1);
  border-bottom: 1px solid var(--ti-color-border-subtle);
}

.end {
  display: block;
  padding: var(--ti-space-3) var(--ti-space-1);
  text-align: center;
}
</style>

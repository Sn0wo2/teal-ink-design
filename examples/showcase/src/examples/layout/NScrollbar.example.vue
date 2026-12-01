<script setup lang="ts">
import { NScrollbar, NText } from '@teal-ink/vue'

const queries = [
  { key: 'title', page: 1 },
  { key: 'fare', page: 2 },
  { key: 'years', page: 3 },
  { key: 'steps', page: 3 },
  { key: 'sunrise', page: 5 },
  { key: 'teacher', page: 6 },
  { key: 'dialect', page: 7 },
  { key: 'bell', page: 9 },
  { key: 'dashes', page: 11 },
]
</script>

<template>
  <NScrollbar trigger="none" class="frame">
    <ul class="queries">
      <li v-for="query in queries" :key="query.key" class="query">
        <NText depth="3" class="page">{{ $t('examples.NScrollbar.page', { page: query.page }) }}</NText>
        <NText>{{ $t(`examples.NScrollbar.queries.${query.key}`) }}</NText>
      </li>
    </ul>
  </NScrollbar>
</template>

<style scoped>
.frame {
  max-width: 480px;
  max-height: 220px;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
}

.queries {
  margin: 0;
  padding: var(--ti-space-2) var(--ti-space-5);
  list-style: none;
}

.query {
  display: flex;
  gap: var(--ti-space-4);
  padding: var(--ti-space-3) 0;
  border-bottom: 1px solid var(--ti-color-border-subtle);
}

.query:last-child {
  border-bottom: 0;
}

.page {
  flex: none;
  width: 4em;
  font-family: var(--ti-font-mono);
  font-size: var(--ti-font-size-label);
  line-height: inherit;
}
</style>

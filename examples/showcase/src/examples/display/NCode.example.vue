<script setup lang="ts">
import { NCode } from '@teal-ink/vue'

const code = `const wordsPerMinute = 250

export function readingTime(words: number) {
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

readingTime(4820) // 20`
</script>

<template>
  <NCode :code="code" language="typescript" show-line-numbers />
</template>

<script setup lang="ts">
import { NH1, NH2, NH3, NH4, NH5, NH6 } from '@teal-ink/vue'
</script>

<template>
  <div class="outline">
    <NH1>{{ $t('examples.NH1.book') }}</NH1>
    <NH2 prefix="bar">{{ $t('examples.NH1.part') }}</NH2>
    <NH3>{{ $t('examples.NH1.chapter') }}</NH3>
    <NH4>{{ $t('examples.NH1.scene') }}</NH4>
    <NH5>{{ $t('examples.NH1.notes') }}</NH5>
    <NH6>{{ $t('examples.NH1.edited') }}</NH6>
  </div>
</template>

<style scoped>
.outline {
  display: grid;
  gap: var(--ti-space-3);
}

.outline > * {
  margin: 0;
}
</style>

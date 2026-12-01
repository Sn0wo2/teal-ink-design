<script setup lang="ts">
import { NButton, NCollapseTransition, NFlex } from '@teal-ink/vue'
import { ref, useId } from 'vue'

const id = useId()
const open = ref(false)
const beats = ['dawn', 'steps', 'river', 'bell']
</script>

<template>
  <NFlex vertical align="start" :size="12" style="max-width: 480px">
    <NButton :aria-expanded="open" :aria-controls="id" @click="open = !open">
      {{ open ? $t('examples.NCollapseTransition.hide') : $t('examples.NCollapseTransition.show') }}
    </NButton>
    <NCollapseTransition :show="open" display-directive="show">
      <ol :id="id" class="outline">
        <li v-for="beat in beats" :key="beat">{{ $t(`examples.NCollapseTransition.beats.${beat}`) }}</li>
      </ol>
    </NCollapseTransition>
  </NFlex>
</template>

<style scoped>
.outline {
  margin: 0;
  padding: var(--ti-space-4) var(--ti-space-5) var(--ti-space-4) var(--ti-space-10);
  border-radius: var(--ti-radius-surface);
  background: var(--ti-color-surface);
}
</style>

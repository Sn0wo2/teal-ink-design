<script setup lang="ts">
import { NCheckbox, NCheckboxGroup, NFlex } from '@teal-ink/vue'
import { computed, ref } from 'vue'

const steps = ['proofread', 'cover', 'links', 'schedule']
const done = ref<Array<string | number>>(['proofread', 'cover'])
const allDone = computed(() => done.value.length === steps.length)
</script>

<template>
  <NFlex vertical :size="12">
    <NCheckbox
      :checked="allDone"
      :indeterminate="done.length > 0 && !allDone"
      @update:checked="(checked) => (done = checked ? [...steps] : [])"
    >
      {{ $t('examples.NCheckbox.all') }}
    </NCheckbox>
    <NCheckboxGroup v-model:value="done">
      <NFlex vertical :size="10" style="padding-inline-start: 26px">
        <NCheckbox v-for="step in steps" :key="step" :value="step" :label="$t(`examples.NCheckbox.steps.${step}`)" />
      </NFlex>
    </NCheckboxGroup>
  </NFlex>
</template>

<script setup lang="ts">
import { NForm, NFormItem, NInputNumber } from '@teal-ink/vue'
import { ref } from 'vue'

const copies = ref<number | null>(500)
const lineHeight = ref<number | null>(1.7)
</script>

<template>
  <NForm label-placement="top" class="example-field">
    <NFormItem :label="$t('examples.NInputNumber.printRun')">
      <NInputNumber v-model:value="copies" :min="100" :max="5000" :step="50" style="width: 100%">
        <template #suffix>{{ $t('examples.NInputNumber.copies') }}</template>
      </NInputNumber>
    </NFormItem>
    <NFormItem :label="$t('examples.NInputNumber.lineHeight')">
      <NInputNumber v-model:value="lineHeight" :min="1.2" :max="2.2" :step="0.05" :precision="2" style="width: 100%" />
    </NFormItem>
  </NForm>
</template>

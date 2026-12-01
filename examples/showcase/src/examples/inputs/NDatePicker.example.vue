<script setup lang="ts">
import { NDatePicker, NForm, NFormItem } from '@teal-ink/vue'
import { ref } from 'vue'

const publishOn = ref<number | null>(new Date(2026, 11, 18).getTime())
const preorder = ref<[number, number] | null>([new Date(2026, 11, 1).getTime(), new Date(2026, 11, 20).getTime()])
</script>

<template>
  <NForm label-placement="top" class="example-field">
    <NFormItem :label="$t('examples.NDatePicker.publishOn')">
      <NDatePicker v-model:value="publishOn" type="date" style="width: 100%" />
    </NFormItem>
    <NFormItem :label="$t('examples.NDatePicker.preorder')">
      <NDatePicker v-model:value="preorder" type="daterange" style="width: 100%" />
    </NFormItem>
  </NForm>
</template>

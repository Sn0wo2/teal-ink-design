<script setup lang="ts">
import { NForm, NFormItem, NTimePicker } from '@teal-ink/vue'
import { ref } from 'vue'

const sendAt = ref<number | null>(new Date(2026, 11, 4, 8, 30).getTime())
const reminderAt = ref<number | null>(new Date(2026, 11, 4, 19, 0).getTime())
</script>

<template>
  <NForm label-placement="top" class="example-field">
    <NFormItem :label="$t('examples.NTimePicker.sendAt')">
      <NTimePicker v-model:value="sendAt" format="HH:mm" :minutes="15" style="width: 100%" />
    </NFormItem>
    <NFormItem :label="$t('examples.NTimePicker.reminderAt')">
      <NTimePicker v-model:value="reminderAt" format="h:mm a" use-12-hours :minutes="30" style="width: 100%" />
    </NFormItem>
  </NForm>
</template>

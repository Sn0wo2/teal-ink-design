<script setup lang="ts">
import { NForm, NFormItem, NSlider } from '@teal-ink/vue'
import { ref } from 'vue'

const lineHeight = ref(1.7)
const sample = ref<[number, number]>([12, 48])
</script>

<template>
  <NForm label-placement="top" class="example-field">
    <NFormItem :label="$t('examples.NSlider.lineHeight')">
      <NSlider v-model:value="lineHeight" :min="1.4" :max="2" :step="0.1" :marks="{ 1.4: '1.4', 1.7: '1.7', 2: '2.0' }" />
    </NFormItem>
    <NFormItem :label="$t('examples.NSlider.samplePages')">
      <NSlider
        v-model:value="sample"
        range
        :min="1"
        :max="248"
        :format-tooltip="(page: number) => $t('examples.NSlider.page', { page })"
      />
    </NFormItem>
  </NForm>
</template>

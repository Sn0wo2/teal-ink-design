<script setup lang="ts">
import { NColorPicker, NFlex, NText, palette } from '@teal-ink/vue'
import { ref } from 'vue'

const value = ref<string>(palette.sage)
</script>

<template>
  <NFlex vertical :size="8" class="example-field">
    <NText depth="3">{{ $t('examples.NColorPicker.label') }}</NText>
    <NColorPicker v-model:value="value" :swatches="Object.values(palette)" :modes="['hex']" :show-alpha="false" />
  </NFlex>
</template>

<script setup lang="ts">
import { NAutoComplete } from '@teal-ink/vue'
import { computed, ref } from 'vue'

const value = ref('su.wan')
const options = computed(() => {
  const name = value.value.split('@')[0]
  return name ? ['northbank.example', 'example.com', 'example.org'].map((domain) => `${name}@${domain}`) : []
})
</script>

<template>
  <NAutoComplete
    v-model:value="value"
    :options="options"
    :placeholder="$t('examples.NAutoComplete.placeholder')"
    :input-props="{ 'aria-label': $t('examples.NAutoComplete.label'), autocomplete: 'off' }"
    class="example-field"
  />
</template>

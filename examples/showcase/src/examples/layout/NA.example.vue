<script setup lang="ts">
import { NA, NP } from '@teal-ink/vue'
</script>

<template>
  <NP style="max-width: 560px">
    <i18n-t keypath="examples.NA.sentence">
      <template #archive>
        <NA href="https://example.com/archive" target="_blank" rel="noopener">{{ $t('examples.NA.archive') }}</NA>
      </template>
      <template #preferences>
        <NA href="https://example.com/preferences" target="_blank" rel="noopener">
          {{ $t('examples.NA.preferences') }}
        </NA>
      </template>
    </i18n-t>
  </NP>
</template>

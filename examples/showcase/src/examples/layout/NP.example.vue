<script setup lang="ts">
import { NP } from '@teal-ink/vue'
</script>

<template>
  <div style="max-width: 560px">
    <NP>{{ $t('examples.NP.synopsis') }}</NP>
    <NP depth="3">{{ $t('examples.NP.schedule') }}</NP>
  </div>
</template>

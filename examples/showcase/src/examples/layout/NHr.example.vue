<script setup lang="ts">
import { NHr, NP } from '@teal-ink/vue'
</script>

<template>
  <div style="max-width: 560px">
    <NP>{{ $t('examples.NHr.closing') }}</NP>
    <NHr />
    <NP depth="3">{{ $t('examples.NHr.footer') }}</NP>
  </div>
</template>

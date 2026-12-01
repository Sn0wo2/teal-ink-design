<script setup lang="ts">
import { NEquation, NFlex, NText } from '@teal-ink/vue'
import katex from 'katex'
import 'katex/dist/katex.min.css'
</script>

<template>
  <NFlex vertical :size="12">
    <NEquation value="t = \left\lceil \frac{w}{250} \right\rceil" :katex="katex" :katex-options="{ displayMode: true }" />
    <NText depth="3">{{ $t('examples.NEquation.legend') }}</NText>
    <NText>
      {{ $t('examples.NEquation.example') }}
      <NEquation value="\lceil 4820 / 250 \rceil = 20" :katex="katex" />
    </NText>
  </NFlex>
</template>

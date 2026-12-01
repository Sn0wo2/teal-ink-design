<script setup lang="ts">
import { NBlockquote, NText } from '@teal-ink/vue'
</script>

<template>
  <figure class="quote">
    <NBlockquote>{{ $t('examples.NBlockquote.quote') }}</NBlockquote>
    <figcaption class="source">
      <NText depth="3">{{ $t('examples.NBlockquote.source') }}</NText>
    </figcaption>
  </figure>
</template>

<style scoped>
.quote {
  max-width: 520px;
  margin: 0;
}

.source {
  margin-top: var(--ti-space-2);
  padding-left: var(--ti-space-4);
}
</style>

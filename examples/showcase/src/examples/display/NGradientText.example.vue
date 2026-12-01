<script setup lang="ts">
import { NGradientText } from '@teal-ink/vue'
</script>

<template>
  <NGradientText
    class="masthead"
    :gradient="{ deg: 90, from: 'var(--ti-color-accent-text)', to: 'var(--ti-color-support)' }"
  >
    {{ $t('examples.NGradientText.masthead') }}
  </NGradientText>
</template>

<style scoped>
.masthead {
  white-space: normal;
  font-family: var(--ti-font-serif);
  font-size: var(--ti-font-size-heading);
  line-height: var(--ti-line-height-heading);
}
</style>

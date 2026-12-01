<script setup lang="ts">
import { NBreadcrumb, NBreadcrumbItem } from '@teal-ink/vue'

const trail = ['studio', 'ferry', 'partTwo']
</script>

<template>
  <NBreadcrumb class="trail">
    <NBreadcrumbItem v-for="crumb in trail" :key="crumb" :href="`#${crumb}`">
      {{ $t(`examples.NBreadcrumb.${crumb}`) }}
    </NBreadcrumbItem>
    <NBreadcrumbItem :clickable="false">{{ $t('examples.NBreadcrumb.chapter') }}</NBreadcrumbItem>
  </NBreadcrumb>
</template>

<style scoped>
.trail {
  white-space: normal;
}
</style>

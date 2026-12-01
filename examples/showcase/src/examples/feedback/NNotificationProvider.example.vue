<script setup lang="ts">
import { NNotificationProvider } from '@teal-ink/vue'
import NotificationProviderActions from './parts/NotificationProviderActions.vue'
</script>

<template>
  <NNotificationProvider :max="3">
    <NotificationProviderActions />
  </NNotificationProvider>
</template>

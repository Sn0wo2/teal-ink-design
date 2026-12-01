<script setup lang="ts">
import { NTimeline, NTimelineItem } from '@teal-ink/vue'

const events = [
  { key: 'draft', type: 'default', time: '2026-11-20' },
  { key: 'notes', type: 'info', time: '2026-11-24' },
  { key: 'copyedit', type: 'warning', time: '2026-11-28' },
  { key: 'scheduled', type: 'success', time: '2026-12-04 08:30' },
] as const
</script>

<template>
  <NTimeline style="max-width: 480px">
    <NTimelineItem
      v-for="event in events"
      :key="event.key"
      :type="event.type"
      :title="$t(`examples.NTimeline.${event.key}.title`)"
      :content="$t(`examples.NTimeline.${event.key}.content`)"
      :time="event.time"
    />
  </NTimeline>
</template>

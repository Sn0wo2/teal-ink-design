<script setup lang="ts">
import { NCalendar } from '@teal-ink/vue'
import { ref } from 'vue'

const value = ref(new Date(2026, 11, 4).getTime())
const events: Partial<Record<number, string>> = { 4: 'chapter12', 11: 'proofs', 18: 'chapter13', 23: 'ships' }
const eventOn = (year: number, month: number, date: number) =>
  year === 2026 && month === 12 ? events[date] : undefined
</script>

<template>
  <NCalendar v-model:value="value" style="max-width: 760px; height: 440px">
    <template #default="{ year, month, date }">
      <span v-if="eventOn(year, month, date)" class="event">
        {{ $t(`examples.NCalendar.events.${eventOn(year, month, date)}`) }}
      </span>
    </template>
  </NCalendar>
</template>

<style scoped>
.event {
  display: block;
  overflow: hidden;
  color: var(--ti-color-accent-text);
  font-size: var(--ti-font-size-caption);
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'
import { localeKey, useTiTheme } from '../context'
import type { TiColorMode } from '../tokens'

const props = defineProps<{
  label?: string
  labels?: Partial<Record<TiColorMode, string>>
}>()

const options = [
  {
    mode: 'light',
    icon: 'M12 3v1m0 16v1M3 12h1m16 0h1M5.6 5.6l.7.7m11.4 11.4.7.7M5.6 18.4l.7-.7M17.7 6.3l.7-.7M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  },
  { mode: 'dark', icon: 'M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z' },
  { mode: 'system', icon: 'M4 4.5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Zm8 12v4m-4 0h8' },
] as const
const english = { label: 'Theme', light: 'Light', dark: 'Dark', system: 'System' }
const chinese = { label: '主题', light: '浅色', dark: '深色', system: '跟随系统' }

const { mode, setMode } = useTiTheme()
const locale = inject(localeKey, undefined)
const text = computed(() => {
  const defaults = locale?.value.startsWith('zh') ? chinese : english
  return {
    label: props.label ?? defaults.label,
    light: props.labels?.light ?? defaults.light,
    dark: props.labels?.dark ?? defaults.dark,
    system: props.labels?.system ?? defaults.system,
  }
})
const selected = ref(mode.value)
let dragPointer: number | undefined
let dragEvents: AbortController | undefined

watch(mode, (value) => { selected.value = value })
onBeforeUnmount(stopDrag)

function select(value: TiColorMode, trigger: HTMLElement) {
  if (value === selected.value) return
  selected.value = value
  void setMode(value, trigger)
}

function startDrag(value: TiColorMode, event: PointerEvent) {
  if (event.button !== 0) return
  stopDrag()
  dragPointer = event.pointerId
  dragEvents = new AbortController()
  window.addEventListener('pointerup', stopDrag, { signal: dragEvents.signal, capture: true })
  window.addEventListener('pointercancel', stopDrag, { signal: dragEvents.signal, capture: true })
  window.addEventListener('blur', stopDrag, { signal: dragEvents.signal })
  const target = event.target as Element
  if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId)
  select(value, event.currentTarget as HTMLElement)
}

function stopDrag(event?: Event) {
  if (event instanceof PointerEvent && event.pointerId !== dragPointer) return
  dragPointer = undefined
  dragEvents?.abort()
  dragEvents = undefined
}
</script>

<template>
  <div
    class="ti-theme-switch"
    role="group"
    :aria-label="text.label"
    :style="{ '--ti-theme-switch-index': options.findIndex((option) => option.mode === selected) }"
  >
    <span class="ti-theme-switch__indicator" aria-hidden="true" />
    <button
      v-for="option in options"
      :key="option.mode"
      type="button"
      class="ti-theme-switch__option"
      :aria-label="text[option.mode]"
      :title="text[option.mode]"
      :aria-pressed="selected === option.mode"
      @click="select(option.mode, $event.currentTarget as HTMLElement)"
      @pointerdown="startDrag(option.mode, $event)"
      @pointerenter="$event.pointerId === dragPointer && select(option.mode, $event.currentTarget as HTMLElement)"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path :d="option.icon" />
      </svg>
    </button>
  </div>
</template>

<style scoped lang="scss">
.ti-theme-switch {
  position: relative;
  display: inline-flex;
  flex: none;
  padding: var(--ti-space-1);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-pill);
  background: var(--ti-color-surface);
  user-select: none;
  touch-action: pan-y;

  .ti-theme-switch__indicator {
    position: absolute;
    top: var(--ti-space-1);
    inset-inline-start: calc(var(--ti-space-1) + var(--ti-theme-switch-index) * var(--ti-control-height));
    width: var(--ti-control-height);
    height: var(--ti-control-height);
    border-radius: var(--ti-radius-pill);
    background: var(--ti-color-selection);
    transition: inset-inline-start var(--ti-motion-duration) var(--ti-motion-easing) !important;
  }
}

.ti-theme-switch__option {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--ti-control-height);
  height: var(--ti-control-height);
  padding: 0;
  border: 0;
  border-radius: var(--ti-radius-pill);
  background: none;
  color: var(--ti-color-text-secondary);
  font: inherit;
  cursor: pointer;

  &:hover,
  &[aria-pressed='true'] {
    color: var(--ti-color-text);
  }

  &:focus-visible {
    outline-offset: 0;
  }

  svg {
    width: 20px;
    height: 20px;
  }
}
</style>

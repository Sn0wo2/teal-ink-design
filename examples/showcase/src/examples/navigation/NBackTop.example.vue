<script setup lang="ts">
import { NBackTop, NIcon, NText } from '@teal-ink/vue'
import { useTemplateRef } from 'vue'

const frame = useTemplateRef<HTMLElement>('frame')
const page = useTemplateRef<HTMLElement>('page')
const chapters = ['ferryman', 'coins', 'flood', 'persimmons', 'teacher', 'lastBoat', 'bridge', 'letters', 'bell', 'son', 'eve', 'fog']
</script>

<template>
  <div ref="frame" class="frame">
    <ol ref="page" class="contents">
      <li v-for="(chapter, index) in chapters" :key="chapter">
        <NText depth="3" class="number">{{ index + 1 }}</NText>
        <NText>{{ $t(`examples.NBackTop.chapters.${chapter}`) }}</NText>
      </li>
    </ol>
    <NBackTop
      v-if="frame && page"
      :to="frame"
      :listen-to="page"
      :visibility-height="120"
      :right="16"
      :bottom="16"
      style="position: absolute"
    >
      <button type="button" class="back-top" :aria-label="$t('examples.NBackTop.label')">
        <NIcon :size="20">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 19V5m-6 6 6-6 6 6"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </NIcon>
      </button>
    </NBackTop>
  </div>
</template>

<style scoped>
.frame {
  position: relative;
  max-width: 420px;
  overflow: hidden;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
}

.contents {
  height: 240px;
  margin: 0;
  padding: var(--ti-space-2) var(--ti-space-5);
  overflow: auto;
  list-style: none;
}

.contents li {
  display: flex;
  gap: var(--ti-space-4);
  padding: var(--ti-space-3) 0;
  border-bottom: 1px solid var(--ti-color-border-subtle);
}

.number {
  width: 2ch;
  font-family: var(--ti-font-mono);
  text-align: end;
}

.back-top {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: none;
  color: inherit;
  cursor: pointer;
}
</style>

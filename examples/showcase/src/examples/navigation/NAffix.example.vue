<script setup lang="ts">
import { NAffix, NP, NText } from '@teal-ink/vue'
import { useTemplateRef } from 'vue'

const page = useTemplateRef<HTMLElement>('page')
const paragraphs = ['dawn', 'steps', 'coins', 'river']
</script>

<template>
  <div class="frame">
    <div ref="page" class="page">
      <NText depth="3">{{ $t('examples.NAffix.hint') }}</NText>
      <div class="slot">
        <NAffix v-if="page" :listen-to="page" :trigger-top="12" :top="12" position="absolute" class="chapter">
          <NText strong>{{ $t('examples.NAffix.chapter') }}</NText>
        </NAffix>
      </div>
      <NP v-for="paragraph in paragraphs" :key="paragraph">
        {{ $t(`examples.NAffix.paragraphs.${paragraph}`) }}
      </NP>
    </div>
  </div>
</template>

<style scoped>
.frame {
  position: relative;
  max-width: 480px;
  overflow: hidden;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
}

.page {
  height: 240px;
  padding: var(--ti-space-4) var(--ti-space-5);
  overflow: auto;
}

.slot {
  height: 36px;
  margin: var(--ti-space-3) 0;
}

.chapter {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-pill);
  background: var(--ti-color-raised);
}

.chapter.n-affix--affixed {
  box-shadow: var(--ti-shadow-floating);
}
</style>

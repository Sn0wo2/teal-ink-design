<script setup lang="ts">
import { NAnchor, NAnchorLink, NFlex, NH3, NP } from '@teal-ink/vue'
import { useId } from 'vue'

const id = useId()
const essays = ['well', 'tea', 'pines', 'snow']
</script>

<template>
  <NFlex :size="24" :wrap="false" style="max-width: 640px">
    <NAnchor :offset-target="`#${id}-letters`" :bound="24" ignore-gap style="flex: none">
      <NAnchorLink
        v-for="essay in essays"
        :key="essay"
        :title="$t(`examples.NAnchor.${essay}.title`)"
        :href="`#${id}-${essay}`"
      />
    </NAnchor>
    <div :id="`${id}-letters`" class="letters">
      <section v-for="essay in essays" :id="`${id}-${essay}`" :key="essay">
        <NH3 class="heading">{{ $t(`examples.NAnchor.${essay}.title`) }}</NH3>
        <NP>{{ $t(`examples.NAnchor.${essay}.body`) }}</NP>
      </section>
    </div>
  </NFlex>
</template>

<style scoped>
.letters {
  flex: 1;
  min-width: 0;
  height: 240px;
  overflow: auto;
}

.letters section:last-child {
  min-height: 100%;
}

.heading {
  margin: 0 0 var(--ti-space-2);
}
</style>

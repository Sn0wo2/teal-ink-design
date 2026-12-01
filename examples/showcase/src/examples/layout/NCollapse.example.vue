<script setup lang="ts">
import { NCollapse, NCollapseItem, NText } from '@teal-ink/vue'

const questions = ['schedule', 'archive', 'shipping']
</script>

<template>
  <NCollapse accordion default-expanded-names="schedule" style="max-width: 560px">
    <NCollapseItem
      v-for="question in questions"
      :key="question"
      :name="question"
      :title="$t(`examples.NCollapse.${question}.title`)"
    >
      <NText>{{ $t(`examples.NCollapse.${question}.answer`) }}</NText>
    </NCollapseItem>
  </NCollapse>
</template>

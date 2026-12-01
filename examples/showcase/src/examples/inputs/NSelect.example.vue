<script setup lang="ts">
import { NForm, NFormItem, NSelect } from '@teal-ink/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const status = ref<string | null>('review')
const reviewers = ref<string[]>(['suWan', 'luChuan'])
const statuses = computed(() =>
  ['draft', 'review', 'scheduled', 'published'].map((value) => {
    return { label: t(`examples.NSelect.statuses.${value}`), value, disabled: value === 'published' }
  }),
)
const team = computed(() =>
  ['linQing', 'suWan', 'xuRan', 'luChuan'].map((value) => {
    return { label: t(`examples.NSelect.team.${value}`), value }
  }),
)
</script>

<template>
  <NForm label-placement="top" class="example-field">
    <NFormItem :label="t('examples.NSelect.status')">
      <NSelect v-model:value="status" :options="statuses" />
    </NFormItem>
    <NFormItem :label="t('examples.NSelect.reviewers')">
      <NSelect
        v-model:value="reviewers"
        :options="team"
        multiple
        filterable
        clearable
        :placeholder="t('examples.NSelect.reviewersPlaceholder')"
      />
    </NFormItem>
  </NForm>
</template>

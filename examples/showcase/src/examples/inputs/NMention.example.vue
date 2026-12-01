<script setup lang="ts">
import { NMention } from '@teal-ink/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTranslatedRef } from '../../utils/composables'

const { t } = useI18n({ useScope: 'global' })
const team = computed(() =>
  ['linQing', 'suWan', 'xuRan', 'luChuan'].map((person) => {
    const name = t(`examples.NMention.team.${person}`)
    return { label: `${name} · ${t(`examples.NMention.roles.${person}`)}`, value: name }
  }),
)
const comment = useTranslatedRef(() =>
  t('examples.NMention.comment', { name: `@${t('examples.NMention.team.luChuan')}` }),
)
</script>

<template>
  <NMention
    v-model:value="comment"
    :options="team"
    type="textarea"
    :autosize="{ minRows: 3 }"
    :placeholder="t('examples.NMention.placeholder')"
    class="example-field"
  />
</template>

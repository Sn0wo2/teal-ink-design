<script setup lang="ts">
import { type FormRules, NButton, NForm, NFormItem, NInput, useMessage } from '@teal-ink/vue'
import { computed, ref, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const message = useMessage()
const form = useTemplateRef('form')
const pitch = ref({ title: '', email: '', summary: '' })
const rules = computed<FormRules>(() => {
  return {
    title: { required: true, message: t('examples.NForm.titleRequired'), trigger: 'blur' },
    email: { required: true, type: 'email', message: t('examples.NForm.emailInvalid'), trigger: ['input', 'blur'] },
  }
})

async function submit() {
  try {
    await form.value?.validate()
    message.success(t('examples.NForm.sent'))
  } catch {
    message.warning(t('examples.NForm.checkFields'))
  }
}
</script>

<template>
  <NForm ref="form" :model="pitch" :rules="rules" class="example-field">
    <NFormItem :label="t('examples.NForm.title')" path="title">
      <NInput v-model:value="pitch.title" :placeholder="t('examples.NForm.titlePlaceholder')" />
    </NFormItem>
    <NFormItem :label="t('examples.NForm.email')" path="email">
      <NInput v-model:value="pitch.email" placeholder="you@example.com" :input-props="{ type: 'email' }" />
    </NFormItem>
    <NFormItem :label="t('examples.NForm.summary')" path="summary">
      <NInput v-model:value="pitch.summary" type="textarea" :maxlength="280" show-count :autosize="{ minRows: 2 }" />
    </NFormItem>
    <NButton type="primary" @click="submit">{{ t('examples.NForm.submit') }}</NButton>
  </NForm>
</template>

<script setup lang="ts">
import { NForm, NFormItemGi, NFormItemGridItem, NGrid, NInput } from '@teal-ink/vue'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTranslatedRef } from '../../utils/composables'

const { t } = useI18n({ useScope: 'global' })
const profile = reactive({
  penName: useTranslatedRef(() => t('examples.NFormItemGi.penNameValue')),
  city: useTranslatedRef(() => t('examples.NFormItemGi.cityValue')),
  bio: useTranslatedRef(() => t('examples.NFormItemGi.bioValue')),
})
</script>

<template>
  <NForm :model="profile" label-placement="top" style="max-width: 560px">
    <NGrid cols="1 400:2" :x-gap="16">
      <NFormItemGi :label="t('examples.NFormItemGi.penName')" path="penName">
        <NInput v-model:value="profile.penName" />
      </NFormItemGi>
      <NFormItemGi :label="t('examples.NFormItemGi.city')" path="city">
        <NInput v-model:value="profile.city" />
      </NFormItemGi>
      <NFormItemGridItem span="1 400:2" :label="t('examples.NFormItemGi.bio')" path="bio">
        <NInput v-model:value="profile.bio" type="textarea" :autosize="{ minRows: 2 }" />
      </NFormItemGridItem>
    </NGrid>
  </NForm>
</template>

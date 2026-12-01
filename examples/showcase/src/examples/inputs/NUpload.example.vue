<script setup lang="ts">
import { NFlex, NP, NText, NUpload, NUploadDragger, NUploadFileList, NUploadTrigger, type UploadFileInfo } from '@teal-ink/vue'
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n({ useScope: 'global' })
const seeded = ['chapterFile', 'coverFile']
const files = ref<UploadFileInfo[]>([
  { id: 'chapterFile', name: t('examples.NUpload.chapterFile'), status: 'finished' },
  { id: 'coverFile', name: t('examples.NUpload.coverFile'), status: 'error' },
])

watch(locale, () => {
  files.value = files.value.map((file) => (seeded.includes(file.id) ? { ...file, name: t(`examples.NUpload.${file.id}`) } : file))
})
</script>

<template>
  <NUpload v-model:file-list="files" abstract multiple :default-upload="false" accept=".docx,.md,.txt,.png,.jpg">
    <NFlex vertical :size="12" style="max-width: 520px">
      <NUploadTrigger>
        <NUploadDragger>
          <NText>{{ t('examples.NUpload.drop') }}</NText>
          <NP depth="3" style="margin: var(--ti-space-1) 0 0">{{ t('examples.NUpload.formats') }}</NP>
        </NUploadDragger>
      </NUploadTrigger>
      <NUploadFileList />
    </NFlex>
  </NUpload>
</template>

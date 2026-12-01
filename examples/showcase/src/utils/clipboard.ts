import { useMessage } from "@teal-ink/vue"
import { useI18n } from "vue-i18n"

export function useCopy() {
  const { t } = useI18n({ useScope: "global" })
  const message = useMessage()
  return async (value: string, label = value) => {
    try {
      await navigator.clipboard.writeText(value)
      message.success(t("common.copied", { value: label }))
    } catch {
      message.error(t("common.copyFailed"))
    }
  }
}

import { createI18n } from "vue-i18n"
import en from "./assets/i18n/en.json"
import zhCN from "./assets/i18n/zh-CN.json"
import { readStoredLocale } from "./utils/storage"

const requestedLocale = new URLSearchParams(location.search).get("lang") || readStoredLocale() || navigator.language

export const i18n = createI18n({
  legacy: false,
  locale: requestedLocale.toLowerCase().startsWith("en") ? "en" : "zh-CN",
  fallbackLocale: "zh-CN",
  messages: { "zh-CN": zhCN, en },
})

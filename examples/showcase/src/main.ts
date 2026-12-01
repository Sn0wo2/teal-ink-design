import { createApp } from "vue"
import App from "./App.vue"
import { i18n } from "./i18n"
import "@fontsource-variable/noto-sans-sc"
import "@fontsource-variable/noto-serif-sc"
import "@fontsource-variable/noto-sans-mono"

createApp(App).use(i18n).mount("#app")

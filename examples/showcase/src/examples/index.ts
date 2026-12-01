import { type Component, defineAsyncComponent } from "vue"
import { i18n } from "../i18n"
import { exampleName } from "../utils/example-name"
import { families } from "./families"

export const groups = ["teal", "theme", "inputs", "display", "feedback", "navigation", "layout"] as const

const components = import.meta.glob<Component>("./*/*.example.vue", { import: "default" })
const sources = import.meta.glob<string>("./*/*.example.vue", { eager: true, import: "default", query: "?raw" })
const messages = import.meta.glob<Record<string, object>>("./*/i18n.json", { eager: true, import: "default" })

for (const group of Object.values(messages)) {
  for (const [locale, examples] of Object.entries(group)) i18n.global.mergeLocaleMessage(locale, { examples })
}

export const examples = Object.entries(components)
  .map(([path, load]) => {
    const group = groups.find((name) => path.startsWith(`./${name}/`))
    const source = sources[path]
    if (!group || source === undefined) throw new Error(`Unexpected example path: ${path}`)
    const name = exampleName(path)
    return { name, group, component: defineAsyncComponent(load), source, members: families[name] ?? [] }
  })
  .sort((a, b) => a.name.localeCompare(b.name))

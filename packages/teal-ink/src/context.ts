import { type ComputedRef, type InjectionKey, inject, type Ref } from "vue"
import type { TiColorMode, TiTheme } from "./tokens"

export interface TiThemeContext {
  mode: Ref<TiColorMode>
  theme: ComputedRef<TiTheme>
  setMode: (mode: TiColorMode, trigger?: HTMLElement) => Promise<void>
}

export const themeKey: InjectionKey<TiThemeContext> = Symbol("teal-ink-theme")
export const localeKey: InjectionKey<ComputedRef<string>> = Symbol("teal-ink-locale")

export function useTiTheme() {
  const context = inject(themeKey)
  if (!context) throw new Error("Render Teal Ink components inside a TiProvider")
  return context
}

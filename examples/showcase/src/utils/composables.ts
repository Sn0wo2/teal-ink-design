import { computed, type Ref, ref, watch } from "vue"

export function useTranslatedRef<T>(translate: () => T) {
  const source = computed(translate)
  const value = ref(source.value) as Ref<T>
  watch(source, (next, previous) => {
    if (JSON.stringify(value.value) === JSON.stringify(previous)) value.value = next
  })
  return value
}

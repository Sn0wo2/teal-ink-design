<script setup lang="ts">
import { NCode, NEmpty, NFormItem, NSelect, NSpin, NTable, type SelectOption, TiButton, TiInput, useTiTheme } from '@teal-ink/vue'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { examples, groups } from '../examples'
import { useCopy } from '../utils/clipboard'

const views = ['preview', 'code', 'api'] as const
const isolated = new Set(['NGlobalStyle', 'NThemeEditor'])
const internalProp = /^(private|internal|builtinTheme)/

const { t, locale } = useI18n({ useScope: 'global' })
const copy = useCopy()
const { theme } = useTiTheme()
const byName = new Map(examples.flatMap((example) => [example.name, ...example.members].map((name) => [name, example])))
const fallback = byName.get('TiButton')
if (!fallback) throw new Error('The TiButton example is missing')
const fromLocation = () => byName.get(new URLSearchParams(location.search).get('component') ?? '') ?? fallback
const current = shallowRef(fromLocation())
const view = ref<(typeof views)[number]>('preview')
const query = ref('')
const resetKey = ref(0)
const library = shallowRef<Record<string, unknown>>()
const libraryFailed = ref(false)
const list = useTemplateRef<HTMLElement>('list')
const sync = () => {
  current.value = fromLocation()
}

const directory = computed(() => {
  const text = query.value.trim().toLocaleLowerCase()
  return groups.flatMap((group) => {
    const items = examples.flatMap((example) => {
      const found = example.group === group && match(example, text)
      return found ? [found] : []
    })
    return items.length ? [{ group, items }] : []
  })
})
const focusable = computed(() => {
  const visible = directory.value.flatMap(({ items }) => items.map(({ example }) => example))
  return visible.includes(current.value) ? current.value : visible[0]
})
const options = computed(() =>
  groups.map((group) => {
    return {
      type: 'group' as const,
      key: group,
      label: t(`workshop.groups.${group}`),
      children: examples
        .filter((example) => example.group === group)
        .map(({ name }) => {
          return { label: name, value: name }
        }),
    }
  }),
)
const names = computed(() => [current.value.name, ...current.value.members])
const frameSource = computed(
  () => `?${new URLSearchParams({ preview: current.value.name, theme: theme.value, lang: locale.value })}`,
)
const code = computed(() => [
  { key: 'import', language: 'javascript', source: `import { ${names.value.join(', ')} } from '@teal-ink/vue'` },
  { key: 'source', language: 'html', source: current.value.source },
])
const api = computed(() => {
  const components = library.value
  if (!components) return []
  return names.value.map((name) => {
    const component = components[name] as {
      props?: Record<string, unknown>
      emits?: string[] | Record<string, unknown>
    }
    const events = Array.isArray(component.emits) ? component.emits : Object.keys(component.emits ?? {})
    return {
      name,
      rows: [
        ...Object.entries(component.props ?? {})
          .filter(([prop]) => !internalProp.test(prop))
          .map(([prop, definition]) => describe(prop, definition)),
        ...events.map((event) => {
          return { name: `on${event.charAt(0).toUpperCase()}${event.slice(1)}`, type: 'function', value: '—' }
        }),
      ],
    }
  })
})

function match(example: (typeof examples)[number], text: string) {
  if (!text) return { example, hits: [] }
  const hits = example.members.filter((member) => member.toLocaleLowerCase().includes(text))
  const label = `${example.name} ${t(`workshop.groups.${example.group}`)}`.toLocaleLowerCase()
  return hits.length || label.includes(text) ? { example, hits } : undefined
}

function filter(pattern: string, option: SelectOption) {
  const example = byName.get(String(option.value))
  return example !== undefined && match(example, pattern.trim().toLocaleLowerCase()) !== undefined
}

function describe(name: string, definition: unknown) {
  const prop: { type?: unknown; default?: unknown } =
    typeof definition === 'object' && definition !== null && !Array.isArray(definition) ? definition : { type: definition }
  const types = [
    ...new Set([prop.type].flat().map((type) => (typeof type === 'function' ? type.name.toLowerCase() : 'any'))),
  ]
  let value = types.includes('boolean') ? 'false' : '—'
  if ('default' in prop) value = typeof prop.default === 'function' ? '() => …' : String(JSON.stringify(prop.default))
  return { name, type: types.join(' | '), value }
}

function loadLibrary() {
  libraryFailed.value = false
  void import('../utils/library').then(
    (module) => {
      library.value = module.library
    },
    () => {
      libraryFailed.value = true
    },
  )
}

function show(next: (typeof views)[number]) {
  view.value = next
  if (next === 'api' && !library.value) loadLibrary()
}

function select(name: string) {
  const example = byName.get(name)
  if (!example) return
  current.value = example
  const url = new URL(location.href)
  url.searchParams.set('component', example.name)
  history.replaceState(history.state, '', url)
}

function move(event: KeyboardEvent) {
  const items = [...(list.value?.querySelectorAll('button') ?? [])]
  const index = items.indexOf(event.target as HTMLButtonElement)
  const targets: Record<string, number> = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: items.length - 1 }
  const next = items[targets[event.key] ?? -1]
  if (index < 0 || !next) return
  event.preventDefault()
  next.focus()
}

onMounted(() => {
  window.addEventListener('popstate', sync)
  if (!new URLSearchParams(location.search).has('component')) return
  const item = list.value?.querySelector<HTMLElement>('[aria-current]')
  if (list.value && item) list.value.scrollTop = item.offsetTop - list.value.clientHeight / 2
  if (!location.hash) document.getElementById('components')?.scrollIntoView()
})
onBeforeUnmount(() => window.removeEventListener('popstate', sync))
</script>

<template>
  <div class="workshop">
    <div class="workbench">
      <aside class="directory" :aria-label="t('workshop.directory')">
        <TiInput
          v-model="query"
          class="directory__search"
          :label="t('workshop.search')"
          :placeholder="t('workshop.placeholder')"
          :hint="t('workshop.count', { examples: examples.length, components: byName.size })"
          clearable
        />
        <NFormItem class="directory__picker" :label="t('workshop.picker')" :show-feedback="false">
          <NSelect
            :value="current.name"
            :options="options"
            :filter="filter"
            :aria-label="t('workshop.picker')"
            filterable
            @update:value="select"
          />
        </NFormItem>
        <div v-if="directory.length" ref="list" class="directory__list">
          <div v-for="{ group, items } in directory" :key="group" class="directory__group">
            <h3>{{ t(`workshop.groups.${group}`) }}</h3>
            <ul>
              <li v-for="{ example, hits } in items" :key="example.name">
                <button
                  type="button"
                  class="directory__item"
                  :tabindex="example === focusable ? 0 : -1"
                  :aria-current="example === current ? 'true' : undefined"
                  @click="select(example.name)"
                  @keydown="move"
                >
                  {{ example.name }}<span v-if="hits.length" class="directory__hits">{{ hits.join(', ') }}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <NEmpty v-else class="directory__empty" :description="t('workshop.empty', { query })">
          <template #extra>
            <TiButton size="small" @click="query = ''">{{ t('workshop.clear') }}</TiButton>
          </template>
        </NEmpty>
      </aside>

      <section class="stage" aria-labelledby="stage-title">
        <header class="stage__head">
          <div class="stage__meta">
            <p class="stage__group">{{ t(`workshop.groups.${current.group}`) }}</p>
            <h3 id="stage-title" class="stage__title">{{ current.name }}</h3>
            <p v-if="current.members.length" class="stage__members">
              {{ t('workshop.members', { names: current.members.join(', ') }) }}
            </p>
          </div>
          <div class="views" role="group" :aria-label="t('workshop.view')">
            <button v-for="name in views" :key="name" type="button" :aria-pressed="view === name" @click="show(name)">
              {{ t(`workshop.views.${name}`) }}
            </button>
          </div>
        </header>

        <div v-if="view === 'preview'" class="stage__body">
          <iframe
            v-if="isolated.has(current.name)"
            :key="resetKey"
            class="preview preview--frame"
            :src="frameSource"
            :title="t('workshop.isolated', { name: current.name })"
          />
          <div v-else :key="`${current.name}-${resetKey}`" class="preview">
            <div class="preview__content"><component :is="current.component" /></div>
          </div>
          <div class="preview__tools">
            <TiButton variant="text" size="small" @click="resetKey++">{{ t('workshop.reset') }}</TiButton>
            <TiButton variant="text" size="small" tag="a" :href="frameSource" target="_blank" rel="noopener">
              {{ t('workshop.open') }}
            </TiButton>
          </div>
        </div>

        <div v-else-if="view === 'code'" class="stage__body code">
          <div v-for="block in code" :key="block.key" class="code__block">
            <div class="code__bar">
              <span>{{ t(`workshop.code.${block.key}`) }}</span>
              <TiButton
                variant="text"
                size="small"
                :aria-label="t(`workshop.code.${block.key}Copy`)"
                @click="copy(block.source, t(`workshop.code.${block.key}`))"
              >
                {{ t('common.copy') }}
              </TiButton>
            </div>
            <NCode
              :code="block.source"
              :language="block.language"
              :show-line-numbers="block.key === 'source'"
              class="code__content"
            />
          </div>
        </div>

        <div v-else class="stage__body api">
          <p class="api__note">{{ t('workshop.apiNote') }}</p>
          <NEmpty v-if="libraryFailed" role="alert" :description="t('workshop.apiFailed')">
            <template #extra>
              <TiButton size="small" @click="loadLibrary">{{ t('workshop.retry') }}</TiButton>
            </template>
          </NEmpty>
          <NSpin v-else-if="!library" />
          <section v-for="entry in api" :key="entry.name" :aria-labelledby="`api-${entry.name}`">
            <h4 :id="`api-${entry.name}`" class="api__name">{{ entry.name }}</h4>
            <div v-if="entry.rows.length" class="api__table">
              <NTable size="small">
                <thead>
                  <tr>
                    <th v-for="column in ['name', 'type', 'value']" :key="column">
                      {{ t(`workshop.columns.${column}`) }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in entry.rows" :key="row.name">
                    <td><code>{{ row.name }}</code></td>
                    <td><code>{{ row.type }}</code></td>
                    <td><code>{{ row.value }}</code></td>
                  </tr>
                </tbody>
              </NTable>
            </div>
            <p v-else class="api__note">{{ t('workshop.noProps') }}</p>
          </section>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped lang="scss">
.workshop {
  min-width: 0;
  container-type: inline-size;
}
h3, h4, p { margin: 0; }
code { font-family: var(--ti-font-mono); }
.workbench {
  display: grid;
  grid-template-columns: 256px minmax(0, 1fr);
  overflow: hidden;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);
}
.directory {
  display: flex;
  flex-direction: column;
  gap: var(--ti-space-4);
  min-width: 0;
  padding: var(--ti-space-5) var(--ti-space-4);
  border-right: 1px solid var(--ti-color-border);
  background: var(--ti-color-surface);
}
.directory__picker { display: none; }
.directory__list {
  position: relative;
  flex: 1 0 0;
  min-height: 320px;
  margin-inline: calc(-1 * var(--ti-space-2));
  padding: var(--ti-space-1) var(--ti-space-2);
  overflow-y: auto;
  overscroll-behavior: contain;
}
.directory__group {
  & + & { margin-top: var(--ti-space-4); }

  h3 {
    padding: 0 var(--ti-space-3) var(--ti-space-1);
    color: var(--ti-color-text-secondary);
    font-size: var(--ti-font-size-caption);
    font-weight: 500;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
}
.directory__item {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--ti-space-2);
  width: 100%;
  min-height: 32px;
  padding: var(--ti-space-1) var(--ti-space-3);
  border: 0;
  border-radius: var(--ti-radius-control);
  background: none;
  color: var(--ti-color-text);
  font: var(--ti-font-size-label) / 1.6 var(--ti-font-mono);
  text-align: left;
  cursor: pointer;

  &:hover { background: var(--ti-color-raised); }

  &[aria-current='true'] {
    background: var(--ti-color-selection);
    color: var(--ti-color-on-selection);
  }
}
.directory__hits {
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-caption);
}
.stage {
  min-width: 0;
  padding: var(--ti-space-6);
}
.stage__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--ti-space-4);
}
.stage__meta { min-width: 0; }
.stage__group, .stage__members {
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
}
.stage__title {
  margin-block: var(--ti-space-1);
  font: 500 1.5rem / 1.3 var(--ti-font-mono);
}
.views {
  display: inline-flex;
  flex: none;
  gap: var(--ti-space-1);
  padding: var(--ti-space-1);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-pill);
  background: var(--ti-color-surface);

  button {
    min-width: 64px;
    height: var(--ti-control-height);
    padding-inline: var(--ti-space-4);
    border: 0;
    border-radius: var(--ti-radius-pill);
    background: none;
    color: var(--ti-color-text-secondary);
    font: inherit;
    font-size: var(--ti-font-size-label);
    cursor: pointer;

    &:hover { color: var(--ti-color-text); }

    &[aria-pressed='true'] {
      background: var(--ti-color-selection);
      color: var(--ti-color-on-selection);
    }
  }
}
.stage__body {
  min-width: 0;
  margin-top: var(--ti-space-5);
}
.preview {
  display: grid;
  align-items: center;
  width: 100%;
  min-height: 480px;
  padding: var(--ti-space-8);
  overflow: auto;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-canvas);
}
.preview__content { min-width: 0; }
.preview--frame {
  display: block;
  height: 560px;
  padding: 0;
}
.preview__tools {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--ti-space-3);
  margin-top: var(--ti-space-3);
}
.code {
  display: grid;
  gap: var(--ti-space-4);
}
.code__block {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-surface);
}
.code__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-3);
  min-height: 44px;
  padding: 0 var(--ti-space-3) 0 var(--ti-space-4);
  border-bottom: 1px solid var(--ti-color-border);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
}
.code__content {
  display: flex;
  max-height: 520px;
  padding: var(--ti-space-4);
  overflow: auto;
  font-size: var(--ti-font-size-label);
}
.api {
  display: grid;
  gap: var(--ti-space-8);
}
.api__note {
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
}
.api__name {
  margin-bottom: var(--ti-space-3);
  font: 500 var(--ti-font-size-body) / 1.5 var(--ti-font-mono);
}
.api__table {
  max-height: 480px;
  overflow: auto;

  code { font-size: var(--ti-font-size-label); }
}
@container (max-width: 799px) {
  .workbench { grid-template-columns: minmax(0, 1fr); }
  .directory {
    padding: var(--ti-space-4);
    border-right: 0;
    border-bottom: 1px solid var(--ti-color-border);
  }
  .directory__search, .directory__list, .directory__empty { display: none; }
  .directory__picker { display: grid; }
  .stage { padding: var(--ti-space-4); }
  .preview:not(.preview--frame) {
    min-height: 320px;
    padding: var(--ti-space-4);
  }
}
@media (pointer: coarse) {
  .directory__item { min-height: 44px; }
}
</style>

<script setup lang="ts">
import { createCssVariables, NCode, palette, TiButton, TiLogo, TiThemeSwitch, themes, useTiTheme } from '@teal-ink/vue'
import { computed, defineAsyncComponent, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCopy } from './utils/clipboard'

const ComponentWorkshop = defineAsyncComponent(() => import('./components/ComponentWorkshop.vue'))
const swatches = {
  lights: ['paper', 'ivory', 'sand'],
  blacks: ['ink', 'charcoal'],
  theme: ['teal', 'sage'],
} as const
const roles = {
  surfaces: ['canvas', 'surface', 'raised', 'text', 'textSecondary'],
  accent: ['accent', 'accentHover', 'accentPressed', 'accentText', 'onAccent', 'support'],
  lines: ['border', 'borderStrong', 'borderSubtle', 'selection', 'onSelection', 'focus'],
  states: ['success', 'info', 'warning', 'error'],
} as const

const { t, locale } = useI18n({ useScope: 'global' })
const copy = useCopy()
const { theme } = useTiTheme()
const copyLabel = (name: string, value: string) => t('common.copyValue', { value: `${name} ${value}` })
const routes = computed(() => {
  const [naive, date] = locale.value === 'en' ? ['enUS', 'dateEnUS'] : ['zhCN', 'dateZhCN']
  const hello = t('showcase.start.hello')
  return [
    {
      title: 'Vue 3',
      text: t('showcase.start.vue'),
      install: 'npm install @teal-ink/vue',
      code: `<script setup lang="ts">
import { ${[date, naive, 'TiButton', 'TiProvider'].sort((a, b) => a.localeCompare(b)).join(', ')} } from '@teal-ink/vue'
import '@teal-ink/vue/style.css'
\x3c/script>

<template>
  <TiProvider mode="system" :locale="${naive}" :date-locale="${date}">
    <TiButton variant="primary">${hello}</TiButton>
  </TiProvider>
</template>`,
    },
    {
      title: 'Web Components',
      text: t('showcase.start.elements'),
      install: 'npm install @teal-ink/elements',
      code: `<script type="module">
  import '@teal-ink/elements/register'
\x3c/script>

<ti-provider mode="system" locale="${locale.value === 'en' ? 'en-US' : 'zh-CN'}">
  <ti-button variant="primary">${hello}</ti-button>
</ti-provider>`,
    },
  ]
})

watchEffect(() => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themes[theme.value].canvas))
</script>

<template>
  <div id="top" class="showcase">
    <a href="#main" class="skip-link">{{ t('showcase.skip') }}</a>
    <header class="site-header">
      <div class="wrap site-header__inner">
        <a href="#top" class="brand" :aria-label="t('showcase.home')">
          <TiLogo :size="28" />
          <span class="brand__name">{{ t('showcase.brand') }}</span>
        </a>
        <nav class="site-nav" :aria-label="t('showcase.nav.label')">
          <a href="#colors">{{ t('showcase.nav.colors') }}</a>
          <a href="#type">{{ t('showcase.nav.type') }}</a>
          <a href="#components">{{ t('showcase.nav.components') }}</a>
          <a href="#start">{{ t('showcase.nav.start') }}</a>
        </nav>
        <div class="site-tools">
          <button
            type="button"
            class="language"
            :lang="locale === 'en' ? 'zh-CN' : 'en'"
            @click="locale = locale === 'en' ? 'zh-CN' : 'en'"
          >
            {{ t('showcase.language') }}
          </button>
          <TiThemeSwitch />
        </div>
      </div>
    </header>

    <main id="main" class="wrap" tabindex="-1">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero__copy">
          <p class="hero__eyebrow">Vue 3 · Naive UI · Web Components</p>
          <h1 id="hero-title">
            <span>{{ t('showcase.hero.title') }}</span>
            <span>{{ t('showcase.hero.titleEnd') }}</span>
          </h1>
          <p class="hero__lede">{{ t('showcase.hero.lede') }}</p>
          <div class="hero__actions">
            <TiButton tag="a" href="#components" variant="primary" size="large">{{ t('showcase.hero.browse') }}</TiButton>
            <TiButton tag="a" href="#start" size="large">{{ t('showcase.nav.start') }}</TiButton>
          </div>
        </div>
        <div class="palette">
          <div v-for="(names, group) in swatches" :key="group" class="palette__group">
            <p class="palette__label">{{ t(`showcase.palette.groups.${group}`) }}</p>
            <div class="palette__row">
              <button
                v-for="name in names"
                :key="name"
                type="button"
                class="swatch"
                :aria-label="copyLabel(t(`showcase.palette.colors.${name}`), palette[name])"
                @click="copy(palette[name])"
              >
                <span class="swatch__color" :style="{ background: palette[name] }" />
                <span class="swatch__name">{{ t(`showcase.palette.colors.${name}`) }}</span>
                <code class="swatch__value">{{ palette[name] }}</code>
              </button>
            </div>
          </div>
          <p class="palette__hint">{{ t('showcase.palette.hint') }}</p>
        </div>
      </section>

      <section id="colors" class="section" aria-labelledby="colors-title">
        <header class="section__head">
          <h2 id="colors-title">{{ t('showcase.colors.title') }}</h2>
          <p>{{ t('showcase.colors.lede') }}</p>
        </header>
        <div class="modes">
          <section
            v-for="mode in (['light', 'dark'] as const)"
            :key="mode"
            class="mode"
            :style="createCssVariables(mode)"
            :aria-labelledby="`mode-${mode}`"
          >
            <header class="mode__head">
              <h3 :id="`mode-${mode}`">{{ t(`showcase.colors.${mode}.title`) }}</h3>
              <p>{{ t(`showcase.colors.${mode}.note`) }}</p>
            </header>
            <div v-for="(names, group) in roles" :key="group" class="mode__group">
              <h4>{{ t(`showcase.colors.groups.${group}`) }}</h4>
              <ul class="tiles">
                <li v-for="role in names" :key="role">
                  <button
                    type="button"
                    class="tile"
                    :aria-label="copyLabel(t(`showcase.colors.roles.${role}`), themes[mode][role])"
                    @click="copy(themes[mode][role])"
                  >
                    <span class="sample" :data-role="role" :style="{ '--sample': themes[mode][role] }" />
                    <span class="tile__name">{{ t(`showcase.colors.roles.${role}`) }}</span>
                    <code class="tile__value">{{ themes[mode][role] }}</code>
                  </button>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </section>

      <section id="type" class="section" aria-labelledby="type-title">
        <header class="section__head">
          <h2 id="type-title">{{ t('showcase.type.title') }}</h2>
          <p>{{ t('showcase.type.lede') }}</p>
        </header>
        <dl class="faces">
          <div class="face">
            <dt>
              <span class="face__family">Noto Serif SC</span>
              <code>--ti-font-serif</code>
              <span>{{ t('showcase.type.serif.usage') }}</span>
            </dt>
            <dd class="face__sample face__sample--serif">{{ t('showcase.type.serif.sample') }}</dd>
          </div>
          <div class="face">
            <dt>
              <span class="face__family">Noto Sans SC</span>
              <code>--ti-font-sans</code>
              <span>{{ t('showcase.type.sans.usage') }}</span>
            </dt>
            <dd class="face__sample face__sample--sans">{{ t('showcase.type.sans.sample') }}</dd>
          </div>
          <div class="face">
            <dt>
              <span class="face__family">Noto Sans Mono</span>
              <code>--ti-font-mono</code>
              <span>{{ t('showcase.type.mono.usage') }}</span>
            </dt>
            <dd class="face__sample face__sample--mono">import { TiButton } from '@teal-ink/vue' · 4,820 · 08:30</dd>
          </div>
        </dl>
      </section>

      <section id="components" class="section" aria-labelledby="components-title">
        <header class="section__head">
          <h2 id="components-title">{{ t('showcase.nav.components') }}</h2>
          <p>{{ t('showcase.components.lede') }}</p>
        </header>
        <ComponentWorkshop />
      </section>

      <section id="start" class="section" aria-labelledby="start-title">
        <header class="section__head">
          <h2 id="start-title">{{ t('showcase.nav.start') }}</h2>
          <p>{{ t('showcase.start.lede') }}</p>
        </header>
        <div class="routes">
          <article v-for="route in routes" :key="route.title" class="route">
            <h3>{{ route.title }}</h3>
            <p>{{ route.text }}</p>
            <div class="command">
              <code>{{ route.install }}</code>
              <TiButton
                variant="text"
                size="small"
                :aria-label="t('common.copyValue', { value: route.install })"
                @click="copy(route.install)"
              >
                {{ t('common.copy') }}
              </TiButton>
            </div>
            <NCode :code="route.code" language="html" class="route__code" />
          </article>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="wrap site-footer__inner">
        <p class="site-footer__brand">
          <TiLogo :size="20" />
          <span>{{ t('showcase.footer.note') }}</span>
        </p>
        <nav :aria-label="t('showcase.footer.links')">
          <a href="https://github.com/Sn0wo2/teal-ink-design">GitHub</a>
          <a href="https://www.npmjs.com/package/@teal-ink/vue">npm</a>
          <a href="#top">{{ t('showcase.footer.top') }}</a>
        </nav>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.showcase {
  --gutter: var(--ti-space-8);
  color: var(--ti-color-text);
  overflow-wrap: anywhere;
}
.wrap {
  width: min(1200px, 100% - 2 * var(--gutter));
  margin-inline: auto;
}
h1, h2, h3, h4, p, dl, dd { margin: 0; }
code { font-family: var(--ti-font-mono); }
.skip-link {
  position: fixed;
  top: var(--ti-space-3);
  left: var(--ti-space-3);
  z-index: 20;
  padding: var(--ti-space-3) var(--ti-space-4);
  border: 1px solid var(--ti-color-border-strong);
  border-radius: var(--ti-radius-control);
  background: var(--ti-color-raised);
  color: var(--ti-color-text);
  transform: translateY(calc(-100% - var(--ti-space-6)));

  &:focus { transform: none; }
}
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid var(--ti-color-border);
  background: var(--ti-color-canvas);
}
.site-header__inner {
  display: flex;
  align-items: center;
  gap: var(--ti-space-10);
  min-height: 72px;
}
.brand {
  --ti-logo-accent: var(--ti-palette-teal);

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--ti-space-3);
  min-height: 44px;
  color: var(--ti-color-text);
  text-decoration: none;
}
.brand__name { font: 400 1.25rem / 1 var(--ti-font-serif); }
.site-nav {
  display: flex;
  gap: var(--ti-space-6);
  margin-right: auto;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: var(--ti-color-text-secondary);
    text-decoration: none;
    text-underline-offset: 6px;

    &:hover {
      color: var(--ti-color-text);
      text-decoration: underline;
    }
  }
}
.site-tools {
  display: flex;
  flex: none;
  align-items: center;
  gap: var(--ti-space-2);
}
.language {
  height: calc(var(--ti-control-height) + 2 * var(--ti-space-1) + 2px);
  min-width: 44px;
  padding-inline: var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-pill);
  background: var(--ti-color-surface);
  color: var(--ti-color-text);
  font: inherit;
  font-size: var(--ti-font-size-label);
  cursor: pointer;

  &:hover { border-color: var(--ti-color-border-strong); }
}
main:focus { outline: none; }
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: var(--ti-space-16);
  align-items: center;
  padding-block: var(--ti-space-20);
}
.hero__eyebrow {
  margin-bottom: var(--ti-space-6);
  color: var(--ti-color-text-secondary);
  font: var(--ti-font-size-label) / 1.5 var(--ti-font-mono);
  letter-spacing: 0.02em;
}
.hero h1 {
  font: 400 var(--ti-font-size-display) / 1.15 var(--ti-font-serif);
  text-wrap: balance;

  &:lang(en) {
    font-size: clamp(2.5rem, 4.4vw, 3.75rem);
    letter-spacing: -0.02em;
  }

  span { display: block; }
}
.hero__lede {
  max-width: 34em;
  margin-top: var(--ti-space-6);
  color: var(--ti-color-text-secondary);
  font-size: 1rem;
  line-height: var(--ti-line-height-body);
  text-wrap: pretty;
}
.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ti-space-3);
  margin-top: var(--ti-space-10);
}
.palette {
  display: grid;
  gap: var(--ti-space-6);
  min-width: 0;
}
.palette__group {
  display: grid;
  gap: var(--ti-space-3);
}
.palette__label, .palette__hint {
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
}
.palette__row {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: var(--ti-space-3);
}
.swatch, .tile {
  display: grid;
  align-content: start;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: var(--ti-radius-control);
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.swatch__color {
  height: 72px;
  margin-bottom: var(--ti-space-2);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  transition: border-color var(--ti-motion-duration) var(--ti-motion-easing);
}
.swatch:hover .swatch__color { border-color: var(--ti-color-border-strong); }
.swatch__value, .tile__value {
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-caption);
  line-height: 1.6;
}
.section {
  padding-block: var(--ti-space-20);
  border-top: 1px solid var(--ti-color-border);
}
.section__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--ti-space-4) var(--ti-space-16);
  align-items: end;
  margin-bottom: var(--ti-space-12);

  h2 { font: 400 var(--ti-font-size-heading) / var(--ti-line-height-heading) var(--ti-font-serif); }

  p {
    max-width: 36em;
    color: var(--ti-color-text-secondary);
    line-height: var(--ti-line-height-body);
    text-wrap: pretty;
  }
}
.modes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ti-space-6);
}
.mode {
  display: grid;
  align-content: start;
  gap: var(--ti-space-6);
  min-width: 0;
  padding: var(--ti-space-6);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-canvas);
  color: var(--ti-color-text);
}
.mode__head {
  h3 { font: 400 1.25rem / 1.3 var(--ti-font-serif); }

  p {
    margin-top: var(--ti-space-1);
    color: var(--ti-color-text-secondary);
    font-size: var(--ti-font-size-label);
  }
}
.mode__group h4 {
  margin-bottom: var(--ti-space-3);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);
  font-weight: 500;
}
.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
  gap: var(--ti-space-4) var(--ti-space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.tile__name {
  font-size: var(--ti-font-size-label);
  line-height: 1.4;
}
.sample {
  display: grid;
  place-items: center;
  height: 44px;
  margin-bottom: var(--ti-space-2);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--sample);
  transition: border-color var(--ti-motion-duration) var(--ti-motion-easing);

  &:is(
    [data-role='text'],
    [data-role='textSecondary'],
    [data-role='accentText'],
    [data-role='onAccent'],
    [data-role='onSelection'],
    [data-role='success'],
    [data-role='info'],
    [data-role='warning'],
    [data-role='error']
  ) {
    background: var(--ti-color-canvas);
    color: var(--sample);
    font: 400 1.25rem / 1 var(--ti-font-serif);

    &::after { content: 'Aa'; }
  }

  &[data-role='onAccent'] { background: var(--ti-color-accent); }
  &[data-role='onSelection'] { background: var(--ti-color-selection); }

  &[data-role^='border'] {
    border: 2px solid var(--sample);
    background: var(--ti-color-canvas);
  }

  &[data-role='focus'] {
    height: 36px;
    margin: var(--ti-space-1) var(--ti-space-1) var(--ti-space-3);
    outline: 2px solid var(--sample);
    outline-offset: 2px;
    background: var(--ti-color-canvas);
  }
}
.tile:hover .sample:not([data-role^='border']) { border-color: var(--ti-color-border-strong); }
.faces { display: grid; }
.face {
  display: grid;
  grid-template-columns: minmax(180px, 0.3fr) minmax(0, 1fr);
  gap: var(--ti-space-10);
  padding-block: var(--ti-space-8);
  border-top: 1px solid var(--ti-color-border-subtle);

  &:first-child {
    padding-top: 0;
    border-top: 0;
  }

  dt {
    display: grid;
    align-content: start;
    gap: var(--ti-space-1);
    color: var(--ti-color-text-secondary);
    font-size: var(--ti-font-size-label);
  }

  code { font-size: var(--ti-font-size-label); }
}
.face__family {
  color: var(--ti-color-text);
  font-size: var(--ti-font-size-body);
  font-weight: 500;
}
.face__sample { min-width: 0; }
.face__sample--serif { font: 400 clamp(2rem, 4vw, 3rem) / 1.2 var(--ti-font-serif); }
.face__sample--sans {
  max-width: 36em;
  line-height: var(--ti-line-height-body);
  text-wrap: pretty;
}
.face__sample--mono { font: var(--ti-font-size-body) / 1.6 var(--ti-font-mono); }
.routes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ti-space-6);
}
.route {
  display: grid;
  grid-template-rows: auto auto auto 1fr;
  gap: var(--ti-space-4);
  min-width: 0;
  padding: var(--ti-space-6);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-surface);

  h3 { font: 400 1.25rem / 1.3 var(--ti-font-serif); }

  p {
    color: var(--ti-color-text-secondary);
    line-height: var(--ti-line-height-body);
  }
}
.command {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-3);
  min-width: 0;
  padding: var(--ti-space-2) var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);

  code { font-size: var(--ti-font-size-label); }
}
.route__code {
  display: block;
  min-width: 0;
  overflow: auto;
  padding: var(--ti-space-4);
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-control);
  corner-shape: var(--ti-corner-shape);
  background: var(--ti-color-raised);
  font-size: var(--ti-font-size-label);
}
.site-footer { border-top: 1px solid var(--ti-color-border); }
.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--ti-space-4) var(--ti-space-8);
  padding-block: var(--ti-space-6);
  color: var(--ti-color-text-secondary);
  font-size: var(--ti-font-size-label);

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ti-space-6);
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: inherit;
    text-decoration: none;
    text-underline-offset: 4px;

    &:hover {
      color: var(--ti-color-text);
      text-decoration: underline;
    }
  }
}
.site-footer__brand {
  --ti-logo-accent: var(--ti-palette-teal);

  display: inline-flex;
  align-items: center;
  gap: var(--ti-space-3);
}
@media (max-width: 1023px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--ti-space-12);
  }
  .palette { max-width: 640px; }
  .section__head { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 860px) {
  .modes, .routes { grid-template-columns: minmax(0, 1fr); }
  .face {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--ti-space-3);
  }
}
@media (max-width: 720px) {
  .showcase { --gutter: var(--ti-space-4); }
  .site-header { position: static; }
  .site-header__inner {
    flex-wrap: wrap;
    gap: 0 var(--ti-space-4);
    min-height: 0;
    padding-top: var(--ti-space-3);
  }
  .site-tools { margin-left: auto; }
  .site-nav {
    order: 1;
    justify-content: space-between;
    width: 100%;
    margin: var(--ti-space-2) 0 0;
    border-top: 1px solid var(--ti-color-border-subtle);
  }
  .hero { padding-block: var(--ti-space-10) var(--ti-space-16); }
  .hero__actions { margin-top: var(--ti-space-8); }
  .section { padding-block: var(--ti-space-12); }
  .section__head { margin-bottom: var(--ti-space-8); }
  .mode, .route { padding: var(--ti-space-4); }
}
@media (max-width: 420px) {
  .brand__name { display: none; }
  .swatch__color { height: 56px; }
}
</style>

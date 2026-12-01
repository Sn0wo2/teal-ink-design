<div align="center">

<img src="examples/showcase/public/brand/logo-horizontal-en.svg" alt="Teal Ink" width="200" />

Paper, ink, and one stroke of teal: a design system for Vue 3, built on Naive UI.

[Live preview](https://teal-ink.me0wo.cc/) · [Design spec](AGENTS.md)

<img src=".github/assets/showcase-light.png" alt="The Teal Ink showcase in light mode" width="49%" /><img src=".github/assets/showcase-dark.png" alt="The Teal Ink showcase in dark mode" width="49%" />

</div>

## Install

```sh
npm install @teal-ink/vue
```

For plain HTML or another framework, use the Web Components build:

```sh
npm install @teal-ink/elements
```

## Quick start

### Vue

```vue
<script setup lang="ts">
import { dateEnUS, enUS, TiButton, TiProvider } from "@teal-ink/vue"
import "@teal-ink/vue/style.css"
</script>

<template>
  <TiProvider mode="system" :locale="enUS" :date-locale="dateEnUS">
    <TiButton variant="primary">Hello, Teal Ink</TiButton>
  </TiProvider>
</template>
```

`TiProvider` themes everything inside it, Naive UI components included. It starts in light mode: `mode="system"` follows the operating system, and `global` themes the whole document as well. The package re-exports all of Naive UI next to the `Ti*` components and design tokens; the [entry file](packages/teal-ink/src/index.ts) lists everything.

### HTML and other frameworks

```html
<script type="module">
  import "@teal-ink/elements/register"
</script>

<ti-provider mode="system" locale="en-US">
  <ti-button variant="primary">Hello, Teal Ink</ti-button>
</ti-provider>
```

`register` defines the `ti-*` elements and brings their styles, so the Vue package's CSS isn't needed. To use any Naive UI component, import [`@teal-ink/elements/register-full`](packages/elements/src/full.ts) instead and render it through `ti-component` with props, callbacks, and slots. Without a bundler, load `dist/register.global.js` or `dist/register-full.global.js` with a plain `<script>` tag.

## Also in this repository

- Matching themes for [VS Code](vscode), [opencode](opencode), and [Codex](codex), plus a color config for [cava](cava)
- An [agent skill](.agents/skills/teal-ink-design/SKILL.md) that applies Teal Ink to apps, documents, slides, and print

## License

[Apache-2.0](LICENSE)

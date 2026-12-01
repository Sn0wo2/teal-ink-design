# Web integration

- **Vue:** Import `@teal-ink/vue/style.css` once and wrap the app in `TiProvider` with matching `locale` and `date-locale`. The provider themes its subtree and starts in light mode; `mode="system"` follows the OS, and `global` also themes the document root. Without `global`, keep token-dependent overlays inside the provider. `useMessage` and `useDialog` work without extra providers, and Naive UI headings use the serif
- **Custom elements:** Import `@teal-ink/elements/register` and wrap `ti-*` controls in `ti-provider`; styles are included. Import `@teal-ink/elements/register-full` instead when you need `ti-component` for other Naive UI components
- **Plain CSS:** Copy [tokens.css](../assets/tokens.css) into the app and set `data-ti-theme` on the theme root to `light` or `dark`, following `prefers-color-scheme` while system mode is selected. The sheet defines only variables and `color-scheme`; apply the roles in your own components

For custom controls, keep keyboard focus visible, give coarse pointers 44 px targets, and honor reduced motion. In an existing integration, prefer the live package tokens over the bundled snapshot

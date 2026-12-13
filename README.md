# Nuxt SSR v-show reproduction

The page renders one element with template `v-show="false"` and another with
`withDirectives(h(...), [[vShow, false]])` inside a render function.

## Reproduce

Run with Node.js 24 and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Nuxt and check the browser console after hydration.
Fetch the same URL with `curl` to inspect the SSR HTML.

Both elements should arrive with `display:none`. On Nuxt 4.7.1 with
`future.compatibilityVersion: 5`, the template emits `display:none` while the
render function emits `style=""`. Vue logs a hydration style mismatch for the
render-function element.

## Control

Stop the dev server and run:

```sh
LEGACY_VITE=1 pnpm dev
```

This disables `experimental.viteEnvironmentApi` and keeps the compatibility
version at 5. Both elements arrive with `display:none` and hydration emits no
mismatch warning.

Direct rendering with `vue/server-renderer` and the same Vue version also
emits `display:none` for the render-function element.

## Verified environment

macOS on Apple Silicon, Node.js 24.21.0, pnpm 11.7.0, Nuxt 4.7.1, Vue 3.5.47,
Vite 8.4.2, and Nitro 2.14.0. Use `pnpm exec nuxt info` to print the local
environment.

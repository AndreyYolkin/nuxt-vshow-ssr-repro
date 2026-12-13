# Nuxt SSR v-show reproduction

The page renders one element with template `v-show="false"` and another with
`withDirectives(h(...), [[vShow, false]])` inside a render function.

## Reproduce

Run with Node.js 24 and npm 11.

```sh
npm ci
npm run dev
```

Open the URL printed by Nuxt and check the browser console after hydration.
Fetch the same URL with `curl` to inspect the SSR HTML.

On Nuxt 4.7.1 with `future.compatibilityVersion: 5`, this bug reproduces only
in development with the Vite Environment API and only when `v-show` is applied
inside a render function. The render-function element arrives with `style=""`
and Vue logs a hydration style mismatch. The template element arrives with
`display:none`.

Production builds of Nuxt 4.7.1 and `4.7.1-2612131151-aa3581b` emit
`display:none` for both elements and hydrate without warnings.

## Control

Stop the dev server and run:

```sh
LEGACY_VITE=1 npm run dev
```

In Nuxt 4.7.1, `future.compatibilityVersion: 5` enables the Vite Environment
API by default. `LEGACY_VITE=1` makes this repro set
`experimental.viteEnvironmentApi: false`, overriding that default while
keeping `future.compatibilityVersion: 5`. Both elements arrive with
`display:none` and hydration emits no mismatch warning.

Direct rendering with `vue/server-renderer` and the same Vue version also
emits `display:none` for the render-function element.

## Verified environment

macOS on Apple Silicon, Node.js 24.21.0, npm 11.19.0, Nuxt 4.7.1, Vue 3.5.47,
Vite 8.4.2, and Nitro 2.14.0. Use `npm exec -- nuxt info` to print the local
environment.

# daniel.kweon.dev

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Vite serves the existing homepage and both essay pages. Solid and TypeScript are
configured for the upcoming component migration; the current pages remain static
HTML with the existing CSS and classic enhancement script.

## Production build

```sh
npm run build
npm run preview
```

The build runs TypeScript checking and writes all three pages to `dist/`. Vite
processes HTML and CSS references, placing generated assets under `dist/_app/`.
The build also copies `assets/`, `scripts.js`, and `CNAME` unchanged, preserving
their existing public paths. Run `npm run typecheck` to check types independently.

Vite reports that the classic script cannot be bundled without `type="module"`.
This is expected during setup: the build copies that script instead of converting
it or changing its execution behavior.

When adding an essay, add its HTML path to the entry list in `vite.config.ts`.
Do not commit `node_modules/` or `dist/`.

## Publishing

GitHub Pages currently publishes the repository root on `main`, not `dist/`.
This build setup does not change publishing or deploy the generated output.
Switching Pages to the generated build is a separate migration step.

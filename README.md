# daniel.kweon.dev

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Vite renders the homepage from `src/Notebook.tsx`; both essays remain static HTML.
Section components live in `src/components/`. The HTML shell retains the metadata
and stylesheet entry. Development and production use the same Solid renderer,
with rendered pages registered in `scripts/pages.mjs`.

The client hydrates the existing HTML, then loads the classic `scripts.js` once.
This temporary boundary preserves existing interactions until they move into
Solid ownership. Component edits use full reloads (`refresh: false`) so the old
listeners and observers cannot survive a component replacement.

## Production build

```sh
npm run build
npm run preview
```

The build runs TypeScript checking and writes all three pages to `dist/`. The
homepage contains complete HTML generated with Solid, even without JavaScript;
no rendering server is needed to serve the output. Vite
processes HTML and CSS references, placing generated assets under `dist/_app/`.
The build also copies `assets/`, `scripts.js`, and `CNAME` unchanged, preserving
their existing public paths. Run `npm run typecheck` to check types independently.

Vite reports that the classic script cannot be bundled without `type="module"`.
This is expected for the essays: the build copies that script instead of converting
it. The homepage loads it after hydration.

When adding an essay, add its HTML path to the entry list in `vite.config.ts`.
Do not commit `node_modules/` or `dist/`.

## Publishing

GitHub Pages currently publishes the repository root on `main`, not `dist/`.
The homepage source is now a build template, not a publishable page. Do not merge
this migration until the separate distribution work is ready to publish `dist/`.
This PR does not change Pages settings or deployment workflows.

# daniel.kweon.dev

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Vite renders the homepage from `src/Notebook.tsx` and essays from `src/blog/`.
Shared components and the article layout live in `src/components/`. Each HTML
shell retains its metadata and stylesheet entry. Development and production use
the same Solid renderer, with page entries listed in `scripts/pages.mjs`.

Solid owns work-card summaries and expansion, including keyboard controls and
text-selection protection. Without JavaScript, the full resume details show.
The homepage loads the classic `scripts.js` after hydration for terminal behavior
and doodles. Component edits use full reloads (`refresh: false`) so the old
listeners and observers cannot survive a component replacement.

## Production build

```sh
npm run build
npm run preview
```

The build runs TypeScript checking and writes all three pages to `dist/`. Each
page contains complete HTML generated with Solid, even without JavaScript;
no rendering server is needed to serve the output. Vite
processes HTML and CSS references, placing generated assets under `dist/_app/`.
The build also copies `assets/`, `scripts.js`, and `CNAME` unchanged, preserving
their existing public paths. Run `npm run typecheck` to check types independently.
Run `npm test` to check development article rendering and URL aliases.

When adding an essay, create its component, client entry, and HTML shell, then
register the HTML path and component in `scripts/pages.mjs`. Each page's client
entry hydrates only that page; there is no client-side router or all-posts bundle.
Do not commit `node_modules/` or `dist/`.

## Publishing

GitHub Pages currently publishes the repository root on `main`, not `dist/`.
The HTML sources are build templates, not publishable pages. Do not merge
this migration until the separate distribution work is ready to publish `dist/`.
This PR does not change Pages settings or deployment workflows.

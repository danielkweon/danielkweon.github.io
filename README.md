# daniel.kweon.dev

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Vite renders the homepage from `src/Notebook.tsx` and essays from `src/blog/`.
Shared components and the article layout stay flat in `src/components/`:
`Header`, `Contacts`, `Work` (with its private `Job`), `Projects`, `Photos`,
`Terminal`, `Doodles`, and `ArticleLayout`. Each HTML
shell retains its metadata and stylesheet entry. Development and production use
the same Solid renderer, with page entries listed in `scripts/pages.mjs`.

The client hydrates the existing HTML. Solid components own work-card toggles,
terminal history, and doodles. Doodle listeners, the resize
observer, and pending redraws are cleaned up when the component is replaced.
Work cards show summaries until expanded. Without JavaScript, they show the full
resume details instead.

## Production build

```sh
npm run build
npm run preview
```

The build runs TypeScript checking and writes all three pages to `dist/`. Each
page contains complete HTML generated with Solid, even without JavaScript;
no rendering server is needed to serve the output. Vite
processes HTML and CSS references, placing generated assets under `dist/_app/`.
The build also copies `assets/` and `CNAME` unchanged, preserving
their existing public paths. Run `npm run typecheck` to check types independently.
Run `npm test` to check no-JS homepage rendering, articles, and URL aliases.

When adding an essay, keep its component and hydration entry flat in `src/blog/`
as `<full-slug>.tsx` and `<full-slug>.client.tsx`. Create its HTML shell, then
register the HTML path and component in `scripts/pages.mjs`. Each page's client
entry hydrates only that page; there is no client-side router or all-posts bundle.
Do not commit `node_modules/` or `dist/`.

## Publishing

GitHub Pages currently publishes the repository root on `main`, not `dist/`.
The HTML sources are build templates, not publishable pages. Do not merge
this migration until the separate distribution work is ready to publish `dist/`.
This PR does not change Pages settings or deployment workflows.

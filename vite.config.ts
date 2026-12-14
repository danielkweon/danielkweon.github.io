import { relative } from "node:path";
import { defineConfig, normalizePath } from "vite";
import solid from "@solidjs/vite-plugin";
import { pages } from "./scripts/pages.mjs";
import { renderPage } from "./scripts/render-page.mjs";

export default defineConfig({
  appType: "mpa",
  plugins: [
    solid({ ssr: true, refresh: false }),
    {
      name: "notebook-html",
      apply: "serve",
      transformIndexHtml(html, context) {
        const server = context.server;
        if (!server) return;
        const path = normalizePath(relative(server.config.root, context.filename));
        const component = pages.get(path);
        if (component) {
          return renderPage(server, html, component);
        }
      },
    },
  ],
  publicDir: false,
  build: {
    assetsDir: "_app",
    rolldownOptions: {
      input: [
        ...pages.keys(),
        "blog/ai-changes-the-workflow-not-the-standard/index.html",
        "blog/what-big-tech-and-startups-each-taught-me/index.html",
      ],
    },
  },
});

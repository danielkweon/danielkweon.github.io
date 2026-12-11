import { relative } from "node:path";
import { defineConfig, normalizePath, type ViteDevServer } from "vite";
import solid from "@solidjs/vite-plugin";
import { pages } from "./scripts/pages.mjs";
import { renderPage } from "./scripts/render-page.mjs";

let devServer: ViteDevServer;

export default defineConfig({
  appType: "mpa",
  plugins: [
    solid({ ssr: true, refresh: false }),
    {
      name: "notebook-html",
      apply: "serve",
      configureServer(server) {
        devServer = server;
      },
      transformIndexHtml(html, context) {
        const path = normalizePath(relative(devServer.config.root, context.filename));
        const component = pages.get(path);
        if (component) {
          return renderPage(devServer, html, component);
        }
      },
    },
  ],
  publicDir: false,
  build: {
    assetsDir: "_app",
    rolldownOptions: {
      input: [...pages.keys()],
    },
  },
});

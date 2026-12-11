import { defineConfig, type ViteDevServer } from "vite";
import solid from "@solidjs/vite-plugin";
import { renderHomepage } from "./scripts/render-homepage.mjs";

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
        if (context.path === "/" || context.path === "/index.html") {
          return renderHomepage(devServer, html);
        }
      },
    },
  ],
  publicDir: false,
  build: {
    assetsDir: "_app",
    rolldownOptions: {
      input: [
        "index.html",
        "blog/ai-changes-the-workflow-not-the-standard/index.html",
        "blog/what-big-tech-and-startups-each-taught-me/index.html",
      ],
    },
  },
});

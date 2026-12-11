import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";

export default defineConfig({
  appType: "mpa",
  plugins: [solid()],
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

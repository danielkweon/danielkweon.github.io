import { cp, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build, createServer } from "vite";
import { pages } from "./pages.mjs";
import { renderPage } from "./render-page.mjs";

// Resolve paths from this file so the build does not depend on the caller's cwd.
const root = new URL("../", import.meta.url);
await build({ root: fileURLToPath(root) });

// This loader renders at build time only; the output needs no application server.
const server = await createServer({
  root: fileURLToPath(root),
  server: { middlewareMode: true, hmr: false },
});
try {
  for (const [path, component] of pages) {
    const page = new URL(`dist/${path}`, root);
    await writeFile(page, await renderPage(server, await readFile(page, "utf8"), component));
  }
} finally {
  await server.close();
}

// Keep the existing public URLs and classic enhancement script unchanged.
for (const path of ["assets", "scripts.js", "CNAME"]) {
  await cp(new URL(path, root), new URL(`dist/${path}`, root), {
    recursive: true,
  });
}

import { cp } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "vite";

// Resolve paths from this file so the build does not depend on the caller's cwd.
const root = new URL("../", import.meta.url);
await build({ root: fileURLToPath(root) });

// Keep the existing public URLs and classic enhancement script unchanged.
for (const path of ["assets", "scripts.js", "CNAME"]) {
  await cp(new URL(path, root), new URL(`dist/${path}`, root), {
    recursive: true,
  });
}

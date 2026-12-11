import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

test("development serves complete articles for canonical URLs and resolved aliases", async () => {
  const server = await createServer({
    root: fileURLToPath(new URL("../", import.meta.url)),
    logLevel: "silent",
    server: { host: "127.0.0.1", port: 0, hmr: false },
  });
  try {
    await server.listen();
    const address = server.httpServer?.address();
    assert.ok(address && typeof address !== "string");
    const origin = `http://127.0.0.1:${address.port}`;
    for (const [slug, sentence] of [
      ["ai-changes-the-workflow-not-the-standard", "My issue is not that AI writes code."],
      ["what-big-tech-and-startups-each-taught-me", "People usually compare big tech and startups on prestige,"],
    ]) {
      const encoded = `%${slug.charCodeAt(0).toString(16)}${slug.slice(1)}`;
      for (const path of [
        `/blog/${slug}/`,
        `/blog/${slug}/index.html`,
        `/blog/${slug}/?from=notebook`,
        `/blog/${encoded}/`,
        `/blog/${slug}//`,
      ]) {
        const response = await fetch(`${origin}${path}`);
        assert.equal(response.status, 200, path);
        const html = await response.text();
        assert.match(html, /<article\b/, path);
        assert.ok(html.replace(/\s+/g, " ").includes(sentence), path);
        assert.doesNotMatch(html, /<!--page-(?:html|hydration)-->/, path);
      }
    }
    const missing = await fetch(`${origin}/blog/missing/`);
    assert.equal(missing.status, 404);
  } finally {
    await server.close();
  }
});

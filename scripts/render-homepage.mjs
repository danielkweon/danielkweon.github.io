/**
 * @param {import("vite").ViteDevServer} server
 * @param {string} template
 */
export async function renderHomepage(server, template) {
  for (const marker of ["<!--notebook-html-->", "<!--notebook-hydration-->"]) {
    if (template.split(marker).length !== 2) {
      throw new Error(`Homepage template must contain exactly one ${marker}`);
    }
  }
  const { render } = await server.ssrLoadModule("/src/entry-server.tsx");
  const { html, script } = render();
  return template
    .replace("<!--notebook-html-->", () => html)
    .replace("<!--notebook-hydration-->", () => script);
}

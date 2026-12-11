/**
 * @param {import("vite").ViteDevServer} server
 * @param {string} template
 * @param {string} componentPath A component from the fixed page entry list.
 */
export async function renderPage(server, template, componentPath) {
  for (const marker of ["<!--page-html-->", "<!--page-hydration-->"]) {
    if (template.split(marker).length !== 2) {
      throw new Error(`Page template must contain exactly one ${marker}`);
    }
  }
  const { render } = await server.ssrLoadModule("/src/entry-server.tsx");
  const { default: Page } = await server.ssrLoadModule(componentPath);
  const { html, script } = render(Page);
  return template
    .replace("<!--page-html-->", () => html)
    .replace("<!--page-hydration-->", () => script);
}

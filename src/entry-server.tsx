import { generateHydrationScript, renderToString } from "@solidjs/web";
import type { Component } from "solid-js";

export function render(Page: Component) {
  return {
    html: renderToString(() => <Page />),
    script: generateHydrationScript(),
  };
}

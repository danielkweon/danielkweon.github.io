import { hydrate } from "@solidjs/web";
import type { Component } from "solid-js";

export function hydratePage(Page: Component) {
  hydrate(() => <Page />, document.body);

  // Temporary bridge until existing interactions move into Solid ownership.
  // Keep the classic script from mutating the server HTML before hydration.
  const enhancements = document.createElement("script");
  enhancements.src = "/scripts.js";
  document.body.append(enhancements);
}

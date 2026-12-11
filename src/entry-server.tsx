import { generateHydrationScript, renderToString } from "@solidjs/web";
import Notebook from "./Notebook";

export function render() {
  return {
    html: renderToString(() => <Notebook />),
    script: generateHydrationScript(),
  };
}

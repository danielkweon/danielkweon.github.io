import { hydrate } from "@solidjs/web";
import Notebook from "./Notebook";

hydrate(() => <Notebook />, document.body);

// Temporary bridge until existing interactions move into Solid in commit 3.
// Keep the classic script from mutating the server HTML before hydration.
const enhancements = document.createElement("script");
enhancements.src = "/scripts.js";
document.body.append(enhancements);

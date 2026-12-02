import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// After a deploy, tabs opened on the previous build still request the old,
// now-deleted chunk files. Reload once to pick up the new build.
const PRELOAD_RELOAD_FLAG = "vite-preload-error-reloaded";

window.addEventListener("vite:preloadError", (event) => {
  // Already reloaded once this session and it failed again: let the error surface
  // instead of looping.
  if (sessionStorage.getItem(PRELOAD_RELOAD_FLAG)) return;
  sessionStorage.setItem(PRELOAD_RELOAD_FLAG, "1");
  event.preventDefault();
  window.location.reload();
});

// Clear the flag once the page has loaded and stayed healthy, so a later deploy
// in the same tab can trigger its own single reload. The delay leaves time for
// the current route's lazy chunk to fail first if it is still broken.
window.addEventListener("load", () => {
  window.setTimeout(() => sessionStorage.removeItem(PRELOAD_RELOAD_FLAG), 10_000);
});

createRoot(document.getElementById("root")!).render(<App />);

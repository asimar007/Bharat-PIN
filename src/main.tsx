import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router";

const queryClient = new QueryClient();

// After a deploy, an open tab may ask for a lazy-loaded page chunk that no longer exists.
// Reload to fetch the new build instead of crashing (https://vite.dev/guide/build#load-error-handling).
// If that does not help, a second reload would not either: let App.tsx show its error message.
window.addEventListener("vite:preloadError", (event) => {
  const lastReload = Number(sessionStorage.getItem("chunk-reload"));
  if (Date.now() - lastReload < 5 * 60_000) return;
  sessionStorage.setItem("chunk-reload", String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
);

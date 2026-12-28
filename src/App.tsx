import { lazy, Suspense } from "react";
import { Navigate, Routes, Route } from "react-router";
import { Button } from "@/components/ui/button";

// Shown when a page still fails to load after the automatic reload in main.tsx.
function LoadError() {
  return (
    <div
      role="alert"
      className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center"
    >
      Could not load this page. Check your connection and try again.
      <Button onClick={() => window.location.reload()}>Reload</Button>
    </div>
  );
}

const showLoadError = (error: unknown) => {
  console.error("Page failed to load:", error);
  return { default: LoadError };
};

// One chunk per page: a shared /map link should not download the home page's globe and animations.
const HomePage = lazy(() => import("./pages/HomePage").catch(showLoadError));
const MapPage = lazy(() => import("./pages/MapPage").catch(showLoadError));

function PageLoader() {
  return (
    <div
      role="status"
      className="text-muted-foreground flex min-h-dvh items-center justify-center text-sm"
    >
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";

// One chunk per page: a shared /map link should not download the home page's globe and animations.
const HomePage = lazy(() => import("./pages/HomePage"));
const MapPage = lazy(() => import("./pages/MapPage"));

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/map" element={<MapPage />} />
      </Routes>
    </Suspense>
  );
}

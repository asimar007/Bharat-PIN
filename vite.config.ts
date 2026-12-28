import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA, type ManifestOptions, type VitePWAOptions } from "vite-plugin-pwa";

const DAY = 60 * 60 * 24;

// Install metadata. Colours match the app's dark background (--background in src/index.css).
const manifest: Partial<ManifestOptions> = {
  name: "Bharat Pin",
  short_name: "BharatPin",
  description:
    "Find and share precise locations across India with Bharat Pin. Explore the map and get your Bharat PIN.",
  theme_color: "#0a0a0a",
  background_color: "#0a0a0a",
  display: "standalone",
  icons: [
    { src: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
    { src: "/pwa-192x192.png", sizes: "192x192", type: "image/png" },
    { src: "/pwa-512x512.png", sizes: "512x512", type: "image/png" },
    {
      src: "/maskable-icon-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
};

// The app shell (JS, CSS, HTML) is precached. These rules cache what the map loads at runtime,
// so a place the user has already viewed still works offline.
const runtimeCaching: VitePWAOptions["workbox"]["runtimeCaching"] = [
  {
    // India border outline: only the map page needs it, so it is cached on first use, not precached.
    urlPattern: ({ url }) => url.pathname === "/india-border.json",
    handler: "StaleWhileRevalidate",
    options: { cacheName: "india-border" },
  },
  {
    // Map tiles. OSM sends `Cache-Control: no-cache`, so go to the network while online and fall
    // back to tiles seen in the last 30 days when offline or slow.
    urlPattern: ({ url }) => url.origin === "https://tile.openstreetmap.org",
    handler: "NetworkFirst",
    options: {
      cacheName: "osm-tiles",
      networkTimeoutSeconds: 3,
      expiration: { maxEntries: 1000, maxAgeSeconds: 30 * DAY },
      cacheableResponse: { statuses: [200] },
    },
  },
  {
    // Reverse-geocoded addresses for places already looked up.
    urlPattern: ({ url }) => url.origin === "https://nominatim.openstreetmap.org",
    handler: "NetworkFirst",
    options: {
      cacheName: "nominatim-api",
      networkTimeoutSeconds: 5,
      expiration: { maxEntries: 100, maxAgeSeconds: DAY },
      cacheableResponse: { statuses: [200] },
    },
  },
];

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "apple-touch-icon-180x180.png"],
      manifest,
      workbox: { runtimeCaching },
    }),
  ],
  resolve: {
    // Reads the "@/*" alias from tsconfig.app.json.
    tsconfigPaths: true,
  },
});

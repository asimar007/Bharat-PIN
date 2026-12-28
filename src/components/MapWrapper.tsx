import { useEffect } from "react";
import { MapContainer, TileLayer, useMap, ZoomControl } from "react-leaflet";
import type { LatLng } from "../types";

const DEFAULT_ZOOM = 13;

const MapUpdater = ({ center }: { center: LatLng }) => {
  const map = useMap();

  useEffect(() => {
    // Keep a closer zoom, but never a wider one: mid-flight, getZoom() is a passing low value.
    const zoom = Math.max(DEFAULT_ZOOM, Math.round(map.getZoom()));
    map.flyTo([center.lat, center.lng], zoom, {
      animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      duration: 1,
    });
  }, [center, map]);

  // The mobile sheet and offline banner can resize the map without a window resize.
  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  return null;
};

export default function MapWrapper({
  center,
  children,
}: {
  center: LatLng;
  children?: React.ReactNode;
}) {
  return (
    <MapContainer
      center={[center.lat, center.lng]}
      zoom={DEFAULT_ZOOM}
      zoomControl={false}
      className="h-full w-full z-0 [container-type:size]"
      // Each click picks a place, so a double-click must not also zoom.
      doubleClickZoom={false}
    >
      <MapUpdater center={center} />
      <ZoomControl position="bottomright" />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        // CORS-mode requests give the service worker readable 200 responses instead of opaque
        // ones, which Chrome counts as ~7 MB each against the storage quota.
        crossOrigin=""
      />
      {children}
    </MapContainer>
  );
}

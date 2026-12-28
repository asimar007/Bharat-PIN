import { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import type { LatLng } from "../types";

const MapUpdater = ({ center }: { center: LatLng }) => {
  const map = useMap();

  useEffect(() => {
    map.flyTo([center.lat, center.lng], map.getZoom(), {
      duration: 2, // Smooth animation
    });
  }, [center, map]);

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
      zoom={13}
      className="h-full w-full z-0"
      zoomControl={false}
      touchZoom={true}
      scrollWheelZoom={true}
      doubleClickZoom={true}
      dragging={true}
    >
      <MapUpdater center={center} />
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

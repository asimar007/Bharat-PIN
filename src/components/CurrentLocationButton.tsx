import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Control, DomEvent } from "leaflet";
import { useMapEvents } from "react-leaflet";
import { LoaderCircle, LocateFixed } from "lucide-react";
import type { LatLng } from "@/types";

export type LocationError = { message: string; code: number };

type Props = {
  onLocationFound: (latlng: LatLng, accuracy: number) => void;
  onLocationError: (error: LocationError) => void;
};

const messages: Record<number, string> = {
  1: "Location access denied. Allow location in your browser or tap the map.",
  2: "Location unavailable. Tap the map to choose a spot.",
  3: "Location request timed out. Try again.",
};

export default function CurrentLocationButton({ onLocationFound, onLocationError }: Props) {
  const [locating, setLocating] = useState(false);
  const [container] = useState(() => document.createElement("div"));
  const map = useMapEvents({
    locationfound(event) {
      setLocating(false);
      onLocationFound(event.latlng, event.accuracy);
    },
    locationerror({ code }) {
      setLocating(false);
      onLocationError({ code, message: messages[code] ?? "Unable to get your location." });
    },
  });

  // Let Leaflet stack this with zoom and attribution, including when credits wrap.
  useEffect(() => {
    const control = new Control({ position: "bottomright" });
    control.onAdd = () => {
      DomEvent.disableClickPropagation(container);
      DomEvent.disableScrollPropagation(container);
      return container;
    };
    control.addTo(map);
    return () => {
      control.remove();
      DomEvent.off(container);
    };
  }, [container, map]);

  return createPortal(
    <button
      type="button"
      title="Find My Location"
      aria-label={locating ? "Finding your location" : "Find My Location"}
      aria-busy={locating}
      disabled={locating}
      className="map-surface grid size-12 place-items-center rounded-full text-sky-700"
      onClick={() => {
        setLocating(true);
        map.locate({ setView: false, enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
      }}
    >
      {locating ? <LoaderCircle className="motion-safe:animate-spin" /> : <LocateFixed />}
    </button>,
    container
  );
}

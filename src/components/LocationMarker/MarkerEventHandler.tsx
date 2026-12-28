import { useMapEvents } from "react-leaflet";
import { getDigiPin } from "../../utils/digipin";
import type { PinLocation } from "../../types";

export default function MarkerEventHandler({
  onSelect,
}: {
  onSelect: (location: PinLocation) => void;
}) {
  useMapEvents({
    click(e) {
      const target = e.originalEvent.target as HTMLElement;
      if (
        target.id === "current-location-button" ||
        target.closest("#current-location-button")
      ) {
        return;
      }

      let digiPin;
      try {
        digiPin = getDigiPin(e.latlng.lat, e.latlng.lng);
      } catch {
        digiPin = "Out of range";
      }

      onSelect({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
        digiPin,
      });
    },
  });

  return null;
}

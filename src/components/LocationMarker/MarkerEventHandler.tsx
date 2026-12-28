import { useMapEvents } from "react-leaflet";
import { tryGetDigiPin } from "../../utils/digipin";
import type { PinLocation } from "../../types";

export default function MarkerEventHandler({
  onSelect,
  onOutOfRange,
}: {
  onSelect: (location: PinLocation) => void;
  onOutOfRange: () => void;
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

      const digiPin = tryGetDigiPin(e.latlng.lat, e.latlng.lng);
      if (!digiPin) {
        onOutOfRange();
        return;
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

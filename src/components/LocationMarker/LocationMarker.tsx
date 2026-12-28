import { divIcon } from "leaflet";
import { Marker } from "react-leaflet";
import MarkerEventHandler from "./MarkerEventHandler";
import type { PinLocation } from "@/types";

const pinIcon = divIcon({
  className: "bharat-marker",
  html: '<img src="/favicon.svg" width="32" height="32" alt="" />',
  iconSize: [46, 46],
  iconAnchor: [23, 52],
});

type Props = {
  location: PinLocation;
  onSelect: (location: PinLocation) => void;
  onOpen: () => void;
  onOutOfRange: () => void;
};

export default function LocationMarker({ location, onSelect, onOpen, onOutOfRange }: Props) {
  return (
    <>
      <MarkerEventHandler onSelect={onSelect} onOutOfRange={onOutOfRange} />
      <Marker
        icon={pinIcon}
        title="Show address for selected location"
        position={[location.lat, location.lng]}
        eventHandlers={{
          click: onOpen,
          keydown: ({ originalEvent }) => {
            if (originalEvent.key === "Enter" || originalEvent.key === " ") {
              originalEvent.preventDefault();
              onOpen();
            }
          },
        }}
      />
    </>
  );
}

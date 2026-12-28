import { useCallback, useRef } from "react";
import type { Popup as LeafletPopup } from "leaflet";
import { Marker, Popup } from "react-leaflet";
import DigipinPopup from "../BharatPinPopup/DigipinPopup";
import MarkerEventHandler from "./MarkerEventHandler";
import type { PinLocation } from "../../types";

export default function LocationMarker({
  location,
  onSelect,
  onOutOfRange,
}: {
  location: PinLocation;
  onSelect: (location: PinLocation) => void;
  onOutOfRange: () => void;
}) {
  const popupRef = useRef<LeafletPopup>(null);
  // The popup grows when the address arrives: let Leaflet pan so its top stays on the map.
  const fitPopup = useCallback(() => popupRef.current?.update(), []);

  return (
    <>
      <MarkerEventHandler onSelect={onSelect} onOutOfRange={onOutOfRange} />
      <Marker position={[location.lat, location.lng]}>
        <Popup
          ref={popupRef}
          className="instant-popup"
          autoClose={false}
          closeOnClick={false}
          maxWidth={320}
          minWidth={240}
          autoPan={true}
          autoPanPadding={[15, 15]}
          keepInView={true}
        >
          <DigipinPopup location={location} onResize={fitPopup} />
        </Popup>
      </Marker>
    </>
  );
}

import React from "react";
import { Marker, Popup } from "react-leaflet";
import DigipinPopup from "../BharatPinPopup/DigipinPopup";
import MarkerEventHandler from "./MarkerEventHandler";
import type { PinLocation } from "../../types";

export default function LocationMarker({
  location,
  onSelect,
  onOutOfRange,
  onClear,
}: {
  location: PinLocation | null;
  onSelect: (location: PinLocation) => void;
  onOutOfRange: () => void;
  onClear: () => void;
}) {
  return (
    <>
      <MarkerEventHandler onSelect={onSelect} onOutOfRange={onOutOfRange} />
      {location && (
        <Marker position={[location.lat, location.lng]}>
          <Popup
            className="instant-popup"
            autoClose={false}
            closeOnClick={false}
            closeButton={false}
            maxWidth={320}
            minWidth={240}
            autoPan={true}
            autoPanPadding={[15, 15]}
            keepInView={true}
          >
            <DigipinPopup location={location} onClose={onClear} />
          </Popup>
        </Marker>
      )}
    </>
  );
}

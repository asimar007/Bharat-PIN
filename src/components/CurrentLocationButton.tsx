import React from "react";
import { useMapEvents } from "react-leaflet";
import { LocateFixed } from "lucide-react";
import type { ErrorEvent } from "leaflet";
import type { LatLng } from "../types";

export type LocationError = { message: string; code: number };

type Props = {
  onLocationFound: (latlng: LatLng) => void;
  onLocationError: (error: LocationError) => void;
};

const CurrentLocationButton = ({ onLocationFound, onLocationError }: Props) => {
  // Listen once for the component's lifetime; listening per tap stacked up handlers.
  // The map flies to the new position through MapWrapper when MapPage moves its center.
  const map = useMapEvents({
    locationfound(e) {
      onLocationFound(e.latlng);
    },
    locationerror(e) {
      onLocationError({ message: getErrorMessage(e), code: e.code });
    },
  });

  const getErrorMessage = (error: ErrorEvent) => {
    switch (error.code) {
      case 1:
        return "Location access denied. Using default location.";
      case 2:
        return "Location unavailable. Using default location.";
      case 3:
        return "Location request timed out. Using default location.";
      default:
        return "Unable to get your location. Using default location.";
    }
  };

  const locateUser = (e: React.MouseEvent) => {
    e.stopPropagation();

    // First check if geolocation is supported
    if (!navigator.geolocation) {
      onLocationError({
        message:
          "Geolocation is not supported by your browser. Using default location.",
        code: 0,
      });
      return;
    }

    map.locate({
      setView: false,
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    });
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: "20px",
        right: "20px",
        zIndex: 1000,
      }}
    >
      <button
        id="current-location-button"
        onClick={(e) => {
          e.stopPropagation();
          locateUser(e);
        }}
        className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        title="Find My Location"
      >
        <LocateFixed className="w-6 h-6 text-blue-600" />
      </button>
    </div>
  );
};

export default CurrentLocationButton;

import { useState } from "react";
import "leaflet/dist/leaflet.css";
import "./map.css";
import { useSearchParams } from "react-router";
import { getDigiPin, tryGetDigiPin, decodeDigiPin } from "../utils/digipin";
import { useIndiaBorder } from "../hooks/useIndiaBorder";
import MapWrapper from "../components/MapWrapper";
import IndiaBorderLayer from "../components/IndiaBorderLayer";
import ShareModal from "../components/ShareModal";
import LocationMarker from "../components/LocationMarker/LocationMarker";
import CurrentLocationButton from "../components/CurrentLocationButton";
import PinSearchInput from "../components/PinSearchInput";
import LocationPanel from "../components/LocationPanel/LocationPanel";
import ErrorBanner from "../components/ErrorBanner";
import OfflineIndicator from "../components/OfflineIndicator";
import SEO from "../components/SEO";
import type { LocationError } from "../components/CurrentLocationButton";
import type { LatLng, PinLocation } from "../types";

const initialPosition = { lat: 28.6448, lng: 77.216721 }; // Default Location (Delhi)
const initialLocation: PinLocation = {
  ...initialPosition,
  digiPin: getDigiPin(initialPosition.lat, initialPosition.lng),
};
const OUT_OF_RANGE_MESSAGE =
  "This place is outside the Bharat PIN area (India). Pick a location in India.";
// A PIN cell is about 4 m wide. Above this many metres the user should check the marker.
const ROUGH_ACCURACY = 50;

/** Where the map opens: at the PIN of a shared link (/map?pin=...), otherwise in Delhi. */
function getStart(pin: string | null): {
  location: PinLocation;
  error: string | null;
} {
  if (!pin) return { location: initialLocation, error: null };
  try {
    return { location: decodeDigiPin(pin), error: null };
  } catch (err) {
    console.error("Invalid PIN from URL:", err);
    return { location: initialLocation, error: "Invalid PIN link provided" };
  }
}

export default function MapPage() {
  const { data: indiaBorderGeoJSON } = useIndiaBorder();
  const [searchParams] = useSearchParams();
  const [start] = useState(() => getStart(searchParams.get("pin")));
  const [selectedLocation, setSelectedLocation] = useState(start.location);
  const [mapPosition, setMapPosition] = useState<LatLng>(start.location);
  const [locationError, setLocationError] = useState(start.error);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [showAddress, setShowAddress] = useState(false);

  // Every new selection clears the previous error banner.
  const selectLocation = (location: PinLocation) => {
    setLocationError(null);
    setShowAddress(false);
    setSelectedLocation(location);
  };

  const handleLocationFound = (latlng: LatLng, accuracy: number) => {
    const digiPin = tryGetDigiPin(latlng.lat, latlng.lng);
    if (!digiPin) {
      setLocationError(OUT_OF_RANGE_MESSAGE);
      return;
    }
    selectLocation({ lat: latlng.lat, lng: latlng.lng, digiPin });
    setMapPosition({ lat: latlng.lat, lng: latlng.lng });
    if (accuracy > ROUGH_ACCURACY) {
      const metres = Math.round(accuracy).toLocaleString("en-IN");
      setLocationError(
        `Your location is only accurate to about ${metres} m. Tap the map to correct it.`
      );
    }
  };

  const handleLocationError = (error: LocationError) => {
    console.error("Location error:", error);
    setLocationError(error.message);
  };

  return (
    <>
      <SEO
        title="Bharat Pin Map - Get Your Bharat PIN Instantly"
        description="Explore the interactive map of India and get your unique Bharat PIN for any location. Share and find precise locations easily."
        path="/map"
      />
      <main className="map-page fixed inset-0 flex flex-col overflow-hidden">
        <OfflineIndicator />
        <div className="relative flex min-h-0 flex-1 flex-col">
          <div className="map-tools">
            <div className="map-search">
              <PinSearchInput
                onSearch={(location) => {
                  setMapPosition(location);
                  selectLocation(location);
                }}
              />
              <ErrorBanner message={locationError} onDismiss={() => setLocationError(null)} />
            </div>
            <LocationPanel
              location={selectedLocation}
              expanded={showAddress}
              onToggle={() => setShowAddress(!showAddress)}
              onShare={() => setIsShareModalOpen(true)}
            />
          </div>
          <div className="min-h-0 flex-1">
            <MapWrapper center={mapPosition}>
              <IndiaBorderLayer data={indiaBorderGeoJSON} />
              <LocationMarker
                location={selectedLocation}
                onSelect={selectLocation}
                onOpen={() => setShowAddress(true)}
                onOutOfRange={() => setLocationError(OUT_OF_RANGE_MESSAGE)}
              />
              <CurrentLocationButton
                onLocationFound={handleLocationFound}
                onLocationError={handleLocationError}
              />
            </MapWrapper>
          </div>
        </div>
        {isShareModalOpen && (
          <ShareModal
            onClose={() => setIsShareModalOpen(false)}
            location={selectedLocation}
          />
        )}
      </main>
    </>
  );
}

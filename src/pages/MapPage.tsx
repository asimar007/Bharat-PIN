import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import "../utils/leafletIconFix";
import { useSearchParams } from "react-router";
import { getDigiPin, tryGetDigiPin, decodeDigiPin } from "../utils/digipin";
import { useIndiaBorder } from "../hooks/useIndiaBorder";
import MapWrapper from "../components/MapWrapper";
import IndiaBorderLayer from "../components/IndiaBorderLayer";
import ShareModal from "../components/ShareModal";
import LocationMarker from "../components/LocationMarker/LocationMarker";
import CurrentLocationButton from "../components/CurrentLocationButton";
import StatusBar from "../components/StatusBar/StatusBar";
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

export default function MapPage() {
  const { data: indiaBorderGeoJSON } = useIndiaBorder();
  const [selectedLocation, setSelectedLocation] = useState<PinLocation | null>(
    initialLocation
  );
  const [mapPosition, setMapPosition] = useState(initialPosition);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const pin = searchParams.get("pin");
    if (pin) {
      try {
        const location = decodeDigiPin(pin);

        // eslint-disable-next-line react-hooks/set-state-in-effect -- sync map to ?pin= URL param
        setSelectedLocation(location);
        setMapPosition({ lat: location.lat, lng: location.lng });
      } catch (err) {
        console.error("Invalid PIN from URL:", err);
        setLocationError("Invalid PIN link provided");
      }
    }
  }, [searchParams]);

  // Every new selection clears the previous error banner.
  const selectLocation = (location: PinLocation) => {
    setLocationError(null);
    setSelectedLocation(location);
  };

  const handleLocationFound = (latlng: LatLng) => {
    const digiPin = tryGetDigiPin(latlng.lat, latlng.lng);
    if (!digiPin) {
      setLocationError(OUT_OF_RANGE_MESSAGE);
      return;
    }
    selectLocation({ lat: latlng.lat, lng: latlng.lng, digiPin });
    setMapPosition({ lat: latlng.lat, lng: latlng.lng });
  };

  const handleLocationError = (error: LocationError) => {
    console.error("Location error:", error);
    setLocationError(error.message);
    setSelectedLocation(initialLocation);
    setMapPosition(initialPosition);
  };

  return (
    <>
      <SEO
        title="Bharat Pin Map - Get Your Bharat PIN Instantly"
        description="Explore the interactive map of India and get your unique Bharat PIN for any location. Share and find precise locations easily."
      />
      <div className="fixed inset-0 w-full flex flex-col overflow-hidden">
        <div className="flex-1 w-full relative min-h-0">
          <MapWrapper center={mapPosition}>
            <IndiaBorderLayer data={indiaBorderGeoJSON} />
            <LocationMarker
              location={selectedLocation}
              onSelect={selectLocation}
              onOutOfRange={() => setLocationError(OUT_OF_RANGE_MESSAGE)}
              onClear={() => setSelectedLocation(null)}
            />
            <CurrentLocationButton
              onLocationFound={handleLocationFound}
              onLocationError={handleLocationError}
            />
          </MapWrapper>

          <ErrorBanner message={locationError} />
          <OfflineIndicator />
        </div>

        {selectedLocation && (
          <div className="w-full flex-shrink-0 safe-area-inset-bottom">
            <StatusBar
              location={selectedLocation}
              onSearchLocation={(loc) => {
                setMapPosition({ lat: loc.lat, lng: loc.lng });
                selectLocation(loc);
              }}
              onShare={() => setIsShareModalOpen(true)}
            />
          </div>
        )}
        <ShareModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          location={selectedLocation}
        />
      </div>
    </>
  );
}

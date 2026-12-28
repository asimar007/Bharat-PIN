import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getDigiPin, getLatLngFromDigiPin } from "../utils/digipin";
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

export default function MapPage() {
  const { data: indiaBorderGeoJSON } = useIndiaBorder();
  const initialDigiPin = getDigiPin(initialPosition.lat, initialPosition.lng);

  const [selectedLocation, setSelectedLocation] = useState<PinLocation | null>({
    ...initialPosition,
    digiPin: initialDigiPin,
  });
  const [mapPosition, setMapPosition] = useState(initialPosition);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const pin = searchParams.get("pin");
    if (pin) {
      try {
        const coords = getLatLngFromDigiPin(pin);
        const lat = parseFloat(coords.latitude);
        const lng = parseFloat(coords.longitude);
        const location = { lat, lng, digiPin: pin };

        // eslint-disable-next-line react-hooks/set-state-in-effect -- sync map to ?pin= URL param
        setSelectedLocation(location);
        setMapPosition({ lat, lng });
      } catch (err) {
        console.error("Invalid PIN from URL:", err);
        setLocationError("Invalid PIN link provided");
      }
    }
  }, [searchParams]);

  const handleLocationFound = (latlng: LatLng) => {
    setLocationError(null);
    const newDigiPin = getDigiPin(latlng.lat, latlng.lng);
    setSelectedLocation({ ...latlng, digiPin: newDigiPin });
    setMapPosition(latlng);
  };

  const handleLocationError = (error: LocationError) => {
    console.error("Location error:", error);
    setLocationError(error.message);
    const defaultPin = getDigiPin(initialPosition.lat, initialPosition.lng);
    setSelectedLocation({ ...initialPosition, digiPin: defaultPin });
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
              onSelect={setSelectedLocation}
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
                setSelectedLocation(loc);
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

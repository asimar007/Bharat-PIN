import { useEffect } from "react";
import { MapPin, Copy, CircleCheckBig } from "lucide-react";
import { useAddress } from "../../hooks/useAddress";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import AddressDetails from "./AddressDetails";
import type { PinLocation } from "../../types";

export default function DigipinPopup({
  location,
  onResize,
}: {
  location: PinLocation;
  onResize: () => void;
}) {
  const { copied, copy } = useCopyToClipboard(1500);
  const {
    data: address,
    isPending,
    isError,
  } = useAddress(location.lat, location.lng);

  useEffect(onResize, [onResize, address, isError]);

  return (
    <div className="instant-digipin-overlay p-3 sm:p-4 max-w-sm sm:max-w-md">
      {/* Header */}
      <div className="flex items-center gap-1.5 mb-2">
        <MapPin className="w-4 h-4 text-green-700 flex-shrink-0" />
        <span className="font-bold text-gray-800 text-sm">Bharat PIN</span>
      </div>

      {/* DigiPin Display + Copy Button */}
      <div className="text-center mb-3">
        <div className="bg-black text-white px-3 py-2 rounded-lg shadow-lg">
          <div className="font-mono text-base sm:text-lg font-bold tracking-wider break-all">
            {location.digiPin}
          </div>
        </div>
        <button
          onClick={() => copy(location.digiPin)}
          className="mt-2 flex items-center gap-1.5 mx-auto px-2.5 py-1.5 bg-purple-100 hover:bg-purple-200 text-red-700 rounded-md transition-colors text-xs font-medium"
          aria-label="Copy DIGIPIN"
        >
          {copied ? (
            <>
              <CircleCheckBig className="w-3 h-3" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy PIN
            </>
          )}
        </button>
      </div>

      {/* Address Info */}
      {address && (
        <div className="border-t pt-2">
          <AddressDetails address={address} />
        </div>
      )}

      {isPending && (
        <div className="text-center text-gray-500 text-xs py-2">
          Loading address...
        </div>
      )}

      {(isError || address === null) && (
        <div className="text-center text-gray-500 text-xs py-2">
          Address not found
        </div>
      )}

      <div className="text-xs text-gray-400 text-center pt-2 mt-2 border-t">
        Tap map to select new location
      </div>
    </div>
  );
}

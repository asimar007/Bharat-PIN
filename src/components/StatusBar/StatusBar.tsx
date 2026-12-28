import { Share2 } from "lucide-react";
import CopyPinButton from "./CopyPinButton";
import PinSearchInput from "./PinSearchInput";
import type { PinLocation } from "../../types";

/** Two rows on phones and tablets, one row from the md breakpoint up. */
export default function StatusBar({
  location,
  onSearchLocation,
  onShare,
}: {
  location: PinLocation;
  onSearchLocation: (location: PinLocation) => void;
  onShare: () => void;
}) {
  return (
    <div className="bg-white border-t shadow-sm pb-safe">
      <div className="max-w-7xl mx-auto flex flex-col gap-3 px-2 py-3 sm:px-4 md:flex-row md:items-center md:justify-between md:gap-6 md:py-4">
        <div className="hidden md:flex items-center gap-2 flex-shrink-0">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
            Location Selected
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg bg-gray-50 p-3 sm:bg-transparent sm:p-0 md:flex-1 md:justify-start md:gap-3">
          <div className="min-w-0 sm:flex sm:items-baseline sm:gap-1">
            <div className="mb-1 text-xs uppercase tracking-wide text-gray-500 sm:mb-0 sm:text-sm sm:normal-case sm:tracking-normal sm:text-gray-600 sm:whitespace-nowrap">
              Bharat PIN<span className="hidden sm:inline">:</span>
            </div>
            <div className="font-mono font-semibold text-red-600 text-sm break-all">
              {location.digiPin}
            </div>
          </div>
          <div className="flex flex-shrink-0 gap-1 md:gap-3">
            <CopyPinButton text={location.digiPin} />
            <button
              onClick={onShare}
              className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-md transition-colors"
              aria-label="Share Location"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="md:flex-shrink-0">
          <PinSearchInput onSearch={onSearchLocation} />
        </div>
      </div>
    </div>
  );
}

import { ChevronDown, MapPin, Share2 } from "lucide-react";
import { Button } from "../ui/button";
import CopyPinButton from "./CopyPinButton";
import LocationAddress from "./LocationAddress";
import type { PinLocation } from "@/types";

type Props = {
  location: PinLocation;
  expanded: boolean;
  onToggle: () => void;
  onShare: () => void;
};

export default function LocationPanel({ location, expanded, onToggle, onShare }: Props) {
  const { digiPin, lat, lng } = location;
  return (
    <section aria-label="Selected location" className="location-panel map-surface">
      <div className="flex items-center justify-between">
        <h1 className="flex items-center gap-1.5 text-sm font-semibold">
          <MapPin className="size-4 text-sky-600" aria-hidden="true" />
          Bharat PIN
        </h1>
        <Button
          variant="ghost"
          className="-mr-3 gap-1 text-sky-700"
          aria-expanded={expanded}
          aria-controls="location-address"
          onClick={onToggle}
        >
          Address
          <ChevronDown className={expanded ? "rotate-180" : ""} />
        </Button>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className="font-mono text-[1.625rem] leading-tight font-semibold tracking-wide whitespace-nowrap">
          {digiPin}
        </p>
        <p className="text-muted-foreground mt-1 text-sm tabular-nums">
          {lat.toFixed(6)}° N, {lng.toFixed(6)}° E
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <CopyPinButton key={digiPin} text={digiPin} />
        <Button variant="outline" className="h-11" aria-label="Share Location" onClick={onShare}>
          <Share2 /> Share
        </Button>
      </div>
      <div id="location-address" hidden={!expanded}>
        {expanded && <LocationAddress lat={lat} lng={lng} />}
      </div>
    </section>
  );
}

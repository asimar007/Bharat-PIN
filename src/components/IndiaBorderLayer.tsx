import { GeoJSON } from "react-leaflet";
import type { GeoJsonObject } from "geojson";

export default function IndiaBorderLayer({ data }: { data?: GeoJsonObject }) {
  if (!data) return null;

  return (
    <GeoJSON
      data={data}
      style={() => ({
        color: "#000",
        weight: 5,
        opacity: 0.65,
        fillColor: "transparent",
        fillOpacity: 0,
      })}
    />
  );
}

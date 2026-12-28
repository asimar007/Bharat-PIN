import { GeoJSON } from "react-leaflet";
import type { GeoJsonObject } from "geojson";

export default function IndiaBorderLayer({ data }: { data?: GeoJsonObject }) {
  if (!data) return null;

  return (
    <GeoJSON
      data={data}
      attribution='India boundaries by <a href="https://github.com/datameet/maps">DataMeet</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)'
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

import { useQuery } from "@tanstack/react-query";
import type { GeoJsonObject } from "geojson";
import { fetchJson } from "@/lib/fetchJson";

/** Simplified (50 m) copy of DataMeet's india-composite.geojson, served from /public. */
export const useIndiaBorder = () =>
  useQuery({
    queryKey: ["indiaBorder"],
    queryFn: ({ signal }) =>
      fetchJson<GeoJsonObject>("/india-border.json", { signal, timeoutMs: 15_000 }),
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });

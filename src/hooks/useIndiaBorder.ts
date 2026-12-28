import { useQuery } from "@tanstack/react-query";
import type { GeoJsonObject } from "geojson";

const fetchIndiaBorder = async (): Promise<GeoJsonObject> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    // Simplified (50 m) copy of DataMeet's india-composite.geojson, served from /public.
    const response = await fetch("/india-border.json", {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(
        `Failed to fetch India border GeoJSON: ${response.status} ${response.statusText}`
      );
    }
    return await response.json();
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Map data request timed out", { cause: error });
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};

export const useIndiaBorder = () =>
  useQuery({
    queryKey: ["indiaBorder"],
    queryFn: fetchIndiaBorder,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });

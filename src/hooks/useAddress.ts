import { useQuery } from "@tanstack/react-query";
import { fetchJson, HttpError } from "@/lib/fetchJson";

export type Address = {
  county?: string;
  neighbourhood?: string;
  state_district?: string;
  city?: string;
  town?: string;
  village?: string;
  postcode?: string;
  state?: string;
};

/** Reverse-geocodes a point with Nominatim. `null` means Nominatim has no address there (e.g. at sea). */
export function useAddress(lat: number, lng: number) {
  return useQuery({
    queryKey: ["address", lat, lng],
    queryFn: async ({ signal }) => {
      const data = await fetchJson<{ address?: Address }>(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
        { signal, timeoutMs: 10_000 }
      );
      return data.address ?? null;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    // Offline, still ask: the service worker may have this address, and if not the lookup
    // fails instead of loading forever. Then try again once back online.
    networkMode: "always",
    refetchOnReconnect: true,
    // Retry network errors, timeouts and 5xx only. A 4xx won't change, and retrying a 429
    // only digs deeper into Nominatim's 1 request/second limit.
    retry: (failureCount, error) =>
      failureCount < 3 && !(error instanceof HttpError && error.status < 500),
  });
}

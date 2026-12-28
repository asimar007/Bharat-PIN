import { useQuery, type QueryFunctionContext } from "@tanstack/react-query";

export type Address = {
  county?: string;
  neighbourhood?: string;
  state_district?: string;
  city?: string;
  postcode?: string;
  state?: string;
};

type AddressQueryKey = ["address", { lat: number; lng: number }];

const fetchAddress = async ({
  queryKey,
}: QueryFunctionContext<AddressQueryKey>): Promise<Address> => {
  const [_key, { lat, lng }] = queryKey;

  // Input validation
  const latNum = Number(lat);
  const lngNum = Number(lng);

  if (
    isNaN(latNum) ||
    isNaN(lngNum) ||
    latNum < -90 ||
    latNum > 90 ||
    lngNum < -180 ||
    lngNum > 180
  ) {
    throw new Error("Invalid coordinates provided");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
      { signal: controller.signal }
    );

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error("Too many requests. Please try again later.");
      }
      throw new Error(
        `Failed to fetch address: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return data.address;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Request timed out", { cause: error });
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};

export function useAddress(lat: number, lng: number) {
  return useQuery({
    queryKey: ["address", { lat, lng }] as AddressQueryKey,
    queryFn: fetchAddress,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    enabled: !!lat && !!lng,
    // Retrying a 429 only digs deeper into Nominatim's 1 request/second limit.
    retry: (failureCount, error) =>
      !error.message.startsWith("Too many requests") && failureCount < 3,
  });
}

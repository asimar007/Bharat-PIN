import { useAddress } from "@/hooks/useAddress";
import type { LatLng } from "@/types";
import AddressDetails from "./AddressDetails";

export default function LocationAddress({ lat, lng }: LatLng) {
  const { data: address, isPending, isError, refetch } = useAddress(lat, lng);

  return (
    <div className="mt-4 border-t pt-4 text-sm" role="status">
      {isPending ? (
        <div className="grid grid-cols-2 gap-3 motion-safe:animate-pulse">
          <span className="sr-only">Loading address</span>
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-10 rounded-lg bg-slate-100" />
          ))}
        </div>
      ) : address ? (
        <AddressDetails address={address} />
      ) : isError ? (
        <p>
          Couldn’t load the address.{" "}
          <button className="text-sky-700 underline" onClick={() => refetch()}>
            Retry
          </button>
        </p>
      ) : (
        <p>No address found for this spot.</p>
      )}
    </div>
  );
}

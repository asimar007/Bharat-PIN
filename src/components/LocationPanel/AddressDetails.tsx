import type { Address } from "@/hooks/useAddress";

export default function AddressDetails({ address }: { address: Address }) {
  const town = address.city || address.town || address.village ||
    address.county || address.neighbourhood;
  const fields = [
    ["Town", town],
    ["District", address.state_district || address.city],
    ["State", address.state],
    ["Postal code", address.postcode],
  ];

  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
      {fields.map(([label, value]) => (
        <div key={label}>
          <dt className="text-muted-foreground text-xs">{label}: </dt>
          <dd className="wrap-anywhere">{value || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}

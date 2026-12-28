import { expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import AddressDetails from "./AddressDetails";
import type { Address } from "../../hooks/useAddress";

const textOf = (address: Address) =>
  renderToStaticMarkup(createElement(AddressDetails, { address })).replace(/<[^>]*>/g, "|");

// Nominatim names the settlement "city", "town" or "village"; "county" is the wider sub-district.
test.each(["city", "town", "village"])("shows the %s as Town, not the county", (key) => {
  expect(textOf({ [key]: "Settlement", county: "Tehsil" })).toMatch(/Town: \|+Settlement\|/);
});

test("falls back to the county, then the neighbourhood", () => {
  expect(textOf({ county: "Tehsil", neighbourhood: "Colony" })).toMatch(/Town: \|+Tehsil\|/);
  expect(textOf({ neighbourhood: "Colony" })).toMatch(/Town: \|+Colony\|/);
});

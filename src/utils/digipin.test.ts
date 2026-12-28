import { describe, expect, test } from "bun:test";
import { decodeDigiPin, getDigiPin, tryGetDigiPin } from "./digipin";

// India Post's published example: Dak Bhawan, New Delhi.
const DAK_BHAWAN = { lat: 28.622788, lng: 77.213033, pin: "39J-49L-L8T4" };

describe("digipin", () => {
  test("encodes India Post's example", () => {
    expect(getDigiPin(DAK_BHAWAN.lat, DAK_BHAWAN.lng)).toBe(DAK_BHAWAN.pin);
  });

  // One known PIN uses only some of the 16 letters, so a swapped pair elsewhere would go unnoticed.
  test("uses India Post's letter for each of the 16 top-level cells", () => {
    let letters = "";
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 4; col++)
        letters += getDigiPin(38.5 - 9 * (row + 0.5), 63.5 + 9 * (col + 0.5))[0];
    expect(letters).toBe("FC98J327K456LMPT");
  });

  test("decodes back to the same cell, in any case and with dashes, spaces or neither", () => {
    for (const input of [DAK_BHAWAN.pin, "39j-49l-l8t4", "39J49LL8T4", " 39J 49L L8T4 "]) {
      const loc = decodeDigiPin(input);
      expect(loc.digiPin).toBe(DAK_BHAWAN.pin);
      expect(Math.abs(loc.lat - DAK_BHAWAN.lat)).toBeLessThan(0.0001);
      expect(Math.abs(loc.lng - DAK_BHAWAN.lng)).toBeLessThan(0.0001);
      expect(getDigiPin(loc.lat, loc.lng)).toBe(DAK_BHAWAN.pin);
    }
  });

  test("rejects malformed PINs", () => {
    expect(() => decodeDigiPin("39J-49L")).toThrow();
    expect(() => decodeDigiPin("39J-49L-L8TA")).toThrow();
  });

  test("returns null outside the grid instead of throwing", () => {
    expect(tryGetDigiPin(40.7128, -74.006)).toBeNull();
    expect(tryGetDigiPin(1, 80)).toBeNull();
    expect(tryGetDigiPin(DAK_BHAWAN.lat, DAK_BHAWAN.lng)).toBe(DAK_BHAWAN.pin);
  });
});

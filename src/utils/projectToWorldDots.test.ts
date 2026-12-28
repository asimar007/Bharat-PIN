import { expect, test } from "bun:test";
import { projectToWorldDots } from "./projectToWorldDots";

// Expected values: dotted-map 3.1.0 getPin() for the same map, scaled by 4. It snaps to the
// nearest dot, so allow one dot of distance.
test.each([
  ["India", 24.4526, 87.482, 602, 180.1],
  ["London", 51.5074, -0.1278, 396, 100.5],
  ["Brasília", -15.7975, -47.8919, 282, 277.1],
])("projects %s onto its dot", (_name, lat, lng, x, y) => {
  const point = projectToWorldDots({ lat, lng });
  expect(Math.hypot(point.x - x, point.y - y)).toBeLessThan(4);
});

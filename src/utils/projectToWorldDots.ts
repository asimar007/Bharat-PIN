import type { LatLng } from "../types";

// public/world-dots.svg is a Mercator map cropped to dotted-map's default region.
const REGION = { south: -56, north: 71, west: -168, east: 168 };

export const WORLD_DOTS_SIZE = { width: 792, height: 400 };

const mercatorY = (lat: number) =>
  Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

/** Where a place sits on the dotted world map, within WORLD_DOTS_SIZE. */
export function projectToWorldDots({ lat, lng }: LatLng) {
  const top = mercatorY(REGION.north);
  const bottom = mercatorY(REGION.south);
  return {
    x:
      ((lng - REGION.west) / (REGION.east - REGION.west)) *
      WORLD_DOTS_SIZE.width,
    y: ((top - mercatorY(lat)) / (top - bottom)) * WORLD_DOTS_SIZE.height,
  };
}

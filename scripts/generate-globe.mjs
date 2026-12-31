// Pre-computes the land dots drawn by the 3D globe, so the browser never has
// to parse map data. Run with: node scripts/generate-globe.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";

const topo = JSON.parse(readFileSync("node_modules/world-atlas/land-110m.json", "utf8"));
const land = feature(topo, topo.objects.land);
const polygons = land.features.flatMap(({ geometry }) =>
  geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates,
);

const inRing = (lon, lat, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const isLand = (lon, lat) =>
  polygons.some(([outer, ...holes]) => inRing(lon, lat, outer) && !holes.some((h) => inRing(lon, lat, h)));

const STEP = 1.9;
const dots = [];
for (let lat = -58; lat <= 82; lat += STEP) {
  const count = Math.max(1, Math.round((360 * Math.cos((lat * Math.PI) / 180)) / STEP));
  for (let i = 0; i < count; i++) {
    const lon = -180 + (360 * i) / count;
    if (isLand(lon, lat)) dots.push(Math.round(lat * 10), Math.round(lon * 10));
  }
}
writeFileSync("src/data/globe-dots.json", JSON.stringify(dots));
console.log(`${dots.length / 2} land dots written`);

// Turns the GeoJSON in data/nebraska-districts.json into SVG paths.
// To change the map, replace that file. Keep each feature's id (1 to 21).
import GEO from '@/data/nebraska-districts.json';

// Longitude and latitude to map units, using the same projection as web maps.
const MAP = { x: 28.2, y: 135, west: -104.053, north: 43, scale: 101.5472 };
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI;
export const project = ([lon, lat]) => (MAP.x + (lon - MAP.west) * MAP.scale).toFixed(1) + ' ' + (MAP.y + (merc(MAP.north) - merc(lat)) * MAP.scale).toFixed(1);
const toPath = (g) => (g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates]).map((poly) => poly.map((ring) => 'M' + ring.slice(0, -1).map(project).join('L') + 'Z').join('')).join('');
export const SHAPES = {};
GEO.features.forEach((f) => { SHAPES['p' + f.id] = toPath(f.geometry); });

import { eventEndsAt } from "./eventVisibility.ts";
import type { Row } from "./publishedRows";

// Manual review boundary. Match the precise site, publisher and reviewed point.
// No city geocoding, host-only trust, or coordinates supplied by attendees.
const venues = [
  { country: "GR", city: "Piraeus", name: "Yacht Club of Greece, 18 Karagiorgi Servias",
    publisher: "jaguarclub.gr", proof: "https://mapcarta.com/W270899239",
    lat: 37.93565, lon: 23.65901 },
  { country: "DE", city: "Erfurt", name: "Messe Erfurt, Gothaer Straße 34",
    publisher: "www.messe-erfurt.de", proof: "https://mapcarta.com/W145358949",
    lat: 50.95931, lon: 10.99041 },
];

export function verifiedPins(rows: (Row & { location_proof?: string | null })[], now = Date.now()) {
  return rows.flatMap(row => {
    const venue = venues.find(v => v.country === row.country_code && v.city === row.city &&
      v.name === row.location_text && v.lat === row.latitude && v.lon === row.longitude);
    if (!venue || ("location_proof" in row && row.location_proof !== venue.proof) || row.location_precision !== "exact" ||
        !/^[a-z0-9][a-z0-9-]{1,119}$/.test(row.public_slug)) return [];
    let source: URL;
    try { source = new URL(row.source_url); } catch { return []; }
    if (source.origin !== "https://" + venue.publisher || source.username || source.password ||
        source.pathname === "/") return [];
    const start = Date.parse(row.starts_at);
    const end = eventEndsAt(row.starts_at, row.ends_at);
    if (!(start < end && now < end) || (row.ends_at && Date.parse(row.ends_at) !== end)) return [];
    return [{ slug: row.public_slug, title: row.title, titleEl: row.title_el,
      type: row.event_type, startsAt: row.starts_at, endsAt: new Date(end).toISOString(),
      venue: venue.name, latitude: venue.lat, longitude: venue.lon, proof: venue.proof }];
  });
}

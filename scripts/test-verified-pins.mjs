import assert from "node:assert/strict";
import { parseFeed } from "../src/lib/meets/radarFeed.ts";
import { verifiedPins } from "../src/lib/meets/verifiedPins.ts";

const now = Date.parse("2026-12-26T14:00:00Z");
const fixture = {
  "key": "gr-jaguar-club-new-year-2027",
  "country": "GR",
  "type": "car_meet",
  "title": "Jaguar Club of Greece · New Year Meet",
  "titleEl": "Κοπή πίτας του Jaguar Club of Greece",
  "start": "2027-01-17T12:30:00+02:00",
  "end": "2027-01-17T16:00:00+02:00",
  "city": "Piraeus",
  "venue": "Yacht Club of Greece, 18 Karagiorgi Servias",
  "venueEl": "Ναυτικός Όμιλος Ελλάδος, Καραγεώργη Σερβίας 18",
  "organizer": "Jaguar Club of Greece",
  "source": "https://jaguarclub.gr/event/new-year-2027/",
  "summary": "The club opens its touring season with a lunch and a display of Jaguars in Piraeus. Contact the club in advance to register and check the dress code.",
  "summaryEl": "Η λέσχη παρουσιάζει τις διαδρομές της νέας χρονιάς με γεύμα και έκθεση Jaguar στον Πειραιά. Δήλωσε συμμετοχή στη λέσχη και δες τον ενδυματολογικό κώδικα πριν πας.",
  "point": [
    37.93565,
    23.65901,
    "https://mapcarta.com/W270899239"
  ],
  "verifiedAt": "2026-12-26",
  "status": "verified"
};
const pins = (...events) => verifiedPins(parseFeed({ version: 1, events }, now).events, now);
assert.equal(pins(fixture).length, 1);
const [lat, lon, proof] = fixture.point;
for (const patch of [
  { point: undefined }, { point: [lat + 0.001, lon, proof] },
  { point: [lat, lon, "https://mapcarta.com/W123"] }, { venue: "Another venue" },
  { source: "https://jaguarclub.gr.example.com/event/" }, { status: "cancelled" },
  { verifiedAt: "2026-10-10" }, { city: "Athens" },
]) assert.deepEqual(pins({ ...fixture, ...patch }), []);
assert.deepEqual(pins(fixture, { ...fixture, status: "cancelled" }), []);
const rows = parseFeed({ version: 1, events: [fixture] }, now).events;
assert.deepEqual(verifiedPins(rows, Date.parse(fixture.end)), []);
assert.deepEqual(verifiedPins([{...rows[0], location_precision: "city"}], now), []);
console.log("Verified venue and lifecycle checks passed");

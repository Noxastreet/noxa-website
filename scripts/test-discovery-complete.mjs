import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const [directory, page, publishedRows, map, eventPage, personalization, mobileDock, mobileFilters, discoveryCss] = await Promise.all([
  read("src/components/meets/MeetsDirectory.tsx"),
  read("src/components/meets/MeetsDirectoryPage.tsx"),
  read("src/lib/meets/publishedRows.ts"),
  read("src/components/map/AutomotiveMap.tsx"),
  read("src/components/meets/EventDetailPage.tsx"),
  read("src/lib/meets/discoveryPersonalization.ts"),
  read("src/components/meets/MobileDiscoveryDock.tsx"),
  read("src/components/meets/MobileMeetFilters.tsx"),
  read("src/components/meets/MeetsDiscovery.module.css"),
]);

const directoryPage = page + "\n" + publishedRows;
assert.ok(page.includes("loadEventRows()") && page.includes("@/lib/meets/publishedRows"));
assert.ok(publishedRows.includes("latitude,longitude,location_precision"));

for (const expected of [
  'personalMode === "nearby"',
  'personalMode === "saved"',
  "navigator.geolocation.getCurrentPosition",
  "NEARBY_RADIUS_KM = 100",
  "rankRecommendations",
  "SavedEventButton",
  "MobileDiscoveryDock",
  "FollowSubscriptionForm",
  "QUICK DISCOVERY",
  "This weekend",
  "Saved",
]) {
  assert.ok(directory.includes(expected), `Meets Discovery missing: ${expected}`);
}

for (const expected of [
  "loadEventRows()",
  "locationPrecision",
  "organizerProfileId: null",
  "organizerSlug: null",
]) {
  assert.ok(directoryPage.includes(expected), `Meets data bridge missing: ${expected}`);
}
assert.equal(directoryPage.includes("loadPublicOrganizers"), false, "Meets discovery must not load retired Organizer profiles");
assert.equal(directoryPage.includes("organizer_profile_id"), false, "Meets discovery must not query Organizer profile IDs");

for (const expected of [
  "distanceKm",
  "eventDistanceKm",
  "eventFamily",
  "rankRecommendations",
  "buildNoxaMapHref",
  'locationPrecision === "exact"',
]) {
  assert.ok(personalization.includes(expected), `Discovery personalization missing: ${expected}`);
}

for (const expected of [
  "deepLinkTarget",
  'params.get("event")',
  'params.get("lat")',
  'params.get("lng")',
  "initialEventIdRef",
  "feature.id === initialEventIdRef.current",
  "setSheetExpanded(true)",
]) {
  assert.ok(map.includes(expected), `Map event deep link missing: ${expected}`);
}

for (const expected of [
  "loadRelatedEvents",
  "Open location",
  "More events like this.",
]) {
  assert.ok(eventPage.includes(expected), `Event discovery bridge missing: ${expected}`);
}
assert.equal(eventPage.includes("buildNoxaMapHref"), false, "Event detail must not build a public NOXA web-map link");
assert.equal(eventPage.includes("Open in NOXA Map"), false, "Event detail must not expose the retired public NOXA Map");

for (const expected of ["Near", "Weekend", "Saved", "Filters", "mobileDock"]) {
  assert.ok(mobileDock.includes(expected), `Mobile dock missing: ${expected}`);
}
for (const expected of [
  "setPointerCapture",
  "releasePointerCapture",
  "event.preventDefault()",
  'touchAction: "manipulation"',
  'transform: "translate3d(0, 0, 0)"',
]) {
  assert.ok(mobileDock.includes(expected), `Mobile dock hit-test isolation missing: ${expected}`);
}
assert.ok(mobileFilters.includes("openSignal"), "Mobile filter sheet must be openable from Discovery dock");
assert.ok(discoveryCss.includes("padding-bottom: calc(84px + env(safe-area-inset-bottom))"), "Mobile dock must reserve safe content space");
assert.ok(discoveryCss.includes("scroll-snap-type: x mandatory"), "Mobile discovery rails must use scroll snap");

console.log("NOXA Discovery complete fixtures passed.");

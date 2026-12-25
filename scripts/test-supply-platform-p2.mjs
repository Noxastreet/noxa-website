import fs from "node:fs";
import assert from "node:assert/strict";

const activeLandingRoutes = [
  "src/app/organizers/page.tsx",
  "src/app/el/organizers/page.tsx",
];

for (const path of activeLandingRoutes) {
  assert.equal(fs.existsSync(path), true, `Organizer landing route must exist: ${path}`);
}

const retiredRoutes = [
  "src/app/organizers/apply/page.tsx",
  "src/app/organizers/[slug]/page.tsx",
  "src/app/organizers/[slug]/claim/page.tsx",
  "src/app/organizer/page.tsx",
  "src/app/organizer/insights/page.tsx",
  "src/app/el/organizers/apply/page.tsx",
  "src/app/el/organizers/[slug]/page.tsx",
  "src/app/el/organizers/[slug]/claim/page.tsx",
  "src/app/el/organizer/page.tsx",
  "src/app/el/organizer/insights/page.tsx",
  "src/app/radar/admin/organizers/page.tsx",
  "src/app/radar/admin/organizers/applications/page.tsx",
];

for (const path of retiredRoutes) {
  assert.equal(fs.existsSync(path), false, `retired Organizer route still exists: ${path}`);
}

const businessRoute = fs.readFileSync("src/app/business/page.tsx", "utf8");
const businessPage = fs.readFileSync("src/components/business/BusinessPartnersPage.tsx", "utf8");
const header = fs.readFileSync("src/components/scenes/content.ts", "utf8");
const homepage = fs.readFileSync("src/components/LandingPage.tsx", "utf8");

assert.match(businessRoute, /redirect\("\/organizers"\)/);
assert.match(businessPage, /Featured Partners/);
assert.match(businessPage, /Business Categories/);
assert.equal(header.includes("local + '/business'"), false);
assert.equal(header.includes("local + '/organizers'"), true);
assert.equal(homepage.includes("BUSINESS & PARTNERS"), false);
assert.match(homepage, /RadarHomeSpotlight/);
assert.match(homepage, /<Coast/);
assert.ok(fs.readFileSync("src/components/scenes/Coast.tsx", "utf8").includes("href={urls.app}"));
assert.equal(homepage.includes("HomepageMapPreview"), false);

console.log("Organizer public landing and retired profile route fixtures passed.");

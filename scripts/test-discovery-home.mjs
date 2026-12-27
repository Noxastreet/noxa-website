import fs from "node:fs";
import assert from "node:assert/strict";

const read = path => fs.readFileSync("src/components/" + path, "utf8");
const landing = read("LandingPage.tsx");
const coast = read("scenes/Coast.tsx");
const drive = read("scenes/Drive.tsx");
const css = read("scenes/sithonia.css");
const content = read("scenes/content.ts");
const layout = fs.readFileSync("src/app/layout.tsx", "utf8");

assert.match(landing, /<Coast/);
assert.match(landing, /<RadarHomeSpotlight/);
for (const phrase of ["Up for", "a drive?", "Πάμε", "βόλτα;", "Discover the app", "Γνώρισε την εφαρμογή"]) {
  assert.ok(content.includes(phrase), "Missing home copy " + phrase);
}
for (const section of ["<Cinematography", "NOXA Live Drive", "href={urls.app}", "href={urls.meets}", "href={urls.submit}", "<BetaSheet", "prefers-reduced-motion"]) {
  assert.ok(coast.includes(section), "Missing home integration " + section);
}
for (const retired of ["HomepageMapPreview", "Open NOXA Map", "BUSINESS & PARTNERS", "CulturePromoSection", "WaitlistForm", "/map", "/communities", "/business"]) {
  assert.ok(!(landing + coast + content).includes(retired), "Unexpected home feature " + retired);
}
for (const asset of ["sithonia.webp","sithonia-portrait.webp","sithonia-aerial.webp"]) {
  assert.ok(drive.includes("/scenes/"+asset) && fs.existsSync("public/scenes/"+asset));
}
assert.ok(!drive.includes("navigator.geolocation"), "Demo must not request location");
assert.match(drive, /IntersectionObserver/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /max-width:\s*800px/);
assert.match(layout, /NOXA — Automotive Platform for Greece/);
assert.match(layout, /Discover car and moto events across Greece.*Download NOXA free on the App Store/);
const download = read("scenes/Download.tsx");
const app = read("marketing/AppMarketingPage.tsx");
assert.ok(coast.includes('<StoreLink locale={locale} className="cta cta-main"'));
assert.match(download, /href=\{APP_STORE_URL\}/);
assert.match(app, /<StoreLink /);
for (const page of [app, coast]) assert.match(page, /<Downloads /);
assert.doesNotMatch([app, coast, content, download, read("marketing/AppShowcase.tsx")].join(" "), /testflight|iPhone beta|request an invite|Ζήτησε πρόσκληση/i);
console.log("NOXA Discovery homepage fixtures passed.");

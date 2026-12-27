const baseUrl = process.env.PRODUCTION_URL;
if (!baseUrl) throw new Error("PRODUCTION_URL is required");

const userAgent = "NOXA-production-smoke/3.7";
const checks = [
  ["home", "/", "text/html"],
  ["greek-home", "/el", "text/html"],
  ["meets", "/meets", "text/html"],
  ["greek-meets", "/el/meets", "text/html"],
  ["app", "/app", "text/html"],
  ["greek-app", "/el/app", "text/html"],
  ["organizers", "/organizers", "text/html"],
  ["greek-organizers", "/el/organizers", "text/html"],
  ["meet-submit", "/meets/submit", "text/html"],
  ["greek-meet-submit", "/el/meets/submit", "text/html"],
  ["privacy", "/privacy", "text/html"],
  ["terms", "/terms", "text/html"],
  ["support", "/support", "text/html"],
  ["delete-account", "/delete-account", "text/html"],
  ["open", "/open", "text/html"],
  ["store-qr", "/brand/noxa-app-store.svg", "image/svg+xml"],
  ["health", "/api/health", "application/json"],
  ["robots", "/robots.txt", "text/plain"],
  ["sitemap", "/sitemap.xml", "application/xml"],
  ["manifest", "/manifest.webmanifest", "application/manifest+json"],
  ["icon", "/icon.png", "image/png"],
];

for (const [name, pathname, expectedType] of checks) {
  const response = await fetch(new URL(pathname, baseUrl), {
    redirect: "follow",
    headers: { "User-Agent": userAgent },
  });
  if (!response.ok) throw new Error(`${name} failed with HTTP ${response.status}`);
  const type = response.headers.get("content-type") ?? "";
  if (!type.includes(expectedType)) throw new Error(`${name} returned ${type}; expected ${expectedType}`);
  if (pathname === "/el" || pathname.startsWith("/el/")) {
    const language = response.headers.get("content-language");
    if (language !== "el") throw new Error(`${name} Content-Language: ${language}; expected el`);
  }
  if (expectedType === "text/html") {
    const html = await response.text();
    const store = 'href="https://apps.apple.com/gr/app/id6811355257"';
    if (!html.includes(store) || /testflight|iphone beta/i.test(html)) {
      throw new Error(`${name} must link directly to the public NOXA listing`);
    }
    if (name !== "open" && !html.includes('name="apple-itunes-app" content="app-id=6811355257"')) {
      throw new Error(`${name} missing the NOXA Smart App Banner`);
    }
    if (["home", "greek-home", "app", "greek-app"].includes(name)) {
      const firstSection = html.split("<main>")[1]?.split("</section>")[0];
      if (!firstSection?.includes(store)) throw new Error(`${name} needs a direct hero link`);
      for (const link of [
        "/brand/noxa-app-store.svg",
        "https://groups.google.com/g/noxa-android-beta/about",
        "https://play.google.com/apps/testing/com.karaketidis.noxa",
        "https://play.google.com/store/apps/details?id=com.karaketidis.noxa",
      ]) {
        if (!html.includes(link)) throw new Error(`${name} missing download link ${link}`);
      }
    }
  }
  console.log(`✓ ${name}: ${response.status}`);
}

const health = await (await fetch(new URL("/api/health", baseUrl), { headers: { "User-Agent": userAgent } })).json();
if (health.status !== "ok" || health.service !== "noxa-website") throw new Error("Unexpected health payload");

const homeResponse = await fetch(new URL("/", baseUrl), { headers: { "User-Agent": userAgent } });
const homeHtml = await homeResponse.text();
for (const expected of [
  "S. KARAKETIDIS",
  "aria-label=\"EN — English\"",
  "aria-label=\"EL — Greek\"",
  "href=\"/meets\"",
  "href=\"/app\"",
  "href=\"/organizers\"",
  "href=\"/meets/submit\"",
  "/brand/noxa-maps-logo.png",
  "UPCOMING MEETS",
  "Greece, Cyprus and Germany",
  "Up for",
  "a drive?",
  "/_next/image?url=" + encodeURIComponent("/scenes/sithonia-portrait.webp"),
  "Discover the app",
]) {
  if (!homeHtml.includes(expected)) throw new Error(`Home missing: ${expected}`);
}
for (const forbidden of [
  'href="/communities"',
  'href="/business"',
  'href="/crews"',
  'href="/routes"',
  'href="/map"',
  "Open NOXA Map",
  "instagram.com/noxa_app",
]) {
  if (homeHtml.includes(forbidden)) throw new Error(`Home still exposes hidden surface: ${forbidden}`);
}

const pages = [
  ["meets", "/meets", "Find your next meet."],
  ["greek-meets", "/el/meets", "Πού πάμε;"],
  ["app", "/app", "Together at"],
  ["greek-app", "/el/app", "Μαζί σε κάθε"],
  ["organizers", "/organizers", "Bring everyone"],
  ["greek-organizers", "/el/organizers", "Μάζεψε την"],
];
for (const [name, pathname, expected] of pages) {
  const html = await (await fetch(new URL(pathname, baseUrl), { headers: { "User-Agent": userAgent } })).text();
  if (!html.includes(expected)) throw new Error(`${name} missing: ${expected}`);
  if (!html.includes("/brand/noxa-maps-logo.png")) throw new Error(`${name} missing NOXA logo`);
}

for (const [pathname, expectedLocation] of [
  ["/communities", "/meets"],
  ["/communities/example", "/meets"],
  ["/communities/apply", "/meets"],
  ["/business", "/organizers"],
  ["/map", "/app"],
  ["/crews", "/app"],
  ["/routes", "/app"],
  ["/el/communities", "/el/meets"],
  ["/el/communities/example", "/el/meets"],
  ["/el/communities/apply", "/el/meets"],
  ["/el/map", "/el/app"],
  ["/el/crews", "/el/app"],
  ["/el/routes", "/el/app"],
]) {
  const response = await fetch(new URL(pathname, baseUrl), { redirect: "manual", headers: { "User-Agent": userAgent } });
  if (![307, 308].includes(response.status)) throw new Error(`${pathname} expected redirect, got ${response.status}`);
  const location = response.headers.get("location") ?? "";
  if (!location.endsWith(expectedLocation)) throw new Error(`${pathname} redirects to ${location}; expected ${expectedLocation}`);
}

const meetsHtml = await (await fetch(new URL("/meets?country=GR&date=weekend&q=NOXA", baseUrl), { headers: { "User-Agent": userAgent } })).text();
if (!meetsHtml.includes("href=\"/meets/submit\"")) throw new Error("Meets missing Add Event");
if (!meetsHtml.includes("This weekend")) throw new Error("Meets missing date filters");
if (!meetsHtml.includes(">Search<")) throw new Error("Meets missing discovery search");

const submitHtml = await (await fetch(new URL("/meets/submit", baseUrl), { headers: { "User-Agent": userAgent } })).text();
for (const expected of ["Crew / Community", "Business / Partner", "Crew / Business name"]) {
  if (!submitHtml.includes(expected)) throw new Error(`Add Event missing publisher policy: ${expected}`);
}
if (submitHtml.includes("Apply or claim Organizer access")) throw new Error("Add Event still exposes Organizer access");

const greekSubmit = await (await fetch(new URL("/el/meets/submit", baseUrl), { headers: { "User-Agent": userAgent } })).text();
if (!greekSubmit.includes("Νέα συνάντηση.") || greekSubmit.includes("Add your event.")) {
  throw new Error("Greek Add Event flow is not localized");
}

const robotsText = await (await fetch(new URL("/robots.txt", baseUrl), { headers: { "User-Agent": userAgent } })).text();
const robotsLines = robotsText.split(/\r?\n/).map((line) => line.trim());
for (const forbidden of ["Disallow: /organizer", "Disallow: /el/organizer", "Disallow: /organizers", "Disallow: /el/organizers"]) {
  if (robotsLines.includes(forbidden)) throw new Error(`robots.txt still contains retired Organizer rule: ${forbidden}`);
}

const sitemapText = await (await fetch(new URL("/sitemap.xml", baseUrl), { headers: { "User-Agent": userAgent } })).text();
const sitemapUrls = Array.from(sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
for (const required of [
  "https://noxastreetapp.com/meets",
  "https://noxastreetapp.com/el/meets",
  "https://noxastreetapp.com/app",
  "https://noxastreetapp.com/el/app",
  "https://noxastreetapp.com/organizers",
  "https://noxastreetapp.com/el/organizers",
]) {
  if (!sitemapUrls.includes(required)) throw new Error(`Sitemap missing focused surface: ${required}`);
}
for (const forbidden of [
  "https://noxastreetapp.com/communities",
  "https://noxastreetapp.com/el/communities",
  "https://noxastreetapp.com/communities/apply",
  "https://noxastreetapp.com/el/communities/apply",
  "https://noxastreetapp.com/business",
  "https://noxastreetapp.com/map",
  "https://noxastreetapp.com/el/map",
  "https://noxastreetapp.com/crews",
  "https://noxastreetapp.com/el/crews",
  "https://noxastreetapp.com/routes",
  "https://noxastreetapp.com/el/routes",
]) {
  if (sitemapUrls.includes(forbidden)) throw new Error(`Sitemap exposes hidden surface: ${forbidden}`);
}

const origin = new URL(baseUrl).origin;
const invalidReport = await fetch(new URL("/api/meets/report", baseUrl), {
  method: "POST",
  headers: { "Content-Type": "application/json", Origin: origin, "User-Agent": userAgent },
  body: JSON.stringify({ eventId: "invalid", reason: "other" }),
});
if (invalidReport.status !== 400) throw new Error(`Report validation expected 400, got ${invalidReport.status}`);

const invalidFollow = await fetch(new URL("/api/meets/follow", baseUrl), {
  method: "POST",
  headers: { "Content-Type": "application/json", Origin: origin, "User-Agent": userAgent },
  body: JSON.stringify({ email: "person@example.com", consent: false, targetType: "city", city: "Thessaloniki", countryCode: "GR", startedAt: Date.now() - 2000 }),
});
if (invalidFollow.status !== 400) throw new Error(`Follow validation expected 400, got ${invalidFollow.status}`);

const expectedHeaders = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "cross-origin-opener-policy": "same-origin",
};
for (const [header, expected] of Object.entries(expectedHeaders)) {
  const actual = homeResponse.headers.get(header);
  if (actual !== expected) throw new Error(`Security header ${header}: ${actual}`);
}
const policy = homeResponse.headers.get("permissions-policy") ?? "";
for (const directive of ["camera=()", "microphone=()", "geolocation=(self)"]) {
  if (!policy.includes(directive)) throw new Error(`Permissions-Policy missing ${directive}`);
}

console.log("Production smoke test passed.");

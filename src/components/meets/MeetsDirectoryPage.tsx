import { readCalendar } from "@/lib/meets/radarCalendar";
import { mergeMeetRows } from "@/lib/meets/radarFeed";
import { cookies, headers } from "next/headers";

import { isEventCurrentlyVisible } from "@/lib/meets/eventVisibility";

import { MeetsDirectory, type MeetsDirectoryEvent } from "./MeetsDirectory";

import { loadEventRows, type Row } from "@/lib/meets/publishedRows";

type InitialFilters = { country?: string; city?: string; type?: string; date?: string; q?: string };

function fallbackCountry(value: string | null) {
  if (!value) return "GR";
  const match = value.match(/[-_]([A-Za-z]{2})(?:[,;]|$)/);
  return match?.[1]?.toUpperCase() ?? "GR";
}

function savedCountry(value: string | undefined) {
  const code = value?.trim().toUpperCase();
  return code && /^[A-Z]{2}$/.test(code) ? code : null;
}

function localizeEvents(rows: Row[], locale: "en" | "el"): MeetsDirectoryEvent[] {
  return rows
    .filter((row) => isEventCurrentlyVisible(row.starts_at, row.ends_at))
    .map((row) => {
      const localizedTitle = locale === "el" ? row.title_el?.trim() || row.title : row.title;
      const localizedLocation = locale === "el" ? row.location_text_el?.trim() || row.location_text : row.location_text;
      const localizedCoverAlt = locale === "el" ? row.cover_image_alt_el?.trim() || row.cover_image_alt : row.cover_image_alt;

      return {
        id: row.id,
        slug: row.public_slug,
        countryCode: row.country_code,
        title: localizedTitle,
        eventType: row.event_type,
        startsAt: row.starts_at,
        endsAt: row.ends_at,
        timezone: row.timezone,
        location: localizedLocation ?? row.city ?? row.region ?? row.country_code,
        city: row.city ?? "",
        region: row.region ?? "",
        organizer: row.organizer_name ?? row.source_name,
        organizerProfileId: null,
        organizerSlug: null,
        featured: row.featured,
        partnerBadge: row.partner_badge,
        coverImageUrl: row.cover_image_url,
        coverImageAlt: localizedCoverAlt,
        latitude: row.latitude,
        longitude: row.longitude,
        locationPrecision: row.location_precision,
      };
    });
}

export async function MeetsDirectoryPage({ locale, initialFilters = {} }: { locale: "en" | "el"; initialFilters?: InitialFilters }) {
  const [requestHeaders, cookieStore, rows, daily] = await Promise.all([
    headers(),
    cookies(),
    loadEventRows(),
    readCalendar(),
  ]);
  const events = localizeEvents(mergeMeetRows(rows ?? [], daily?.events ?? []), locale);
  const detectedCountryCode = savedCountry(cookieStore.get("noxa_country")?.value)
    ?? requestHeaders.get("x-vercel-ip-country")
    ?? fallbackCountry(requestHeaders.get("accept-language"));
  return <MeetsDirectory unavailable={rows===null && !daily} partial={!daily || rows===null} detectedCountryCode={detectedCountryCode} events={events} initialFilters={initialFilters} locale={locale} />;
}

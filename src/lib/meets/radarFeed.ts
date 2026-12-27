import { isEventCurrentlyVisible } from "./eventVisibility.ts";

export const radarHosts = {
  GR: [
    "jaguarclub.gr", "usedcarexpo.gr", "hellenicspot.gr", "cars.coffee", "groundspeed.gr",
    "e-omae-epa.gr", "omae-epa.gr", "serrescircuit.gr", "autothessaloniki.gr", "autoathina.gr",
    "amotoe.org", "elmoto.gr", "moto-show.gr", "elpa.gr", "filpa.gr", "helexpo.gr",
  ],
  CY: [
    "paphosclassicvehicleclub.com", "cyprusautomobileassociation.com", "likokclub.com",
    "lespafipa.org", "fipa-cyprus.com", "carsandcoffeecyprus.com", "achnaspeedway.com",
    "needforupgrade.com", "nicosia.org.cy", "pafos.org.cy", "cyprusrally.com.cy",
  ],
  DE: [
    "messe-erfurt.de", "classicmotorshow.de", "messe-bremen.de", "oldtema.de",
    "adac.de", "adac-motorsport.de", "motorsportarena.com", "motorworld.de",
    "nuerburgring.de", "hockenheimring.de", "essen-motorshow.de", "messe-essen.de",
    "classic-remise.de", "automesse-erfurt.de", "dmsb.de", "messe-stuttgart.de",
    "techno-classica.com", "bilster-berg.de", "lausitzring.de", "sachsenring.de",
  ],
} as const;

const zones = { GR: "Europe/Athens", CY: "Asia/Nicosia", DE: "Europe/Berlin" };
const bounds = { GR: [34.7, 42, 19.2, 30], CY: [34.4, 35.8, 32.2, 34.7], DE: [47.2, 55.1, 5.8, 15.1] };
const types = new Set(["car_meet","cars_and_coffee","group_drive","moto_meet","show","festival","track_day","drag","drift","rally","karting","dexterity","other"]);
const day = 86400000;
type Country = keyof typeof zones;
type Item = Record<string, unknown>;

function clean(s: unknown, min: number, max: number): s is string {
  return typeof s === "string" && s.trim().length >= min && s.length <= max &&
    !/[<>\p{Cc}\p{Cf}]/u.test(s) && !/https?:|www\.|\b(tbd|tba|unknown|placeholder)\b/i.test(s);
}

function sourceHost(s: unknown) {
  if (typeof s !== "string" || s.length > 700 || /[\s\\<>]/u.test(s)) return null;
  try {
    const url = new URL(s);
    if (url.protocol !== "https:" || url.port || url.username || url.password) return null;
    return url.hostname.replace(/^www\./, "");
  } catch { return null; }
}

// Require an explicit local offset. Round-trip the wall clock to reject impossible dates and DST gaps.
function localInstant(value: unknown, zone: string) {
  if (typeof value !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:00\+0[123]:00$/.test(value)) return NaN;
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return NaN;
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: zone, year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", hourCycle:"h23",
  }).format(time);
  return parts.replace(" ", "T") === value.slice(0,16) ? time : NaN;
}

function fromEntry(raw: unknown, now: number) {
  if (!raw || typeof raw !== "object") return null;
  const e = raw as Item;
  if (e.status !== "verified" || typeof e.country !== "string" || !Object.hasOwn(zones, e.country)) return null;
  const country = e.country as Country;
  const source = e.source;
  if (typeof source !== "string") return null;
  const host = sourceHost(source);
  if (!host || !(radarHosts[country] as readonly string[]).includes(host)) return null;
  if (typeof e.key !== "string" || !/^[a-z]{2}-[a-z0-9][a-z0-9-]{2,85}$/.test(e.key) ||
      !e.key.startsWith(country.toLowerCase()+"-") || typeof e.type !== "string" || !types.has(e.type)) return null;
  if (!clean(e.title,4,150) || !clean(e.titleEl,4,150) || !clean(e.organizer,3,150) ||
      !clean(e.city,2,100) || !clean(e.venue,6,190) || !clean(e.venueEl,6,190) ||
      !clean(e.summary,32,650) || !clean(e.summaryEl,32,650)) return null;
  if (typeof e.verifiedAt !== "string" || !/^\d{4}-\d\d-\d\d$/.test(e.verifiedAt)) return null;
  const verified = Date.parse(e.verifiedAt + "T00:00:00Z");
  if (!Number.isFinite(verified) || new Date(verified).toISOString().slice(0,10) !== e.verifiedAt ||
      verified > now + 3*3600000 || now - verified > 8*day) return null;
  const timezone = zones[country];
  const start = localInstant(e.start, timezone);
  const end = e.end === null ? null : localInstant(e.end, timezone);
  if (!Number.isFinite(start) || start > now + 550*day ||
      (end !== null && (!Number.isFinite(end) || end <= start || end-start>31*day))) return null;
  const starts_at = new Date(start).toISOString(), ends_at = end === null ? null : new Date(end).toISOString();
  if (!isEventCurrentlyVisible(starts_at, ends_at, now)) return null;
  let location_proof: string | null = null;
  let latitude: number | null = null, longitude: number | null = null;
  if (e.point !== undefined) {
    if (!Array.isArray(e.point) || e.point.length !== 3) return null;
    const [lat,lon,proof] = e.point;
    const [s,n,w,east] = bounds[country];
    if (typeof lat !== "number" || typeof lon !== "number" || !(lat >= s && lat <= n && lon >= w && lon <= east) ||
        ![host, "mapcarta.com","openstreetmap.org"].includes(sourceHost(proof) ?? "")) return null;
    latitude=lat; longitude=lon; location_proof=proof;
  }
  return {
    id:"radar-"+e.key, public_slug:"radar-"+e.key, country_code:country,
    starts_at, ends_at, timezone, event_type:e.type, title:e.title, title_el:e.titleEl,
    city:e.city, region:null, location_text:e.venue, location_text_el:e.venueEl,
    summary:e.summary, summary_el:e.summaryEl, organizer_name:e.organizer, organizer_url:null,
    source_name:host, source_url:source, organizer_profile_id:null, featured:false, partner_badge:null,
    cover_image_url:null, cover_image_source_url:null, cover_image_alt:null, cover_image_alt_el:null,
    latitude, longitude, location_proof, location_precision:latitude===null?"venue":"exact", updated_at:new Date(verified).toISOString(),
  };
}

export type RadarRow = NonNullable<ReturnType<typeof fromEntry>>;
type Identity = Pick<RadarRow, "public_slug" | "starts_at" | "title"> & {
  country_code: string;
  city: string | null; source_url?: string; title_el?: string | null;
};

function keyText(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[^\p{L}\p{N}]/gu,"");
}

// Existing reviewed listings win. Keep distinct dates from one club calendar.
export function mergeMeetRows<T extends Identity>(base: T[], daily: RadarRow[]): (T | RadarRow)[] {
  const keys = new Set<string>();
  const merged: (T | RadarRow)[]=[];
  for (const row of [...base, ...daily]) {
    if (!Number.isFinite(Date.parse(row.starts_at))) continue;
    const prefix = row.country_code+"|"+new Date(row.starts_at).toISOString().slice(0,10)+"|"+keyText(row.city??"")+"|";
    const ids = ["slug:"+row.public_slug, prefix+keyText(row.title)];
    if (row.title_el) ids.push(prefix+keyText(row.title_el));
    if (row.source_url) ids.push(prefix+row.source_url.split("#")[0]+"|"+Date.parse(row.starts_at));
    if (ids.some(id=>keys.has(id))) continue;
    ids.forEach(id=>keys.add(id));
    merged.push(row);
  }
  return merged.sort((a,b)=>Date.parse(a.starts_at)-Date.parse(b.starts_at));
}

export function parseFeed(data: unknown, now = Date.now()) {
  if (!data || typeof data !== "object" || !("version" in data) || data.version !== 1 ||
      !("events" in data) || !Array.isArray(data.events) || data.events.length>1000) throw Error("Invalid NOXA feed");
  // A conflicting revision (including a cancellation) must never resurrect the old entry.
  const seen = new Set<string>(), conflicts = new Set<string>();
  const valid: RadarRow[] = [];
  for (const entry of data.events) {
    if (typeof entry?.key === "string") {
      if(seen.has(entry.key)) conflicts.add("radar-"+entry.key);
      seen.add(entry.key);
    }
    const row=fromEntry(entry,now);
    if(row) valid.push(row);
  }
  const events = mergeMeetRows<RadarRow>([],valid.filter(row=>!conflicts.has(row.id)));
  return {events, excluded:data.events.length - events.length};
}

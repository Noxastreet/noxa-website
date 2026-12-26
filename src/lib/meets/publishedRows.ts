const SUPABASE_URL = "https://qrouwtqsqrfeeeppyeru.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_vR9wivNa_fIb0QKmqua6Wg_H_7OPvUk";

export type Row = {
  id: string;
  public_slug: string;
  country_code: string;
  title: string;
  title_el: string | null;
  event_type: string;
  starts_at: string;
  ends_at: string | null;
  timezone: string | null;
  location_text: string | null;
  location_text_el: string | null;
  city: string | null;
  region: string | null;
  organizer_name: string | null;
  source_name: string;
  source_url: string;
  featured: boolean;
  partner_badge: string | null;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  cover_image_alt_el: string | null;
  latitude: number | null;
  longitude: number | null;
  location_precision: string | null;
};

export async function loadEventRows(): Promise<Row[] | null> {
  const query = new URLSearchParams({
    select: "id,public_slug,country_code,title,title_el,event_type,starts_at,ends_at,timezone,location_text,location_text_el,city,region,organizer_name,source_name,source_url,featured,partner_badge,cover_image_url,cover_image_alt,cover_image_alt_el,latitude,longitude,location_precision",
    status: "eq.published",
    // Keep past listings from filling the row limit. The final check still handles exact end times.
    or: `(starts_at.gte.${new Date(Date.now() - 86400000).toISOString().slice(0,10)},ends_at.gte.${new Date().toISOString().slice(0,10)})`,
    order: "starts_at.asc",
    limit: "500",
  });
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/radar_events?${query}`, {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
      next: { revalidate: 60 },
    });
    if (!response.ok) return null;
    return await response.json() as Row[];
  } catch {
    return null;
  }
}

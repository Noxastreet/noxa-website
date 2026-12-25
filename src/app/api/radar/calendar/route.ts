import { readCalendar } from "@/lib/meets/radarCalendar";

export async function GET() {
  const feed = await readCalendar();
  if (!feed) return Response.json({status:"unavailable"}, {status:503});
  return Response.json({
    status:"ok", excluded:feed.excluded,
    events:feed.events.map(({public_slug, country_code, starts_at, updated_at})=>({
      slug:public_slug,country:country_code,start:starts_at,verifiedAt:updated_at.slice(0,10)
    }))
  },{headers:{"Cache-Control":"no-store"}});
}

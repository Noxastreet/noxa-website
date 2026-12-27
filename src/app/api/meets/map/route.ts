import { readCalendar } from "@/lib/meets/radarCalendar";
import { mergeMeetRows } from "@/lib/meets/radarFeed";
import { loadEventRows } from "@/lib/meets/publishedRows";
import { verifiedPins } from "@/lib/meets/verifiedPins";

export const dynamic = "force-dynamic";

export async function GET() {
  const [published, daily] = await Promise.all([loadEventRows(), readCalendar()]);
  const events = verifiedPins(mergeMeetRows(published ?? [], daily?.events ?? []));
  return Response.json({ version: 1, events }, {
    headers: { "Cache-Control": "public, max-age=0, s-maxage=60, must-revalidate" },
  });
}

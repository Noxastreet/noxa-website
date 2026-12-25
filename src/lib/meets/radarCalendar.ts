import { cache } from "react";
import { parseFeed } from "./radarFeed";

// Fetch a fixed, public data file only. The daily search runs separately from website traffic.
const feedUrl = "https://raw.githubusercontent.com/Noxastreet/noxa-website/radar-daily/data/verified-events.json";
export const readCalendar = cache(async () => {
  try {
    const response = await fetch(feedUrl, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4500),
      redirect: "error",
    });
    if (!response.ok) throw Error("HTTP " + response.status);
    const text=await response.text();
    if (text.length > 1800000) throw Error("Calendar too large");
    return parseFeed(JSON.parse(text));
  } catch {
    console.warn("NOXA daily calendar unavailable");
    return null;
  }
});

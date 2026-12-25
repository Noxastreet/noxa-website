import type { Locale } from "@/i18n/landing-copy";
import { Coast } from "./scenes/Coast";
import { RadarHomeSpotlight } from "./culture/RadarHomeSpotlight";

export function LandingPage({ locale }: { locale: Locale }) {
  return <Coast locale={locale}><RadarHomeSpotlight locale={locale}/></Coast>;
}

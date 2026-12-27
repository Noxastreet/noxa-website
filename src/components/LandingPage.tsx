import { Suspense } from "react";
import type { Locale } from "@/i18n/landing-copy";
import { Coast } from "./scenes/Coast";
import { RadarHomeSpotlight } from "./culture/RadarHomeSpotlight";

export function LandingPage({ locale }: { locale: Locale }) {
  return (
    <Coast locale={locale}>
      <Suspense fallback={<div className="calendar-pending" aria-busy="true"/>}>
        <RadarHomeSpotlight locale={locale}/>
      </Suspense>
    </Coast>
  );
}

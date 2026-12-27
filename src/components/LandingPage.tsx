import { Suspense } from "react";
import type { Locale } from "@/i18n/landing-copy";
import { Coast } from "./scenes/Coast";
import { RadarHomeSpotlight } from "./culture/RadarHomeSpotlight";

export function LandingPage({ locale }: { locale: Locale }) {
  // Deliver the first screen while the below-the-fold event feeds are loading.
  return (
    <Coast locale={locale}>
      <Suspense fallback={null}>
        <RadarHomeSpotlight locale={locale} />
      </Suspense>
    </Coast>
  );
}

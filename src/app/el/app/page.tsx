import type { Metadata } from "next";

import { AppMarketingPage } from "@/components/marketing/AppMarketingPage";

const TITLE = "NOXA για iPhone — Λήψη από το App Store";
const DESCRIPTION =
  "Κατέβασε δωρεάν το NOXA από το App Store. Βρες συναντήσεις, δες την παρέα σου στον χάρτη και φτιάξε το γκαράζ σου. Για Android υπάρχει κλειστή δοκιμαστική έκδοση.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://noxastreetapp.com/el/app",
    languages: {
      en: "https://noxastreetapp.com/app",
      el: "https://noxastreetapp.com/el/app",
    },
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/brand/noxa-og-preview.jpg"],
  },
  openGraph: {
    url: "https://noxastreetapp.com/el/app",
    locale: "el_GR",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/brand/noxa-og-preview.jpg"],
  },
};

export default function GreekAppPage() {
  return <AppMarketingPage locale="el" />;
}

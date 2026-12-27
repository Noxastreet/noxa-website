import type { Metadata } from "next";

import { LandingPage } from "@/components/LandingPage";

const TITLE = "NOXA — Συναντήσεις αυτοκινήτων και μοτοσικλετών στην Ελλάδα";
const DESCRIPTION =
  "Βρες συναντήσεις αυτοκινήτων και μοτοσικλετών στην Ελλάδα. Κατέβασε δωρεάν το NOXA από το App Store και δες την παρέα σου στον χάρτη.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/el",
    languages: {
      en: "/",
      el: "/el",
    },
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/brand/noxa-og-preview.jpg"],
  },
  openGraph: {
    url: "https://noxastreetapp.com/el",
    locale: "el_GR",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/brand/noxa-og-preview.jpg"],
  },
};

export default function GreekHome() {
  return <LandingPage locale="el" />;
}

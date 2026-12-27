import type { Metadata } from "next";

import { AppMarketingPage } from "@/components/marketing/AppMarketingPage";

const TITLE = "NOXA for iPhone — Download on the App Store";
const DESCRIPTION =
  "Download NOXA for free on the App Store. Find car and motorcycle meets, see your crew on the map and build your garage. Android users can join the closed beta.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://noxastreetapp.com/app",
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
    type: "website",
    url: "https://noxastreetapp.com/app",
    siteName: "NOXA",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/brand/noxa-og-preview.jpg"],
  },
};

export default function AppPage() {
  return <AppMarketingPage locale="en" />;
}

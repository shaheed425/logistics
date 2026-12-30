import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title:
    "Maealim Al-Mudun Logistics & Transportation | Reliable Transportation in Saudi Arabia",
  description:
    "Maealim Al-Mudun Logistics & Transportation delivers dependable domestic transportation, dedicated fleet solutions, refrigerated & dry cargo haulage, and warehousing across Saudi Arabia.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Maealim Al-Mudun Logistics & Transportation",
    description:
      "Moving Your Business Forward. Reliable transportation, dedicated fleet solutions, and warehousing services across the Kingdom of Saudi Arabia.",
    url: "/",
    images: [
      {
        url: "/images/og-logo.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Maealim Al-Mudun Logistics & Transportation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maealim Al-Mudun Logistics & Transportation",
    description:
      "Moving Your Business Forward. Reliable transportation, dedicated fleet solutions, and warehousing services across the Kingdom of Saudi Arabia.",
    images: ["/images/og-logo.png"],
  },
};

export default function HomePage() {
  return <HomeClient />;
}

import type { Metadata } from "next";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Services & Fleet Specifications",
  description:
    "Explore domestic transportation, dedicated vehicle contracts, warehousing & distribution, refrigerated/frozen transport, dry cargo, heavy-duty fleet solutions, and vehicle specifications.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services & Fleet Specifications | Maealim Al-Mudun",
    description:
      "End-to-end transportation, dedicated fleet solutions, and warehousing services across Saudi Arabia.",
    url: "/services",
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
    title: "Services & Fleet Specifications | Maealim Al-Mudun",
    description:
      "End-to-end transportation, dedicated fleet solutions, and warehousing services across Saudi Arabia.",
    images: ["/images/og-logo.png"],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}

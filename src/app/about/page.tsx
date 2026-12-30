import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Maealim Al-Mudun Logistics & Transportation in Riyadh, Saudi Arabia—our vision, mission, core values, owned vehicle fleet, quality commitment, and future focus.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Maealim Al-Mudun Logistics & Transportation",
    description:
      "Driven by reliability, built on trust. Discover our company profile, vision, mission, core values, and fleet capabilities.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}

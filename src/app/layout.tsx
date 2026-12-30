import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Cairo, Manrope } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { QuoteModal } from "@/components/QuoteModal";
import { siteConfig } from "@/config/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default:
      "Maealim Al-Mudun Logistics & Transportation | Riyadh, Saudi Arabia",
    template: "%s | Maealim Al-Mudun Logistics & Transportation",
  },
  description:
    "Delivering dependable domestic transportation, dedicated fleet solutions, refrigerated & dry cargo haulage, and efficient warehousing services across Saudi Arabia.",
  keywords: [
    "Maealim Al-Mudun",
    "MAM Logistics",
    "Saudi Arabia Transportation",
    "Riyadh Logistics",
    "Dedicated Fleet Saudi Arabia",
    "Refrigerated Transport Riyadh",
    "Warehousing and Distribution KSA",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_SA",
    siteName: siteConfig.companyName.en,
    title: "Maealim Al-Mudun Logistics & Transportation",
    description:
      "Reliable transportation, dedicated fleet solutions, and warehousing services across the Kingdom of Saudi Arabia.",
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
      "Reliable transportation, dedicated fleet solutions, and warehousing services across the Kingdom of Saudi Arabia.",
    images: ["/images/og-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName.en,
    alternateName: siteConfig.companyName.ar,
    url: siteConfig.domain,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneInternational,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      postalCode: "15856",
      addressCountry: "SA",
    },
  };

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${jakarta.variable} ${cairo.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#171B20]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <LanguageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <QuoteModal />
        </LanguageProvider>
      </body>
    </html>
  );
}

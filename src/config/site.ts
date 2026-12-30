export const siteConfig = {
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://www.mam-transport.com",
  companyName: {
    en: "Maealim Al-Mudun Logistics & Transportation",
    ar: "مؤسسة معالم المدن للنقليات والخدمات اللوجستية",
    short: "MAM",
  },
  contact: {
    phoneDisplay: "+966 566111484",
    phoneInternational: "+966 566111484",
    phoneHref: "tel:+966566111484",
    email: "Jafar.sadique@mam-transport.com",
    emailDisplay: "info@mam-transport.com",
    emailHref: "mailto:Jafar.sadique@mam-transport.com",
    // Update this configurable WhatsApp number (international format without + or spaces)
    whatsappNumber: "966566111484",
    address: {
      en: "Riyadh - 15856, Kingdom of Saudi Arabia",
      ar: "الرياض - 15856، المملكة العربية السعودية",
    },
  },
  colors: {
    gold: "#E4C85D",
    charcoal: "#171B20",
    slate: "#90959D",
    white: "#FFFFFF",
    lightGrey: "#F5F6F8",
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}

export function getMailtoUrl(subject: string, body: string): string {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

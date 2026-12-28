"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Footer() {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171B20] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12 sm:px-6 lg:px-8">
        {/* 3 Clean Content Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Box 1: Brand Overview */}
          <div className="rounded-2xl border border-white/10 bg-[#1E232A]/60 p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <BrandLogo variant="dark" />
              <p className="text-sm leading-relaxed text-[#90959D]">
                {t.footer.description}
              </p>
            </div>
            <div className="h-1 w-14 rounded-full bg-[#E4C85D]" />
          </div>

          {/* Box 2: Navigation & Services (2-column sub-grid) */}
          <div className="rounded-2xl border border-white/10 bg-[#1E232A]/60 p-6 grid grid-cols-2 gap-4 sm:gap-6 min-w-0">
            <div className="space-y-3 min-w-0">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#E4C85D]">
                {t.footer.quickLinks}
              </h3>
              <ul className="space-y-2 text-sm text-[#90959D]">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="hover:text-white transition-colors"
                  >
                    {t.nav.services}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    {t.nav.about}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#E4C85D]">
                {t.footer.servicesTitle}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#90959D]">
                {t.servicesShowcase.items.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors line-clamp-1"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box 3: Contact Details & WhatsApp */}
          <div className="rounded-2xl border border-white/10 bg-[#1E232A] p-6 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E4C85D]">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#90959D]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E4C85D] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address[lang]}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#E4C85D] shrink-0" />
                <a
                  href={siteConfig.contact.phoneHref}
                  dir="ltr"
                  className="hover:text-white transition-colors font-medium"
                >
                  {siteConfig.contact.phoneDisplay} (
                  {siteConfig.contact.phoneInternational})
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#E4C85D] shrink-0" />
                <a
                  href={siteConfig.contact.emailHref}
                  className="hover:text-white transition-colors font-medium break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            <div className="pt-1">
              <a
                href={getWhatsAppUrl(t.whatsappFloat.defaultMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#20bd5a]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#90959D] text-center sm:text-start">
          <p>
            © {year} {t.footer.rights}
          </p>
          <p dir="ltr" className="text-[#90959D]/80">
            www.mam-transport.com
          </p>
        </div>
      </div>
    </footer>
  );
}

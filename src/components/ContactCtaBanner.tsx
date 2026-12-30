"use client";

import React from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { getWhatsAppUrl, siteConfig } from "@/config/site";

export function ContactCtaBanner() {
  const { t, openQuoteModal } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#171B20] py-12 sm:py-14">
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#E4C85D]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-[#90959D]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#1E232A] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E4C85D]">
              <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
              {t.ctaBanner.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.ctaBanner.title}
            </h2>
            <p className="text-base sm:text-lg text-[#90959D] leading-relaxed">
              {t.ctaBanner.description}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-5 text-sm text-white/80">
              <a
                href={siteConfig.contact.phoneHref}
                dir="ltr"
                className="inline-flex items-center gap-2 hover:text-[#E4C85D] transition-colors font-medium"
              >
                <Phone className="h-4 w-4 text-[#E4C85D]" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <span className="text-white/20">|</span>
              <a
                href={siteConfig.contact.emailHref}
                className="hover:text-[#E4C85D] transition-colors font-medium"
              >
                {siteConfig.contact.emailDisplay}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2.5 sm:gap-3.5 shrink-0 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-[#E4C85D] px-3 py-3 sm:px-6 sm:py-4 text-xs sm:text-sm font-bold text-[#171B20] text-center leading-tight transition-all hover:bg-[#ecd474] hover:shadow-lg cursor-pointer sm:whitespace-nowrap"
            >
              <span>{t.ctaBanner.quoteBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            </button>
            <a
              href={getWhatsAppUrl(t.ctaBanner.whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-3 sm:px-6 sm:py-4 text-xs sm:text-sm font-bold text-white text-center leading-tight transition-all hover:bg-[#25D366] hover:border-[#25D366] hover:text-white sm:whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{t.ctaBanner.whatsappBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function WhatsAppButton() {
  const { t } = useLanguage();
  const href = getWhatsAppUrl(t.whatsappFloat.defaultMsg);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat.tooltip}
      title={t.whatsappFloat.tooltip}
      className="fixed bottom-[76px] right-3.5 sm:bottom-5 sm:right-5 z-40 group flex items-center gap-2 rounded-full bg-[#25D366] p-2.5 sm:px-4 sm:py-3 text-white shadow-lg shadow-[#25D366]/35 transition-all duration-300 hover:scale-105 hover:bg-[#20bd5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C85D]"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-bold tracking-wide">
        WhatsApp
      </span>
    </a>
  );
}

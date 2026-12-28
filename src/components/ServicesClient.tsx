"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { getWhatsAppUrl } from "@/config/site";
import { ContactCtaBanner } from "@/components/ContactCtaBanner";
import { BrandedImage } from "@/components/BrandedImage";

export function ServicesClient() {
  const { t, dir, openQuoteModal } = useLanguage();

  return (
    <>
      {/* HERO BANNER */}
      <section className="relative bg-[#171B20] text-white py-14 sm:py-16 overflow-hidden">
        <img
          src="/images/hero-fleet.webp"
          alt={t.servicesPage.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            dir === "rtl"
              ? "bg-gradient-to-l from-[#171B20]/95 via-[#171B20]/85 to-[#171B20]/55"
              : "bg-gradient-to-r from-[#171B20]/95 via-[#171B20]/85 to-[#171B20]/55"
          }`}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E4C85D]">
              <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
              {t.servicesPage.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              {t.servicesPage.title}
            </h1>
            <p className="text-base sm:text-lg text-[#90959D] leading-relaxed">
              {t.servicesPage.subtitle}
            </p>
          </div>

          {/* Quick Anchor Pills */}
          <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5">
            {t.servicesPage.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="flex items-center justify-center sm:inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-2 sm:px-4 text-[11px] sm:text-xs font-semibold text-slate-200 text-center leading-tight transition-colors hover:border-[#E4C85D] hover:text-[#E4C85D]"
              >
                {sec.title}
              </a>
            ))}
            <a
              href="#fleet-specs"
              className="col-span-2 sm:col-span-1 flex items-center justify-center sm:inline-flex rounded-full border border-[#E4C85D]/50 bg-[#E4C85D]/10 px-3 py-2 sm:px-4 text-[11px] sm:text-xs font-semibold text-[#E4C85D] text-center leading-tight transition-colors hover:bg-[#E4C85D] hover:text-[#171B20]"
            >
              {t.servicesPage.fleetTable.title}
            </a>
          </div>
        </div>
      </section>

      {/* SERVICE SECTIONS */}
      <div className="divide-y divide-slate-200/70">
        {t.servicesPage.sections.map((sec, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              key={sec.id}
              id={sec.id}
              className={`scroll-mt-24 py-12 sm:py-16 ${
                isEven ? "bg-white" : "bg-[#F5F6F8]"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Text Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className={`lg:col-span-6 space-y-5 ${
                      !isEven ? "lg:order-2" : ""
                    }`}
                  >
                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#b5972a]">
                      {sec.tag}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
                      {sec.title}
                    </h2>
                    <p className="text-base sm:text-lg text-[#646B75] leading-relaxed">
                      {sec.description}
                    </p>

                    <ul className="space-y-3 pt-1">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-[#E4C85D] shrink-0 mt-0.5" />
                          <span className="text-sm sm:text-base font-medium text-[#171B20]">
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => openQuoteModal({ service: sec.title })}
                        className="min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-[#171B20] px-3 py-3 sm:px-5 text-xs sm:text-sm font-bold text-white text-center leading-tight transition-all hover:bg-[#242A32] cursor-pointer sm:whitespace-nowrap"
                      >
                        <span>{t.servicesPage.enquireBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#E4C85D] shrink-0" />
                      </button>

                      <a
                        href={getWhatsAppUrl(sec.whatsappMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-slate-300 bg-white px-3 py-3 sm:px-5 text-xs sm:text-sm font-bold text-[#171B20] text-center leading-tight transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-white sm:whitespace-nowrap"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </motion.div>

                  {/* Image Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className={`lg:col-span-6 ${!isEven ? "lg:order-1" : ""}`}
                  >
                    <BrandedImage
                      src={sec.image}
                      alt={sec.title}
                      containerClassName="relative overflow-hidden rounded-2xl border border-slate-200 shadow-lg bg-slate-100"
                      className="h-72 sm:h-96 w-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* FLEET CATEGORIES & SPECIFICATIONS TABLE */}
      <section
        id="fleet-specs"
        className="scroll-mt-24 bg-[#171B20] text-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E4C85D]">
              <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
              {t.servicesPage.fleetTable.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.servicesPage.fleetTable.title}
            </h2>
            <p className="text-base text-[#90959D]">
              {t.servicesPage.fleetTable.subtitle}
            </p>
          </div>

          {/* Mobile Card View for Fleet Specs */}
          <div className="md:hidden space-y-3.5">
            {t.servicesPage.fleetTable.rows.map((row) => (
              <div
                key={row.vehicle}
                className="rounded-2xl border border-white/10 bg-[#1E232A] p-5 space-y-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-bold text-white">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E4C85D]/15 text-[#E4C85D]">
                      <Truck className="h-4 w-4" />
                    </span>
                    <span>{row.vehicle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openQuoteModal({ vehicle: row.vehicle })}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#E4C85D] px-3 py-1.5 text-xs font-bold text-[#171B20]"
                  >
                    <span>{t.servicesPage.fleetTable.bookBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {row.types.map((type) => (
                    <span
                      key={type}
                      className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-200"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-white/10 bg-[#1E232A] shadow-2xl">
            <table className="w-full text-start border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-xs font-bold uppercase tracking-wider text-[#E4C85D]">
                  <th className="px-6 py-4 text-start">
                    {t.servicesPage.fleetTable.colVehicle}
                  </th>
                  <th className="px-6 py-4 text-start">
                    {t.servicesPage.fleetTable.colTypes}
                  </th>
                  <th className="px-6 py-4 text-end">
                    {t.servicesPage.fleetTable.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {t.servicesPage.fleetTable.rows.map((row) => (
                  <tr
                    key={row.vehicle}
                    className="transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-6 py-5 font-bold text-white whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E4C85D]/15 text-[#E4C85D]">
                          <Truck className="h-4 w-4" />
                        </span>
                        <span>{row.vehicle}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-wrap gap-2">
                        {row.types.map((type) => (
                          <span
                            key={type}
                            className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-end whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openQuoteModal({ vehicle: row.vehicle })}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#E4C85D] px-4 py-2 text-xs font-bold text-[#171B20] transition-colors hover:bg-[#ecd474] cursor-pointer"
                      >
                        <span>{t.servicesPage.fleetTable.bookBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* QUALITY MANAGEMENT */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F5F6F8] p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
                  <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
                  {t.servicesPage.quality.eyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
                  {t.servicesPage.quality.title}
                </h2>
                <p className="text-base text-[#646B75] leading-relaxed">
                  {t.servicesPage.quality.description}
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {t.servicesPage.quality.pillars.map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                  >
                    <ShieldCheck className="h-5 w-5 text-[#E4C85D] shrink-0" />
                    <span className="text-sm font-bold text-[#171B20]">
                      {pillar}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <ContactCtaBanner />
    </>
  );
}

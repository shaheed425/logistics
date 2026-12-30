"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Eye,
  Compass,
  Users,
  Zap,
  ClipboardCheck,
  Shield,
  HeartHandshake,
  SearchCheck,
  Handshake,
  Award,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { clientsList } from "@/i18n/translations";
import { ContactCtaBanner } from "@/components/ContactCtaBanner";
import { BrandedImage } from "@/components/BrandedImage";

const valueIcons = [
  Users,
  Zap,
  ClipboardCheck,
  Shield,
  HeartHandshake,
  SearchCheck,
  Handshake,
  Award,
];

export function AboutClient() {
  const { t, dir } = useLanguage();

  return (
    <>
      {/* HERO BANNER */}
      <section className="relative bg-[#171B20] text-white py-14 sm:py-16 overflow-hidden">
        <img
          src="/images/hero-warehouse.webp"
          alt={t.aboutPage.title}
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
              {t.aboutPage.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              {t.aboutPage.title}
            </h1>
            <p className="text-base sm:text-lg text-[#90959D] leading-relaxed">
              {t.aboutPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
                <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
                {t.aboutPage.intro.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
                {t.aboutPage.intro.title}
              </h2>
              <div className="space-y-4 text-base text-[#646B75] leading-relaxed">
                {t.aboutPage.intro.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <BrandedImage
                src="/images/hero-domestic.webp"
                alt="Maealim Al-Mudun Logistics Fleet on Saudi Highway"
                containerClassName="relative overflow-hidden rounded-2xl border border-slate-200 shadow-xl"
                className="h-80 sm:h-[420px] w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="bg-[#F5F6F8] py-14 sm:py-16 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="rounded-2xl bg-[#171B20] p-8 sm:p-10 text-white shadow-xl border border-white/10 space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4C85D] text-[#171B20]">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {t.aboutPage.visionMission.visionTitle}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                {t.aboutPage.visionMission.visionText}
              </p>
            </div>

            {/* Mission Card */}
            <div className="rounded-2xl bg-white p-8 sm:p-10 text-[#171B20] shadow-sm border border-slate-200 space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#171B20] text-[#E4C85D]">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#171B20]">
                {t.aboutPage.visionMission.missionTitle}
              </h2>
              <p className="text-base text-[#646B75] leading-relaxed">
                {t.aboutPage.visionMission.missionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
              <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
              {t.aboutPage.values.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
              {t.aboutPage.values.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.aboutPage.values.items.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-slate-200 bg-[#F5F6F8]/60 p-6 transition-all hover:bg-white hover:border-[#E4C85D] hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#171B20] text-[#E4C85D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#171B20]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#646B75] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR FLEET & QUALITY COMMITMENT */}
      <section className="bg-[#171B20] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Fleet Capacity */}
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E4C85D]">
                <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
                {t.aboutPage.fleet.eyebrow}
              </span>
              <h2 className="text-3xl font-bold text-white">
                {t.aboutPage.fleet.title}
              </h2>
              <p className="text-base text-[#90959D] leading-relaxed">
                {t.aboutPage.fleet.description}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {t.aboutPage.fleet.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-[#E4C85D] shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-200">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quality & Customer Commitment */}
            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#1E232A] p-8 sm:p-10 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E4C85D]">
                <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
                {t.aboutPage.commitment.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                {t.aboutPage.commitment.title}
              </h2>
              <p className="text-base text-[#90959D] leading-relaxed">
                {t.aboutPage.commitment.description}
              </p>
              <BrandedImage
                src="/images/hero-warehouse.webp"
                alt="Warehousing and Quality Operations"
                containerClassName="relative mt-3 overflow-hidden rounded-xl border border-white/10"
                className="h-48 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OUR TRANSPORTATION & DEDICATED VEHICLE SERVICES */}
      <section className="bg-[#F5F6F8] py-14 sm:py-16 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
                <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
                {t.aboutPage.transportationSummary.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171B20]">
                {t.aboutPage.transportationSummary.title}
              </h2>
              <p className="text-base text-[#646B75] leading-relaxed">
                {t.aboutPage.transportationSummary.description}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#171B20] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#242A32] shrink-0"
            >
              <span>{t.aboutPage.transportationSummary.cta}</span>
              <ArrowRight
                className={`h-4 w-4 text-[#E4C85D] ${
                  dir === "rtl" ? "rotate-180" : ""
                }`}
              />
            </Link>
          </div>
        </div>
      </section>

      {/* FUTURE FOCUS */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
              <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
              {t.aboutPage.future.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
              {t.aboutPage.future.title}
            </h2>
            <p className="text-base text-[#646B75]">
              {t.aboutPage.future.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.aboutPage.future.items.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#F5F6F8] p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#b5972a]">
                    0{idx + 1}
                  </span>
                  <TrendingUp className="h-4 w-4 text-[#171B20]" />
                </div>
                <h3 className="text-lg font-bold text-[#171B20]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#646B75] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR CLIENTS */}
      <section className="bg-[#F5F6F8] py-14 sm:py-16 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <span className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
              <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
              {t.clients.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
              {t.clients.title}
            </h2>
            <p className="text-base text-[#646B75]">{t.clients.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {clientsList.map((client) => (
              <div
                key={client}
                dir="ltr"
                className="flex min-h-[54px] sm:min-h-[60px] items-center justify-start gap-2 sm:gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 sm:px-4 sm:py-3.5 text-left shadow-xs transition-all hover:border-[#E4C85D] hover:shadow-md min-w-0"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0"
                >
                  <path d="M16 10H54V48H34V39H45V19H25V31H16V10Z" fill="#E4C85D" />
                  <path d="M6 54L38 25L40 27L22 54H6Z" fill="#90959D" />
                  <path d="M24 54L39 29L41 30L31 54H24Z" fill="#6E747D" />
                </svg>
                <span className="text-[11px] sm:text-[13px] font-bold tracking-wide text-[#171B20] truncate">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <ContactCtaBanner />
    </>
  );
}

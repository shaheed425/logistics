"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  BadgeDollarSign,
  Users,
  Target,
  Clock,
  Truck,
  TrendingUp,
  Building2,
  Warehouse,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { clientsList } from "@/i18n/translations";
import { getWhatsAppUrl } from "@/config/site";
import { ContactCtaBanner } from "@/components/ContactCtaBanner";
import { BrandedImage } from "@/components/BrandedImage";

const whyIcons = [
  Award,
  ShieldCheck,
  BadgeDollarSign,
  Users,
  Target,
  Clock,
  Truck,
  TrendingUp,
];

export function HomeClient() {
  const { t, dir, openQuoteModal } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = t.hero.slides;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeSlide];

  return (
    <>
      {/* 1. ARCHITECTURAL DIAGONAL-SPLIT HERO */}
      <section className="relative w-full min-h-[calc(100svh-5rem)] flex flex-col justify-between bg-[#171B20] lg:bg-[#F8F9FA] overflow-hidden">
        <div className="relative flex-1 flex flex-col justify-end lg:flex-row lg:items-center">
          {/* Image Panel (Full-bleed background on mobile, Right 60% on desktop) */}
          <div className="absolute inset-0 lg:inset-y-0 lg:start-auto lg:end-0 lg:w-[60%] overflow-hidden bg-[#171B20]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  className="h-full w-full object-cover object-[68%_22%] sm:object-[65%_25%] lg:object-center"
                />
                {/* Mobile gradient darkening toward the bottom for bottom-aligned text */}
                <div
                  aria-hidden="true"
                  className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#171B20]/95 via-[#171B20]/70 via-50% to-[#171B20]/20"
                />
              </motion.div>
            </AnimatePresence>

            {/* 40+ FLEET Statistic (Top-start on mobile, Top-end on desktop) */}
            <div
              className={`absolute top-5 lg:top-7 ${dir === "rtl"
                ? "right-5 lg:right-auto lg:left-10"
                : "left-5 lg:left-auto lg:right-10"
                } z-20 flex items-center gap-3`}
            >
              <div className="h-10 lg:h-12 w-[2px] bg-[#E4C85D] shadow-sm" />
              <div className="leading-none">
                <div className="text-3xl lg:text-4xl font-extrabold text-white lg:text-[#E4C85D] drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]">
                  {t.overview.statNumber}
                </div>
                <div className="mt-1 text-[10px] lg:text-[11px] font-bold tracking-[0.18em] uppercase text-white/90 lg:text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]">
                  <span className="lg:hidden">
                    {dir === "rtl" ? "شاحنة مملوكة" : "OWNED VEHICLES"}
                  </span>
                  <span className="hidden lg:inline">
                    {dir === "rtl" ? "الأسطول" : "FLEET"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Continuous Diagonal White Backdrop (Desktop only) */}
          <div
            aria-hidden="true"
            className={`hidden lg:block absolute inset-y-0 start-0 w-[50%] bg-[#F8F9FA] z-10 ${dir === "rtl"
              ? "[clip-path:polygon(0_0,100%_0,100%_100%,18%_100%)]"
              : "[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]"
              }`}
          />

          {/* Precise Diagonal Gold Accent Line & Geometric Detail (Desktop only) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute inset-0 z-20 h-full w-full"
          >
            {dir === "rtl" ? (
              <>
                <line
                  x1="50"
                  y1="0"
                  x2="59"
                  y2="100"
                  stroke="#E4C85D"
                  strokeWidth="0.22"
                />
                <polygon
                  points="50,0 51.8,0 53.6,20 51.8,20"
                  fill="#D4AF37"
                />
              </>
            ) : (
              <>
                <line
                  x1="50"
                  y1="0"
                  x2="41"
                  y2="100"
                  stroke="#E4C85D"
                  strokeWidth="0.22"
                />
                <polygon
                  points="48.2,0 50,0 48.2,20 46.4,20"
                  fill="#D4AF37"
                />
              </>
            )}
          </svg>

          {/* Header-Aligned Editorial Content Container */}
          <div className="relative z-30 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 pt-24 pb-6 [@media(max-height:720px)]:pt-20 [@media(max-height:720px)]:pb-4 lg:py-12">
            <div className="w-full lg:w-[43%] space-y-3.5 [@media(max-height:720px)]:space-y-2.5 lg:space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-white/95 lg:text-[#171B20]"
              >
                <span className="h-[2px] w-7 bg-[#E4C85D] lg:bg-[#D4AF37]" />
                <span>{t.hero.badge}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                style={{
                  fontFamily:
                    "var(--font-manrope), var(--font-cairo), system-ui, sans-serif",
                }}
                className="font-extrabold tracking-tight leading-[1.0] text-white lg:text-[#171B20] text-[clamp(2.35rem,4.4vw,4.25rem)] [@media(max-height:720px)]:text-[2rem] lg:[@media(max-height:720px)]:text-[clamp(2.25rem,4.4vw,4.25rem)]"
              >
                {dir === "rtl" ? (
                  <>
                    <span className="block">ننقل</span>
                    <span className="block">أعمالك</span>
                    <span className="block text-[#E4C85D] lg:text-[#C89F28]">
                      نحو الأمام.
                    </span>
                  </>
                ) : (
                  <>
                    <span className="block">Moving Your</span>
                    <span className="block">Business</span>
                    <span className="block text-[#E4C85D] lg:text-[#C89F28]">
                      Forward.
                    </span>
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="hidden lg:block text-base sm:text-xl font-bold text-[#171B20]"
              >
                {t.hero.subheadline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="text-sm sm:text-base [@media(max-height:720px)]:text-xs [@media(max-height:720px)]:leading-snug text-slate-200 lg:text-[#646B75] leading-relaxed max-w-md"
              >
                {t.hero.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="pt-2 [@media(max-height:720px)]:pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3 lg:gap-6 pe-12 lg:pe-0"
              >
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E4C85D] px-5 py-3 lg:px-6 lg:py-3.5 text-xs sm:text-sm font-bold text-[#171B20] transition-colors hover:bg-[#d8bb4d] whitespace-nowrap"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight
                    className={`hidden lg:inline-block h-4 w-4 shrink-0 ${dir === "rtl" ? "rotate-180" : ""
                      }`}
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md lg:rounded-none border border-white/60 bg-white/10 backdrop-blur-sm lg:backdrop-blur-none lg:bg-transparent lg:border-0 lg:border-b-2 lg:border-[#E4C85D] px-5 py-3 lg:px-0 lg:py-2 text-xs sm:text-sm font-bold text-white lg:text-[#171B20] transition-colors hover:bg-white/20 lg:hover:bg-transparent lg:hover:text-[#b5972a] cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowUpRight className="hidden lg:inline-block h-4 w-4 shrink-0" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Tab Service Navigation (Dark strip on mobile, Light/Charcoal on desktop) */}
        <div className="relative z-30 grid grid-cols-3 border-t border-white/10 lg:border-slate-200 bg-[#171B20] lg:bg-white">
          {slides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            const TabIcon =
              idx === 0 ? Truck : idx === 1 ? ShieldCheck : Warehouse;
            const mobileLabel =
              dir === "rtl"
                ? idx === 0
                  ? "النقل"
                  : idx === 1
                    ? "الأسطول"
                    : "التخزين"
                : idx === 0
                  ? "Transport"
                  : idx === 1
                    ? "Dedicated Fleet"
                    : "Warehousing";
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`relative flex flex-col lg:flex-row items-center justify-center gap-1.5 lg:gap-3 px-2 py-3.5 lg:px-6 lg:py-3 text-[11px] sm:text-xs lg:text-sm font-semibold lg:font-bold transition-colors cursor-pointer ${isActive
                  ? "bg-[#171B20] text-white"
                  : "bg-[#171B20] text-slate-300 lg:bg-white lg:text-[#171B20] lg:hover:bg-[#F5F6F8]"
                  }`}
              >
                <TabIcon
                  className={`h-5 w-5 shrink-0 ${isActive
                    ? "text-white lg:text-[#E4C85D]"
                    : "text-slate-300 lg:text-[#646B75]"
                    }`}
                />
                <span className="lg:hidden text-center leading-tight">
                  {mobileLabel}
                </span>
                <span className="hidden lg:inline">{slide.label}</span>
                {isActive && (
                  <span className="lg:hidden mt-0.5 h-1 w-9 rounded-full bg-[#E4C85D]" />
                )}
                {isActive && (
                  <span className="hidden lg:block absolute inset-x-12 bottom-0 h-[2px] bg-[#E4C85D]" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. COMPANY OVERVIEW */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
                <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
                {t.overview.eyebrow}
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
                {t.overview.title}
              </h2>

              <p className="text-base sm:text-lg text-[#646B75] leading-relaxed">
                {t.overview.description}
              </p>

              <ul className="space-y-3 pt-2">
                {t.overview.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#E4C85D] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-medium text-[#171B20]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#171B20] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#242A32]"
                >
                  <span>{t.overview.cta}</span>
                  <ArrowRight
                    className={`h-4 w-4 text-[#E4C85D] ${dir === "rtl" ? "rotate-180" : ""
                      }`}
                  />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <BrandedImage
                src="/images/hero-fleet.webp"
                alt={t.hero.slides[1].alt}
                containerClassName="relative overflow-hidden rounded-2xl border border-slate-200 shadow-xl"
                className="w-full h-[360px] sm:h-[430px] object-cover"
              />
              {/* Floating Fleet Stat Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:start-6 rounded-2xl bg-[#171B20] p-6 text-white shadow-2xl border border-white/10 max-w-xs">
                <div className="text-4xl font-extrabold text-[#E4C85D]">
                  {t.overview.statNumber}
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  {t.overview.statLabel}
                </div>
                <div className="mt-1 text-xs text-[#90959D]">
                  {t.overview.statSub}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES SHOWCASE */}
      <section className="bg-[#F5F6F8] py-14 sm:py-16 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
                <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
                {t.servicesShowcase.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
                {t.servicesShowcase.title}
              </h2>
              <p className="text-base text-[#646B75]">
                {t.servicesShowcase.subtitle}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#171B20] hover:text-[#b5972a] transition-colors shrink-0"
            >
              <span>{t.servicesShowcase.viewAll}</span>
              <ArrowRight
                className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {t.servicesShowcase.items.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <BrandedImage
                    src={service.image}
                    alt={service.title}
                    containerClassName="relative h-full w-full overflow-hidden"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-[#E4C85D] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-20" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold text-[#171B20] group-hover:text-[#171B20]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#646B75] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#171B20] group-hover:text-[#b5972a] transition-colors pt-2"
                  >
                    <span>{t.servicesShowcase.explore}</span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${dir === "rtl" ? "rotate-180 group-hover:-translate-x-1" : ""
                        }`}
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FLEET HIGHLIGHTS */}
      <section className="bg-[#171B20] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <BrandedImage
                src="/images/service-refrigerated.webp"
                alt="Temperature-controlled refrigerated fleet"
                containerClassName="relative col-span-2 overflow-hidden rounded-2xl border border-white/10"
                className="h-64 sm:h-72 w-full object-cover"
              />
              <BrandedImage
                src="/images/service-drycargo.webp"
                alt="Dry cargo transportation truck"
                containerClassName="relative overflow-hidden rounded-2xl border border-white/10"
                className="h-44 w-full object-cover"
              />
              <BrandedImage
                src="/images/service-heavy.webp"
                alt="Heavy-duty flatbed and boom trucks"
                containerClassName="relative overflow-hidden rounded-2xl border border-white/10"
                className="h-44 w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E4C85D]">
                <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
                {t.fleetHighlights.eyebrow}
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {t.fleetHighlights.title}
              </h2>

              <p className="text-base sm:text-lg text-[#90959D] leading-relaxed">
                {t.fleetHighlights.description}
              </p>

              <ul className="space-y-3 pt-1">
                {t.fleetHighlights.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#E4C85D] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-slate-200">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap gap-3.5">
                <Link
                  href="/services#fleet-specs"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E4C85D] px-6 py-3.5 text-sm font-bold text-[#171B20] transition-all hover:bg-[#ecd474]"
                >
                  <span>{t.fleetHighlights.cta}</span>
                  <ArrowRight
                    className={`h-4 w-4 ${dir === "rtl" ? "rotate-180" : ""}`}
                  />
                </Link>
                <a
                  href={getWhatsAppUrl(t.fleetHighlights.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#25D366] hover:border-[#25D366]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
              <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
              {t.whyChooseUs.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
              {t.whyChooseUs.title}
            </h2>
            <p className="text-base text-[#646B75]">{t.whyChooseUs.subtitle}</p>
          </div>

          {/* Mobile Sticky Stacking Cards */}
          <div className="sm:hidden space-y-4 pb-6">
            {t.whyChooseUs.items.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <div
                  key={item.title}
                  style={{
                    top: `${92 + idx * 12}px`,
                    zIndex: idx + 1,
                  }}
                  className="sticky rounded-2xl border border-slate-200 bg-white p-6 shadow-md"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#171B20] text-[#E4C85D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold text-[#90959D]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#171B20]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#646B75] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Desktop & Tablet Grid */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.whyChooseUs.items.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-[#F5F6F8]/60 p-6 transition-all duration-300 hover:bg-white hover:border-[#E4C85D] hover:shadow-lg"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#171B20] text-[#E4C85D] transition-transform group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#171B20]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#646B75] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR CLIENTS */}
      <section className="bg-[#F5F6F8] py-14 sm:py-16 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#171B20]">
              <span className="h-1.5 w-6 rounded-full bg-[#E4C85D]" />
              {t.clients.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171B20]">
              {t.clients.title}
            </h2>
            <p className="text-base text-[#646B75]">{t.clients.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {clientsList.map((client) => (
              <div
                key={client}
                dir="ltr"
                className="flex min-h-[68px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3.5 text-center shadow-xs transition-all hover:border-[#E4C85D] hover:shadow-md"
              >
                <Building2 className="h-4 w-4 text-[#E4C85D] shrink-0" />
                <span className="text-xs sm:text-sm font-bold tracking-wide text-[#171B20] leading-snug">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT CTA */}
      <ContactCtaBanner />
    </>
  );
}

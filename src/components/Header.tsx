"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";

export function Header() {
  const pathname = usePathname();
  const { lang, t, toggleLang, openQuoteModal } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/about", label: t.nav.about },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80"
          : "bg-white border-b border-slate-200/60"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="min-w-0 flex-1 md:flex-initial overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C85D] rounded-md"
          aria-label={t.nav.brandTitle}
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#171B20]"
                    : "text-[#646B75] hover:text-[#171B20]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#E4C85D] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <img
            src="/images/vision-2030.webp"
            alt="Saudi Vision 2030"
            className="hidden lg:block h-12 w-auto object-contain select-none"
          />

          <button
            type="button"
            onClick={toggleLang}
            dir="ltr"
            aria-label={
              lang === "en" ? "Switch to Arabic" : "Switch to English"
            }
            className="inline-flex items-center rounded-full border border-slate-200 bg-[#F5F6F8] p-0.5 text-xs font-bold cursor-pointer"
          >
            <span
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "en"
                  ? "bg-[#171B20] text-[#E4C85D]"
                  : "text-[#646B75] hover:text-[#171B20]"
              }`}
            >
              EN
            </span>
            <span
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "ar"
                  ? "bg-[#171B20] text-[#E4C85D]"
                  : "text-[#646B75] hover:text-[#171B20]"
              }`}
            >
              عربي
            </span>
          </button>

          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#171B20] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#242A32] hover:shadow-md cursor-pointer"
          >
            <span>{t.nav.getQuote}</span>
            <ArrowUpRight className="h-4 w-4 text-[#E4C85D]" />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <img
            src="/images/vision-2030.webp"
            alt="Saudi Vision 2030"
            className="h-7 w-auto shrink-0 object-contain select-none"
          />

          <button
            type="button"
            onClick={toggleLang}
            dir="ltr"
            aria-label={
              lang === "en" ? "Switch to Arabic" : "Switch to English"
            }
            className="inline-flex items-center rounded-full border border-slate-200 bg-[#F5F6F8] p-0.5 text-[10px] font-bold"
          >
            <span
              className={`rounded-full px-2 py-1 transition-colors ${
                lang === "en"
                  ? "bg-[#171B20] text-[#E4C85D]"
                  : "text-[#646B75]"
              }`}
            >
              EN
            </span>
            <span
              className={`rounded-full px-2 py-1 transition-colors ${
                lang === "ar"
                  ? "bg-[#171B20] text-[#E4C85D]"
                  : "text-[#646B75]"
              }`}
            >
              عربي
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#171B20] hover:bg-[#F5F6F8]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-slate-200 bg-white"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                      active
                        ? "bg-[#171B20] text-[#E4C85D]"
                        : "text-[#171B20] hover:bg-[#F5F6F8]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteModal();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E4C85D] px-5 py-3 text-sm font-bold text-[#171B20] transition-colors hover:bg-[#d8bb4d]"
                >
                  <span>{t.nav.getQuote}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

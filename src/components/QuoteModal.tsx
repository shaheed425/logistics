"use client";

import React, { useState } from "react";
import { X, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { getMailtoUrl, getWhatsAppUrl } from "@/config/site";

function QuoteModalBody() {
  const { t, quoteDefaults, closeQuoteModal } = useLanguage();
  const [name, setName] = useState("");
  const [service, setService] = useState<string>(
    quoteDefaults.service || t.quoteModal.services[0]
  );
  const [vehicle, setVehicle] = useState<string>(
    quoteDefaults.vehicle || t.quoteModal.vehicles[0]
  );
  const [route, setRoute] = useState("");

  const buildMessage = () => {
    const lines = [
      `Quote Request — Maealim Al-Mudun Logistics`,
      name ? `Name / Company: ${name}` : null,
      `Service: ${service}`,
      `Vehicle: ${vehicle}`,
      route ? `Route / Cargo Details: ${route}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(getWhatsAppUrl(buildMessage()), "_blank", "noopener,noreferrer");
    closeQuoteModal();
  };

  const handleEmail = () => {
    const subject = `Quotation Request: ${service}`;
    window.location.href = getMailtoUrl(subject, buildMessage());
    closeQuoteModal();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.2 }}
      className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="h-1 w-10 rounded-full bg-[#E4C85D] mb-3" />
          <h2
            id="quote-modal-title"
            className="text-xl font-bold text-[#171B20]"
          >
            {t.quoteModal.title}
          </h2>
          <p className="mt-1 text-sm text-[#646B75]">{t.quoteModal.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={closeQuoteModal}
          aria-label="Close modal"
          className="rounded-lg p-2 text-[#90959D] hover:bg-[#F5F6F8] hover:text-[#171B20] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleWhatsApp} className="mt-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#171B20] mb-1.5">
            {t.quoteModal.nameLabel}
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.quoteModal.namePlaceholder}
            className="w-full rounded-lg border border-slate-200 bg-[#F5F6F8] px-3.5 py-2.5 text-sm text-[#171B20] focus:border-[#E4C85D] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#171B20] mb-1.5">
              {t.quoteModal.serviceLabel}
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-[#F5F6F8] px-3 py-2.5 text-sm text-[#171B20] focus:border-[#E4C85D] focus:bg-white focus:outline-none"
            >
              {t.quoteModal.services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#171B20] mb-1.5">
              {t.quoteModal.vehicleLabel}
            </label>
            <select
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-[#F5F6F8] px-3 py-2.5 text-sm text-[#171B20] focus:border-[#E4C85D] focus:bg-white focus:outline-none"
            >
              {t.quoteModal.vehicles.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#171B20] mb-1.5">
            {t.quoteModal.routeLabel}
          </label>
          <textarea
            rows={3}
            value={route}
            onChange={(e) => setRoute(e.target.value)}
            placeholder={t.quoteModal.routePlaceholder}
            className="w-full rounded-lg border border-slate-200 bg-[#F5F6F8] px-3.5 py-2.5 text-sm text-[#171B20] focus:border-[#E4C85D] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#20bd5a] cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{t.quoteModal.sendWhatsApp}</span>
          </button>
          <button
            type="button"
            onClick={handleEmail}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#171B20] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#262c34] cursor-pointer"
          >
            <Mail className="h-4 w-4 text-[#E4C85D]" />
            <span>{t.quoteModal.sendEmail}</span>
          </button>
        </div>
      </form>
    </motion.div>
  );
}

export function QuoteModal() {
  const { quoteOpen, quoteDefaults, closeQuoteModal } = useLanguage();

  return (
    <AnimatePresence>
      {quoteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuoteModal}
            className="fixed inset-0 bg-[#171B20]/75 backdrop-blur-sm"
          />
          <QuoteModalBody
            key={`${quoteDefaults.service ?? ""}-${quoteDefaults.vehicle ?? ""}`}
          />
        </div>
      )}
    </AnimatePresence>
  );
}

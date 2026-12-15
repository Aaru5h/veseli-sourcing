"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, Check, Clock, ArrowUpRight } from "lucide-react";
import { ServiceItem } from "@/lib/i18n";
import { useLanguage } from "@/context/LanguageContext";

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectInquiry: (role: string, serviceTitle: string) => void;
}

export function ServiceModal({
  service,
  onClose,
  onSelectInquiry,
}: ServiceModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#2b3848] bg-[#131d2a] p-7 md:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 cursor-pointer border border-[#2b3848] p-2 text-[#9daabd] transition hover:border-[#b9c9dc] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="text-xs font-semibold tracking-[0.16em] text-[#b9c9dc]">
          {service.num}
        </div>
        <h3
          id="service-modal-title"
          className="mt-3 text-2xl font-bold tracking-tight text-[#f7f8f9] md:text-3xl"
        >
          {service.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-[#aebac8]">
          {service.description}
        </p>

        <div className="mt-7 grid gap-6 border-t border-[#2b3848] pt-6 md:grid-cols-2">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              {t.servicesSection.modalHighlights}
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#c7cfda]">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#b9c9dc]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              {t.servicesSection.modalDeliverables}
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#c7cfda]">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b9c9dc]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 border border-[#2b3848] bg-[#0c1520] px-4 py-3 text-xs text-[#c7cfda]">
          <Clock className="h-4 w-4 text-[#b9c9dc]" />
          <span className="font-semibold text-[#b9c9dc]">
            {t.servicesSection.modalTimeline}:
          </span>
          <span>{service.typicalTimeline}</span>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onSelectInquiry(service.defaultRole, service.num);
              onClose();
            }}
            className="inline-flex cursor-pointer items-center justify-center border border-[#b9c9dc] bg-[#b9c9dc] px-6 py-3.5 text-xs font-extrabold tracking-[0.09em] text-[#101720] transition hover:bg-[#dce6f1]"
          >
            {t.servicesSection.modalCta}
          </button>

          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-[#b9c9dc] hover:underline"
          >
            <span>{t.servicesSection.fullPage}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

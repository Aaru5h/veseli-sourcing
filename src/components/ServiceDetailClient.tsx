"use client";

import Link from "next/link";
import { Check, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export function ServiceDetailClient({ slug }: { slug: string }) {
  const { t } = useLanguage();

  const service =
    t.servicesSection.items.find((item) => item.slug === slug) ??
    t.servicesSection.items[0];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-7">
          <Link
            href="/#services"
            className="text-xs font-bold tracking-[0.1em] text-[#b9c9dc] hover:underline"
          >
            {t.servicesSection.backToAll}
          </Link>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] text-[#b9c9dc]">
                {service.num}
              </div>
              <h1 className="mt-4 text-[clamp(36px,4.5vw,56px)] font-bold leading-[1.08] tracking-[-0.045em]">
                {service.title}
              </h1>
              <p className="mt-5 text-base leading-[1.8] text-[#b8c4d2]">
                {service.description}
              </p>

              <div className="mt-8 flex items-center gap-2 border border-[#2b3848] bg-[#131d2a] px-4 py-3 text-xs text-[#c7cfda]">
                <Clock className="h-4 w-4 text-[#b9c9dc]" />
                <span className="font-semibold text-[#b9c9dc]">
                  {t.servicesSection.modalTimeline}:
                </span>
                <span>{service.typicalTimeline}</span>
              </div>

              <div className="mt-9 grid gap-8 border-t border-[#2b3848] pt-8 sm:grid-cols-2">
                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
                    {t.servicesSection.modalHighlights}
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-[#c7cfda]">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#b9c9dc]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
                    {t.servicesSection.modalDeliverables}
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-[#c7cfda]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b9c9dc]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <ContactForm
              preselectedRole={service.defaultRole}
              preselectedService={service.num}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

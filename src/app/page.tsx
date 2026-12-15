"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ServiceModal } from "@/components/ServiceModal";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { ServiceItem } from "@/lib/i18n";

export default function HomePage() {
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [preselectedRole, setPreselectedRole] = useState("");
  const [preselectedService, setPreselectedService] = useState("");

  const jumpToContact = (role = "", serviceNum = "") => {
    if (role) setPreselectedRole(role);
    if (serviceNum) setPreselectedService(serviceNum);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section
          id="home"
          className="relative flex min-h-[665px] items-center overflow-hidden bg-[radial-gradient(circle_at_80%_35%,#24364c_0,transparent_45%),linear-gradient(110deg,#0b111a_15%,#101b29_100%)] py-16"
        >
          <div className="hero-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-7">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#b9c9dc]">
              {t.hero.eyebrow}
            </div>
            <h1 className="my-6 max-w-[820px] text-[clamp(43px,6.6vw,84px)] font-bold leading-[1.02] tracking-[-0.06em] text-[#f7f8f9]">
              {t.hero.titleLine1}
              <br />
              <em className="not-italic text-[#b9c9dc]">{t.hero.titleAccent}</em>
            </h1>
            <p className="max-w-[560px] text-[17px] leading-[1.8] text-[#b8c4d2]">
              {t.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => jumpToContact("Buyer / Importer")}
                className="inline-flex cursor-pointer items-center justify-center border border-[#b9c9dc] bg-[#b9c9dc] px-6 py-4 text-xs font-extrabold tracking-[0.09em] text-[#101720] transition hover:bg-[#dce6f1]"
              >
                {t.hero.ctaPrimary}
              </button>
              <button
                type="button"
                onClick={() => jumpToContact("Manufacturer / Supplier")}
                className="inline-flex cursor-pointer items-center justify-center border border-[#68788b] bg-transparent px-6 py-4 text-xs font-extrabold tracking-[0.09em] text-[#f7f8f9] transition hover:border-[#b9c9dc]"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-9 gap-y-4 text-[11px] uppercase tracking-[0.14em] text-[#a7b3c1]">
              <span>
                <span className="mr-2.5 text-[#b9c9dc]">◆</span>
                {t.hero.foot1}
              </span>
              <span>
                <span className="mr-2.5 text-[#b9c9dc]">◆</span>
                {t.hero.foot2}
              </span>
              <span>
                <span className="mr-2.5 text-[#b9c9dc]">◆</span>
                {t.hero.foot3}
              </span>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 md:py-28">
          <div className="mx-auto max-w-[1200px] px-7">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#b9c9dc]">
              {t.about.eyebrow}
            </div>
            <h2 className="my-4 text-[clamp(33px,4vw,53px)] font-bold leading-[1.13] tracking-[-0.045em]">
              {t.about.titleLine1}
              <br />
              {t.about.titleLine2}
            </h2>
            <p className="max-w-[660px] leading-[1.8] text-[#9daabd]">
              {t.about.intro}
            </p>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="pb-24 md:pb-28">
          <div className="mx-auto max-w-[1200px] px-7">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#b9c9dc]">
              {t.servicesSection.eyebrow}
            </div>
            <h2 className="my-4 text-[clamp(33px,4vw,53px)] font-bold leading-[1.13] tracking-[-0.045em]">
              {t.servicesSection.titleLine1}
              <br />
              {t.servicesSection.titleLine2}
            </h2>

            <div className="mt-11 grid gap-5 md:grid-cols-2">
              {t.servicesSection.items.map((item, idx) => {
                const isLastOdd =
                  idx === t.servicesSection.items.length - 1 &&
                  t.servicesSection.items.length % 2 === 1;

                return (
                  <article
                    key={item.slug}
                    onClick={() => setSelectedService(item)}
                    className={`group flex cursor-pointer flex-col items-start border border-[#2b3848] bg-[#131d2a] p-8 transition hover:border-[#b9c9dc]/60 md:p-9 ${
                      isLastOdd ? "min-h-[240px] md:col-span-2" : "min-h-[310px]"
                    }`}
                  >
                    <div className="text-xs tracking-[0.16em] text-[#b9c9dc]">
                      {item.num}
                    </div>
                    <h3 className="mb-3 mt-9 text-2xl font-bold tracking-tight text-[#f7f8f9] md:text-[27px]">
                      {item.title}
                    </h3>
                    <p className="mb-6 text-sm leading-[1.8] text-[#aebac8]">
                      {item.description}
                    </p>
                    <div className="mt-auto flex w-full items-center justify-between gap-4 pt-2">
                      <span className="text-xs font-bold tracking-[0.1em] text-[#b9c9dc] transition group-hover:underline">
                        {item.cta}
                      </span>
                      <span className="border border-[#2b3848] px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-[#9daabd] transition group-hover:border-[#b9c9dc] group-hover:text-[#b9c9dc]">
                        {t.servicesSection.viewDetails}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Opportunities */}
        <section id="opportunities" className="pb-24 md:pb-28">
          <div className="mx-auto max-w-[1200px] px-7">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#b9c9dc]">
              {t.opportunities.eyebrow}
            </div>
            <h2 className="my-4 text-[clamp(33px,4vw,53px)] font-bold leading-[1.13] tracking-[-0.045em]">
              {t.opportunities.title}
            </h2>

            <div className="mt-11 grid gap-5 md:grid-cols-2">
              <article className="flex min-h-[310px] flex-col items-start border border-[#2b3848] bg-[#131d2a] p-8 md:p-9">
                <div className="text-xs tracking-[0.16em] text-[#b9c9dc]">
                  {t.opportunities.buyers.eyebrow}
                </div>
                <h3 className="mb-3 mt-9 text-2xl font-bold tracking-tight md:text-[27px]">
                  {t.opportunities.buyers.title}
                </h3>
                <p className="mb-8 text-sm leading-[1.8] text-[#aebac8]">
                  {t.opportunities.buyers.description}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    jumpToContact(t.opportunities.buyers.roleValue)
                  }
                  className="mt-auto inline-flex cursor-pointer items-center justify-center border border-[#b9c9dc] bg-[#b9c9dc] px-6 py-4 text-xs font-extrabold tracking-[0.09em] text-[#101720] transition hover:bg-[#dce6f1]"
                >
                  {t.opportunities.buyers.cta}
                </button>
              </article>

              <article className="flex min-h-[310px] flex-col items-start border border-[#2b3848] bg-[#131d2a] p-8 md:p-9">
                <div className="text-xs tracking-[0.16em] text-[#b9c9dc]">
                  {t.opportunities.partners.eyebrow}
                </div>
                <h3 className="mb-3 mt-9 text-2xl font-bold tracking-tight md:text-[27px]">
                  {t.opportunities.partners.title}
                </h3>
                <p className="mb-8 text-sm leading-[1.8] text-[#aebac8]">
                  {t.opportunities.partners.description}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    jumpToContact(t.opportunities.partners.roleValue)
                  }
                  className="mt-auto inline-flex cursor-pointer items-center justify-center border border-[#68788b] bg-transparent px-6 py-4 text-xs font-extrabold tracking-[0.09em] text-[#f7f8f9] transition hover:border-[#b9c9dc]"
                >
                  {t.opportunities.partners.cta}
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* Approach */}
        <section
          id="approach"
          className="bg-[#f0f1f1] py-24 text-[#101821] md:py-28"
        >
          <div className="mx-auto max-w-[1200px] px-7">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#526a83]">
              {t.approach.eyebrow}
            </div>
            <h2 className="my-4 text-[clamp(33px,4vw,53px)] font-bold leading-[1.13] tracking-[-0.045em]">
              {t.approach.title}
            </h2>
            <p className="max-w-[660px] leading-[1.8] text-[#64707b]">
              {t.approach.intro}
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.approach.steps.map((step) => (
                <div key={step.num} className="border-t-2 border-[#c3cbd1] pt-6">
                  <b className="text-[13px] text-[#526a83]">{step.num}</b>
                  <h3 className="mb-2.5 mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="text-sm leading-[1.7] text-[#67727e]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="border-y border-[#35485c] bg-[#1b2b3c] py-14">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-7 px-7 md:flex-row md:items-center">
            <div>
              <h2 className="mb-2.5 text-[30px] font-bold tracking-[-0.035em] md:text-[34px]">
                {t.band.title}
              </h2>
              <p className="leading-[1.7] text-[#b3bfcd]">
                {t.band.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => jumpToContact("Other Business Inquiry")}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center border border-[#b9c9dc] bg-[#b9c9dc] px-6 py-4 text-xs font-extrabold tracking-[0.09em] text-[#101720] transition hover:bg-[#dce6f1]"
            >
              {t.band.cta}
            </button>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 md:py-28">
          <div className="mx-auto grid max-w-[1200px] items-start gap-14 px-7 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#b9c9dc]">
                {t.contact.eyebrow}
              </div>
              <h2 className="my-4 text-[clamp(33px,4vw,53px)] font-bold leading-[1.13] tracking-[-0.045em]">
                {t.contact.title}
              </h2>
              <p className="leading-[1.8] text-[#aebac8]">
                {t.contact.description}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#8d9aab]">
                {t.contact.responsePromise}
              </p>

              <div className="mt-8 border-t border-[#2b3848] pt-6">
                <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#b9c9dc]">
                  {t.contact.directTitle}
                </div>
                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <div className="text-xs text-[#8d9aab]">
                      {t.contact.directEmailLabel}
                    </div>
                    <a
                      href="mailto:contact@veselisourcing.com"
                      className="mt-1 inline-block font-medium text-[#f7f8f9] hover:text-[#b9c9dc]"
                    >
                      contact@veselisourcing.com
                    </a>
                  </div>
                  <div>
                    <div className="text-xs text-[#8d9aab]">
                      {t.contact.directRegionLabel}
                    </div>
                    <div className="mt-1 font-medium text-[#f7f8f9]">
                      {t.contact.directRegionValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm
              preselectedRole={preselectedRole}
              preselectedService={preselectedService}
            />
          </div>
        </section>
      </main>

      <Footer />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectInquiry={(role, serviceNum) => jumpToContact(role, serviceNum)}
      />
    </div>
  );
}

"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function ImprintPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-[900px] flex-1 px-7 py-20">
        <Link
          href="/"
          className="text-xs font-bold tracking-[0.1em] text-[#b9c9dc] hover:underline"
        >
          {t.legal.backHome}
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight md:text-4xl">
          {t.legal.imprintTitle}
        </h1>
        <p className="mt-3 text-sm text-[#9daabd]">{t.legal.imprintSubtitle}</p>

        <div className="mt-10 space-y-6 border border-[#2b3848] bg-[#131d2a] p-8 text-sm leading-relaxed text-[#c7cfda]">
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              Company Information
            </h2>
            <p className="mt-2">
              Veseli Sourcing
              <br />
              [Street Address, Postal Code, City, Country]
            </p>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              Contact
            </h2>
            <p className="mt-2">
              Email: contact@veselisourcing.com
              <br />
              Phone: [Business Phone Number]
            </p>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              Registration &amp; Tax ID
            </h2>
            <p className="mt-2">
              Managing Director / Owner: [Full Name]
              <br />
              VAT ID (USt-IdNr.): [To be added upon registration]
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

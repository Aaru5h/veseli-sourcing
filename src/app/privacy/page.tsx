"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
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
          {t.legal.privacyTitle}
        </h1>
        <p className="mt-3 text-sm text-[#9daabd]">{t.legal.privacySubtitle}</p>

        <div className="mt-10 space-y-6 border border-[#2b3848] bg-[#131d2a] p-8 text-sm leading-relaxed text-[#c7cfda]">
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              1. Inquiry Data Processing
            </h2>
            <p className="mt-2">
              When you submit an inquiry via our contact form, we process your
              role, name/company, business email, optional phone/region, and
              message solely to evaluate and respond to your B2B sourcing or
              partnership request (Art. 6(1)(b) &amp; (f) GDPR).
            </p>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              2. Language Preference
            </h2>
            <p className="mt-2">
              Your selected interface language is stored locally in your browser
              (`localStorage`) so the site remains in your preferred language
              across visits. No advertising or tracking cookies are used.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              3. Your Rights
            </h2>
            <p className="mt-2">
              You have the right to request access, correction, or deletion of
              your stored inquiry data at any time by contacting{" "}
              <a
                href="mailto:contact@veselisourcing.com"
                className="text-[#b9c9dc] underline"
              >
                contact@veselisourcing.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

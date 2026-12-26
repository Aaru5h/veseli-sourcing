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
              1. Controller
            </h2>
            <p className="mt-2">
              Albin Veseli, Veseli Sourcing, Lischkestraße 7, 42119 Wuppertal,
              Germany. Email: contact@veselisourcing.com, phone: +49 178 3962399.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              2. Hosting
            </h2>
            <p className="mt-2">
              This website is hosted by Netlify, Inc. (USA). When you visit it,
              Netlify processes technical data such as your IP address and the time
              of the request to deliver and secure the site (Art. 6(1)(f) GDPR).
            </p>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              3. Inquiry Data Processing
            </h2>
            <p className="mt-2">
              When you submit an inquiry via our contact form, we process your
              role, name/company, business email, optional phone/region, and
              message solely to evaluate and respond to your B2B sourcing or
              partnership request (Art. 6(1)(b) &amp; (f) GDPR). Inquiries are
              processed on Netlify and delivered to us by email through Resend
              (USA). Our email is hosted by Zoho, and the mailboxes are stored in
              India. We keep inquiries only as long as needed to handle your
              request or as the law requires.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              4. Language Preference
            </h2>
            <p className="mt-2">
              Your selected interface language is stored locally in your browser
              (local storage) so the site remains in your preferred language
              across visits. No advertising or tracking cookies are used.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#b9c9dc]">
              5. Your Rights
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
              . You can also object to or restrict processing, and lodge a
              complaint with a data protection supervisory authority.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

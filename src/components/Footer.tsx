"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#2b3848] py-7 text-xs text-[#8190a1]">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-7 sm:flex-row sm:items-center">
        <span>{t.footer.copyright}</span>
        <div className="flex flex-wrap items-center gap-6">
          <span>{t.footer.tagline}</span>
          <Link href="/imprint" className="transition hover:text-[#b9c9dc]">
            {t.footer.imprint}
          </Link>
          <Link href="/privacy" className="transition hover:text-[#b9c9dc]">
            {t.footer.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}

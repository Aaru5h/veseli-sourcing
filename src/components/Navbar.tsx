"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe, Loader2, Menu, Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LANGUAGE_OPTIONS } from "@/lib/i18n";

export function Navbar() {
  const { locale, setLocale, t, isTranslating } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [langQuery, setLangQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLang = LANGUAGE_OPTIONS.find((l) => l.code === locale);
  const filteredLanguages = LANGUAGE_OPTIONS.filter((lang) => {
    const q = langQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      lang.name.toLowerCase().includes(q) ||
      lang.nativeName.toLowerCase().includes(q) ||
      lang.code.toLowerCase().includes(q)
    );
  });

  const handleSelectLang = (code: string) => {
    setLocale(code);
    setLangOpen(false);
    setLangQuery("");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b111a]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-6 px-7">
        <Link
          href="/#home"
          onClick={closeMobile}
          className="text-[21px] font-extrabold leading-[1.15] tracking-[0.22em] text-[#f7f8f9]"
        >
          VESELI
          <small className="mt-1 block text-[9px] tracking-[0.38em] text-[#b9c9dc]">
            SOURCING
          </small>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-[13px] text-[#c7cfda] md:flex">
          <Link href="/#about" className="transition hover:text-[#b9c9dc]">
            {t.nav.about}
          </Link>
          <Link href="/#services" className="transition hover:text-[#b9c9dc]">
            {t.nav.services}
          </Link>
          <Link href="/#approach" className="transition hover:text-[#b9c9dc]">
            {t.nav.approach}
          </Link>
          <Link href="/#contact" className="transition hover:text-[#b9c9dc]">
            {t.nav.contact}
          </Link>

          {/* Searchable Language Picker */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              className="flex cursor-pointer items-center gap-2 border border-[#2b3848] bg-[#131d2a] px-3 py-1.5 text-xs font-semibold text-[#c7cfda] transition hover:border-[#b9c9dc]"
              aria-expanded={langOpen}
              aria-label="Choose language"
            >
              {isTranslating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#b9c9dc]" />
              ) : (
                <Globe className="h-3.5 w-3.5 text-[#b9c9dc]" />
              )}
              <span>
                {isTranslating
                  ? t.nav.translating
                  : currentLang?.nativeName ?? locale.toUpperCase()}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#9daabd]" />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-64 border border-[#2b3848] bg-[#131d2a] p-2 shadow-2xl">
                <div className="relative mb-2">
                  <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#9daabd]" />
                  <input
                    type="text"
                    value={langQuery}
                    onChange={(e) => setLangQuery(e.target.value)}
                    placeholder={t.nav.searchLanguage}
                    autoFocus
                    className="w-full border border-[#2b3848] bg-[#0c1520] py-1.5 pl-8 pr-2.5 text-xs text-white placeholder-[#68788b] outline-none focus:border-[#b9c9dc]"
                  />
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {filteredLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleSelectLang(lang.code)}
                      className={`flex w-full cursor-pointer items-center justify-between px-2.5 py-2 text-left text-xs transition ${
                        locale === lang.code
                          ? "bg-[#b9c9dc] font-bold text-[#101720]"
                          : "text-[#c7cfda] hover:bg-[#1b293a]"
                      }`}
                    >
                      <span>{lang.nativeName}</span>
                      <span
                        className={
                          locale === lang.code
                            ? "text-[#101720]/70"
                            : "text-[#8d9aab]"
                        }
                      >
                        {lang.name}
                      </span>
                    </button>
                  ))}
                  {filteredLanguages.length === 0 && (
                    <div className="px-2.5 py-3 text-center text-xs text-[#8d9aab]">
                      No matching language
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#contact"
            className="inline-flex items-center justify-center border border-[#b9c9dc] bg-[#b9c9dc] px-5 py-3 text-[12px] font-extrabold tracking-[0.09em] text-[#101720] transition hover:bg-[#dce6f1]"
          >
            {t.nav.connect}
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex cursor-pointer items-center gap-1.5 border border-[#485769] px-2.5 py-2 text-[11px] font-bold tracking-wider text-[#b9c9dc]"
            aria-label="Open language selector"
          >
            {isTranslating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Globe className="h-3.5 w-3.5" />
            )}
            {locale.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t.nav.menuLabel}
            className="cursor-pointer border border-[#485769] p-2 text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#101a27] px-7 py-6 md:hidden">
          <nav className="flex flex-col gap-4 text-sm text-[#c7cfda]">
            <Link href="/#about" onClick={closeMobile} className="py-1 hover:text-[#b9c9dc]">
              {t.nav.about}
            </Link>
            <Link href="/#services" onClick={closeMobile} className="py-1 hover:text-[#b9c9dc]">
              {t.nav.services}
            </Link>
            <Link href="/#approach" onClick={closeMobile} className="py-1 hover:text-[#b9c9dc]">
              {t.nav.approach}
            </Link>
            <Link href="/#contact" onClick={closeMobile} className="py-1 hover:text-[#b9c9dc]">
              {t.nav.contact}
            </Link>

            <div className="border-t border-[#2b3848] pt-3">
              <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b9c9dc]">
                <Globe className="h-3.5 w-3.5" />
                <span>Language</span>
              </label>
              <select
                value={locale}
                onChange={(e) => {
                  setLocale(e.target.value);
                  closeMobile();
                }}
                className="w-full border border-[#3a4859] bg-[#0c1520] px-3 py-2.5 text-sm text-white outline-none"
              >
                {LANGUAGE_OPTIONS.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </div>

            <Link
              href="/#contact"
              onClick={closeMobile}
              className="mt-2 inline-flex items-center justify-center border border-[#b9c9dc] bg-[#b9c9dc] px-5 py-3.5 text-xs font-extrabold tracking-[0.09em] text-[#101720]"
            >
              {t.nav.connect}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SOURCE_CONTENT } from "@/lib/i18n";

interface ContactFormProps {
  preselectedRole?: string;
  preselectedService?: string;
}

export function ContactForm({
  preselectedRole = "",
  preselectedService = "",
}: ContactFormProps) {
  const { locale, t } = useLanguage();

  const [role, setRole] = useState(preselectedRole);
  const [service, setService] = useState(preselectedService);
  const [prevPreselectedRole, setPrevPreselectedRole] = useState(preselectedRole);
  const [prevPreselectedService, setPrevPreselectedService] = useState(preselectedService);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState("");

  if (preselectedRole !== prevPreselectedRole) {
    setPrevPreselectedRole(preselectedRole);
    if (preselectedRole) setRole(preselectedRole);
  }

  if (preselectedService !== prevPreselectedService) {
    setPrevPreselectedService(preselectedService);
    if (preselectedService) setService(preselectedService);
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          service,
          name,
          email,
          phone,
          region,
          message,
          locale,
          companyWebsite,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error || t.contact.form.errorGeneric);
        return;
      }

      setReferenceId(data.referenceId);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg(t.contact.form.errorGeneric);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setRegion("");
    setMessage("");
    setStatus("idle");
    setErrorMsg("");
    setReferenceId("");
  };

  if (status === "success") {
    return (
      <div className="border border-[#2b3848] bg-[#131d2a] p-8">
        <div className="flex items-center gap-3 text-[#b9c9dc]">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="text-xl font-bold text-[#f7f8f9]">
            {t.contact.form.successTitle}
          </h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#aebac8]">
          {t.contact.form.successBody}
        </p>
        <div className="mt-5 border border-[#2b3848] bg-[#0c1520] px-4 py-3 text-xs">
          <span className="text-[#9daabd]">{t.contact.form.referenceLabel}: </span>
          <span className="font-mono font-bold text-[#b9c9dc]">{referenceId}</span>
        </div>
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 w-full cursor-pointer border border-[#68788b] bg-transparent px-6 py-3.5 text-xs font-extrabold tracking-[0.09em] text-[#f7f8f9] transition hover:border-[#b9c9dc]"
        >
          {t.contact.form.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#2b3848] bg-[#131d2a] p-8"
    >
      {/* Honeypot field hidden from users */}
      <input
        type="text"
        name="companyWebsite"
        value={companyWebsite}
        onChange={(e) => setCompanyWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="role"
            className="mb-2 block text-xs font-medium text-[#c5cfda]"
          >
            {t.contact.form.roleLabel}
          </label>
          <select
            id="role"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border border-[#3a4859] bg-[#0c1520] px-3.5 py-3 text-sm text-white outline-none transition focus:border-[#b9c9dc]"
          >
            <option value="">{t.contact.form.rolePlaceholder}</option>
            {t.contact.form.roles.map((label, idx) => (
              <option
                key={SOURCE_CONTENT.contact.form.roles[idx] ?? label}
                value={SOURCE_CONTENT.contact.form.roles[idx] ?? label}
              >
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-2 block text-xs font-medium text-[#c5cfda]"
          >
            {t.contact.form.serviceLabel}
          </label>
          <select
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full border border-[#3a4859] bg-[#0c1520] px-3.5 py-3 text-sm text-white outline-none transition focus:border-[#b9c9dc]"
          >
            <option value="">{t.contact.form.serviceAny}</option>
            {t.servicesSection.items.map((item) => (
              <option key={item.slug} value={item.num}>
                {item.num}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-xs font-medium text-[#c5cfda]"
          >
            {t.contact.form.nameLabel}
          </label>
          <input
            id="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contact.form.namePlaceholder}
            className="w-full border border-[#3a4859] bg-[#0c1520] px-3.5 py-3 text-sm text-white placeholder-[#68788b] outline-none transition focus:border-[#b9c9dc]"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-medium text-[#c5cfda]"
          >
            {t.contact.form.emailLabel}
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.contact.form.emailPlaceholder}
            className="w-full border border-[#3a4859] bg-[#0c1520] px-3.5 py-3 text-sm text-white placeholder-[#68788b] outline-none transition focus:border-[#b9c9dc]"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-xs font-medium text-[#c5cfda]"
          >
            {t.contact.form.phoneLabel}
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.contact.form.phonePlaceholder}
            className="w-full border border-[#3a4859] bg-[#0c1520] px-3.5 py-3 text-sm text-white placeholder-[#68788b] outline-none transition focus:border-[#b9c9dc]"
          />
        </div>

        <div>
          <label
            htmlFor="region"
            className="mb-2 block text-xs font-medium text-[#c5cfda]"
          >
            {t.contact.form.regionLabel}
          </label>
          <input
            id="region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            placeholder={t.contact.form.regionPlaceholder}
            className="w-full border border-[#3a4859] bg-[#0c1520] px-3.5 py-3 text-sm text-white placeholder-[#68788b] outline-none transition focus:border-[#b9c9dc]"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="msg"
          className="mb-2 block text-xs font-medium text-[#c5cfda]"
        >
          {t.contact.form.messageLabel}
        </label>
        <textarea
          id="msg"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.contact.form.messagePlaceholder}
          className="w-full resize-y border border-[#3a4859] bg-[#0c1520] px-3.5 py-3 text-sm text-white placeholder-[#68788b] outline-none transition focus:border-[#b9c9dc]"
        />
      </div>

      {status === "error" && (
        <p className="mt-3 text-xs font-medium text-red-400">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#b9c9dc] bg-[#b9c9dc] px-6 py-4 text-xs font-extrabold tracking-[0.09em] text-[#101720] transition hover:bg-[#dce6f1] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === "submitting" ? t.contact.form.submitting : t.contact.form.submit}
      </button>
    </form>
  );
}

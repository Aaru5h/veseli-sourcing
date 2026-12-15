import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "Veseli Sourcing — Whatever your business needs. We find a way.",
  description:
    "International B2B Sourcing & Partnerships. From products and manufacturers to specialized contractors and new markets, we connect your business with the right partners.",
  openGraph: {
    title: "Veseli Sourcing — International B2B Sourcing & Partnerships",
    description:
      "Whatever your business needs. We find a way. Products, manufacturing, construction partnerships, and international trade.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0b111a] text-[#f7f8f9]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

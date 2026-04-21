import type { Metadata } from "next";
import "./globals.css";
import { getLocale } from "@/lib/locale";
import { LocaleProvider } from "@/components/LocaleProvider";

export const metadata: Metadata = {
  title: "Eleviq — Smart Systems. Real Impact.",
  description:
    "The Eleviq client platform. Premium AI agents that help SMEs make sharper business decisions, package stronger offers, and build authority that converts.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body className="min-h-screen bg-ink-950 text-ink-100 antialiased">
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}

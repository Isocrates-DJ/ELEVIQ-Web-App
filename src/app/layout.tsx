import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eleviq — Smart Systems. Real Impact.",
  description:
    "The Eleviq client platform. Premium AI agents that help SMEs make sharper business decisions, package stronger offers, and build authority that converts.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink-950 text-ink-100 antialiased">{children}</body>
    </html>
  );
}

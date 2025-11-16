import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "../globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "ASH ZONE — Brutalist marketing agency",
  description:
    "Strategy, industrial design, and culture teams working together to ship unforgettable launches.",
  openGraph: {
    title: "ASH ZONE — Brutalist marketing agency",
    description:
      "Strategy, industrial design, and culture teams working together to ship unforgettable launches.",
    url: "https://ash-zone.example",
    siteName: "ASH ZONE",
  },
  twitter: {
    card: "summary_large_image",
    title: "ASH ZONE — Brutalist marketing agency",
    description:
      "Strategy, industrial design, and culture teams working together to ship unforgettable launches.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} bg-charcoal text-accent antialiased`}
      >
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.07),_transparent_55%)]">
          <SiteHeader />
          <main className="mx-auto max-w-6xl">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

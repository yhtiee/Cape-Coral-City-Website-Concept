import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { Providers } from "@/app/providers";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const condensed = localFont({ src: "./fonts/sofia-sans-extra-condensed-latin-wght-normal.woff2", variable: "--font-condensed", weight: "1 1000", adjustFontFallback: false });
const condensedExt = localFont({ src: "./fonts/sofia-sans-extra-condensed-latin-ext-wght-normal.woff2", variable: "--font-condensed-ext", weight: "1 1000", preload: false, adjustFontFallback: false });
const text = localFont({ src: "./fonts/sofia-sans-latin-wght-normal.woff2", variable: "--font-text", weight: "1 1000" });
const textExt = localFont({ src: "./fonts/sofia-sans-latin-ext-wght-normal.woff2", variable: "--font-text-ext", weight: "1 1000", preload: false, adjustFontFallback: false });

const host = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
const description = "A website concept for Cape Coral City FC. You can see the Cape from space. Now come and see its soccer club.";

export const metadata: Metadata = {
  metadataBase: new URL(host),
  title: { default: "Cape Coral City FC, website concept", template: "%s, Cape Coral City FC concept" },
  description,
  // This is a private pitch that uses the club's name and badge. Keep it out of search.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: { title: "You can see the Cape from space.", description, siteName: "Cape Coral City FC, website concept", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#31556c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${condensed.variable} ${condensedExt.variable} ${text.variable} ${textExt.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-ivory">Skip to the page</a>
        <Providers>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}

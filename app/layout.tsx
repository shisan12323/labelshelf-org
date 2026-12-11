import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { Fraunces, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { GoogleTranslateDomGuard } from "@/components/GoogleTranslateDomGuard";
import { ConversionAttributionClient } from "@/components/ConversionAttributionClient";
import { LiveSupportWidget } from "@/components/LiveSupportWidget";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const lsDisplay = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-ls-display",
  display: "swap",
});

const lsSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-ls-sans",
  display: "swap",
});

const lsMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ls-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://labelshelf.org"),
  title: {
    default: "LabelShelf — Compliance Nutrition, Candle, Cosmetics & Care Label Maker",
    template: "%s | LabelShelf",
  },
  description:
    "Calculate official USDA, BLS 4.0 & MEXT nutrition facts, auto-bold US/EU/Japan allergens, design ASTM/CLP candle, INCI soap & ISO garment care labels, and print 300 DPI Avery or A-One sheets.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    siteName: "LabelShelf",
    url: "https://labelshelf.org",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "LabelShelf Compliance Label Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/home.png"],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const lang = h.get("x-site-locale") || "en";
  const rawGaId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim();
  const rawAdsId = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "").trim();
  const gaId = /^(G|AW)-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : "";
  const adsId = /^AW-[0-9]+$/i.test(rawAdsId) ? rawAdsId : "";
  const primaryTagId = gaId || adsId;

  return (
    <html lang={lang} className={`${lsDisplay.variable} ${lsSans.variable} ${lsMono.variable}`}>
      <body>
        {primaryTagId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`} strategy="afterInteractive" />
            <Script id="ls-gtag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${gaId ? `gtag('config','${gaId}');` : ""}${adsId ? `gtag('config','${adsId}');` : ""}`}</Script>
          </>
        ) : null}
        <GoogleTranslateDomGuard />
        <SiteHeader />
        <ConversionAttributionClient />
        <main style={{ flex: 1 }}>{children}</main>
        <SiteFooter />
        <LiveSupportWidget />
      </body>
    </html>
  );
}

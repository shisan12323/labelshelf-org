import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { Fraunces, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { GoogleTranslateDomGuard } from "@/components/GoogleTranslateDomGuard";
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
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";

  return (
    <html lang={lang} className={`${lsDisplay.variable} ${lsSans.variable} ${lsMono.variable}`}>
      <body>
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ls-ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}</Script>
          </>
        ) : null}
        <GoogleTranslateDomGuard />
        <SiteHeader />
        <main style={{ flex: 1 }}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

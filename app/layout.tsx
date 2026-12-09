import type { Metadata } from "next";
import "./globals.css";
import { GoogleTranslateDomGuard } from "@/components/GoogleTranslateDomGuard";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://labelshelf.org"),
  title: {
    default: "LabelShelf — Compliance Nutrition, Candle, Cosmetics & Care Label Maker",
    template: "%s | LabelShelf",
  },
  description:
    "Calculate official USDA, BLS 4.0 & MEXT nutrition facts, auto-bold US/EU/Japan allergens, design ASTM/CLP candle, INCI soap & ISO garment care labels, and print 300 DPI Avery or A-One sheets.",
  icons: {
    icon: "/icon.svg",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <GoogleTranslateDomGuard />
        <SiteHeader />
        <main style={{ flex: 1 }}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

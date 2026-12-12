import type { Metadata } from "next";
import { PricingClient } from "@/components/PricingClient";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { CREDIT_PACKS } from "@/lib/credit-packs";

export const metadata: Metadata = {
  title: "One-Time Credit Packs & Print Sheet Pricing",
  description:
    "Simple one-time credit packs starting at $19 that never expire. Unlock clean unwatermarked 300 DPI Avery & A-One sticker sheet PDFs, vector SVGs, and cloud recipe backups on LabelShelf.",
  alternates: { canonical: "https://labelshelf.org/pricing" },
  openGraph: {
    title: "LabelShelf Pricing — One-Time Credit Packs",
    description: "One-time 300 DPI compliance label export packs starting at $19. 7-day money-back guarantee. No recurring subscriptions.",
    url: "https://labelshelf.org/pricing",
    images: [{ url: "/og/pricing.png", width: 1200, height: 630, alt: "LabelShelf One-Time Credit Packs" }],
  },
};

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "One-Time Credit Packs & Print Sheet Pricing | LabelShelf",
        url: "https://labelshelf.org/pricing",
        mainEntity: {
          "@type": "OfferCatalog",
          name: "LabelShelf Credit Packs",
          itemListElement: CREDIT_PACKS.map((p) => ({
            "@type": "Offer",
            name: `${p.name} (${p.credits} Credits)`,
            price: String(p.priceUsd),
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: "https://labelshelf.org/pricing",
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LabelShelf", item: "https://labelshelf.org" },
          { "@type": "ListItem", position: 2, name: "Pricing", item: "https://labelshelf.org/pricing" },
        ],
      },
    ],
  };

  return (
    <div className="ls-container" style={{ paddingBottom: 48 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ls-hero">
        <span className="ls-badge">One-Time Buyout · Zero Subscriptions · 7-Day Money-Back Guarantee</span>
        <h1 className="ls-h1">One-Time Credit Packs for Small-Batch Makers</h1>
        <p className="ls-subtitle">
          Nutrition calculations, allergen checks, and watermarked draft proofs are 100% free. Spend 1 credit whenever
          you need an unwatermarked 300 DPI multi-up Avery/A-One PDF sheet or clean vector SVG.
        </p>
      </section>

      <div style={{ margin: "20px 0 32px" }}>
        <PricingClient />
      </div>

      <SaasConversionShowcase />

      <section className="ls-section">
        <div className="ls-card-grid ls-card-grid-2" style={{ alignItems: "center" }}>
          <figure className="ls-og-figure">
            <img
              src="/og/pricing.png"
              alt="LabelShelf Maker ($19), Kitchen ($39), and Brand ($89) one-time credit packs for 300 DPI label printing"
              width={1200}
              height={630}
            />
            <figcaption className="ls-og-caption">
              Pay once per batch season — credits never expire and carry a 7-day 100% money-back guarantee.
            </figcaption>
          </figure>
          <div className="ls-card">
            <h2 className="ls-h3">What 1 Credit Unlocks</h2>
            <ul style={{ paddingLeft: 18, margin: "8px 0 0", display: "flex", flexDirection: "column", gap: 8, fontSize: 15 }}>
              <li>Unwatermarked 300 DPI single label or full multi-up PDF sheet (Avery 5160, 5163, 5164, L7160, A-One 28912).</li>
              <li>Scalable vector SVG ready for roll-label print houses and waterproof vinyl stock.</li>
              <li>Full commercial packaging license across US, EU, UK, Canada, and Japan retail shelves.</li>
              <li>Instant guest checkout or registered studio account sync.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

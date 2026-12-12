import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service governing use of LabelShelf (labelshelf.org) compliance label tools and credit packs.",
  alternates: { canonical: "https://labelshelf.org/terms" },
  openGraph: {
    title: "Terms of Service | LabelShelf",
    description: "Commercial print license and one-time credit pack terms for LabelShelf.",
    url: "https://labelshelf.org/terms",
    images: [{ url: "/og/terms.png", width: 1200, height: 630, alt: "LabelShelf Terms of Service" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/terms.png"] },
};

export default function TermsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: "Terms of Service | LabelShelf", url: "https://labelshelf.org/terms" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LabelShelf", item: "https://labelshelf.org" },
          { "@type": "ListItem", position: 2, name: "Terms of Service", item: "https://labelshelf.org/terms" },
        ],
      },
    ],
  };

  return (
    <div className="ls-container" style={{ paddingBottom: 56, maxWidth: 840 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ls-hero">
        <span className="ls-badge">Legal</span>
        <h1 className="ls-h1">Terms of Service</h1>
        <p className="ls-subtitle">Effective Date: December 9, 2026 · Operator: LabelShelf (labelshelf.org)</p>
      </section>
      <div className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
        <h2 className="ls-h3">1. Scope of Service</h2>
        <p>LabelShelf provides web-based nutrition calculation, allergen formatting, and product label sheet imposition tools for commercial and personal small-batch makers.</p>
        <h2 className="ls-h3">2. Regulatory Verification Responsibility</h2>
        <p>While LabelShelf incorporates official open nutrition databases (USDA FoodData Central, German BLS 4.0, and Japan MEXT) and standard formatting frameworks (FDA, EU LMIV, Japan Food Labeling Act, ASTM F2417, CLP, INCI, ISO 3758), you are solely responsible for verifying all final printed packaging claims, laboratory tolerances, and local regulatory compliance prior to retail sale.</p>
        <h2 className="ls-h3">3. One-Time Credit Packs &amp; Commercial License</h2>
        <p>Purchased credits do not expire and grant you a full commercial license to print and distribute physical packaging labels generated with LabelShelf.</p>
        <h2 className="ls-h3">4. Contact</h2>
        <p>Questions about these terms may be sent to <a href="mailto:support@labelshelf.org" style={{ color: "var(--ls-accent)", fontWeight: 700 }}>support@labelshelf.org</a>.</p>
      </div>
    </div>
  );
}

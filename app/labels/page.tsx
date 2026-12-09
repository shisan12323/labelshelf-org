import type { Metadata } from "next";
import Link from "next/link";
import { LABEL_PRESETS } from "@/lib/label-presets";

export const metadata: Metadata = {
  title: "All Compliance Nutrition, Candle, Cosmetics & Care Label Templates",
  description:
    "Browse every LabelShelf compliance label template: FDA 2020 Nutrition Facts, EU LMIV 1169/2011, German BLS 4.0, Japan Food Labeling Act, ASTM/CLP candles, cosmetics INCI, and ISO garment care.",
  alternates: { canonical: "/labels" },
};

export default function LabelsCatalogPage() {
  const categories = Array.from(new Set(LABEL_PRESETS.map((p) => p.category)));
  const catNames: Record<string, string> = {
    food: "Food & Nutrition Facts Labels",
    candle: "Candle Warning & CLP Safety Labels",
    cosmetics: "Cosmetics & Handmade Soap INCI Labels",
    care: "Apparel & Garment Care Wash Labels",
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "LabelShelf Compliance Label Directory",
    url: "https://labelshelf.org/labels",
    numberOfItems: LABEL_PRESETS.length,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="ls-hero-band">
        <div className="ls-container">
          <section className="ls-hero">
            <nav style={{ fontSize: 13, color: "var(--ls-ink-muted)", marginBottom: 12 }}>
              <Link href="/">Home</Link> / <span>Label Catalog</span>
            </nav>
            <h1 className="ls-h1">Compliance Label Template Directory</h1>
            <p className="ls-subtitle">
              Choose a statutory packaging format below to open LabelShelf with official nutrition databases, allergen rules, and 300 DPI Avery or A-One print sheets pre-selected.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
              {categories.map((cat) => (
                <a
                  key={cat}
                  href={`#cat-${cat}`}
                  className="ls-btn ls-btn-outline ls-btn-sm"
                >
                  {catNames[cat] || cat}
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="ls-container">
        <section className="ls-section" style={{ borderTop: "none", display: "grid", gap: 44 }}>
          {categories.map((cat) => {
            const items = LABEL_PRESETS.filter((p) => p.category === cat);
            return (
              <div key={cat} id={`cat-${cat}`}>
                <span className="ls-eyebrow-label">{cat.toUpperCase()}</span>
                <h2 className="ls-h2">{catNames[cat] || cat}</h2>
                <div className="ls-card-grid ls-card-grid-4" style={{ marginTop: 16 }}>
                  {items.map((preset) => (
                    <Link key={preset.slug} href={`/labels/${preset.slug}`} className="ls-card ls-card-link">
                      <span className="ls-badge" style={{ alignSelf: "flex-start" }}>{preset.badgeText}</span>
                      <strong style={{ fontSize: 15.5, lineHeight: 1.3 }}>{preset.h1}</strong>
                      <span style={{ fontSize: 13, color: "var(--ls-ink-muted)" }}>{preset.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </>
  );
}

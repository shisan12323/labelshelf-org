import type { Metadata } from "next";
import Link from "next/link";
import { NUTRITION_DATABASE } from "@/lib/nutrition-db";

export const metadata: Metadata = {
  title: { absolute: "About LabelShelf & Open Nutrition Data Sources" },
  description:
    "Learn how LabelShelf calculates compliance food nutrition labels from USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT food composition tables.",
  alternates: { canonical: "https://labelshelf.org/about" },
  openGraph: {
    title: "About LabelShelf — Official Nutrition & Compliance Standards",
    description: "Built on USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT food composition databases.",
    url: "https://labelshelf.org/about",
    images: [{ url: "/og/about.png", width: 1200, height: 630, alt: "About LabelShelf Nutrition Data Sources" }],
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About LabelShelf & Open Nutrition Data Sources",
    url: "https://labelshelf.org/about",
  };
  return (
    <div className="ls-container" style={{ paddingBottom: 48 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ls-hero">
        <span className="ls-badge">Open-Source Nutrition References</span>
        <h1 className="ls-h1">About LabelShelf &amp; Our Data Methodology</h1>
        <p className="ls-subtitle">
          LabelShelf (labelshelf.org) is a browser-native compliance label studio crafted for small-batch food
          producers, micro-bakeries, candle studios, soap ateliers, and independent apparel makers.
        </p>
      </section>

      <div className="ls-card-grid ls-card-grid-2" style={{ margin: "20px 0 32px", alignItems: "center" }}>
        <figure className="ls-og-figure">
          <img
            src="/og/about.png"
            alt="LabelShelf open nutrition reference databases: USDA FoodData Central, German BLS 4.0, and Japan MEXT"
            width={1200}
            height={630}
          />
          <figcaption className="ls-og-caption">
            {NUTRITION_DATABASE.length} curated official ingredients spanning grains, dairy, oils, nuts, fruits, proteins, and spices.
          </figcaption>
        </figure>

        <div className="ls-card">
          <h2 className="ls-h3">Verified Public Reference Databases</h2>
          <ul style={{ paddingLeft: 18, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 10, fontSize: 15 }}>
            <li>
              <strong>USDA FoodData Central (Public Domain)</strong>: Standard Reference &amp; Foundation Foods
              supporting US FDA 2020 Nutrition Facts and % Daily Value calculations.
            </li>
            <li>
              <strong>German BLS 4.0 (CC BY 4.0)</strong>: Bundeslebensmittelschlüssel nutrition composition
              tables supporting EU Regulation 1169/2011 (LMIV) Big-7 tables and salt conversions.
            </li>
            <li>
              <strong>Japan MEXT Food Composition Database</strong>: Ministry of Education, Culture, Sports,
              Science and Technology standard food tables supporting Japan 食品表示法 nutrition boxes.
            </li>
          </ul>
        </div>
      </div>

      <section className="ls-section">
        <div className="ls-card-grid ls-card-grid-3">
          <div className="ls-card">
            <h2 className="ls-h3">Regulatory Formatting Scope</h2>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)" }}>
              Covers US FDA 21 CFR 101.9, EU 1169/2011 LMIV, Japan Food Labeling Act, UK FSA Traffic Light &amp;
              Natasha&apos;s Law, Canada CFIA bilingual panels, ASTM F2417, EU CLP 1272/2008, EU 1223/2009 INCI,
              and ISO 3758 textile care symbols.
            </p>
          </div>
          <div className="ls-card">
            <h2 className="ls-h3">Exact 300 DPI Sheet Imposition</h2>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)" }}>
              PDF sheets are generated client-side in exact PostScript points for Avery 5160, 5163, 5164, Avery
              L7160 A4, and Japan A-One 28912 A4—eliminating margin drift on home laser and inkjet printers.
            </p>
          </div>
          <div className="ls-card">
            <h2 className="ls-h3">Responsible Compliance Notice</h2>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)" }}>
              LabelShelf provides calculation and layout tools based on official open databases. Producers remain
              responsible for verifying final packaging claims against local regulatory authorities and supplier
              safety data sheets.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <Link href="/#studio" className="ls-btn ls-btn-primary">
            Open the Label Studio
          </Link>
        </div>
      </section>
    </div>
  );
}

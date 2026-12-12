import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CREDIT_PACKS } from "@/lib/credit-packs";
import { I18N_DICT, type Locale } from "@/lib/i18n";
import { LABEL_PRESETS } from "@/lib/label-presets";
import { SHEET_TEMPLATES } from "@/lib/pdf-sheet";
import { LabelStudio } from "./LabelStudio";
import { SaasConversionShowcase } from "./SaasConversionShowcase";

const FEATURED_SLUGS = [
  "fda-nutrition-facts-label-maker",
  "eu-lmiv-nutrition-table-generator",
  "german-naehrwerttabelle-bls-rechner",
  "japan-shokuhin-hyoji-label-maker",
  "candle-warning-label-astm-maker",
  "eu-clp-candle-hazard-label",
  "cosmetics-inci-label-generator",
  "garment-care-wash-label-iso",
];

const HOME_FAQS = [
  {
    q: "Which official nutrition databases power LabelShelf's calculations?",
    a: "LabelShelf builds on verified public food composition datasets—US USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT Standard Tables—so per-100g and per-serving macros are calculated accurately.",
  },
  {
    q: "Does LabelShelf automatically bold mandatory food allergens for US, EU, and Japan?",
    a: "Yes. As you add recipe ingredients, LabelShelf sorts the ingredient statement in descending order by weight and automatically highlights US FDA Top 9, EU LMIV 14, or Japan 28 statutory allergens.",
  },
  {
    q: "Can I make non-food labels like ASTM/CLP candle warnings, soap INCI, or clothing care tags?",
    a: "Yes. One unified studio covers Food Nutrition Facts, ASTM F2417 / EU CLP candle warning labels, EU/US cosmetics & handmade soap INCI labels, and ISO 3758 garment wash care labels.",
  },
  {
    q: "Are the exported 300 DPI PDFs aligned for real Avery and A-One sticker sheets?",
    a: "Yes. Choose US Letter Avery 5160/5163, EU A4 Avery L7160, Japan A4 A-One 28912, or single die-cut print proofs—imposed with exact millimeter margins at 300 DPI.",
  },
  {
    q: "How does AI Smart Mode convert kitchen recipes into compliance labels?",
    a: "Paste natural recipe quantities (cups, tablespoons, large eggs, mL), and AI Smart Mode converts them to exact grams, matches official nutrient records, bolds allergens, and checks FDA/EU claim thresholds.",
  },
  {
    q: "Do I need a subscription to export clean print-ready labels?",
    a: "No. Preview watermarked labels and print draft proofs 100% free, or unlock clean 300 DPI single and Avery/A-One print sheets using permanent one-time credit packs starting at $19 (7-day money-back guarantee).",
  },
];

export function HomeLandingView({ locale = "en" }: { locale?: Locale }) {
  const dict = I18N_DICT[locale] || I18N_DICT.en;
  const featured = FEATURED_SLUGS.map((slug) => LABEL_PRESETS.find((p) => p.slug === slug)).filter(
    (p): p is (typeof LABEL_PRESETS)[number] => Boolean(p)
  );

  const isEuLocale =
    locale === "de" ||
    locale === "fr" ||
    locale === "es" ||
    locale === "pt" ||
    locale === "pl" ||
    locale === "nl" ||
    locale === "it" ||
    locale === "sv" ||
    locale === "nb" ||
    locale === "da" ||
    locale === "fi";

  const initialJurisdiction = isEuLocale ? "eu" : locale === "ja" ? "jp" : "fda";

  const initialSheet = locale === "ja" ? "aone-28912" : isEuLocale ? "avery-l7160" : "avery-5163";

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "LabelShelf Compliance Nutrition & Product Label Studio",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: locale === "en" ? "https://labelshelf.org/" : `https://labelshelf.org/${locale}`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />

      {/* Above the Fold: Compact SaaS Hero + Regulatory Ecosystem Bar + Live Studio */}
      <div className="ls-hero-band">
        <div className="ls-container">
          <section className="ls-hero beh-hero-tight" style={{ textAlign: "center" }}>
            <div className="beh-hero-pill">
              <span>⚡ 300 DPI Press-Ready Engine · Free Watermarked Proof · One-Time Buyout From $19 (Skip $59/mo Suites)</span>
            </div>
            <h1 className="ls-h1" style={{ margin: "0 auto 8px" }}>
              {locale === "en" ? "Compliance Nutrition & Product Labels" : dict.heroH1}
            </h1>
            <p className="ls-subtitle" style={{ margin: "0 auto 12px" }}>
              {locale === "en"
                ? "Auto-calculate US FDA, EU LMIV & Japan nutrition facts, FBA FNSKU & CLP stickers — print on Avery & A-One sheets in 60 seconds."
                : dict.heroSubtitle}
            </p>
            <div className="beh-eco-strip" aria-label="Supported label standards and print sheets">
              <span>US FDA 21 CFR 101</span>
              <span>USDA FDC · BLS 4.0</span>
              <span>EU LMIV 1169/2011</span>
              <span>Amazon FBA FNSKU</span>
              <span>Avery 5160 / L7160</span>
              <span>7-Day 100% Guarantee</span>
            </div>
          </section>

          <LabelStudio
            initialCategory="food"
            initialJurisdiction={initialJurisdiction}
            initialSheetTemplate={initialSheet}
            presetSlug={`home-${locale}`}
            locale={locale}
          />
        </div>
      </div>

      <div className="ls-container">
        <SaasConversionShowcase locale={locale} />

        {/* H2 #1: Curated Flagship Label Templates (Scalable Hub-and-Spoke) */}
        <section id="presets" className="ls-section" style={{ borderTop: "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 22 }}>
            <div>
              <span className="ls-eyebrow-label">Flagship Standards</span>
              <h2 className="ls-h2" style={{ marginBottom: 6 }}>Popular Compliance Nutrition &amp; Packaging Label Makers</h2>
              <p style={{ margin: 0, color: "var(--ls-ink-muted)", maxWidth: 640 }}>
                Launch jurisdiction-specific food, candle, cosmetics, and garment presets—or browse our complete expanding label catalog.
              </p>
            </div>
            <Link href="/labels" className="ls-btn ls-btn-outline">
              <span>Browse All Label Templates</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="ls-card-grid ls-card-grid-4">
            {featured.map((preset) => (
              <Link key={preset.slug} href={`/labels/${preset.slug}`} className="ls-card ls-card-link">
                <span className="ls-badge" style={{ alignSelf: "flex-start" }}>{preset.badgeText}</span>
                <strong style={{ fontSize: 15.5, lineHeight: 1.3 }}>{preset.h1}</strong>
              </Link>
            ))}
          </div>
        </section>

        {/* H2 #2: Official Food Databases & Regulatory Architecture */}
        <section className="ls-section">
          <div className="ls-card-grid ls-card-grid-2" style={{ alignItems: "center", gap: 36 }}>
            <div>
              <span className="ls-eyebrow-label">Regulatory Architecture</span>
              <h2 className="ls-h2">{dict.sectionStandardsH2}</h2>
              <p style={{ color: "var(--ls-ink-muted)", fontSize: 15.5, marginBottom: 18 }}>
                {dict.sectionStandardsBody}
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link href="/pricing" className="ls-btn ls-btn-primary">
                  {dict.ctaPricing}
                </Link>
                <Link href="/about" className="ls-btn ls-btn-outline">
                  {dict.navAbout}
                </Link>
              </div>
            </div>

            <figure className="ls-og-figure">
              <img
                src={locale === "en" ? "/og/home.png" : `/og/locale-${locale}.png`}
                alt="LabelShelf multi-jurisdiction compliance nutrition, candle, cosmetics INCI, and garment care studio"
                width={1200}
                height={630}
              />
              <figcaption className="ls-og-caption">
                Unified print engine: FDA 2020 · EU LMIV 1169/2011 · Japan 食品表示法 · ASTM/CLP · INCI · ISO 3758
              </figcaption>
            </figure>
          </div>
        </section>

        {/* H2 #3: Four Product Compliance Engines */}
        <section className="ls-section">
          <span className="ls-eyebrow-label">Product Lines</span>
          <h2 className="ls-h2">Four Regulated Small-Batch Packaging Categories in One Studio</h2>
          <div className="ls-card-grid ls-card-grid-4" style={{ marginTop: 18 }}>
            {[
              { tag: "FOOD", title: "FDA, EU LMIV & Japan Nutrition", body: "Automatic per-100g & per-serving energy/macros, descending weight ingredient order, and statutory allergen bolding." },
              { tag: "CANDLES", title: "ASTM F2417 & EU CLP Safety", body: "Pictogram fire-warning notices, UFI / fragrance allergen declarations, net wax weight, and maker contact blocks." },
              { tag: "COSMETICS", title: "INCI Skincare & Soap Labels", body: "International Nomenclature of Cosmetic Ingredients ordering, PAO jar symbols, batch lot codes, and fragrance allergens." },
              { tag: "APPAREL", title: "ISO 3758 Garment Care Tags", body: "Vector wash, bleach, tumble-dry, iron, and dry-clean symbols paired with fiber composition percentages." },
            ].map((item) => (
              <div key={item.title} className="ls-card">
                <span className="ls-chip">{item.tag}</span>
                <h3 className="ls-h3" style={{ marginTop: 10 }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink-muted)" }}>{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #4: 3-Step Label Workflow */}
        <section className="ls-section">
          <span className="ls-eyebrow-label">Workflow</span>
          <h2 className="ls-h2">How to Create Print-Ready Compliance Labels in 3 Steps</h2>
          <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 18 }}>
            {[
              { step: "STEP 01", title: "Paste Recipe or Pick Ingredients", body: "Enter kitchen measurements in AI Smart Mode or search official USDA, BLS 4.0, and MEXT records in Classic Studio." },
              { step: "STEP 02", title: "Select Jurisdiction & Audit Allergens", body: "Switch seamlessly between US FDA 2020, EU LMIV 1169/2011, and Japan Food Labeling Act with live allergen bolding." },
              { step: "STEP 03", title: "Export 300 DPI Sticker Sheets", body: "Download crisp single die-cut proofs or multi-up Avery US/EU and A-One Japan PDF sheets ready for your label printer." },
            ].map((s) => (
              <div key={s.step} className="ls-card">
                <span className="ls-chip">{s.step}</span>
                <h3 className="ls-h3" style={{ marginTop: 10 }}>{s.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)" }}>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #5: AI Smart Mode vs Classic Studio */}
        <section className="ls-section">
          <span className="ls-eyebrow-label">Dual-Mode Studio</span>
          <h2 className="ls-h2">AI Recipe Parser vs. Classic Precision Formula Editor</h2>
          <div className="ls-card-grid ls-card-grid-2" style={{ marginTop: 18 }}>
            <div className="ls-card">
              <span className="ls-chip">AI SMART MODE</span>
              <h3 className="ls-h3" style={{ marginTop: 10 }}>Natural Recipe Conversion &amp; Claims Check</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)" }}>
                Paste everyday baker or chef quantities (cups, eggs, mL) to convert directly into gram-based nutrition tables and verify Low Sugar / High Protein / Gluten-Free legal thresholds.
              </p>
            </div>
            <div className="ls-card">
              <span className="ls-chip">CLASSIC STUDIO</span>
              <h3 className="ls-h3" style={{ marginTop: 10 }}>Deterministic Official Database Formula Builder</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)" }}>
                Fine-tune exact gram weights, moisture retention, serving sizes, candle CLP pictograms, INCI lists, and garment ISO symbols directly in your browser.
              </p>
            </div>
          </div>
        </section>

        {/* H2 #6: Print Sheet Imposition (Avery & A-One) */}
        <section className="ls-section">
          <span className="ls-eyebrow-label">Print Sheet Imposition</span>
          <h2 className="ls-h2">{dict.sectionSheetsH2}</h2>
          <p style={{ color: "var(--ls-ink-muted)", marginBottom: 20, maxWidth: 740 }}>
            {dict.sectionSheetsBody}
          </p>

          <div className="ls-card-grid ls-card-grid-3">
            {SHEET_TEMPLATES.map((sheet) => (
              <div key={sheet.id} className="ls-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <strong>{sheet.name}</strong>
                  <span className="ls-chip">{sheet.region}</span>
                </div>
                <div style={{ fontSize: 14, color: "var(--ls-ink-muted)" }}>
                  {sheet.dimensionsLabel} · {sheet.perSheet} {sheet.perSheet === 1 ? "label" : "labels"} per sheet
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #7: One-Time Credit Packs */}
        <section className="ls-section">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 20 }}>
            <div>
              <span className="ls-eyebrow-label">Pricing</span>
              <h2 className="ls-h2" style={{ marginBottom: 6 }}>Pay-Once Print Credit Packs — No Subscription</h2>
              <p style={{ margin: 0, color: "var(--ls-ink-muted)" }}>
                Built for seasonal makers, bakeries, and artisan CPG brands—never pay monthly fees between product launches.
              </p>
            </div>
            <Link href="/pricing" className="ls-btn ls-btn-primary">
              <span>View Credit Packs</span>
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="ls-card-grid ls-card-grid-3">
            {CREDIT_PACKS.map((pack) => (
              <div key={pack.id} className="ls-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <strong>{pack.name}</strong>
                  {pack.badge && <span className="ls-chip">{pack.badge}</span>}
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 10 }}>
                  ${pack.priceUsd} <span style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ls-ink-muted)" }}>/ {pack.credits} credits</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 6, fontSize: 14, color: "var(--ls-ink-muted)" }}>
                  {pack.features.slice(0, 3).map((f) => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <Check size={14} style={{ color: "var(--ls-accent)", flexShrink: 0 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #8: Frequently Asked Questions */}
        <section className="ls-section">
          <span className="ls-eyebrow-label">FAQ</span>
          <h2 className="ls-h2">Frequently Asked Questions About Compliance Labeling</h2>
          <div className="ls-card-grid ls-card-grid-2" style={{ marginTop: 18 }}>
            {HOME_FAQS.map((item) => (
              <div key={item.q} className="ls-faq-item">
                <h3 className="ls-faq-q">{item.q}</h3>
                <p className="ls-faq-a">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

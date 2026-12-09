import Link from "next/link";
import { I18N_DICT, type Locale } from "@/lib/i18n";
import { LABEL_PRESETS } from "@/lib/label-presets";
import { SHEET_TEMPLATES } from "@/lib/pdf-sheet";
import { LabelStudio } from "./LabelStudio";

export function HomeLandingView({ locale = "en" }: { locale?: Locale }) {
  const dict = I18N_DICT[locale] || I18N_DICT.en;

  const initialJurisdiction = locale === "de" || locale === "fr" || locale === "es" || locale === "pt"
    ? "eu"
    : locale === "ja"
    ? "jp"
    : "fda";

  const initialSheet = locale === "ja"
    ? "aone-28912"
    : locale === "de" || locale === "fr" || locale === "es" || locale === "pt"
    ? "avery-l7160"
    : "avery-5163";

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "LabelShelf Compliance Nutrition & Product Label Studio",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: locale === "en" ? "https://labelshelf.org/" : `https://labelshelf.org/${locale}`,
    offers: {
      "@type": "Offer",
      price: "9.00",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />

      <div className="ls-hero-band">
        <div className="ls-container">
          <section className="ls-hero">
            <span className="ls-badge">{dict.heroBadge}</span>
            <h1 className="ls-h1">{dict.heroH1}</h1>
            <p className="ls-subtitle">{dict.heroSubtitle}</p>
            <div className="ls-spec-strip" aria-label="Regulatory Packaging Standards">
              <div className="ls-spec-item">
                <span className="ls-spec-k">Official Databases</span>
                <span className="ls-spec-v">USDA · German BLS 4.0 · Japan MEXT</span>
              </div>
              <div className="ls-spec-item">
                <span className="ls-spec-k">Allergen Engine</span>
                <span className="ls-spec-v">Auto-Bold 14 EU, 9 US &amp; 28 JP Items</span>
              </div>
              <div className="ls-spec-item">
                <span className="ls-spec-k">Print Imposition</span>
                <span className="ls-spec-v">300 DPI Avery US/EU &amp; A-One Sheets</span>
              </div>
              <div className="ls-spec-item">
                <span className="ls-spec-k">Product Lines</span>
                <span className="ls-spec-v">Food · Candle CLP · Cosmetics · Apparel</span>
              </div>
            </div>
          </section>

          <LabelStudio
            initialCategory="food"
            initialJurisdiction={initialJurisdiction}
            initialSheetTemplate={initialSheet}
          />
        </div>
      </div>

      <div className="ls-container">
      <section className="ls-section" style={{ borderTop: "none" }}>
        <div className="ls-card-grid ls-card-grid-2" style={{ alignItems: "center", gap: 32 }}>
          <div>
            <span className="ls-eyebrow-label">Regulatory Architecture</span>
            <h2 className="ls-h2">{dict.sectionStandardsH2}</h2>
            <p style={{ color: "var(--ls-ink-muted)", fontSize: 16, marginBottom: 16 }}>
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
              src="/og/home.png"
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

      <section id="presets" className="ls-section">
        <span className="ls-eyebrow-label">28 Compliance Label Templates</span>
        <h2 className="ls-h2">{dict.sectionDirectoryH2}</h2>
        <p style={{ color: "var(--ls-ink-muted)", marginBottom: 20, maxWidth: 760 }}>
          {dict.sectionDirectoryBody}
        </p>

        <div className="ls-card-grid ls-card-grid-4">
          {LABEL_PRESETS.map((preset) => (
            <Link key={preset.slug} href={`/labels/${preset.slug}`} className="ls-card ls-card-link">
              <span className="ls-badge" style={{ alignSelf: "flex-start" }}>{preset.badgeText}</span>
              <strong style={{ fontSize: 16, lineHeight: 1.3 }}>{preset.h1}</strong>
              <span style={{ fontSize: 13.5, color: "var(--ls-ink-muted)" }}>{preset.subtitle}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ls-section">
        <span className="ls-eyebrow-label">Print Sheet Imposition</span>
        <h2 className="ls-h2">{dict.sectionSheetsH2}</h2>
        <p style={{ color: "var(--ls-ink-muted)", marginBottom: 20, maxWidth: 760 }}>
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
      </div>
    </>
  );
}

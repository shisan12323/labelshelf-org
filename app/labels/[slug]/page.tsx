import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldAlert } from "lucide-react";
import { GovComplianceLabelBuilder } from "@/components/GovComplianceLabelBuilder";
import { LabelStudio } from "@/components/LabelStudio";
import { DirectCheckoutButton } from "@/components/PricingClient";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { CREDIT_PACKS } from "@/lib/credit-packs";
import { getLabelComplianceProfile } from "@/lib/country-label-compliance";
import { DEDICATED_COMPLIANCE_SLUGS } from "@/lib/dedicated-compliance-slugs";
import { EU_LOCALIZED_HREFLANG_LANGUAGES } from "@/lib/eu-localized-labels";
import { getLabelRichContent } from "@/lib/label-inner-content";
import { getPresetBySlug, getRelatedPresets, LABEL_PRESETS } from "@/lib/label-presets";

export function generateStaticParams() {
  return LABEL_PRESETS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);
  if (!preset) return {};

  const canonical = `https://labelshelf.org/labels/${preset.slug}`;
  const compactTitle =
    preset.title.length > 55
      ? `${preset.title.split("—")[0].split("(")[0].trim().slice(0, 52).trim()} | LabelShelf`
      : `${preset.title} | LabelShelf`;
  return {
    title: { absolute: compactTitle },
    description: preset.metaDescription,
    alternates:
      preset.slug === "eu-lmiv-nutrition-table-generator"
        ? { canonical, languages: EU_LOCALIZED_HREFLANG_LANGUAGES }
        : { canonical },
    openGraph: {
      title: compactTitle,
      description: preset.metaDescription,
      url: canonical,
      images: [{ url: preset.ogImage, width: 1200, height: 630, alt: preset.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: compactTitle,
      description: preset.metaDescription,
      images: [preset.ogImage],
    },
  };
}

export default async function LabelPresetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const presetIndex = LABEL_PRESETS.findIndex((p) => p.slug === slug);
  const preset = presetIndex >= 0 ? LABEL_PRESETS[presetIndex] : getPresetBySlug(slug);
  if (!preset) notFound();

  const rich = getLabelRichContent(preset, Math.max(0, presetIndex));
  const compliance = getLabelComplianceProfile(preset);
  const related = getRelatedPresets(slug, 6);
  const pageUrl = `https://labelshelf.org/labels/${preset.slug}`;
  const variant = rich.layoutVariant;

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: preset.h1,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: pageUrl,
        image: `https://labelshelf.org${preset.ogImage}`,
        description: preset.metaDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "HowTo",
        name: rich.stepsHeading,
        step: rich.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.detail,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LabelShelf", item: "https://labelshelf.org/" },
          { "@type": "ListItem", position: 2, name: "Label Templates", item: "https://labelshelf.org/#presets" },
          { "@type": "ListItem", position: 3, name: preset.h1, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: rich.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  /* ---------- Trust Pills ---------- */
  const trustPills = (centered = false) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        marginTop: 14,
        justifyContent: centered ? "center" : "flex-start",
      }}
    >
      {rich.trustBadges.map((b) => (
        <span
          key={b}
          style={{
            fontSize: 12.5,
            fontWeight: 600,
            padding: "5px 11px",
            borderRadius: 999,
            background: "#fff",
            border: "1px solid #e5dccb",
            color: "#1f1d1a",
            maxWidth: "100%",
          }}
        >
          ✓ {b}
        </span>
      ))}
    </div>
  );

  /* ---------- 5 Distinct Heroes ---------- */
  const renderHero = () => {
    if (variant === 1) {
      return (
        <section className="ls-hero ls-arch-hero-1">
          <span className="ls-badge">{preset.badgeText}</span>
          <h1 className="ls-h1" style={{ marginLeft: "auto", marginRight: "auto" }}>
            {preset.h1}
          </h1>
          <p className="ls-subtitle" style={{ marginLeft: "auto", marginRight: "auto", textWrap: "balance" }}>
            {preset.subtitle}
          </p>
          {trustPills(true)}
        </section>
      );
    }

    if (variant === 2) {
      return (
        <section className="ls-arch-hero-2">
          <div style={{ minWidth: 0 }}>
            <span className="ls-badge">{preset.badgeText}</span>
            <h1 className="ls-h1" style={{ marginTop: 12 }}>
              {preset.h1}
            </h1>
            <p className="ls-subtitle" style={{ textWrap: "balance" }}>
              {preset.subtitle}
            </p>
            {trustPills(false)}
          </div>
          <aside
            style={{
              background: "#181614",
              color: "#fbf9f5",
              borderRadius: 14,
              padding: 20,
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#fcd34d",
                textTransform: "uppercase",
                marginBottom: 8,
                fontFamily: "var(--ls-font-mono)",
              }}
            >
              Statutory Brief
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.4, marginBottom: 10 }}>
              {compliance.statuteBadge}
            </div>
            <p style={{ margin: "0 0 12px", fontSize: 13.5, color: "#d6d3d1", lineHeight: 1.55 }}>
              {compliance.jurisdiction}
            </p>
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.12)",
                paddingTop: 10,
                fontSize: 12.5,
                color: "#a8a29e",
              }}
            >
              {compliance.typographyPrintSpec}
            </div>
          </aside>
        </section>
      );
    }

    if (variant === 3) {
      return (
        <section className="ls-arch-hero-3">
          <span className="ls-eyebrow-label">{preset.badgeText}</span>
          <h1 className="ls-h1" style={{ marginTop: 4 }}>
            {preset.h1}
          </h1>
          <p className="ls-subtitle" style={{ textWrap: "balance" }}>
            {preset.subtitle}
          </p>
          {trustPills(false)}
        </section>
      );
    }

    if (variant === 4) {
      return (
        <section className="ls-arch-hero-4">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span className="ls-badge">{preset.badgeText}</span>
            <span className="ls-chip">{rich.specMetrics[3]?.value || "300 DPI PDF"}</span>
          </div>
          <h1 className="ls-h1" style={{ marginTop: 6 }}>
            {preset.h1}
          </h1>
          <p className="ls-subtitle" style={{ textWrap: "balance" }}>
            {preset.subtitle}
          </p>
          {trustPills(false)}
        </section>
      );
    }

    // Archetype 0: Editorial split hero
    return (
      <section className="ls-hero">
        <div className="ls-arch-hero-0">
          <div style={{ minWidth: 0 }}>
            <span className="ls-badge">{preset.badgeText}</span>
            <h1 className="ls-h1">{preset.h1}</h1>
            <p className="ls-subtitle" style={{ textWrap: "balance" }}>
              {preset.subtitle}
            </p>
            {trustPills(false)}
          </div>
          <div
            className="ls-card"
            style={{
              background: "#faf7f2",
              borderColor: "#e5dccb",
              padding: 18,
              minWidth: 0,
            }}
          >
            <div className="ls-spec-k" style={{ marginBottom: 6 }}>
              Pre-Loaded Standard
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ls-ink)", marginBottom: 8 }}>
              {rich.specMetrics[0]?.value}
            </div>
            <div style={{ fontSize: 13, color: "var(--ls-ink-muted)", lineHeight: 1.5 }}>
              {rich.specMetrics[1]?.value} · {rich.specMetrics[2]?.value}
            </div>
          </div>
        </div>
      </section>
    );
  };

  /* ---------- Reusable Core Sections ---------- */
  const splitIntroSection = (
    <section key="split" className="ls-section">
      <div className="ls-card-grid ls-card-grid-2" style={{ alignItems: "start", gap: 28 }}>
        <div style={{ minWidth: 0 }}>
          <h2 className="ls-h2" style={{ marginTop: 0 }}>
            {rich.whyHeading}
          </h2>
          <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--ls-ink)", lineHeight: 1.55, margin: "0 0 12px" }}>
            {rich.whyLead}
          </p>
          {rich.whyParagraphs.map((p, idx) => (
            <p key={idx} style={{ fontSize: 15, color: "var(--ls-ink-muted)", lineHeight: 1.7, margin: "0 0 12px" }}>
              {p}
            </p>
          ))}
          <ul className="ls-checklist" style={{ marginTop: 14 }}>
            {preset.checklist.map((item, idx) => (
              <li key={idx}>
                <span style={{ color: "var(--ls-olive)", fontWeight: 900 }}>✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: "grid", gap: 18, minWidth: 0 }}>
          <div style={{ background: "#1f1d1a", color: "#fbf9f5", borderRadius: 16, padding: 22 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "#fcd34d",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              {rich.specTitle}
            </div>
            <div className="ls-arch-spec-grid">
              {rich.specMetrics.map((m) => (
                <div key={m.label} className="ls-arch-spec-card">
                  <div style={{ fontSize: 11, color: "#a8a29e", textTransform: "uppercase" }}>{m.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <figure className="ls-og-figure" style={{ margin: 0 }}>
            <img src={preset.ogImage} alt={preset.ogAlt} width={1200} height={630} loading="eager" />
            <figcaption className="ls-og-caption">
              {preset.badgeText} — pre-loaded print layout &amp; 300 DPI sheet specification
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );

  // Archetype 3: 4-KPI horizontal strip + Editorial Why (without duplicating dark spec box)
  const kpiStripSection = (
    <section key="kpi-strip" className="ls-section">
      <div style={{ marginBottom: 14 }}>
        <span className="ls-eyebrow-label">Key Print &amp; Regulatory Specs</span>
        <h2 className="ls-h2" style={{ marginBottom: 0 }}>
          {rich.specTitle}
        </h2>
      </div>
      <div className="ls-arch-kpi-strip">
        {rich.specMetrics.map((m) => (
          <div key={m.label} className="ls-arch-kpi-cell">
            <div
              style={{
                fontSize: 11,
                fontFamily: "var(--ls-font-mono)",
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                color: "#fcd34d",
              }}
            >
              {m.label}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 6, lineHeight: 1.4 }}>{m.value}</div>
          </div>
        ))}
      </div>
    </section>
  );

  const editorialWhySection = (
    <section key="editorial-why" className="ls-section">
      <div className="ls-card-grid ls-card-grid-2" style={{ alignItems: "start", gap: 28 }}>
        <div style={{ minWidth: 0 }}>
          <h2 className="ls-h2" style={{ marginTop: 0 }}>
            {rich.whyHeading}
          </h2>
          <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--ls-ink)", lineHeight: 1.55, margin: "0 0 12px" }}>
            {rich.whyLead}
          </p>
          {rich.whyParagraphs.map((p, idx) => (
            <p key={idx} style={{ fontSize: 15, color: "var(--ls-ink-muted)", lineHeight: 1.7, margin: "0 0 12px" }}>
              {p}
            </p>
          ))}
        </div>
        <div style={{ display: "grid", gap: 18, minWidth: 0 }}>
          <figure className="ls-og-figure" style={{ margin: 0 }}>
            <img src={preset.ogImage} alt={preset.ogAlt} width={1200} height={630} loading="eager" />
            <figcaption className="ls-og-caption">
              {preset.badgeText} — pre-loaded print layout &amp; 300 DPI sheet specification
            </figcaption>
          </figure>
          <ul className="ls-checklist">
            {preset.checklist.map((item, idx) => (
              <li key={idx}>
                <span style={{ color: "var(--ls-olive)", fontWeight: 900 }}>✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );

  // Archetype 0 & 3: 3-col visual gallery
  const visuals3ColSection = (
    <section key="visuals-3col" className="ls-section">
      <h2 className="ls-h2">{rich.visualsHeading}</h2>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "8px 0 18px" }}>
        {rich.visualsIntro}
      </p>
      <div className="ls-card-grid ls-card-grid-3" style={{ gap: 18 }}>
        {rich.visuals.map((v) => (
          <figure key={v.src} className="ls-card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
            <img
              src={v.src}
              alt={v.alt}
              width={1200}
              height={750}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <figcaption style={{ padding: 16 }}>
              <h3 className="ls-h3" style={{ margin: "0 0 6px", fontSize: 17 }}>
                {v.title}
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>{v.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );

  // Archetype 1 & 4: Bento 1-Wide + 2-Half visual showcase
  const visualsBentoSection = (
    <section key="visuals-bento" className="ls-section">
      <h2 className="ls-h2">{rich.visualsHeading}</h2>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "8px 0 18px" }}>
        {rich.visualsIntro}
      </p>
      <div className="ls-arch-bento">
        {rich.visuals.map((v, idx) => (
          <figure
            key={v.src}
            className={`ls-card ${idx === 0 ? "ls-arch-bento-wide" : ""}`}
            style={{ margin: 0, padding: 0, overflow: "hidden" }}
          >
            <img
              src={v.src}
              alt={v.alt}
              width={1200}
              height={750}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <figcaption style={{ padding: idx === 0 ? 22 : 16 }}>
              <span className="ls-chip" style={{ marginBottom: 8 }}>
                0{idx + 1} · SPECIMEN
              </span>
              <h3 className="ls-h3" style={{ margin: "0 0 8px", fontSize: idx === 0 ? 20 : 17 }}>
                {v.title}
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)", lineHeight: 1.6 }}>{v.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );

  // Archetype 2: Alternating image-left / text-right visual rows
  const visualsAlternatingSection = (
    <section key="visuals-alt" className="ls-section">
      <h2 className="ls-h2">{rich.visualsHeading}</h2>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "8px 0 20px" }}>
        {rich.visualsIntro}
      </p>
      <div className="ls-arch-alt-stack">
        {rich.visuals.map((v, idx) => (
          <figure
            key={v.src}
            className={`ls-arch-alt-row ${idx % 2 === 1 ? "ls-arch-alt-row-rev" : ""}`}
            style={{ margin: 0 }}
          >
            <div className="ls-arch-alt-media">
              <img
                src={v.src}
                alt={v.alt}
                width={1200}
                height={750}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
            <figcaption className="ls-arch-alt-copy">
              <span className="ls-chip" style={{ marginBottom: 10 }}>
                VIEW 0{idx + 1}
              </span>
              <h3 className="ls-h3" style={{ margin: "0 0 8px", fontSize: 19 }}>
                {v.title}
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)", lineHeight: 1.65 }}>{v.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );

  // Archetype 0 & 3: Horizontal 3-column steps
  const stepsHorizontalSection = (
    <section key="steps-horiz" className="ls-section">
      <h2 className="ls-h2">{rich.stepsHeading}</h2>
      <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 18, gap: 18 }}>
        {rich.steps.map((step) => (
          <article key={step.num} className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "#b45309",
                color: "#fff",
                fontWeight: 800,
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
              }}
            >
              {step.num}
            </span>
            <h3 className="ls-h3" style={{ margin: 0, fontSize: 17.5 }}>
              {step.title}
            </h3>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)", lineHeight: 1.6 }}>{step.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );

  // Archetype 1: Vertical timeline rail steps
  const stepsTimelineSection = (
    <section key="steps-timeline" className="ls-section">
      <span className="ls-eyebrow-label">Step-by-Step Timeline</span>
      <h2 className="ls-h2">{rich.stepsHeading}</h2>
      <div className="ls-arch-timeline">
        {rich.steps.map((step) => (
          <article key={step.num} className="ls-card ls-arch-timeline-item">
            <span className="ls-arch-timeline-node">{step.num}</span>
            <h3 className="ls-h3" style={{ margin: "0 0 8px", fontSize: 18 }}>
              {step.title}
            </h3>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)", lineHeight: 1.65 }}>{step.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );

  // Archetype 2: Compact steps strip
  const stepsCompactSection = (
    <section key="steps-compact" className="ls-section">
      <h2 className="ls-h2">{rich.stepsHeading}</h2>
      <div className="ls-arch-compact-steps">
        {rich.steps.map((step) => (
          <article
            key={step.num}
            className="ls-card"
            style={{ padding: 16, borderTop: "3px solid var(--ls-accent)", display: "grid", gap: 6 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  fontFamily: "var(--ls-font-mono)",
                  fontSize: 12,
                  fontWeight: 800,
                  color: "var(--ls-accent)",
                  background: "var(--ls-surface-olive)",
                  padding: "2px 8px",
                  borderRadius: 6,
                }}
              >
                STEP {step.num}
              </span>
            </div>
            <h3 className="ls-h3" style={{ margin: 0, fontSize: 15.5 }}>
              {step.title}
            </h3>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>{step.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );

  // Archetype 4: 3-Step Quick-Start Banner FIRST
  const stepsQuickStartBannerSection = (
    <section key="steps-quickstart" className="ls-section" style={{ borderTop: "none", paddingTop: 24 }}>
      <div className="ls-arch-quickstart-banner">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div>
            <span
              style={{
                fontFamily: "var(--ls-font-mono)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                color: "#fcd34d",
              }}
            >
              3-Step Quick-Start Workflow
            </span>
            <h2 className="ls-h2" style={{ color: "#ffffff", margin: "4px 0 0" }}>
              {rich.stepsHeading}
            </h2>
          </div>
          <span
            style={{
              fontFamily: "var(--ls-font-mono)",
              fontSize: 12,
              padding: "5px 12px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.1)",
              color: "#fef3c7",
            }}
          >
            300 DPI Ready
          </span>
        </div>

        <div className="ls-arch-quickstart-grid">
          {rich.steps.map((step) => (
            <article key={step.num} className="ls-arch-quickstart-step">
              <div
                style={{
                  fontFamily: "var(--ls-font-mono)",
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#fcd34d",
                  marginBottom: 6,
                }}
              >
                STEP {step.num}
              </div>
              <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "#ffffff", lineHeight: 1.35 }}>
                {step.title}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "#d6d3d1", lineHeight: 1.55 }}>{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  const complianceMatrixSection = (
    <section key="compliance" className="ls-section">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 10,
        }}
      >
        <h2 className="ls-h2" style={{ margin: 0 }}>
          {compliance.heading}
        </h2>
        <span className="ls-badge">{compliance.statuteBadge}</span>
      </div>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15, lineHeight: 1.65, maxWidth: 860, margin: "0 0 18px" }}>
        {compliance.summary}
      </p>
      <div className="ls-card-grid ls-card-grid-2" style={{ gap: 16 }}>
        {compliance.mandatoryRules.map((rule) => (
          <article key={rule.tag} className="ls-card" style={{ borderLeft: "4px solid #3f6212", padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 800,
                  padding: "2px 8px",
                  borderRadius: 6,
                  background: "#f7fee7",
                  color: "#3f6212",
                  fontFamily: "monospace",
                }}
              >
                {rule.tag}
              </span>
              <h3 className="ls-h3" style={{ margin: 0, fontSize: 15.5 }}>
                {rule.title}
              </h3>
            </div>
            <p style={{ margin: 0, fontSize: 13.8, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>{rule.detail}</p>
          </article>
        ))}
      </div>
      <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 14 }}>
        <div className="ls-card" style={{ background: "#faf7f2", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>
            Jurisdiction &amp; Print Spec
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--ls-ink)", marginTop: 4 }}>
            {compliance.jurisdiction}
          </div>
          <div style={{ fontSize: 13, color: "var(--ls-ink-muted)", marginTop: 4, lineHeight: 1.5 }}>
            {compliance.typographyPrintSpec}
          </div>
        </div>
        <div className="ls-card" style={{ background: "#faf7f2", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>
            Reference Data Attribution
          </div>
          <div style={{ fontSize: 13.5, color: "var(--ls-ink)", marginTop: 4, lineHeight: 1.5 }}>
            {compliance.databaseAttribution}
          </div>
        </div>
        <div className="ls-card" style={{ background: "#fffbeb", borderColor: "#fde68a", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#92400e" }}>
            Statutory Responsibility Boundary
          </div>
          <div style={{ fontSize: 13.5, color: "#78350f", marginTop: 4, lineHeight: 1.5 }}>
            {compliance.legalBoundary}
          </div>
        </div>
      </div>
    </section>
  );

  const capabilitiesSection = (
    <section key="caps" className="ls-section">
      <h2 className="ls-h2">{rich.capabilitiesHeading}</h2>
      <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 16 }}>
        {rich.capabilities.map((cap, idx) => (
          <div key={idx} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 4px" }}>
            <span
              style={{
                flexShrink: 0,
                width: 24,
                height: 24,
                borderRadius: 999,
                background: "#ecfccb",
                color: "#3f6212",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 2,
              }}
            >
              <Check size={14} aria-hidden="true" />
            </span>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink)", lineHeight: 1.6 }}>{cap}</p>
          </div>
        ))}
      </div>
    </section>
  );

  const scopeSection = (
    <section key="scope" className="ls-section">
      <h2 className="ls-h2">{rich.scopeHeading}</h2>
      <div className="ls-card-grid ls-card-grid-2" style={{ marginTop: 16, gap: 20 }}>
        <article className="ls-card" style={{ borderTop: "4px solid #3f6212" }}>
          <h3 className="ls-h3" style={{ color: "#3f6212", margin: "0 0 10px" }}>
            {rich.inScopeTitle}
          </h3>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--ls-ink)" }}>
            {rich.inScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="ls-card" style={{ borderTop: "4px solid #b45309" }}>
          <h3 className="ls-h3" style={{ color: "#9a3412", margin: "0 0 10px" }}>
            {rich.outScopeTitle}
          </h3>
          <ul
            style={{
              margin: 0,
              paddingLeft: 20,
              display: "grid",
              gap: 8,
              fontSize: 14.5,
              color: "var(--ls-ink-muted)",
            }}
          >
            {rich.outScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );

  const personasSection = (
    <section key="personas" className="ls-section">
      <h2 className="ls-h2">{rich.personasHeading}</h2>
      <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 18 }}>
        {rich.personas.map((p) => (
          <article key={p.role} className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="ls-badge" style={{ alignSelf: "flex-start" }}>
              {p.badge}
            </span>
            <h3 className="ls-h3" style={{ margin: 0, fontSize: 17.5 }}>
              {p.role}
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink-muted)", lineHeight: 1.6 }}>
              <strong>Scenario:</strong> {p.scenario}
            </p>
            <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink)", lineHeight: 1.6 }}>
              <strong>Outcome:</strong> {p.outcome}
            </p>
            <p
              style={{
                margin: "auto 0 0",
                paddingTop: 10,
                borderTop: "1px solid #e5dccb",
                fontSize: 13.5,
                fontWeight: 700,
                color: "#b45309",
              }}
            >
              Takeaway: {p.takeaway}
            </p>
          </article>
        ))}
      </div>
    </section>
  );

  const reviewsSection = (
    <section key="reviews" className="ls-section">
      <h2 className="ls-h2">{rich.reviewsHeading}</h2>
      <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 18 }}>
        {rich.workflowSpecs.map((r, idx) => (
          <article key={r.context} className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="ls-badge" style={{ alignSelf: "flex-start" }}>
              Workflow Spec #{idx + 1} · {r.context}
            </span>
            <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink)", lineHeight: 1.65 }}>
              <strong>{r.role}:</strong> {r.summary}
            </p>
            <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid #e5dccb", fontSize: 12.5, color: "#15803d", fontWeight: 700 }}>
              ✓ Live Browser Proof · 7-Day 100% Guarantee
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  /* ---------- 5 Truly Distinct Archetype Section Assemblies ---------- */
  const orderedBodySections = (() => {
    switch (variant) {
      case 0:
        // Archetype 0: Editorial split + dark spec box + 3-col visual gallery + horizontal steps
        return [
          splitIntroSection,
          visuals3ColSection,
          stepsHorizontalSection,
          complianceMatrixSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
          reviewsSection,
        ];
      case 1:
        // Archetype 1: Centered hero + Visual showcase FIRST (1 wide + 2 half bento) + vertical timeline rail + compliance matrix
        return [
          visualsBentoSection,
          stepsTimelineSection,
          complianceMatrixSection,
          splitIntroSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
          reviewsSection,
        ];
      case 2:
        // Archetype 2: Executive split hero + Jurisdiction Statutory Labeling Matrix FIRST + alternating visual rows + compact steps
        return [
          complianceMatrixSection,
          visualsAlternatingSection,
          stepsCompactSection,
          splitIntroSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
          reviewsSection,
        ];
      case 3:
        // Archetype 3: Accent-bordered hero + Makers/Personas FIRST + 3-col visual gallery + 4-KPI horizontal strip + editorial why + steps
        return [
          personasSection,
          visuals3ColSection,
          kpiStripSection,
          editorialWhySection,
          stepsHorizontalSection,
          complianceMatrixSection,
          capabilitiesSection,
          scopeSection,
          reviewsSection,
        ];
      case 4:
        // Archetype 4: Minimal pill hero + 3-Step Quick-Start Banner FIRST + spec+image split + compliance matrix + bento visuals
        return [
          stepsQuickStartBannerSection,
          splitIntroSection,
          complianceMatrixSection,
          visualsBentoSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
          reviewsSection,
        ];
    }
  })();

  return (
    <div className="ls-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <nav aria-label="Breadcrumb" style={{ paddingTop: 14, fontSize: 13.5, color: "var(--ls-ink-muted)" }}>
        <Link href="/">
          <span>LabelShelf</span>
        </Link>{" "}
        /{" "}
        <Link href="/#presets">
          <span>Templates</span>
        </Link>{" "}
        / <span style={{ color: "var(--ls-ink)", fontWeight: 700 }}>{preset.badgeText}</span>
      </nav>

      {renderHero()}

      <GovComplianceLabelBuilder slug={preset.slug} />

      {!DEDICATED_COMPLIANCE_SLUGS.has(preset.slug) && (
        <LabelStudio
          initialCategory={preset.category}
          initialJurisdiction={preset.jurisdiction}
          initialSheetTemplate={preset.sheetTemplate}
          initialConfig={preset.defaultConfig}
          presetSlug={preset.slug}
          locale={preset.slug === "german-naehrwerttabelle-bls-rechner" ? "de" : "en"}
        />
      )}

      <SaasConversionShowcase category={preset.category} standardBadge={compliance.statuteBadge} />

      {orderedBodySections}

      {/* Single-Source Pricing */}
      <section className="ls-section">
        <h2 className="ls-h2">{rich.pricingHeading}</h2>
        <p style={{ color: "var(--ls-ink-muted)", fontSize: 15, maxWidth: 760, margin: "8px 0 18px" }}>
          {rich.pricingSub}
        </p>
        <div className="ls-card-grid ls-card-grid-3" style={{ gap: 18 }}>
          {CREDIT_PACKS.map((pack) => (
            <article
              key={pack.id}
              className="ls-card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                border: pack.badge === "Most Popular" ? "2px solid #b45309" : undefined,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <h3 className="ls-h3" style={{ margin: 0 }}>
                  {pack.name}
                </h3>
                {pack.badge && <span className="ls-badge">{pack.badge}</span>}
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "var(--ls-ink)" }} translate="no" className="notranslate">
                ${pack.priceUsd}{" "}
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--ls-ink-muted)" }}>
                  one-time · {pack.credits} credits
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ls-ink-muted)" }}>{pack.tagline}</p>
              <ul
                style={{
                  margin: "4px 0 12px",
                  paddingLeft: 18,
                  display: "grid",
                  gap: 6,
                  fontSize: 13.5,
                  color: "var(--ls-ink)",
                }}
              >
                {pack.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <DirectCheckoutButton
                packId={pack.id}
                priceUsd={pack.priceUsd}
                label={`Unlock ${pack.name} — $${pack.priceUsd}`}
                primary={pack.badge === "Most Popular"}
              />
            </article>
          ))}
        </div>
      </section>

      {/* 6 Deep FAQs */}
      <section className="ls-section">
        <h2 className="ls-h2">{rich.faqHeading}</h2>
        <div className="ls-card-grid ls-card-grid-2" style={{ marginTop: 16, gap: 16 }}>
          {rich.faqs.map((faq) => (
            <div key={faq.q} className="ls-faq-item">
              <h3 className="ls-faq-q">{faq.q}</h3>
              <p className="ls-faq-a">{faq.a}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 24,
            padding: 18,
            borderRadius: 14,
            border: "1px dashed #c8baa3",
            background: "#fbf7ef",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start", maxWidth: 820 }}>
            <ShieldAlert size={20} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <div>
              <strong style={{ display: "block", fontSize: 14.5, marginBottom: 4 }}>{rich.noticeHeading}</strong>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>
                {rich.noticeBody}
              </p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/privacy" className="ls-btn ls-btn-outline" style={{ minHeight: 40, fontSize: 13 }}>
              <span>Privacy Policy</span>
            </Link>
            <Link href="/terms" className="ls-btn ls-btn-outline" style={{ minHeight: 40, fontSize: 13 }}>
              <span>Terms of Use</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6 Balanced Related Label Templates */}
      <section className="ls-section">
        <h2 className="ls-h2">Related Compliance Label Templates</h2>
        <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 18 }}>
          {related.map((rel) => (
            <Link key={rel.slug} href={`/labels/${rel.slug}`} className="ls-card ls-card-link">
              <span className="ls-badge" style={{ alignSelf: "flex-start" }}>
                {rel.badgeText}
              </span>
              <h3 className="ls-h3" style={{ fontSize: 16, margin: "8px 0 4px" }}>
                {rel.h1}
              </h3>
              <span style={{ fontSize: 13.5, color: "var(--ls-ink-muted)" }}>{rel.subtitle}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

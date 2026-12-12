import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldAlert } from "lucide-react";
import { LabelStudio } from "@/components/LabelStudio";
import { DirectCheckoutButton } from "@/components/PricingClient";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { CREDIT_PACKS } from "@/lib/credit-packs";
import {
  EU_LOCALIZED_HREFLANG_LANGUAGES,
  EU_LOCALIZED_PAGES,
  getEuLocalizedPage,
  getRelatedEuLocalizedPages,
} from "@/lib/eu-localized-labels";

export function generateStaticParams() {
  return EU_LOCALIZED_PAGES.map((p) => ({
    locale: p.locale,
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = getEuLocalizedPage(locale, slug);
  if (!page) return {};

  const canonical = `https://labelshelf.org/${page.locale}/${page.slug}`;
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: {
      canonical,
      languages: EU_LOCALIZED_HREFLANG_LANGUAGES,
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: canonical,
      locale: page.inLanguage,
      images: [{ url: page.ogImage, width: 1200, height: 630, alt: page.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
      images: [page.ogImage],
    },
  };
}

export default async function EuLocalizedLabelInnerPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const page = getEuLocalizedPage(locale, slug);
  if (!page) notFound();

  const related = getRelatedEuLocalizedPages(page.locale, 6);
  const pageUrl = `https://labelshelf.org/${page.locale}/${page.slug}`;
  const localeHomeUrl = `https://labelshelf.org/${page.locale}`;
  const variant = page.layoutVariant;
  const ui = page.ui;

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: page.h1,
        inLanguage: page.inLanguage,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: pageUrl,
        image: `https://labelshelf.org${page.ogImage}`,
        description: page.metaDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "HowTo",
        name: page.stepsHeading,
        inLanguage: page.inLanguage,
        step: page.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.detail,
        })),
      },
      {
        "@type": "BreadcrumbList",
        inLanguage: page.inLanguage,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "LabelShelf", item: localeHomeUrl },
          { "@type": "ListItem", position: 2, name: page.breadcrumbSection, item: "https://labelshelf.org/labels" },
          { "@type": "ListItem", position: 3, name: page.h1, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: page.inLanguage,
        mainEntity: page.faqs.map((f) => ({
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
      {page.trustBadges.map((b) => (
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
          <span className="ls-badge">{page.badgeText}</span>
          <h1 className="ls-h1" style={{ marginLeft: "auto", marginRight: "auto" }}>
            {page.h1}
          </h1>
          <p className="ls-subtitle" style={{ marginLeft: "auto", marginRight: "auto", textWrap: "balance" }}>
            {page.subtitle}
          </p>
          {trustPills(true)}
        </section>
      );
    }

    if (variant === 2) {
      return (
        <section className="ls-arch-hero-2">
          <div style={{ minWidth: 0 }}>
            <span className="ls-badge">{page.badgeText}</span>
            <h1 className="ls-h1" style={{ marginTop: 12 }}>
              {page.h1}
            </h1>
            <p className="ls-subtitle" style={{ textWrap: "balance" }}>
              {page.subtitle}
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
              {ui.statutoryBriefLabel}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.4, marginBottom: 10 }}>
              {page.compliance.statuteBadge}
            </div>
            <p style={{ margin: "0 0 12px", fontSize: 13.5, color: "#d6d3d1", lineHeight: 1.55 }}>
              {page.compliance.jurisdiction}
            </p>
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.12)",
                paddingTop: 10,
                fontSize: 12.5,
                color: "#a8a29e",
              }}
            >
              {page.compliance.typographyPrintSpec}
            </div>
          </aside>
        </section>
      );
    }

    if (variant === 3) {
      return (
        <section className="ls-arch-hero-3">
          <span className="ls-eyebrow-label">{page.badgeText}</span>
          <h1 className="ls-h1" style={{ marginTop: 4 }}>
            {page.h1}
          </h1>
          <p className="ls-subtitle" style={{ textWrap: "balance" }}>
            {page.subtitle}
          </p>
          {trustPills(false)}
        </section>
      );
    }

    if (variant === 4) {
      return (
        <section className="ls-arch-hero-4">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span className="ls-badge">{page.badgeText}</span>
            <span className="ls-chip">{page.specMetrics[3].value}</span>
          </div>
          <h1 className="ls-h1" style={{ marginTop: 6 }}>
            {page.h1}
          </h1>
          <p className="ls-subtitle" style={{ textWrap: "balance" }}>
            {page.subtitle}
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
            <span className="ls-badge">{page.badgeText}</span>
            <h1 className="ls-h1">{page.h1}</h1>
            <p className="ls-subtitle" style={{ textWrap: "balance" }}>
              {page.subtitle}
            </p>
            {trustPills(false)}
          </div>
          <div className="ls-card" style={{ background: "#faf7f2", borderColor: "#e5dccb", padding: 18, minWidth: 0 }}>
            <div className="ls-spec-k" style={{ marginBottom: 6 }}>
              {ui.preLoadedLabel}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ls-ink)", marginBottom: 8 }}>
              {page.specMetrics[0].value}
            </div>
            <div style={{ fontSize: 13, color: "var(--ls-ink-muted)", lineHeight: 1.5 }}>
              {page.specMetrics[1].value} · {page.specMetrics[3].value}
            </div>
          </div>
        </div>
      </section>
    );
  };

  /* ---------- Modular Sections ---------- */
  const splitIntroSection = (
    <section key="split" className="ls-section">
      <div className="ls-card-grid ls-card-grid-2" style={{ alignItems: "start", gap: 28 }}>
        <div style={{ minWidth: 0 }}>
          <h2 className="ls-h2" style={{ marginTop: 0 }}>
            {page.whyHeading}
          </h2>
          <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--ls-ink)", lineHeight: 1.55, margin: "0 0 12px" }}>
            {page.whyLead}
          </p>
          {page.whyParagraphs.map((p, idx) => (
            <p key={idx} style={{ fontSize: 15, color: "var(--ls-ink-muted)", lineHeight: 1.7, margin: "0 0 12px" }}>
              {p}
            </p>
          ))}
          <ul className="ls-checklist" style={{ marginTop: 14 }}>
            {page.checklist.map((item, idx) => (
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
              {page.specTitle}
            </div>
            <div className="ls-arch-spec-grid">
              {page.specMetrics.map((m) => (
                <div key={m.label} className="ls-arch-spec-card">
                  <div style={{ fontSize: 11, color: "#a8a29e", textTransform: "uppercase" }}>{m.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <figure className="ls-og-figure" style={{ margin: 0 }}>
            <img src={page.ogImage} alt={page.ogAlt} width={1200} height={630} loading="eager" />
            <figcaption className="ls-og-caption">{page.ogCaption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );

  const kpiStripSection = (
    <section key="kpi-strip" className="ls-section">
      <div style={{ marginBottom: 14 }}>
        <span className="ls-eyebrow-label">{ui.keySpecsEyebrow}</span>
        <div
          style={{
            fontFamily: "var(--ls-font-display)",
            fontSize: "clamp(22px, 2.6vw, 30px)",
            fontWeight: 600,
            color: "var(--ls-ink)",
          }}
        >
          {page.specTitle}
        </div>
      </div>
      <div className="ls-arch-kpi-strip">
        {page.specMetrics.map((m) => (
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
            {page.whyHeading}
          </h2>
          <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--ls-ink)", lineHeight: 1.55, margin: "0 0 12px" }}>
            {page.whyLead}
          </p>
          {page.whyParagraphs.map((p, idx) => (
            <p key={idx} style={{ fontSize: 15, color: "var(--ls-ink-muted)", lineHeight: 1.7, margin: "0 0 12px" }}>
              {p}
            </p>
          ))}
        </div>
        <div style={{ display: "grid", gap: 18, minWidth: 0 }}>
          <figure className="ls-og-figure" style={{ margin: 0 }}>
            <img src={page.ogImage} alt={page.ogAlt} width={1200} height={630} loading="eager" />
            <figcaption className="ls-og-caption">{page.ogCaption}</figcaption>
          </figure>
          <ul className="ls-checklist">
            {page.checklist.map((item, idx) => (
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

  const visuals3ColSection = (
    <section key="visuals-3col" className="ls-section">
      <h2 className="ls-h2">{page.visualsHeading}</h2>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "8px 0 18px" }}>
        {page.visualsIntro}
      </p>
      <div className="ls-card-grid ls-card-grid-3" style={{ gap: 18 }}>
        {page.visuals.map((v) => (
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

  const visualsBentoSection = (
    <section key="visuals-bento" className="ls-section">
      <h2 className="ls-h2">{page.visualsHeading}</h2>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "8px 0 18px" }}>
        {page.visualsIntro}
      </p>
      <div className="ls-arch-bento">
        {page.visuals.map((v, idx) => (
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
                0{idx + 1} · {ui.specimenPrefix}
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

  const visualsAlternatingSection = (
    <section key="visuals-alt" className="ls-section">
      <h2 className="ls-h2">{page.visualsHeading}</h2>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "8px 0 20px" }}>
        {page.visualsIntro}
      </p>
      <div className="ls-arch-alt-stack">
        {page.visuals.map((v, idx) => (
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
                {ui.specimenPrefix} 0{idx + 1}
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

  const stepsHorizontalSection = (
    <section key="steps-horiz" className="ls-section">
      <h2 className="ls-h2">{page.stepsHeading}</h2>
      <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 18, gap: 18 }}>
        {page.steps.map((step) => (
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

  const stepsTimelineSection = (
    <section key="steps-timeline" className="ls-section">
      <span className="ls-eyebrow-label">{page.stepsEyebrow}</span>
      <h2 className="ls-h2">{page.stepsHeading}</h2>
      <div className="ls-arch-timeline">
        {page.steps.map((step) => (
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

  const stepsCompactSection = (
    <section key="steps-compact" className="ls-section">
      <h2 className="ls-h2">{page.stepsHeading}</h2>
      <div className="ls-arch-compact-steps">
        {page.steps.map((step) => (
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
                {ui.stepPrefix} {step.num}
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
              {ui.quickStartEyebrow}
            </span>
            <h2 className="ls-h2" style={{ color: "#ffffff", margin: "4px 0 0" }}>
              {page.stepsHeading}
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
            {ui.printReadyPill}
          </span>
        </div>

        <div className="ls-arch-quickstart-grid">
          {page.steps.map((step) => (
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
                {ui.stepPrefix} {step.num}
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
          {page.compliance.heading}
        </h2>
        <span className="ls-badge">{page.compliance.statuteBadge}</span>
      </div>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15, lineHeight: 1.65, maxWidth: 860, margin: "0 0 18px" }}>
        {page.compliance.summary}
      </p>
      <div className="ls-card-grid ls-card-grid-2" style={{ gap: 16 }}>
        {page.compliance.mandatoryRules.map((rule) => (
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
            {ui.jurisdictionSpecLabel}
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--ls-ink)", marginTop: 4 }}>
            {page.compliance.jurisdiction}
          </div>
          <div style={{ fontSize: 13, color: "var(--ls-ink-muted)", marginTop: 4, lineHeight: 1.5 }}>
            {page.compliance.typographyPrintSpec}
          </div>
        </div>
        <div className="ls-card" style={{ background: "#faf7f2", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>
            {ui.attributionLabel}
          </div>
          <div style={{ fontSize: 13.5, color: "var(--ls-ink)", marginTop: 4, lineHeight: 1.5 }}>
            {page.compliance.databaseAttribution}
          </div>
        </div>
        <div className="ls-card" style={{ background: "#fffbeb", borderColor: "#fde68a", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#92400e" }}>
            {ui.boundaryLabel}
          </div>
          <div style={{ fontSize: 13.5, color: "#78350f", marginTop: 4, lineHeight: 1.5 }}>
            {page.compliance.legalBoundary}
          </div>
        </div>
      </div>
    </section>
  );

  const capabilitiesSection = (
    <section key="caps" className="ls-section">
      <h2 className="ls-h2">{page.capabilitiesHeading}</h2>
      <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 16 }}>
        {page.capabilities.map((cap, idx) => (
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
      <h2 className="ls-h2">{page.scopeHeading}</h2>
      <div className="ls-card-grid ls-card-grid-2" style={{ marginTop: 16, gap: 20 }}>
        <article className="ls-card" style={{ borderTop: "4px solid #3f6212" }}>
          <h3 className="ls-h3" style={{ color: "#3f6212", margin: "0 0 10px" }}>
            {page.inScopeTitle}
          </h3>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--ls-ink)" }}>
            {page.inScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="ls-card" style={{ borderTop: "4px solid #b45309" }}>
          <h3 className="ls-h3" style={{ color: "#9a3412", margin: "0 0 10px" }}>
            {page.outScopeTitle}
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
            {page.outScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );

  const personasSection = (
    <section key="personas" className="ls-section">
      <h2 className="ls-h2">{page.personasHeading}</h2>
      <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 18 }}>
        {page.personas.map((p) => (
          <article key={p.role} className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="ls-badge" style={{ alignSelf: "flex-start" }}>
              {p.badge}
            </span>
            <h3 className="ls-h3" style={{ margin: 0, fontSize: 17.5 }}>
              {p.role}
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink-muted)", lineHeight: 1.6 }}>
              <strong>{ui.scenarioLabel}:</strong> {p.scenario}
            </p>
            <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink)", lineHeight: 1.6 }}>
              <strong>{ui.outcomeLabel}:</strong> {p.outcome}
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
              {ui.takeawayLabel}: {p.takeaway}
            </p>
          </article>
        ))}
      </div>
    </section>
  );

  const orderedBodySections = (() => {
    switch (variant) {
      case 0:
        return [
          splitIntroSection,
          visuals3ColSection,
          stepsHorizontalSection,
          complianceMatrixSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
        ];
      case 1:
        return [
          visualsBentoSection,
          stepsTimelineSection,
          complianceMatrixSection,
          splitIntroSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
        ];
      case 2:
        return [
          complianceMatrixSection,
          visualsAlternatingSection,
          stepsCompactSection,
          splitIntroSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
        ];
      case 3:
        return [
          personasSection,
          visuals3ColSection,
          kpiStripSection,
          editorialWhySection,
          stepsHorizontalSection,
          complianceMatrixSection,
          capabilitiesSection,
          scopeSection,
        ];
      case 4:
        return [
          stepsQuickStartBannerSection,
          splitIntroSection,
          complianceMatrixSection,
          visualsBentoSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
        ];
    }
  })();

  return (
    <div className="ls-container" lang={page.inLanguage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <nav aria-label="Breadcrumb" style={{ paddingTop: 14, fontSize: 13.5, color: "var(--ls-ink-muted)" }}>
        <Link href={`/${page.locale}`}>
          <span>LabelShelf</span>
        </Link>{" "}
        /{" "}
        <Link href="/labels">
          <span>{page.breadcrumbSection}</span>
        </Link>{" "}
        / <span style={{ color: "var(--ls-ink)", fontWeight: 700 }}>{page.countryNative}</span>
      </nav>

      {renderHero()}

      {/* Above-the-Fold Interactive EU LMIV + Avery L7160 Workbench */}
      <LabelStudio
        initialCategory="food"
        initialJurisdiction="eu"
        initialSheetTemplate="avery-l7160"
        initialConfig={page.defaultConfig}
        presetSlug={`${page.locale}-${page.slug}`}
        locale={page.locale}
      />

      <SaasConversionShowcase locale={page.locale} />

      {orderedBodySections}

      {/* One-Time Credit Packs */}
      <section className="ls-section">
        <h2 className="ls-h2">{page.pricingHeading}</h2>
        <p style={{ color: "var(--ls-ink-muted)", fontSize: 15, maxWidth: 760, margin: "8px 0 18px" }}>
          {page.pricingSub}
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
                  {pack.credits} · {ui.oneTimeCreditsSuffix}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ls-ink-muted)" }}>{pack.tagline}</p>
              <ul style={{ margin: "4px 0 12px", paddingLeft: 18, display: "grid", gap: 6, fontSize: 13, color: "var(--ls-ink)" }}>
                {pack.features.slice(0, 3).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <DirectCheckoutButton
                packId={pack.id}
                priceUsd={pack.priceUsd}
                label={`${ui.choosePackPrefix} ${pack.name} ($${pack.priceUsd})`}
                primary={pack.badge === "Most Popular"}
              />
            </article>
          ))}
        </div>
      </section>

      {/* 6 Native FAQs + Regulatory Notice */}
      <section className="ls-section">
        <h2 className="ls-h2">{page.faqHeading}</h2>
        <div className="ls-card-grid ls-card-grid-2" style={{ marginTop: 16, gap: 16 }}>
          {page.faqs.map((faq) => (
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
              <strong style={{ display: "block", fontSize: 14.5, marginBottom: 4 }}>{page.noticeHeading}</strong>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>
                {page.noticeBody}
              </p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/privacy" className="ls-btn ls-btn-outline" style={{ minHeight: 40, fontSize: 13 }}>
              <span>{ui.privacyLabel}</span>
            </Link>
            <Link href="/terms" className="ls-btn ls-btn-outline" style={{ minHeight: 40, fontSize: 13 }}>
              <span>{ui.termsLabel}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Related EU & Nordic Guides */}
      <section className="ls-section">
        <h2 className="ls-h2">{page.relatedHeading}</h2>
        <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 18 }}>
          {related.map((rel) => (
            <Link key={rel.locale} href={`/${rel.locale}/${rel.slug}`} className="ls-card ls-card-link">
              <span className="ls-badge" style={{ alignSelf: "flex-start" }}>
                {rel.countryNative}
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

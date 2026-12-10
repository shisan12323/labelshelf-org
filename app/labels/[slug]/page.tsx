import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldAlert } from "lucide-react";
import { LabelStudio } from "@/components/LabelStudio";
import { CREDIT_PACKS } from "@/lib/credit-packs";
import { getLabelComplianceProfile } from "@/lib/country-label-compliance";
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
  return {
    title: preset.title,
    description: preset.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: preset.title,
      description: preset.metaDescription,
      url: canonical,
      images: [{ url: preset.ogImage, width: 1200, height: 630, alt: preset.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: preset.title,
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

  const splitIntroSection = (
    <section key="split" className="ls-section">
      <div className="ls-card-grid ls-card-grid-2" style={{ alignItems: "start", gap: 28 }}>
        <div>
          <h2 className="ls-h2" style={{ marginTop: 0 }}>{rich.whyHeading}</h2>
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

        <div style={{ display: "grid", gap: 18 }}>
          <div style={{ background: "#1f1d1a", color: "#fbf9f5", borderRadius: 16, padding: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: "#fcd34d", textTransform: "uppercase", marginBottom: 12 }}>
              {rich.specTitle}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {rich.specMetrics.map((m) => (
                <div key={m.label} style={{ background: "rgba(255,255,255,0.07)", borderRadius: 10, padding: "10px 12px" }}>
                  <div style={{ fontSize: 11, color: "#a8a29e", textTransform: "uppercase" }}>{m.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <figure className="ls-og-figure" style={{ margin: 0 }}>
            <img
              src={preset.ogImage}
              alt={preset.ogAlt}
              width={1200}
              height={630}
              loading="eager"
            />
            <figcaption className="ls-og-caption">
              {preset.badgeText} — pre-loaded print layout &amp; 300 DPI sheet specification
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );

  const visualShowcaseSection = (
    <section key="visuals" className="ls-section">
      <h2 className="ls-h2">{rich.visualsHeading}</h2>
      <p style={{ color: "var(--ls-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "8px 0 18px" }}>
        {rich.visualsIntro}
      </p>
      <div className="ls-card-grid ls-card-grid-3" style={{ gap: 18 }}>
        {rich.visuals.map((v) => (
          <figure key={v.src} className="ls-card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
            <img src={v.src} alt={v.alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption style={{ padding: 16 }}>
              <h3 className="ls-h3" style={{ margin: "0 0 6px", fontSize: 17 }}>{v.title}</h3>
              <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>{v.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );

  const stepsSection = (
    <section key="steps" className="ls-section">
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
            <h3 className="ls-h3" style={{ margin: 0, fontSize: 17.5 }}>{step.title}</h3>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink-muted)", lineHeight: 1.6 }}>{step.detail}</p>
          </article>
        ))}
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

  const orderedCoreSections =
    rich.layoutVariant === 0
      ? [visualShowcaseSection, splitIntroSection, stepsSection, capabilitiesSection]
      : rich.layoutVariant === 1
        ? [splitIntroSection, stepsSection, visualShowcaseSection, capabilitiesSection]
        : [visualShowcaseSection, capabilitiesSection, splitIntroSection, stepsSection];

  return (
    <div className="ls-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <nav aria-label="Breadcrumb" style={{ paddingTop: 14, fontSize: 13.5, color: "var(--ls-ink-muted)" }}>
        <Link href="/"><span>LabelShelf</span></Link> / <Link href="/#presets"><span>Templates</span></Link> /{" "}
        <span style={{ color: "var(--ls-ink)", fontWeight: 700 }}>{preset.badgeText}</span>
      </nav>

      <section className="ls-hero">
        <span className="ls-badge">{preset.badgeText}</span>
        <h1 className="ls-h1">{preset.h1}</h1>
        <p className="ls-subtitle" style={{ textWrap: "balance" }}>{preset.subtitle}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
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
              }}
            >
              ✓ {b}
            </span>
          ))}
        </div>
      </section>

      <LabelStudio
        initialCategory={preset.category}
        initialJurisdiction={preset.jurisdiction}
        initialSheetTemplate={preset.sheetTemplate}
        initialConfig={preset.defaultConfig}
      />

      {orderedCoreSections}

      {/* Jurisdiction Statutory Labeling & Print Compliance Matrix */}
      <section className="ls-section">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
          <h2 className="ls-h2" style={{ margin: 0 }}>{compliance.heading}</h2>
          <span className="ls-badge">{compliance.statuteBadge}</span>
        </div>
        <p style={{ color: "var(--ls-ink-muted)", fontSize: 15, lineHeight: 1.65, maxWidth: 860, margin: "0 0 18px" }}>
          {compliance.summary}
        </p>
        <div className="ls-card-grid ls-card-grid-2" style={{ gap: 16 }}>
          {compliance.mandatoryRules.map((rule) => (
            <article key={rule.tag} className="ls-card" style={{ borderLeft: "4px solid #3f6212", padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, padding: "2px 8px", borderRadius: 6, background: "#f7fee7", color: "#3f6212", fontFamily: "monospace" }}>
                  {rule.tag}
                </span>
                <h3 className="ls-h3" style={{ margin: 0, fontSize: 15.5 }}>{rule.title}</h3>
              </div>
              <p style={{ margin: 0, fontSize: 13.8, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>{rule.detail}</p>
            </article>
          ))}
        </div>
        <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 14 }}>
          <div className="ls-card" style={{ background: "#faf7f2", padding: 14 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>Jurisdiction &amp; Print Spec</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--ls-ink)", marginTop: 4 }}>{compliance.jurisdiction}</div>
            <div style={{ fontSize: 13, color: "var(--ls-ink-muted)", marginTop: 4, lineHeight: 1.5 }}>{compliance.typographyPrintSpec}</div>
          </div>
          <div className="ls-card" style={{ background: "#faf7f2", padding: 14 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#78716c" }}>Reference Data Attribution</div>
            <div style={{ fontSize: 13.5, color: "var(--ls-ink)", marginTop: 4, lineHeight: 1.5 }}>{compliance.databaseAttribution}</div>
          </div>
          <div className="ls-card" style={{ background: "#fffbeb", borderColor: "#fde68a", padding: 14 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#92400e" }}>Statutory Responsibility Boundary</div>
            <div style={{ fontSize: 13.5, color: "#78350f", marginTop: 4, lineHeight: 1.5 }}>{compliance.legalBoundary}</div>
          </div>
        </div>
      </section>

      {/* Capabilities vs Honest Boundaries */}
      <section className="ls-section">
        <h2 className="ls-h2">{rich.scopeHeading}</h2>
        <div className="ls-card-grid ls-card-grid-2" style={{ marginTop: 16, gap: 20 }}>
          <article className="ls-card" style={{ borderTop: "4px solid #3f6212" }}>
            <h3 className="ls-h3" style={{ color: "#3f6212", margin: "0 0 10px" }}>{rich.inScopeTitle}</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--ls-ink)" }}>
              {rich.inScope.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
          <article className="ls-card" style={{ borderTop: "4px solid #b45309" }}>
            <h3 className="ls-h3" style={{ color: "#9a3412", margin: "0 0 10px" }}>{rich.outScopeTitle}</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--ls-ink-muted)" }}>
              {rich.outScope.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
      </section>

      {/* Who Uses & Real-World Scenarios */}
      <section className="ls-section">
        <h2 className="ls-h2">{rich.personasHeading}</h2>
        <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 18 }}>
          {rich.personas.map((p) => (
            <article key={p.role} className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="ls-badge" style={{ alignSelf: "flex-start" }}>{p.badge}</span>
              <h3 className="ls-h3" style={{ margin: 0, fontSize: 17.5 }}>{p.role}</h3>
              <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink-muted)", lineHeight: 1.6 }}>
                <strong>Scenario:</strong> {p.scenario}
              </p>
              <p style={{ margin: 0, fontSize: 14, color: "var(--ls-ink)", lineHeight: 1.6 }}>
                <strong>Outcome:</strong> {p.outcome}
              </p>
              <p style={{ margin: "auto 0 0", paddingTop: 10, borderTop: "1px solid #e5dccb", fontSize: 13.5, fontWeight: 700, color: "#b45309" }}>
                Takeaway: {p.takeaway}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* User Reviews */}
      <section className="ls-section">
        <h2 className="ls-h2">{rich.reviewsHeading}</h2>
        <div className="ls-card-grid ls-card-grid-3" style={{ marginTop: 16, gap: 18 }}>
          {rich.reviews.map((r) => (
            <article key={r.author} className="ls-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--ls-ink)", lineHeight: 1.65 }}>&ldquo;{r.quote}&rdquo;</p>
              <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid #e5dccb" }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{r.author}</div>
                <div style={{ fontSize: 12.5, color: "var(--ls-ink-muted)" }}>{r.role} · {r.context}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Single-Source Pricing */}
      <section className="ls-section">
        <h2 className="ls-h2">{rich.pricingHeading}</h2>
        <p style={{ color: "var(--ls-ink-muted)", fontSize: 15, maxWidth: 760, margin: "8px 0 18px" }}>{rich.pricingSub}</p>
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
                <h3 className="ls-h3" style={{ margin: 0 }}>{pack.name}</h3>
                {pack.badge && <span className="ls-badge">{pack.badge}</span>}
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "var(--ls-ink)" }} translate="no" className="notranslate">
                ${pack.priceUsd} <span style={{ fontSize: 13, fontWeight: 600, color: "var(--ls-ink-muted)" }}>one-time · {pack.credits} credits</span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ls-ink-muted)" }}>{pack.tagline}</p>
              <ul style={{ margin: "4px 0 12px", paddingLeft: 18, display: "grid", gap: 6, fontSize: 13.5, color: "var(--ls-ink)" }}>
                {pack.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <Link href="/pricing" className="ls-btn ls-btn-primary" style={{ marginTop: "auto", textAlign: "center" }}>
                <span>Choose {pack.name}</span>
              </Link>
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
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ls-ink-muted)", lineHeight: 1.55 }}>{rich.noticeBody}</p>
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
              <span className="ls-badge" style={{ alignSelf: "flex-start" }}>{rel.badgeText}</span>
              <h3 className="ls-h3" style={{ fontSize: 16, margin: "8px 0 4px" }}>{rel.h1}</h3>
              <span style={{ fontSize: 13.5, color: "var(--ls-ink-muted)" }}>{rel.subtitle}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

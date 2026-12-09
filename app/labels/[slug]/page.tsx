import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPresetBySlug, getRelatedPresets, LABEL_PRESETS } from "@/lib/label-presets";
import { LabelStudio } from "@/components/LabelStudio";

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
  const preset = getPresetBySlug(slug);
  if (!preset) notFound();

  const related = getRelatedPresets(slug, 4);

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: preset.h1,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `https://labelshelf.org/labels/${preset.slug}`,
    description: preset.metaDescription,
    offers: {
      "@type": "Offer",
      price: "9.00",
      priceCurrency: "USD",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preset.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "LabelShelf", item: "https://labelshelf.org/" },
      { "@type": "ListItem", position: 2, name: "Label Templates", item: "https://labelshelf.org/#presets" },
      {
        "@type": "ListItem",
        position: 3,
        name: preset.h1,
        item: `https://labelshelf.org/labels/${preset.slug}`,
      },
    ],
  };

  return (
    <div className="ls-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" style={{ paddingTop: 14, fontSize: 13.5, color: "var(--ls-ink-muted)" }}>
        <Link href="/">LabelShelf</Link> / <Link href="/#presets">Templates</Link> /{" "}
        <span style={{ color: "var(--ls-ink)", fontWeight: 700 }}>{preset.badgeText}</span>
      </nav>

      <section className="ls-hero">
        <span className="ls-badge">{preset.badgeText}</span>
        <h1 className="ls-h1">{preset.h1}</h1>
        <p className="ls-subtitle">{preset.subtitle}</p>
      </section>

      <LabelStudio
        initialCategory={preset.category}
        initialJurisdiction={preset.jurisdiction}
        initialSheetTemplate={preset.sheetTemplate}
        initialConfig={preset.defaultConfig}
      />

      <section className="ls-section">
        <div className="ls-card-grid ls-card-grid-2" style={{ alignItems: "start" }}>
          <figure className="ls-og-figure">
            <img
              src={preset.ogImage}
              alt={preset.ogAlt}
              width={1200}
              height={630}
            />
            <figcaption className="ls-og-caption">
              {preset.badgeText} — pre-loaded print layout &amp; 300 DPI sheet specification
            </figcaption>
          </figure>

          <div>
            <h2 className="ls-h2">Regulatory Compliance Checklist</h2>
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

      <section className="ls-section">
        <div className="ls-card-grid ls-card-grid-2">
          {preset.sections.map((sec) => (
            <article key={sec.h2} className="ls-card">
              <h2 className="ls-h3">{sec.h2}</h2>
              <p style={{ margin: 0, fontSize: 15, color: "var(--ls-ink-muted)" }}>{sec.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ls-section">
        <h2 className="ls-h2">Frequently Asked Questions</h2>
        <div className="ls-card-grid ls-card-grid-2">
          {preset.faqs.map((faq) => (
            <div key={faq.q} className="ls-faq-item">
              <h3 className="ls-faq-q">{faq.q}</h3>
              <p className="ls-faq-a">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ls-section">
        <h2 className="ls-h2">Related Compliance Label Templates</h2>
        <div className="ls-card-grid ls-card-grid-4">
          {related.map((rel) => (
            <Link key={rel.slug} href={`/labels/${rel.slug}`} className="ls-card ls-card-link">
              <span className="ls-badge" style={{ alignSelf: "flex-start" }}>{rel.badgeText}</span>
              <strong style={{ fontSize: 15 }}>{rel.h1}</strong>
              <span style={{ fontSize: 13, color: "var(--ls-ink-muted)" }}>{rel.subtitle}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

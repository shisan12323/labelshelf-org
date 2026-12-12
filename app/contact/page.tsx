import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Contact Support | LabelShelf" },
  description: "Contact LabelShelf (labelshelf.org) at support@labelshelf.org for print sheet calibration, custom ingredients, or billing help.",
  alternates: { canonical: "https://labelshelf.org/contact" },
  openGraph: {
    title: "Contact Support | LabelShelf",
    description: "Contact LabelShelf at support@labelshelf.org for sheet calibration, ingredient questions, or billing help.",
    url: "https://labelshelf.org/contact",
    images: [{ url: "/og/contact.png", width: 1200, height: 630, alt: "Contact LabelShelf Support" }],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact LabelShelf Support",
    url: "https://labelshelf.org/contact",
  };
  return (
    <div className="ls-container" style={{ paddingBottom: 56 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="ls-hero">
        <span className="ls-badge">Support</span>
        <h1 className="ls-h1">Contact LabelShelf</h1>
        <p className="ls-subtitle">
          Questions about Avery or A-One sheet calibration, ingredient database additions, or credit packs? Reach
          our team directly.
        </p>
      </section>

      <div className="ls-card" style={{ maxWidth: 640, marginTop: 18 }}>
        <h2 className="ls-h3">Email Support</h2>
        <p style={{ fontSize: 16, marginBottom: 12 }}>
          Write to{" "}
          <a href="mailto:support@labelshelf.org" style={{ color: "var(--ls-accent)", fontWeight: 700 }}>
            support@labelshelf.org
          </a>{" "}
          with your label category, sheet code, or order ID. We respond within one business day.
        </p>
        <p style={{ fontSize: 14, color: "var(--ls-ink-muted)", margin: 0 }}>
          Service Operator: LabelShelf (labelshelf.org). Support hours: Monday–Friday, 09:00–18:00 UTC.
        </p>
      </div>
    </div>
  );
}
